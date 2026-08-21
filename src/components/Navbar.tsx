import React, { useState, useEffect, useRef } from 'react';
import { 
  Sprout, 
  Activity, 
  Cpu, 
  Bot, 
  Droplets, 
  Leaf, 
  ShieldAlert, 
  BarChart3, 
  Menu, 
  X, 
  Settings2, 
  Layers, 
  Info, 
  HelpCircle,
  Radio,
  Check,
  Zap,
  Globe,
  User,
  LogOut,
  ChevronDown,
  ShieldCheck
} from 'lucide-react';
import { useLanguage, Language } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isSimulationMode: boolean;
  setIsSimulationMode: (sim: boolean) => void;
  isLiveUpdating: boolean;
  setIsLiveUpdating: (updating: boolean) => void;
  onOpenChatModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isSimulationMode,
  setIsSimulationMode,
  isLiveUpdating,
  setIsLiveUpdating,
  onOpenChatModal,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const { language, setLanguage, trans } = useLanguage();
  const { 
    user, 
    isAuthenticated, 
    openAuthModal, 
    openProfileModal, 
    logout 
  } = useAuth();

  // Close user dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);


  // Grouped Navigation Items with dynamic translation support
  const navCategories = [
    {
      title: trans.navCatCore,
      items: [
        { id: 'dashboard', label: trans.navDashboard, desc: trans.navDashboardDesc, icon: Activity },
        { id: 'chatbot', label: trans.navChatbot, desc: trans.navChatbotDesc, icon: Bot },
        { id: 'crops', label: trans.navCrops, desc: trans.navCropsDesc, icon: Sprout },
        { id: 'irrigation', label: trans.navIrrigation, desc: trans.navIrrigationDesc, icon: Droplets },
        { id: 'disease', label: trans.navDisease, desc: trans.navDiseaseDesc, icon: Leaf },
      ]
    },
    {
      title: trans.navCatAnalytics,
      items: [
        { id: 'analytics', label: trans.navAnalytics, desc: trans.navAnalyticsDesc, icon: BarChart3 },
        { id: 'farms', label: trans.navFarms, desc: trans.navFarmsDesc, icon: Layers },
        { id: 'hardware', label: trans.navHardware, desc: trans.navHardwareDesc, icon: Cpu },
        { id: 'alerts', label: trans.navAlerts, desc: trans.navAlertsDesc, icon: ShieldAlert },
      ]
    },
    {
      title: trans.navCatDocs,
      items: [
        { id: 'about', label: trans.navAbout, desc: trans.navAboutDesc, icon: Info },
        { id: 'community', label: trans.navCommunity, desc: trans.navCommunityDesc, icon: HelpCircle },
      ]
    }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMenuOpen(false);
    if (id === 'chatbot' && onOpenChatModal) {
      onOpenChatModal();
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Close menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-[#FDFCF7]/95 backdrop-blur-md border-b border-[#1A1A1A]/10 text-[#1A1A1A] transition-all shadow-2xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-2">
            
            {/* Brand Logo & Editorial Title */}
            <div 
              onClick={() => handleNavClick('dashboard')} 
              className="flex items-center space-x-2 sm:space-x-3 cursor-pointer group shrink-0"
            >
              <div className="w-10 h-10 rounded-full bg-[#507D2A] flex items-center justify-center text-[#FDFCF7] shadow-sm group-hover:scale-105 transition-transform">
                <Sprout className="w-5 h-5 text-[#FDFCF7]" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-serif italic font-bold text-lg sm:text-xl tracking-tight text-[#507D2A]">
                    {trans.brandTitle}
                  </span>
                  <span className="hidden sm:inline-block px-2 py-0.5 text-[9px] uppercase tracking-[0.2em] font-bold bg-[#F4F5EE] text-[#507D2A] rounded-full border border-[#507D2A]/20">
                    2026
                  </span>
                </div>
                <p className="text-[10px] uppercase tracking-[0.1em] text-[#8AA382] font-semibold hidden md:block line-clamp-1">
                  {trans.brandSubtitle}
                </p>
              </div>
            </div>

            {/* Middle / Right Action Area */}
            <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
              
              {/* 1. VISIBLE LANGUAGE SWITCHER (English, मराठी, हिन्दी) */}
              <div className="flex items-center bg-[#F4F5EE] border border-[#507D2A]/30 rounded-lg p-1 sm:px-2 shadow-2xs">
                <Globe className="w-3.5 h-3.5 text-[#507D2A] mr-1 hidden xs:inline shrink-0" />
                <label htmlFor="language-switcher-select" className="sr-only">
                  {trans.langSelectLabel}
                </label>
                <select
                  id="language-switcher-select"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-transparent text-xs font-bold text-[#1A1A1A] py-1 pr-1 pl-0.5 border-0 focus:ring-0 focus:outline-none cursor-pointer font-sans"
                  title="भाषा निवडा / भाषा चुनें / Select Language"
                >
                  <option value="mr">🇮🇳 मराठी</option>
                  <option value="hi">🇮🇳 हिन्दी</option>
                  <option value="en">🇬🇧 English</option>
                </select>
              </div>

              {/* 2. PROMINENT "AI FARMER ASSISTANT" DIRECT NAVBAR BUTTON */}
              <button
                onClick={() => {
                  if (onOpenChatModal) {
                    onOpenChatModal();
                  } else {
                    handleNavClick('chatbot');
                  }
                }}
                className="flex items-center space-x-1.5 px-3 py-2 bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] text-[11px] font-bold uppercase tracking-wider rounded-lg shadow-sm transition-all animate-pulse hover:animate-none"
                title="AI शेतकरी सहाय्यक"
              >
                <Bot className="w-4 h-4 text-[#8AA382]" />
                <span className="hidden sm:inline">{trans.aiAssistantNav}</span>
                <span className="sm:hidden text-xs">AI</span>
              </button>

              {/* 3. 🔐 AUTHENTICATION BUTTON / USER ACCOUNT MENU */}
              {!isAuthenticated ? (
                <button
                  onClick={() => openAuthModal('signup')}
                  className="flex items-center space-x-1.5 px-3 sm:px-3.5 py-2 bg-[#507D2A] hover:bg-[#1A1A1A] text-[#FDFCF7] text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
                  title="Login or Sign Up with Mobile OTP"
                >
                  <User className="w-3.5 h-3.5 text-emerald-200" />
                  <span className="whitespace-nowrap">Login / Sign Up</span>
                </button>
              ) : (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-1.5 sm:space-x-2 px-2 sm:px-2.5 py-1.5 bg-[#F4F5EE] hover:bg-[#E8EBDF] border border-[#507D2A]/30 rounded-lg text-xs font-bold text-[#1A1A1A] transition-all shadow-2xs"
                    title="Farmer Profile & Account"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#507D2A] text-[#FDFCF7] flex items-center justify-center text-[11px] font-bold shadow-xs">
                      {user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'F'}
                    </div>
                    <div className="hidden sm:block text-left">
                      <span className="block font-serif font-bold text-xs text-[#1A1A1A] max-w-[100px] truncate leading-tight">
                        {user?.fullName?.split(' ')[0] || 'Farmer'}
                      </span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-[#507D2A]" />
                  </button>

                  {/* Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-[#FDFCF7] border border-[#507D2A]/20 rounded-xl shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                      <div className="px-4 py-2 border-b border-[#1A1A1A]/10">
                        <div className="flex items-center space-x-1.5">
                          <p className="text-xs font-bold text-[#1A1A1A] truncate">{user?.fullName}</p>
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        </div>
                        <p className="text-[10px] text-[#666666] font-mono mt-0.5">+91 {user?.phoneNumber}</p>
                        <span className="inline-block text-[9px] font-bold uppercase tracking-wider text-[#507D2A] bg-[#507D2A]/10 px-1.5 py-0.5 rounded-sm mt-1">
                          {user?.role || 'Farmer'}
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          openProfileModal();
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-[#1A1A1A] hover:bg-[#F4F5EE] flex items-center space-x-2 font-medium"
                      >
                        <User className="w-3.5 h-3.5 text-[#507D2A]" />
                        <span>Profile & Farm Details</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          logout();
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center space-x-2 font-medium border-t border-[#1A1A1A]/5"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Realtime Mode Indicator */}
              <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 bg-[#F4F5EE] border border-[#507D2A]/20 rounded-full text-xs">
                <span className="relative flex h-2 w-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isSimulationMode ? 'bg-amber-600' : 'bg-[#8AA382]'} opacity-75`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${isSimulationMode ? 'bg-amber-700' : 'bg-[#507D2A]'}`}></span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#507D2A]">
                  {isSimulationMode ? trans.simMode : trans.liveMode}
                </span>
              </div>

              {/* 3-Line Hamburger Menu Toggle Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? trans.closeMenu : trans.menuNav}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg border text-xs font-bold tracking-wider uppercase transition-all shadow-xs ${
                  isMenuOpen 
                    ? 'bg-[#507D2A] text-[#FDFCF7] border-[#507D2A]' 
                    : 'bg-[#FDFCF7] hover:bg-[#F4F5EE] text-[#1A1A1A] border-[#1A1A1A]/20'
                }`}
              >
                <div className="flex flex-col space-y-1 w-4 justify-center items-center">
                  {isMenuOpen ? (
                    <X className="w-4 h-4 text-[#FDFCF7]" />
                  ) : (
                    <>
                      <span className="w-4 h-[2px] bg-current rounded-full transition-transform"></span>
                      <span className="w-4 h-[2px] bg-current rounded-full transition-transform"></span>
                      <span className="w-4 h-[2px] bg-current rounded-full transition-transform"></span>
                    </>
                  )}
                </div>
                <span className="hidden md:inline text-[11px] font-semibold tracking-widest">
                  {isMenuOpen ? trans.closeMenu : trans.menuNav}
                </span>
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* Full Screen 3-Line Bar Overlay Navigation Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#FDFCF7]/98 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
          
          {/* Menu Drawer Header */}
          <div className="sticky top-0 z-10 bg-[#FDFCF7]/90 backdrop-blur-md border-b border-[#1A1A1A]/10 px-4 sm:px-8 py-4 flex items-center justify-between max-w-7xl w-full mx-auto">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-[#507D2A] flex items-center justify-center text-[#FDFCF7]">
                <Sprout className="w-4 h-4" />
              </div>
              <span className="font-serif italic text-lg font-bold text-[#507D2A]">
                {trans.menuNav}
              </span>
            </div>

            <div className="flex items-center space-x-3">
              {/* Language switcher inside menu too */}
              <div className="flex items-center bg-[#F4F5EE] border border-[#507D2A]/30 rounded-lg px-2 py-1">
                <Globe className="w-3.5 h-3.5 text-[#507D2A] mr-1" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-transparent text-xs font-bold text-[#1A1A1A] border-0 focus:ring-0 focus:outline-none cursor-pointer"
                >
                  <option value="mr">🇮🇳 मराठी</option>
                  <option value="hi">🇮🇳 हिन्दी</option>
                  <option value="en">🇬🇧 English</option>
                </select>
              </div>

              <button
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-2 px-3 py-1.5 bg-[#507D2A] text-[#FDFCF7] hover:bg-[#1A1A1A] rounded-md text-xs font-medium transition-colors"
              >
                <X className="w-4 h-4" />
                <span>{trans.closeMenu}</span>
              </button>
            </div>
          </div>

          {/* Menu Content Grid */}
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 flex-1 flex flex-col justify-between">
            <div>
              {/* Mobile Farmer Account Card */}
              <div className="mb-6 p-4 bg-white border border-[#507D2A]/20 rounded-xl shadow-xs flex items-center justify-between gap-4">
                {!isAuthenticated ? (
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-[#F4F5EE] border border-[#507D2A]/30 flex items-center justify-center text-[#507D2A]">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#1A1A1A]">Farmer Access</h4>
                        <p className="text-[11px] text-[#666666]">Password-free 6-digit OTP authentication</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setIsMenuOpen(false);
                        openAuthModal('signup');
                      }}
                      className="px-4 py-2 bg-[#507D2A] text-[#FDFCF7] rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-[#1A1A1A] transition-colors"
                    >
                      Login / Sign Up
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-[#507D2A] text-[#FDFCF7] flex items-center justify-center font-serif text-sm font-bold shadow-xs">
                        {user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'F'}
                      </div>
                      <div>
                        <div className="flex items-center space-x-1">
                          <h4 className="text-xs font-bold text-[#1A1A1A]">{user?.fullName}</h4>
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        </div>
                        <p className="text-[11px] text-[#666666] font-mono">+91 {user?.phoneNumber} &bull; {user?.age} yrs</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          openProfileModal();
                        }}
                        className="px-3 py-1.5 bg-[#F4F5EE] hover:bg-[#E8EBDF] border border-[#1A1A1A]/10 text-xs font-bold text-[#1A1A1A] rounded-lg transition-colors"
                      >
                        Profile
                      </button>
                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          logout();
                        }}
                        className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg transition-colors"
                        title="Log Out"
                      >
                        <LogOut className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* System Quick Controls Bar inside 3-Line Menu */}
              <div className="mb-8 p-4 bg-[#F4F5EE] border border-[#507D2A]/20 rounded-lg flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <Settings2 className="w-5 h-5 text-[#507D2A]" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#507D2A]">
                      {trans.navCatCore}
                    </h4>
                    <p className="text-[11px] text-[#4A4A4A]">
                      {isSimulationMode ? trans.simNotice : trans.switchToFixed}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Toggle Simulation Mode */}
                  <button
                    onClick={() => setIsSimulationMode(!isSimulationMode)}
                    className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-all border ${
                      isSimulationMode 
                        ? 'bg-amber-100 border-amber-300 text-amber-900' 
                        : 'bg-emerald-100 border-emerald-300 text-emerald-900'
                    }`}
                  >
                    <Radio className="w-3.5 h-3.5" />
                    <span>{isSimulationMode ? trans.simMode : trans.liveMode}</span>
                  </button>

                  {/* Toggle Live Updating */}
                  <button
                    onClick={() => setIsLiveUpdating(!isLiveUpdating)}
                    className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-all border ${
                      isLiveUpdating 
                        ? 'bg-[#507D2A] text-[#FDFCF7] border-[#507D2A]' 
                        : 'bg-white border-[#1A1A1A]/20 text-[#1A1A1A]'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>{isLiveUpdating ? trans.streaming : trans.streamPaused}</span>
                  </button>
                </div>
              </div>

              {/* Categorized Navigation Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {navCategories.map((category, idx) => (
                  <div key={idx} className="space-y-3">
                    <div className="pb-2 border-b border-[#507D2A]/20 flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#507D2A]">
                        {category.title}
                      </h3>
                      <span className="text-[10px] text-[#8AA382] font-mono">0{idx + 1}</span>
                    </div>

                    <div className="space-y-2">
                      {category.items.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => handleNavClick(item.id)}
                            className={`w-full text-left p-3.5 rounded-lg transition-all flex items-start space-x-3 group ${
                              isActive 
                                ? 'bg-[#507D2A] text-[#FDFCF7] shadow-sm' 
                                : 'bg-white hover:bg-[#F4F5EE] border border-[#1A1A1A]/10 text-[#1A1A1A]'
                            }`}
                          >
                            <div className={`p-2 rounded-md transition-colors ${
                              isActive 
                                ? 'bg-[#8AA382]/20 text-[#8AA382]' 
                                : 'bg-[#F4F5EE] text-[#507D2A] group-hover:bg-[#507D2A] group-hover:text-[#FDFCF7]'
                            }`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <span className="font-semibold text-xs tracking-wide">
                                  {item.label}
                                </span>
                                {isActive && (
                                  <Check className="w-3.5 h-3.5 text-[#8AA382]" />
                                )}
                              </div>
                              <p className={`text-[11px] mt-0.5 line-clamp-1 ${
                                isActive ? 'text-[#FDFCF7]/80' : 'text-[#666666]'
                              }`}>
                                {item.desc}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Menu Footer */}
            <div className="pt-8 mt-8 border-t border-[#1A1A1A]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#666666] gap-4">
              <p>
                {trans.footerTagline} &mdash; &copy; {new Date().getFullYear()} {trans.footerRights}
              </p>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => handleNavClick('about')}
                  className="hover:text-[#507D2A] underline underline-offset-4"
                >
                  {trans.navAbout}
                </button>
                <span>&bull;</span>
                <button 
                  onClick={() => handleNavClick('community')}
                  className="hover:text-[#507D2A] underline underline-offset-4"
                >
                  {trans.navCommunity}
                </button>
              </div>
            </div>

          </div>

        </div>
      )}
    </>
  );
};

