import React from 'react';
import { 
  User, 
  Phone, 
  Calendar, 
  ShieldCheck, 
  LogOut, 
  X, 
  Sprout, 
  MapPin, 
  CheckCircle2, 
  Sparkles,
  Layers
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export const UserProfileModal: React.FC = () => {
  const { user, isProfileModalOpen, closeProfileModal, logout } = useAuth();
  const { language } = useLanguage();

  if (!isProfileModalOpen || !user) return null;

  const handleLogout = async () => {
    await logout();
    closeProfileModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        onClick={closeProfileModal}
        className="fixed inset-0 bg-[#1A1A1A]/60 backdrop-blur-md transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-md bg-[#FDFCF7] border border-[#507D2A]/30 rounded-2xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#2D5A27] to-[#507D2A] p-6 text-[#FDFCF7] relative">
          <button
            onClick={closeProfileModal}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center text-[#FDFCF7] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center space-x-3.5">
            <div className="w-14 h-14 rounded-full bg-[#FDFCF7] text-[#507D2A] flex items-center justify-center text-xl font-bold font-serif shadow-md ring-4 ring-white/20">
              {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'F'}
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h3 className="text-lg font-bold font-serif text-[#FDFCF7] leading-tight">
                  {user.fullName}
                </h3>
                <span title="Verified Account">
                  <ShieldCheck className="w-4 h-4 text-emerald-300 fill-emerald-400/20" />
                </span>
              </div>
              <p className="text-xs text-emerald-100/90 font-medium mt-0.5 flex items-center space-x-1">
                <Sprout className="w-3.5 h-3.5 text-emerald-300" />
                <span>{user.role || 'Smart Farmer'}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Profile Info Body */}
        <div className="p-6 space-y-4">
          
          <div className="grid grid-cols-2 gap-3">
            {/* Phone Item */}
            <div className="p-3 bg-[#F4F5EE] border border-[#507D2A]/15 rounded-xl">
              <div className="flex items-center space-x-1.5 text-xs text-[#666666] mb-1">
                <Phone className="w-3.5 h-3.5 text-[#507D2A]" />
                <span className="font-semibold">Registered Phone</span>
              </div>
              <p className="text-sm font-bold text-[#1A1A1A] font-mono">
                +91 {user.phoneNumber.slice(0, 5)} {user.phoneNumber.slice(5)}
              </p>
              <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 mt-1">
                <CheckCircle2 className="w-3 h-3 mr-0.5" /> Verified OTP
              </span>
            </div>

            {/* Age Item */}
            <div className="p-3 bg-[#F4F5EE] border border-[#507D2A]/15 rounded-xl">
              <div className="flex items-center space-x-1.5 text-xs text-[#666666] mb-1">
                <Calendar className="w-3.5 h-3.5 text-[#507D2A]" />
                <span className="font-semibold">Age</span>
              </div>
              <p className="text-sm font-bold text-[#1A1A1A]">
                {user.age} Years
              </p>
              <span className="inline-block text-[10px] text-[#777777] mt-1">
                Active Member
              </span>
            </div>
          </div>

          {/* Farm Status Card */}
          <div className="p-3.5 bg-emerald-50/70 border border-emerald-200/80 rounded-xl space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-900 flex items-center space-x-1">
                <Layers className="w-3.5 h-3.5 text-[#507D2A]" />
                <span>Connected Farm System</span>
              </span>
              <span className="px-2 py-0.5 bg-emerald-200 text-emerald-900 font-bold text-[10px] rounded-full uppercase tracking-wider">
                Live Online
              </span>
            </div>
            <p className="text-xs text-emerald-800 leading-relaxed">
              Your account has full access to precision IoT sensor feeds, real-time AI agronomy recommendations, and irrigation controls.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={closeProfileModal}
              className="flex-1 py-2.5 px-4 bg-[#F4F5EE] hover:bg-[#E8EBDF] border border-[#1A1A1A]/15 rounded-xl text-xs font-bold text-[#1A1A1A] transition-colors"
            >
              Close
            </button>

            <button
              onClick={handleLogout}
              className="flex-1 py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-[#FDFCF7] rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors shadow-xs"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
