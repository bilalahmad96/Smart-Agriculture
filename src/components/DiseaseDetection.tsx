import React, { useState, useEffect } from 'react';
import { Leaf, Upload, Sparkles, AlertCircle, CheckCircle2, ShieldAlert, FileSearch } from 'lucide-react';
import { DiseaseSample, DiseaseAnalysisResult } from '../types';
import { sampleDiseaseCases } from '../data/agriculturalData';
import { useLanguage } from '../context/LanguageContext';

export const DiseaseDetection: React.FC = () => {
  const { language, trans } = useLanguage();
  const [selectedSample, setSelectedSample] = useState<DiseaseSample | null>(sampleDiseaseCases[0]);
  const [customImageBase64, setCustomImageBase64] = useState<string | null>(null);
  const [symptomsInput, setSymptomsInput] = useState('');
  const [cropNameInput, setCropNameInput] = useState('Tomato / Vegetables');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<DiseaseAnalysisResult | null>(null);

  useEffect(() => {
    if (!customImageBase64 && (!selectedSample || selectedSample.id === 'dis-1')) {
      setAnalysisResult({
        diseaseName: language === 'mr' ? 'करपा रोग / अर्ली ब्लाइट (Alternaria solani)' : language === 'hi' ? 'अगेती झुलसा रोग (Early Blight)' : 'Early Blight (Alternaria solani)',
        cropAffected: language === 'mr' ? 'टोमॅटो आणि भाजीपाला' : language === 'hi' ? 'टमाटर और सब्जियां' : 'Tomato & Vegetables',
        confidence: 84,
        severity: 'Moderate',
        symptoms: language === 'mr' ? [
          'पानांवर पिवळ्या कडा असलेले काळे डाग दिसणे',
          'गंभीर संसर्ग झाल्यास पाने सुकणे व गळणे',
          'पानांवर चक्राकार (Target-like) गोल रिंग तयार होणे',
        ] : language === 'hi' ? [
          'निचली पत्तियों पर पीले घेरे के साथ गहरे काले धब्बे',
          'अधिक संक्रमण की स्थिति में पत्तियां पीली होकर गिरना',
          'पत्तियों पर गोल छल्लेदार (Target-like) पैटर्न दिखना',
        ] : [
          'Concentric yellow halos surrounding dark necrotic lesions on lower foliage',
          'Premature leaf drop in severe canopy clusters',
          'Target-like ring pattern visible under magnifying lens',
        ],
        organicTreatments: language === 'mr' ? [
          'कडुनिंब तेल (५ मिली प्रति लिटर पाण्यात) दर ५-७ दिवसांनी फवारणी करा',
          'बॅसिलस सबटिलिस (Bacillus subtilis) जैविक बुरशीनाशक वापरा',
          'संसर्ग झालेली पाने कापून स्वच्छ करा जेणेकरून हवा खेळती राहील',
        ] : language === 'hi' ? [
          'नीम का तेल (5ml प्रति लीटर पानी) 5-7 दिनों के अंतराल पर छिड़कें',
          'बैसिलस सबटिलिस (Bacillus subtilis) युक्त जैव-कवकनाशी का छिड़काव करें',
          'संक्रमित निचली पत्तियों को काटकर खेत से बाहर निकालें',
        ] : [
          'Spray neem oil extract solution (5ml/L water) every 5-7 days',
          'Apply bio-fungicide containing Bacillus subtilis to leaf surfaces',
          'Prune lower infected leaves using sanitized shears to improve airflow',
        ],
        chemicalTreatments: language === 'mr' ? [
          'मॅनकोझेब ७५% WP किंवा क्लोरोथॅलोनिल बुरशीनाशकाची फवारणी आवश्यकतेनुसार करा',
        ] : language === 'hi' ? [
          'मैन्कोजेब 75% WP या क्लोरोथैलोनिल कवकनाशी का लेबल अनुसार छिड़काव करें',
        ] : [
          'Mancozeb 75% WP or Chlorothalonil fungicide spray following product label dosages',
        ],
        preventiveMeasures: language === 'mr' ? [
          'ठिबक सिंचनाचा वापर करा जेणेकरून पाने कोरडी राहतील',
          'दर ३ वर्षांनी पिकांची फेरपालट (Crop rotation) करा',
          'मातीवर पालापाचोळ्याचे अच्छादन (Mulching) करा',
        ] : language === 'hi' ? [
          'ड्रिप सिंचाई का उपयोग करें ताकि पत्तियां सूखी रहें',
          '3 वर्षीय फसल चक्र (Crop Rotation) अपनाएं',
          'मिट्टी पर मल्चिंग बिछाएं ताकि बीजाणु न फैलें',
        ] : [
          'Transition to micro-drip irrigation to keep leaves dry',
          'Maintain 3-year crop rotation with non-solanaceous crops',
          'Mulch soil surface to prevent soil-borne spore splash',
        ],
        disclaimer: trans.diseaseDisclaimer,
      });
    }
  }, [language, trans.diseaseDisclaimer, customImageBase64, selectedSample]);

  const getSampleDisplayName = (sample: DiseaseSample) => {
    if (sample.id === 'dis-1') {
      return language === 'mr' ? 'टोमॅटो करपा' : language === 'hi' ? 'टमाटर झुलसा' : sample.name;
    }
    if (sample.id === 'dis-2') {
      return language === 'mr' ? 'गव्हावरील तांबेरा' : language === 'hi' ? 'गेहूं का रतुआ' : sample.name;
    }
    if (sample.id === 'dis-3') {
      return language === 'mr' ? 'निरोगी मका' : language === 'hi' ? 'स्वस्थ मक्का' : sample.name;
    }
    return sample.name;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomImageBase64(reader.result as string);
        setSelectedSample(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    const imageToUse = customImageBase64 || selectedSample?.image || '';

    try {
      const response = await fetch('/api/disease-detection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imageToUse,
          symptomsText: symptomsInput || selectedSample?.description || 'Leaf discoloration with yellow halos',
          cropName: cropNameInput,
          language,
        }),
      });

      const data = await response.json();
      setAnalysisResult(data);
    } catch (err) {
      console.error('Error analyzing disease:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section id="disease" className="py-16 bg-[#FDFCF7] text-[#1A1A1A] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F4F5EE] border border-[#507D2A]/20 text-[#507D2A] text-[10px] font-bold uppercase tracking-[0.2em]">
            <Leaf className="w-3.5 h-3.5 text-[#507D2A]" />
            <span>{trans.diseaseBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            {trans.diseaseTitle}
          </h2>
          <p className="text-[#4A4A4A] text-sm sm:text-base">
            {trans.diseaseSubtitle}
          </p>
        </div>

        {/* Upload & Sample Selector Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Image Selector & Input */}
          <div className="lg:col-span-5 bg-white rounded-md p-6 border border-[#1A1A1A]/10 shadow-2xs flex flex-col justify-between space-y-6">
            <div>
              <h3 className="text-base font-serif font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
                <Upload className="w-4 h-4 text-[#507D2A]" />
                <span>{trans.diseaseUploadTitle}</span>
              </h3>

              {/* Drag and Drop Zone */}
              <div className="relative border border-dashed border-[#1A1A1A]/20 hover:border-[#507D2A] rounded-md p-6 text-center cursor-pointer transition-colors bg-[#FDFCF7]">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {customImageBase64 ? (
                  <div className="space-y-2">
                    <img src={customImageBase64} alt="Custom upload" className="max-h-40 mx-auto rounded-md object-cover shadow-2xs" />
                    <span className="text-xs text-[#507D2A] font-bold block">
                      {language === 'mr' ? 'फोटो लोड झाला' : language === 'hi' ? 'फोटो लोड हुआ' : 'Custom Image Loaded'}
                    </span>
                  </div>
                ) : selectedSample ? (
                  <div className="space-y-2">
                    <img src={selectedSample.image} alt={getSampleDisplayName(selectedSample)} className="max-h-40 mx-auto rounded-md object-cover shadow-2xs" />
                    <span className="text-xs text-[#1A1A1A] font-semibold block">{getSampleDisplayName(selectedSample)}</span>
                  </div>
                ) : (
                  <div className="space-y-2 py-4">
                    <Upload className="w-8 h-8 text-[#4A4A4A] mx-auto" />
                    <span className="text-xs text-[#1A1A1A] block font-medium">{trans.diseaseClickOrDrag}</span>
                    <span className="text-[10px] text-[#4A4A4A] block">{trans.diseaseFileLimit}</span>
                  </div>
                )}
              </div>

              {/* Preset Sample Leaf Buttons */}
              <div className="mt-4 space-y-2">
                <span className="text-[10px] font-bold text-[#4A4A4A] uppercase tracking-wider block">
                  {trans.diseaseSelectDemo}:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {sampleDiseaseCases.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => {
                        setSelectedSample(sample);
                        setCustomImageBase64(null);
                        setCropNameInput(sample.crop);
                      }}
                      className={`p-2 rounded-md text-left border text-[11px] transition-all flex flex-col items-center text-center ${
                        selectedSample?.id === sample.id && !customImageBase64
                          ? 'bg-[#507D2A] border-[#507D2A] text-[#FDFCF7]'
                          : 'bg-[#F4F5EE] border-[#1A1A1A]/10 text-[#1A1A1A] hover:bg-[#507D2A]/10'
                      }`}
                    >
                      <img src={sample.image} alt={getSampleDisplayName(sample)} className="w-10 h-10 rounded object-cover mb-1" />
                      <span className="font-semibold line-clamp-1">{getSampleDisplayName(sample)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional Text Symptoms Input */}
              <div className="mt-4 space-y-2">
                <label className="block text-[11px] font-medium text-[#4A4A4A]">
                  {trans.diseaseDescribeSymptoms}
                </label>
                <input
                  type="text"
                  value={symptomsInput}
                  onChange={(e) => setSymptomsInput(e.target.value)}
                  placeholder={trans.diseaseSymptomsPlaceholder}
                  className="w-full bg-[#FDFCF7] text-[#1A1A1A] rounded-md px-3 py-2 text-xs border border-[#1A1A1A]/10 focus:border-[#507D2A]"
                />
              </div>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="w-full py-3.5 bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] font-bold text-xs uppercase tracking-[0.15em] rounded-md shadow-2xs flex items-center justify-center space-x-2 transition-all"
            >
              <FileSearch className="w-4 h-4" />
              <span>{isAnalyzing ? trans.diseaseAnalyzing : trans.diseaseAnalyzeBtn}</span>
            </button>

          </div>

          {/* Right Column: AI Analysis Output */}
          <div className="lg:col-span-7 bg-white rounded-md p-6 sm:p-8 border border-[#1A1A1A]/10 shadow-2xs flex flex-col justify-between">
            {analysisResult ? (
              <div className="space-y-6">
                
                {/* Result Title & Confidence */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1A1A1A]/10">
                  <div>
                    <span className="text-[10px] font-bold text-[#4A4A4A] uppercase tracking-wider">{trans.diseaseVisionOutput}</span>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#507D2A] mt-0.5">
                      {analysisResult.diseaseName}
                    </h3>
                    <p className="text-xs text-[#4A4A4A]">
                      {language === 'mr' ? 'बाधित पीक' : language === 'hi' ? 'प्रभावित फसल' : 'Crop Affected'}: {analysisResult.cropAffected}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 bg-[#F4F5EE] px-3.5 py-2 rounded-md border border-[#1A1A1A]/10">
                    <span className="text-xs text-[#4A4A4A] font-medium">{trans.diseaseConfidence}:</span>
                    <span className="text-lg font-serif font-bold text-[#507D2A]">{analysisResult.confidence}%</span>
                  </div>
                </div>

                {/* Symptoms List */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold text-[#1A1A1A] uppercase tracking-wider">{trans.diseaseObservedSymptoms}:</h4>
                  <div className="space-y-1">
                    {analysisResult.symptoms?.map((symptom, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-[#1A1A1A]">
                        <AlertCircle className="w-3.5 h-3.5 text-[#507D2A] shrink-0 mt-0.5" />
                        <span>{symptom}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Organic Remedies */}
                <div className="p-4 bg-[#507D2A] text-[#FDFCF7] rounded-md border border-[#507D2A] space-y-2 shadow-2xs">
                  <h4 className="text-[10px] font-bold text-[#FDFCF7] uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#8AA382]" />
                    <span>{trans.diseaseOrganicRemedies}:</span>
                  </h4>
                  <ul className="space-y-1 text-xs text-[#FDFCF7]/90">
                    {analysisResult.organicTreatments?.map((treatment, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#8AA382] shrink-0 mt-0.5" />
                        <span>{treatment}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Chemical Treatment & Preventive Measures */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 bg-[#F4F5EE] rounded-md border border-[#1A1A1A]/10 space-y-1">
                    <span className="font-bold text-[#1A1A1A] block">{trans.diseaseChemicalOption}:</span>
                    <p className="text-[#4A4A4A] leading-relaxed">{analysisResult.chemicalTreatments?.[0]}</p>
                  </div>
                  <div className="p-3.5 bg-[#F4F5EE] rounded-md border border-[#1A1A1A]/10 space-y-1">
                    <span className="font-bold text-[#1A1A1A] block">{trans.diseasePreventiveMeasures}:</span>
                    <p className="text-[#4A4A4A] leading-relaxed">{analysisResult.preventiveMeasures?.[0]}</p>
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="p-3 bg-[#F4F5EE] rounded-md border border-[#1A1A1A]/10 text-[11px] text-[#4A4A4A] flex items-start space-x-2">
                  <ShieldAlert className="w-4 h-4 text-[#507D2A] shrink-0 mt-0.5" />
                  <p>{analysisResult.disclaimer || trans.diseaseDisclaimer}</p>
                </div>

              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-12 space-y-3">
                <FileSearch className="w-12 h-12 text-[#4A4A4A]" />
                <h3 className="text-[#1A1A1A] font-serif font-bold">
                  {language === 'mr' ? 'पानाचा फोटो निवडा किंवा अपलोड करा' : language === 'hi' ? 'पत्ती का फोटो चुनें या अपलोड करें' : 'Select or Upload a Leaf Image'}
                </h3>
                <p className="text-xs text-[#4A4A4A] max-w-sm">
                  {language === 'mr' ? 'रोग निदानासाठी खालील बटणावर क्लिक करा.' : language === 'hi' ? 'रोग पहचान के लिए नीचे दिए गए बटन पर क्लिक करें।' : "Click 'Analyze Crop Health' to trigger Gemini computer vision analysis for plant pathology."}
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

