import { useState, useEffect, useRef, useCallback } from 'react';
import { getVoiceLanguageConfig } from '../data/voiceLanguages';

export interface UseTextToSpeechOptions {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: any) => void;
}

export interface UseTextToSpeechReturn {
  isSpeaking: boolean;
  activeMessageId: string | null;
  isSupported: boolean;
  speak: (text: unknown, langCode: string, messageId?: string) => void;
  stop: () => void;
  availableVoices: SpeechSynthesisVoice[];
}

/**
 * Clean formatted AI response text so that the speech synthesis speaks
 * only the natural words of the specific message without reading markdown,
 * code symbols, HTML, or emojis.
 */
export const cleanMarkdownForSpeech = (rawContent: unknown): string => {
  if (!rawContent) return '';

  let text = '';
  if (typeof rawContent === 'string') {
    text = rawContent;
  } else if (typeof rawContent === 'object') {
    // Defensive extraction in case an object was passed
    text = (rawContent as any).text || (rawContent as any).message || (rawContent as any).content || '';
  }

  if (!text || typeof text !== 'string') return '';

  return text
    // Remove code blocks
    .replace(/```[\s\S]*?```/g, ' ')
    // Remove inline code
    .replace(/`([^`]+)`/g, '$1')
    // Remove HTML tags
    .replace(/<[^>]*>/g, ' ')
    // Remove markdown headers (###, ##, #) keeping the header text
    .replace(/^#{1,6}\s+/gm, '')
    // Remove bold and italic markers (**text**, *text*, __text__, _text_) keeping the text
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    // Remove markdown links [text](url) -> text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    // Remove bullet points and numbered list markers
    .replace(/^[\s]*[-*+]\s+/gm, '')
    .replace(/^[\s]*\d+\.\s+/gm, '')
    // Remove horizontal rules
    .replace(/^---+$/gm, '')
    // Replace colons following headers with a brief pause / period
    .replace(/:\s+/g, '. ')
    // Remove common emojis and symbols
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E0}-\u{1F1FF}📌🌾🚜🛡️🔍🌱🤖⚠️✅❌•]/gu, '')
    // Replace multiple newlines with periods
    .replace(/\n+/g, '. ')
    // Collapse multiple whitespace and periods
    .replace(/\s+/g, ' ')
    .replace(/\.{2,}/g, '.')
    .replace(/\.\s*\./g, '.')
    .trim();
};

/**
 * Splits text into natural sentence chunks to prevent browser TTS engine timeouts.
 */
export const splitIntoSpeechChunks = (text: string): string[] => {
  if (!text) return [];

  // Split by sentence terminators (., ।, ?, !) or newlines
  const rawChunks = text.split(/(?<=[.!।?])\s+/);
  const chunks: string[] = [];

  for (const chunk of rawChunks) {
    const trimmed = chunk.trim();
    if (!trimmed) continue;

    // If a sentence is very long (>180 chars), split by commas or clause boundaries
    if (trimmed.length > 180) {
      const subParts = trimmed.split(/(?<=[,;])\s+/);
      let currentSub = '';
      for (const part of subParts) {
        if ((currentSub + ' ' + part).length > 180) {
          if (currentSub.trim()) chunks.push(currentSub.trim());
          currentSub = part;
        } else {
          currentSub = currentSub ? `${currentSub} ${part}` : part;
        }
      }
      if (currentSub.trim()) {
        chunks.push(currentSub.trim());
      }
    } else {
      chunks.push(trimmed);
    }
  }

  return chunks.length > 0 ? chunks : [text];
};

export const useTextToSpeech = (
  options: UseTextToSpeechOptions = {}
): UseTextToSpeechReturn => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeMessageId, setActiveMessageId] = useState<string | null>(null);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const currentSpeechQueueRef = useRef<{
    chunks: string[];
    index: number;
    langCode: string;
    langConfigLocale: string;
    voice: SpeechSynthesisVoice | null;
    messageId?: string;
  } | null>(null);

  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const updateVoices = useCallback(() => {
    if (!isSupported) return;
    try {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        setAvailableVoices(voices);
      }
    } catch (e) {
      console.warn('Could not retrieve speech synthesis voices:', e);
    }
  }, [isSupported]);

  useEffect(() => {
    if (!isSupported) return;

    updateVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }

    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSupported, updateVoices]);

  const stop = useCallback(() => {
    currentSpeechQueueRef.current = null;
    if (isSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        // ignore
      }
    }
    setIsSpeaking(false);
    setActiveMessageId(null);
  }, [isSupported]);

  /**
   * Find the most appropriate voice for the chosen language.
   * CRITICAL: If the language is Marathi ('mr') or Hindi ('hi') and no matching
   * voice object is listed in availableVoices, this function returns null instead
   * of an English voice. This allows the browser to synthesize the text using
   * the requested lang code (e.g. 'mr-IN' / 'hi-IN') without forcing English phonetics!
   */
  const findBestVoice = useCallback((langCode: string): SpeechSynthesisVoice | null => {
    if (!availableVoices || availableVoices.length === 0) return null;

    const langConfig = getVoiceLanguageConfig(langCode);
    const targetLocales = langConfig.speechSynthesisLocales.map((l) => l.toLowerCase().replace('_', '-'));
    const code = langCode.toLowerCase();

    // 1. Exact locale match (e.g. mr-in, hi-in, en-in)
    for (const locale of targetLocales) {
      const exact = availableVoices.find(
        (v) => v.lang.toLowerCase().replace('_', '-') === locale
      );
      if (exact) return exact;
    }

    // 2. Starts with language code (e.g. 'mr', 'hi', 'en')
    const prefixMatch = availableVoices.find((v) => {
      const vLang = v.lang.toLowerCase().replace('_', '-');
      return vLang.startsWith(`${code}-`) || vLang === code;
    });
    if (prefixMatch) return prefixMatch;

    // 3. Name matches language name (e.g. "Marathi", "Hindi")
    const nameMatch = availableVoices.find((v) => {
      const vName = v.name.toLowerCase();
      if (code === 'mr') return vName.includes('marathi');
      if (code === 'hi') return vName.includes('hindi');
      if (code === 'en') return vName.includes('india') || vName.includes('indian');
      if (code === 'gu') return vName.includes('gujarati');
      if (code === 'kn') return vName.includes('kannada');
      if (code === 'te') return vName.includes('telugu');
      if (code === 'ta') return vName.includes('tamil');
      if (code === 'bn') return vName.includes('bengali') || vName.includes('bangla');
      if (code === 'pa') return vName.includes('punjabi');
      return false;
    });
    if (nameMatch) return nameMatch;

    // 4. For English: can fallback to any other English voice
    if (code === 'en') {
      const anyEng = availableVoices.find((v) => v.lang.toLowerCase().startsWith('en'));
      if (anyEng) return anyEng;
      const defaultVoice = availableVoices.find((v) => v.default);
      return defaultVoice || availableVoices[0] || null;
    }

    // 5. For Indic languages: check if an Indian regional voice is available
    if (code !== 'en') {
      const indianVoice = availableVoices.find((v) => {
        const vLang = v.lang.toLowerCase();
        const vName = v.name.toLowerCase();
        return vLang.includes('-in') || vName.includes('india');
      });
      if (indianVoice && (indianVoice.lang.toLowerCase().startsWith('hi') || indianVoice.lang.toLowerCase().startsWith('mr'))) {
        return indianVoice;
      }
    }

    // DO NOT return an English voice for Marathi/Hindi!
    // Returning null causes utterance.lang = 'mr-IN' to direct browser native engine properly.
    return null;
  }, [availableVoices]);

  const speakNextChunk = useCallback(() => {
    if (!isSupported) return;

    const queue = currentSpeechQueueRef.current;
    if (!queue || queue.index >= queue.chunks.length) {
      setIsSpeaking(false);
      setActiveMessageId(null);
      currentSpeechQueueRef.current = null;
      optionsRef.current.onEnd?.();
      return;
    }

    const chunkText = queue.chunks[queue.index];
    queue.index += 1;

    try {
      const utterance = new SpeechSynthesisUtterance(chunkText);
      utterance.lang = queue.langConfigLocale;
      if (queue.voice) {
        utterance.voice = queue.voice;
      }
      // Slower, clear human speaking pace (0.80 for Marathi/Indic, 0.84 for English)
      const code = (queue.langCode || '').toLowerCase();
      utterance.rate = code === 'mr' ? 0.80 : code === 'hi' ? 0.82 : code === 'en' ? 0.84 : 0.82;
      utterance.pitch = 1.0;

      utterance.onend = () => {
        // If queue was cancelled in the meantime, do nothing
        if (!currentSpeechQueueRef.current) return;
        speakNextChunk();
      };

      utterance.onerror = (err) => {
        console.warn('Speech synthesis utterance error:', err);
        // Continue to next chunk if available
        if (!currentSpeechQueueRef.current) return;
        speakNextChunk();
      };

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error('Failed to speak chunk:', e);
      setIsSpeaking(false);
      setActiveMessageId(null);
      currentSpeechQueueRef.current = null;
    }
  }, [isSupported]);

  const speak = useCallback(
    (rawText: unknown, langCode: string, messageId?: string) => {
      if (!isSupported) {
        console.warn('Speech synthesis is not supported in this browser.');
        return;
      }

      // If already speaking THIS EXACT message, toggle off
      if (isSpeaking && activeMessageId === messageId && messageId !== undefined) {
        stop();
        return;
      }

      // Stop any existing speech playback immediately
      stop();

      // Clean the exact message response text
      const cleaned = cleanMarkdownForSpeech(rawText);
      if (!cleaned || cleaned.trim().length === 0) {
        return;
      }

      const chunks = splitIntoSpeechChunks(cleaned);
      if (chunks.length === 0) return;

      const langConfig = getVoiceLanguageConfig(langCode);
      const voice = findBestVoice(langCode);

      currentSpeechQueueRef.current = {
        chunks,
        index: 0,
        langCode,
        langConfigLocale: langConfig.speechRecognitionLocale || 'mr-IN',
        voice,
        messageId,
      };

      setIsSpeaking(true);
      if (messageId) {
        setActiveMessageId(messageId);
      }
      optionsRef.current.onStart?.();

      speakNextChunk();
    },
    [isSupported, isSpeaking, activeMessageId, findBestVoice, speakNextChunk, stop]
  );

  return {
    isSpeaking,
    activeMessageId,
    isSupported,
    speak,
    stop,
    availableVoices,
  };
};
