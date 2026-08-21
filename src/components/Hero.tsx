import React from 'react';
import { Sprout, Bot, Activity, ArrowRight, ShieldCheck, Zap, Droplets, Thermometer, ShieldAlert } from 'lucide-react';
import { SensorData } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  sensorData: SensorData;
  onNavigate: (tabId: string) => void;
  isSimulationMode: boolean;
  onToggleSim: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  sensorData,
  onNavigate,
  isSimulationMode,
  onToggleSim,
}) => {
  const { language, trans } = useLanguage();

  return (
    <section id="hero" className="relative overflow-hidden bg-[#FDFCF7] text-[#1A1A1A] py-12 lg:py-20 border-b border-[#1A1A1A]/10">
      
      {/* Background Subtle Accent Gradients */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#F4F5EE] to-transparent pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tagline Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F4F5EE] border border-[#507D2A]/20 text-[#507D2A] text-xs font-bold uppercase">
              <span className="flex h-2 w-2 rounded-full bg-[#507D2A]" />
              <span>
                {language === 'mr' 
                  ? '🌱 सुदृढ माती • अचूक निर्णय • भरघोस पीक' 
                  : language === 'hi' 
                  ? '🌱 समृद्ध मिट्टी • सही निर्णय • उत्तम उपज' 
                  : 'Smart Soil • Smarter Decisions • Optimal Harvests'}
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#1A1A1A] leading-[1.15] tracking-tight font-bold">
              {language === 'mr' ? (
                <>
                  आधुनिक IoT सेन्सर्स आणि <span className="text-[#507D2A] italic">कृषी AI सहाय्यक</span> द्वारे स्मार्ट शेती
                </>
              ) : language === 'hi' ? (
                <>
                  आधुनिक IoT सेंसर और <span className="text-[#507D2A] italic">कृषि AI सहायक</span> द्वारा स्मार्ट खेती
                </>
              ) : (
                <>
                  Precision Farming Powered by <span className="italic text-[#507D2A]">IoT Telemetry</span> & <span className="italic text-[#507D2A]">AI Intelligence</span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-[#4A4A4A] leading-relaxed max-w-2xl font-normal">
              {language === 'mr'
                ? 'मातीतील ओलावा, सामू (pH) आणि पोषक घटकांची थेट माहिती मिळवा, ठिबक सिंचन योग्य वेळी सुरू करा आणि AI शेतकरी सहाय्यकाकडून अचूक मार्गदर्शन मिळवा.'
                : language === 'hi'
                ? 'मिट्टी की नमी, pH और पोषक तत्वों की लाइव जानकारी प्राप्त करें, सही समय पर ड्रिप सिंचाई चलाएं और AI किसान सहायक से सटीक सलाह पाएं।'
                : 'Monitor soil health in real time, prevent micro-nutrient deficiencies, optimize drip irrigation schedules, and receive instant agricultural guidance through our AI advisory framework.'}
            </p>

            {/* Call To Action Buttons */}
            <div className="pt-2 flex flex-wrap gap-3 sm:gap-4 items-center">
              <button
                onClick={() => onNavigate('dashboard')}
                className="px-5 sm:px-6 py-3.5 bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-sm flex items-center space-x-2 transition-all cursor-pointer"
              >
                <Activity className="w-4 h-4 text-[#8AA382]" />
                <span>{language === 'mr' ? 'थेट सेन्सर डॅशबोर्ड' : language === 'hi' ? 'लाइव सेंसर डैशबोर्ड' : 'Start Monitoring'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('chatbot')}
                className="px-5 sm:px-6 py-3.5 bg-white hover:bg-[#F4F5EE] text-[#507D2A] font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl border border-[#507D2A]/30 flex items-center space-x-2 transition-all shadow-2xs cursor-pointer"
              >
                <Bot className="w-4 h-4 text-[#507D2A]" />
                <span>{trans.aiAssistantNav}</span>
              </button>

              <button
                onClick={onToggleSim}
                className="px-4 py-3.5 bg-[#F4F5EE] hover:bg-amber-50 text-amber-900 font-semibold text-xs rounded-xl border border-amber-800/20 flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 text-amber-700" />
                <span>{isSimulationMode ? trans.simMode : trans.liveMode}</span>
              </button>
            </div>

            {/* Four Core Stat Highlights */}
            <div className="pt-6 sm:pt-8 border-t border-[#1A1A1A]/10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-[#F4F5EE] p-3.5 sm:p-4 rounded-xl border border-[#507D2A]/15">
                <div className="text-xl sm:text-2xl font-serif font-bold text-[#507D2A]">24/7</div>
                <div className="text-xs text-[#4A4A4A] font-semibold mt-1">{language === 'mr' ? 'माती निरीक्षण' : language === 'hi' ? 'मिट्टी निगरानी' : 'Soil Telemetry'}</div>
              </div>
              <div className="bg-[#F4F5EE] p-3.5 sm:p-4 rounded-xl border border-[#507D2A]/15">
                <div className="text-xl sm:text-2xl font-serif font-bold text-[#507D2A]">{language === 'mr' ? 'थेट' : language === 'hi' ? 'लाइव' : 'Real-Time'}</div>
                <div className="text-xs text-[#4A4A4A] font-semibold mt-1">{language === 'mr' ? 'IoT सेन्सर डेटा' : language === 'hi' ? 'IoT सेंसर डेटा' : 'IoT Node Stream'}</div>
              </div>
              <div className="bg-[#F4F5EE] p-3.5 sm:p-4 rounded-xl border border-[#507D2A]/15">
                <div className="text-xl sm:text-2xl font-serif font-bold text-[#507D2A]">AI</div>
                <div className="text-xs text-[#4A4A4A] font-semibold mt-1">{language === 'mr' ? 'तज्ज्ञ शेती सल्ला' : language === 'hi' ? 'कृषि विशेषज्ञ सलाह' : 'Crop Advisor'}</div>
              </div>
              <div className="bg-[#F4F5EE] p-3.5 sm:p-4 rounded-xl border border-[#507D2A]/15">
                <div className="text-xl sm:text-2xl font-serif font-bold text-[#507D2A]">30%+</div>
                <div className="text-xs text-[#4A4A4A] font-semibold mt-1">{language === 'mr' ? 'पाण्याची बचत' : language === 'hi' ? 'पानी की बचत' : 'Water Savings'}</div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Agricultural Field IoT Node Interactive Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none bg-white rounded-2xl p-5 sm:p-6 border border-[#1A1A1A]/15 shadow-sm">
              
              {/* Card Header Bar */}
              <div className="flex items-center justify-between pb-3.5 border-b border-[#1A1A1A]/10 mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#507D2A] animate-pulse" />
                  <span className="text-xs font-bold text-[#507D2A] uppercase tracking-wider">
                    ESP32 Node #01 • {language === 'mr' ? 'थेट सुरू' : language === 'hi' ? 'लाइव सक्रिय' : 'Live'}
                  </span>
                </div>
                <span className="text-xs text-[#4A4A4A] font-mono bg-[#F4F5EE] px-2.5 py-1 rounded-md border border-[#507D2A]/15">
                  {sensorData.timestamp}
                </span>
              </div>

              {/* Graphic Field Representation */}
              <div className="relative rounded-xl overflow-hidden bg-[#F4F5EE] border border-[#507D2A]/20 p-4 min-h-[220px] flex flex-col justify-between">
                
                {/* Floating Live Metric Chips */}
                <div className="relative z-10 grid grid-cols-2 gap-2.5">
                  <div className="bg-white p-3 rounded-lg border border-[#1A1A1A]/10 flex items-center justify-between shadow-2xs">
                    <div className="flex items-center space-x-2">
                      <Droplets className="w-4 h-4 text-[#507D2A]" />
                      <span className="text-xs text-[#4A4A4A] font-medium">{trans.soilMoistureLabel}</span>
                    </div>
                    <span className="text-sm font-bold text-[#507D2A] font-serif">{sensorData.soilMoisture}%</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-[#1A1A1A]/10 flex items-center justify-between shadow-2xs">
                    <div className="flex items-center space-x-2">
                      <Thermometer className="w-4 h-4 text-amber-700" />
                      <span className="text-xs text-[#4A4A4A] font-medium">{trans.soilTempLabel}</span>
                    </div>
                    <span className="text-sm font-bold text-[#507D2A] font-serif">{sensorData.soilTemp}°C</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-[#1A1A1A]/10 flex items-center justify-between shadow-2xs">
                    <div className="flex items-center space-x-2">
                      <Sprout className="w-4 h-4 text-[#507D2A]" />
                      <span className="text-xs text-[#4A4A4A] font-medium">{trans.soilPhLabel}</span>
                    </div>
                    <span className="text-sm font-bold text-[#507D2A] font-serif">{sensorData.soilPH}</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-[#1A1A1A]/10 flex items-center justify-between shadow-2xs">
                    <div className="flex items-center space-x-2">
                      <Zap className="w-4 h-4 text-amber-600" />
                      <span className="text-xs text-[#4A4A4A] font-medium">{trans.npkNutrientsLabel}</span>
                    </div>
                    <span className="text-xs font-bold text-[#507D2A] font-mono">{sensorData.nitrogen}-{sensorData.phosphorus}-{sensorData.potassium}</span>
                  </div>
                </div>

                {/* Animated Sensor Connection Flow Diagram */}
                <div className="relative z-10 mt-4 pt-3 border-t border-[#507D2A]/20 flex items-center justify-between text-xs text-[#507D2A] font-mono">
                  <div className="flex items-center space-x-1 text-[#507D2A]">
                    <span className="w-2 h-2 rounded-full bg-[#507D2A] animate-ping" />
                    <span>Sensors</span>
                  </div>
                  <span className="text-[#8AA382]">──►</span>
                  <div className="text-[#1A1A1A] font-semibold">ESP32</div>
                  <span className="text-[#8AA382]">──►</span>
                  <div className="text-[#1A1A1A] font-semibold">Cloud AI</div>
                  <span className="text-[#8AA382]">──►</span>
                  <div className="text-[#507D2A] font-bold">Dashboard</div>
                </div>

              </div>

              {/* Quick Assistant Callout Box */}
              <div className="mt-4 p-3.5 bg-[#F4F5EE] rounded-xl border border-[#507D2A]/20 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-[#507D2A] text-[#FDFCF7] flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1A1A1A]">
                      {language === 'mr' ? 'माती स्थिती: उत्तम (गुण ८२)' : language === 'hi' ? 'मिट्टी स्थिति: उत्तम (अंक ८२)' : 'Soil Status: Healthy (Score 82)'}
                    </div>
                    <div className="text-[11px] text-[#4A4A4A]">
                      {language === 'mr' ? 'ओलावा आणि खत प्रमाण योग्य आहे.' : language === 'hi' ? 'नमी और पोषक तत्व उपयुक्त हैं।' : 'Moisture & pH optimal for crops.'}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('chatbot')}
                  className="px-3 py-1.5 bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] text-xs font-bold rounded-lg transition-colors cursor-pointer shrink-0 ml-2"
                >
                  {trans.aiAssistantNav}
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};


