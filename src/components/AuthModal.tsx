import React, { useState, useEffect, useRef } from 'react';
import { 
  Sprout, 
  X, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  User, 
  Calendar, 
  Loader2, 
  AlertCircle, 
  CheckCircle2, 
  RotateCcw,
  Sparkles,
  Info,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Cpu,
  Smartphone
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export const AuthModal: React.FC = () => {
  const { 
    isAuthModalOpen, 
    closeAuthModal, 
    initialAuthMode, 
    sendOtp, 
    verifyOtp, 
    register 
  } = useAuth();
  const { language } = useLanguage();

  // Current Card Flip Side: 'signup' | 'login'
  const [activeSide, setActiveSide] = useState<'signup' | 'login'>('signup');

  // Stages inside Signup: 'phone' | 'otp' | 'profile' | 'success'
  const [signupStep, setSignupStep] = useState<'phone' | 'otp' | 'profile' | 'success'>('phone');
  // Stages inside Login: 'phone' | 'otp' | 'success'
  const [loginStep, setLoginStep] = useState<'phone' | 'otp' | 'success'>('phone');

  // Form Fields
  const [signupPhone, setSignupPhone] = useState<string>('');
  const [loginPhone, setLoginPhone] = useState<string>('');
  const [signupOtp, setSignupOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [loginOtp, setLoginOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [signupToken, setSignupToken] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [age, setAge] = useState<string>('');

  // Demo OTP & Mode States
  const [signupDemoOtp, setSignupDemoOtp] = useState<string>('');
  const [loginDemoOtp, setLoginDemoOtp] = useState<string>('');
  const [showTeacherModal, setShowTeacherModal] = useState<boolean>(false);
  const [showDemoSteps, setShowDemoSteps] = useState<boolean>(false);
  const [copiedOtp, setCopiedOtp] = useState<boolean>(false);

  // UI States
  const [maskedPhone, setMaskedPhone] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState<number>(0);
  const [isShake, setIsShake] = useState<boolean>(false);

  // References for OTP inputs
  const signupOtpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const loginOtpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Synchronize modal open state & initial flip direction
  useEffect(() => {
    if (isAuthModalOpen) {
      setActiveSide(initialAuthMode || 'signup');
      setSignupStep('phone');
      setLoginStep('phone');
      setErrorMsg(null);
      setErrorCode(null);
      setSignupOtp(['', '', '', '', '', '']);
      setLoginOtp(['', '', '', '', '', '']);
      setSignupDemoOtp('');
      setLoginDemoOtp('');
      setShowTeacherModal(false);
      setShowDemoSteps(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isAuthModalOpen, initialAuthMode]);

  // Resend Countdown Timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer((prev) => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendTimer]);

  // Trigger error shake animation
  const triggerShake = () => {
    setIsShake(true);
    setTimeout(() => setIsShake(false), 500);
  };

  // Flip Card Handler
  const flipTo = (target: 'signup' | 'login') => {
    setActiveSide(target);
    setErrorMsg(null);
    setErrorCode(null);
    if (target === 'signup') {
      setSignupStep('phone');
      setSignupOtp(['', '', '', '', '', '']);
      // If user typed phone in login, copy over
      if (loginPhone && !signupPhone) setSignupPhone(loginPhone);
    } else {
      setLoginStep('phone');
      setLoginOtp(['', '', '', '', '', '']);
      if (signupPhone && !loginPhone) setLoginPhone(signupPhone);
    }
  };

  // Clean phone input (keeps numbers only, max 10 digits)
  const handlePhoneChange = (val: string, setter: (v: string) => void) => {
    const digits = val.replace(/\D/g, '').slice(0, 10);
    setter(digits);
    setErrorMsg(null);
    setErrorCode(null);
  };

  // Format 10 digit phone with clean spacing: "98765 43210"
  const formatDisplayPhone = (raw: string) => {
    if (raw.length > 5) {
      return `${raw.slice(0, 5)} ${raw.slice(5)}`;
    }
    return raw;
  };

  // Validate Indian Phone format (10 digits starting with 6, 7, 8, 9)
  const isValidPhone = (p: string) => /^[6-9]\d{9}$/.test(p);

  // Quick Copy OTP to Clipboard and fill input boxes
  const handleAutoFillOtp = (otp: string, isSignup: boolean) => {
    if (!otp || otp.length !== 6) return;
    const digits = otp.split('');
    if (isSignup) {
      setSignupOtp(digits);
      signupOtpRefs.current[5]?.focus();
    } else {
      setLoginOtp(digits);
      loginOtpRefs.current[5]?.focus();
    }
    setCopiedOtp(true);
    setTimeout(() => setCopiedOtp(false), 2000);
  };

  // ==========================================
  // SIGNUP HANDLERS
  // ==========================================
  const handleSignupSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg(null);
    setErrorCode(null);

    if (!signupPhone || signupPhone.length !== 10) {
      setErrorMsg('Please enter a valid mobile number.');
      triggerShake();
      return;
    }

    if (!isValidPhone(signupPhone)) {
      setErrorMsg('Please enter a valid mobile number (must be 10 digits starting with 6, 7, 8, or 9).');
      triggerShake();
      return;
    }

    setIsLoading(true);
    const res = await sendOtp(signupPhone, 'signup');
    setIsLoading(false);

    if (!res.success) {
      if (res.code === 'USER_EXISTS') {
        setErrorMsg('This mobile number is already registered. Please Login instead.');
      } else {
        setErrorMsg(res.error || 'Please enter a valid mobile number.');
      }
      setErrorCode(res.code || null);
      triggerShake();
      return;
    }

    setMaskedPhone(res.maskedPhone || `+91 ${signupPhone.slice(0, 2)}••••••${signupPhone.slice(-2)}`);
    setSignupDemoOtp(res.demoOtp || '482913');
    setResendTimer(res.cooldownSeconds || 30);
    setSignupStep('otp');
    setSignupOtp(['', '', '', '', '', '']);
    setTimeout(() => {
      signupOtpRefs.current[0]?.focus();
    }, 150);
  };

  const handleSignupVerifyOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const otpCode = signupOtp.join('');
    if (otpCode.length !== 6) {
      setErrorMsg('Please enter all 6 digits of the OTP.');
      triggerShake();
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    const res = await verifyOtp(signupPhone, otpCode, 'signup');
    setIsLoading(false);

    if (!res.success) {
      if (res.code === 'OTP_EXPIRED') {
        setErrorMsg('This OTP has expired. Please request a new OTP.');
      } else {
        setErrorMsg('Incorrect OTP. Please try again.');
      }
      setErrorCode(res.code || null);
      triggerShake();
      return;
    }

    if (res.signupToken) {
      setSignupToken(res.signupToken);
      setSignupStep('profile');
    }
  };

  const handleSignupCreateAccount = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg(null);
    setErrorCode(null);

    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name (minimum 2 characters).');
      triggerShake();
      return;
    }

    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum < 12 || ageNum > 110) {
      setErrorMsg('Please enter a valid age between 12 and 110.');
      triggerShake();
      return;
    }

    setIsLoading(true);
    const res = await register(signupToken, signupPhone, fullName.trim(), ageNum);
    setIsLoading(false);

    if (!res.success) {
      if (res.code === 'USER_EXISTS') {
        setErrorMsg('This mobile number is already registered. Please Login instead.');
      } else {
        setErrorMsg(res.error || 'Could not create account.');
      }
      setErrorCode(res.code || null);
      triggerShake();
      return;
    }

    setSignupStep('success');
    setTimeout(() => {
      closeAuthModal();
    }, 1400);
  };

  // ==========================================
  // LOGIN HANDLERS
  // ==========================================
  const handleLoginSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg(null);
    setErrorCode(null);

    if (!loginPhone || loginPhone.length !== 10) {
      setErrorMsg('Please enter a valid mobile number.');
      triggerShake();
      return;
    }

    if (!isValidPhone(loginPhone)) {
      setErrorMsg('Please enter a valid mobile number (must be 10 digits starting with 6, 7, 8, or 9).');
      triggerShake();
      return;
    }

    setIsLoading(true);
    const res = await sendOtp(loginPhone, 'login');
    setIsLoading(false);

    if (!res.success) {
      if (res.code === 'USER_NOT_FOUND') {
        setErrorMsg('No demo account was found. Please Sign Up first.');
      } else {
        setErrorMsg(res.error || 'Please enter a valid mobile number.');
      }
      setErrorCode(res.code || null);
      triggerShake();
      return;
    }

    setMaskedPhone(res.maskedPhone || `+91 ${loginPhone.slice(0, 2)}••••••${loginPhone.slice(-2)}`);
    setLoginDemoOtp(res.demoOtp || '735214');
    setResendTimer(res.cooldownSeconds || 30);
    setLoginStep('otp');
    setLoginOtp(['', '', '', '', '', '']);
    setTimeout(() => {
      loginOtpRefs.current[0]?.focus();
    }, 150);
  };

  const handleLoginVerifyOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const otpCode = loginOtp.join('');
    if (otpCode.length !== 6) {
      setErrorMsg('Please enter all 6 digits of the verification OTP.');
      triggerShake();
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    const res = await verifyOtp(loginPhone, otpCode, 'login');
    setIsLoading(false);

    if (!res.success) {
      if (res.code === 'OTP_EXPIRED') {
        setErrorMsg('This OTP has expired. Please request a new OTP.');
      } else {
        setErrorMsg('Incorrect OTP. Please try again.');
      }
      setErrorCode(res.code || null);
      triggerShake();
      return;
    }

    setLoginStep('success');
    setTimeout(() => {
      closeAuthModal();
    }, 1200);
  };

  // ==========================================
  // OTP MULTI-BOX INPUT HANDLERS (6 DIGITS)
  // ==========================================
  const handleOtpBoxChange = (
    index: number,
    val: string,
    state: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    refs: React.MutableRefObject<(HTMLInputElement | null)[]>,
    onComplete?: () => void
  ) => {
    const rawVal = val.replace(/\D/g, '');
    const updated = [...state];

    if (!rawVal) {
      updated[index] = '';
      setter(updated);
      return;
    }

    // Handle single digit input
    if (rawVal.length === 1) {
      updated[index] = rawVal;
      setter(updated);
      setErrorMsg(null);

      // Auto-advance to next box
      if (index < 5) {
        refs.current[index + 1]?.focus();
      } else if (index === 5 && onComplete) {
        // Automatically check if all filled
        const isComplete = updated.every((digit) => digit.length === 1);
        if (isComplete) {
          setTimeout(onComplete, 100);
        }
      }
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
    state: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    refs: React.MutableRefObject<(HTMLInputElement | null)[]>
  ) => {
    if (e.key === 'Backspace') {
      if (!state[index] && index > 0) {
        const updated = [...state];
        updated[index - 1] = '';
        setter(updated);
        refs.current[index - 1]?.focus();
      } else {
        const updated = [...state];
        updated[index] = '';
        setter(updated);
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      refs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      refs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (
    e: React.ClipboardEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    refs: React.MutableRefObject<(HTMLInputElement | null)[]>
  ) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length > 0) {
      const updated = ['', '', '', '', '', ''];
      for (let i = 0; i < pasted.length; i++) {
        updated[i] = pasted[i];
      }
      setter(updated);
      setErrorMsg(null);
      const nextFocus = Math.min(pasted.length, 5);
      refs.current[nextFocus]?.focus();
    }
  };

  if (!isAuthModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
      
      {/* Backdrop with Soft Blur */}
      <div 
        onClick={closeAuthModal}
        className="fixed inset-0 bg-[#1A1A1A]/60 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
      />

      {/* Teacher Demonstration Information Popup */}
      {showTeacherModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="relative w-full max-w-md bg-[#FDFCF7] border border-[#507D2A]/30 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1A1A1A]/10">
              <div className="flex items-center space-x-2 text-[#507D2A]">
                <Info className="w-5 h-5" />
                <h4 className="font-serif font-bold text-base text-[#1A1A1A]">
                  Project Demonstration Mode
                </h4>
              </div>
              <button
                onClick={() => setShowTeacherModal(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-[#F4F5EE]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#333333] leading-relaxed">
              <strong>This prototype simulates OTP authentication.</strong> In a production deployment, the generated OTP would be securely delivered to the user's registered mobile number through an SMS authentication provider (such as Twilio or Fast2SMS gateway).
            </p>

            <div className="p-3 bg-[#F4F5EE] border border-[#507D2A]/15 rounded-xl space-y-1.5 text-xs text-[#555555]">
              <div className="font-bold text-[#507D2A] flex items-center space-x-1.5">
                <Cpu className="w-3.5 h-3.5" />
                <span>Architecture Highlights:</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-[11px]">
                <li>Zero password attack surface (pure OTP token exchange)</li>
                <li>Instant Indian mobile verification (+91 format)</li>
                <li>Session security with durable encrypted local tokens</li>
              </ul>
            </div>

            <button
              onClick={() => setShowTeacherModal(false)}
              className="w-full py-2.5 bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Got It &bull; Back to Demonstration
            </button>
          </div>
        </div>
      )}

      {/* Outer 3D Perspective Container */}
      <div 
        className="relative w-full max-w-[460px] my-auto z-10"
        style={{ perspective: '1400px' }}
      >
        {/* 3D Flippable Card Element */}
        <div 
          className={`w-full transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isShake ? 'animate-shake' : ''}`}
          style={{
            transformStyle: 'preserve-3d',
            transform: activeSide === 'login' ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >

          {/* ========================================================= */}
          {/* 🌿 FRONT SIDE: SIGN UP (3D Face) */}
          {/* ========================================================= */}
          <div 
            className="w-full bg-[#FDFCF7] border border-[#507D2A]/25 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-7 flex flex-col justify-between"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            {/* Top Bar: Brand + Teacher Info Button + Close */}
            <div className="flex items-center justify-between pb-3.5 border-b border-[#1A1A1A]/10">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-[#507D2A] flex items-center justify-center text-[#FDFCF7] shadow-xs">
                  <Sprout className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif italic font-bold text-base text-[#507D2A] leading-tight">
                    Smart Agriculture
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-[#8AA382]">
                    Smart Farming Starts Here
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-1.5">
                <button
                  type="button"
                  onClick={() => setShowTeacherModal(true)}
                  title="ⓘ Demo Authentication Info for Teacher"
                  className="flex items-center space-x-1 px-2 py-1 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-300/60 text-amber-800 text-[11px] font-bold transition-colors shadow-2xs"
                >
                  <Info className="w-3.5 h-3.5 text-amber-600" />
                  <span className="hidden sm:inline">ⓘ Demo Info</span>
                </button>

                <button
                  onClick={closeAuthModal}
                  aria-label="Close authentication"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-[#F4F5EE] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* DEMO MODE BADGE */}
            <div className="mt-3 py-2 px-3 bg-[#F4F5EE] border border-[#507D2A]/20 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#507D2A] text-[#FDFCF7] text-[10px] font-bold uppercase tracking-wider shadow-2xs">
                  DEMO MODE
                </span>
                <span className="text-[11px] text-[#555555] font-medium leading-tight">
                  OTP authentication is simulated for project demonstration.
                </span>
              </div>
            </div>

            {/* Signup Stage Content */}
            <div className="my-5 min-h-[300px] flex flex-col justify-center">

              {/* STEP 1: PHONE NUMBER INPUT */}
              {signupStep === 'phone' && (
                <form onSubmit={handleSignupSendOtp} className="space-y-4">
                  <div className="space-y-1">
                    <span className="inline-block px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-full bg-[#507D2A]/10 text-[#507D2A]">
                      Sign Up &bull; Step 1 of 3
                    </span>
                    <h2 className="text-xl font-serif font-bold text-[#1A1A1A]">
                      Create Your Account
                    </h2>
                    <p className="text-xs text-[#555555] leading-relaxed">
                      Enter your mobile number to get started.
                    </p>
                  </div>

                  {/* Phone Input Box */}
                  <div className="space-y-1.5 pt-1">
                    <label className="block text-xs font-bold text-[#2D3748] tracking-wide">
                      Mobile Number
                    </label>
                    <div className="flex items-center rounded-xl border border-[#1A1A1A]/20 bg-[#F4F5EE]/60 focus-within:border-[#507D2A] focus-within:ring-2 focus-within:ring-[#507D2A]/20 transition-all overflow-hidden shadow-2xs">
                      <div className="flex items-center space-x-1.5 px-3 py-3 bg-[#E8EBDF] border-r border-[#1A1A1A]/10 select-none">
                        <span className="text-xs font-bold text-[#1A1A1A]">🇮🇳 +91</span>
                      </div>
                      <input
                        type="tel"
                        inputMode="numeric"
                        autoFocus
                        placeholder="Mobile Number (e.g., 98765 43210)"
                        value={formatDisplayPhone(signupPhone)}
                        onChange={(e) => handlePhoneChange(e.target.value, setSignupPhone)}
                        className="flex-1 bg-transparent px-3 py-3 text-sm font-semibold text-[#1A1A1A] placeholder:text-[#888888] focus:outline-none tracking-wider"
                      />
                    </div>
                  </div>

                  {/* Error banner */}
                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                      <div className="flex-1">
                        <p className="font-semibold">{errorMsg}</p>
                        {errorCode === 'USER_EXISTS' && (
                          <button
                            type="button"
                            onClick={() => flipTo('login')}
                            className="mt-1 text-xs font-bold text-[#507D2A] hover:underline flex items-center space-x-1"
                          >
                            <span>Flip to Login with this number</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Send OTP Button */}
                  <button
                    type="submit"
                    disabled={isLoading || signupPhone.length !== 10}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-sm ${
                      isLoading || signupPhone.length !== 10
                        ? 'bg-[#507D2A]/40 text-[#FDFCF7] cursor-not-allowed'
                        : 'bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] cursor-pointer hover:shadow-md active:scale-[0.99]'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#FDFCF7]" />
                        <span>Sending OTP...</span>
                      </>
                    ) : (
                      <>
                        <span>Send OTP</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center space-x-1.5 text-[11px] text-[#666666]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#507D2A]" />
                    <span>Pure OTP Authentication &bull; Zero Passwords Required</span>
                  </div>
                </form>
              )}

              {/* STEP 2: DEMO OTP DISPLAY & 6-DIGIT INPUT */}
              {signupStep === 'otp' && (
                <form onSubmit={handleSignupVerifyOtp} className="space-y-3.5">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="inline-block px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-full bg-[#507D2A]/10 text-[#507D2A]">
                        Step 2 of 3 &bull; Enter Verification Code
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSignupStep('phone');
                          setErrorMsg(null);
                        }}
                        className="text-[11px] text-[#507D2A] hover:underline font-semibold flex items-center space-x-0.5"
                      >
                        <ArrowLeft className="w-3 h-3" />
                        <span>Edit Number</span>
                      </button>
                    </div>
                    <h2 className="text-lg font-serif font-bold text-[#1A1A1A]">
                      Verify Your Mobile Number
                    </h2>
                  </div>

                  {/* 🎯 PROMINENT DEMO OTP DISPLAY PANEL (FOR TEACHER DEMONSTRATION) */}
                  <div className="p-3.5 bg-gradient-to-br from-[#F4F5EE] to-[#E8EBDF] border-2 border-[#507D2A]/30 rounded-xl space-y-1.5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1.5 text-[#507D2A]">
                        <Smartphone className="w-4 h-4" />
                        <h4 className="text-xs font-bold uppercase tracking-wider">Demo OTP</h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAutoFillOtp(signupDemoOtp, true)}
                        className="text-[11px] font-bold text-[#507D2A] hover:text-[#1A1A1A] flex items-center space-x-1 bg-white px-2 py-0.5 rounded border border-[#507D2A]/20 hover:border-[#507D2A] transition-colors"
                      >
                        {copiedOtp ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700">Filled!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Auto-Fill OTP</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="py-1">
                      <span className="text-2xl sm:text-3xl font-mono font-extrabold tracking-[0.3em] text-[#1A1A1A] block">
                        {signupDemoOtp || '482913'}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#555555] leading-relaxed border-t border-[#1A1A1A]/10 pt-1.5">
                      For demonstration only — in production this code would be sent to the user's mobile phone.
                    </p>
                  </div>

                  {/* 6 Individual OTP Boxes */}
                  <div className="space-y-1 pt-1">
                    <label className="block text-xs font-bold text-[#2D3748]">
                      Enter Verification Code
                    </label>
                    <div className="flex justify-between items-center gap-1.5 sm:gap-2">
                      {signupOtp.map((digit, idx) => (
                        <input
                          key={idx}
                          ref={(el) => { signupOtpRefs.current[idx] = el; }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) =>
                            handleOtpBoxChange(
                              idx,
                              e.target.value,
                              signupOtp,
                              setSignupOtp,
                              signupOtpRefs,
                              handleSignupVerifyOtp
                            )
                          }
                          onKeyDown={(e) =>
                            handleOtpKeyDown(idx, e, signupOtp, setSignupOtp, signupOtpRefs)
                          }
                          onPaste={(e) => handleOtpPaste(e, setSignupOtp, signupOtpRefs)}
                          className={`w-11 sm:w-12 h-12 text-center text-lg font-bold rounded-xl border transition-all ${
                            digit
                              ? 'border-[#507D2A] bg-[#F4F5EE] text-[#507D2A] shadow-xs'
                              : 'border-[#1A1A1A]/20 bg-white text-[#1A1A1A] focus:border-[#507D2A] focus:ring-2 focus:ring-[#507D2A]/20'
                          } focus:outline-none`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Error banner */}
                  {errorMsg && (
                    <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                      <p className="font-semibold">{errorMsg}</p>
                    </div>
                  )}

                  {/* Resend OTP countdown */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#666666]">Didn't receive code?</span>
                    {resendTimer > 0 ? (
                      <span className="font-bold text-[#8AA382]">
                        Resend OTP in {resendTimer}s
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSignupSendOtp}
                        className="font-bold text-[#507D2A] hover:underline flex items-center space-x-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Resend OTP</span>
                      </button>
                    )}
                  </div>

                  {/* Verify OTP Button */}
                  <button
                    type="submit"
                    disabled={isLoading || signupOtp.join('').length !== 6}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-sm ${
                      isLoading || signupOtp.join('').length !== 6
                        ? 'bg-[#507D2A]/40 text-[#FDFCF7] cursor-not-allowed'
                        : 'bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] cursor-pointer hover:shadow-md active:scale-[0.99]'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#FDFCF7]" />
                        <span>Verifying OTP...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Verify OTP</span>
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* STEP 3: USER PROFILE DETAILS */}
              {signupStep === 'profile' && (
                <form onSubmit={handleSignupCreateAccount} className="space-y-4">
                  <div className="space-y-1">
                    <span className="inline-block px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-full bg-[#507D2A]/10 text-[#507D2A]">
                      Step 3 of 3 &bull; Complete Your Profile
                    </span>
                    <h2 className="text-xl font-serif font-bold text-[#1A1A1A]">
                      Complete Your Profile
                    </h2>
                    <p className="text-xs text-[#555555]">
                      Set up your name and age to personalize your smart farming experience.
                    </p>
                  </div>

                  {/* Full Name Field */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-[#2D3748] tracking-wide">
                      Full Name
                    </label>
                    <div className="flex items-center rounded-xl border border-[#1A1A1A]/20 bg-white focus-within:border-[#507D2A] focus-within:ring-2 focus-within:ring-[#507D2A]/20 transition-all px-3 py-2.5">
                      <User className="w-4 h-4 text-[#8AA382] mr-2" />
                      <input
                        type="text"
                        autoFocus
                        placeholder="Enter your name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-transparent text-sm font-semibold text-[#1A1A1A] placeholder:text-[#888888] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Age Field */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-[#2D3748] tracking-wide">
                      Age
                    </label>
                    <div className="flex items-center rounded-xl border border-[#1A1A1A]/20 bg-white focus-within:border-[#507D2A] focus-within:ring-2 focus-within:ring-[#507D2A]/20 transition-all px-3 py-2.5">
                      <Calendar className="w-4 h-4 text-[#8AA382] mr-2" />
                      <input
                        type="number"
                        min="12"
                        max="110"
                        placeholder="Enter your age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full bg-transparent text-sm font-semibold text-[#1A1A1A] placeholder:text-[#888888] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Error banner */}
                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                      <p className="font-semibold">{errorMsg}</p>
                    </div>
                  )}

                  {/* Create Account Button */}
                  <button
                    type="submit"
                    disabled={isLoading || !fullName.trim() || !age}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-sm ${
                      isLoading || !fullName.trim() || !age
                        ? 'bg-[#507D2A]/40 text-[#FDFCF7] cursor-not-allowed'
                        : 'bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] cursor-pointer hover:shadow-md active:scale-[0.99]'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#FDFCF7]" />
                        <span>Creating Account...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-[#8AA382]" />
                        <span>Create Account</span>
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* SUCCESS CONFIRMATION */}
              {signupStep === 'success' && (
                <div className="text-center py-8 space-y-3">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-[#507D2A] animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">
                    Account Created Successfully
                  </h3>
                  <p className="text-xs text-[#555555]">
                    Authentication successful. Welcome to Smart Agriculture! Launching platform...
                  </p>
                </div>
              )}

            </div>

          </div>

          {/* ========================================================= */}
          {/* 🌾 BACK SIDE: LOGIN (3D Face) */}
          {/* ========================================================= */}
          <div 
            className="w-full bg-[#FDFCF7] border border-[#507D2A]/25 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-7 flex flex-col justify-between absolute inset-0"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            {/* Top Bar: Brand + Teacher Info Button + Close */}
            <div className="flex items-center justify-between pb-3.5 border-b border-[#1A1A1A]/10">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-[#507D2A] flex items-center justify-center text-[#FDFCF7] shadow-xs">
                  <Sprout className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif italic font-bold text-base text-[#507D2A] leading-tight">
                    Smart Agriculture
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-[#8AA382]">
                    Farmer Access &bull; Login
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-1.5">
                <button
                  type="button"
                  onClick={() => setShowTeacherModal(true)}
                  title="ⓘ Demo Authentication Info for Teacher"
                  className="flex items-center space-x-1 px-2 py-1 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-300/60 text-amber-800 text-[11px] font-bold transition-colors shadow-2xs"
                >
                  <Info className="w-3.5 h-3.5 text-amber-600" />
                  <span className="hidden sm:inline">ⓘ Demo Info</span>
                </button>

                <button
                  onClick={closeAuthModal}
                  aria-label="Close authentication"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-[#F4F5EE] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* DEMO MODE BADGE */}
            <div className="mt-3 py-2 px-3 bg-[#F4F5EE] border border-[#507D2A]/20 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#507D2A] text-[#FDFCF7] text-[10px] font-bold uppercase tracking-wider shadow-2xs">
                  DEMO MODE
                </span>
                <span className="text-[11px] text-[#555555] font-medium leading-tight">
                  OTP authentication is simulated for project demonstration.
                </span>
              </div>
            </div>

            {/* Login Stage Content */}
            <div className="my-5 min-h-[300px] flex flex-col justify-center">

              {/* STEP 1: PHONE NUMBER INPUT */}
              {loginStep === 'phone' && (
                <form onSubmit={handleLoginSendOtp} className="space-y-4">
                  <div className="space-y-1">
                    <span className="inline-block px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-full bg-[#507D2A]/10 text-[#507D2A]">
                      Fast OTP Login
                    </span>
                    <h2 className="text-xl font-serif font-bold text-[#1A1A1A]">
                      Welcome Back
                    </h2>
                    <p className="text-xs text-[#555555] leading-relaxed">
                      Enter your mobile number to continue.
                    </p>
                  </div>

                  {/* Phone Input Box */}
                  <div className="space-y-1.5 pt-1">
                    <label className="block text-xs font-bold text-[#2D3748] tracking-wide">
                      Mobile Number
                    </label>
                    <div className="flex items-center rounded-xl border border-[#1A1A1A]/20 bg-[#F4F5EE]/60 focus-within:border-[#507D2A] focus-within:ring-2 focus-within:ring-[#507D2A]/20 transition-all overflow-hidden shadow-2xs">
                      <div className="flex items-center space-x-1.5 px-3 py-3 bg-[#E8EBDF] border-r border-[#1A1A1A]/10 select-none">
                        <span className="text-xs font-bold text-[#1A1A1A]">🇮🇳 +91</span>
                      </div>
                      <input
                        type="tel"
                        inputMode="numeric"
                        autoFocus
                        placeholder="Mobile Number (e.g., 98765 43210)"
                        value={formatDisplayPhone(loginPhone)}
                        onChange={(e) => handlePhoneChange(e.target.value, setLoginPhone)}
                        className="flex-1 bg-transparent px-3 py-3 text-sm font-semibold text-[#1A1A1A] placeholder:text-[#888888] focus:outline-none tracking-wider"
                      />
                    </div>
                  </div>

                  {/* Pre-seeded demo account quick fill info */}
                  <div className="p-2.5 bg-[#F4F5EE] border border-[#507D2A]/15 rounded-lg flex items-center justify-between text-[11px]">
                    <div className="flex items-center space-x-1.5 text-[#507D2A]">
                      <Info className="w-3.5 h-3.5 shrink-0" />
                      <span>Demo Account:</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLoginPhone('9876543210')}
                      className="font-bold text-[#507D2A] hover:underline cursor-pointer"
                    >
                      98765 43210 (Bilal Mohd)
                    </button>
                  </div>

                  {/* Error banner */}
                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                      <div className="flex-1">
                        <p className="font-semibold">{errorMsg}</p>
                        {errorCode === 'USER_NOT_FOUND' && (
                          <button
                            type="button"
                            onClick={() => flipTo('signup')}
                            className="mt-1 text-xs font-bold text-[#507D2A] hover:underline flex items-center space-x-1"
                          >
                            <span>Click here to Sign Up with this number</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Send OTP Button */}
                  <button
                    type="submit"
                    disabled={isLoading || loginPhone.length !== 10}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-sm ${
                      isLoading || loginPhone.length !== 10
                        ? 'bg-[#507D2A]/40 text-[#FDFCF7] cursor-not-allowed'
                        : 'bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] cursor-pointer hover:shadow-md active:scale-[0.99]'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#FDFCF7]" />
                        <span>Sending OTP...</span>
                      </>
                    ) : (
                      <>
                        <span>Send OTP</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center space-x-1.5 text-[11px] text-[#666666]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#507D2A]" />
                    <span>Instant password-free one-time password security</span>
                  </div>
                </form>
              )}

              {/* STEP 2: OTP VERIFICATION & DEMO OTP DISPLAY */}
              {loginStep === 'otp' && (
                <form onSubmit={handleLoginVerifyOtp} className="space-y-3.5">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="inline-block px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-full bg-[#507D2A]/10 text-[#507D2A]">
                        OTP Verification
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setLoginStep('phone');
                          setErrorMsg(null);
                        }}
                        className="text-[11px] text-[#507D2A] hover:underline font-semibold flex items-center space-x-0.5"
                      >
                        <ArrowLeft className="w-3 h-3" />
                        <span>Edit Number</span>
                      </button>
                    </div>
                    <h2 className="text-lg font-serif font-bold text-[#1A1A1A]">
                      Verify Your Mobile Number
                    </h2>
                  </div>

                  {/* 🎯 PROMINENT DEMO OTP DISPLAY PANEL (FOR TEACHER DEMONSTRATION) */}
                  <div className="p-3.5 bg-gradient-to-br from-[#F4F5EE] to-[#E8EBDF] border-2 border-[#507D2A]/30 rounded-xl space-y-1.5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1.5 text-[#507D2A]">
                        <Smartphone className="w-4 h-4" />
                        <h4 className="text-xs font-bold uppercase tracking-wider">Demo OTP</h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAutoFillOtp(loginDemoOtp, false)}
                        className="text-[11px] font-bold text-[#507D2A] hover:text-[#1A1A1A] flex items-center space-x-1 bg-white px-2 py-0.5 rounded border border-[#507D2A]/20 hover:border-[#507D2A] transition-colors"
                      >
                        {copiedOtp ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700">Filled!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Auto-Fill OTP</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="py-1">
                      <span className="text-2xl sm:text-3xl font-mono font-extrabold tracking-[0.3em] text-[#1A1A1A] block">
                        {loginDemoOtp || '735214'}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#555555] leading-relaxed border-t border-[#1A1A1A]/10 pt-1.5">
                      In the production version, this OTP would be delivered to the user's mobile number.
                    </p>
                  </div>

                  {/* 6 Individual OTP Boxes */}
                  <div className="space-y-1 pt-1">
                    <label className="block text-xs font-bold text-[#2D3748]">
                      Enter Verification Code
                    </label>
                    <div className="flex justify-between items-center gap-1.5 sm:gap-2">
                      {loginOtp.map((digit, idx) => (
                        <input
                          key={idx}
                          ref={(el) => { loginOtpRefs.current[idx] = el; }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) =>
                            handleOtpBoxChange(
                              idx,
                              e.target.value,
                              loginOtp,
                              setLoginOtp,
                              loginOtpRefs,
                              handleLoginVerifyOtp
                            )
                          }
                          onKeyDown={(e) =>
                            handleOtpKeyDown(idx, e, loginOtp, setLoginOtp, loginOtpRefs)
                          }
                          onPaste={(e) => handleOtpPaste(e, setLoginOtp, loginOtpRefs)}
                          className={`w-11 sm:w-12 h-12 text-center text-lg font-bold rounded-xl border transition-all ${
                            digit
                              ? 'border-[#507D2A] bg-[#F4F5EE] text-[#507D2A] shadow-xs'
                              : 'border-[#1A1A1A]/20 bg-white text-[#1A1A1A] focus:border-[#507D2A] focus:ring-2 focus:ring-[#507D2A]/20'
                          } focus:outline-none`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Error banner */}
                  {errorMsg && (
                    <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                      <p className="font-semibold">{errorMsg}</p>
                    </div>
                  )}

                  {/* Resend OTP countdown */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#666666]">Didn't receive code?</span>
                    {resendTimer > 0 ? (
                      <span className="font-bold text-[#8AA382]">
                        Resend OTP in {resendTimer}s
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleLoginSendOtp}
                        className="font-bold text-[#507D2A] hover:underline flex items-center space-x-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Resend OTP</span>
                      </button>
                    )}
                  </div>

                  {/* Verify OTP Button */}
                  <button
                    type="submit"
                    disabled={isLoading || loginOtp.join('').length !== 6}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-sm ${
                      isLoading || loginOtp.join('').length !== 6
                        ? 'bg-[#507D2A]/40 text-[#FDFCF7] cursor-not-allowed'
                        : 'bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] cursor-pointer hover:shadow-md active:scale-[0.99]'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#FDFCF7]" />
                        <span>Verifying...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Verify &amp; Login</span>
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* SUCCESS CONFIRMATION */}
              {loginStep === 'success' && (
                <div className="text-center py-8 space-y-3">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-[#507D2A] animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">
                    Login Successful
                  </h3>
                  <p className="text-xs text-[#555555]">
                    Authentication successful. Welcome to Smart Agriculture!
                  </p>
                </div>
              )}

            </div>

            {/* DEMO LOGIN EXPLANATION (COLLAPSIBLE / ACCORDION) */}
            <div className="mb-2">
              <button
                type="button"
                onClick={() => setShowDemoSteps(!showDemoSteps)}
                className="w-full py-1 px-2.5 bg-[#F4F5EE] hover:bg-[#E8EBDF] rounded-lg text-[11px] font-bold text-[#507D2A] flex items-center justify-between transition-colors border border-[#507D2A]/15"
              >
                <span>How this demo works</span>
                {showDemoSteps ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>

              {showDemoSteps && (
                <ol className="mt-1.5 p-3 bg-white border border-[#1A1A1A]/10 rounded-lg text-[11px] text-[#444444] space-y-1 list-decimal list-inside animate-in fade-in duration-150">
                  <li>Enter mobile number</li>
                  <li>System generates a 6-digit OTP</li>
                  <li>OTP is displayed because this is a project demo</li>
                  <li>Enter the OTP</li>
                  <li>Authentication is completed</li>
                  <li>User enters the Smart Agriculture platform</li>
                </ol>
              )}
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};
