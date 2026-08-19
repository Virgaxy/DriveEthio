import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Award, AlertOctagon, CheckCircle2, XCircle, RotateCcw, BookOpen, QrCode, Shield, Download, Printer, ArrowLeft, Filter, HelpCircle, ChevronRight, ChevronLeft, X, Sparkles } from 'lucide-react';
import { ExamResult, Question, Language, ExamCategory } from '../types';

interface ExamResultViewProps {
  result: ExamResult;
  questions: Question[];
  language: Language;
  onRetake: () => void;
  onClose: () => void;
}

export const ExamResultView: React.FC<ExamResultViewProps> = ({
  result,
  questions,
  language,
  onRetake,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'certificate' | 'review'>('certificate');
  const [reviewFilter, setReviewFilter] = useState<'incorrect' | 'correct' | 'all'>('incorrect');
  const [modalQuestion, setModalQuestion] = useState<Question | null>(null);

  const isPass = result.status === 'PASS';

  useEffect(() => {
    if (isPass) {
      // Trigger Confetti Celebration for PASS candidates
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  }, [isPass]);

  // Calculate incorrect and correct questions
  const incorrectQuestions = questions.filter(q => {
    const userSel = result.userAnswers[q.id];
    return userSel === undefined || Number(userSel) !== Number(q.correctAnswerIndex);
  });

  const correctQuestions = questions.filter(q => {
    const userSel = result.userAnswers[q.id];
    return userSel !== undefined && Number(userSel) === Number(q.correctAnswerIndex);
  });

  // Printable badge format
  const handlePrint = () => {
    window.print();
  };

  // Helper for module title
  const getModuleTitle = (cat?: ExamCategory) => {
    switch (cat) {
      case 'mechanics':
        return language === 'am' ? 'ሞጁል 1: የተሽከርካሪ መካኒክስና ደህንነት (Mechanics & Safety)' : 'Module 1: Vehicle Mechanics & Safety';
      case 'signs':
        return language === 'am' ? 'ሞጁል 2: የመንገድ ምልክቶችና መብራቶች (Signs & Signals)' : 'Module 2: Road Signs & Traffic Signals';
      case 'safety':
        return language === 'am' ? 'ሞጁል 3: የትራፊክ ሕጎችና የመንገድ ደህንነት (Traffic Regulations)' : 'Module 3: Traffic Laws & Road Safety';
      case 'behavior':
        return language === 'am' ? 'ሞጁል 4: የስነ-ልቦናና ስነ-ባህሪ (Driver Psychology)' : 'Module 4: Driver Psychology & Behavioral Science';
      default:
        return language === 'am' ? 'የብቃት ማረጋገጫ ፈተና (Comprehensive Exam)' : 'Licensing Theory Exam';
    }
  };

  // Navigate Modal Question (cycles through filtered list)
  const handleNavigateModalQuestion = (direction: 'prev' | 'next') => {
    if (!modalQuestion) return;
    const currentList = reviewFilter === 'incorrect' ? incorrectQuestions : reviewFilter === 'correct' ? correctQuestions : questions;
    const currentIndex = currentList.findIndex(q => q.id === modalQuestion.id);
    if (currentIndex === -1) return;

    if (direction === 'prev' && currentIndex > 0) {
      setModalQuestion(currentList[currentIndex - 1]);
    } else if (direction === 'next' && currentIndex < currentList.length - 1) {
      setModalQuestion(currentList[currentIndex + 1]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:p-0 print:bg-white print:fixed print:inset-0">
      
      {/* Embedded Print CSS for pristine PDF certificate printing */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-certificate, #printable-certificate * {
            visibility: visible;
          }
          #printable-certificate {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 24px;
            background: white !important;
            color: black !important;
            border: 3px solid #b45309 !important;
            border-radius: 12px !important;
            box-shadow: none !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="bg-stone-900 border border-red-800 rounded-2xl w-full max-w-4xl text-white shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col print:border-none print:shadow-none print:max-h-none print:bg-white relative">
        
        {/* Top Header */}
        <div className="p-4 bg-black border-b border-gray-800 flex items-center justify-between no-print">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs font-bold text-gray-300 flex items-center gap-1 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>ወደ ዋናው ገጽ (Back to Home)</span>
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('certificate')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'certificate' ? 'bg-red-600 text-white shadow-md' : 'bg-stone-800 text-gray-400'
              }`}
            >
              {language === 'am' ? 'የውጤት ሰርተፊኬት' : 'Score Certificate'}
            </button>
            <button
              onClick={() => {
                setActiveTab('review');
                setReviewFilter('incorrect');
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'review' ? 'bg-red-600 text-white shadow-md' : 'bg-stone-800 text-gray-400'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{language === 'am' ? `የጥያቄዎች ግምገማ (${incorrectQuestions.length} ስህተቶች)` : `Review Answers (${incorrectQuestions.length} Mistakes)`}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: OFFICIAL SCORE CERTIFICATE & QUICK INCORRECT REVIEW */}
        {activeTab === 'certificate' ? (
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8 flex-1 print:p-0">
            
            {/* Status Banner */}
            <div className={`p-6 rounded-2xl border text-center space-y-3 no-print ${
              isPass 
                ? 'bg-gradient-to-br from-emerald-950/80 via-black to-emerald-900/40 border-emerald-500/80 shadow-2xl shadow-emerald-900/40' 
                : 'bg-gradient-to-br from-red-950/80 via-black to-stone-900 border-red-600/80 shadow-2xl shadow-red-950/40'
            }`}>
              
              <div className="w-20 h-20 rounded-2xl mx-auto flex items-center justify-center shadow-2xl ring-4 ring-offset-4 ring-offset-black">
                {isPass ? (
                  <div className="bg-emerald-600 p-4 rounded-2xl text-white shadow-lg shadow-emerald-500/50">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                ) : (
                  <div className="bg-red-600 p-4 rounded-2xl text-white shadow-lg shadow-red-500/50">
                    <XCircle className="w-12 h-12" />
                  </div>
                )}
              </div>

              <div>
                <h1 className={`text-3xl sm:text-4xl font-black uppercase tracking-wider ${
                  isPass ? 'text-emerald-400' : 'text-red-500'
                }`}>
                  {isPass ? 'አልፈዋል! (PASS)' : 'ወድቀዋል! (FAIL)'}
                </h1>
                <p className="text-xs text-gray-300 mt-1">
                  {isPass
                    ? 'እንኳን ደስ አለዎት! የኢትዮጵያ መንጃ ፈቃድ የብቃት ፈተናን በከፍተኛ ውጤት አጠናቀዋል።'
                    : 'አልተሳካም። የማለፊያ ነጥቡ 75% ሲሆን እባክዎን ጥያቄዎቹን ገምግመው ደግመው ይፈተኑ።'}
                </p>
              </div>

              {/* Big Score Counter */}
              <div className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-2xl bg-black/80 border border-gray-800 text-2xl font-black">
                <span className={isPass ? 'text-emerald-400' : 'text-red-400'}>
                  {result.percentage}%
                </span>
                <span className="text-gray-500 text-sm">({result.score} / {result.totalQuestions})</span>
              </div>

            </div>

            {/* Official Ethiopian License Exam Certificate Card */}
            <div id="printable-certificate" className="p-8 rounded-2xl bg-gradient-to-br from-stone-950 via-black to-stone-900 border-2 border-amber-600/60 shadow-2xl space-y-6 relative print:text-black print:bg-white print:border-amber-700">
              
              <div className="flex items-center justify-between border-b border-amber-600/40 pb-4 print:border-amber-700">
                <div className="flex items-center gap-3">
                  <Shield className="w-8 h-8 text-amber-500 print:text-amber-800" />
                  <div>
                    <h3 className="font-black text-lg text-amber-400 print:text-stone-900 tracking-wide uppercase">
                      DRIVEETHIO OFFICIAL EXAMINATION CERTIFICATE
                    </h3>
                    <p className="text-[10px] text-gray-400 print:text-stone-600">Ethiopian Transport Authority Competency Verification</p>
                  </div>
                </div>

                <div className="text-right">
                  <QrCode className="w-10 h-10 text-amber-400 print:text-stone-900 ml-auto" />
                  <p className="text-[9px] text-gray-500 print:text-stone-600 font-mono mt-0.5">VERIFIED #{result.id.slice(0, 8)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <p className="text-gray-500 print:text-stone-600 uppercase font-bold text-[10px]">ተፈታኝ Candidate Name</p>
                  <p className="font-bold text-white print:text-stone-900 text-sm">{result.fullName}</p>
                </div>

                <div>
                  <p className="text-gray-500 print:text-stone-600 uppercase font-bold text-[10px]">ስልክ Phone Number</p>
                  <p className="font-bold text-white print:text-stone-900 text-sm">{result.phoneNumber}</p>
                </div>

                <div>
                  <p className="text-gray-500 print:text-stone-600 uppercase font-bold text-[10px]">የፈተና ዘርፍ Exam Category</p>
                  <p className="font-bold text-amber-400 print:text-amber-900 uppercase text-sm">{result.examCategory}</p>
                </div>

                <div>
                  <p className="text-gray-500 print:text-stone-600 uppercase font-bold text-[10px]">ቀን Date</p>
                  <p className="font-bold text-white print:text-stone-900 text-sm">{new Date(result.submissionDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black/60 print:bg-stone-100 border border-amber-900/40 print:border-stone-300 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400 print:text-stone-600">የተገኘ ውጤት (Score Achieved) & Time:</p>
                  <p className="text-sm font-black text-amber-400 print:text-stone-900">
                    {result.percentage}% ({result.score}/{result.totalQuestions}) ─ {Math.floor(result.timeElapsedSeconds / 60)}m {result.timeElapsedSeconds % 60}s
                  </p>
                </div>

                <div className="text-right">
                  <span className={`px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-widest ${
                    isPass 
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-600 print:bg-emerald-100 print:text-emerald-900 print:border-emerald-700' 
                      : 'bg-red-950 text-red-400 border border-red-600 print:bg-red-100 print:text-red-900 print:border-red-700'
                  }`}>
                    STATUS: {result.status}
                  </span>
                </div>
              </div>

              <div className="hidden print:block pt-4 border-t border-stone-300 text-[10px] text-stone-600 text-center">
                <p>This official competency verification certificate is generated by DriveEthio Platform.</p>
                <p className="font-mono mt-0.5">Verification URL: https://driveethio.et/verify/{result.id}</p>
              </div>

            </div>

            {/* QUICK INCORRECT QUESTION EXPLANATION GRID (Interactive Clickable Chips) */}
            {incorrectQuestions.length > 0 && (
              <div className="p-6 rounded-2xl bg-black/80 border border-red-900/60 space-y-4 no-print">
                <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                  <div className="flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-red-500" />
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-white">
                        {language === 'am' ? `ስህተት የተመለሱ ${incorrectQuestions.length} ጥያቄዎች (Click to Inspect)` : `Incorrect Answers (${incorrectQuestions.length} Questions)`}
                      </h3>
                      <p className="text-[11px] text-gray-400">
                        {language === 'am'
                          ? 'ጥያቄውን በመጫን ትክክለኛውን መልስ እና ከትምህርት ሞጁሉ የተሰጠውን ማብራሪያ ይመልከቱ።'
                          : 'Click any failed question to open its correct answer and detailed module explanation.'}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveTab('review');
                      setReviewFilter('incorrect');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-red-950 hover:bg-red-900 border border-red-800 text-red-300 font-bold text-xs flex items-center gap-1 transition-all"
                  >
                    <span>ሁሉንም ግምገም</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                  {incorrectQuestions.map((q, idx) => {
                    const userSel = result.userAnswers[q.id];
                    const userOptionText = userSel !== undefined ? q.optionsAm[userSel] : 'የተተወ (Skipped)';
                    const correctOptionText = q.optionsAm[q.correctAnswerIndex];

                    return (
                      <button
                        key={q.id}
                        onClick={() => setModalQuestion(q)}
                        className="p-3.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-red-900/50 hover:border-red-500 text-left space-y-2 transition-all group relative overflow-hidden"
                      >
                        <div className="flex items-center justify-between">
                          <span className="px-2 py-0.5 rounded bg-red-950 text-red-400 font-bold text-[10px] font-mono border border-red-800">
                            #Q{questions.findIndex(origQ => origQ.id === q.id) + 1}
                          </span>
                          <span className="text-[10px] text-amber-400 font-bold flex items-center gap-1">
                            <BookOpen className="w-3 h-3" />
                            <span>{q.category}</span>
                          </span>
                        </div>

                        <p className="font-bold text-xs text-gray-200 line-clamp-2 group-hover:text-white transition-colors">
                          {q.questionAm}
                        </p>

                        <div className="space-y-1 text-[11px] pt-1">
                          <div className="text-red-400 font-semibold truncate flex items-center gap-1">
                            <span>✗ የእርሶ መልስ:</span>
                            <span className="underline">{userOptionText}</span>
                          </div>
                          <div className="text-emerald-400 font-bold truncate flex items-center gap-1">
                            <span>✓ ትክክለኛ መልስ:</span>
                            <span>{correctOptionText}</span>
                          </div>
                        </div>

                        <div className="pt-1.5 flex items-center justify-between text-[10px] font-bold text-amber-400/90 border-t border-gray-800/80">
                          <span>ማብራሪያውን ለመመልከት ይጫኑ</span>
                          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 no-print">
              <button
                onClick={onRetake}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>ደግመው ይፈተኑ (Try Again)</span>
              </button>

              <button
                onClick={handlePrint}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-gray-200 font-bold text-sm border border-gray-700 transition-all flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4 text-amber-400" />
                <span>ሰርተፊኬቱን ያትሙ / PDF (Print / PDF)</span>
              </button>
            </div>

          </div>
        ) : (
          /* TAB 2: DETAILED QUESTION REVIEW & FILTERING */
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            
            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {language === 'am' ? 'የጥያቄዎች እና መልሶች ግምገማ' : 'Detailed Question Review'}
                </h3>
                <p className="text-xs text-gray-400">
                  {language === 'am' ? 'እያንዳንዱን ጥያቄ፣ የመረጡትን መልስ እና ከሞጁሉ የተሰጠውን ማብራሪያ ይፈትሹ።' : 'Review each question choice and read official explanations from modules.'}
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center gap-1.5 bg-black p-1 rounded-xl border border-gray-800">
                <button
                  onClick={() => setReviewFilter('incorrect')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                    reviewFilter === 'incorrect' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <XCircle className="w-3.5 h-3.5 text-red-300" />
                  <span>ስህተቶች ብቻ ({incorrectQuestions.length})</span>
                </button>

                <button
                  onClick={() => setReviewFilter('correct')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                    reviewFilter === 'correct' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                  <span>ትክክለኛ ብቻ ({correctQuestions.length})</span>
                </button>

                <button
                  onClick={() => setReviewFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    reviewFilter === 'all' ? 'bg-stone-800 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <span>ሁሉም ({questions.length})</span>
                </button>
              </div>
            </div>

            {/* Question List */}
            <div className="space-y-4">
              {(reviewFilter === 'incorrect' ? incorrectQuestions : reviewFilter === 'correct' ? correctQuestions : questions).map((q, idx) => {
                const origIdx = questions.findIndex(item => item.id === q.id);
                const selectedIdx = result.userAnswers[q.id];
                const isCorrect = selectedIdx !== undefined && Number(selectedIdx) === Number(q.correctAnswerIndex);

                return (
                  <div
                    key={q.id}
                    onClick={() => setModalQuestion(q)}
                    className={`p-5 rounded-2xl border space-y-4 cursor-pointer transition-all hover:ring-2 hover:ring-amber-500/50 ${
                      isCorrect 
                        ? 'bg-emerald-950/20 border-emerald-900/60 hover:bg-emerald-950/30' 
                        : 'bg-red-950/20 border-red-900/60 hover:bg-red-950/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                          isCorrect ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
                        }`}>
                          {origIdx + 1}
                        </span>
                        <div>
                          <h4 className="font-bold text-sm sm:text-base text-white">{q.questionAm}</h4>
                          <span className="text-[10px] font-mono text-amber-400 uppercase">{getModuleTitle(q.category)}</span>
                        </div>
                      </div>

                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase shrink-0 ${
                        isCorrect ? 'bg-emerald-900 text-emerald-300' : 'bg-red-900 text-red-300'
                      }`}>
                        {isCorrect ? 'ትክክል (Correct)' : 'ስህተት (Incorrect)'}
                      </span>
                    </div>

                    <div className="space-y-1.5 pl-8 text-xs">
                      {q.optionsAm.map((opt, optIdx) => {
                        const isSelectedByCandidate = selectedIdx === optIdx;
                        const isRightAnswer = q.correctAnswerIndex === optIdx;

                        return (
                          <div
                            key={optIdx}
                            className={`p-2.5 rounded-lg flex items-center justify-between transition-all ${
                              isRightAnswer
                                ? 'bg-emerald-900/70 text-emerald-100 font-bold border border-emerald-500 shadow-sm'
                                : isSelectedByCandidate
                                  ? 'bg-red-900/70 text-red-100 font-bold border border-red-500 shadow-sm'
                                  : 'bg-stone-900 text-gray-400'
                            }`}
                          >
                            <span>{['A', 'B', 'C', 'D'][optIdx]}. {opt}</span>
                            {isRightAnswer && <span className="text-[10px] text-emerald-300 font-bold">✓ ትክክለኛ መልስ</span>}
                            {isSelectedByCandidate && !isRightAnswer && <span className="text-[10px] text-red-300 font-bold">✗ የእርሶ መልስ</span>}
                          </div>
                        );
                      })}
                    </div>

                    {/* Module Brief Explanation Card */}
                    <div className="p-3.5 rounded-xl bg-black/80 border border-gray-800 text-xs text-gray-300 ml-8 space-y-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-amber-400">
                        <BookOpen className="w-4 h-4 text-amber-400" />
                        <span>ከሞጁሉ የተሰጠ ማብራሪያ (Module Brief Explanation):</span>
                      </div>
                      <p className="leading-relaxed text-gray-200">{q.explanationAm}</p>
                      {q.explanationEn && (
                        <p className="text-[11px] text-gray-400 italic pt-1 border-t border-gray-800/80">{q.explanationEn}</p>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        )}

        {/* INTERACTIVE QUESTION INSPECTOR MODAL */}
        {modalQuestion && (() => {
          const userSel = result.userAnswers[modalQuestion.id];
          const isUserCorrect = userSel !== undefined && Number(userSel) === Number(modalQuestion.correctAnswerIndex);
          const currentList = reviewFilter === 'incorrect' ? incorrectQuestions : reviewFilter === 'correct' ? correctQuestions : questions;
          const currFilteredIdx = currentList.findIndex(q => q.id === modalQuestion.id);
          const origIdx = questions.findIndex(q => q.id === modalQuestion.id);

          return (
            <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
              <div className="bg-stone-950 border-2 border-amber-600/80 rounded-2xl w-full max-w-2xl text-white shadow-2xl overflow-hidden p-5 sm:p-6 space-y-4 sm:space-y-5 relative animate-scale-up max-h-[90vh] flex flex-col">
                
                {/* Modal Top Header */}
                <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono font-bold text-xs">
                      ጥያቄ #{origIdx + 1}
                    </span>

                    <span className={`px-2.5 py-1 rounded-lg font-bold text-xs flex items-center gap-1 ${
                      isUserCorrect 
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-700' 
                        : 'bg-red-950 text-red-400 border border-red-700'
                    }`}>
                      {isUserCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>ትክክል (Correct)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5 text-red-400" />
                          <span>ስህተት (Incorrect)</span>
                        </>
                      )}
                    </span>

                    {currFilteredIdx !== -1 && (
                      <span className="text-[11px] text-gray-400 font-mono hidden sm:inline-block">
                        ({currFilteredIdx + 1} / {currentList.length})
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => setModalQuestion(null)}
                    className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 flex items-center justify-center text-gray-400 hover:text-white transition-all shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Question Details Scrollable Area */}
                <div className="overflow-y-auto space-y-4 pr-1">
                  
                  {/* Category Pill */}
                  <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{getModuleTitle(modalQuestion.category)}</span>
                  </div>

                  {/* Question text */}
                  <div className="space-y-1">
                    <h2 className="text-base sm:text-lg font-black text-white leading-snug">
                      {modalQuestion.questionAm}
                    </h2>
                    {modalQuestion.questionEn && (
                      <p className="text-xs text-gray-400 italic">{modalQuestion.questionEn}</p>
                    )}
                  </div>

                  {/* Options List */}
                  <div className="space-y-2 text-xs">
                    {modalQuestion.optionsAm.map((opt, optIdx) => {
                      const isUserSelection = userSel === optIdx;
                      const isCorrect = modalQuestion.correctAnswerIndex === optIdx;

                      return (
                        <div
                          key={optIdx}
                          className={`p-3 rounded-xl flex items-center justify-between border transition-all ${
                            isCorrect
                              ? 'bg-emerald-950/90 text-emerald-100 font-bold border-emerald-500 shadow-md shadow-emerald-950/50'
                              : isUserSelection
                                ? 'bg-red-950/90 text-red-100 font-bold border-red-500 shadow-md shadow-red-950/50'
                                : 'bg-stone-900/90 border-gray-800 text-gray-400'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0 pr-2">
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] font-black shrink-0 ${
                              isCorrect ? 'bg-emerald-500 text-black' : isUserSelection ? 'bg-red-500 text-white' : 'bg-stone-800 text-gray-300'
                            }`}>
                              {['A', 'B', 'C', 'D'][optIdx]}
                            </span>
                            <span className="leading-tight">{opt}</span>
                          </div>

                          <div className="shrink-0">
                            {isCorrect && (
                              <span className="px-2 py-0.5 rounded bg-emerald-500 text-black font-black text-[10px] uppercase flex items-center gap-1">
                                ✓ ትክክለኛ መልስ
                              </span>
                            )}
                            {isUserSelection && !isCorrect && (
                              <span className="px-2 py-0.5 rounded bg-red-600 text-white font-black text-[10px] uppercase flex items-center gap-1">
                                ✗ የእርሶ ምርጫ
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Brief Module Explanation Card */}
                  <div className="p-4 rounded-xl bg-black/95 border border-amber-600/60 shadow-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 font-black text-amber-400 text-xs tracking-wide">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span>ከሞጁሉ የተሰጠ ማብራሪያ (Module Brief Explanation)</span>
                      </div>
                      <span className="text-[10px] font-mono text-amber-500/80 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {modalQuestion.category.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-xs text-gray-200 leading-relaxed font-medium">
                      {modalQuestion.explanationAm}
                    </p>

                    {modalQuestion.explanationEn && (
                      <p className="text-[11px] text-gray-400 italic pt-1.5 border-t border-gray-800 leading-relaxed">
                        {modalQuestion.explanationEn}
                      </p>
                    )}
                  </div>

                </div>

                {/* Modal Navigation Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-800 text-xs">
                  <button
                    onClick={() => handleNavigateModalQuestion('prev')}
                    disabled={currFilteredIdx <= 0}
                    className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 disabled:opacity-30 disabled:pointer-events-none text-gray-300 font-bold flex items-center gap-1.5 transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>ያለፈው ({reviewFilter === 'incorrect' ? 'ስህተት' : 'ጥያቄ'})</span>
                  </button>

                  <button
                    onClick={() => setModalQuestion(null)}
                    className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-wider transition-all shadow-md"
                  >
                    ዝጋ (Close)
                  </button>

                  <button
                    onClick={() => handleNavigateModalQuestion('next')}
                    disabled={currFilteredIdx >= currentList.length - 1}
                    className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 disabled:opacity-30 disabled:pointer-events-none text-gray-300 font-bold flex items-center gap-1.5 transition-all"
                  >
                    <span>ቀጣይ ({reviewFilter === 'incorrect' ? 'ስህተት' : 'ጥያቄ'})</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </div>
          );
        })()}

      </div>
    </div>
  );
};

