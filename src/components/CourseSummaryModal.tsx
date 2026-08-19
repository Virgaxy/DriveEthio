import React, { useState } from 'react';
import { Download, Printer, X, BookOpen, ShieldCheck, Wrench, Navigation, ShieldAlert, Brain, Award, FileText, CheckCircle2, Globe } from 'lucide-react';
import { Language } from '../types';

interface CourseSummaryModalProps {
  language: Language;
  onClose: () => void;
}

export const CourseSummaryModal: React.FC<CourseSummaryModalProps> = ({ language: initialLang, onClose }) => {
  const [lang, setLang] = useState<Language>(initialLang);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:p-0 print:bg-white print:fixed print:inset-0">
      
      {/* CSS Print Rules */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-summary, #printable-summary * {
            visibility: visible;
          }
          #printable-summary {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            color: black !important;
            padding: 20px !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="bg-stone-900 border border-emerald-600/60 rounded-3xl w-full max-w-4xl text-white shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col print:border-none print:shadow-none print:max-h-none print:bg-white relative">
        
        {/* Top Header Bar (No Print) */}
        <div className="p-4 bg-black border-b border-gray-800 flex items-center justify-between no-print">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">
                {lang === 'am' ? 'የ 4ቱ ኮርሶች ማጠቃለያ (Summary PDF Export)' : '4 Course Modules Summary (PDF Export)'}
              </h3>
              <p className="text-[10px] text-gray-400 font-mono">DriveEthio 2026 Consolidated Review Guide</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'am' ? 'en' : 'am')}
              className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-gray-700 text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5 transition-all"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'am' ? 'English' : 'አማርኛ'}</span>
            </button>

            {/* Print / Save as PDF Button */}
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'am' ? 'ለህትመት / PDF አውርድ' : 'Print / Download PDF'}</span>
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 flex items-center justify-center text-gray-400 hover:text-white transition-all ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Content Body */}
        <div id="printable-summary" className="p-6 sm:p-10 overflow-y-auto space-y-8 flex-1 print:p-0 print:text-black">
          
          {/* Document Title Header */}
          <div className="border-b-2 border-emerald-600/80 pb-6 text-center space-y-2 print:border-black">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 font-mono text-[10px] uppercase font-bold print:bg-gray-100 print:text-black print:border-gray-300">
              <Award className="w-3.5 h-3.5" />
              <span>DriveEthio 2026 Official Study Summary</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight print:text-black">
              {lang === 'am'
                ? 'የኢትዮጵያ መንጃ ፈቃድ የ 4ቱ የትምህርት ኮርሶች ማጠቃለያ'
                : 'Ethiopian Driving Licensing Exam - 4 Module Highlights Summary'}
            </h1>

            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl mx-auto print:text-gray-700">
              {lang === 'am'
                ? 'በፈተናው ላይ የሚመጡትን 4 ዋና ዋና የትምህርት ክፍሎች (ተሽከርካሪ መካኒክስ፣ የመንገድ ምልክቶች፣ የትራፊክ ደህንነት እና የአሽከርካሪ ስነ-ባህሪ) ማጠቃለያ ነጥቦች።'
                : 'Consolidated highlight notes across all 4 official driving theory domains (Mechanics, Signs, Safety, and Driver Psychology) for offline review and quick preparation.'}
            </p>
          </div>

          {/* MODULE 1 SUMMARY */}
          <div className="p-6 rounded-2xl bg-black/60 border border-emerald-900/60 space-y-4 print:bg-white print:border-gray-300 print:p-4">
            <div className="flex items-center gap-3 border-b border-gray-800 pb-3 print:border-gray-300">
              <div className="p-2.5 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800 print:bg-gray-100 print:text-black">
                <Wrench className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase print:text-black">MODULE 1 / ሞጁል 1</span>
                <h3 className="text-lg font-black text-white print:text-black">
                  {lang === 'am' ? 'ተሽከርካሪ መካኒክስና ቴክኒክ (Vehicle Mechanics & Maintenance)' : 'Vehicle Mechanics & Technical Prep'}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-emerald-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የሞተር ክፍሎችና ዘይት' : 'Engine & Oil System'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• የሞተር ዘይት ደረጃ በሜዳ ቦታ ላይ ሞተሩ ከመቀሰቀሱ በፊት ይለካል።\n• የዘይት ግፊት ማስጠንቀቂያ መብራት ሲበራ መኪናውን ወዲያውኑ ማቆም ይገባል።'
                    : '• Check engine oil level on level ground before starting the engine.\n• Stop immediately if the oil pressure warning light illuminates on the dashboard.'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-emerald-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የፍሬን እና የፍሪሲዮን ስርዓት' : 'Brake & Clutch Operations'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• ፍሬን ረገጥ ሲደረግ ረጋ የሚል ከሆነ በአይድሮሊክ መስመሩ ውስጥ አየር መኖሩን ያሳያል።\n• የፍሪሲዮን ነፃ ጨዋታ (Clutch Free-play) መስተካከል የዲስክ መደከምን ይከላከላል።'
                    : '• A spongy brake pedal indicates air bubbles in the hydraulic fluid system.\n• Proper clutch pedal free-play prevents premature clutch disc friction wear.'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-emerald-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የማቀዝቀዣ እና ባትሪ' : 'Cooling & Electrical'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• ሞተር በጋለ ጊዜ የራዲያተር ክዳን በፍጹም መከፈት የለበትም።\n• የባትሪ ተርሚናሎች ከዛገ ግሉኮስ/አሲድ በሞቀ ውሃ መጽዳት አለባቸው።'
                    : '• Never open the radiator cap when the engine is hot to avoid scalding steam.\n• Clean oxidized battery terminals with warm water and ensure alternator charging.'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-emerald-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'ዲዜል እና ቤንዚን ሞተር' : 'Diesel vs Petrol Mechanics'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• የቤንዚን ሞተር በስፓርክ ፕለግ (Spark Plug) ይኮልሳል፤ የዲዜል ሞተር በከፍተኛ አየር ጭመቃና ግሎው ፕለግ ይሰራል'
                    : '• Petrol engines ignite air-fuel via spark plugs; diesel engines use high compression & glow plugs.'}
                </p>
              </div>
            </div>
          </div>

          {/* MODULE 2 SUMMARY */}
          <div className="p-6 rounded-2xl bg-black/60 border border-emerald-900/60 space-y-4 print:bg-white print:border-gray-300 print:p-4">
            <div className="flex items-center gap-3 border-b border-gray-800 pb-3 print:border-gray-300">
              <div className="p-2.5 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800 print:bg-gray-100 print:text-black">
                <Navigation className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase print:text-black">MODULE 2 / ሞጁል 2</span>
                <h3 className="text-lg font-black text-white print:text-black">
                  {lang === 'am' ? 'የመንገድ ምልክቶችና መብራቶች (Road Signs, Signals & Markings)' : 'Road Signs, Signals & Markings'}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-emerald-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የሚከለክሉና የሚያዙ (Regulatory)' : 'Prohibition & Mandatory Signs'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• ቀይ ክብ ያላቸው ምልክቶች ክልከላን ያሳያሉ (ለምሳሌ፡ መግባት ክልክል ነው፣ መቅደም ክልክል ነው)።\n• ሰማያዊ ክብ ምልክቶች የግዴታ መመሪያዎችን ያሳያሉ።'
                    : '• Red circular signs enforce strict prohibitions (No Entry, Speed Limit, No Overtaking).\n• Blue circular signs indicate mandatory instructions (Turn Right, Minimum Speed).'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-emerald-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የማስጠንቀቂያ ምልክቶች (Warning)' : 'Triangular Hazard Warning Signs'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• ቀይ ሶስት ማዕዘን ምልክቶች ከፊት ለፊት የሚጠበቅ አደጋን ያስጠነቅቃሉ (ለምሳሌ፡ የትምህርት ቤት ዞን፣ ቋጥኝ፣ ጥልቅ ቁልቁለት)።'
                    : '• Red triangular signs warn drivers of upcoming dangers ahead (School Zone, Steep Hill, Sharp Curve).'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-emerald-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የትራፊክ መብራቶች (Traffic Lights)' : 'Traffic Light Sequence'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• ቀይ: ሙሉ በሙሉ ቁም፤ ቢጫ/አምበር: ለማቆም ተዘጋጅ፤ አረንጓዴ: መንገዱ ነፃ ከሆነ እለፍ።'
                    : '• Red: Complete stop; Amber/Yellow: Prepare to stop unless unsafe; Green: Proceed if intersection is clear.'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-emerald-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የመንገድ ላይ ቀለሞች (Road Markings)' : 'Solid vs Dashed Markings'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• ያልተቋረጠ መስመር (Solid Line): በፍጹም መሻገር ወይም መቅደም ክልክል ነው።\n• የተቆራረጠ መስመር (Dashed Line): መንገዱ ነፃ ሲሆን መቅደም ይቻላል።'
                    : '• Solid Line: Strictly illegal to cross or overtake.\n• Dashed Line: Overtaking and lane changing permitted when safe.'}
                </p>
              </div>
            </div>
          </div>

          {/* MODULE 3 SUMMARY */}
          <div className="p-6 rounded-2xl bg-black/60 border border-emerald-900/60 space-y-4 print:bg-white print:border-gray-300 print:p-4">
            <div className="flex items-center gap-3 border-b border-gray-800 pb-3 print:border-gray-300">
              <div className="p-2.5 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800 print:bg-gray-100 print:text-black">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase print:text-black">MODULE 3 / ሞጁል 3</span>
                <h3 className="text-lg font-black text-white print:text-black">
                  {lang === 'am' ? 'የትራፊክ ደህንነትና ደንቦች (Traffic Rules & Road Safety)' : 'Traffic Rules & Road Safety'}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-emerald-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'በአደባባይ ቅድሚያ መስጠት' : 'Roundabout Right-of-Way'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• በአደባባይ (Roundabout) ውስጥ ላለ ተሽከርካሪ ሁልጊዜ ሙሉ ቅድሚያ ይሰጣል።'
                    : '• Vehicles inside the roundabout always have absolute right-of-way over entering traffic.'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-emerald-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የመቅደም ደንቦች (Overtaking)' : 'Overtaking Rules'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• መቅደም ሁልጊዜ በግራ በኩል ብቻ ይደረጋል። በድልድይ፣ በካርቭ፣ እና በእግረኛ ማለፊያ ላይ መቅደም የተከለከለ ነው።'
                    : '• Overtake only on the left side. Never overtake on bridges, curves, crests, or pedestrian crossings.'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-emerald-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የፍጥነት ወሰን (Speed Limits)' : 'Urban & Highway Limits'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• በከተማ ውስጥ፡ 30 - 50 km/h፤ ከአውራ ጎዳና ውጭ፡ 80 - 100 km/h (እንደ ምልክቱ ሁኔታ)።'
                    : '• Urban areas: 30 - 50 km/h; Rural highways: 80 - 100 km/h unless posted otherwise.'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-emerald-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የደህንነት መቀነትና አልኮል' : 'Seatbelt & Alcohol Laws'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• የደህንነት መቀነት (Seatbelt) ማሰር ግዴታ ነው። የአልኮል መጠን በደም ውስጥ 0.00% መሆን አለበት።'
                    : '• Seatbelts are mandatory for all occupants. Commercial drivers must have zero blood alcohol concentration.'}
                </p>
              </div>
            </div>
          </div>

          {/* MODULE 4 SUMMARY: DRIVER PSYCHOLOGY & BEHAVIORAL SCIENCE */}
          <div className="p-6 rounded-2xl bg-black/60 border border-purple-900/60 space-y-4 print:bg-white print:border-gray-300 print:p-4">
            <div className="flex items-center gap-3 border-b border-gray-800 pb-3 print:border-gray-300">
              <div className="p-2.5 rounded-xl bg-purple-950 text-purple-400 border border-purple-800 print:bg-gray-100 print:text-black">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-purple-400 uppercase print:text-black">MODULE 4 / ሞጁል 4</span>
                <h3 className="text-lg font-black text-white print:text-black">
                  {lang === 'am' ? 'የአሽከርካሪ ስነ-ባህሪ እና ስነ-ልቦና (Driver Psychology & Behavioral Science)' : 'Driver Psychology & Behavioral Science'}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-purple-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የቁጣና ስሜት አያያዝ (Road Rage)' : 'Road Rage & Emotional Control'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• ቁጣ ወይም ስሜታዊ አሽከርካሪ ሲገጥም የዓይን ግንኙነትን ማስወገድ፣ የደህንነት ርቀት መያዝ እና ረጋ ባለ ስሜት ማለፍ የአደጋ ስጋትን ያበርዳል።'
                    : '• Never engage aggressive drivers with eye contact or competitive gestures. Maintain a wide buffer zone and yield safely.'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-purple-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የድካምና እንቅልፍ ምልክቶች (Fatigue & Micro-sleep)' : 'Fatigue Management & Power Nap'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• የአዕምሮ ድካምን በሙዚቃ ወይም በመስኮት አየር ማዳን አይቻልም፤ ብቸኛው ሳይንሳዊ መፍትሄ መኪናን አቁሞ ለ15-20 ደቂቃ አጭር እንቅልፍ (Power Nap) መተኛት ነው።'
                    : '• Loud music and open windows are ineffective placebos. The only physiological cure for driver fatigue is pulling over for a 15-20 min power nap.'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-purple-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'የስልክ መዘናጋትና ምላሽ (Cognitive Distraction)' : 'Texting & Cognitive Load'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• በስልክ መፃፍ ሦስቱንም የመዘናጋት ዓይነቶች (የዓይን፣ የእጅና የአዕምሮ) ስለሚፈጥር የአደጋ ተጋላጭነትን ከ 4 እስከ 6 እጥፍ ይጨምራል።'
                    : '• Texting while driving combines visual, manual, and cognitive distraction, multiplying collision hazard by 4 to 6 times.'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-gray-800 space-y-1.5 print:bg-gray-50 print:border-gray-200">
                <h4 className="font-bold text-purple-400 print:text-black flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'am' ? 'አደጋን አስቀድሞ መቃኘት (Hazard Perception)' : '12-15 Second Hazard Scanning'}</span>
                </h4>
                <p className="text-gray-300 leading-relaxed print:text-black">
                  {lang === 'am'
                    ? '• መንገዱን ከ12-15 ሰከንድ አስቀድሞ መቃኘት ድንገተኛ ፍርሃትን በማስቀረት በቂ የስነ-ልቦና ውሳኔ ሰጪ ጊዜ (Perception & Reaction Time) ይሰጣል።'
                    : '• Scanning the road 12-15 seconds ahead provides cognitive buffer time to identify risks early and avoid emergency panic braking.'}
                </p>
              </div>
            </div>
          </div>

          {/* Exam Passing Criteria Banner */}
          <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-500 text-center space-y-1 print:bg-gray-100 print:border-black">
            <h4 className="font-bold text-xs text-emerald-300 print:text-black">
              {lang === 'am' ? 'የ 50 ጥያቄ የብቃት ፈተና መስፈርት' : 'Final Exam Passing Requirement (50 Questions)'}
            </h4>
            <p className="text-[11px] text-gray-300 print:text-black">
              {lang === 'am'
                ? 'በዋናው የብቃት ፈተና ለመለፍ 75% (38/50 ጥያቄዎች) ማግኘት ያስፈልጋል። የፈተና ሰዓቱ 3 ሰዓት (180 ደቂቃ) ነው።'
                : 'Score at least 75% (38 out of 50 questions) within the 3-hour limit to pass the licensing theory exam.'}
            </p>
          </div>

        </div>

        {/* Footer (No Print) */}
        <div className="p-4 bg-black border-t border-gray-800 flex items-center justify-between no-print text-xs">
          <span className="text-gray-400 font-mono text-[11px]">DriveEthio 2026 Portal Summary</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-white font-bold transition-all"
          >
            {lang === 'am' ? 'ዘጋ (Close)' : 'Close Preview'}
          </button>
        </div>

      </div>
    </div>
  );
};
