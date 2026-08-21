import React from 'react';
import { Volume2, Square, VolumeX } from 'lucide-react';

interface SpeakerButtonProps {
  isSpeaking: boolean;
  isSupported: boolean;
  language: string;
  onClick: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export const SpeakerButton: React.FC<SpeakerButtonProps> = ({
  isSpeaking,
  isSupported,
  language,
  onClick,
  size = 'sm',
}) => {
  const getLabel = () => {
    if (isSpeaking) {
      switch (language) {
        case 'mr': return 'थांबवा';
        case 'hi': return 'रोकें';
        case 'gu': return 'રોકો';
        case 'kn': return 'ನಿಲ್ಲಿಸಿ';
        case 'te': return 'ఆపండి';
        case 'ta': return 'நிறுத்து';
        case 'bn': return 'থামান';
        case 'pa': return 'ਰੋਕੋ';
        default: return 'Stop';
      }
    }
    switch (language) {
      case 'mr': return 'उत्तर ऐका';
      case 'hi': return 'उत्तर सुनें';
      case 'gu': return 'જવાબ સાંભળો';
      case 'kn': return 'ಉತ್ತರ ಕೇಳಿ';
      case 'te': return 'సమాధానం వినండి';
      case 'ta': return 'பதில் கேட்கவும்';
      case 'bn': return 'উত্তর শুনুন';
      case 'pa': return 'ਜਵਾਬ ਸੁਣੋ';
      default: return 'Listen';
    }
  };

  if (!isSupported) {
    return (
      <button
        type="button"
        disabled
        title="Text-to-speech not supported"
        aria-label="Text-to-speech not supported"
        className="opacity-40 flex items-center space-x-1 text-xs text-gray-400 cursor-not-allowed"
      >
        <VolumeX className="w-3.5 h-3.5" />
        <span className="text-[11px]">Audio N/A</span>
      </button>
    );
  }

  const isLarge = size === 'lg';

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={getLabel()}
      aria-pressed={isSpeaking}
      className={`inline-flex items-center space-x-1.5 font-bold transition-all rounded-md select-none cursor-pointer ${
        isLarge
          ? 'px-3.5 py-2 text-xs sm:text-sm shadow-2xs'
          : 'px-2.5 py-1 text-[11px] uppercase tracking-wider'
      } ${
        isSpeaking
          ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-xs animate-pulse ring-2 ring-amber-300'
          : 'bg-[#F4F5EE] hover:bg-[#E8EBDF] text-[#507D2A] border border-[#507D2A]/20 hover:border-[#507D2A]'
      }`}
    >
      {isSpeaking ? (
        <>
          <Square className="w-3 h-3 fill-current text-white" />
          <span>{getLabel()}</span>
          <span className="flex space-x-0.5 ml-1 items-end h-3">
            <span className="w-0.5 h-2 bg-white animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-0.5 h-3 bg-white animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-0.5 h-1.5 bg-white animate-bounce" style={{ animationDelay: '300ms' }} />
          </span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5 text-[#507D2A]" />
          <span>{getLabel()}</span>
        </>
      )}
    </button>
  );
};
