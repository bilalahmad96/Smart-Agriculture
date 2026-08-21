import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ArrowRight, Cpu, Cloud, Bot, LayoutDashboard, UserCheck, Droplet, Sprout, TestTube2, CloudSun } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const ProblemSolution: React.FC = () => {
  const { language, trans } = useLanguage();
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const problems = [
    {
      title: trans.prob1Title,
      desc: trans.prob1Desc,
      icon: TestTube2,
    },
    {
      title: trans.prob2Title,
      desc: trans.prob2Desc,
      icon: Droplet,
    },
    {
      title: trans.prob3Title,
      desc: trans.prob3Desc,
      icon: Sprout,
    },
    {
      title: trans.prob4Title,
      desc: trans.prob4Desc,
      icon: AlertTriangle,
    },
    {
      title: trans.prob5Title,
      desc: trans.prob5Desc,
      icon: AlertTriangle,
    },
    {
      title: trans.prob6Title,
      desc: trans.prob6Desc,
      icon: CloudSun,
    },
  ];

  const archSteps = [
    {
      id: 1,
      title: trans.solStep1Title,
      subtitle: trans.solStep1Sub,
      icon: Sprout,
      details: trans.solStep1Desc,
    },
    {
      id: 2,
      title: trans.solStep2Title,
      subtitle: trans.solStep2Sub,
      icon: TestTube2,
      details: trans.solStep2Desc,
    },
    {
      id: 3,
      title: trans.solStep3Title,
      subtitle: trans.solStep3Sub,
      icon: Cpu,
      details: trans.solStep3Desc,
    },
    {
      id: 4,
      title: trans.solStep4Title,
      subtitle: trans.solStep4Sub,
      icon: Cloud,
      details: trans.solStep4Desc,
    },
    {
      id: 5,
      title: trans.solStep5Title,
      subtitle: trans.solStep5Sub,
      icon: Bot,
      details: trans.solStep5Desc,
    },
    {
      id: 6,
      title: trans.solStep6Title,
      subtitle: trans.solStep6Sub,
      icon: LayoutDashboard,
      details: trans.solStep6Desc,
    },
    {
      id: 7,
      title: trans.solStep7Title,
      subtitle: trans.solStep7Sub,
      icon: UserCheck,
      details: trans.solStep7Desc,
    },
  ];

  return (
    <section id="solution" className="py-20 bg-[#FDFCF7] text-[#1A1A1A] border-b border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Section 1: Problem Statement */}
        <div>
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-red-50 text-red-900 border border-red-800/20 text-[10px] font-bold uppercase tracking-[0.2em]">
              <AlertTriangle className="w-3.5 h-3.5 text-red-700" />
              <span>{trans.probSolBadge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#1A1A1A] tracking-tight">
              {trans.probSolTitle}
            </h2>
            <p className="text-[#4A4A4A] text-base sm:text-lg">
              {trans.probSolSubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {problems.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div key={idx} className="bg-white p-6 rounded-md border border-[#1A1A1A]/10 shadow-2xs hover:border-[#507D2A]/40 transition-all group">
                  <div className="w-10 h-10 rounded-md bg-[#F4F5EE] text-[#507D2A] border border-[#507D2A]/20 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-serif font-bold text-[#1A1A1A] mb-2">{p.title}</h3>
                  <p className="text-[#4A4A4A] text-sm leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Proposed Solution & Interactive System Flowchart */}
        <div className="pt-10 border-t border-[#1A1A1A]/10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F4F5EE] text-[#507D2A] border border-[#507D2A]/20 text-[10px] font-bold uppercase tracking-[0.2em]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#507D2A]" />
              <span>{trans.solBadge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#1A1A1A] tracking-tight">
              {trans.solTitle}
            </h2>
            <p className="text-[#4A4A4A] text-base sm:text-lg">
              {trans.solSubtitle}
            </p>
          </div>

          {/* Interactive Flow Architecture Pipeline */}
          <div className="mt-14 bg-[#507D2A] rounded-lg p-6 sm:p-10 text-[#FDFCF7] shadow-sm relative overflow-hidden">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-[#FDFCF7]/20 mb-8 gap-3">
              <div>
                <h3 className="text-xl font-serif font-bold text-[#FDFCF7]">{trans.solPipelineTitle}</h3>
                <p className="text-xs text-[#8AA382] mt-1">{trans.solPipelineSubtitle}</p>
              </div>
              <span className="text-[10px] uppercase tracking-[0.15em] font-mono px-3 py-1 bg-[#1A1A1A] rounded text-[#FDFCF7] border border-[#FDFCF7]/20">
                {trans.solPipelineLatency}
              </span>
            </div>

            {/* Architecture Node Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {archSteps.map((step, index) => {
                const Icon = step.icon;
                const isSelected = activeStep === step.id;
                return (
                  <div
                    key={step.id}
                    onClick={() => setActiveStep(isSelected ? null : step.id)}
                    className={`cursor-pointer rounded-md p-4 transition-all border flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#1A1A1A] border-[#8AA382] scale-[1.02] shadow-md'
                        : 'bg-[#507D2A] border-[#FDFCF7]/20 hover:bg-[#1A1A1A]/50'
                    }`}
                  >
                    <div>
                      <div className="w-8 h-8 rounded-md bg-[#F4F5EE] text-[#507D2A] flex items-center justify-center mb-3 shadow-2xs">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="text-xs font-bold text-[#FDFCF7] mb-1 line-clamp-1">{step.title}</h4>
                      <p className="text-[10px] text-[#8AA382] font-medium line-clamp-2">{step.subtitle}</p>
                    </div>

                    <div className="mt-4 pt-2 border-t border-[#FDFCF7]/15 flex items-center justify-between text-[10px] text-[#8AA382]">
                      <span>
                        {language === 'mr' ? `पायरी ०${step.id}` : language === 'hi' ? `चरण 0${step.id}` : `Phase 0${step.id}`}
                      </span>
                      {index < archSteps.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-[#8AA382] hidden lg:block" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Expanded Selected Node Detail Drawer */}
            {activeStep !== null && (
              <div className="mt-8 p-5 bg-[#1A1A1A] rounded-md border border-[#8AA382]/40 text-[#FDFCF7]">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#8AA382] animate-pulse" />
                    <h4 className="font-serif font-bold text-[#FDFCF7] text-base">
                      {archSteps.find((s) => s.id === activeStep)?.title}
                    </h4>
                  </div>
                  <button
                    onClick={() => setActiveStep(null)}
                    className="text-[10px] uppercase tracking-wider font-bold text-[#8AA382] hover:text-[#FDFCF7] bg-[#507D2A] px-2.5 py-1 rounded cursor-pointer"
                  >
                    {language === 'mr' ? 'बंद करा' : language === 'hi' ? 'बंद करें' : 'Close'}
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-[#FDFCF7]/90 font-light">
                  {archSteps.find((s) => s.id === activeStep)?.details}
                </p>
              </div>
            )}

            {/* Summary Banner */}
            <div className="mt-8 pt-6 border-t border-[#FDFCF7]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8AA382] space-y-3 sm:space-y-0">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#8AA382]" />
                <span>
                  {language === 'mr' 
                    ? 'पाण्याचा व खतांचा अपव्यय टाळून पिकांचे भरघोस उत्पादन मिळवा.' 
                    : language === 'hi' 
                    ? 'पानी और उर्वरक की बर्बादी रोककर भरपूर और स्वस्थ पैदावार प्राप्त करें।' 
                    : 'Eliminates irrigation runtime waste and optimizes soil nutrient absorption.'}
                </span>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#FDFCF7]">
                {language === 'mr' ? 'अचूक कृषी आयओटी व AI प्रणाली' : language === 'hi' ? 'सटीक कृषि IoT एवं AI प्रणाली' : 'Closed-Loop Environmental Architecture'}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};


