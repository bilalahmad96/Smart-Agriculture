import React, { useState, useRef, useEffect } from 'react';
import { Droplets, Power, ShieldAlert, CheckCircle2, ArrowDown } from 'lucide-react';
import { SensorData } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface SmartIrrigationProps {
  sensorData: SensorData;
  setSensorData: React.Dispatch<React.SetStateAction<SensorData>>;
}

export const SmartIrrigation: React.FC<SmartIrrigationProps> = ({ sensorData, setSensorData }) => {
  const { language, trans } = useLanguage();
  const [pumpStatus, setPumpStatus] = useState<boolean>(false);
  const [autoMode, setAutoMode] = useState<boolean>(true);
  const [irrigationNotice, setIrrigationNotice] = useState<string | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const targetMin = 55;
  const targetMax = 70;
  const isMoistureLow = sensorData.soilMoisture < targetMin;

  const handleTogglePump = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (!pumpStatus) {
      if (sensorData.soilMoisture > 75) {
        setIrrigationNotice(
          language === 'mr' 
            ? '⚠️ मातीतील ओलावा जास्त: ओलावा ७५% पेक्षा जास्त आहे. मुळे सडणे टाळण्यासाठी पंप सुरू केला नाही.' 
            : language === 'hi' 
            ? '⚠️ उच्च नमी चेतावनी: मिट्टी की नमी ७५% से अधिक है। जड़ों को सड़ने से बचाने के लिए पंप चालू नहीं किया गया।' 
            : '⚠️ High Soil Moisture Warning: Soil moisture is already at 75%+. Pump activation paused to avoid root rot.'
        );
        return;
      }
      if (sensorData.rainfall > 10) {
        setIrrigationNotice(
          language === 'mr'
            ? '🌧️ पावसाचा अंदाज / पाऊस नोंदवला: पाणी देणे आपोआप पुढे ढकलले आहे.'
            : language === 'hi'
            ? '🌧️ वर्षा चेतावनी: बारिश दर्ज की गई है। सिंचाई स्वतः स्थगित कर दी गई है।'
            : '🌧️ Rain Alert: Precipitation detected. Automatic postponement active.'
        );
        return;
      }
      setPumpStatus(true);
      setIrrigationNotice(
        language === 'mr'
          ? '💧 पाण्याचा पंप सुरू झाला! ठिबक सिंचन कार्यरत आहे. मातीतील ओलावा वाढत आहे...'
          : language === 'hi'
          ? '💧 पानी का पंप चालू हुआ! ड्रिप सिंचाई सक्रिय है। मिट्टी की नमी बढ़ रही है...'
          : '💧 Water Pump Engaged! Drip irrigation line active. Soil moisture increasing...'
      );
      
      // Simulate moisture increase while pump is ON
      timerRef.current = setTimeout(() => {
        setSensorData((prev) => ({
          ...prev,
          soilMoisture: Math.min(85, prev.soilMoisture + 12),
        }));
      }, 3000);
    } else {
      setPumpStatus(false);
      setIrrigationNotice(
        language === 'mr'
          ? '🛑 पाण्याचा पंप बंद केला. ठिबक सिंचन थांबले आहे.'
          : language === 'hi'
          ? '🛑 पानी का पंप बंद हुआ। ड्रिप सिंचाई रुक गई है।'
          : '🛑 Water Pump Stopped. Drip irrigation line idle.'
      );
    }
  };

  return (
    <section id="irrigation" className="py-16 bg-[#FDFCF7] text-[#1A1A1A] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F4F5EE] border border-[#507D2A]/20 text-[#507D2A] text-[10px] font-bold uppercase tracking-[0.2em]">
            <Droplets className="w-3.5 h-3.5 text-[#507D2A]" />
            <span>{trans.irrigationBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            {trans.irrigationTitle}
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base">
            {trans.irrigationSubtitle}
          </p>
        </div>

        {/* Pump Status & Manual Control Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Panel: Real-time Control Switch */}
          <div className="lg:col-span-6 bg-white rounded-md p-6 sm:p-8 border border-[#1A1A1A]/10 shadow-2xs space-y-6">
            
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4">
              <div>
                <span className="text-[10px] font-bold text-[#4A4A4A] uppercase tracking-wider">{trans.irrigationValveNode}</span>
                <h3 className="text-xl font-serif font-bold text-[#1A1A1A]">{trans.irrigationPumpControl}</h3>
              </div>
              <button
                onClick={() => setAutoMode(!autoMode)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold border uppercase tracking-wider transition-colors ${
                  autoMode
                    ? 'bg-[#507D2A] border-[#507D2A] text-[#FDFCF7]'
                    : 'bg-[#F4F5EE] border-[#1A1A1A]/20 text-[#1A1A1A]'
                }`}
              >
                {autoMode ? trans.irrigationAutoOn : trans.irrigationManual}
              </button>
            </div>

            {/* Moisture Progress Gauge vs Target */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#4A4A4A] font-medium">{trans.irrigationCurrentMoisture}</span>
                <span className="font-serif font-bold text-[#507D2A] text-base">{sensorData.soilMoisture}%</span>
              </div>
              <div className="w-full bg-[#F4F5EE] h-3 rounded-full overflow-hidden p-0.5 border border-[#1A1A1A]/10">
                <div
                  className={`h-full rounded-full transition-all duration-700 bg-[#507D2A]`}
                  style={{ width: `${sensorData.soilMoisture}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-[#4A4A4A]">
                <span>0% {language === 'mr' ? 'कोरडी' : language === 'hi' ? 'सूखी' : 'Dry'}</span>
                <span className="text-[#507D2A] font-bold">{trans.irrigationTargetZone}</span>
                <span>100% {language === 'mr' ? 'ओली' : language === 'hi' ? 'गीली' : 'Wet'}</span>
              </div>
            </div>

            {/* Simulated Pump Switch Button */}
            <div className="pt-2 flex flex-col items-center justify-center p-6 bg-[#F4F5EE] rounded-md border border-[#1A1A1A]/10 relative overflow-hidden">
              
              {/* Water Drip Animation overlay if pump is ON */}
              {pumpStatus && (
                <div className="absolute inset-0 bg-[#507D2A]/5 animate-pulse pointer-events-none" />
              )}

              <button
                onClick={handleTogglePump}
                className={`w-24 h-24 rounded-full flex flex-col items-center justify-center shadow-2xs transition-all duration-300 border-2 ${
                  pumpStatus
                    ? 'bg-[#507D2A] border-[#507D2A] text-[#FDFCF7] scale-105'
                    : 'bg-white border-[#1A1A1A]/20 text-[#4A4A4A] hover:text-[#1A1A1A]'
                }`}
              >
                <Power className="w-8 h-8 mb-1" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-center px-1">
                  {pumpStatus ? trans.irrigationPumpOnBtn : trans.irrigationPumpOffBtn}
                </span>
              </button>

              <div className="mt-4 text-center">
                <span
                  className={`text-[10px] font-bold uppercase tracking-widest px-3.5 py-1 rounded-full border ${
                    pumpStatus
                      ? 'bg-[#507D2A] text-[#FDFCF7] border-[#507D2A]'
                      : 'bg-white text-[#4A4A4A] border-[#1A1A1A]/10'
                  }`}
                >
                  {pumpStatus ? trans.irrigationStatusActive : trans.irrigationStatusIdle}
                </span>
              </div>

            </div>

            {/* Notification Banner */}
            {irrigationNotice && (
              <div className="p-3.5 bg-[#F4F5EE] rounded-md border border-[#1A1A1A]/10 text-xs text-[#1A1A1A] flex items-start space-x-2">
                <ShieldAlert className="w-4 h-4 text-[#507D2A] shrink-0 mt-0.5" />
                <span>{irrigationNotice}</span>
              </div>
            )}

          </div>

          {/* Right Panel: Automated Decision Logic Diagram */}
          <div className="lg:col-span-6 bg-white rounded-md p-6 sm:p-8 border border-[#1A1A1A]/10 shadow-2xs space-y-6">
            <h3 className="text-xl font-serif font-bold text-[#1A1A1A] border-b border-[#1A1A1A]/10 pb-3">
              {trans.irrigationLogicTitle}
            </h3>

            <div className="space-y-3 text-xs">
              
              <div className="p-3.5 bg-[#F4F5EE] rounded-md border border-[#1A1A1A]/10 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#507D2A]" />
                  <span className="font-bold text-[#1A1A1A]">{trans.irrigationStep1}</span>
                </div>
                <span className="font-mono text-[#507D2A] font-bold">{sensorData.soilMoisture}%</span>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#4A4A4A]" />
              </div>

              <div className="p-3.5 bg-[#F4F5EE] rounded-md border border-[#1A1A1A]/10 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#8AA382]" />
                  <span className="font-bold text-[#1A1A1A]">{trans.irrigationStep2}</span>
                </div>
                <span className={`font-bold ${isMoistureLow ? 'text-[#507D2A]' : 'text-[#4A4A4A]'}`}>
                  {isMoistureLow ? trans.irrigationTriggerNeeded : trans.irrigationSufficient}
                </span>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#4A4A4A]" />
              </div>

              <div className="p-3.5 bg-[#F4F5EE] rounded-md border border-[#1A1A1A]/10 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#507D2A]" />
                  <span className="font-bold text-[#1A1A1A]">{trans.irrigationStep3}</span>
                </div>
                <span className="font-bold text-[#507D2A]">
                  {language === 'mr' ? 'पाऊस' : language === 'hi' ? 'वर्षा' : 'Rainfall'}: {sensorData.rainfall}mm
                </span>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#4A4A4A]" />
              </div>

              <div className="p-3.5 bg-[#507D2A] text-[#FDFCF7] rounded-md border border-[#507D2A] flex items-center justify-between shadow-2xs">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8AA382]" />
                  <span className="font-bold text-[#FDFCF7]">{trans.irrigationStep4}</span>
                </div>
                <span className="font-bold text-[#FDFCF7]">
                  {isMoistureLow ? trans.irrigationActionOpen : trans.irrigationActionHold}
                </span>
              </div>

            </div>

            <div className="pt-2 text-[11px] text-[#4A4A4A] border-t border-[#1A1A1A]/10">
              {trans.irrigationSafetyNotice}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

