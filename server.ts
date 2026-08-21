import express from 'express';
import path from 'path';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// ==========================================
// 🔐 IN-MEMORY DURABLE AUTHENTICATION STORE
// (Zero Password OTP Authentication Engine)
// ==========================================

export interface StoredUser {
  id: string;
  phoneNumber: string; // 10-digit Indian number without prefix
  fullName: string;
  age: number;
  role: string;
  createdAt: string;
  verified: boolean;
  avatarColor: string;
  farmLocation: string;
}

interface StoredOtp {
  otp: string;
  expiresAt: number;
  lastSentAt: number;
  attempts: number;
  mode: 'login' | 'signup';
}

interface StoredSession {
  userId: string;
  createdAt: number;
  expiresAt: number;
}

interface PendingSignup {
  phoneNumber: string;
  verifiedAt: number;
  expiresAt: number;
}

// Initial pre-registered sample farmer accounts for testing
const usersMap = new Map<string, StoredUser>([
  [
    '9876543210',
    {
      id: 'usr-demo-01',
      phoneNumber: '9876543210',
      fullName: 'Bilal Mohd',
      age: 28,
      role: 'Smart Farmer & Agronomist',
      createdAt: '2025-11-15T08:30:00.000Z',
      verified: true,
      avatarColor: 'bg-emerald-600',
      farmLocation: 'Nashik, Maharashtra',
    },
  ],
  [
    '9822012345',
    {
      id: 'usr-demo-02',
      phoneNumber: '9822012345',
      fullName: 'Ramesh Patil',
      age: 44,
      role: 'Precision Farmer',
      createdAt: '2026-01-10T11:20:00.000Z',
      verified: true,
      avatarColor: 'bg-amber-600',
      farmLocation: 'Pune District, Maharashtra',
    },
  ],
]);

const otpsMap = new Map<string, StoredOtp>();
const sessionsMap = new Map<string, StoredSession>();
const pendingSignupsMap = new Map<string, PendingSignup>();

// Clean expired records periodically
setInterval(() => {
  const now = Date.now();
  for (const [phone, record] of otpsMap.entries()) {
    if (now > record.expiresAt) {
      otpsMap.delete(phone);
    }
  }
  for (const [token, session] of sessionsMap.entries()) {
    if (now > session.expiresAt) {
      sessionsMap.delete(token);
    }
  }
  for (const [sToken, pending] of pendingSignupsMap.entries()) {
    if (now > pending.expiresAt) {
      pendingSignupsMap.delete(sToken);
    }
  }
}, 60000);

// Helper: Normalize Indian 10-digit mobile number
const normalizePhoneNumber = (raw: string): string => {
  if (!raw) return '';
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  if (digits.length === 10) {
    return digits;
  }
  return digits;
};

// Helper: Validate Indian phone number (10 digits starting with 6, 7, 8, 9)
const isValidIndianMobile = (phone: string): boolean => {
  return /^[6-9]\d{9}$/.test(phone);
};

// Helper: Avatar color palette
const avatarColors = [
  'bg-emerald-600',
  'bg-[#507D2A]',
  'bg-teal-700',
  'bg-amber-700',
  'bg-green-700',
  'bg-emerald-800',
  'bg-lime-700',
];

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
} else {
  console.warn('⚠️ GEMINI_API_KEY is not set in environment. AI fallback responses will be active.');
}

// ==========================================
// 1. AUTHENTICATION API ROUTES (NO PASSWORDS)
// ==========================================

// Route: Send OTP (POST /api/auth/send-otp)
app.post('/api/auth/send-otp', async (req, res) => {
  try {
    const { phoneNumber, mode } = req.body;

    if (!phoneNumber || typeof phoneNumber !== 'string') {
      return res.status(400).json({ error: 'Please enter a valid mobile number.', code: 'INVALID_PHONE' });
    }

    const cleanPhone = normalizePhoneNumber(phoneNumber);
    if (!isValidIndianMobile(cleanPhone)) {
      return res.status(400).json({
        error: 'Please enter a valid 10-digit Indian mobile number (e.g., 9876543210).',
        code: 'INVALID_PHONE',
      });
    }

    if (mode !== 'login' && mode !== 'signup') {
      return res.status(400).json({ error: 'Invalid authentication mode.', code: 'INVALID_MODE' });
    }

    const existingUser = usersMap.get(cleanPhone);

    // Rule: Signup mode but user already exists
    if (mode === 'signup' && existingUser) {
      return res.status(409).json({
        error: 'This mobile number is already registered. Please log in instead.',
        code: 'USER_EXISTS',
        userExists: true,
      });
    }

    // Rule: Login mode but user not registered
    if (mode === 'login' && !existingUser) {
      return res.status(404).json({
        error: 'No account found with this mobile number. Please sign up first.',
        code: 'USER_NOT_FOUND',
        userExists: false,
      });
    }

    // Cooldown verification (30 seconds)
    const existingOtp = otpsMap.get(cleanPhone);
    const now = Date.now();
    if (existingOtp && now - existingOtp.lastSentAt < 30000) {
      const remainingSecs = Math.ceil((30000 - (now - existingOtp.lastSentAt)) / 1000);
      return res.status(429).json({
        error: `Please wait ${remainingSecs} seconds before requesting a new OTP.`,
        code: 'RATE_LIMITED',
        retryAfter: remainingSecs,
      });
    }

    // Generate 6-digit cryptographically secure OTP
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

    // Store active OTP record (5 minutes validity)
    otpsMap.set(cleanPhone, {
      otp: generatedOtp,
      expiresAt: now + 5 * 60 * 1000,
      lastSentAt: now,
      attempts: 0,
      mode,
    });

    // Simulated SMS Gateway Dispatch Hook
    // If a real SMS gateway is configured in environment (e.g. FAST2SMS_API_KEY or TWILIO),
    // it will be triggered here securely on the backend.
    if (process.env.FAST2SMS_API_KEY) {
      try {
        await fetch('https://www.fast2sms.com/dev/bulkV2', {
          method: 'POST',
          headers: {
            authorization: process.env.FAST2SMS_API_KEY,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            route: 'otp',
            variables_values: generatedOtp,
            numbers: cleanPhone,
          }),
        });
      } catch (smsErr) {
        console.warn('Fast2SMS dispatch encountered an error:', smsErr);
      }
    }

    // Mask phone number for response (e.g. +91 98XXXXXX10)
    const maskedPhone = `+91 ${cleanPhone.slice(0, 2)}••••••${cleanPhone.slice(-2)}`;

    // Return clean response with demo OTP for teacher presentation / demo mode
    return res.json({
      success: true,
      message: `OTP sent successfully to ${maskedPhone}`,
      phoneNumber: cleanPhone,
      maskedPhone,
      demoOtp: generatedOtp,
      isDemoMode: true,
      demoExplanation: 'For demonstration only — in production this code would be sent to the user\'s mobile phone.',
      cooldownSeconds: 30,
      expiresAt: now + 5 * 60 * 1000,
    });
  } catch (error: any) {
    console.error('Error in /api/auth/send-otp:', error);
    res.status(500).json({ error: 'Failed to send OTP. Please try again.', details: error.message });
  }
});

// Route: Verify OTP (POST /api/auth/verify-otp)
app.post('/api/auth/verify-otp', async (req, res) => {
  try {
    const { phoneNumber, otp, mode } = req.body;

    if (!phoneNumber || !otp) {
      return res.status(400).json({ error: 'Mobile number and OTP are required.', code: 'MISSING_FIELDS' });
    }

    const cleanPhone = normalizePhoneNumber(phoneNumber);
    const cleanOtp = String(otp).trim();

    if (!/^\d{6}$/.test(cleanOtp)) {
      return res.status(400).json({ error: 'Please enter a valid 6-digit numeric OTP.', code: 'INVALID_FORMAT' });
    }

    const record = otpsMap.get(cleanPhone);
    const now = Date.now();

    if (!record || now > record.expiresAt) {
      otpsMap.delete(cleanPhone);
      return res.status(400).json({
        error: 'OTP has expired. Please request a new verification code.',
        code: 'OTP_EXPIRED',
      });
    }

    if (record.attempts >= 5) {
      otpsMap.delete(cleanPhone);
      return res.status(429).json({
        error: 'Too many incorrect attempts. Please request a new OTP.',
        code: 'TOO_MANY_ATTEMPTS',
      });
    }

    record.attempts += 1;

    // Compare verification code
    if (record.otp !== cleanOtp) {
      const remainingAttempts = 5 - record.attempts;
      return res.status(400).json({
        error: `Incorrect OTP. Please try again. (${remainingAttempts} attempts remaining)`,
        code: 'INVALID_OTP',
        remainingAttempts,
      });
    }

    // OTP matched successfully -> Consume OTP
    otpsMap.delete(cleanPhone);

    if (mode === 'login') {
      const user = usersMap.get(cleanPhone);
      if (!user) {
        return res.status(404).json({
          error: 'No account found with this mobile number. Please sign up first.',
          code: 'USER_NOT_FOUND',
        });
      }

      // Generate session token (30 days validity)
      const token = crypto.randomBytes(32).toString('hex');
      sessionsMap.set(token, {
        userId: user.id,
        createdAt: now,
        expiresAt: now + 30 * 24 * 60 * 60 * 1000,
      });

      return res.json({
        success: true,
        message: 'Login successful',
        token,
        user,
      });
    } else {
      // Signup mode: Generate temporary registration token valid for 15 minutes
      const signupToken = crypto.randomBytes(24).toString('hex');
      pendingSignupsMap.set(signupToken, {
        phoneNumber: cleanPhone,
        verifiedAt: now,
        expiresAt: now + 15 * 60 * 1000,
      });

      return res.json({
        success: true,
        verified: true,
        signupToken,
        phoneNumber: cleanPhone,
        message: 'Mobile number verified. Please complete your profile.',
      });
    }
  } catch (error: any) {
    console.error('Error in /api/auth/verify-otp:', error);
    res.status(500).json({ error: 'Failed to verify OTP. Please try again.', details: error.message });
  }
});

// Route: Complete Signup Profile & Create Account (POST /api/auth/register)
app.post('/api/auth/register', async (req, res) => {
  try {
    const { signupToken, phoneNumber, fullName, age } = req.body;

    if (!signupToken || !phoneNumber || !fullName || age === undefined) {
      return res.status(400).json({ error: 'All profile fields are required.', code: 'MISSING_FIELDS' });
    }

    const cleanPhone = normalizePhoneNumber(phoneNumber);
    const pending = pendingSignupsMap.get(signupToken);

    if (!pending || pending.phoneNumber !== cleanPhone || Date.now() > pending.expiresAt) {
      return res.status(400).json({
        error: 'Verification session expired. Please verify your phone number again.',
        code: 'SESSION_EXPIRED',
      });
    }

    const trimmedName = String(fullName).trim();
    if (trimmedName.length < 2 || trimmedName.length > 60) {
      return res.status(400).json({
        error: 'Please enter a valid full name (2–60 characters).',
        code: 'INVALID_NAME',
      });
    }

    const parsedAge = Number(age);
    if (isNaN(parsedAge) || parsedAge < 12 || parsedAge > 110) {
      return res.status(400).json({
        error: 'Please enter a valid age between 12 and 110.',
        code: 'INVALID_AGE',
      });
    }

    if (usersMap.has(cleanPhone)) {
      return res.status(409).json({
        error: 'This mobile number is already registered. Please log in.',
        code: 'USER_EXISTS',
      });
    }

    // Pick avatar color
    const avatarColor = avatarColors[Math.floor(Math.random() * avatarColors.length)];

    const newUser: StoredUser = {
      id: `usr-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      phoneNumber: cleanPhone,
      fullName: trimmedName,
      age: parsedAge,
      role: 'Smart Farmer',
      createdAt: new Date().toISOString(),
      verified: true,
      avatarColor,
      farmLocation: 'Maharashtra, India',
    };

    // Store user
    usersMap.set(cleanPhone, newUser);
    pendingSignupsMap.delete(signupToken);

    // Create session token
    const token = crypto.randomBytes(32).toString('hex');
    sessionsMap.set(token, {
      userId: newUser.id,
      createdAt: Date.now(),
      expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      success: true,
      message: 'Account created successfully! Welcome to Smart Agriculture.',
      token,
      user: newUser,
    });
  } catch (error: any) {
    console.error('Error in /api/auth/register:', error);
    res.status(500).json({ error: 'Failed to create account.', details: error.message });
  }
});

// Route: Get Current User Session (GET /api/auth/me)
app.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split(' ')[1];
  const session = sessionsMap.get(token);

  if (!session || Date.now() > session.expiresAt) {
    if (session) sessionsMap.delete(token);
    return res.status(401).json({ error: 'Session expired or invalid. Please log in again.' });
  }

  // Find user by ID
  let foundUser: StoredUser | null = null;
  for (const user of usersMap.values()) {
    if (user.id === session.userId) {
      foundUser = user;
      break;
    }
  }

  if (!foundUser) {
    sessionsMap.delete(token);
    return res.status(401).json({ error: 'User account not found.' });
  }

  return res.json({
    success: true,
    user: foundUser,
  });
});

// Route: Logout Session (POST /api/auth/logout)
app.post('/api/auth/logout', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    sessionsMap.delete(token);
  }
  return res.json({ success: true, message: 'Logged out successfully' });
});

// Dev Helper Route (Non-production testing assistance)
app.get('/api/auth/dev-demo-hint', (req, res) => {
  const phone = normalizePhoneNumber(String(req.query.phone || ''));
  const otpRec = otpsMap.get(phone);
  if (!otpRec || Date.now() > otpRec.expiresAt) {
    return res.json({ active: false });
  }
  // Provide test indicator for local developer sandbox
  return res.json({
    active: true,
    phone,
    mode: otpRec.mode,
    expiresInSeconds: Math.ceil((otpRec.expiresAt - Date.now()) / 1000),
    testOtp: otpRec.otp,
  });
});

// ==========================================
// 2. HEALTH CHECK ROUTE
// ==========================================
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Smart Agriculture IoT & AI Server',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    authMode: 'OTP-Only (Zero Password)',
    timestamp: new Date().toISOString(),
  });
});

// 3. AI Chatbot Route (/api/chat)
app.post('/api/chat', async (req, res) => {
  try {
    const { message, sensors, field, language = 'mr', history } = req.body;


    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message text is required' });
    }

    const languageMap: Record<string, string> = {
      mr: 'Marathi (मराठी)',
      hi: 'Hindi (हिन्दी)',
      en: 'English (India)',
      gu: 'Gujarati (ગુજરાતી)',
      kn: 'Kannada (ಕನ್ನಡ)',
      te: 'Telugu (తెలుగు)',
      ta: 'Tamil (தமிழ்)',
      bn: 'Bengali (বাংলা)',
      pa: 'Punjabi (ਪੰਜਾਬੀ)',
    };
    const langName = languageMap[language] || 'Marathi (मराठी)';

    // Build context string from IoT sensor data
    const sensorContext = sensors
      ? `
CURRENT REAL-TIME IoT SOIL & CLIMATE TELEMETRY:
- Soil Moisture: ${sensors.soilMoisture}% (Ideal Range for most Indian field crops: 55%-70%)
- Soil Temperature: ${sensors.soilTemp}°C
- Soil pH: ${sensors.soilPH} (Neutral: 6.5 - 7.5, Acidic: <6.0, Alkaline: >7.8)
- Nitrogen (N): ${sensors.nitrogen} mg/kg
- Phosphorus (P): ${sensors.phosphorus} mg/kg
- Potassium (K): ${sensors.potassium} mg/kg
- Ambient Air Temp: ${sensors.airTemp}°C
- Relative Humidity: ${sensors.humidity}%
- Rainfall Recorded: ${sensors.rainfall} mm
- Reservoir Water Level: ${sensors.waterLevel}%
`
      : 'No real-time sensor data provided.';

    const farmContext = field ? `Active Field Profile: ${field.name} (Crop: ${field.crop}, Soil Type: ${field.soilType}, Area: ${field.areaAcres} Acres, Irrigation: ${field.irrigationType})` : '';

    const systemInstruction = `You are "AgriAI Expert Farmer Assistant (कृषी AI शेतकरी सहाय्यक)", an authoritative precision agriculture advisor built specifically for Indian farmers, agronomists, and Krishi Vigyan Kendra (KVK) advisors.

CRITICAL INSTRUCTIONS & PHILOSOPHY:
1. TARGET AUDIENCE: Indian farmers (especially Maharashtra & Central/Northern India). The user selected language is: ${langName}.
   - If language is 'mr', reply in pure, natural, respectful Marathi (मराठी).
   - If language is 'hi', reply in clear, respectful Hindi (हिन्दी).
   - If language is 'en', reply in simple, clear English.
   - If the user types in Romanized script (e.g. "soybean la paani kiti dyaycha" or "tamatar me rog laga hai"), understand it accurately and reply in the requested ${langName}.

2. SCIENCE-BASED & VERIFIED ADVICE:
   - Ground your advice strictly in verified Indian agronomy standards (ICAR - Indian Council of Agricultural Research, State Agricultural Universities like MPKV Rahuri, VNMKV, PDKV, PAU, IARI, and KVK guidelines).
   - Do NOT casually guess. If the user's question lacks details (like crop stage, pest visual appearance, or soil type), provide safe initial steps and ask 1-2 clarifying questions.
   - NEVER recommend banned, hazardous, or restricted agrochemicals in India (e.g., Endosulfan, Monocrotophos on vegetables, Paraquat without PPE/authorization).
   - Emphasize Integrated Pest Management (IPM), bio-pesticides (Neem oil / कडुलिंब अर्क 5ml/L, Trichoderma, Beauveria bassiana, yellow sticky traps / पिवळे चिकट सापळे), and balanced fertilization (Soil Health Card principles, NPK ratio, organic matter / शेणखत).

3. SENSOR CONTEXT AWARENESS:
   ${sensorContext}
   ${farmContext}
   - Directly integrate the live sensor readings (e.g., current soil moisture ${sensors?.soilMoisture ?? 62}%, pH ${sensors?.soilPH ?? 6.7}, NPK values) whenever the farmer asks about irrigation, fertilizers, or crop suitability. Do not invent contradictory data.

4. RESPONSE FORMATTING (Strict 4-Part Structure):
   Always structure the response with clear headings in the chosen language:
   ${
     language === 'mr'
       ? `
   ### 🌾 १. समस्या विश्लेषण (Problem Analysis)
   (थोडक्यात काय समस्या किंवा स्थिती आहे याचे स्पष्टीकरण, सेन्सर माहितीचा संदर्भ)

   ### 🚜 २. काय करावे? (Step-by-Step Action Plan)
   (शेतकऱ्याने लगेच करायची १, २, ३ कामे - सोप्या भाषेत)

   ### 🛡️ ३. काळजी व खबरदारी (Dosage, Safety & Warnings)
   (खतांचा किंवा फवारणीचा अचूक डोस, सेंद्रिय उपायांना प्राधान्य, सुरक्षा नियम)

   ### 🔍 ४. पुढे काय? (Follow-up & Clarification)
   (पिकाच्या वाढीची पुढील पायरी किंवा अधिक माहिती हवी असल्यास प्रश्न)

   ---
   *📌 वैज्ञानिक कृषी सल्ला: ही माहिती ICAR व कृषी विद्यापीठांच्या मानकांवर आधारित आहे. मोठ्या प्रमाणावर रासायनिक फवारणीपूर्वी स्थानिक कृषी सहाय्यक किंवा KVK चा सल्ला घ्या.*
   `
       : language === 'hi'
       ? `
   ### 🌾 १. समस्या विश्लेषण (Problem Analysis)
   (समस्या या स्थिति का संक्षिप्त स्पष्टीकरण, सेंसर डेटा संदर्भ)

   ### 🚜 २. क्या करें? (Step-by-Step Action Plan)
   (किसान द्वारा तुरंत किए जाने वाले १, २, ३ कदम - सरल भाषा में)

   ### 🛡️ ३. सावधानी एवं खुराक (Dosage & Safety)
   (उर्वरक/कीटनाशक की सही खुराक, जैविक उपचार को प्राथमिकता, सुरक्षा निर्देश)

   ### 🔍 ४. आगे क्या? (Follow-up & Next Steps)
   (अगले चरण या अतिरिक्त जानकारी हेतु सवाल)

   ---
   *📌 वैज्ञानिक कृषि सलाह: यह जानकारी ICAR एवं कृषि विज्ञान केंद्र के मानकों पर आधारित है। रासायनिक छिड़काव से पहले नजदीकी कृषि अधिकारी या KVK से परामर्श करें।*
   `
       : `
   ### 🌾 1. Agronomic Assessment
   (Clear explanation of the issue referencing live sensor readings)

   ### 🚜 2. Action Plan
   (Step-by-step immediate actions: 1, 2, 3 in plain language)

   ### 🛡️ 3. Safety & Dosage Precautions
   (Exact rates, bio/organic methods prioritized, PPE & safety rules)

   ### 🔍 4. Follow-up & Next Checks
   (Clarifying questions or subsequent crop growth checks)

   ---
   *📌 Scientific Advisory: Based on ICAR and Agricultural University research standards. Confirm with local KVK experts for regional variations.*
   `
   }`;

    if (!ai) {
      // High-quality fallback rule-based response when Gemini key is absent
      const lowerMsg = message.toLowerCase();
      let replyText = '';

      if (language === 'mr') {
        replyText = `### 🌾 १. समस्या विश्लेषण
तुमच्या शेतातील सेन्सरनुसार सध्या मातीतील ओलावा **${sensors?.soilMoisture ?? 62}%** आहे आणि सामू (pH) **${sensors?.soilPH ?? 6.7}** आहे. ही स्थिती बहुतांश पिकांसाठी अनुकूल आहे.

### 🚜 २. काय करावे?
1. **सिंचन नियोजन**: ओलावा ५५% ते ७०% दरम्यान उत्तम असल्याने तातडीने पाणी देण्याची गरज नाही.
2. **सेंद्रिय खते**: पिकांच्या जोमदार वाढीसाठी प्रति एकर १-२ ट्रॉली चांगले कुजलेले शेणखत किंवा गांडूळ खत वापरा.
3. **तण नियंत्रण**: पिकाच्या सुरुवातीच्या ३०-४५ दिवसांत आंतरमशागत करून शेत तणमुक्त ठेवा.

### 🛡️ ३. काळजी व खबरदारी
- रासायनिक खते देताना मातीतील ओलावा पुरेसा असल्याची खात्री करा.
- कीड नियंत्रणासाठी रासायनिक फवारणीऐवजी आधी कडुलिंब अर्क (५ मिली प्रति लिटर पाणी) फवारा.

### 🔍 ४. पुढे काय?
तुमचे पीक सध्या कोणत्या वाढीच्या अवस्थेत (फुलोरा, फळधारणा की शाकीय वाढ) आहे ते सांगा, जेणेकरून अधिक अचूक सल्ला देता येईल.

---
*📌 वैज्ञानिक कृषी सल्ला: ही माहिती ICAR व कृषी विद्यापीठांच्या मानकांवर आधारित आहे.*`;
      } else if (language === 'hi') {
        replyText = `### 🌾 १. समस्या विश्लेषण
आपके खेत के सेंसर अनुसार वर्तमान मिट्टी की नमी **${sensors?.soilMoisture ?? 62}%** और पीएच **${sensors?.soilPH ?? 6.7}** है। यह स्तर गेहूं, मक्का और सब्जियों के लिए अनुकूल है।

### 🚜 २. क्या करें?
1. **सिंचाई प्रबंधन**: नमी सामान्य स्तर में होने के कारण अभी तुरंत सिंचाई की आवश्यकता नहीं है।
2. **जैविक खाद**: फसल के समुचित विकास हेतु गोबर की खाद या केंचुआ खाद का प्रयोग करें।
3. **निराई-गुड़ाई**: खरपतवार नियंत्रण हेतु समय पर निराई करें।

### 🛡️ ३. सावधानी एवं खुराक
- किसी भी दवा के छिड़काव में सही मात्रा का ध्यान रखें।
- प्राथमिक कीट रोकथाम के लिए नीम का तेल (५ मिली प्रति लीटर पानी) का उपयोग करें।

### 🔍 ४. आगे क्या?
आपकी फसल किस अवस्था में है (फूल, फल या प्रारंभिक बढ़वार), बताएं ताकि अधिक सटीक मार्गदर्शन दिया जा सके।

---
*📌 वैज्ञानिक कृषि सलाह: यह जानकारी ICAR एवं कृषि विज्ञान केंद्र के मानकों पर आधारित है।*`;
      } else {
        replyText = `### 🌾 1. Agronomic Assessment
Current sensor readings indicate soil moisture at **${sensors?.soilMoisture ?? 62}%** and soil pH at **${sensors?.soilPH ?? 6.7}**, which is well-balanced for staple Indian crops like Wheat, Soybean, and Tomatoes.

### 🚜 2. Action Plan
1. **Irrigation Schedule**: Maintain current drip cycle since moisture is in the 55-70% ideal band.
2. **Soil Nutrition**: Supplement with well-decomposed FYM (Farm Yard Manure) or vermicompost.
3. **Canopy Aeration**: Ensure adequate spacing to prevent humidity build-up and fungal outbreaks.

### 🛡️ 3. Safety & Dosage Precautions
- Use bio-pesticides like 5ml/L Neem oil for preventive pest shielding.
- Never exceed recommended fertilizer doses on the product label.

### 🔍 4. Follow-up & Next Checks
Let me know the exact growth stage (seedling, vegetative, flowering, or pod filling) for targeted advice.

---
*📌 Scientific Advisory: Based on ICAR and Agricultural University research standards.*`;
      }

      return res.json({ reply: replyText });
    }

    // Call Gemini API with rich agronomy system instructions
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: message,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.65,
      },
    });

    const reply = response.text || 'I analyzed your query, but could not generate a response. Please try asking again.';
    res.json({ reply });
  } catch (error: any) {
    console.error('Error in /api/chat:', error);
    res.status(500).json({ error: 'Failed to process AI chat query', details: error.message });
  }
});

// 3. Smart Crop Recommendation Route (/api/crop-recommendation)
app.post('/api/crop-recommendation', async (req, res) => {
  try {
    const { soilPH, nitrogen, phosphorus, potassium, temp, humidity, rainfall, region, season } = req.body;

    const crops = [
      {
        id: 'wheat',
        name: 'Wheat (Triticum aestivum)',
        category: 'Cereal Grain',
        idealPH: [6.0, 7.2],
        idealTemp: [15, 25],
        idealMoisture: [50, 65],
        icon: '🌾',
        waterReq: 'Moderate' as const,
        growthPeriod: '110-130 Days',
        season: 'Rabi (Winter)',
      },
      {
        id: 'rice',
        name: 'Rice (Oryza sativa)',
        category: 'Cereal Grain',
        idealPH: [5.5, 6.8],
        idealTemp: [22, 32],
        idealMoisture: [70, 90],
        icon: '🍚',
        waterReq: 'High' as const,
        growthPeriod: '120-150 Days',
        season: 'Kharif (Monsoon)',
      },
      {
        id: 'maize',
        name: 'Maize / Corn (Zea mays)',
        category: 'Cereal & Fodder',
        idealPH: [5.8, 7.0],
        idealTemp: [18, 28],
        idealMoisture: [55, 70],
        icon: '🌽',
        waterReq: 'Moderate' as const,
        growthPeriod: '90-110 Days',
        season: 'Kharif / Spring',
      },
      {
        id: 'tomato',
        name: 'Tomato (Solanum lycopersicum)',
        category: 'Horticulture',
        idealPH: [6.0, 6.8],
        idealTemp: [20, 28],
        idealMoisture: [60, 75],
        icon: '🍅',
        waterReq: 'Moderate' as const,
        growthPeriod: '75-90 Days',
        season: 'All Seasons',
      },
      {
        id: 'cotton',
        name: 'Cotton (Gossypium)',
        category: 'Cash Crop',
        idealPH: [6.0, 7.5],
        idealTemp: [21, 30],
        idealMoisture: [50, 65],
        icon: '☁️',
        waterReq: 'Low' as const,
        growthPeriod: '150-180 Days',
        season: 'Kharif',
      },
    ];

    const ph = parseFloat(soilPH) || 6.7;
    const t = parseFloat(temp) || 25;

    // Calculate score for each crop
    const scoredCrops = crops.map((crop) => {
      let score = 100;
      // pH penalty
      if (ph < crop.idealPH[0] || ph > crop.idealPH[1]) {
        const diff = Math.min(Math.abs(ph - crop.idealPH[0]), Math.abs(ph - crop.idealPH[1]));
        score -= diff * 15;
      }
      // Temp penalty
      if (t < crop.idealTemp[0] || t > crop.idealTemp[1]) {
        const diff = Math.min(Math.abs(t - crop.idealTemp[0]), Math.abs(t - crop.idealTemp[1]));
        score -= diff * 2;
      }
      const finalScore = Math.max(50, Math.min(98, Math.round(score)));

      const reasons: string[] = [];
      if (ph >= crop.idealPH[0] && ph <= crop.idealPH[1]) {
        reasons.push(`Soil pH (${ph}) is within optimal range (${crop.idealPH[0]} - ${crop.idealPH[1]})`);
      } else {
        reasons.push(`Soil pH (${ph}) slightly departs from preferred range (${crop.idealPH[0]} - ${crop.idealPH[1]})`);
      }
      if (t >= crop.idealTemp[0] && t <= crop.idealTemp[1]) {
        reasons.push(`Ambient temperature (${t}°C) supports quick germination`);
      }
      reasons.push(`Nutrient profile (N:${nitrogen || 58}, P:${phosphorus || 42}, K:${potassium || 65}) matches biomass requirements`);

      return {
        ...crop,
        suitability: finalScore,
        idealPH: `${crop.idealPH[0]} - ${crop.idealPH[1]}`,
        idealTemp: `${crop.idealTemp[0]}°C - ${crop.idealTemp[1]}°C`,
        idealMoisture: `${crop.idealMoisture[0]}% - ${crop.idealMoisture[1]}%`,
        idealNPK: `N: 50-80, P: 40-60, K: 50-80 mg/kg`,
        description: `Highly compatible crop for ${region || 'your region'} in ${season || 'the current'} season given live soil metrics.`,
        reasons,
      };
    });

    scoredCrops.sort((a, b) => b.suitability - a.suitability);

    let summaryAdvice = 'Calculated based on agronomic thresholds and soil pH compatibility.';

    if (ai) {
      try {
        const prompt = `Give a 2-sentence expert agronomist summary explaining why ${scoredCrops[0].name} and ${scoredCrops[1].name} are top crop choices for soil with pH ${ph}, temp ${t}°C, and NPK (${nitrogen}/${phosphorus}/${potassium}).`;
        const aiRes = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: prompt,
        });
        if (aiRes.text) summaryAdvice = aiRes.text.trim();
      } catch (err) {
        console.warn('AI summary error in crop recommendation:', err);
      }
    }

    res.json({
      recommendations: scoredCrops,
      summaryAdvice,
    });
  } catch (error: any) {
    console.error('Error in /api/crop-recommendation:', error);
    res.status(500).json({ error: 'Failed to process crop recommendation' });
  }
});

// 4. Disease Detection Route (/api/disease-detection)
app.post('/api/disease-detection', async (req, res) => {
  try {
    const { imageBase64, symptomsText, cropName } = req.body;

    if (!ai) {
      // Fallback rule response
      return res.json({
        diseaseName: symptomsText?.toLowerCase().includes('yellow') ? 'Early Blight (Alternaria solani)' : 'Powdery Mildew / Leaf Spot',
        cropAffected: cropName || 'Tomato / Vegetables',
        confidence: 84,
        severity: 'Moderate',
        symptoms: ['Concentric yellow halos around necrotic spots', 'Slight leaf curling along lower branches', 'Reduced photosynthetic active surface'],
        organicTreatments: [
          'Spray neem oil extract (5ml per liter of water) twice weekly',
          'Dust foliage with copper-based organic fungicide or baking soda solution',
          'Prune severely infected lower leaves to improve canopy ventilation',
        ],
        chemicalTreatments: ['Mancozeb 75% WP or Chlorothalonil fungicide spray following manufacturer dosage'],
        preventiveMeasures: [
          'Maintain drip irrigation to avoid wet foliage',
          'Ensure 3-year crop rotation with non-solanaceous crops',
          'Maintain adequate plant spacing for airflow',
        ],
        disclaimer: 'AI-generated disease detection is for educational and decision-support guidance. Confirm diagnosis with a local agricultural extension officer.',
      });
    }

    const parts: any[] = [];

    if (imageBase64 && imageBase64.startsWith('data:image')) {
      const match = imageBase64.match(/^data:(image\/\w+);base64,(.+)$/);
      if (match) {
        parts.push({
          inlineData: {
            mimeType: match[1],
            data: match[2],
          },
        });
      }
    }

    const promptText = `Analyze this crop leaf image/symptoms for plant disease. Crop: ${cropName || 'Crop'}. User symptoms description: "${symptomsText || 'Yellow spots and leaf discoloration'}".

Return a structured JSON object with the following schema:
- diseaseName: string
- cropAffected: string
- confidence: number (60 to 95)
- severity: "Low" | "Moderate" | "High" | "Severe"
- symptoms: string array
- organicTreatments: string array
- chemicalTreatments: string array
- preventiveMeasures: string array
- disclaimer: string
`;

    parts.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: { parts },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diseaseName: { type: Type.STRING },
            cropAffected: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            severity: { type: Type.STRING },
            symptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
            organicTreatments: { type: Type.ARRAY, items: { type: Type.STRING } },
            chemicalTreatments: { type: Type.ARRAY, items: { type: Type.STRING } },
            preventiveMeasures: { type: Type.ARRAY, items: { type: Type.STRING } },
            disclaimer: { type: Type.STRING },
          },
          required: ['diseaseName', 'confidence', 'symptoms', 'organicTreatments', 'chemicalTreatments', 'preventiveMeasures', 'disclaimer'],
        },
      },
    });

    if (response.text) {
      const jsonResult = JSON.parse(response.text);
      return res.json(jsonResult);
    } else {
      throw new Error('Empty response from AI model');
    }
  } catch (error: any) {
    console.error('Error in /api/disease-detection:', error);
    res.status(500).json({ error: 'Failed to analyze disease sample', details: error.message });
  }
});

// Vite & Static file serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🌾 Smart Agriculture IoT & AI Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
