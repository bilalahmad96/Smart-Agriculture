import React from 'react';
import { Languages, Check } from 'lucide-react';
import { SUPPORTED_VOICE_LANGUAGES } from '../data/voiceLanguages';

interface ChatLanguageSelectorProps {
  currentLanguage: string;
  onSelectLanguage: (langCode: string) => void;
  disabled?: boolean;
}

export const ChatLanguageSelector: React.FC<ChatLanguageSelectorProps> = ({
  currentLanguage,
  onSelectLanguage,
  disabled = false,
}) => {
  const currentConfig =
    SUPPORTED_VOICE_LANGUAGES.find((l) => l.code === currentLanguage) ||
    SUPPORTED_VOICE_LANGUAGES[0];

  return (
    <div className="flex items-center space-x-2">
      <div className="flex items-center space-x-1.5 text-xs font-bold text-[#507D2A] uppercase tracking-wider">
        <Languages className="w-4 h-4" />
        <span className="hidden sm:inline">भाषा / Language:</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {SUPPORTED_VOICE_LANGUAGES.filter((l) => l.isPrimary).map((lang) => {
          const isSelected = currentLanguage === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => onSelectLanguage(lang.code)}
              disabled={disabled}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all border select-none cursor-pointer flex items-center space-x-1 ${
                isSelected
                  ? 'bg-[#507D2A] text-[#FDFCF7] border-[#507D2A] shadow-xs'
                  : 'bg-white text-[#1A1A1A] border-[#1A1A1A]/15 hover:bg-[#F4F5EE]'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isSelected && <Check className="w-3 h-3 text-[#8AA382]" />}
              <span>{lang.nativeName}</span>
            </button>
          );
        })}

        {/* Extended Indian Languages Dropdown */}
        <select
          value={currentLanguage}
          onChange={(e) => onSelectLanguage(e.target.value)}
          disabled={disabled}
          aria-label="Select Chat Language"
          className="bg-white border border-[#1A1A1A]/20 text-xs font-medium text-[#1A1A1A] rounded-md px-2 py-1.5 focus:outline-none focus:border-[#507D2A] cursor-pointer"
        >
          <option value="" disabled>
            इतर भाषा / More
          </option>
          {SUPPORTED_VOICE_LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.nativeName} ({lang.name})
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
