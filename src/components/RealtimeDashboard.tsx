import React, { useState } from 'react';
import { 
  Droplets, 
  Thermometer, 
  TestTube2, 
  Zap, 
  CloudRain, 
  Sun, 
  Gauge, 
  Activity, 
  RefreshCw, 
  Play, 
  Pause, 
  AlertCircle, 
  ShieldCheck,
  Bot,
  Sparkles,
  ArrowRight,
  Sprout,
  Layers,
  Bug
} from 'lucide-react';
import { SensorData, SoilHealthScore } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface RealtimeDashboardProps {
  sensorData: SensorData;
  setSensorData: React.Dispatch<React.SetStateAction<SensorData>>;
  isSimulationMode: boolean;
  setIsSimulationMode: (sim: boolean) => void;
  isLiveUpdating: boolean;
  setIsLiveUpdating: (updating: boolean) => void;
  soilHealth: SoilHealthScore;
  onOpenChatModal?: () => void;
}

export const RealtimeDashboard: React.FC<RealtimeDashboardProps> = ({
  sensorData,
  setSensorData,
  isSimulationMode,
  setIsSimulationMode,
  isLiveUpdating,
  setIsLiveUpdating,
  soilHealth,
  onOpenChatModal,
}) => {
  const { language, trans } = useLanguage();
  const [lastRefreshTime, setLastRefreshTime] = useState<string>('Just now');

  const handleManualRefresh = () => {
    setSensorData((prev) => ({
      ...prev,
      soilMoisture: Math.min(95, Math.max(20, prev.soilMoisture + (Math.random() > 0.5 ? 1 : -1))),
      soilTemp: Number((prev.soilTemp + (Math.random() > 0.5 ? 0.2 : -0.2)).toFixed(1)),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    }));
    setLastRefreshTime('Just now');
  };

  const updateField = (field: keyof SensorData, value: number) => {
    setSensorData((prev) => ({
      ...prev,
      [field]: value,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    }));
  };

  return (
    <section id="dashboard" className="py-12 sm:py-16 bg-[#FDFCF7] text-[#1A1A1A] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Dashboard Header & Hardware Connection Indicator */}
        <div className="bg-white rounded-xl p-5 sm:p-6 border border-[#1A1A1A]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xs">
          <div>
            <div className="flex items-center space-x-3 mb-1">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1A1A] tracking-tight flex items-center gap-2.5">
                <Activity className="w-6 h-6 text-[#507D2A]" />
                <span>{trans.dashboardTitle}</span>
              </h2>
            </div>
            <p className="text-[#4A4A4A] text-xs sm:text-sm">
              {trans.dashboardSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Online / Simulation Status Indicator */}
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-[#F4F5EE] border border-[#507D2A]/20 rounded-full text-xs font-semibold">
              <span className="relative flex h-2.5 w-2.5">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isSimulationMode ? 'bg-amber-600' : 'bg-[#8AA382]'} opacity-75`}></span>
                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isSimulationMode ? 'bg-amber-700' : 'bg-[#507D2A]'}`}></span>
              </span>
              <span className="text-[11px] font-bold text-[#507D2A]">
                {isSimulationMode ? trans.simMode : trans.liveMode}
              </span>
            </div>

            {/* Live Update Toggle Button */}
            <button
              onClick={() => setIsLiveUpdating(!isLiveUpdating)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                isLiveUpdating
                  ? 'bg-[#507D2A] border-[#507D2A] text-[#FDFCF7]'
                  : 'bg-[#F4F5EE] border-[#1A1A1A]/10 text-[#1A1A1A]'
              }`}
            >
              {isLiveUpdating ? <Pause className="w-3.5 h-3.5 text-[#8AA382]" /> : <Play className="w-3.5 h-3.5 text-[#4A4A4A]" />}
              <span className="text-xs">{isLiveUpdating ? trans.streaming : trans.streamPaused}</span>
            </button>

            {/* Refresh Button */}
            <button
              onClick={handleManualRefresh}
              className="p-2 bg-[#F4F5EE] hover:bg-[#507D2A] hover:text-[#FDFCF7] text-[#1A1A1A] rounded-lg border border-[#1A1A1A]/10 transition-colors"
              title="Poll latest sensor packet"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 🌟 PROMINENT "AI FARMER ASSISTANT" FAST CONSULTATION BANNER */}
        <div className="bg-gradient-to-r from-[#507D2A] to-[#3B5E1E] rounded-2xl p-5 sm:p-6 text-[#FDFCF7] shadow-sm border border-[#507D2A]/40 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#1A1A1A]/30 rounded-full text-xs font-bold text-[#FDFCF7] border border-[#8AA382]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#8AA382]" />
              <span>{trans.aiAssistantNav}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#FDFCF7]">
              {language === 'mr' 
                ? 'तुमच्या शेतासाठी झटपट AI शेती सल्लागार' 
                : language === 'hi' 
                ? 'आपके खेत के लिए त्वरित AI कृषि सलाहकार' 
                : 'Instant AI Agricultural Advisory for Your Farm'}
            </h3>
            <p className="text-xs sm:text-sm text-[#FDFCF7]/90 font-light leading-relaxed">
              {language === 'mr'
                ? 'तुमच्या जमिनीतील ओलावा, सामू (pH) आणि खतांच्या प्रमाणानुसार योग्य पीक, पाणी व रोग निवारणाची खात्रीशीर माहिती मिळवा.'
                : language === 'hi'
                ? 'अपनी मिट्टी की नमी, pH और पोषक तत्वों के आधार पर फसल, सिंचाई और कीट नियंत्रण की सटीक सलाह प्राप्त करें।'
                : 'Get tailored guidance on crop choice, irrigation timing, soil amendments, and pest management based on your live sensors.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto shrink-0">
            <button
              onClick={() => {
                if (onOpenChatModal) {
                  onOpenChatModal();
                } else {
                  const el = document.getElementById('chatbot');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="w-full sm:w-auto px-5 py-3 bg-[#FDFCF7] hover:bg-[#F4F5EE] text-[#507D2A] font-bold text-xs sm:text-sm rounded-xl shadow-md flex items-center justify-center space-x-2 transition-transform hover:scale-102 cursor-pointer"
            >
              <Bot className="w-4 h-4 text-[#507D2A]" />
              <span>{trans.aiAssistantNav}</span>
              <ArrowRight className="w-4 h-4 text-[#507D2A]" />
            </button>
          </div>
        </div>

        {/* Notice for Simulation Mode */}
        {isSimulationMode && (
          <div className="bg-amber-50 border border-amber-800/20 text-amber-900 px-4 py-3 rounded-xl text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>
                <strong>{trans.simMode}:</strong> {trans.simNotice}
              </span>
            </div>
            <button
              onClick={() => setIsSimulationMode(false)}
              className="text-xs uppercase tracking-wider underline font-bold text-amber-900 hover:text-amber-950 self-start sm:self-auto cursor-pointer"
            >
              {trans.switchToFixed}
            </button>
          </div>
        )}

        {/* Top Feature: Soil Health Index Gauge + Breakdown */}
        <div className="bg-[#507D2A] rounded-2xl p-6 sm:p-8 text-[#FDFCF7] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Gauge Score Circle */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-5 bg-[#1A1A1A] rounded-xl border border-[#8AA382]/30">
            <div className="relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="6" className="text-[#507D2A]" fill="transparent" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-[#8AA382] transition-all duration-1000 ease-out"
                  fill="transparent"
                  strokeDasharray="264"
                  strokeDashoffset={264 - (264 * soilHealth.score) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-serif font-black text-[#FDFCF7]">{soilHealth.score}</span>
                <span className="text-[10px] text-[#8AA382] font-bold uppercase tracking-wider">{trans.soilHealthIndex}</span>
              </div>
            </div>

            <div className="mt-3">
              <span className="px-3 py-1 bg-[#507D2A] text-[#FDFCF7] font-bold text-xs tracking-wider rounded-full border border-[#8AA382]/30 uppercase">
                {language === 'mr' ? 'माती गुणवत्ता:' : language === 'hi' ? 'मिट्टी स्थिति:' : 'Status:'} {soilHealth.status}
              </span>
            </div>
          </div>

          {/* Score Explanation & Parameter Bars */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#FDFCF7] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#8AA382]" />
                <span>{trans.soilHealthDiagnostic}</span>
              </h3>
              <p className="text-[#FDFCF7]/90 text-sm mt-1.5 leading-relaxed font-light">
                {soilHealth.summary}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-[#1A1A1A] p-3.5 rounded-xl border border-[#8AA382]/20">
                <div className="text-xs uppercase tracking-wider text-[#8AA382] font-semibold">{trans.soilMoistureLabel}</div>
                <div className="text-base font-bold text-[#FDFCF7] font-serif mt-0.5">{soilHealth.breakdown.moistureScore}/25</div>
              </div>
              <div className="bg-[#1A1A1A] p-3.5 rounded-xl border border-[#8AA382]/20">
                <div className="text-xs uppercase tracking-wider text-[#8AA382] font-semibold">{trans.soilPhLabel}</div>
                <div className="text-base font-bold text-[#FDFCF7] font-serif mt-0.5">{soilHealth.breakdown.phScore}/25</div>
              </div>
              <div className="bg-[#1A1A1A] p-3.5 rounded-xl border border-[#8AA382]/20">
                <div className="text-xs uppercase tracking-wider text-[#8AA382] font-semibold">{trans.soilTempLabel}</div>
                <div className="text-base font-bold text-[#FDFCF7] font-serif mt-0.5">{soilHealth.breakdown.tempScore}/25</div>
              </div>
              <div className="bg-[#1A1A1A] p-3.5 rounded-xl border border-[#8AA382]/20">
                <div className="text-xs uppercase tracking-wider text-[#8AA382] font-semibold">{trans.npkNutrientsLabel}</div>
                <div className="text-base font-bold text-[#FDFCF7] font-serif mt-0.5">{soilHealth.breakdown.npkScore}/25</div>
              </div>
            </div>

            <div className="pt-2 text-xs sm:text-sm text-[#8AA382] italic">
              💡 {language === 'mr' ? 'महत्त्वाचा सल्ला:' : language === 'hi' ? 'महत्वपूर्ण सलाह:' : 'Actionable Advice:'} {soilHealth.recommendations[0]}
            </div>
          </div>

        </div>

        {/* Live Sensor Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          
          {/* Card 1: Soil Moisture */}
          <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#1A1A1A]/10 shadow-2xs hover:border-[#507D2A] transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider font-bold text-[#4A4A4A]">{trans.soilMoistureLabel}</span>
              <div className="w-8 h-8 rounded-lg bg-[#F4F5EE] text-[#507D2A] flex items-center justify-center">
                <Droplets className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-serif font-bold text-[#1A1A1A]">{sensorData.soilMoisture}%</span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#507D2A] bg-[#F4F5EE] px-2 py-0.5 rounded-md border border-[#507D2A]/20">
                {sensorData.soilMoisture < 45 ? (language === 'mr' ? 'कमी' : language === 'hi' ? 'कम' : 'Low') : sensorData.soilMoisture > 75 ? (language === 'mr' ? 'जास्त' : language === 'hi' ? 'अधिक' : 'High') : (language === 'mr' ? 'उत्तम' : language === 'hi' ? 'उत्तम' : 'Optimal')}
              </span>
            </div>
            <div className="w-full bg-[#F4F5EE] h-2 rounded-full mt-3 overflow-hidden">
              <div className="bg-[#507D2A] h-full transition-all duration-500" style={{ width: `${sensorData.soilMoisture}%` }} />
            </div>
            <p className="text-xs text-[#4A4A4A] mt-2.5">{language === 'mr' ? 'योग्य प्रमाण: ५५% - ७०%' : language === 'hi' ? 'सही स्तर: ५५% - ७०%' : 'Target Range: 55% - 70%'}</p>
          </div>

          {/* Card 2: Soil Temperature */}
          <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#1A1A1A]/10 shadow-2xs hover:border-[#507D2A] transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider font-bold text-[#4A4A4A]">{trans.soilTempLabel}</span>
              <div className="w-8 h-8 rounded-lg bg-[#F4F5EE] text-[#507D2A] flex items-center justify-center">
                <Thermometer className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-serif font-bold text-[#1A1A1A]">{sensorData.soilTemp}°C</span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#507D2A] bg-[#F4F5EE] px-2 py-0.5 rounded-md border border-[#507D2A]/20">
                {language === 'mr' ? 'सामान्य' : language === 'hi' ? 'सामान्य' : 'Normal'}
              </span>
            </div>
            <div className="w-full bg-[#F4F5EE] h-2 rounded-full mt-3 overflow-hidden">
              <div className="bg-[#507D2A] h-full transition-all duration-500" style={{ width: `${(sensorData.soilTemp / 50) * 100}%` }} />
            </div>
            <p className="text-xs text-[#4A4A4A] mt-2.5">{language === 'mr' ? 'मुळांचे क्षेत्र: १८°C - २८°C' : language === 'hi' ? 'जड़ क्षेत्र: १८°C - २८°C' : 'Root Zone: 18°C - 28°C'}</p>
          </div>

          {/* Card 3: Soil pH */}
          <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#1A1A1A]/10 shadow-2xs hover:border-[#507D2A] transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider font-bold text-[#4A4A4A]">{trans.soilPhLabel}</span>
              <div className="w-8 h-8 rounded-lg bg-[#F4F5EE] text-[#507D2A] flex items-center justify-center">
                <TestTube2 className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-serif font-bold text-[#1A1A1A]">{sensorData.soilPH}</span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#507D2A] bg-[#F4F5EE] px-2 py-0.5 rounded-md border border-[#507D2A]/20">
                {sensorData.soilPH < 6.0 ? (language === 'mr' ? 'आम्लधर्मी' : language === 'hi' ? 'अम्लीय' : 'Acidic') : sensorData.soilPH > 7.5 ? (language === 'mr' ? 'अल्कधर्मी' : language === 'hi' ? 'क्षारीय' : 'Alkaline') : (language === 'mr' ? 'योग्य (मध्यम)' : language === 'hi' ? 'उचित (तटस्थ)' : 'Optimal')}
              </span>
            </div>
            <div className="w-full bg-[#F4F5EE] h-2 rounded-full mt-3 overflow-hidden">
              <div className="bg-[#507D2A] h-full transition-all duration-500" style={{ width: `${(sensorData.soilPH / 14) * 100}%` }} />
            </div>
            <p className="text-xs text-[#4A4A4A] mt-2.5">{language === 'mr' ? 'सर्वोत्तम सामू: ६.० - ७.२' : language === 'hi' ? 'सर्वोत्तम pH: ६.० - ७.२' : 'Neutral Band: 6.0 - 7.2'}</p>
          </div>

          {/* Card 4: NPK Nutrients */}
          <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#1A1A1A]/10 shadow-2xs hover:border-[#507D2A] transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider font-bold text-[#4A4A4A]">{trans.npkNutrientsLabel}</span>
              <div className="w-8 h-8 rounded-lg bg-[#F4F5EE] text-[#507D2A] flex items-center justify-center">
                <Zap className="w-4 h-4" />
              </div>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#4A4A4A] font-medium">{language === 'mr' ? 'नत्र (N):' : language === 'hi' ? 'नाइट्रोजन (N):' : 'Nitrogen (N):'}</span>
                <span className="font-bold text-[#507D2A] font-mono">{sensorData.nitrogen} mg/kg</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#4A4A4A] font-medium">{language === 'mr' ? 'स्फुरद (P):' : language === 'hi' ? 'फास्फोरस (P):' : 'Phosphorus (P):'}</span>
                <span className="font-bold text-[#507D2A] font-mono">{sensorData.phosphorus} mg/kg</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#4A4A4A] font-medium">{language === 'mr' ? 'पालाश (K):' : language === 'hi' ? 'पोटाश (K):' : 'Potassium (K):'}</span>
                <span className="font-bold text-[#507D2A] font-mono">{sensorData.potassium} mg/kg</span>
              </div>
            </div>
            <p className="text-xs text-[#4A4A4A] mt-3 border-t border-[#1A1A1A]/10 pt-2">{language === 'mr' ? 'संतुलित खत प्रमाण' : language === 'hi' ? 'संतुलित पोषक तत्व' : 'Balanced Soil Nutrient Index'}</p>
          </div>

          {/* Card 5: Air Climate & Rainfall */}
          <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#1A1A1A]/10 shadow-2xs hover:border-[#507D2A] transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider font-bold text-[#4A4A4A]">{trans.airClimateLabel}</span>
              <div className="w-8 h-8 rounded-lg bg-[#F4F5EE] text-[#507D2A] flex items-center justify-center">
                <Sun className="w-4 h-4" />
              </div>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#4A4A4A] font-medium">{language === 'mr' ? 'हवेचे तापमान:' : language === 'hi' ? 'हवा तापमान:' : 'Air Temp:'}</span>
                <span className="font-bold text-[#1A1A1A] font-mono">{sensorData.airTemp}°C</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#4A4A4A] font-medium">{language === 'mr' ? 'आर्द्रता:' : language === 'hi' ? 'आर्द्रता:' : 'Humidity:'}</span>
                <span className="font-bold text-[#1A1A1A] font-mono">{sensorData.humidity}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#4A4A4A] font-medium">{language === 'mr' ? 'पाऊस:' : language === 'hi' ? 'वर्षा:' : 'Rainfall:'}</span>
                <span className="font-bold text-[#1A1A1A] font-mono">{sensorData.rainfall} mm</span>
              </div>
            </div>
            <p className="text-xs text-[#4A4A4A] mt-3 border-t border-[#1A1A1A]/10 pt-2">{language === 'mr' ? 'पाण्याची पातळी:' : language === 'hi' ? 'जल स्तर:' : 'Reservoir Level:'} {sensorData.waterLevel}%</p>
          </div>

        </div>

        {/* Live Simulation Custom Adjustment Sliders Panel */}
        <div className="bg-[#F4F5EE] rounded-xl p-5 sm:p-6 border border-[#507D2A]/20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
            <div className="flex items-center space-x-2">
              <Gauge className="w-5 h-5 text-[#507D2A]" />
              <h3 className="text-sm sm:text-base font-serif font-bold text-[#1A1A1A]">{trans.sensorOverrideTitle}</h3>
            </div>
            <span className="text-xs text-[#4A4A4A]">{trans.sensorOverrideSubtitle}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            
            {/* Moisture Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1.5 font-medium">
                <span className="text-[#4A4A4A]">{trans.soilMoistureLabel}</span>
                <span className="text-[#507D2A] font-bold font-mono">{sensorData.soilMoisture}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                value={sensorData.soilMoisture}
                onChange={(e) => updateField('soilMoisture', parseInt(e.target.value))}
                className="w-full accent-[#507D2A] bg-[#FFFFFF] rounded cursor-pointer h-2 border border-[#1A1A1A]/10"
              />
            </div>

            {/* pH Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1.5 font-medium">
                <span className="text-[#4A4A4A]">{trans.soilPhLabel}</span>
                <span className="text-[#507D2A] font-bold font-mono">{sensorData.soilPH}</span>
              </div>
              <input
                type="range"
                min="4.5"
                max="9.0"
                step="0.1"
                value={sensorData.soilPH}
                onChange={(e) => updateField('soilPH', parseFloat(e.target.value))}
                className="w-full accent-[#507D2A] bg-[#FFFFFF] rounded cursor-pointer h-2 border border-[#1A1A1A]/10"
              />
            </div>

            {/* Temperature Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1.5 font-medium">
                <span className="text-[#4A4A4A]">{trans.soilTempLabel}</span>
                <span className="text-[#507D2A] font-bold font-mono">{sensorData.soilTemp}°C</span>
              </div>
              <input
                type="range"
                min="10"
                max="45"
                step="0.5"
                value={sensorData.soilTemp}
                onChange={(e) => updateField('soilTemp', parseFloat(e.target.value))}
                className="w-full accent-[#507D2A] bg-[#FFFFFF] rounded cursor-pointer h-2 border border-[#1A1A1A]/10"
              />
            </div>

            {/* Nitrogen Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1.5 font-medium">
                <span className="text-[#4A4A4A]">{language === 'mr' ? 'नत्र (Nitrogen)' : language === 'hi' ? 'नाइट्रोजन (Nitrogen)' : 'Nitrogen'}</span>
                <span className="text-[#507D2A] font-bold font-mono">{sensorData.nitrogen} mg/kg</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={sensorData.nitrogen}
                onChange={(e) => updateField('nitrogen', parseInt(e.target.value))}
                className="w-full accent-[#507D2A] bg-[#FFFFFF] rounded cursor-pointer h-2 border border-[#1A1A1A]/10"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};


