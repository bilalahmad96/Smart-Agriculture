import React, { useState } from 'react';
import { Star, MessageSquare, ChevronDown, ChevronUp, Mail, Phone, MapPin, Send, CheckCircle2, Heart } from 'lucide-react';
import { FeedbackEntry } from '../types';
import { sampleFeedbacks } from '../data/agriculturalData';
import { useLanguage } from '../context/LanguageContext';

export const CommunityAndFAQ: React.FC = () => {
  const { language, trans } = useLanguage();
  const [feedbacks, setFeedbacks] = useState<FeedbackEntry[]>(sampleFeedbacks);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const getLocalizedFeedback = (fb: FeedbackEntry) => {
    if (fb.id === 'f-101') {
      return {
        ...fb,
        name: language === 'mr' ? 'राजेश पाटील' : language === 'hi' ? 'राजेश पटेल' : fb.name,
        role: language === 'mr' ? 'प्रगतिशील शेतकरी' : language === 'hi' ? 'किसान' : fb.role,
        location: language === 'mr' ? 'नाशिक, महाराष्ट्र' : language === 'hi' ? 'पंजाब, भारत' : fb.location,
        comment: language === 'mr' 
          ? 'मातीतील ओलावा ट्रॅकिंग आणि AI सिंचन सल्ल्यामुळे माझ्या गव्हाच्या पिकात ३०% पाण्याची बचत झाली आणि पिकाची वाढही उत्तम झाली!' 
          : language === 'hi' 
          ? 'लाइव मृदा नमी ट्रैकिंग और AI सिंचाई सलाह से गेहूं की फसल में 30% से अधिक पानी की बचत हुई। बहुत उपयोगी ऐप है!' 
          : fb.comment,
      };
    }
    if (fb.id === 'f-102') {
      return {
        ...fb,
        name: language === 'mr' ? 'डॉ. अनिता शर्मा' : language === 'hi' ? 'डॉ. अनीता शर्मा' : fb.name,
        role: language === 'mr' ? 'कृषी शास्त्रज्ञ' : language === 'hi' ? 'कृषि वैज्ञानिक' : fb.role,
        location: language === 'mr' ? 'कृषी संशोधन केंद्र' : language === 'hi' ? 'कृषि अनुसंधान संस्थान' : fb.location,
        comment: language === 'mr' 
          ? 'मातीतील NPK पोषण सेन्सर आणि AI पीक शिफारसींचा उत्तम समन्वय. शेतकऱ्यांना अचूक व शास्त्रीय माहिती मिळते.' 
          : language === 'hi' 
          ? 'मिट्टी के NPK पोषण सेंसर और AI फसल सुझावों का बेहतरीन एकीकरण। किसानों के लिए अत्यंत लाभकारी।' 
          : fb.comment,
      };
    }
    if (fb.id === 'f-103') {
      return {
        ...fb,
        name: language === 'mr' ? 'सचिन गायकवाड' : language === 'hi' ? 'सचिन गायकवाड़' : fb.name,
        role: language === 'mr' ? 'कृषी विद्यार्थी' : language === 'hi' ? 'कृषि छात्र' : fb.role,
        location: language === 'mr' ? 'कृषी विद्यापीठ' : language === 'hi' ? 'कृषि विश्वविद्यालय' : fb.location,
        comment: language === 'mr' 
          ? 'स्मार्ट शेती आणि सेन्सर सिस्टीम समजण्यासाठी हे ॲप अत्यंत मार्गदर्शक ठरले आहे.' 
          : language === 'hi' 
          ? 'स्मार्ट कृषि तकनीक और सेंसर सिस्टम को सीखने के लिए यह ऐप बहुत ही सरल और व्यावहारिक है।' 
          : fb.comment,
      };
    }
    return fb;
  };

  // Form State
  const [formName, setFormName] = useState('');
  const [formRole, setFormRole] = useState<'Farmer' | 'Student' | 'Agronomist' | 'Researcher' | 'Tech Enthusiast'>('Farmer');
  const [formLocation, setFormLocation] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [formComment, setFormComment] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formComment) return;

    const newEntry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      name: formName,
      role: formRole,
      location: formLocation || (language === 'mr' ? 'महाराष्ट्र' : language === 'hi' ? 'भारत' : 'Global'),
      rating: formRating,
      usefulnessRating: formRating,
      comment: formComment,
      date: new Date().toISOString().split('T')[0],
    };

    setFeedbacks([newEntry, ...feedbacks]);
    setSubmittedNotice(true);
    setFormName('');
    setFormComment('');
    setFormLocation('');
    setTimeout(() => setSubmittedNotice(false), 4000);
  };

  const faqs = language === 'mr' ? [
    {
      q: 'स्मार्ट शेती म्हणजे काय?',
      a: 'स्मार्ट शेती (प्रिसिजन फार्मिंग) मध्ये मातीचे सेन्सर, एआय अल्गोरिदम, हवामान अंदाज आणि स्वयंचलित सिंचन तंत्रज्ञानाचा वापर करून पिकांचे योग्य व्यवस्थापन केले जाते आणि शेतकऱ्यांना अचूक निर्णय घेण्यास मदत होते.',
    },
    {
      q: 'मातीचे आयओटी (IoT) सेन्सर कोणती माहिती मोजतात?',
      a: 'हे सेन्सर मातीतील ओलावा (%), मातीचे तापमान (°C), मातीचा सामू (pH), नायट्रोजन (N), फॉस्फरस (P), पोटॅश (K) आणि बाहेरील हवेचे तापमान व आर्द्रता मोजतात.',
    },
    {
      q: 'कृषी एआय (AgriAI) चॅटबॉट मला कशी मदत करतो?',
      a: 'हा चॅटबॉट तुमच्या शेतातील सेन्सर डेटा वाचून पाणी कधी द्यावे, कोणती खते वापरावीत, रोग कसा ओळखावा आणि हवामानानुसार पिकांचे संरक्षण कसे करावे याबद्दल सोप्या भाषेत मार्गदर्शन करतो.',
    },
    {
      q: 'हे ॲप पाण्याची मोटर आपोआप सुरू किंवा बंद करू शकते का?',
      a: 'होय, स्मार्ट सिंचन मोड सुरू असताना मातीतील ओलावा कमी झाल्यास मोटर आपोआप सुरू होते आणि पाऊस आल्यास किंवा ओलावा पुरेसा झाल्यास आपोआप बंद होते.',
    },
    {
      q: 'हे ॲप वापरण्यासाठी काही शुल्क आहे का?',
      a: 'नाही, हे ॲप सर्व शेतकरी बांधवांसाठी पूर्णपणे मोफत आणि सुलभ वापरता येईल असे बनवले आहे.',
    },
  ] : language === 'hi' ? [
    {
      q: 'स्मार्ट कृषि क्या है?',
      a: 'स्मार्ट कृषि में मिट्टी के सेंसर, एआई तकनीक, मौसम पूर्वानुमान और ऑटोमैटिक सिंचाई का उपयोग करके फसलों का बेहतर प्रबंधन किया जाता है ताकि पानी और खाद की बचत के साथ पैदावार बढ़े।',
    },
    {
      q: 'मिट्टी के सेंसर कौन-सी जानकारी मापते हैं?',
      a: 'यह सेंसर मिट्टी की नमी (%), तापमान (°C), पीएच (pH), नाइट्रोजन (N), फास्फोरस (P), पोटाश (K) और हवा की आर्द्रता को सटीकता से मापते हैं।',
    },
    {
      q: 'कृषि एआई (AgriAI) चैटबॉट कैसे मदद करता है?',
      a: 'यह चैटबॉट खेत के लाइव डेटा को देखकर सिंचाई, खाद की मात्रा, फसल सुरक्षा और कीट-रोग प्रबंधन पर तुरंत सटीक सलाह देता है।',
    },
    {
      q: 'क्या यह मोटर पंप को अपने-आप चला और बंद कर सकता है?',
      a: 'हाँ, स्मार्ट सिंचाई मोड में मिट्टी सूखने पर मोटर अपने-आप चालू हो जाती है और पर्याप्त पानी मिलने या बारिश होने पर बंद हो जाती है।',
    },
    {
      q: 'क्या इस ऐप का उपयोग निःशुल्क है?',
      a: 'हाँ, यह ऐप सभी किसान भाइयों के लिए पूरी तरह से मुफ़्त और उपयोग में बेहद आसान है।',
    },
  ] : [
    {
      q: 'What is Smart Agriculture?',
      a: 'Smart Agriculture (Precision Farming) uses digital technologies such as IoT soil sensors, AI algorithms, cloud computing, and automated irrigation controls to monitor crop micro-climates and help farmers make precise, data-driven decisions.',
    },
    {
      q: 'What parameters do the IoT soil sensors measure?',
      a: 'The hardware system measures soil moisture (volumetric water content %), soil temperature (°C), soil pH (acidity/alkalinity), Nitrogen (N), Phosphorus (P), Potassium (K), ambient air temperature, relative humidity, and rainfall levels.',
    },
    {
      q: 'What does the AgriAI Chatbot do?',
      a: 'The AgriAI Assistant analyzes your real-time sensor metrics and answers questions regarding irrigation timing, crop suitability, fertilizer formulations, disease symptoms, and pest management with structured, farmer-friendly guidance.',
    },
    {
      q: 'Can this system automatically control water pumps?',
      a: 'Yes. The system features automated relay pump control that triggers drip irrigation when soil moisture falls below target thresholds (e.g., 55%), with safety holds when rain is detected.',
    },
    {
      q: 'Does the chatbot replace qualified agricultural extension officers?',
      a: 'No. The AI chatbot is a decision-support and educational guidance tool. For severe crop diseases or regulated pesticide/chemical applications, always consult local agronomy experts.',
    },
  ];

  return (
    <section id="contact" className="py-16 bg-[#1A1A1A] text-[#FDFCF7] border-t border-[#1A1A1A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section 1: Community Feedback & Reviews */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#507D2A]/30 border border-[#507D2A]/50 text-[#8AA382] text-xs font-bold uppercase tracking-wider">
              <MessageSquare className="w-4 h-4 text-[#8AA382]" />
              <span>{trans.communityBadge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#FDFCF7] tracking-tight">
              {trans.communityTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Feedback Form Card */}
            <div className="lg:col-span-5 bg-[#262626] rounded-md p-6 border border-white/10 shadow-2xs space-y-4">
              <h3 className="text-base font-serif font-bold text-[#FDFCF7]">{trans.communityShareExperience}</h3>

              <form onSubmit={handleFeedbackSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block text-white/70 mb-1">{trans.communityYourName}</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder={language === 'mr' ? 'उदा. रमेश पाटील' : language === 'hi' ? 'उदा. रमेश कुमार' : 'e.g., Ramesh Kumar'}
                    className="w-full bg-[#1A1A1A] text-[#FDFCF7] rounded-md px-3 py-2 border border-white/15 focus:border-[#507D2A] outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-white/70 mb-1">{trans.communityRole}</label>
                    <select
                      value={formRole}
                      onChange={(e) => setFormRole(e.target.value as any)}
                      className="w-full bg-[#1A1A1A] text-[#FDFCF7] rounded-md px-3 py-2 border border-white/15 focus:border-[#507D2A] outline-hidden"
                    >
                      <option value="Farmer">{trans.communityRoleFarmer}</option>
                      <option value="Student">{trans.communityRoleStudent}</option>
                      <option value="Agronomist">{trans.communityRoleAgronomist}</option>
                      <option value="Researcher">{trans.communityRoleResearcher}</option>
                      <option value="Tech Enthusiast">{trans.communityRoleTech}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white/70 mb-1">{trans.communityLocation}</label>
                    <input
                      type="text"
                      value={formLocation}
                      onChange={(e) => setFormLocation(e.target.value)}
                      placeholder={language === 'mr' ? 'उदा. नाशिक' : language === 'hi' ? 'उदा. इंदौर' : 'e.g., Pune, India'}
                      className="w-full bg-[#1A1A1A] text-[#FDFCF7] rounded-md px-3 py-2 border border-white/15 focus:border-[#507D2A] outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/70 mb-1">{trans.communityRating}</label>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormRating(star)}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-5 h-5 ${star <= formRating ? 'text-amber-400 fill-amber-400' : 'text-white/30'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-white/70 mb-1">{trans.communityComment}</label>
                  <textarea
                    rows={3}
                    required
                    value={formComment}
                    onChange={(e) => setFormComment(e.target.value)}
                    placeholder={trans.communityCommentPlaceholder}
                    className="w-full bg-[#1A1A1A] text-[#FDFCF7] rounded-md px-3 py-2 border border-white/15 focus:border-[#507D2A] outline-hidden"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#507D2A] hover:bg-[#639934] text-[#FDFCF7] font-bold text-xs uppercase tracking-wider rounded-md shadow-2xs flex items-center justify-center space-x-2 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{trans.communitySubmitFeedback}</span>
                </button>

                {submittedNotice && (
                  <div className="p-3 bg-[#507D2A]/20 text-[#8AA382] rounded-md text-xs flex items-center space-x-2 border border-[#507D2A]">
                    <CheckCircle2 className="w-4 h-4 text-[#8AA382] shrink-0" />
                    <span>{trans.communitySubmittedNotice}</span>
                  </div>
                )}
              </form>
            </div>

            {/* Feed List */}
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold text-white/60 uppercase tracking-wider block">{trans.communityReviewsHeader}</span>
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {feedbacks.map((rawFb) => {
                  const fb = getLocalizedFeedback(rawFb);
                  return (
                    <div key={fb.id} className="bg-[#262626] rounded-md p-4 border border-white/10 shadow-2xs">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <span className="font-bold text-[#FDFCF7] text-sm">{fb.name}</span>
                          <span className="text-[11px] text-[#8AA382] ml-2 font-medium">
                            ({fb.role} • {fb.location})
                          </span>
                        </div>
                        <div className="flex items-center space-x-0.5">
                          {[...Array(fb.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed">{fb.comment}</p>
                      <span className="text-[10px] text-white/40 mt-2 block">{fb.date}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* Section 2: FAQ Accordion */}
        <div className="pt-10 border-t border-white/10 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#FDFCF7]">{trans.faqTitle}</h2>
            <p className="text-white/60 text-xs sm:text-sm mt-1">
              {trans.faqSubtitle}
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={index} className="bg-[#262626] rounded-md border border-white/10 overflow-hidden">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full p-4 text-left font-bold text-sm text-[#FDFCF7] flex items-center justify-between hover:text-[#8AA382] transition-colors"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-[#8AA382] shrink-0" /> : <ChevronDown className="w-4 h-4 text-white/50 shrink-0" />}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-white/80 border-t border-white/10 pt-3 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 3: Contact & Project Team Bar */}
        <div className="pt-10 border-t border-white/10 bg-[#262626] rounded-md p-8 border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-white/80">
          <div className="flex items-start space-x-3">
            <div className="w-9 h-9 rounded-md bg-[#507D2A]/20 text-[#8AA382] flex items-center justify-center shrink-0 border border-[#507D2A]/30">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-[#FDFCF7] block">{trans.contactSupport}</span>
              <span className="text-white/60">support@smartagri-iot.org</span>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-9 h-9 rounded-md bg-[#507D2A]/20 text-[#8AA382] flex items-center justify-center shrink-0 border border-[#507D2A]/30">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-[#FDFCF7] block">{trans.contactHelpline}</span>
              <span className="text-white/60">1800-180-1551 (Kisan Helpline)</span>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-9 h-9 rounded-md bg-[#507D2A]/20 text-[#8AA382] flex items-center justify-center shrink-0 border border-[#507D2A]/30">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-[#FDFCF7] block">{trans.contactLab}</span>
              <span className="text-white/60">{language === 'mr' ? 'डिजिटल कृषी संशोधन केंद्र' : language === 'hi' ? 'डिजिटल कृषि नवाचार केंद्र' : 'Center for Precision AgTech & AI'}</span>
            </div>
          </div>
        </div>

        {/* Section 4: Footer */}
        <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-2">
            <Heart className="w-4 h-4 text-[#8AA382]" />
            <span className="font-semibold text-white/70">{trans.footerTitle}</span>
          </div>

          <div>
            <span>{trans.footerSlogan}</span>
          </div>

          <div>
            {trans.footerRights}
          </div>
        </footer>

      </div>
    </section>
  );
};
