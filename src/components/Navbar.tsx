import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, Moon, Sun, Globe, Gauge, BookOpen, Car, UserCheck, Activity, CreditCard, Bell, AlertTriangle, Sparkles, Check, CheckCheck, ChevronRight, X, PhoneCall, Menu } from 'lucide-react';
import { Language, SiteSettings } from '../types';

interface NotificationItem {
  id: string;
  type: 'exam_limit' | 'new_module' | 'study_tip' | 'payment';
  titleAm: string;
  titleEn: string;
  descAm: string;
  descEn: string;
  time: string;
  unread: boolean;
  actionSection?: string;
  actionModal?: 'exam' | 'payment';
}

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenFinalExam: () => void;
  onOpenAdmin: () => void;
  onOpenPayment: () => void;
  serverStatus: boolean;
  siteSettings?: SiteSettings;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  setLanguage,
  isDarkMode,
  setIsDarkMode,
  activeSection,
  setActiveSection,
  onOpenFinalExam,
  onOpenAdmin,
  onOpenPayment,
  serverStatus,
  siteSettings
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Read current exam attempt count from localStorage or default
  const attemptsCount = (() => {
    const saved = localStorage.getItem('driveethio_attempts_count');
    return saved ? parseInt(saved, 10) : 1;
  })();
  const attemptsRemaining = Math.max(0, 3 - attemptsCount);

  // Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-exam-limit',
      type: 'exam_limit',
      titleAm: attemptsRemaining <= 1 ? '🚨 የፈተና ሙከራ ገደብ አፋፍ ላይ ነው!' : '⚠️ የፈተና ሙከራዎች ማሳሰቢያ',
      titleEn: attemptsRemaining <= 1 ? '🚨 Exam Attempt Limit Nearing!' : '⚠️ Exam Attempt Status Alert',
      descAm: attemptsRemaining <= 1
        ? `ለእርሶ የተፈቀደው 3 ሙከራዎች ውስጥ ${attemptsRemaining} ሙከራ ብቻ ቀርቦዎታል። ከመጨረሻ ፈተናዎ በፊት ይዘጋጁ።`
        : `ከ3 የተፈቀዱ የፈተና ሙከራዎች ውስጥ ${attemptsRemaining} ሙከራዎች ቀርቦዎታል (የተወሰዱ: ${attemptsCount})።`,
      descEn: attemptsRemaining <= 1
        ? `Warning: Only ${attemptsRemaining} attempt remaining out of 3 allowed. Review modules before starting!`
        : `You have ${attemptsRemaining} remaining exam attempts available out of 3 allowed.`,
      time: 'አሁን (Just now)',
      unread: true,
      actionModal: 'exam'
    },
    {
      id: 'notif-new-module',
      type: 'new_module',
      titleAm: '📚 አዲስ የመማሪያ ኮርስ ተከፍቷል',
      titleEn: '📚 New Study Module Available',
      descAm: 'የመኪና መካኒክስና የውስጥ አካላት (Vehicle Mechanics & Safety) ሞጁል አሁን ለጥናት ዝግጁ ሆኗል።',
      descEn: 'Module "Vehicle Mechanics & Safety" is now unlocked for practice and self-assessment.',
      time: 'ዛሬ (Today)',
      unread: true,
      actionSection: 'modules'
    },
    {
      id: 'notif-study-tip',
      type: 'study_tip',
      titleAm: '✨ የዕለቱ ትምህርታዊ ምክር ተዘምኗል',
      titleEn: '✨ Gemini AI Daily Tip Updated',
      descAm: 'በGemini AI የቀረበው የዕለቱ የመንገድ ቅድሚያና የማለፍ ሕግ ምክር አሁን ይገኛል።',
      descEn: 'Fresh Ethiopian driving code study tip generated via Gemini AI. Check it out now!',
      time: 'ዛሬ (Today)',
      unread: false,
      actionSection: 'studytip'
    }
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const handleNotificationClick = (item: NotificationItem) => {
    // Mark as read
    setNotifications(prev => prev.map(n => n.id === item.id ? { ...n, unread: false } : n));
    setShowNotifications(false);

    if (item.actionModal === 'exam') {
      onOpenFinalExam();
    } else if (item.actionModal === 'payment') {
      onOpenPayment();
    } else if (item.actionSection) {
      setActiveSection(item.actionSection);
      const el = document.getElementById(item.actionSection);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Close popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotifications]);
  const currentAnnouncement = language === 'am' ? siteSettings?.announcementAm : siteSettings?.announcementEn;

  return (
    <header className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors duration-300 font-sans ${
      isDarkMode
        ? 'bg-zinc-950/90 border-slate-800/80 text-gray-100'
        : 'bg-[#faf6f0]/95 border-[#78350f]/20 text-[#451a03] shadow-sm'
    }`}>
      {/* Top Banner Announcement if set */}
      {currentAnnouncement && (
        <div className={`py-1.5 px-4 text-center text-xs font-bold transition-colors border-b flex items-center justify-center gap-2 ${
          isDarkMode ? 'bg-emerald-950/80 border-emerald-800/60 text-emerald-300' : 'bg-lime-500/20 border-lime-600/30 text-[#3b1a08]'
        }`}>
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>{currentAnnouncement}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setActiveSection('hero')}
        >
          {siteSettings?.logoUrl ? (
            <div className={`relative w-11 h-11 rounded-2xl p-1 shadow-lg group-hover:scale-105 transition-transform flex items-center justify-center overflow-hidden ${
              isDarkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-amber-200'
            }`}>
              <img src={siteSettings.logoUrl} alt={siteSettings.siteName || 'Logo'} className="w-full h-full object-contain rounded-xl" />
            </div>
          ) : (
            <div className={`relative w-11 h-11 rounded-2xl p-0.5 shadow-lg group-hover:scale-105 transition-transform flex items-center justify-center ${
              isDarkMode 
                ? 'bg-emerald-600 shadow-emerald-950/60' 
                : 'bg-lime-500 shadow-lime-900/30'
            }`}>
              <Car className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-[#1c2e05]'}`} />
              <div className={`absolute top-1 right-1 w-2 h-2 rounded-full ${
                isDarkMode ? 'bg-emerald-300 shadow-[0_0_8px_#6ee7b7]' : 'bg-[#78350f] shadow-[0_0_8px_#78350f]'
              }`} />
            </div>
          )}

          <div>
            <div className="flex items-center gap-2">
              <span className={`text-xl font-black tracking-tight uppercase italic ${
                isDarkMode ? 'text-white' : 'text-[#451a03]'
              }`}>
                {siteSettings?.siteName || 'DriveEthio'}
              </span>
              {(siteSettings?.siteNameHighlight || '2026') && (
                <span className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded-full uppercase tracking-wider ${
                  isDarkMode 
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' 
                    : 'bg-lime-500/20 text-lime-800 border border-lime-600/40'
                }`}>
                  {siteSettings?.siteNameHighlight || '2026'}
                </span>
              )}
            </div>
            <p className={`text-[10px] font-mono uppercase tracking-widest ${
              isDarkMode ? 'text-slate-400' : 'text-[#78350f]/80'
            }`}>
              {language === 'am' 
                ? (siteSettings?.taglineAm || 'የመንጃ ፈቃድ መማሪያና መፈተኛ') 
                : (siteSettings?.taglineEn || 'Driving Licensing Portal')}
            </p>
          </div>
        </div>


        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 font-mono text-xs uppercase tracking-wider font-bold">
          <button
            onClick={() => setActiveSection('studytip')}
            className={`px-3 py-2 rounded-full transition-all flex items-center gap-1.5 ${
              activeSection === 'studytip' 
                ? isDarkMode 
                  ? 'bg-emerald-600 text-white shadow-lg' 
                  : 'bg-lime-500 text-[#1c2e05]'
                : isDarkMode
                  ? 'hover:bg-slate-800 text-slate-300'
                  : 'hover:bg-[#78350f]/10 text-[#78350f]'
            }`}
          >
            <span>{language === 'am' ? 'ትምህርታዊ ምክር' : 'Study Tip'}</span>
          </button>

          <button
            onClick={() => setActiveSection('progress')}
            className={`px-3 py-2 rounded-full transition-all flex items-center gap-1.5 ${
              activeSection === 'progress' 
                ? isDarkMode 
                  ? 'bg-emerald-600 text-white shadow-lg' 
                  : 'bg-lime-500 text-[#1c2e05]'
                : isDarkMode
                  ? 'hover:bg-slate-800 text-slate-300'
                  : 'hover:bg-[#78350f]/10 text-[#78350f]'
            }`}
          >
            <span>{language === 'am' ? 'እድገት' : 'Progress'}</span>
          </button>

          <button
            onClick={() => setActiveSection('performance')}
            className={`px-3 py-2 rounded-full transition-all flex items-center gap-1.5 ${
              activeSection === 'performance' 
                ? isDarkMode 
                  ? 'bg-emerald-600 text-white shadow-lg' 
                  : 'bg-lime-500 text-[#1c2e05]'
                : isDarkMode
                  ? 'hover:bg-slate-800 text-slate-300'
                  : 'hover:bg-[#78350f]/10 text-[#78350f]'
            }`}
          >
            <span>{language === 'am' ? 'የፈተና ታሪክ' : 'Performance'}</span>
          </button>

          <button
            onClick={() => setActiveSection('explorer')}
            className={`px-3 py-2 rounded-full transition-all flex items-center gap-1.5 ${
              activeSection === 'explorer' 
                ? isDarkMode 
                  ? 'bg-emerald-600 text-white shadow-lg' 
                  : 'bg-lime-500 text-[#1c2e05]'
                : isDarkMode
                  ? 'hover:bg-slate-800 text-slate-300'
                  : 'hover:bg-[#78350f]/10 text-[#78350f]'
            }`}
          >
            <Car className="w-3.5 h-3.5" />
            {language === 'am' ? 'የመኪና ክፍሎች' : 'Glossary'}
          </button>

          <button
            onClick={() => setActiveSection('modules')}
            className={`px-3 py-2 rounded-full transition-all flex items-center gap-1.5 ${
              activeSection === 'modules' 
                ? isDarkMode 
                  ? 'bg-emerald-600 text-white shadow-lg' 
                  : 'bg-lime-500 text-[#1c2e05]'
                : isDarkMode
                  ? 'hover:bg-slate-800 text-slate-300'
                  : 'hover:bg-[#78350f]/10 text-[#78350f]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            {language === 'am' ? 'ኮርሶች' : 'Courses'}
          </button>

          <button
            onClick={() => setActiveSection('contact')}
            className={`px-3 py-2 rounded-full transition-all flex items-center gap-1.5 ${
              activeSection === 'contact' 
                ? isDarkMode 
                  ? 'bg-emerald-600 text-white shadow-lg' 
                  : 'bg-lime-500 text-[#1c2e05]'
                : isDarkMode
                  ? 'hover:bg-slate-800 text-slate-300'
                  : 'hover:bg-[#78350f]/10 text-[#78350f]'
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5" />
            {language === 'am' ? 'ግንኙነት' : 'Contact'}
          </button>

          <button
            onClick={onOpenFinalExam}
            className={`px-3.5 py-2 rounded-full font-black transition-all flex items-center gap-1.5 border ${
              isDarkMode
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400/40 shadow-lg'
                : 'bg-[#78350f] hover:bg-[#5c280b] text-white border-lime-500/50 shadow-md'
            }`}
          >
            <Gauge className={`w-3.5 h-3.5 ${isDarkMode ? 'text-emerald-200' : 'text-lime-400'}`} />
            {language === 'am' ? 'ፈተና (50 Qs)' : 'Exam (50 Qs)'}
          </button>

          {/* Payment Portal Button */}
          <button
            onClick={onOpenPayment}
            className={`px-3.5 py-2 rounded-full border font-bold transition-all flex items-center gap-1.5 ${
              isDarkMode
                ? 'bg-slate-900 hover:bg-slate-800 text-emerald-400 border-emerald-500/40'
                : 'bg-lime-500/20 hover:bg-lime-500/30 text-[#451a03] border-lime-600/50'
            }`}
          >
            <CreditCard className={`w-3.5 h-3.5 ${isDarkMode ? 'text-emerald-400' : 'text-[#78350f]'}`} />
            <span>{language === 'am' ? 'ክፍያ' : 'Pay'}</span>
          </button>
        </nav>

        {/* System Controls & Admin Portal */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Notification Bell Dropdown */}
          <div className="relative" ref={popoverRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className={`p-2 rounded-full border transition-all relative ${
                isDarkMode 
                  ? 'border-slate-800 bg-slate-900 text-amber-400 hover:text-white hover:border-amber-500/50' 
                  : 'border-[#78350f]/20 bg-white text-[#78350f] hover:text-[#451a03] hover:border-lime-600'
              }`}
              title={language === 'am' ? 'ማሳወቂያዎች' : 'Notifications'}
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <>
                  <span className="absolute -top-1 -right-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-red-600 text-[9px] font-mono font-bold text-white items-center justify-center">
                      {unreadCount}
                    </span>
                  </span>
                </>
              )}
            </button>

            {/* Notification Popover Dropdown */}
            {showNotifications && (
              <div className={`absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl border shadow-2xl overflow-hidden z-50 transition-all duration-200 animate-in fade-in slide-in-from-top-2 ${
                isDarkMode
                  ? 'bg-zinc-950 border-stone-800 text-white shadow-black'
                  : 'bg-white border-amber-200 text-stone-900 shadow-amber-900/15'
              }`}>
                {/* Popover Header */}
                <div className={`p-4 border-b flex items-center justify-between ${
                  isDarkMode ? 'bg-stone-900/80 border-stone-800' : 'bg-amber-50/80 border-amber-100'
                }`}>
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-amber-500" />
                    <h3 className="font-extrabold text-sm">
                      {language === 'am' ? 'ማሳወቂያዎች (Notifications)' : 'Notifications'}
                    </h3>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-red-600 text-white">
                        {unreadCount} NEW
                      </span>
                    )}
                  </div>

                  {unreadCount > 0 && (
                    <button
                      onClick={markAllAsRead}
                      className="text-[11px] font-mono text-amber-500 hover:text-amber-400 font-bold flex items-center gap-1"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      <span>{language === 'am' ? 'ሁሉንም አንብብ' : 'Mark all read'}</span>
                    </button>
                  )}
                </div>

                {/* Notifications List */}
                <div className="max-h-80 overflow-y-auto divide-y divide-stone-800/40">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-xs text-gray-400">
                      {language === 'am' ? 'ምንም አይነት አዲስ ማሳወቂያ የለም።' : 'No notifications available.'}
                    </div>
                  ) : (
                    notifications.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleNotificationClick(item)}
                        className={`p-4 cursor-pointer transition-colors flex items-start gap-3 hover:opacity-90 ${
                          item.unread
                            ? (isDarkMode ? 'bg-amber-950/20' : 'bg-amber-50/50')
                            : (isDarkMode ? 'bg-transparent' : 'bg-white')
                        }`}
                      >
                        {/* Type Icon */}
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                          item.type === 'exam_limit'
                            ? (attemptsRemaining <= 1 ? 'bg-red-500/20 text-red-500 border border-red-500/40' : 'bg-amber-500/20 text-amber-400 border border-amber-500/40')
                            : item.type === 'new_module'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                              : 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/40'
                        }`}>
                          {item.type === 'exam_limit' && <AlertTriangle className="w-4 h-4" />}
                          {item.type === 'new_module' && <BookOpen className="w-4 h-4" />}
                          {item.type === 'study_tip' && <Sparkles className="w-4 h-4" />}
                        </div>

                        {/* Content */}
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <h4 className={`text-xs font-bold leading-tight ${
                              item.unread 
                                ? (isDarkMode ? 'text-amber-300 font-black' : 'text-stone-900 font-black') 
                                : (isDarkMode ? 'text-gray-300' : 'text-stone-700')
                            }`}>
                              {language === 'am' ? item.titleAm : item.titleEn}
                            </h4>
                            <span className="text-[9px] font-mono text-gray-500 shrink-0 ml-2">{item.time}</span>
                          </div>
                          <p className={`text-[11px] leading-relaxed ${
                            isDarkMode ? 'text-gray-400' : 'text-stone-600'
                          }`}>
                            {language === 'am' ? item.descAm : item.descEn}
                          </p>
                          <div className="pt-1 flex items-center gap-1 text-[10px] font-mono font-bold text-amber-500">
                            <span>{language === 'am' ? 'እዚህ ይጫኑ' : 'Click to inspect'}</span>
                            <ChevronRight className="w-3 h-3" />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer */}
                <div className={`p-2.5 border-t text-center text-[10px] font-mono ${
                  isDarkMode ? 'bg-stone-900/60 border-stone-800 text-gray-400' : 'bg-stone-50 border-stone-200 text-stone-600'
                }`}>
                  DriveEthio 2026 Notification Hub
                </div>
              </div>
            )}
          </div>

          {/* Server Ping Badge & Secret Admin Trigger */}
          <div 
            onClick={onOpenAdmin}
            className={`cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] font-mono font-bold uppercase tracking-widest transition-all hover:opacity-80 ${
              isDarkMode 
                ? 'bg-slate-900 border-slate-800 text-slate-400' 
                : 'bg-[#f5eeeb] border-[#78350f]/20 text-[#78350f]'
            }`}
            title="System Status"
          >
            <span className={`w-2 h-2 rounded-full ${serverStatus ? (isDarkMode ? 'bg-emerald-400 animate-pulse' : 'bg-lime-600 animate-pulse') : 'bg-amber-500'}`} />
            <span>{serverStatus ? 'SERVER: ONLINE' : 'SERVER: LOCAL'}</span>
          </div>

          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === 'am' ? 'en' : 'am')}
            className={`px-3 py-1.5 rounded-full border text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
              isDarkMode 
                ? 'border-slate-800 hover:border-emerald-500 bg-slate-900 text-slate-200' 
                : 'border-[#78350f]/20 hover:border-lime-600 bg-white text-[#451a03]'
            }`}
            title="Switch Language"
          >
            <Globe className={`w-3.5 h-3.5 ${isDarkMode ? 'text-emerald-400' : 'text-lime-600'}`} />
            <span>{language === 'am' ? 'አማርኛ' : 'EN'}</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 rounded-full border transition-all ${
              isDarkMode 
                ? 'border-slate-800 bg-slate-900 text-emerald-400 hover:text-white' 
                : 'border-[#78350f]/20 bg-white text-[#78350f] hover:text-[#451a03]'
            }`}
            title="Toggle Theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-emerald-400" /> : <Moon className="w-4 h-4 text-[#78350f]" />}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-full border transition-all ${
              isDarkMode
                ? 'border-slate-800 bg-slate-900 text-emerald-400 hover:text-white'
                : 'border-[#78350f]/20 bg-white text-[#78350f] hover:text-[#451a03]'
            }`}
            title="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className={`md:hidden border-t px-4 py-4 space-y-2 font-mono text-xs font-bold uppercase tracking-wider animate-in fade-in slide-in-from-top-2 ${
          isDarkMode ? 'bg-zinc-950 border-slate-800 text-white' : 'bg-[#faf6f0] border-[#78350f]/20 text-[#451a03]'
        }`}>
          <button
            onClick={() => { setActiveSection('studytip'); setIsMobileMenuOpen(false); }}
            className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-emerald-600/20 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{language === 'am' ? 'ትምህርታዊ ምክር (Study Tip)' : 'Study Tip'}</span>
          </button>

          <button
            onClick={() => { setActiveSection('progress'); setIsMobileMenuOpen(false); }}
            className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-emerald-600/20 flex items-center gap-2"
          >
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>{language === 'am' ? 'የእድገት ደረጃ (Progress)' : 'Progress'}</span>
          </button>

          <button
            onClick={() => { setActiveSection('performance'); setIsMobileMenuOpen(false); }}
            className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-emerald-600/20 flex items-center gap-2"
          >
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>{language === 'am' ? 'የፈተና ታሪክ (Performance)' : 'Performance'}</span>
          </button>

          <button
            onClick={() => { setActiveSection('explorer'); setIsMobileMenuOpen(false); }}
            className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-emerald-600/20 flex items-center gap-2"
          >
            <Car className="w-4 h-4 text-emerald-400" />
            <span>{language === 'am' ? 'የመኪና ክፍሎች (Glossary)' : 'Glossary'}</span>
          </button>

          <button
            onClick={() => { setActiveSection('modules'); setIsMobileMenuOpen(false); }}
            className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-emerald-600/20 flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>{language === 'am' ? 'ኮርሶች (Courses)' : 'Courses'}</span>
          </button>

          <button
            onClick={() => { setActiveSection('contact'); setIsMobileMenuOpen(false); }}
            className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-emerald-600/20 flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4 text-emerald-400" />
            <span>{language === 'am' ? 'ግንኙነት (Contact)' : 'Contact'}</span>
          </button>

          <div className="pt-2 flex items-center gap-2">
            <button
              onClick={() => { onOpenFinalExam(); setIsMobileMenuOpen(false); }}
              className={`flex-1 py-3 px-4 rounded-xl font-black text-center flex items-center justify-center gap-2 border ${
                isDarkMode
                  ? 'bg-emerald-600 text-white border-emerald-400/40'
                  : 'bg-[#78350f] text-white border-lime-500/50'
              }`}
            >
              <Gauge className="w-4 h-4" />
              <span>{language === 'am' ? 'ፈተና (50 Qs)' : 'Exam (50 Qs)'}</span>
            </button>

            <button
              onClick={() => { onOpenPayment(); setIsMobileMenuOpen(false); }}
              className={`flex-1 py-3 px-4 rounded-xl font-bold text-center flex items-center justify-center gap-2 border ${
                isDarkMode
                  ? 'bg-slate-900 text-emerald-400 border-emerald-500/40'
                  : 'bg-lime-500/20 text-[#451a03] border-lime-600/50'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>{language === 'am' ? 'ክፍያ' : 'Pay'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

