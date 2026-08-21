export interface VoiceLanguageConfig {
  code: string;
  name: string;
  nativeName: string;
  speechRecognitionLocale: string;
  speechSynthesisLocales: string[];
  samplePhrase: string;
  icon?: string;
  isPrimary?: boolean;
}

export const SUPPORTED_VOICE_LANGUAGES: VoiceLanguageConfig[] = [
  {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    speechRecognitionLocale: 'mr-IN',
    speechSynthesisLocales: ['mr-IN', 'mr_IN', 'mr'],
    samplePhrase: 'माझ्या पिकाला पाणी कधी द्यावे?',
    isPrimary: true,
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    speechRecognitionLocale: 'hi-IN',
    speechSynthesisLocales: ['hi-IN', 'hi_IN', 'hi'],
    samplePhrase: 'फसल में खाद कब और कितनी डालें?',
    isPrimary: true,
  },
  {
    code: 'en',
    name: 'English',
    nativeName: 'English (India)',
    speechRecognitionLocale: 'en-IN',
    speechSynthesisLocales: ['en-IN', 'en_IN', 'en-GB', 'en-US', 'en'],
    samplePhrase: 'When should I irrigate my crops?',
    isPrimary: true,
  },
  {
    code: 'gu',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    speechRecognitionLocale: 'gu-IN',
    speechSynthesisLocales: ['gu-IN', 'gu_IN', 'gu'],
    samplePhrase: 'પાકમાં પાણી ક્યારે આપવું?',
  },
  {
    code: 'kn',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    speechRecognitionLocale: 'kn-IN',
    speechSynthesisLocales: ['kn-IN', 'kn_IN', 'kn'],
    samplePhrase: 'ಬೆಳೆಗೆ ಯಾವಾಗ ನೀರು ಹಾಕಬೇಕು?',
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    speechRecognitionLocale: 'te-IN',
    speechSynthesisLocales: ['te-IN', 'te_IN', 'te'],
    samplePhrase: 'పంటకు ఎప్పుడు నీరు పెట్టాలి?',
  },
  {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    speechRecognitionLocale: 'ta-IN',
    speechSynthesisLocales: ['ta-IN', 'ta_IN', 'ta'],
    samplePhrase: 'பயிர்களுக்கு எப்போது தண்ணீர் பாய்ச்ச வேண்டும்?',
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    speechRecognitionLocale: 'bn-IN',
    speechSynthesisLocales: ['bn-IN', 'bn_IN', 'bn-BD', 'bn'],
    samplePhrase: 'ফসলে কখন জল দেওয়া উচিত?',
  },
  {
    code: 'pa',
    name: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    speechRecognitionLocale: 'pa-IN',
    speechSynthesisLocales: ['pa-IN', 'pa_IN', 'pa'],
    samplePhrase: 'ਫਸਲ ਨੂੰ ਪਾਣੀ ਕਦੋਂ ਦੇਣਾ ਚਾਹੀਦਾ ਹੈ?',
  },
];

export const getVoiceLanguageConfig = (langCode: string): VoiceLanguageConfig => {
  const found = SUPPORTED_VOICE_LANGUAGES.find(
    (l) => l.code.toLowerCase() === langCode.toLowerCase()
  );
  return (
    found ||
    SUPPORTED_VOICE_LANGUAGES.find((l) => l.code === 'mr') ||
    SUPPORTED_VOICE_LANGUAGES[0]
  );
};
