import React from 'react';
import { Sprout, CheckCircle2, AlertTriangle, Rocket, HeartHandshake, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const AboutAndScope: React.FC = () => {
  const { language, trans } = useLanguage();

  const advantages = language === 'mr' ? [
    'मातीतील ओलावा व हवामानाचे थेट निरीक्षण',
    'ठिबक सिंचनाद्वारे ३०% ते ४०% पाण्याची बचत',
    'संतुलित खतांचा वापर ज्यामुळे जमिनीची सुपीकता टिकते',
    'डेटावर आधारित योग्य पिकांची निवड',
    'ओलावा किंवा pH कमी-जास्त झाल्यास त्वरित सूचना',
    '२४/७ कृषी एआय सल्लागार मार्गदर्शन',
    'शेतीवरील अनावश्यक खर्चामध्ये कपात',
    'शेतकऱ्यांसाठी समजण्यास अत्यंत सोपे ॲप',
  ] : language === 'hi' ? [
    'मिट्टी की नमी और सूक्ष्म-मौसम की लाइव निगरानी',
    'ड्रिप सिंचाई द्वारा 30% से 40% पानी की बचत',
    'संतुलित उर्वरक उपयोग जिससे मिट्टी स्वस्थ रहे',
    'डेटा आधारित उपयुक्त फसल का चयन',
    'नमी या पीएच बदलाव पर तुरंत अलर्ट',
    '24/7 एआई कृषि सहायक का मार्गदर्शन',
    'खेती की लागत में उल्लेखनीय कमी',
    'किसानों के लिए बेहद सरल और सुलभ ऐप',
  ] : [
    'Real-time soil & micro-climate monitoring',
    'Up to 30%-40% water conservation via automated drip logic',
    'Optimized fertilizer usage preventing soil acidification',
    'Data-driven crop suitability matching',
    'Early detection of unfavorable moisture or pH shifts',
    '24/7 AI-powered agricultural decision support',
    'Reduced operational farming expenses',
    'Accessible web interface optimized for farmers',
  ];

  const limitations = language === 'mr' ? [
    'सेन्सरचे रॉड्स वेळोवेळी स्वच्छ व कॅलिब्रेट करणे आवश्यक',
    'क्लाउड डेटासाठी इंटरनेट किंवा मोबाइल नेटवर्कची गरज',
    'रासायनिक फवारणी करण्यापूर्वी कृषी अधिकाऱ्यांचा सल्ला घेणे',
    'अति चिकट मातीमध्ये सेन्सरची विशेष तपासणी आवश्यक',
    'शेतजमिनीतील हवामानानुसार उपकरणांची निगा राखणे',
  ] : language === 'hi' ? [
    'सेंसर प्रोब की समय-समय पर सफाई और कैलिब्रेशन जरूरी',
    'क्लाउड सिंक के लिए मोबाइल नेटवर्क या इंटरनेट जरूरी',
    'कीटनाशक छिड़काव से पहले कृषि विशेषज्ञ की सलाह लें',
    'अत्यधिक चिकनी मिट्टी में विशेष कैलिब्रेशन की जरूरत',
    'खेत के मौसम के अनुसार उपकरणों का रखरखाव आवश्यक',
  ] : [
    'Requires periodic physical sensor probe cleaning & calibration',
    'Relies on wireless internet or cellular connectivity for cloud sync',
    'AI advisory suggestions should be verified for chemical applications',
    'Extremely dense clay soils may require specialized moisture calibration',
    'Hardware maintenance is required under harsh weatherproof field conditions',
  ];

  const futureScope = language === 'mr' ? [
    'एआय आधारित पीक उत्पादन अंदाज मॉडेल',
    'ड्रोन कॅमेराद्वारे शेतातील पिकांचे हवाई निरीक्षण',
    'उपग्रह (Satellite) रिमोट सेन्सिंग डेटा जोडणी',
    'लांब अंतरासाठी LoRaWAN वायरलेस तंत्रज्ञान',
    'सौरऊर्जेवर चालणारे सेन्सर नोड्स',
    'ग्रामीण शेतकऱ्यांसाठी मराठी/हिंदी व्हॉइस (आवाज) बॉट',
    'बाजारभाव (मंडी भाव) थेट दाखवणे',
  ] : language === 'hi' ? [
    'एआई आधारित फसल उपज पूर्वानुमान मॉडल',
    'ड्रोन कैमरों से खेत का हवाई निरीक्षण',
    'उपग्रह (Satellite) रिमोट सेंसिंग डेटा जोड़ना',
    'लंबी दूरी के खेतों के लिए LoRaWAN तकनीक',
    'सोलर पावर्ड वायरलेस सेंसर नोड्स',
    'किसानों के लिए हिंदी/मराठी आवाज (Voice) बॉट',
    'मंडी भाव और बाजार मूल्य लाइव दिखाना',
  ] : [
    'AI-based crop yield forecasting models',
    'Multispectral drone imagery integration for canopy stress maps',
    'Satellite remote sensing data overlay',
    'LoRaWAN communication for multi-kilometer long-range farm fields',
    'Solar-powered self-charging IoT edge sensor nodes',
    'Multilingual voice-activated AI chatbot for rural farmers',
    'Market price integration for real-time crop selling decisions',
  ];

  return (
    <section id="about" className="py-16 bg-[#FDFCF7] text-[#1A1A1A] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section 1: About Project */}
        <div className="bg-[#507D2A] text-[#FDFCF7] rounded-md p-8 sm:p-12 border border-[#507D2A] shadow-2xs space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#8AA382]/20 text-[#FDFCF7] text-[10px] font-bold uppercase tracking-[0.2em]">
            <Sprout className="w-3.5 h-3.5 text-[#8AA382]" />
            <span>{trans.aboutBadge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight">
            {trans.aboutTitle}
          </h2>

          <p className="text-[#FDFCF7]/90 text-sm sm:text-base leading-relaxed max-w-4xl font-light">
            {trans.aboutDescription}
          </p>

          <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="bg-[#FDFCF7] text-[#1A1A1A] p-4 rounded-md border border-[#1A1A1A]/10">
              <span className="text-2xl font-serif font-bold text-[#507D2A]">100%</span>
              <span className="text-xs text-[#4A4A4A] block mt-1 font-medium">{trans.aboutRealtimeSensing}</span>
            </div>
            <div className="bg-[#FDFCF7] text-[#1A1A1A] p-4 rounded-md border border-[#1A1A1A]/10">
              <span className="text-2xl font-serif font-bold text-[#507D2A]">30%+</span>
              <span className="text-xs text-[#4A4A4A] block mt-1 font-medium">{trans.aboutWaterSavings}</span>
            </div>
            <div className="bg-[#FDFCF7] text-[#1A1A1A] p-4 rounded-md border border-[#1A1A1A]/10">
              <span className="text-2xl font-serif font-bold text-[#507D2A]">Gemini AI</span>
              <span className="text-xs text-[#4A4A4A] block mt-1 font-medium">{trans.aboutAgronomyEngine}</span>
            </div>
            <div className="bg-[#FDFCF7] text-[#1A1A1A] p-4 rounded-md border border-[#1A1A1A]/10">
              <span className="text-2xl font-serif font-bold text-[#507D2A]">ESP32</span>
              <span className="text-xs text-[#4A4A4A] block mt-1 font-medium">{trans.aboutEdgeController}</span>
            </div>
          </div>
        </div>

        {/* Section 2: Advantages vs Limitations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Advantages Card */}
          <div className="bg-white rounded-md p-6 sm:p-8 border border-[#1A1A1A]/10 shadow-2xs space-y-4">
            <div className="flex items-center space-x-2 text-[#507D2A] font-serif font-bold text-lg">
              <ShieldCheck className="w-5 h-5 text-[#507D2A]" />
              <h3 className="text-[#1A1A1A]">{trans.aboutAdvantages}</h3>
            </div>
            <div className="space-y-2.5 text-xs text-[#1A1A1A]">
              {advantages.map((adv, i) => (
                <div key={i} className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#507D2A] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{adv}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Limitations Card */}
          <div className="bg-white rounded-md p-6 sm:p-8 border border-[#1A1A1A]/10 shadow-2xs space-y-4">
            <div className="flex items-center space-x-2 text-[#507D2A] font-serif font-bold text-lg">
              <AlertTriangle className="w-5 h-5 text-[#507D2A]" />
              <h3 className="text-[#1A1A1A]">{trans.aboutLimitations}</h3>
            </div>
            <div className="space-y-2.5 text-xs text-[#1A1A1A]">
              {limitations.map((lim, i) => (
                <div key={i} className="flex items-start space-x-2.5">
                  <AlertTriangle className="w-4 h-4 text-[#507D2A] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{lim}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Section 3: Future Scope & Social Impact */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Future Scope */}
          <div className="bg-white rounded-md p-6 sm:p-8 border border-[#1A1A1A]/10 shadow-2xs space-y-4">
            <div className="flex items-center space-x-2 text-[#507D2A] font-serif font-bold text-lg">
              <Rocket className="w-5 h-5 text-[#507D2A]" />
              <h3 className="text-[#1A1A1A]">{trans.aboutFutureScope}</h3>
            </div>
            <div className="space-y-2.5 text-xs text-[#1A1A1A]">
              {futureScope.map((scope, i) => (
                <div key={i} className="flex items-start space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#507D2A] mt-2 shrink-0" />
                  <span className="leading-relaxed">{scope}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Social Impact */}
          <div className="bg-white rounded-md p-6 sm:p-8 border border-[#1A1A1A]/10 shadow-2xs space-y-4">
            <div className="flex items-center space-x-2 text-[#507D2A] font-serif font-bold text-lg">
              <HeartHandshake className="w-5 h-5 text-[#507D2A]" />
              <h3 className="text-[#1A1A1A]">{trans.aboutSocialImpact}</h3>
            </div>
            <p className="text-xs text-[#4A4A4A] leading-relaxed">
              {trans.aboutSocialImpactDesc}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

