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

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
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
      if (!storedToken) {
        if (isMounted) setIsLoading(false);
        return;
      }

      try {
        const res = await fetch('/api/auth/me', {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          if (isMounted && data.user) {
            setUser(data.user);
            setToken(storedToken);
          }
        } else {
          // Token expired or invalid
          localStorage.removeItem(TOKEN_STORAGE_KEY);
          if (isMounted) {
            setUser(null);
            setToken(null);
          }
        }
      } catch (err) {
        console.warn('Session check failed:', err);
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

  // Send OTP
  const sendOtp = async (phoneNumber: string, mode: 'login' | 'signup'): Promise<SendOtpResult> => {
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber, mode }),
      });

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

      return {
        success: true,
        maskedPhone: data.maskedPhone,
        demoOtp: data.demoOtp,
        isDemoMode: data.isDemoMode ?? true,
        demoExplanation: data.demoExplanation,
        cooldownSeconds: data.cooldownSeconds || 30,
      };
    } catch (err: any) {
      return {
        success: false,
        error: 'Network error. Please check your connection and try again.',
        code: 'NETWORK_ERROR',
      };
    }
  };

  // Verify OTP
  const verifyOtp = async (
    phoneNumber: string,
    otp: string,
    mode: 'login' | 'signup'
  ): Promise<VerifyOtpResult> => {
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber, otp, mode }),
      });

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
      return {
        success: false,
        error: 'Verification request failed. Please check network connection.',
        code: 'NETWORK_ERROR',
      };
    }
  };

  // Complete Signup & Register
  const register = async (
    signupToken: string,
    phoneNumber: string,
    fullName: string,
    age: number
  ): Promise<RegisterResult> => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ signupToken, phoneNumber, fullName, age }),
      });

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
        setToken(data.token);
        setUser(data.user);
      }

      return {
        success: true,
        user: data.user,
      };
    } catch (err: any) {
      return {
        success: false,
        error: 'Account creation failed. Please try again.',
        code: 'NETWORK_ERROR',
      };
    }
  };

  // Logout
  const logout = async () => {
    try {
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (err) {
      console.warn('Logout API error:', err);
    } finally {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      setToken(null);
      setUser(null);
      setIsProfileModalOpen(false);
    }
  };

  const updateUserLocal = (updated: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updated } : null));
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
