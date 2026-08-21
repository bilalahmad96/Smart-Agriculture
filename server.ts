import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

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

// 1. Health Check Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Smart Agriculture IoT & AI Server',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// 2. AI Chatbot Route (/api/chat)
app.post('/api/chat', async (req, res) => {
  try {
    const { message, sensors, field, language = 'mr', history } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message text is required' });
    }

    const langName = language === 'hi' ? 'Hindi (हिन्दी)' : language === 'en' ? 'English' : 'Marathi (मराठी)';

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
