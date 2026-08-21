import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  User, 
  Sparkles, 
  Copy, 
  Check, 
  ShieldAlert, 
  RefreshCw, 
  Cpu, 
  Sprout,
  Droplets,
  CloudSun,
  Layers,
  Bug,
  HelpCircle,
  X,
  Mic,
  AlertCircle,
  Volume2
} from 'lucide-react';
import { ChatMessage, SensorData, FarmField } from '../types';
import { useLanguage, Language } from '../context/LanguageContext';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { VoiceInputButton } from './VoiceInputButton';
import { SpeakerButton } from './SpeakerButton';
import { ChatLanguageSelector } from './ChatLanguageSelector';
import { getVoiceLanguageConfig } from '../data/voiceLanguages';

interface AIChatbotProps {
  sensorData: SensorData;
  activeField?: FarmField;
  isModalMode?: boolean;
  onClose?: () => void;
}

export const AIChatbot: React.FC<AIChatbotProps> = ({ 
  sensorData, 
  activeField,
  isModalMode = false,
  onClose 
}) => {
  const { language, setLanguage, trans } = useLanguage();
  const [chatLanguage, setChatLanguage] = useState<string>(language);

  // Sync chat language with global language when global language changes
  useEffect(() => {
    setChatLanguage(language);
  }, [language]);

  const handleLanguageChange = (newLang: string) => {
    setChatLanguage(newLang);
    if (newLang === 'mr' || newLang === 'hi' || newLang === 'en') {
      setLanguage(newLang as Language);
    }
  };

  const langConfig = getVoiceLanguageConfig(chatLanguage);

  // Localized welcome text generator
  const getWelcomeText = (lang: string, sData: SensorData) => {
    if (lang === 'mr') {
      return `### 🌱 नमस्कार शेतकरी बांधवांनो!
मी तुमचा **AI शेतकरी सहाय्यक** आहे. तुमच्या शेतातील थेट सेन्सर माहितीशी मी जोडलेला आहे.

**सध्याची माती व हवामान स्थिती:**
- जमिनीतील ओलावा (Moisture): **${sData.soilMoisture}%**
- मातीचा सामू (pH): **${sData.soilPH}**
- मातीचे तापमान: **${sData.soilTemp}°C**
- NPK पोषणद्रव्ये: **${sData.nitrogen}-${sData.phosphorus}-${sData.potassium} mg/kg**

🎤 **आवाजाचा वापर करा**: खालील **"बोलण्यासाठी दाबा"** बटणावर दाबून तुमचा प्रश्न थेट मराठीत बोला, किंवा **"उत्तर ऐका"** बटणावर दाबून उत्तर आवाजात ऐका!`;
    } else if (lang === 'hi') {
      return `### 🌱 नमस्कार किसान भाइयों!
मैं आपका **AI किसान सहायक** हूँ। आपके खेत के लाइव सेंसर डेटा से सीधे जुड़ा हुआ हूँ।

**वर्तमान मिट्टी और मौसम स्थिति:**
- मिट्टी की नमी (Moisture): **${sData.soilMoisture}%**
- मिट्टी का pH: **${sData.soilPH}**
- मिट्टी का तापमान: **${sData.soilTemp}°C**
- NPK पोषक तत्व: **${sData.nitrogen}-${sData.phosphorus}-${sData.potassium} mg/kg**

🎤 **आवाज का उपयोग करें**: नीचे **"बोलने के लिए दबाएँ"** बटन दबाकर अपना सवाल सीधे बोलें, या **"उत्तर सुनें"** बटन दबाकर उत्तर सुनें!`;
    } else {
      return `### 🌱 Welcome to AI Farmer Assistant
I am your agronomic advisor, directly linked to your live farm telemetry.

**Current Live Soil & Climate:**
- Soil Moisture: **${sData.soilMoisture}%**
- Soil pH: **${sData.soilPH}**
- Soil Temp: **${sData.soilTemp}°C**
- NPK Levels: **${sData.nitrogen}-${sData.phosphorus}-${sData.potassium} mg/kg**

🎤 **Voice Enabled**: Press the **"Speak"** button to speak your question naturally, or tap **"Listen"** on any response to hear it read aloud!`;
    }
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-msg',
      sender: 'ai',
      text: getWelcomeText(chatLanguage, sensorData),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [micBannerDismissed, setMicBannerDismissed] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Text-To-Speech Hook
  const {
    isSpeaking,
    activeMessageId,
    isSupported: isTtsSupported,
    speak,
    stop: stopSpeaking,
  } = useTextToSpeech({
    onError: (err) => console.warn('TTS error:', err),
  });

  // Speech-To-Text Hook
  const {
    isListening,
    isProcessing: isSpeechProcessing,
    interimTranscript,
    error: speechError,
    errorCode: speechErrorCode,
    isSupported: isSttSupported,
    permissionDenied: micPermissionDenied,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition({
    onResult: (finalText) => {
      setInputQuery(finalText);
      // Auto-send if the speech has substantial length
      if (finalText.trim().length > 3) {
        handleSendMessage(finalText);
      }
    },
    onError: (msg, code) => {
      console.warn('Speech recognition error:', code, msg);
    },
  });

  // Toggle Microphone
  const handleToggleMic = () => {
    if (isListening) {
      stopListening();
    } else {
      stopSpeaking(); // Stop any reading before listening
      setMicBannerDismissed(false);
      resetTranscript();
      startListening(langConfig.speechRecognitionLocale);
    }
  };

  // Update initial welcome message text when language changes without resetting ongoing conversations
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length > 1) return prev;
      return [
        {
          id: 'welcome-msg',
          sender: 'ai',
          text: getWelcomeText(chatLanguage, sensorData),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ];
    });
  }, [chatLanguage]);

  // Farmer-focused Quick Action categories
  const quickCategories = [
    { id: 'all', label: chatLanguage === 'mr' ? 'सर्व प्रश्न' : chatLanguage === 'hi' ? 'सभी प्रश्न' : 'All Queries', icon: Sparkles },
    { id: 'crops', label: trans.quickCrops, icon: Sprout },
    { id: 'irrigation', label: trans.quickIrrigation, icon: Droplets },
    { id: 'fertilizer', label: trans.quickFertilizer, icon: Layers },
    { id: 'disease', label: trans.quickDisease, icon: Bug },
    { id: 'weather', label: trans.quickWeather, icon: CloudSun },
  ];

  // Dynamic suggestion prompts based on active category and language
  const getSuggestionPrompts = () => {
    if (chatLanguage === 'mr') {
      switch (activeCategory) {
        case 'crops':
          return [
            'माझ्या शेतासाठी सध्या कोणते पीक सर्वोत्तम आहे?',
            'सोयाबीन व कापूस पिकाचे योग्य वाण कोणते?',
            'ऊस पिकाच्या फुटव्यांसाठी काय करावे?'
          ];
        case 'irrigation':
          return [
            `मातीतील ओलावा ${sensorData.soilMoisture}% आहे, पाणी कधी द्यावे?`,
            'ठिबक सिंचनाने पाणी देण्याचे योग्य वेळापत्रक काय?',
            'उन्हाळ्यात पाण्याचे बाष्पीभवन कसे रोखावे?'
          ];
        case 'fertilizer':
          return [
            `माझ्या मातीतील NPK (${sensorData.nitrogen}:${sensorData.phosphorus}:${sensorData.potassium}) साठी खत मात्रा सांगा.`,
            'सेंद्रिय जिवाणू खतांचा वापर कसा करावा?',
            'युरिया व डीएपी खतांची योग्य मात्रा किती असावी?'
          ];
        case 'disease':
          return [
            'पानांवर पिवळे डाग पडले आहेत, काय उपाय करावा?',
            'कापसावरील बोंडअळी व पांढरी माशी कशी रोखावी?',
            'कीड नियंत्रणासाठी जैविक उपाय काय आहेत?'
          ];
        case 'weather':
          return [
            'पुढील ३ दिवसांचा हवामान अंदाज आणि शेती सल्ला काय?',
            'अवकाळी पाऊस किंवा गारपिटीपासून पिकांचे संरक्षण कसे करावे?',
            'जास्त तापमानात पिकांचे रक्षण कसे करावे?'
          ];
        default:
          return [
            'माझ्या शेतासाठी सध्या कोणते पीक सर्वोत्तम आहे?',
            `मातीतील ओलावा ${sensorData.soilMoisture}% आहे, पाणी कधी द्यावे?`,
            'पानांवर पिवळे डाग पडले आहेत, काय उपाय करावा?',
            `मातीचा सामू (pH) ${sensorData.soilPH} आहे, सुधारणा कशी करावी?`
          ];
      }
    } else if (chatLanguage === 'hi') {
      switch (activeCategory) {
        case 'crops':
          return [
            'मेरी मिट्टी के लिए इस समय कौन सी फसल सबसे अच्छी है?',
            'सोयाबीन और कपास की उन्नत किस्में कौन सी हैं?',
            'गेहूं और चने की पैदावार कैसे बढ़ाएं?'
          ];
        case 'irrigation':
          return [
            `मिट्टी की नमी ${sensorData.soilMoisture}% है, सिंचाई कब करें?`,
            'ड्रिप इरिगेशन (टपक सिंचाई) का सही समय क्या है?',
            'गर्मियों में पानी का बेहतर प्रबंधन कैसे करें?'
          ];
        case 'fertilizer':
          return [
            `NPK स्तर (${sensorData.nitrogen}:${sensorData.phosphorus}:${sensorData.potassium}) के आधार पर खाद की सही मात्रा क्या है?`,
            'जैविक खाद और वर्मीकम्पोस्ट का उपयोग कैसे करें?',
            'डीएपी और यूरिया का संतुलित उपयोग कैसे करें?'
          ];
        case 'disease':
          return [
            'फसल के पत्ते पीले क्यों पड़ रहे हैं, क्या इलाज है?',
            'कीट और इल्ली नियंत्रण के प्राकृतिक और सुरक्षित उपाय क्या हैं?',
            'फंगस (फफूंद) रोग से फसल को कैसे बचाएं?'
          ];
        case 'weather':
          return [
            'आगामी मौसम पूर्वानुमान और आवश्यक कृषि सलाह क्या है?',
            'अत्यधिक गर्मी या बारिश में फसल की सुरक्षा कैसे करें?',
            'पाला या ठंड से फसलों का बचाव कैसे करें?'
          ];
        default:
          return [
            'मेरी मिट्टी के लिए इस समय कौन सी फसल सबसे अच्छी है?',
            `मिट्टी की नमी ${sensorData.soilMoisture}% है, सिंचाई कब करें?`,
            'फसल के पत्ते पीले क्यों पड़ रहे हैं, क्या इलाज है?',
            `मिट्टी का pH ${sensorData.soilPH} है, इसे कैसे सुधारें?`
          ];
      }
    } else {
      switch (activeCategory) {
        case 'crops':
          return [
            'Which crop is best suited for my soil right now?',
            'What are the high-yield varieties for cotton and soybean?',
            'Best intercropping practices for my region?'
          ];
        case 'irrigation':
          return [
            `Soil moisture is ${sensorData.soilMoisture}%. Should I run irrigation?`,
            'What is the optimal drip irrigation schedule?',
            'How to minimize evapotranspiration in dry weather?'
          ];
        case 'fertilizer':
          return [
            `Recommend fertilizer dosage for NPK (${sensorData.nitrogen}:${sensorData.phosphorus}:${sensorData.potassium}).`,
            'How to apply organic bio-fertilizers properly?',
            'Best balanced nutrient mix for flowering stage?'
          ];
        case 'disease':
          return [
            'Why are crop leaves turning yellow, and what is the organic remedy?',
            'How to control bollworms and whiteflies safely?',
            'Integrated Pest Management (IPM) guidelines for fungal rot?'
          ];
        case 'weather':
          return [
            'Weather advisory & climate precautions for the next 3 days?',
            'How to protect standing crops from heat stress?',
            'Precautionary measures for unseasonal rainfall?'
          ];
        default:
          return [
            'Which crop is suitable for my soil right now?',
            `Soil moisture is ${sensorData.soilMoisture}%. Should I irrigate?`,
            'Why are crop leaves turning yellow?',
            `Is my soil pH of ${sensorData.soilPH} suitable for vegetables?`
          ];
      }
    }
  };

  const scrollChatContainer = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    // Stop speaking and stop listening when sending
    stopSpeaking();
    stopListening();

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);
    setTimeout(() => scrollChatContainer(), 50);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          sensors: sensorData,
          field: activeField,
          language: chatLanguage,
        }),
      });

      const data = await response.json();

      const aiMsgId = `ai-${Date.now()}`;
      const aiReplyText = data.reply || (chatLanguage === 'mr' 
        ? 'माफ करा, माहिती मिळवण्यात अडचण आली. कृपया पुन्हा प्रयत्न करा.' 
        : chatLanguage === 'hi'
        ? 'क्षमा करें, सलाह प्राप्त करने में त्रुटि हुई। कृपया पुनः प्रयास करें।'
        : 'I processed your request, but could not retrieve a detailed agronomic response.');

      const aiMsg: ChatMessage = {
        id: aiMsgId,
        sender: 'ai',
        text: aiReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setTimeout(() => scrollChatContainer(), 80);
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackText = chatLanguage === 'mr'
        ? `### ⚠️ माहिती सूचना
कनेक्शनमध्ये थोडा वेळ लागत आहे. तुमच्या सध्याच्या मातीतील ओलावा (**${sensorData.soilMoisture}%**) आणि pH (**${sensorData.soilPH}**) नुसार पिकांसाठी ओलावा ५५% ते ७०% दरम्यान राखणे उत्तम ठरते.`
        : chatLanguage === 'hi'
        ? `### ⚠️ सूचना
सर्वर से जुड़ने में समय लग रहा है। आपकी वर्तमान मिट्टी नमी (**${sensorData.soilMoisture}%**) और pH (**${sensorData.soilPH}**) के अनुसार नमी ५५% से ७०% बनाए रखना फसलों के लिए सर्वोत्तम है।`
        : `### ⚠️ Connection Notice
Network delay reaching AgriAI. Based on soil moisture (**${sensorData.soilMoisture}%**) and pH (**${sensorData.soilPH}**), maintaining 55%-70% moisture is recommended.`;

      const errorMsg: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: 'ai',
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
      setTimeout(() => scrollChatContainer(), 80);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Simple Markdown text renderer helper
  const renderMarkdownText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      if (line.startsWith('### ')) {
        return <h3 key={idx} className="text-base sm:text-lg font-serif font-bold text-[#507D2A] mt-3 mb-1.5">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={idx} className="text-lg sm:text-xl font-serif font-bold text-[#1A1A1A] mt-4 mb-2">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return <strong key={idx} className="block text-[#507D2A] font-bold mt-2">{line.replace(/\*\*/g, '')}</strong>;
      }
      if (line.startsWith('- ') || line.startsWith('* ')) {
        return (
          <li key={idx} className="ml-4 list-disc text-[#1A1A1A] my-1 text-sm sm:text-base leading-relaxed">
            {line.replace(/^[-*]\s+/, '')}
          </li>
        );
      }
      if (line.match(/^\d+\.\s/)) {
        return (
          <li key={idx} className="ml-4 list-decimal text-[#1A1A1A] my-1 text-sm sm:text-base leading-relaxed">
            {line.replace(/^\d+\.\s+/, '')}
          </li>
        );
      }
      if (!line.trim()) {
        return <div key={idx} className="h-2" />;
      }

      // Format inline bold text
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={idx} className="text-sm sm:text-base text-[#1A1A1A] leading-relaxed my-1.5">
          {parts.map((p, i) =>
            p.startsWith('**') && p.endsWith('**') ? (
              <strong key={i} className="text-[#507D2A] font-bold">{p.slice(2, -2)}</strong>
            ) : (
              p
            )
          )}
        </p>
      );
    });
  };

  const containerContent = (
    <div className="space-y-6">
      {/* Header & Subtitle */}
      {!isModalMode && (
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F4F5EE] border border-[#507D2A]/20 text-[#507D2A] text-xs font-bold uppercase tracking-wider">
            <Bot className="w-4 h-4 text-[#507D2A]" />
            <span>{trans.aiAssistantHeader}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            {trans.aiAssistantTitle}
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base leading-relaxed">
            {trans.aiAssistantSubtitle}
          </p>
        </div>
      )}

      {/* Control & Language Bar */}
      <div className="bg-[#F4F5EE] border border-[#1A1A1A]/10 rounded-xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <ChatLanguageSelector
          currentLanguage={chatLanguage}
          onSelectLanguage={handleLanguageChange}
          disabled={isLoading || isListening}
        />

        <div className="flex items-center space-x-2 text-xs font-medium text-[#4A4A4A]">
          <span className="flex items-center space-x-1 bg-white px-2.5 py-1 rounded-md border border-[#1A1A1A]/10">
            <Mic className="w-3.5 h-3.5 text-[#507D2A]" />
            <span>{chatLanguage === 'mr' ? 'आवाज इनपुट चालू' : chatLanguage === 'hi' ? 'वॉइस इनपुट सक्रिय' : 'Voice Enabled'}</span>
          </span>
          <span className="flex items-center space-x-1 bg-white px-2.5 py-1 rounded-md border border-[#1A1A1A]/10">
            <Volume2 className="w-3.5 h-3.5 text-[#507D2A]" />
            <span>{chatLanguage === 'mr' ? 'आवाज वाचन चालू' : chatLanguage === 'hi' ? 'वॉइस वाचन सक्रिय' : 'TTS Enabled'}</span>
          </span>
        </div>
      </div>

      {/* Live Sensor Memory Bar */}
      <div className="bg-[#507D2A] text-[#FDFCF7] rounded-xl p-3.5 sm:p-4 border border-[#507D2A] flex flex-wrap items-center justify-between gap-3 text-xs shadow-xs">
        <div className="flex items-center space-x-2">
          <Cpu className="w-4 h-4 text-[#8AA382] animate-pulse" />
          <span className="font-bold uppercase tracking-wider text-xs">{trans.liveTelemetryTitle}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="bg-[#1A1A1A] text-[#FDFCF7] px-2.5 py-1 rounded-md border border-[#8AA382]/30">
            {trans.soilMoistureLabel}: {sensorData.soilMoisture}%
          </span>
          <span className="bg-[#1A1A1A] text-[#FDFCF7] px-2.5 py-1 rounded-md border border-[#8AA382]/30">
            pH: {sensorData.soilPH}
          </span>
          <span className="bg-[#1A1A1A] text-[#FDFCF7] px-2.5 py-1 rounded-md border border-[#8AA382]/30">
            {sensorData.soilTemp}°C
          </span>
          <span className="bg-[#1A1A1A] text-[#FDFCF7] px-2.5 py-1 rounded-md border border-[#8AA382]/30">
            NPK: {sensorData.nitrogen}-{sensorData.phosphorus}-{sensorData.potassium}
          </span>
        </div>
      </div>

      {/* Microphone Permission Warning / Notice */}
      {micPermissionDenied && !micBannerDismissed && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-amber-900 flex items-start justify-between gap-3 text-xs sm:text-sm animate-in fade-in duration-200">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold">
                {chatLanguage === 'mr'
                  ? 'मायक्रोफोन परवानगी आवश्यक आहे'
                  : chatLanguage === 'hi'
                  ? 'माइक्रोफ़ोन अनुमति आवश्यक है'
                  : 'Microphone Permission Required'}
              </strong>
              <p className="mt-0.5">
                {chatLanguage === 'mr'
                  ? 'कृपया आपल्या ब्राउझर सेटिंग्जमध्ये जाऊन मायक्रोफोन परवानगी सुरू (Allow) करा. आपण खाली टाइप करूनही प्रश्न विचारू शकता.'
                  : chatLanguage === 'hi'
                  ? 'कृपया अपने ब्राउज़र सेटिंग्स में जाकर माइक्रोफ़ोन की अनुमति चालू (Allow) करें। आप नीचे टाइप करके भी सवाल पूछ सकते हैं।'
                  : 'Microphone permission is required to use voice input. Please allow microphone access in your browser settings, or continue typing below.'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setMicBannerDismissed(true)}
            className="p-1 hover:bg-amber-100 rounded-md text-amber-700"
            aria-label="Dismiss warning"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Quick Action Category Tabs for Farmers */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#507D2A]">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{trans.quickActionsHeading}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {quickCategories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all border shadow-2xs cursor-pointer ${
                  isSelected 
                    ? 'bg-[#507D2A] text-[#FDFCF7] border-[#507D2A] shadow-sm' 
                    : 'bg-[#F4F5EE] hover:bg-[#E8EBDF] text-[#1A1A1A] border-[#1A1A1A]/10'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#8AA382]' : 'text-[#507D2A]'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat Window Container */}
      <div className="bg-white rounded-xl border border-[#1A1A1A]/15 shadow-sm flex flex-col h-[540px] sm:h-[620px] overflow-hidden">
        
        {/* Chat Messages Feed */}
        <div ref={messagesContainerRef} className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 bg-[#FCFBF7]">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            const isThisMsgSpeaking = isSpeaking && activeMessageId === msg.id;

            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 shadow-2xs ${
                    isUser
                      ? 'bg-[#507D2A] text-[#FDFCF7]'
                      : 'bg-[#F4F5EE] border border-[#507D2A]/20 text-[#507D2A] font-bold'
                  }`}
                >
                  {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5 text-[#507D2A]" />}
                </div>

                <div className={`max-w-[92%] sm:max-w-[85%] space-y-2`}>
                  <div
                    className={`p-4 sm:p-5 rounded-xl shadow-2xs ${
                      isUser
                        ? 'bg-[#507D2A] text-[#FDFCF7]'
                        : isThisMsgSpeaking
                        ? 'bg-white border-2 border-[#507D2A] text-[#1A1A1A] ring-2 ring-[#507D2A]/20'
                        : 'bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]'
                    }`}
                  >
                    {isUser ? (
                      <p className="text-sm sm:text-base font-medium leading-relaxed">{msg.text}</p>
                    ) : (
                      <div className="prose max-w-none">
                        {renderMarkdownText(msg.text)}
                      </div>
                    )}
                  </div>

                  {/* Action Toolbar for AI message */}
                  {!isUser && (
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A4A4A] px-1">
                      <span className="font-mono text-[11px]">{msg.timestamp}</span>
                      <span>•</span>
                      
                      {/* Speaker / Text-to-Speech Button */}
                      <SpeakerButton
                        isSpeaking={isThisMsgSpeaking}
                        isSupported={isTtsSupported}
                        language={chatLanguage}
                        onClick={() => speak(msg.text, chatLanguage, msg.id)}
                      />

                      {/* Copy Text Button */}
                      <button
                        onClick={() => handleCopyText(msg.id, msg.text)}
                        className="hover:text-[#507D2A] px-2 py-1 rounded bg-[#F4F5EE] hover:bg-[#E8EBDF] border border-[#1A1A1A]/10 flex items-center space-x-1 transition-colors font-semibold uppercase tracking-wider text-[11px] cursor-pointer"
                        title={trans.copyBtn}
                      >
                        {copiedId === msg.id ? <Check className="w-3 h-3 text-[#507D2A]" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === msg.id ? trans.copiedBtn : trans.copyBtn}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Loading Typing Indicator */}
          {isLoading && (
            <div className="flex items-start space-x-3">
              <div className="w-9 h-9 rounded-lg bg-[#F4F5EE] border border-[#507D2A]/20 text-[#507D2A] flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-[#507D2A]" />
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#1A1A1A]/10 text-xs sm:text-sm text-[#507D2A] flex items-center space-x-2 shadow-2xs font-medium">
                <RefreshCw className="w-4 h-4 animate-spin text-[#507D2A]" />
                <span>{trans.aiAnalyzingMsg}</span>
              </div>
            </div>
          )}
        </div>

        {/* Live Speech Recognition Overlay Banner */}
        {isListening && (
          <div className="px-4 py-3 bg-rose-50 border-t border-rose-200 flex items-center justify-between gap-3 animate-in fade-in duration-150">
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <span className="relative flex h-3.5 w-3.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-rose-600"></span>
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-rose-800 flex items-center space-x-1.5">
                  <span>
                    {chatLanguage === 'mr'
                      ? 'मायक्रोफोन चालू आहे... स्पष्ट बोला'
                      : chatLanguage === 'hi'
                      ? 'माइक्रोफ़ोन चालू है... स्पष्ट बोलें'
                      : 'Microphone Active... Speak clearly'}
                  </span>
                  <span className="text-[11px] text-rose-600 font-normal">({langConfig.nativeName})</span>
                </div>
                <p className="text-xs sm:text-sm text-rose-950 truncate font-medium mt-0.5 italic">
                  {interimTranscript || (chatLanguage === 'mr' ? 'तुमचा आवाज ऐकत आहे...' : chatLanguage === 'hi' ? 'आपकी आवाज सुन रहे हैं...' : 'Listening for your voice...')}
                </p>
              </div>
            </div>
            <button
              onClick={stopListening}
              className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-md text-xs font-bold shrink-0 cursor-pointer shadow-2xs"
            >
              {chatLanguage === 'mr' ? 'पूर्ण झाले' : chatLanguage === 'hi' ? 'हो गया' : 'Done'}
            </button>
          </div>
        )}

        {/* Prompt Suggestions Bar */}
        <div className="p-3 bg-[#F4F5EE] border-t border-[#1A1A1A]/10 overflow-x-auto flex items-center space-x-2 scrollbar-none">
          <span className="text-xs uppercase tracking-wider font-bold text-[#507D2A] shrink-0 px-1.5 flex items-center space-x-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{trans.suggestedQuestionsHeading}:</span>
          </span>
          {getSuggestionPrompts().map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              disabled={isLoading || isListening}
              className="shrink-0 px-3.5 py-2 bg-white hover:bg-[#507D2A] text-[#1A1A1A] hover:text-[#FDFCF7] rounded-lg text-xs sm:text-sm font-medium border border-[#1A1A1A]/10 transition-all text-left shadow-2xs hover:border-[#507D2A] cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Field with Microphone Button */}
        <div className="p-3 sm:p-4 bg-white border-t border-[#1A1A1A]/10 flex items-center space-x-2 sm:space-x-3">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={
              isListening
                ? (chatLanguage === 'mr' ? 'ऐकत आहे... बोला...' : chatLanguage === 'hi' ? 'सुन रहे हैं... बोलिए...' : 'Listening... Speak now...')
                : trans.chatPlaceholder
            }
            disabled={isLoading}
            className="flex-1 bg-[#FDFCF7] text-[#1A1A1A] placeholder-[#666666] text-sm sm:text-base rounded-lg px-4 py-3 border border-[#1A1A1A]/20 focus:outline-none focus:border-[#507D2A] focus:ring-1 focus:ring-[#507D2A] transition-colors"
          />

          {/* Farmer-Friendly Voice Input Button */}
          <VoiceInputButton
            isListening={isListening}
            isProcessing={isSpeechProcessing}
            isSupported={isSttSupported}
            language={chatLanguage}
            onClick={handleToggleMic}
            disabled={isLoading}
          />

          {/* Send Button */}
          <button
            onClick={() => handleSendMessage()}
            disabled={isLoading || !inputQuery.trim()}
            className="px-4 sm:px-6 py-3 bg-[#507D2A] hover:bg-[#1A1A1A] disabled:opacity-50 text-[#FDFCF7] font-bold text-xs sm:text-sm uppercase tracking-wider rounded-lg shadow-2xs flex items-center space-x-2 transition-all shrink-0 cursor-pointer"
          >
            <span className="hidden sm:inline">{trans.sendBtn}</span>
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Safety & Advisory Disclaimer Banner */}
      <div className="bg-[#F4F5EE] p-4 rounded-xl border border-[#507D2A]/20 text-xs sm:text-sm text-[#4A4A4A] flex items-start space-x-3">
        <ShieldAlert className="w-5 h-5 text-[#507D2A] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>{chatLanguage === 'mr' ? 'शेतकरी सल्ला सूचना:' : chatLanguage === 'hi' ? 'किसान सुरक्षा सलाह:' : 'Agronomic Safety Advisory:'}</strong> {trans.safetyAdvisoryText}
        </p>
      </div>
    </div>
  );

  if (isModalMode) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-[#FDFCF7] w-full max-w-4xl max-h-[92vh] rounded-2xl shadow-2xl border border-[#507D2A]/30 overflow-hidden flex flex-col">
          {/* Modal Header */}
          <div className="bg-[#507D2A] text-[#FDFCF7] px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-[#1A1A1A] flex items-center justify-center text-[#FDFCF7]">
                <Bot className="w-5 h-5 text-[#8AA382]" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg">{trans.aiAssistantTitle}</h3>
                <p className="text-[11px] text-[#8AA382]">{trans.aiAssistantHeader}</p>
              </div>
            </div>
            {onClose && (
              <button
                onClick={() => {
                  stopSpeaking();
                  stopListening();
                  onClose();
                }}
                className="p-2 hover:bg-[#1A1A1A] rounded-lg transition-colors text-[#FDFCF7] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Modal Body */}
          <div className="p-4 sm:p-6 overflow-y-auto flex-1">
            {containerContent}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id="chatbot" className="py-16 bg-[#FDFCF7] text-[#1A1A1A] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {containerContent}
      </div>
    </section>
  );
};
