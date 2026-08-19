import React, { useState } from 'react';
import { Wrench, ShieldAlert, Navigation, Brain, ArrowRight, Play, CheckCircle2, Award, Download, FileText, Printer } from 'lucide-react';
import { Language, ExamCategory } from '../types';
import { CourseSummaryModal } from './CourseSummaryModal';

interface CourseModulesProps {
  language: Language;
  isDarkMode?: boolean;
  onStartCategoryExam: (cat: ExamCategory) => void;
}

export const CourseModules: React.FC<CourseModulesProps> = ({ language, isDarkMode = true, onStartCategoryExam }) => {
  const [showSummaryModal, setShowSummaryModal] = useState(false);

  const modules = [
    {
      id: 'mechanics' as ExamCategory,
      titleAm: 'ቴክኒክና መካኒክስ',
      titleEn: 'Vehicle Mechanics & Technical Prep',
      descriptionAm: 'የሞተር ስርዓት፣ የፍሬንና ፍሪሲዮን ብልሽቶች፣ የዘይትና ውሃ ደረጃ፣ የዲዜል እና ቤንዚን ሞተር ልዩነት እና የቴክኒክ ጥገናዎች።',
      descriptionEn: 'Engine mechanics, braking systems, clutch operation, electrical diagnostics, oil pressure, and roadside maintenance.',
      questionCount: 50,
      icon: Wrench,
      color: 'from-emerald-600 to-emerald-900',
      badge: 'Technical Mechanics'
    },
    {
      id: 'signs' as ExamCategory,
      titleAm: 'የመንገድ ምልክቶችና ሕጎች',
      titleEn: 'Road Signs, Signals & Markings',
      descriptionAm: 'የሚከለክሉና የሚያዙ ምልክቶች፣ የማስጠንቀቂያ ምልክቶች፣ የትራፊክ መብራቶች እና የመንገድ ላይ ቀለም ምልክቶች (Solid & Dashed Lines)።',
      descriptionEn: 'Regulatory prohibition signs, triangular warning signs, traffic light signals, police officer hand commands, and lane markings.',
      questionCount: 50,
      icon: Navigation,
      color: 'from-amber-600 to-emerald-800',
      badge: 'Road Signs & Markings'
    },
    {
      id: 'safety' as ExamCategory,
      titleAm: 'የትራፊክ ደህንነትና ደንቦች',
      titleEn: 'Traffic Safety & Rules of the Road',
      descriptionAm: 'በአደባባይ ቅድሚያ መስጠት፣ የመቅደም (Overtaking) ሕጎች፣ በዝናብና በምሽት መንዳት፣ የፍጥነት ወሰን እና የደህንነት መቀነት።',
      descriptionEn: 'Roundabout right-of-way, mountain passing, urban speed limits, wet road hydroplaning control, seatbelt laws, and alcohol limits.',
      questionCount: 50,
      icon: ShieldAlert,
      color: 'from-emerald-700 to-slate-950',
      badge: 'Traffic Rules & Safety'
    },
    {
      id: 'behavior' as ExamCategory,
      titleAm: 'የአሽከርካሪ ስነ-ባህሪ እና ስነ-ልቦና',
      titleEn: 'Driver Psychology & Behavioral Science',
      descriptionAm: 'የቁጣና ስሜት አያያዝ (Road Rage)፣ አደጋን አስቀድሞ መገመት፣ የድካም እና እንቅልፍ ምልክቶች፣ የሞባይል መዘናጋት እና የእግረኞች ስነ-ልቦና።',
      descriptionEn: 'Emotional self-regulation, road rage de-escalation, fatigue & micro-sleep prevention, cognitive distraction, and hazard anticipation.',
      questionCount: 50,
      icon: Brain,
      color: 'from-purple-600 to-indigo-950',
      badge: 'Behavioral Science'
    }
  ];

  return (
    <section id="modules" className={`py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t font-sans transition-colors duration-300 ${
      isDarkMode ? 'border-slate-800' : 'border-[#78350f]/15'
    }`}>
      
      {/* Section Title */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider ${
          isDarkMode
            ? 'bg-slate-900 border-emerald-500/40 text-emerald-400'
            : 'bg-lime-500/20 border-lime-600/40 text-[#78350f]'
        }`}>
          <Award className={`w-4 h-4 ${isDarkMode ? 'text-emerald-400' : 'text-lime-600'}`} />
          <span>{language === 'am' ? 'የስልጠና እና የተለማመጃ ክፍሎች (4 ኮርሶች)' : 'Interactive Course Modules (4 Domains)'}</span>
        </div>

        <h2 className={`text-3xl sm:text-5xl font-black tracking-tight ${
          isDarkMode ? 'text-white' : 'text-[#3b1a08]'
        }`}>
          {language === 'am' ? 'የመማሪያ እና የልምምድ ክፍለ-ጊዜዎች' : 'Targeted Practice Categories'}
        </h2>

        <p className={`text-base ${isDarkMode ? 'text-slate-300' : 'text-[#5c280b]'}`}>
          {language === 'am'
            ? 'በዋናው ፈተና የሚመጡትን 4 ዋና ዋና የትምህርት ዘርፎች (መካኒክስ፣ የመንገድ ምልክቶች፣ የትራፊክ ደህንነት እና የአሽከርካሪ ስነ-ባህሪ) በተለየ መልኩ በመለማመድ እውቀትዎን ያዳብሩ።'
            : 'Master all 4 core licensing domains individually with 50 dedicated practice questions and instant feedback.'}
        </p>

        {/* Download Consolidated Summary PDF Button */}
        <div className="pt-2">
          <button
            onClick={() => setShowSummaryModal(true)}
            className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm border shadow-lg transition-all group ${
              isDarkMode
                ? 'bg-slate-900 hover:bg-slate-800 border-emerald-500/50 text-emerald-400 hover:text-emerald-300 shadow-emerald-950/40'
                : 'bg-white hover:bg-amber-50 border-[#78350f]/30 text-[#78350f] shadow-amber-950/10'
            }`}
          >
            <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            <span>
              {language === 'am'
                ? 'የ 4ቱ ኮርሶች ማጠቃለያ አውርድ (Download Summary PDF)'
                : 'Download All 4 Modules Summary (PDF Export)'}
            </span>
          </button>
        </div>
      </div>

      {/* Module Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.id}
              className={`rounded-2xl border p-6 flex flex-col justify-between shadow-xl transition-all group relative overflow-hidden ${
                isDarkMode
                  ? 'bg-slate-900/90 border-slate-800 hover:border-emerald-500/60 hover:shadow-emerald-950/40'
                  : 'bg-white border-[#78350f]/20 hover:border-lime-600 hover:shadow-amber-950/10'
              }`}
            >
              {/* Top Accent Gradient Bar */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 ${
                isDarkMode ? 'bg-gradient-to-r from-emerald-500 to-emerald-700' : 'bg-gradient-to-r from-lime-500 to-[#78350f]'
              }`} />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl border group-hover:scale-110 transition-transform ${
                    isDarkMode
                      ? 'bg-slate-950 text-emerald-400 border-emerald-500/40'
                      : 'bg-lime-500/20 text-[#78350f] border-lime-500/50'
                  }`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className={`px-3 py-1 rounded-full border text-xs font-bold ${
                    isDarkMode
                      ? 'bg-slate-950 border-slate-800 text-emerald-300'
                      : 'bg-[#faf6f0] border-[#78350f]/20 text-[#78350f]'
                  }`}>
                    {mod.questionCount} {language === 'am' ? 'ጥያቄዎች' : 'Questions'}
                  </span>
                </div>

                <div>
                  <span className={`text-[11px] font-bold uppercase tracking-widest ${
                    isDarkMode ? 'text-emerald-400' : 'text-lime-700'
                  }`}>{mod.badge}</span>
                  <h3 className={`text-2xl font-black transition-colors mt-1 ${
                    isDarkMode ? 'text-white group-hover:text-emerald-400' : 'text-[#3b1a08] group-hover:text-lime-700'
                  }`}>
                    {language === 'am' ? mod.titleAm : mod.titleEn}
                  </h3>
                </div>

                <p className={`text-xs leading-relaxed ${
                  isDarkMode ? 'text-slate-300' : 'text-[#5c280b]'
                }`}>
                  {language === 'am' ? mod.descriptionAm : mod.descriptionEn}
                </p>
              </div>

              {/* Action Button */}
              <div className={`pt-6 border-t mt-6 ${isDarkMode ? 'border-slate-800' : 'border-[#78350f]/15'}`}>
                <button
                  onClick={() => onStartCategoryExam(mod.id)}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 group/btn ${
                    isDarkMode
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/60'
                      : 'bg-[#78350f] hover:bg-[#5c280b] text-white shadow-amber-950/10'
                  }`}
                >
                  <Play className={`w-4 h-4 group-hover/btn:scale-125 transition-transform ${
                    isDarkMode ? 'text-emerald-200' : 'text-lime-400'
                  }`} />
                  <span>{language === 'am' ? 'የልምምድ ፈተና ጀምር' : 'Start Practice Test'}</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Course Summary PDF Export Modal */}
      {showSummaryModal && (
        <CourseSummaryModal
          language={language}
          onClose={() => setShowSummaryModal(false)}
        />
      )}

    </section>
  );
};
