import React, { useState } from 'react';
import { Gauge, Play, ShieldAlert, Award, ArrowRight, Volume2, VolumeX, Sparkles, Zap, Flame, CreditCard, Building2, Smartphone, Brain } from 'lucide-react';
import { Language, SiteSettings, ExamCategory } from '../types';

interface HeroSectionProps {
  language: Language;
  isDarkMode?: boolean;
  onStartExam: () => void;
  onExploreParts: () => void;
  onSelectCategory: (cat: ExamCategory) => void;
  onOpenPayment?: () => void;
  siteSettings?: SiteSettings;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  isDarkMode = true,
  onStartExam,
  onExploreParts,
  onSelectCategory,
  onOpenPayment,
  siteSettings
}) => {
  const customHeroTitle = language === 'am' ? siteSettings?.heroTitleAm : siteSettings?.heroTitleEn;
  const customHeroSubtitle = language === 'am' ? siteSettings?.heroSubtitleAm : siteSettings?.heroSubtitleEn;
  return (
    <section className={`relative min-h-[90vh] flex items-center justify-center overflow-hidden py-12 font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-zinc-950 text-white' : 'bg-[#faf6f0] text-[#451a03]'
    }`}>
      
      {/* Background Mood Visual Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=2000"
          alt="Vehicle Simulation"
          className={`w-full h-full object-cover object-center scale-105 filter contrast-125 saturate-150 animate-pulse ${
            isDarkMode ? 'opacity-20' : 'opacity-10'
          }`}
        />
        
        {/* Dynamic Dark / Warm Light Gradient */}
        <div className={`absolute inset-0 ${
          isDarkMode 
            ? 'bg-gradient-to-t from-zinc-950 via-zinc-950/85 to-transparent' 
            : 'bg-gradient-to-t from-[#faf6f0] via-[#faf6f0]/90 to-transparent'
        }`} />
        <div className={`absolute inset-0 ${
          isDarkMode
            ? 'bg-gradient-to-r from-zinc-950 via-emerald-950/30 to-zinc-950/90'
            : 'bg-gradient-to-r from-[#faf6f0] via-lime-900/10 to-[#faf6f0]/90'
        }`} />
        
        {/* Glowing Beams Effect */}
        <div className={`absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none ${
          isDarkMode ? 'bg-emerald-500/15' : 'bg-lime-500/20'
        }`} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Bento Badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-mono font-bold tracking-widest uppercase backdrop-blur-md ${
              isDarkMode
                ? 'bg-slate-900/90 border-slate-700 text-emerald-400'
                : 'bg-white/90 border-[#78350f]/20 text-[#78350f]'
            }`}>
              <span className={`w-2 h-2 rounded-full animate-ping ${isDarkMode ? 'bg-emerald-400' : 'bg-lime-600'}`} />
              <span>
                {language === 'am' 
                  ? '🎉 እንኳን ደህና መጡ! አዲሱን የ2026 የመንጃ ፈቃድ ጥያቄዎች በነጻ ይለማመዱ።' 
                  : '🎉 Welcome! Practice the new 2026 Ethiopian driving license questions for free.'}
              </span>
            </div>

            {/* Title */}
            <h1 className={`text-4xl sm:text-6xl font-black tracking-tight leading-tight ${
              isDarkMode ? 'text-white' : 'text-[#3b1a08]'
            }`}>
              {customHeroTitle ? (
                customHeroTitle
              ) : language === 'am' ? (
                <>
                  የመንጃ ፈቃድ የብቃት <br />
                  <span className={`italic ${isDarkMode ? 'text-emerald-400' : 'text-lime-600'}`}>
                    ፈተናዎን በልበ ሙሉነት
                  </span> ይለፉ!
                </>
              ) : (
                <>
                  Master Your Ethiopian <br />
                  <span className={`italic ${isDarkMode ? 'text-emerald-400' : 'text-lime-600'}`}>
                    Driving License Exam
                  </span>
                </>
              )}
            </h1>

            {/* Description */}
            <p className={`text-base sm:text-lg max-w-2xl leading-relaxed mx-auto lg:mx-0 ${
              isDarkMode ? 'text-slate-300' : 'text-[#5c280b]'
            }`}>
              {customHeroSubtitle ? (
                customHeroSubtitle
              ) : language === 'am' 
                ? 'የኢትዮጵያ መንገድና ትራንስፖርት ባለስልጣን ሕግጋትን፣ የትራፊክ ምልክቶችን እና የተሽከርካሪ መካኒክስን በኦንላይን ይማሩ ይህንን ፈተና በማለፍ ትክክልኛውን ፈተና ማለፍዎን 98% ያረጋግጡ ።'
                : 'Learn Ethiopian Road & Transport Authority regulations, traffic signs, and vehicle mechanics online. Passing this exam guarantees a 98% pass rate on the official licensing test.'}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onStartExam}
                className={`w-full sm:w-auto px-8 py-4 rounded-full font-black text-sm uppercase tracking-wider hover:scale-105 transition-all flex items-center justify-center gap-3 group border ${
                  isDarkMode
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400/50 shadow-xl shadow-emerald-950/80'
                    : 'bg-[#78350f] hover:bg-[#5c280b] text-white border-lime-500/50 shadow-xl shadow-amber-950/20'
                }`}
              >
                <Gauge className={`w-5 h-5 transition-transform group-hover:rotate-12 ${
                  isDarkMode ? 'text-emerald-200' : 'text-lime-400'
                }`} />
                <span>{language === 'am' ? 'የ 50 ጥያቄ የብቃት ፈተና ጀምር' : 'Start 50 Qs Final Exam'}</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>

              {onOpenPayment && (
                <button
                  onClick={onOpenPayment}
                  className={`w-full sm:w-auto px-6 py-4 rounded-full font-bold text-xs uppercase tracking-widest border transition-all flex items-center justify-center gap-2 backdrop-blur-md ${
                    isDarkMode
                      ? 'bg-slate-900/90 hover:bg-slate-800 text-emerald-400 border-emerald-500/40'
                      : 'bg-lime-500/20 hover:bg-lime-500/30 text-[#451a03] border-lime-600/50'
                  }`}
                >
                  <CreditCard className={`w-4 h-4 ${isDarkMode ? 'text-emerald-400' : 'text-[#78350f]'}`} />
                  <span>{language === 'am' ? 'የፈተና ክፍያ መመዝገቢያ (CBE/TeleBirr)' : 'Pay via CBE / TeleBirr'}</span>
                </button>
              )}
            </div>

            {/* Quick Practice Modules Access Grid - All 4 Domains */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-xl mx-auto lg:mx-0">
              <button
                onClick={() => onSelectCategory('mechanics')}
                className={`p-3 rounded-2xl border text-left transition-all group ${
                  isDarkMode
                    ? 'bg-slate-900/90 border-slate-800 hover:border-emerald-500'
                    : 'bg-white border-[#78350f]/20 hover:border-lime-600 shadow-sm'
                }`}
              >
                <p className={`text-[10px] font-mono font-bold uppercase ${
                  isDarkMode ? 'text-emerald-400' : 'text-lime-700'
                }`}>መካኒክስ</p>
                <p className={`text-xs font-bold transition-colors ${
                  isDarkMode ? 'text-white group-hover:text-emerald-400' : 'text-[#451a03] group-hover:text-lime-700'
                }`}>Mechanics</p>
              </button>

              <button
                onClick={() => onSelectCategory('signs')}
                className={`p-3 rounded-2xl border text-left transition-all group ${
                  isDarkMode
                    ? 'bg-slate-900/90 border-slate-800 hover:border-emerald-500'
                    : 'bg-white border-[#78350f]/20 hover:border-lime-600 shadow-sm'
                }`}
              >
                <p className={`text-[10px] font-mono font-bold uppercase ${
                  isDarkMode ? 'text-emerald-400' : 'text-lime-700'
                }`}>ምልክቶች</p>
                <p className={`text-xs font-bold transition-colors ${
                  isDarkMode ? 'text-white group-hover:text-emerald-400' : 'text-[#451a03] group-hover:text-lime-700'
                }`}>Road Signs</p>
              </button>

              <button
                onClick={() => onSelectCategory('safety')}
                className={`p-3 rounded-2xl border text-left transition-all group ${
                  isDarkMode
                    ? 'bg-slate-900/90 border-slate-800 hover:border-emerald-500'
                    : 'bg-white border-[#78350f]/20 hover:border-lime-600 shadow-sm'
                }`}
              >
                <p className={`text-[10px] font-mono font-bold uppercase ${
                  isDarkMode ? 'text-emerald-400' : 'text-lime-700'
                }`}>ደህንነት</p>
                <p className={`text-xs font-bold transition-colors ${
                  isDarkMode ? 'text-white group-hover:text-emerald-400' : 'text-[#451a03] group-hover:text-lime-700'
                }`}>Road Safety</p>
              </button>

              <button
                onClick={() => onSelectCategory('behavior')}
                className={`p-3 rounded-2xl border text-left transition-all group ${
                  isDarkMode
                    ? 'bg-slate-900/90 border-purple-900/60 hover:border-purple-400'
                    : 'bg-white border-purple-300 hover:border-purple-600 shadow-sm'
                }`}
              >
                <p className={`text-[10px] font-mono font-bold uppercase ${
                  isDarkMode ? 'text-purple-400' : 'text-purple-700'
                }`}>ስነ-ባህሪ</p>
                <p className={`text-xs font-bold transition-colors ${
                  isDarkMode ? 'text-white group-hover:text-purple-400' : 'text-[#451a03] group-hover:text-purple-700'
                }`}>Psychology</p>
              </button>
            </div>

          </div>

          {/* Right Card Feature Highlights */}
          <div className="lg:col-span-5 space-y-4">
            <div className={`p-6 rounded-3xl border backdrop-blur-xl shadow-2xl space-y-6 ${
              isDarkMode
                ? 'bg-slate-900/80 border-slate-800 text-white'
                : 'bg-white/95 border-[#78350f]/20 text-[#451a03]'
            }`}>
              
              <div className={`flex items-center justify-between border-b pb-4 ${
                isDarkMode ? 'border-slate-800' : 'border-[#78350f]/15'
              }`}>
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-2xl border ${
                    isDarkMode 
                      ? 'bg-emerald-950/60 text-emerald-400 border-emerald-500/40' 
                      : 'bg-lime-500/20 text-[#78350f] border-lime-500/50'
                  }`}>
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-black text-base ${isDarkMode ? 'text-white' : 'text-[#3b1a08]'}`}>
                      {language === 'am' ? 'የፈተና ደንቦችና መስፈርቶች' : 'Official Exam Standards'}
                    </h3>
                    <p className={`text-[10px] font-mono uppercase tracking-widest ${
                      isDarkMode ? 'text-slate-400' : 'text-[#78350f]/80'
                    }`}>2026 Licensing Rules</p>
                  </div>
                </div>

                <span className={`px-2.5 py-1 text-[10px] font-mono font-bold rounded-full border ${
                  isDarkMode
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-lime-500 text-[#1c2e05] border-lime-600 font-extrabold'
                }`}>
                  75% PASS MARK
                </span>
              </div>

              {/* Requirements Checklist */}
              <div className="space-y-3.5 text-xs">
                <div className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-full text-white flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-mono font-bold ${
                    isDarkMode ? 'bg-emerald-600' : 'bg-[#78350f]'
                  }`}>1</div>
                  <p className={isDarkMode ? 'text-slate-300' : 'text-[#5c280b]'}>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#3b1a08]'}>50 {language === 'am' ? 'የአማርኛ ጥያቄዎች' : 'Questions'}:</strong> {language === 'am' ? 'ቴክኒክ፣ የመንገድ ምልክቶች እና የትራፊክ ደንቦች' : 'Comprehensive mixed pool covering all categories'}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-full text-white flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-mono font-bold ${
                    isDarkMode ? 'bg-emerald-600' : 'bg-[#78350f]'
                  }`}>2</div>
                  <p className={isDarkMode ? 'text-slate-300' : 'text-[#5c280b]'}>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#3b1a08]'}>3 {language === 'am' ? 'ሰዓት (180 ደቂቃ) ሰዓት ቆጣሪ' : 'Hours Timer'}:</strong> {language === 'am' ? 'ሰዓቱ ሲያልቅ ፈተናው በራስ-ሰር ይላካል' : 'Strict timer with live progress bar and auto-submit'}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-full text-white flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-mono font-bold ${
                    isDarkMode ? 'bg-emerald-600' : 'bg-[#78350f]'
                  }`}>3</div>
                  <p className={isDarkMode ? 'text-slate-300' : 'text-[#5c280b]'}>
                    <strong className={isDarkMode ? 'text-white' : 'text-[#3b1a08]'}>CBE & TeleBirr Payment:</strong> {language === 'am' ? 'ለፈተና መዝገብ ክፍያ በ CBE ሞባይል ባንኪንግ ወይም ቴሌብር ይክፈሉ' : 'Easy payment registration via CBE Mobile or TeleBirr'}
                  </p>
                </div>
              </div>

              {/* Supported Payment Providers Badge */}
              <div className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs ${
                isDarkMode 
                  ? 'bg-slate-950 border-slate-800' 
                  : 'bg-[#faf6f0] border-[#78350f]/20'
              }`}>
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-[#3b1a08]'}`}>CBE Mobile</span>
                  <span className={isDarkMode ? 'text-slate-600' : 'text-[#78350f]/40'}>|</span>
                  <Smartphone className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-[#3b1a08]'}`}>TeleBirr</span>
                </div>
                {onOpenPayment && (
                  <button
                    onClick={onOpenPayment}
                    className={`px-2.5 py-1 rounded-full font-mono font-bold text-[10px] uppercase transition-all border ${
                      isDarkMode
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500 hover:text-white'
                        : 'bg-lime-500 text-[#1c2e05] border-lime-600 hover:bg-lime-600 hover:text-white font-extrabold'
                    }`}
                  >
                    Pay Now
                  </button>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

