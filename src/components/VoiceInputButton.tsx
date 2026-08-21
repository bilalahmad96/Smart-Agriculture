import React from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';

interface VoiceInputButtonProps {
  isListening: boolean;
  isProcessing: boolean;
  isSupported: boolean;
  language: string;
  onClick: () => void;
  disabled?: boolean;
}

export const VoiceInputButton: React.FC<VoiceInputButtonProps> = ({
  isListening,
  isProcessing,
  isSupported,
  language,
  onClick,
  disabled = false,
}) => {
  const getLabel = () => {
    if (isProcessing) {
      if (language === 'mr') return 'प्रक्रिया करत आहे...';
      if (language === 'hi') return 'प्रोसेस हो रहा है...';
      return 'Processing...';
    }
    if (isListening) {
      if (language === 'mr') return 'ऐकत आहे... बोला';
      if (language === 'hi') return 'सुन रहे हैं... बोलिए';
      return 'Listening...';
    }
    if (language === 'mr') return 'बोलण्यासाठी दाबा';
    if (language === 'hi') return 'बोलने के लिए दबाएँ';
    return 'Speak';
  };

  if (!isSupported) {
    return (
      <button
        type="button"
        disabled
        title="Microphone not supported in this browser"
        aria-label="Microphone not supported"
        className="px-3 sm:px-4 py-3 bg-gray-100 text-gray-400 rounded-lg border border-gray-200 text-xs sm:text-sm font-semibold flex items-center space-x-1.5 cursor-not-allowed opacity-60"
      >
        <MicOff className="w-4 h-4" />
        <span className="hidden sm:inline">Voice Unavailable</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isProcessing}
      aria-label={getLabel()}
      aria-pressed={isListening}
      className={`relative px-3.5 sm:px-5 py-3 rounded-lg text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all duration-200 shadow-2xs shrink-0 select-none cursor-pointer ${
        isListening
          ? 'bg-rose-600 hover:bg-rose-700 text-white ring-4 ring-rose-200 animate-pulse'
          : isProcessing
          ? 'bg-amber-600 text-white cursor-wait'
          : 'bg-[#F4F5EE] hover:bg-[#E8EBDF] text-[#507D2A] border border-[#507D2A]/30 hover:border-[#507D2A]'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {isProcessing ? (
        <Loader2 className="w-4 h-4 animate-spin text-white" />
      ) : isListening ? (
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
      ) : (
        <Mic className="w-4 h-4 text-[#507D2A]" />
      )}
      <span className="font-semibold">{getLabel()}</span>
    </button>
  );
};
