import React, { useEffect, useState } from 'react';
import { Sprout, Sparkles, Activity, ShieldCheck } from 'lucide-react';

interface WelcomeLoadingScreenProps {
  mode: 'login' | 'signup';
  userName?: string;
  projectName?: string;
  onComplete: () => void;
}

export const WelcomeLoadingScreen: React.FC<WelcomeLoadingScreenProps> = ({
  mode,
  userName,
  projectName = 'Smart Agriculture',
  onComplete,
}) => {
  const [progress, setProgress] = useState<number>(0);
  const [isFadingOut, setIsFadingOut] = useState<boolean>(false);

  const isLogin = mode === 'login';
  const heading = isLogin ? 'Welcome Back!' : `Welcome to ${projectName}!`;
  const subHeading = isLogin 
    ? `Loading ${projectName}...` 
    : 'Preparing your smart farming experience...';

  useEffect(() => {
    // Smooth progress animation over ~1.8 seconds
    const intervalTime = 30;
    const totalDuration = 1800;
    const step = 100 / (totalDuration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          // Start fadeout
          setIsFadingOut(true);
          setTimeout(() => {
            onComplete();
          }, 350);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FDFCF7] text-[#1A1A1A] px-4 transition-all duration-300 ${
        isFadingOut ? 'opacity-0 scale-98 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Ambient background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#507D2A]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#8AA382]/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-96 bg-[#E8EBDF]/40 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 max-w-md w-full text-center flex flex-col items-center space-y-6">
        
        {/* Animated Sprout / Agriculture Icon with Glowing Pulse Rings */}
        <div className="relative flex items-center justify-center">
          <div className="absolute w-24 h-24 rounded-full bg-[#507D2A]/15 animate-ping" />
          <div className="absolute w-20 h-20 rounded-full bg-[#507D2A]/20 animate-pulse" />
          <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#507D2A] to-[#2D5A27] text-[#FDFCF7] flex items-center justify-center shadow-xl border border-white/20 transform transition-transform hover:scale-105">
            <Sprout className="w-8 h-8 animate-bounce text-[#FDFCF7]" style={{ animationDuration: '1.8s' }} />
          </div>
        </div>

        {/* Project Brand */}
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#507D2A]/10 border border-[#507D2A]/20 text-[#507D2A] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{projectName}</span>
          </div>
          
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1A1A] tracking-tight pt-1">
            {heading}
          </h1>
          
          {userName && isLogin && (
            <p className="text-sm font-semibold text-[#507D2A]">
              Farmer: {userName}
            </p>
          )}

          <p className="text-xs sm:text-sm text-[#555555] font-medium pt-0.5">
            {subHeading}
          </p>
        </div>

        {/* Progress Bar & Status */}
        <div className="w-full max-w-xs space-y-2 pt-2">
          <div className="w-full bg-[#E8EBDF] h-2 rounded-full overflow-hidden border border-[#1A1A1A]/10 shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-[#507D2A] to-[#8AA382] rounded-full transition-all duration-75 ease-out"
              style={{ width: `${Math.min(100, Math.round(progress))}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#666666] font-mono px-1">
            <span className="flex items-center space-x-1">
              <Activity className="w-3 h-3 text-[#507D2A] animate-spin" />
              <span>Syncing IoT telemetry...</span>
            </span>
            <span className="font-bold text-[#507D2A]">{Math.min(100, Math.round(progress))}%</span>
          </div>
        </div>

        {/* Animated Dots: ◉ ◉ ◉ */}
        <div className="flex items-center space-x-2 text-[#507D2A]">
          <span className="w-2 h-2 rounded-full bg-[#507D2A] animate-ping" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 rounded-full bg-[#507D2A] animate-ping" style={{ animationDelay: '200ms' }} />
          <span className="w-2 h-2 rounded-full bg-[#507D2A] animate-ping" style={{ animationDelay: '400ms' }} />
        </div>

        {/* Security / System Footnote */}
        <div className="pt-4 flex items-center space-x-1.5 text-[11px] text-[#888888]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#507D2A]" />
          <span>Session verified &bull; Secure Smart Agriculture Node</span>
        </div>

      </div>
    </div>
  );
};
