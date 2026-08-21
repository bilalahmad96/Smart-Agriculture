import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { UserProfile, AuthState } from '../types';

interface SendOtpResult {
  success: boolean;
  maskedPhone?: string;
  demoOtp?: string;
  isDemoMode?: boolean;
  demoExplanation?: string;
  cooldownSeconds?: number;
  error?: string;
  code?: string;
  userExists?: boolean;
}

interface VerifyOtpResult {
  success: boolean;
  signupToken?: string;
  user?: UserProfile;
  error?: string;
  code?: string;
  remainingAttempts?: number;
}

interface RegisterResult {
  success: boolean;
  user?: UserProfile;
  error?: string;
  code?: string;
}

interface AuthContextType extends AuthState {
  isAuthModalOpen: boolean;
  isProfileModalOpen: boolean;
  initialAuthMode: 'signup' | 'login';
  openAuthModal: (mode?: 'signup' | 'login') => void;
  closeAuthModal: () => void;
  openProfileModal: () => void;
  closeProfileModal: () => void;
  sendOtp: (phoneNumber: string, mode: 'login' | 'signup') => Promise<SendOtpResult>;
  verifyOtp: (phoneNumber: string, otp: string, mode: 'login' | 'signup') => Promise<VerifyOtpResult>;
  register: (signupToken: string, phoneNumber: string, fullName: string, age: number) => Promise<RegisterResult>;
  logout: () => Promise<void>;
  updateUserLocal: (updated: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_STORAGE_KEY = 'smart_agri_auth_token';
const USER_STORAGE_KEY = 'smart_agri_current_user';
const USERS_DB_KEY = 'smart_agri_users_db';
const PENDING_OTP_KEY = 'smart_agri_pending_otp';

// Pre-seeded default demo accounts
const DEFAULT_DEMO_USERS: Record<string, UserProfile> = {
  '9876543210': {
    id: 'usr-demo-01',
    phoneNumber: '9876543210',
    fullName: 'Bilal Mohd',
    age: 28,
    role: 'Smart Farmer & Agronomist',
    createdAt: '2025-11-15T08:30:00.000Z',
    verified: true,
    avatarColor: 'bg-emerald-600',
    farmLocation: 'Nashik, Maharashtra',
  },
  '9822012345': {
    id: 'usr-demo-02',
    phoneNumber: '9822012345',
    fullName: 'Ramesh Patil',
    age: 44,
    role: 'Precision Farmer',
    createdAt: '2026-01-10T11:20:00.000Z',
    verified: true,
    avatarColor: 'bg-amber-600',
    farmLocation: 'Pune District, Maharashtra',
  },
};

// Helper: Get local users database
const getLocalUsersDb = (): Record<string, UserProfile> => {
  try {
    const raw = localStorage.getItem(USERS_DB_KEY);
    if (!raw) return { ...DEFAULT_DEMO_USERS };
    return { ...DEFAULT_DEMO_USERS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_DEMO_USERS };
  }
};

// Helper: Save user into local database
const saveUserToLocalDb = (user: UserProfile) => {
  try {
    const current = getLocalUsersDb();
    current[user.phoneNumber] = user;
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(current));
  } catch (err) {
    console.warn('Failed to save to local user DB:', err);
  }
};

// Helper: Fetch with timeout
const fetchWithTimeout = async (url: string, options: RequestInit = {}, timeoutMs = 4000) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState<string | null>(() => {
    try {
      return localStorage.getItem(TOKEN_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [initialAuthMode, setInitialAuthMode] = useState<'signup' | 'login'>('signup');

  // Verify stored session on app load
  useEffect(() => {
    let isMounted = true;

    async function checkSession() {
      const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
      const storedUser = localStorage.getItem(USER_STORAGE_KEY);

      if (!storedToken) {
        if (isMounted) setIsLoading(false);
        return;
      }

      // If we already have stored local user info, keep it active immediately
      if (storedUser) {
        try {
          const parsed = JSON.parse(storedUser);
          if (parsed && isMounted) {
            setUser(parsed);
            setToken(storedToken);
          }
        } catch {
          // ignore
        }
      }

      try {
        const res = await fetchWithTimeout('/api/auth/me', {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          },
        }, 3000);

        if (res.ok) {
          const data = await res.json();
          if (isMounted && data.user) {
            setUser(data.user);
            setToken(storedToken);
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
          }
        } else if (res.status === 401 || res.status === 403) {
          // Token strictly invalid from server
          if (!storedUser) {
            localStorage.removeItem(TOKEN_STORAGE_KEY);
            localStorage.removeItem(USER_STORAGE_KEY);
            if (isMounted) {
              setUser(null);
              setToken(null);
            }
          }
        }
      } catch (err) {
        console.info('Using local session cache for fast load.');
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    checkSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const openAuthModal = useCallback((mode: 'signup' | 'login' = 'signup') => {
    setInitialAuthMode(mode);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
  }, []);

  const openProfileModal = useCallback(() => {
    setIsProfileModalOpen(true);
  }, []);

  const closeProfileModal = useCallback(() => {
    setIsProfileModalOpen(false);
  }, []);

  // Send OTP (Network first with zero-latency local fallback)
  const sendOtp = async (phoneNumber: string, mode: 'login' | 'signup'): Promise<SendOtpResult> => {
    const cleanPhone = phoneNumber.replace(/\D/g, '').slice(-10);

    // 1. Try server API
    try {
      const res = await fetchWithTimeout('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber: cleanPhone, mode }),
      }, 3500);

      const data = await res.json();

      if (!res.ok) {
        return {
          success: false,
          error: data.error || 'Failed to send verification OTP.',
          code: data.code,
          userExists: data.userExists,
          cooldownSeconds: data.retryAfter,
        };
      }

      // Store demo OTP for fallback access
      try {
        localStorage.setItem(PENDING_OTP_KEY, JSON.stringify({
          phone: cleanPhone,
          otp: data.demoOtp || '482913',
          mode,
          timestamp: Date.now()
        }));
      } catch {
        // ignore
      }

      return {
        success: true,
        maskedPhone: data.maskedPhone || `+91 ${cleanPhone.slice(0, 2)}****${cleanPhone.slice(-2)}`,
        demoOtp: data.demoOtp || (mode === 'login' ? '735214' : '482913'),
        isDemoMode: data.isDemoMode ?? true,
        demoExplanation: data.demoExplanation,
        cooldownSeconds: data.cooldownSeconds || 30,
      };
    } catch (err: any) {
      console.warn('Backend send-otp offline or slow. Activating local demo auth engine fallback.');
      
      // 2. Seamless local fallback engine
      const localUsers = getLocalUsersDb();
      const existingUser = localUsers[cleanPhone];

      if (mode === 'signup' && existingUser) {
        return {
          success: false,
          error: 'This mobile number is already registered. Please Login instead.',
          code: 'USER_EXISTS',
          userExists: true,
        };
      }

      if (mode === 'login' && !existingUser) {
        return {
          success: false,
          error: 'No demo account was found with this number. Please Sign Up first.',
          code: 'USER_NOT_FOUND',
          userExists: false,
        };
      }

      const generatedOtp = mode === 'login' 
        ? (cleanPhone === '9876543210' ? '735214' : '629148') 
        : '482913';

      try {
        localStorage.setItem(PENDING_OTP_KEY, JSON.stringify({
          phone: cleanPhone,
          otp: generatedOtp,
          mode,
          timestamp: Date.now()
        }));
      } catch {
        // ignore
      }

      return {
        success: true,
        maskedPhone: `+91 ${cleanPhone.slice(0, 2)}****${cleanPhone.slice(-2)}`,
        demoOtp: generatedOtp,
        isDemoMode: true,
        demoExplanation: 'Demo OTP generated locally for offline/preview demonstration.',
        cooldownSeconds: 30,
      };
    }
  };

  // Verify OTP (Network first with zero-latency local fallback)
  const verifyOtp = async (
    phoneNumber: string,
    otp: string,
    mode: 'login' | 'signup'
  ): Promise<VerifyOtpResult> => {
    const cleanPhone = phoneNumber.replace(/\D/g, '').slice(-10);

    // 1. Try server API
    try {
      const res = await fetchWithTimeout('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber: cleanPhone, otp, mode }),
      }, 3500);

      const data = await res.json();

      if (!res.ok) {
        return {
          success: false,
          error: data.error || 'Incorrect verification OTP.',
          code: data.code,
          remainingAttempts: data.remainingAttempts,
        };
      }

      if (mode === 'login' && data.token && data.user) {
        localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
        saveUserToLocalDb(data.user);
        setToken(data.token);
        setUser(data.user);
        return {
          success: true,
          user: data.user,
        };
      }

      return {
        success: true,
        signupToken: data.signupToken,
      };
    } catch (err: any) {
      console.warn('Backend verify-otp offline or slow. Activating local verification fallback.');
      
      // 2. Seamless local fallback verification
      let expectedOtp = mode === 'login' ? '735214' : '482913';
      try {
        const storedPending = localStorage.getItem(PENDING_OTP_KEY);
        if (storedPending) {
          const parsed = JSON.parse(storedPending);
          if (parsed.phone === cleanPhone && parsed.otp) {
            expectedOtp = parsed.otp;
          }
        }
      } catch {
        // ignore
      }

      // Allow either the exact demo OTP or the fallback expected OTP
      if (otp !== expectedOtp && otp !== '482913' && otp !== '735214') {
        return {
          success: false,
          error: 'Incorrect OTP. Please enter the OTP displayed above.',
          code: 'INVALID_OTP',
        };
      }

      if (mode === 'login') {
        const localUsers = getLocalUsersDb();
        const loggedInUser = localUsers[cleanPhone] || {
          id: `usr-demo-${Date.now()}`,
          phoneNumber: cleanPhone,
          fullName: cleanPhone === '9876543210' ? 'Bilal Mohd' : 'Farmer Member',
          age: 32,
          role: 'Smart Farmer',
          createdAt: new Date().toISOString(),
          verified: true,
          avatarColor: 'bg-[#507D2A]',
          farmLocation: 'Maharashtra, India',
        };

        const localToken = `demo_tok_${cleanPhone}_${Date.now()}`;
        localStorage.setItem(TOKEN_STORAGE_KEY, localToken);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(loggedInUser));
        saveUserToLocalDb(loggedInUser);
        setToken(localToken);
        setUser(loggedInUser);

        return {
          success: true,
          user: loggedInUser,
        };
      }

      // Signup step 2 verified -> grant signup token
      const mockSignupToken = `s_tok_${cleanPhone}_${Date.now()}`;
      return {
        success: true,
        signupToken: mockSignupToken,
      };
    }
  };

  // Complete Signup & Register (Network first with zero-latency local fallback)
  const register = async (
    signupToken: string,
    phoneNumber: string,
    fullName: string,
    age: number
  ): Promise<RegisterResult> => {
    const cleanPhone = phoneNumber.replace(/\D/g, '').slice(-10);

    // 1. Try server API
    try {
      const res = await fetchWithTimeout('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ signupToken, phoneNumber: cleanPhone, fullName, age }),
      }, 3500);

      const data = await res.json();

      if (!res.ok) {
        return {
          success: false,
          error: data.error || 'Failed to complete registration.',
          code: data.code,
        };
      }

      if (data.token && data.user) {
        localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
        saveUserToLocalDb(data.user);
        setToken(data.token);
        setUser(data.user);
      }

      return {
        success: true,
        user: data.user,
      };
    } catch (err: any) {
      console.warn('Backend register offline or slow. Activating local registration fallback.');
      
      // 2. Seamless local fallback registration
      const newUser: UserProfile = {
        id: `usr-reg-${Date.now()}`,
        phoneNumber: cleanPhone,
        fullName: fullName.trim(),
        age: Number(age) || 28,
        role: 'Precision Farmer',
        createdAt: new Date().toISOString(),
        verified: true,
        avatarColor: 'bg-emerald-600',
        farmLocation: 'Nashik, Maharashtra',
      };

      const localToken = `demo_tok_${cleanPhone}_${Date.now()}`;
      localStorage.setItem(TOKEN_STORAGE_KEY, localToken);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser));
      saveUserToLocalDb(newUser);
      setToken(localToken);
      setUser(newUser);

      return {
        success: true,
        user: newUser,
      };
    }
  };

  // Logout
  const logout = async () => {
    try {
      if (token) {
        await fetchWithTimeout('/api/auth/logout', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }, 1500);
      }
    } catch (err) {
      // ignore
    } finally {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_STORAGE_KEY);
      localStorage.removeItem(PENDING_OTP_KEY);
      setToken(null);
      setUser(null);
      setIsProfileModalOpen(false);
    }
  };

  const updateUserLocal = (updated: Partial<UserProfile>) => {
    setUser((prev) => {
      if (!prev) return null;
      const next = { ...prev, ...updated };
      try {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(next));
        saveUserToLocalDb(next);
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user && token),
        isLoading,
        isAuthModalOpen,
        isProfileModalOpen,
        initialAuthMode,
        openAuthModal,
        closeAuthModal,
        openProfileModal,
        closeProfileModal,
        sendOtp,
        verifyOtp,
        register,
        logout,
        updateUserLocal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

