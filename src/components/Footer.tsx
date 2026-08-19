import React from 'react';
import { Car, Shield, Gauge, BookOpen, UserCheck, Activity, Sparkles } from 'lucide-react';
import { Language, SiteSettings } from '../types';

interface FooterProps {
  language: Language;
  isDarkMode?: boolean;
  onOpenFinalExam: () => void;
  onOpenAdmin: () => void;
  setActiveSection: (section: string) => void;
  serverStatus: boolean;
  siteSettings?: SiteSettings;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  isDarkMode = true,
  onOpenFinalExam,
  onOpenAdmin,
  setActiveSection,
  serverStatus,
  siteSettings
}) => {
  return (
    <footer className={`border-t text-xs py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300 font-sans ${
      isDarkMode 
        ? 'bg-zinc-950 border-slate-800 text-slate-400' 
        : 'bg-[#faf6f0] border-[#78350f]/20 text-[#5c280b]'
    }`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        {/* Brand info */}
        <div className="space-y-3 md:col-span-1">
          <div className="flex items-center gap-2">
            {siteSettings?.logoUrl ? (
              <div className={`w-8 h-8 rounded-lg p-0.5 border flex items-center justify-center overflow-hidden ${
                isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-amber-200'
              }`}>
                <img src={siteSettings.logoUrl} alt="Logo" className="w-full h-full object-contain rounded" />
              </div>
            ) : (
              <div className={`w-8 h-8 rounded-lg p-0.5 border flex items-center justify-center ${
                isDarkMode 
                  ? 'bg-emerald-600 border-emerald-500/40' 
                  : 'bg-lime-500 border-lime-600/40'
              }`}>
                <Car className={`w-4 h-4 ${isDarkMode ? 'text-white' : 'text-[#1c2e05]'}`} />
              </div>
            )}

            <span className={`text-xl font-black tracking-wider uppercase ${
              isDarkMode ? 'text-white' : 'text-[#3b1a08]'
            }`}>
              {siteSettings?.siteName || 'DRIVEETHIO'}
            </span>
          </div>

          <p className={`leading-relaxed text-[11px] ${
            isDarkMode ? 'text-slate-400' : 'text-[#5c280b]'
          }`}>
            {language === 'am'
              ? (siteSettings?.footerTextAm || 'የኢትዮጵያ መንጃ ፈቃድ የብቃት ፈተና ዝግጅት መድረክ። በ 100 ጥያቄዎች እና የ 3 ሰዓት የቀጥታ ሰዓት ቆጣሪ የተቀናጀ።')
              : (siteSettings?.footerTextEn || 'Ethiopian driving license learning and examination platform powered by interactive mechanics, road sign glossaries, and practice engines.')}
          </p>


          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] ${
            isDarkMode 
              ? 'bg-slate-900 border-slate-800 text-slate-300' 
              : 'bg-white border-[#78350f]/20 text-[#78350f]'
          }`}>
            <span className={`w-2 h-2 rounded-full ${serverStatus ? (isDarkMode ? 'bg-emerald-400 animate-pulse' : 'bg-lime-600 animate-pulse') : 'bg-amber-500'}`} />
            <span>{serverStatus ? 'Express Server Connected' : 'Offline Engine Active'}</span>
          </div>
        </div>

        {/* Quick Navigation */}
        <div>
          <h4 className={`font-bold uppercase tracking-wider text-xs mb-3 ${
            isDarkMode ? 'text-white' : 'text-[#3b1a08]'
          }`}>ማውጫ Navigation</h4>
          <ul className="space-y-2">
            <li>
              <button onClick={() => setActiveSection('explorer')} className={`transition-colors ${
                isDarkMode ? 'hover:text-emerald-400' : 'hover:text-lime-700'
              }`}>
                {language === 'am' ? 'የመኪና ክፍሎች ጋለሪ' : 'Visual Parts Glossary'}
              </button>
            </li>
            <li>
              <button onClick={() => setActiveSection('modules')} className={`transition-colors ${
                isDarkMode ? 'hover:text-emerald-400' : 'hover:text-lime-700'
              }`}>
                {language === 'am' ? 'የስልጠና ኮርሶች' : 'Course Modules'}
              </button>
            </li>
            <li>
              <button onClick={() => setActiveSection('contact')} className={`transition-colors ${
                isDarkMode ? 'hover:text-emerald-400' : 'hover:text-lime-700'
              }`}>
                {language === 'am' ? 'ግንኙነትና ድጋፍ' : 'Contact & Support'}
              </button>
            </li>
            <li>
              <button onClick={onOpenFinalExam} className={`font-bold transition-colors ${
                isDarkMode ? 'text-emerald-400 hover:text-emerald-300' : 'text-[#78350f] hover:text-lime-700'
              }`}>
                {language === 'am' ? 'የ 100 ጥያቄ የብቃት ፈተና' : '100 Qs Final Exam'}
              </button>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className={`font-bold uppercase tracking-wider text-xs mb-3 ${
            isDarkMode ? 'text-white' : 'text-[#3b1a08]'
          }`}>የፈተና ዘርፎች Categories</h4>
          <ul className={`space-y-2 ${isDarkMode ? 'text-slate-400' : 'text-[#5c280b]'}`}>
            <li>ቴክኒክና መካኒክስ (Mechanics)</li>
            <li>የመንገድ ምልክቶች (Road Signs)</li>
            <li>የትራፊክ ደህንነት (Road Safety)</li>
            <li>አውቶሞቢል፣ አውቶቡስ፣ ፒክአፕ፣ ከባድ ጭነት</li>
          </ul>
        </div>

        {/* Support Information */}
        <div>
          <h4 className={`font-bold uppercase tracking-wider text-xs mb-3 ${
            isDarkMode ? 'text-white' : 'text-[#3b1a08]'
          }`}>የድጋፍ መረጃ Support & Contact</h4>
          <p className={`mb-3 text-[11px] ${
            isDarkMode ? 'text-slate-400' : 'text-[#5c280b]'
          }`}>
            ስለ ክፍያ እና ፈተና ማንኛውም ጥያቄ ካለዎት በቴሌብር (0967474727) ወይም CBE support ያግኙን።
          </p>
          <div className={`p-3 rounded-xl border text-[11px] font-mono ${
            isDarkMode 
              ? 'bg-slate-900 border-slate-800 text-slate-300' 
              : 'bg-white border-[#78350f]/20 text-[#78350f]'
          }`}>
            <p className="font-bold">Official Hotline: 0967474727</p>
            <p className="text-[10px] opacity-75">TeleBirr / CBE Official Partner</p>
          </div>
        </div>

      </div>

      <div className={`max-w-7xl mx-auto pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] ${
        isDarkMode ? 'border-slate-900 text-slate-500' : 'border-[#78350f]/15 text-[#78350f]/70'
      }`}>
        <p>© 2026 DriveEthio Learning & Exam Portal. All Rights Reserved.</p>
        
        {/* Mystical Portal Trigger (Hidden in plain sight for owner) */}
        <button
          onClick={onOpenAdmin}
          className={`group flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono transition-all duration-300 ${
            isDarkMode
              ? 'text-slate-700 hover:text-emerald-400 hover:bg-emerald-950/40'
              : 'text-amber-900/40 hover:text-[#78350f] hover:bg-amber-100/60'
          }`}
          title="✦"
          aria-label="Mystical portal"
        >
          <Sparkles className="w-3 h-3 transition-transform duration-500 group-hover:rotate-45 group-hover:scale-125" />
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[9px] font-mono tracking-widest uppercase">
            ✦
          </span>
        </button>
      </div>
    </footer>
  );
};
