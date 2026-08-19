import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import {
  TrendingUp,
  Award,
  Calendar,
  Search,
  History,
  CheckCircle2,
  XCircle,
  FileDown,
  Printer,
  Sparkles,
  Eye,
  X,
  Clock,
  BookOpen,
  Filter,
  Check
} from 'lucide-react';
import { ExamResult, ExamCategory, Language, SiteSettings } from '../types';
import { fetchCandidateExamHistory } from '../services/api';
import { downloadPerformancePDF, generatePerformancePDF } from '../utils/pdfExport';

interface PastExamPerformanceProps {
  language: Language;
  isDarkMode: boolean;
  onRetakeExam?: () => void;
  siteSettings?: SiteSettings;
}

export const PastExamPerformance: React.FC<PastExamPerformanceProps> = ({
  language,
  isDarkMode,
  onRetakeExam,
  siteSettings
}) => {
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [history, setHistory] = useState<ExamResult[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [searched, setSearched] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccessToast, setExportSuccessToast] = useState<string | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState<boolean>(false);

  const loadExamHistory = async (phoneToSearch?: string) => {
    setLoading(true);
    const results = await fetchCandidateExamHistory(phoneToSearch);
    setHistory(results);
    setLoading(false);
    setSearched(true);
  };

  useEffect(() => {
    // Initial fetch of recent exam history
    loadExamHistory();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadExamHistory(phoneNumber.trim());
  };

  const handleClearSearch = () => {
    setPhoneNumber('');
    loadExamHistory('');
  };

  // Filter history by category if chosen
  const filteredHistory = history.filter(item => {
    if (selectedCategory === 'all') return true;
    return item.examCategory === selectedCategory;
  });

  // Format data for Recharts over time
  const chartData = [...filteredHistory]
    .sort((a, b) => new Date(a.submissionDate).getTime() - new Date(b.submissionDate).getTime())
    .map((item, index) => ({
      attempt: `Exam #${index + 1}`,
      date: new Date(item.submissionDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      score: item.percentage,
      category: item.examCategory.toUpperCase(),
      status: item.status,
      candidate: item.fullName,
    }));

  const totalExams = filteredHistory.length;
  const highestScore = totalExams > 0 ? Math.max(...filteredHistory.map(h => h.percentage)) : 0;
  const avgScore = totalExams > 0 ? Math.round(filteredHistory.reduce((acc, h) => acc + h.percentage, 0) / totalExams) : 0;
  const passCount = filteredHistory.filter(h => h.status === 'PASS').length;
  const passRate = totalExams > 0 ? Math.round((passCount / totalExams) * 100) : 0;

  // Category breakdown metrics
  const categoriesList: { id: ExamCategory; labelAm: string; labelEn: string }[] = [
    { id: 'mechanics', labelAm: 'ተሽከርካሪ መካኒክስ', labelEn: 'Mechanics' },
    { id: 'signs', labelAm: 'የትራፊክ ምልክቶች', labelEn: 'Road Signs' },
    { id: 'safety', labelAm: 'የመንገድ ደህንነት', labelEn: 'Road Safety' },
    { id: 'final', labelAm: 'የ50 ጥያቄዎች ፈተና', labelEn: '50-Q Final' }
  ];

  // Handle PDF Export
  const handleExportPDF = () => {
    if (history.length === 0) {
      alert(language === 'am' ? 'የሚወርድ የፈተና ታሪክ የለም።' : 'No exam history records available to export.');
      return;
    }

    setIsExporting(true);
    try {
      downloadPerformancePDF({
        history: filteredHistory.length > 0 ? filteredHistory : history,
        searchedPhone: phoneNumber.trim() || undefined,
        siteName: siteSettings?.siteName || 'DriveEthio'
      });

      setExportSuccessToast(
        language === 'am'
          ? 'የፈተና ታሪክ ሪፖርት በPDF በተሳካ ሁኔታ ወርዷል!'
          : 'Exam performance PDF report downloaded successfully!'
      );
      setTimeout(() => setExportSuccessToast(null), 4500);
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert(language === 'am' ? 'PDF ሪፖርቱን ማውረድ አልተቻለም።' : 'Failed to generate PDF report.');
    } finally {
      setIsExporting(false);
    }
  };

  // Printable action
  const handlePrint = () => {
    window.print();
  };

  const getCategoryName = (cat: ExamCategory) => {
    switch (cat) {
      case 'mechanics':
        return language === 'am' ? 'ሞጁል 1: መካኒክስ' : 'Module 1: Mechanics';
      case 'signs':
        return language === 'am' ? 'ሞጁል 2: ምልክቶች' : 'Module 2: Signs';
      case 'safety':
        return language === 'am' ? 'ሞጁል 3: ደህንነት' : 'Module 3: Safety';
      case 'final':
        return language === 'am' ? 'የብቃት ፈተና (50 Qs)' : 'Final Mock (50 Qs)';
      default:
        return cat;
    }
  };

  return (
    <div id="performance" className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className={`p-6 sm:p-8 rounded-3xl border transition-all shadow-2xl space-y-8 ${
        isDarkMode
          ? 'bg-gradient-to-br from-zinc-950 via-stone-900 to-red-950/20 border-stone-800 shadow-black'
          : 'bg-white border-stone-200 shadow-stone-100'
      }`}>
        
        {/* Header Title, Search, and PDF Export Action */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-stone-800/40 pb-6">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${
              isDarkMode ? 'bg-red-600/20 text-red-500 border border-red-500/30' : 'bg-red-600 text-white'
            }`}>
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className={`font-black text-xl sm:text-2xl tracking-tight ${
                  isDarkMode ? 'text-white' : 'text-stone-900'
                }`}>
                  {language === 'am' ? 'የቀድሞ የፈተናዎች ውጤትና እድገት' : 'Past Exam Performance'}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/10 text-amber-500 border border-amber-500/30">
                  PDF REPORT READY
                </span>
              </div>
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-stone-600'}`}>
                {language === 'am'
                  ? 'የተፈተኗቸውን ፈተናዎች ውጤት በስዕላዊ ቻርት ይከታተሉ እንዲሁም በPDF ሪፖርት አድርገው ያስቀምጡ'
                  : 'Track exam scores over time and export comprehensive official progress reports in PDF.'}
              </p>
            </div>
          </div>

          {/* Search Phone Filter & Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder={language === 'am' ? 'በስልክ ይፈልጉ (09...)' : 'Search by phone...'}
                  className={`pl-9 pr-8 py-2.5 rounded-2xl text-xs font-mono border focus:outline-none focus:border-red-500 w-44 sm:w-56 ${
                    isDarkMode
                      ? 'bg-stone-900 border-stone-800 text-white placeholder-gray-500'
                      : 'bg-stone-50 border-stone-300 text-stone-900 placeholder-stone-400'
                  }`}
                />
                {phoneNumber && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                disabled={loading}
                className={`px-3.5 py-2.5 rounded-2xl font-bold text-xs transition-all shadow-md shrink-0 ${
                  isDarkMode
                    ? 'bg-stone-800 hover:bg-stone-700 text-white border border-stone-700'
                    : 'bg-stone-200 hover:bg-stone-300 text-stone-900'
                }`}
              >
                {loading ? '...' : (language === 'am' ? 'ፈልግ' : 'Search')}
              </button>
            </form>

            {/* PDF Export Button */}
            <button
              onClick={handleExportPDF}
              disabled={isExporting || history.length === 0}
              className={`px-4 py-2.5 rounded-2xl font-black text-xs transition-all shadow-lg flex items-center gap-2 shrink-0 ${
                history.length === 0
                  ? 'bg-gray-700/50 text-gray-400 cursor-not-allowed border border-gray-700'
                  : isDarkMode
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white border border-red-400/40'
                  : 'bg-red-600 hover:bg-red-700 text-white'
              }`}
              title={language === 'am' ? 'የፈተና ታሪክን በPDF አስቀምጥ' : 'Export Exam Performance as PDF'}
            >
              {isExporting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{language === 'am' ? 'በማዘጋጀት ላይ...' : 'Exporting...'}</span>
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4 text-white" />
                  <span>{language === 'am' ? 'PDF ሪፖርት አውርድ' : 'Export PDF Report'}</span>
                </>
              )}
            </button>

            {/* Preview Report Button */}
            {history.length > 0 && (
              <button
                onClick={() => setShowPreviewModal(true)}
                className={`p-2.5 rounded-2xl border text-xs font-bold transition-all ${
                  isDarkMode
                    ? 'border-stone-700 bg-stone-900 hover:bg-stone-800 text-gray-300'
                    : 'border-stone-300 bg-white hover:bg-stone-50 text-stone-700'
                }`}
                title={language === 'am' ? 'ሪፖርቱን እይ (Preview Report)' : 'Preview PDF Report'}
              >
                <Eye className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Toast Alert on Export */}
        {exportSuccessToast && (
          <div className="p-3.5 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-bold flex items-center justify-between shadow-xl animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{exportSuccessToast}</span>
            </div>
            <button
              onClick={() => setExportSuccessToast(null)}
              className="text-emerald-400 hover:text-emerald-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Filter Pills by Category */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-mono font-bold text-gray-400 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            {language === 'am' ? 'ምድብ አጣራ:' : 'Filter Category:'}
          </span>
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === 'all'
                ? 'bg-red-600 text-white shadow-md'
                : isDarkMode
                ? 'bg-stone-900 text-gray-400 hover:text-white border border-stone-800'
                : 'bg-stone-100 text-stone-600 hover:text-stone-900 border border-stone-200'
            }`}
          >
            {language === 'am' ? 'ሁሉም ፈተናዎች' : 'All Exams'} ({history.length})
          </button>

          {categoriesList.map(cat => {
            const count = history.filter(h => h.examCategory === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-red-600 text-white shadow-md'
                    : isDarkMode
                    ? 'bg-stone-900 text-gray-400 hover:text-white border border-stone-800'
                    : 'bg-stone-100 text-stone-600 hover:text-stone-900 border border-stone-200'
                }`}
              >
                {language === 'am' ? cat.labelAm : cat.labelEn} ({count})
              </button>
            );
          })}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className={`p-4 rounded-2xl border space-y-1 ${
            isDarkMode ? 'bg-stone-900/60 border-stone-800' : 'bg-stone-50 border-stone-200'
          }`}>
            <p className="text-[10px] font-mono font-bold text-gray-400 uppercase">
              {language === 'am' ? 'የተወሰዱ ፈተናዎች' : 'Exams Taken'}
            </p>
            <p className="text-2xl font-black text-white">{totalExams}</p>
          </div>

          <div className={`p-4 rounded-2xl border space-y-1 ${
            isDarkMode ? 'bg-stone-900/60 border-stone-800' : 'bg-stone-50 border-stone-200'
          }`}>
            <p className="text-[10px] font-mono font-bold text-gray-400 uppercase">
              {language === 'am' ? 'ከፍተኛ ውጤት' : 'Highest Score'}
            </p>
            <p className="text-2xl font-black text-amber-400">{highestScore}%</p>
          </div>

          <div className={`p-4 rounded-2xl border space-y-1 ${
            isDarkMode ? 'bg-stone-900/60 border-stone-800' : 'bg-stone-50 border-stone-200'
          }`}>
            <p className="text-[10px] font-mono font-bold text-gray-400 uppercase">
              {language === 'am' ? 'አማካይ ውጤት' : 'Average Score'}
            </p>
            <p className="text-2xl font-black text-emerald-400">{avgScore}%</p>
          </div>

          <div className={`p-4 rounded-2xl border space-y-1 ${
            isDarkMode ? 'bg-stone-900/60 border-stone-800' : 'bg-stone-50 border-stone-200'
          }`}>
            <p className="text-[10px] font-mono font-bold text-gray-400 uppercase">
              {language === 'am' ? 'የማለፍ ምጣኔ' : 'Pass Rate'}
            </p>
            <p className={`text-2xl font-black ${passRate >= 75 ? 'text-emerald-400' : 'text-red-400'}`}>
              {passRate}%
            </p>
          </div>
        </div>

        {/* Performance Chart Component */}
        <div className={`p-6 rounded-2xl border space-y-4 ${
          isDarkMode ? 'bg-black/60 border-stone-800' : 'bg-stone-50 border-stone-200'
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h4 className="font-bold text-sm text-amber-400 flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>
                {language === 'am'
                  ? 'የውጤት እድገት በጊዜ ሂደት (Score Progress Over Time)'
                  : 'Score Progress Over Time'}
              </span>
            </h4>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono text-emerald-400 font-bold">
                ─── 75% PASSING MARK
              </span>
              {history.length > 0 && (
                <button
                  onClick={handleExportPDF}
                  className="text-[11px] font-mono font-bold text-gray-400 hover:text-red-400 flex items-center gap-1 underline transition-all"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  {language === 'am' ? 'PDF አስቀምጥ' : 'Save PDF'}
                </button>
              )}
            </div>
          </div>

          {chartData.length > 0 ? (
            <div className="w-full h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#DC2626" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#DC2626" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#333' : '#e5e7eb'} />
                  <XAxis dataKey="date" stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDarkMode ? '#18181b' : '#ffffff',
                      borderColor: '#DC2626',
                      borderRadius: '12px',
                      color: isDarkMode ? '#ffffff' : '#000000',
                      fontSize: '12px',
                    }}
                  />
                  <ReferenceLine y={75} stroke="#10B981" strokeDasharray="5 5" label={{ value: '75% Pass', fill: '#10B981', fontSize: 11 }} />
                  <Area type="monotone" dataKey="score" stroke="#DC2626" strokeWidth={3} fillOpacity={1} fill="url(#scoreGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="p-12 text-center text-gray-500 space-y-2">
              <History className="w-8 h-8 mx-auto text-gray-600" />
              <p className="text-xs font-bold">
                {searched
                  ? (language === 'am' ? 'ምንም አይነት የፈተና መዝገብ አልተገኘም።' : 'No exam history found for this search.')
                  : (language === 'am' ? 'የፈተና መዝገቦች በመጫን ላይ...' : 'Loading exam performance history...')}
              </p>
            </div>
          )}
        </div>

        {/* Detailed History List */}
        {filteredHistory.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className={`font-bold text-sm ${isDarkMode ? 'text-gray-200' : 'text-stone-800'}`}>
                {language === 'am'
                  ? `ዝርዝር የፈተና ታሪክ (${filteredHistory.length} ሙከራዎች)`
                  : `Detailed Attempt Logs (${filteredHistory.length} Sessions)`}
              </h4>
              <button
                onClick={handleExportPDF}
                className="text-xs font-bold text-red-500 hover:text-red-400 flex items-center gap-1.5 transition-all"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>{language === 'am' ? 'ይህን ዝርዝር በPDF አውርድ' : 'Download Table as PDF'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredHistory.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className={`p-4 rounded-2xl border flex items-center justify-between transition-all hover:scale-[1.01] ${
                    item.status === 'PASS'
                      ? (isDarkMode ? 'bg-emerald-950/20 border-emerald-900/60' : 'bg-emerald-50 border-emerald-200')
                      : (isDarkMode ? 'bg-red-950/20 border-red-900/60' : 'bg-red-50 border-red-200')
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-white">{item.fullName}</span>
                      <span className="text-[10px] font-mono text-gray-400">({item.phoneNumber})</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-gray-400">
                      <Calendar className="w-3 h-3 text-amber-500" />
                      <span>{new Date(item.submissionDate).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-mono">
                      <span className="text-amber-400 uppercase font-bold">[{getCategoryName(item.examCategory)}]</span>
                      {item.timeElapsedSeconds ? (
                        <span className="text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {Math.floor(item.timeElapsedSeconds / 60)}m {item.timeElapsedSeconds % 60}s
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="text-right space-y-1.5 shrink-0">
                    <div className="flex items-center gap-1 justify-end">
                      {item.status === 'PASS' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400" />
                      )}
                      <span className={`font-black text-base ${
                        item.status === 'PASS' ? 'text-emerald-400' : 'text-red-400'
                      }`}>
                        {item.percentage}%
                      </span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold inline-block ${
                      item.status === 'PASS' ? 'bg-emerald-900/80 text-emerald-200' : 'bg-red-900/80 text-red-200'
                    }`}>
                      {item.score}/{item.totalQuestions} - {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* PDF REPORT PREVIEW MODAL */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className={`rounded-3xl border max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl ${
            isDarkMode ? 'bg-zinc-950 border-stone-800 text-white' : 'bg-white border-stone-200 text-stone-900'
          }`}>
            <div className="flex items-center justify-between border-b border-stone-800/40 pb-4">
              <div className="flex items-center gap-2">
                <FileDown className="w-5 h-5 text-red-500" />
                <h3 className="font-bold text-lg">
                  {language === 'am' ? 'የPDF ሪፖርት ማጠቃለያ እይታ' : 'PDF Performance Report Preview'}
                </h3>
              </div>
              <button
                onClick={() => setShowPreviewModal(false)}
                className="p-1 rounded-xl text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Document Metadata Card */}
            <div className={`p-4 rounded-2xl border space-y-2 text-xs font-mono ${
              isDarkMode ? 'bg-stone-900/60 border-stone-800' : 'bg-stone-50 border-stone-200'
            }`}>
              <div className="flex justify-between">
                <span className="text-gray-400">Document:</span>
                <span className="font-bold text-amber-400">Official Candidate Exam Record</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Candidate:</span>
                <span className="font-bold">{history[0]?.fullName || 'Candidate'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Phone:</span>
                <span>{phoneNumber || history[0]?.phoneNumber || 'All Records'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Total Attempts:</span>
                <span className="font-bold">{filteredHistory.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Average Score:</span>
                <span className="font-bold text-emerald-400">{avgScore}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Licensing Status:</span>
                <span className={`font-bold ${passRate >= 75 ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {passRate >= 75 ? 'QUALIFIED / EXAM READY' : 'PRACTICE REQUIRED (<75%)'}
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400">
              {language === 'am'
                ? 'ይህ ሪፖርት የተሟላ የውጤቶች ታሪክ፣ የማለፍ ምጣኔ፣ የሞጁሎች ብቃት መረጃና የፈተና ምክሮችን የያዘ ነው።'
                : 'This PDF report includes detailed chronological logs, module score matrix, pass/fail status, and official licensing test recommendations.'}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  handleExportPDF();
                  setShowPreviewModal(false);
                }}
                className="flex-1 py-3 px-4 rounded-2xl font-black text-xs bg-red-600 hover:bg-red-500 text-white flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <FileDown className="w-4 h-4" />
                <span>{language === 'am' ? 'አሁን አውርድ (Download PDF)' : 'Download PDF Now'}</span>
              </button>

              <button
                onClick={() => setShowPreviewModal(false)}
                className={`py-3 px-4 rounded-2xl font-bold text-xs border ${
                  isDarkMode
                    ? 'border-stone-800 hover:bg-stone-900 text-gray-300'
                    : 'border-stone-300 hover:bg-stone-100 text-stone-700'
                }`}
              >
                {language === 'am' ? 'ዝጋ' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
