import { useState, useEffect, useRef, useCallback } from 'react';

export type SpeechErrorCode = 
  | 'not-supported'
  | 'not-allowed'
  | 'no-speech'
  | 'network'
  | 'audio-capture'
  | 'aborted'
  | 'unknown';

export interface UseSpeechRecognitionOptions {
  onResult?: (finalTranscript: string) => void;
  onError?: (errorMsg: string, code: SpeechErrorCode) => void;
  onEnd?: () => void;
}

export interface UseSpeechRecognitionReturn {
  isListening: boolean;
  isProcessing: boolean;
  transcript: string;
  interimTranscript: string;
  error: string | null;
  errorCode: SpeechErrorCode | null;
  isSupported: boolean;
  permissionDenied: boolean;
  startListening: (locale?: string) => void;
  stopListening: () => void;
  resetTranscript: () => void;
}

// Global declaration for SpeechRecognition window object
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export const useSpeechRecognition = (
  options: UseSpeechRecognitionOptions = {}
): UseSpeechRecognitionReturn => {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<SpeechErrorCode | null>(null);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const recognitionRef = useRef<any>(null);
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const isSupported = typeof window !== 'undefined' && 
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // Recognition might already be stopped
      }
    }
    setIsListening(false);
    setIsProcessing(false);
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
    setError(null);
    setErrorCode(null);
  }, []);

  const startListening = useCallback((locale: string = 'mr-IN') => {
    if (!isSupported) {
      setError('Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.');
      setErrorCode('not-supported');
      optionsRef.current.onError?.('Speech recognition is not supported in this browser.', 'not-supported');
      return;
    }

    // Stop any existing instance
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (e) {
        // ignore
      }
    }

    setError(null);
    setErrorCode(null);
    setPermissionDenied(false);
    setInterimTranscript('');

    try {
      const SpeechRecognitionConstructor = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognitionConstructor();

      recognition.continuous = false; // Stop when the user pauses speaking
      recognition.interimResults = true; // Show live interim preview while farmer speaks
      recognition.lang = locale;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setIsProcessing(false);
        setError(null);
        setErrorCode(null);
      };

      recognition.onresult = (event: any) => {
        let currentInterim = '';
        let currentFinal = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const item = event.results[i];
          if (item.isFinal) {
            currentFinal += item[0].transcript;
          } else {
            currentInterim += item[0].transcript;
          }
        }

        if (currentInterim) {
          setInterimTranscript(currentInterim);
        }

        if (currentFinal) {
          const trimmed = currentFinal.trim();
          setTranscript(trimmed);
          setInterimTranscript('');
          setIsProcessing(true);
          optionsRef.current.onResult?.(trimmed);
        }
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        setIsProcessing(false);
        const errType: string = event.error || 'unknown';

        let friendlyMsg = 'An error occurred while recognizing speech.';
        let code: SpeechErrorCode = 'unknown';

        if (errType === 'not-allowed' || errType === 'service-not-allowed') {
          code = 'not-allowed';
          setPermissionDenied(true);
          friendlyMsg = 'Microphone permission is required. Please allow microphone access in your browser settings.';
        } else if (errType === 'no-speech') {
          code = 'no-speech';
          friendlyMsg = 'No speech detected. Please press the microphone and speak clearly.';
        } else if (errType === 'network') {
          code = 'network';
          friendlyMsg = 'Network connection issue with speech recognition service.';
        } else if (errType === 'audio-capture') {
          code = 'audio-capture';
          friendlyMsg = 'No microphone device was detected on your device.';
        } else if (errType === 'aborted') {
          code = 'aborted';
          friendlyMsg = '';
        }

        if (friendlyMsg) {
          setError(friendlyMsg);
          setErrorCode(code);
          optionsRef.current.onError?.(friendlyMsg, code);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        setIsProcessing(false);
        optionsRef.current.onEnd?.();
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.error('Failed to start speech recognition:', err);
      setIsListening(false);
      setIsProcessing(false);
      setError('Could not access microphone: ' + (err.message || 'Unknown error'));
      setErrorCode('unknown');
    }
  }, [isSupported]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {
          // ignore
        }
      }
    };
  }, []);

  return {
    isListening,
    isProcessing,
    transcript,
    interimTranscript,
    error,
    errorCode,
    isSupported,
    permissionDenied,
    startListening,
    stopListening,
    resetTranscript,
  };
};
