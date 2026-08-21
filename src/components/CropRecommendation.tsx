import React, { useState } from 'react';
import { Sprout, Search, CheckCircle2, ChevronRight, Sparkles, Filter } from 'lucide-react';
import { CropMatch, SensorData } from '../types';
import { presetCropsList } from '../data/agriculturalData';
import { useLanguage } from '../context/LanguageContext';

interface CropRecommendationProps {
  sensorData: SensorData;
}

export const CropRecommendation: React.FC<CropRecommendationProps> = ({ sensorData }) => {
  const { language, trans } = useLanguage();
  const [formState, setFormState] = useState({
    soilPH: sensorData.soilPH.toString(),
    nitrogen: sensorData.nitrogen.toString(),
    phosphorus: sensorData.phosphorus.toString(),
    potassium: sensorData.potassium.toString(),
    temp: sensorData.soilTemp.toString(),
    humidity: sensorData.humidity.toString(),
    rainfall: sensorData.rainfall.toString(),
    region: language === 'mr' ? 'उत्तर-मध्य महाराष्ट्र काळी जमीन' : language === 'hi' ? 'उत्तर मैदान जलोढ़ क्षेत्र' : 'North Plains Alluvial',
    season: 'Rabi (Winter)',
  });

  const [recommendedCrops, setRecommendedCrops] = useState<CropMatch[]>(presetCropsList);
  const [agronomistSummary, setAgronomistSummary] = useState<string>(
    language === 'mr' 
      ? 'सध्याच्या मातीतील सामू (६.७) आणि ओलावा (६२%) हा गहू, हरभरा आणि मका पिकांसाठी अतिशय पोषक व अनुकूल आहे.'
      : language === 'hi'
      ? 'वर्तमान मिट्टी का pH (6.7) और नमी (62%) गेहूं, चना और मक्का की उच्च पैदावार के लिए सर्वोत्तम है।'
      : 'Current soil conditions show neutral pH (6.7) and balanced moisture (62%), making it ideal for high-yielding cereal crops such as Wheat and Maize.'
  );
  const [isSearching, setIsSearching] = useState(false);

  const handleSearchCrops = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);

    try {
      const response = await fetch('/api/crop-recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formState, language }),
      });

      const data = await response.json();
      if (data.recommendations && data.recommendations.length > 0) {
        setRecommendedCrops(data.recommendations);
      }
      if (data.summaryAdvice) {
        setAgronomistSummary(data.summaryAdvice);
      }
    } catch (err) {
      console.error('Error fetching crop recommendations:', err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <section id="crops" className="py-16 bg-[#FDFCF7] text-[#1A1A1A] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F4F5EE] border border-[#507D2A]/20 text-[#507D2A] text-[10px] font-bold uppercase tracking-[0.2em]">
            <Sprout className="w-3.5 h-3.5 text-[#507D2A]" />
            <span>{trans.cropBadge || 'Precision Agronomy Engine'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            {trans.cropTitle}
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base">
            {trans.cropSubtitle}
          </p>
        </div>

        {/* Input Form Card */}
        <div className="bg-white rounded-md p-6 sm:p-8 border border-[#1A1A1A]/10 shadow-2xs">
          <form onSubmit={handleSearchCrops} className="space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-[#1A1A1A]/10">
              <h3 className="text-base font-serif font-bold text-[#1A1A1A] flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#507D2A]" />
                <span>
                  {language === 'mr' ? 'शेतातील पॅरामीटर्स व हंगाम' : language === 'hi' ? 'खेत के पैरामीटर एवं क्षेत्रीय मौसम' : 'Field Parameters & Regional Context'}
                </span>
              </h3>
              <button
                type="button"
                onClick={() =>
                  setFormState({
                    soilPH: sensorData.soilPH.toString(),
                    nitrogen: sensorData.nitrogen.toString(),
                    phosphorus: sensorData.phosphorus.toString(),
                    potassium: sensorData.potassium.toString(),
                    temp: sensorData.soilTemp.toString(),
                    humidity: sensorData.humidity.toString(),
                    rainfall: sensorData.rainfall.toString(),
                    region: language === 'mr' ? 'उत्तर-मध्य महाराष्ट्र काळी जमीन' : language === 'hi' ? 'उत्तर मैदान जलोढ़ क्षेत्र' : 'North Plains Alluvial',
                    season: 'Rabi (Winter)',
                  })
                }
                className="text-xs text-[#507D2A] hover:text-[#1A1A1A] font-bold uppercase tracking-wider"
              >
                {language === 'mr' ? 'थेट सेन्सर आकडेवारी सिंक करा' : language === 'hi' ? 'लाइव सेंसर डेटा सिंक करें' : 'Sync with Live Telemetry'}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              
              <div>
                <label className="block text-[11px] font-medium text-[#4A4A4A] mb-1">
                  {trans.soilPhLabel} (0-14)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={formState.soilPH}
                  onChange={(e) => setFormState({ ...formState, soilPH: e.target.value })}
                  className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 text-xs border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#4A4A4A] mb-1">
                  {language === 'mr' ? 'नायट्रोजन N (mg/kg)' : language === 'hi' ? 'नाइट्रोजन N (mg/kg)' : 'Nitrogen N (mg/kg)'}
                </label>
                <input
                  type="number"
                  value={formState.nitrogen}
                  onChange={(e) => setFormState({ ...formState, nitrogen: e.target.value })}
                  className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 text-xs border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#4A4A4A] mb-1">
                  {language === 'mr' ? 'फॉस्फोरस P (mg/kg)' : language === 'hi' ? 'फास्फोरस P (mg/kg)' : 'Phosphorus P (mg/kg)'}
                </label>
                <input
                  type="number"
                  value={formState.phosphorus}
                  onChange={(e) => setFormState({ ...formState, phosphorus: e.target.value })}
                  className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 text-xs border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#4A4A4A] mb-1">
                  {language === 'mr' ? 'पोटॅशियम K (mg/kg)' : language === 'hi' ? 'पोटेशियम K (mg/kg)' : 'Potassium K (mg/kg)'}
                </label>
                <input
                  type="number"
                  value={formState.potassium}
                  onChange={(e) => setFormState({ ...formState, potassium: e.target.value })}
                  className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 text-xs border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#4A4A4A] mb-1">
                  {trans.soilTempLabel} (°C)
                </label>
                <input
                  type="number"
                  value={formState.temp}
                  onChange={(e) => setFormState({ ...formState, temp: e.target.value })}
                  className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 text-xs border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#4A4A4A] mb-1">
                  {language === 'mr' ? 'हवेतील आर्द्रता (%)' : language === 'hi' ? 'हवा में नमी (%)' : 'Humidity (%)'}
                </label>
                <input
                  type="number"
                  value={formState.humidity}
                  onChange={(e) => setFormState({ ...formState, humidity: e.target.value })}
                  className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 text-xs border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#4A4A4A] mb-1">
                  {language === 'mr' ? 'हंगाम (Season)' : language === 'hi' ? 'मौसम (Season)' : 'Season'}
                </label>
                <select
                  value={formState.season}
                  onChange={(e) => setFormState({ ...formState, season: e.target.value })}
                  className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 text-xs border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                >
                  <option value="Rabi (Winter)">{language === 'mr' ? 'रब्बी (हिवाळा / Rabi)' : language === 'hi' ? 'रबी (सर्दी / Rabi)' : 'Rabi (Winter)'}</option>
                  <option value="Kharif (Monsoon)">{language === 'mr' ? 'खरीप (पावसाळा / Kharif)' : language === 'hi' ? 'खरीफ (मानसून / Kharif)' : 'Kharif (Monsoon)'}</option>
                  <option value="Zaid (Summer)">{language === 'mr' ? 'उन्हाळी / झैद (Zaid)' : language === 'hi' ? 'जायद (गर्मी / Zaid)' : 'Zaid (Summer)'}</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#4A4A4A] mb-1">
                  {language === 'mr' ? 'जिल्हा व परिसर' : language === 'hi' ? 'क्षेत्र / क्षेत्र प्रकार' : 'Region / Agro-Zone'}
                </label>
                <input
                  type="text"
                  value={formState.region}
                  onChange={(e) => setFormState({ ...formState, region: e.target.value })}
                  className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 text-xs border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                />
              </div>

            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={isSearching}
                className="px-6 py-3 bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] font-bold text-xs uppercase tracking-[0.15em] rounded-md shadow-2xs flex items-center space-x-2 transition-all"
              >
                <Search className="w-3.5 h-3.5" />
                <span>
                  {isSearching 
                    ? (language === 'mr' ? 'शोधत आहे...' : language === 'hi' ? 'गणना जारी है...' : 'Calculating...') 
                    : trans.cropRecCalculateBtn}
                </span>
              </button>
            </div>

          </form>
        </div>

        {/* AI Agronomist Summary Banner */}
        <div className="bg-[#507D2A] text-[#FDFCF7] rounded-md p-5 border border-[#507D2A] flex items-start space-x-3 shadow-2xs">
          <Sparkles className="w-5 h-5 text-[#8AA382] shrink-0 mt-0.5" />
          <div>
            <h4 className="font-serif font-bold text-[#FDFCF7] text-sm">
              {language === 'mr' ? 'कृषी AI तज्ज्ञ विश्लेषण व पीक शिफारस:' : language === 'hi' ? 'AI कृषि वैज्ञानिक विश्लेषण एवं फसल सुझाव:' : 'AI Agronomist Suitability Analysis:'}
            </h4>
            <p className="text-xs text-[#FDFCF7]/90 mt-1 leading-relaxed font-light">{agronomistSummary}</p>
          </div>
        </div>

        {/* Crop Recommendation Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedCrops.map((crop) => (
            <div
              key={crop.id}
              className="bg-white rounded-md p-6 border border-[#1A1A1A]/10 shadow-2xs hover:border-[#507D2A] transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header with Crop Icon & Suitability % */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl p-2 bg-[#F4F5EE] rounded-md border border-[#1A1A1A]/10">{crop.icon}</span>
                    <div>
                      <h3 className="font-serif font-bold text-[#1A1A1A] text-base leading-tight">{crop.name}</h3>
                      <span className="text-[11px] text-[#507D2A] font-semibold">{crop.category}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end">
                    <span className="text-2xl font-serif font-bold text-[#507D2A]">{crop.suitability}%</span>
                    <span className="text-[9px] text-[#4A4A4A] uppercase font-bold tracking-wider">
                      {language === 'mr' ? 'अनुकूलता' : language === 'hi' ? 'अनुकूल' : 'Match'}
                    </span>
                  </div>
                </div>

                <p className="text-[#4A4A4A] text-xs leading-relaxed mb-4">{crop.description}</p>

                {/* Key Ideal Criteria Specs */}
                <div className="grid grid-cols-2 gap-2 bg-[#F4F5EE] p-3 rounded-md border border-[#1A1A1A]/10 text-[11px] mb-4">
                  <div>
                    <span className="text-[#4A4A4A] block text-[10px]">{trans.cropIdealPH}</span>
                    <span className="font-bold text-[#1A1A1A]">{crop.idealPH}</span>
                  </div>
                  <div>
                    <span className="text-[#4A4A4A] block text-[10px]">{trans.cropIdealTemp}</span>
                    <span className="font-bold text-[#1A1A1A]">{crop.idealTemp}</span>
                  </div>
                  <div>
                    <span className="text-[#4A4A4A] block text-[10px]">{trans.cropWaterNeed}</span>
                    <span className="font-bold text-[#507D2A]">{crop.waterReq}</span>
                  </div>
                  <div>
                    <span className="text-[#4A4A4A] block text-[10px]">{trans.cropGrowthDays}</span>
                    <span className="font-bold text-[#1A1A1A]">{crop.growthPeriod}</span>
                  </div>
                </div>

                {/* Reasons List */}
                <div className="space-y-1.5 text-xs">
                  <span className="text-[#4A4A4A] font-bold text-[10px] uppercase tracking-wider block mb-1">
                    {trans.cropWhySuitable}:
                  </span>
                  {crop.reasons?.map((reason, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-[#1A1A1A] text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#507D2A] shrink-0 mt-0.5" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>

              </div>

              <div className="mt-6 pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between text-xs text-[#507D2A] font-bold uppercase tracking-wider">
                <span>{trans.cropSeason}: {crop.season}</span>
                <ChevronRight className="w-4 h-4" />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

