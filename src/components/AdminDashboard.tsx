import React, { useState, useEffect } from 'react';
import { Users, BarChart3, HelpCircle, Search, Filter, Trash2, Plus, ArrowLeft, RefreshCw, CheckCircle2, XCircle, ShieldCheck, Lock, Eye, EyeOff, CreditCard, Check, X, Building2, Smartphone, KeyRound, Palette, Upload, Image as ImageIcon, FileText, Sparkles, MapPin, Phone, Mail, Send, Save, RotateCcw, Type, Globe } from 'lucide-react';
import { ExamResult, AdminStats, Question, Language, ExamCategory, PaymentTransaction, PaymentMethod, SiteSettings } from '../types';
import { fetchAdminResults, fetchAdminStats, fetchAdminQuestions, createAdminQuestion, deleteAdminQuestion, verifyAdminPassword, fetchAdminPayments, updateAdminPaymentStatus, changeAdminPassword, fetchSiteSettings, updateSiteSettings, DEFAULT_SITE_SETTINGS } from '../services/api';

interface AdminDashboardProps {
  language: Language;
  onClose: () => void;
  siteSettings?: SiteSettings;
  onSettingsUpdated?: (newSettings: SiteSettings) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ language, onClose, siteSettings, onSettingsUpdated }) => {
  // Password Lock State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isVerifyingPassword, setIsVerifyingPassword] = useState<boolean>(false);

  // Active Tab
  const [activeTab, setActiveTab] = useState<'results' | 'analytics' | 'questions' | 'payments' | 'security' | 'settings'>('results');

  // Site Settings Form state
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(siteSettings || DEFAULT_SITE_SETTINGS);
  const [settingsMsg, setSettingsMsg] = useState<{ text: string; isError: boolean } | null>(null);
  const [isSavingSettings, setIsSavingSettings] = useState(false);

  useEffect(() => {
    if (siteSettings) {
      setSettingsForm(siteSettings);
    }
  }, [siteSettings]);

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setSettingsMsg({
        text: language === 'am' ? 'የሎጎ ምስል መጠን ከ 2MB መብለጥ የለበትም።' : 'Logo image file size should not exceed 2MB.',
        isError: true
      });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setSettingsForm(prev => ({ ...prev, logoUrl: base64 }));
      setSettingsMsg({
        text: language === 'am' ? 'የሎጎ ምስል ተመርጧል! ለማስቀመጥ "ለውጦችን አስቀምጥ" ቁልፍን ይጫኑ።' : 'Logo image loaded! Click "Save Settings" to persist.',
        isError: false
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingSettings(true);
    setSettingsMsg(null);

    try {
      const res = await updateSiteSettings(settingsForm);
      if (res.success && res.settings) {
        setSettingsForm(res.settings);
        if (onSettingsUpdated) {
          onSettingsUpdated(res.settings);
        }
        setSettingsMsg({
          text: language === 'am' ? 'የብራንዲንግ እና የጽሁፍ ለውጦች በዳታቤዝ ተቀምጠዋል!' : 'Site settings and branding successfully updated in database!',
          isError: false
        });
      } else {
        setSettingsMsg({
          text: res.message || 'Failed to save settings.',
          isError: true
        });
      }
    } catch (err) {
      setSettingsMsg({
        text: language === 'am' ? 'የኔትወርክ ስህተት አጋጥሟል።' : 'Network error saving settings.',
        isError: true
      });
    } finally {
      setIsSavingSettings(false);
    }
  };

  const handleResetSettings = () => {
    setSettingsForm(DEFAULT_SITE_SETTINGS);
    setSettingsMsg({
      text: language === 'am' ? 'ነባሪ የፋብሪካ ቅንብሮች ተመልሰዋል። ለማስቀመጥ "ለውጦችን አስቀምጥ" ቁልፍን ይጫኑ።' : 'Default settings restored. Click "Save Settings" to persist.',
      isError: false
    });
  };

  // Password Change Form state
  const [currPass, setCurrPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confPass, setConfPass] = useState('');
  const [passMsg, setPassMsg] = useState<{ text: string; isError: boolean } | null>(null);
  const [isUpdatingPass, setIsUpdatingPass] = useState(false);

  // Search & Filter state for results
  const [searchResults, setSearchResults] = useState<ExamResult[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loadingResults, setLoadingResults] = useState(false);

  // Analytics state
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loadingStats, setLoadingStats] = useState(false);

  // Question CRUD state
  const [questionsList, setQuestionsList] = useState<Question[]>([]);
  const [showAddQuestionModal, setShowAddQuestionModal] = useState(false);
  const [newQAm, setNewQAm] = useState('');
  const [newQEn, setNewQEn] = useState('');
  const [newOptAm, setNewOptAm] = useState(['', '', '', '']);
  const [newOptEn, setNewOptEn] = useState(['', '', '', '']);
  const [newCorrectIdx, setNewCorrectIdx] = useState(0);
  const [newCategory, setNewCategory] = useState<ExamCategory>('mechanics');
  const [newExplAm, setNewExplAm] = useState('');
  const [newExplEn, setNewExplEn] = useState('');

  // Payments State
  const [paymentsList, setPaymentsList] = useState<PaymentTransaction[]>([]);
  const [paymentSearch, setPaymentSearch] = useState('');
  const [paymentMethodFilter, setPaymentMethodFilter] = useState<string>('');
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string>('');
  const [loadingPayments, setLoadingPayments] = useState(false);
  const [viewingReceiptImage, setViewingReceiptImage] = useState<{ url: string; name: string } | null>(null);

  // Check Password
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim()) return;

    setIsVerifyingPassword(true);
    setPasswordError(null);

    const ok = await verifyAdminPassword(passwordInput.trim());
    setIsVerifyingPassword(false);

    if (ok) {
      setIsAuthenticated(true);
    } else {
      setPasswordError(language === 'am' ? 'ያልተፈቀደ የይለፍ ቃል! (Default: admin123)' : 'Incorrect password! (Default: admin123)');
    }
  };

  // Load results
  const loadResults = async () => {
    setLoadingResults(true);
    try {
      const data = await fetchAdminResults(searchTerm, categoryFilter, statusFilter);
      setSearchResults(data);
    } catch (err) {
      console.error('Error fetching admin results:', err);
    } finally {
      setLoadingResults(false);
    }
  };

  // Load stats
  const loadStats = async () => {
    setLoadingStats(true);
    try {
      const data = await fetchAdminStats();
      setStats(data);
    } catch (err) {
      console.error('Error fetching admin stats:', err);
    } finally {
      setLoadingStats(false);
    }
  };

  // Load questions
  const loadQuestions = async () => {
    try {
      const data = await fetchAdminQuestions();
      setQuestionsList(data);
    } catch (err) {
      console.error('Error fetching admin questions:', err);
    }
  };

  // Load payments
  const loadPayments = async () => {
    setLoadingPayments(true);
    try {
      const data = await fetchAdminPayments(paymentSearch, paymentMethodFilter, paymentStatusFilter);
      setPaymentsList(data);
    } catch (err) {
      console.error('Error fetching admin payments:', err);
    } finally {
      setLoadingPayments(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    if (activeTab === 'results') loadResults();
    if (activeTab === 'analytics') loadStats();
    if (activeTab === 'questions') loadQuestions();
    if (activeTab === 'payments') loadPayments();
  }, [isAuthenticated, activeTab, categoryFilter, statusFilter, paymentMethodFilter, paymentStatusFilter]);

  // Handle Add Question
  const handleAddQuestionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQAm.trim() || newOptAm.some(o => !o.trim())) return;

    try {
      const created = await createAdminQuestion({
        id: `q-${Date.now()}`,
        category: newCategory,
        questionAm: newQAm,
        questionEn: newQEn || newQAm,
        optionsAm: newOptAm,
        optionsEn: newOptEn.some(e => e.trim()) ? newOptEn : newOptAm,
        correctAnswerIndex: newCorrectIdx,
        explanationAm: newExplAm || 'ምንም ተጨማሪ ማብራሪያ የለም።',
        explanationEn: newExplEn || 'No additional explanation.'
      });

      setQuestionsList(prev => [created, ...prev]);
      setShowAddQuestionModal(false);
      setNewQAm('');
      setNewQEn('');
      setNewOptAm(['', '', '', '']);
      setNewOptEn(['', '', '', '']);
      setNewExplAm('');
      setNewExplEn('');
    } catch (err) {
      console.error('Failed to create question:', err);
    }
  };

  // Delete Question
  const handleDeleteQuestion = async (id: string) => {
    if (!confirm('ይህንን ጥያቄ ለመሰረዝ እርግጠኛ ነዎት?')) return;
    const ok = await deleteAdminQuestion(id);
    if (ok) {
      setQuestionsList(prev => prev.filter(q => q.id !== id));
    }
  };

  // Verify/Reject Payment
  const handlePaymentAction = async (id: string, status: 'VERIFIED' | 'REJECTED') => {
    const ok = await updateAdminPaymentStatus(id, status);
    if (ok) {
      setPaymentsList(prev => prev.map(p => p.id === id ? { ...p, status, verifiedDate: new Date().toISOString() } : p));
    }
  };

  // Change Admin Password
  const handleChangePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currPass.trim() || !newPass.trim()) return;

    if (newPass.trim() !== confPass.trim()) {
      setPassMsg({
        text: language === 'am' ? 'አዲሱ የይለፍ ቃል እና ማረጋገጫው አይመሳሰሉም!' : 'New password and confirmation do not match!',
        isError: true
      });
      return;
    }

    setIsUpdatingPass(true);
    setPassMsg(null);

    const res = await changeAdminPassword(currPass.trim(), newPass.trim());
    setIsUpdatingPass(false);

    if (res.success) {
      setPassMsg({ text: res.message, isError: false });
      setCurrPass('');
      setNewPass('');
      setConfPass('');
    } else {
      setPassMsg({ text: res.message, isError: true });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto font-sans">
      
      {/* LOCKED PASSWORD SCREEN */}
      {!isAuthenticated ? (
        <div className="bg-[#111111] border border-white/10 rounded-3xl w-full max-w-md p-8 text-white shadow-2xl space-y-6 relative overflow-hidden my-auto">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#DC2626]/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#DC2626] flex items-center justify-center text-white font-black text-xl shadow-lg shadow-red-900/50">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#DC2626]">SECURITY ACCESS</span>
                <h3 className="text-xl font-black text-white">DriveEthio Admin Portal</h3>
              </div>
            </div>

            <button onClick={onClose} className="text-gray-400 hover:text-white p-2">✕</button>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300">
                {language === 'am' ? 'የአድሚን ይለፍ ቃል ያስገቡ (Admin Password)' : 'Enter Admin Password'}
              </label>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="admin123"
                  className="w-full bg-black border border-white/10 rounded-2xl p-4 pr-12 text-sm font-mono text-white focus:outline-none focus:border-[#DC2626] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {passwordError && (
                <p className="text-xs font-bold text-red-400 bg-red-950/60 p-3 rounded-xl border border-red-800/50">
                  {passwordError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isVerifyingPassword}
              className="w-full py-4 rounded-full bg-[#DC2626] hover:bg-red-700 text-white font-black uppercase text-xs tracking-widest transition-all shadow-xl shadow-red-950/50 flex items-center justify-center gap-2"
            >
              {isVerifyingPassword ? (
                <span>በማረጋገጥ ላይ...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>{language === 'am' ? 'ፖርታሉን ክፈት (Unlock Portal)' : 'Unlock Admin Portal'}</span>
                </>
              )}
            </button>
          </form>

          <div className="pt-2 text-center text-[11px] text-gray-500 font-mono">
            <span>Default Password: </span>
            <span className="text-[#DC2626] font-bold">admin123</span>
          </div>
        </div>
      ) : (

        /* UNLOCKED BENTO DASHBOARD */
        <div className="bg-[#111111] border border-white/10 rounded-3xl w-full max-w-6xl text-white shadow-2xl overflow-hidden my-auto max-h-[95vh] flex flex-col">
          
          {/* Admin Header */}
          <div className="p-4 sm:p-6 bg-black border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 transition-all"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#DC2626]">SYSTEM DB CONTROLLER</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                    AUTHENTICATED
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-[#DC2626]" />
                  <span>DriveEthio Admin Portal</span>
                </h2>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex bg-black p-1.5 rounded-2xl border border-white/10 text-xs font-bold overflow-x-auto">
              <button
                onClick={() => setActiveTab('results')}
                className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all shrink-0 ${
                  activeTab === 'results' ? 'bg-[#DC2626] text-white shadow-lg' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>ተፈታኞች (Results)</span>
              </button>

              <button
                onClick={() => setActiveTab('payments')}
                className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all shrink-0 ${
                  activeTab === 'payments' ? 'bg-[#DC2626] text-white shadow-lg' : 'text-gray-400 hover:text-white'
                }`}
              >
                <CreditCard className="w-4 h-4 text-emerald-400" />
                <span>ክፍያዎች (Payments)</span>
              </button>

              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all shrink-0 ${
                  activeTab === 'analytics' ? 'bg-[#DC2626] text-white shadow-lg' : 'text-gray-400 hover:text-white'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>አናሊቲክስ (Analytics)</span>
              </button>

              <button
                onClick={() => setActiveTab('questions')}
                className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all shrink-0 ${
                  activeTab === 'questions' ? 'bg-[#DC2626] text-white shadow-lg' : 'text-gray-400 hover:text-white'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>ጥያቄዎች (Questions)</span>
              </button>

              <button
                onClick={() => setActiveTab('security')}
                className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all shrink-0 ${
                  activeTab === 'security' ? 'bg-[#DC2626] text-white shadow-lg' : 'text-gray-400 hover:text-white'
                }`}
              >
                <KeyRound className="w-4 h-4 text-amber-400" />
                <span>ይለፍ ቃል (Password)</span>
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all shrink-0 ${
                  activeTab === 'settings' ? 'bg-[#DC2626] text-white shadow-lg' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Palette className="w-4 h-4 text-emerald-400" />
                <span>ብራንዲንግና ጽሁፍ (Settings)</span>
              </button>
            </div>

          </div>

          {/* TAB 1: USER EXAM RESULTS */}
          {activeTab === 'results' && (
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              {/* Search & Filter Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-black p-4 rounded-2xl border border-white/10">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="በስም ወይም በስልክ ይፈልጉ..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#111111] border border-white/10 text-white text-xs focus:outline-none focus:border-[#DC2626]"
                  />
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-[#111111] border border-white/10 text-xs text-gray-200"
                  >
                    <option value="">ሁሉም ዘርፎች (All Categories)</option>
                    <option value="mechanics">Mechanics</option>
                    <option value="signs">Road Signs</option>
                    <option value="safety">Road Safety</option>
                    <option value="final">Final Exam</option>
                  </select>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-[#111111] border border-white/10 text-xs text-gray-200"
                  >
                    <option value="">ሁሉም ውጤት (All Status)</option>
                    <option value="PASS">PASS (ያለፉ)</option>
                    <option value="FAIL">FAIL (የወደቁ)</option>
                  </select>

                  <button
                    onClick={loadResults}
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 transition-all shrink-0 border border-white/10"
                    title="Refresh Results"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Results Table */}
              {loadingResults ? (
                <div className="py-12 text-center text-gray-400 text-sm font-mono">ውጤቶች በመጫን ላይ ናቸው...</div>
              ) : searchResults.length === 0 ? (
                <div className="py-16 text-center text-gray-400 text-sm bg-black rounded-2xl border border-white/10">
                  ምንም አይነት የተፈታኝ ውጤት አልተገኘም። (No candidate results found.)
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black">
                  <table className="w-full text-left text-xs text-gray-300">
                    <thead className="bg-[#161616] text-gray-400 uppercase text-[10px] border-b border-white/10 font-mono font-bold">
                      <tr>
                        <th className="p-4">ተፈታኝ Candidate</th>
                        <th className="p-4">ስልክ Phone</th>
                        <th className="p-4">ዘርፍ Category</th>
                        <th className="p-4">ውጤት Score</th>
                        <th className="p-4">ሁኔታ Status</th>
                        <th className="p-4">ቀን Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {searchResults.map((res) => (
                        <tr key={res.id} className="hover:bg-white/5 transition-colors">
                          <td className="p-4 font-bold text-white">{res.fullName}</td>
                          <td className="p-4 text-gray-400 font-mono">{res.phoneNumber}</td>
                          <td className="p-4 uppercase font-semibold text-amber-400 font-mono text-[11px]">{res.examCategory}</td>
                          <td className="p-4 font-bold text-white">{res.score} / {res.totalQuestions} ({res.percentage}%)</td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-black uppercase inline-flex items-center gap-1 ${
                              res.status === 'PASS' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
                            }`}>
                              {res.status === 'PASS' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                              {res.status}
                            </span>
                          </td>
                          <td className="p-4 text-gray-500 font-mono text-[11px]">{new Date(res.submissionDate).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PAYMENT TRANSACTIONS APPROVAL */}
          {activeTab === 'payments' && (
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              {/* Payment Filter Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-black p-4 rounded-2xl border border-white/10">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={paymentSearch}
                    onChange={(e) => setPaymentSearch(e.target.value)}
                    placeholder="በትራንስአክሽን ቁጥር ወይም ስም ይፈልጉ..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#111111] border border-white/10 text-white text-xs focus:outline-none focus:border-[#DC2626]"
                  />
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <select
                    value={paymentMethodFilter}
                    onChange={(e) => setPaymentMethodFilter(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-[#111111] border border-white/10 text-xs text-gray-200"
                  >
                    <option value="">ሁሉም ክፍያዎች (All Providers)</option>
                    <option value="CBE">CBE Mobile Banking</option>
                    <option value="TeleBirr">TeleBirr Mobile Pay</option>
                  </select>

                  <select
                    value={paymentStatusFilter}
                    onChange={(e) => setPaymentStatusFilter(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-[#111111] border border-white/10 text-xs text-gray-200"
                  >
                    <option value="">ሁሉም ሁኔታ (All Status)</option>
                    <option value="PENDING">PENDING (ያልተረጋገጡ)</option>
                    <option value="VERIFIED">VERIFIED (የጸደቁ)</option>
                    <option value="REJECTED">REJECTED (የተሰረዙ)</option>
                  </select>

                  <button
                    onClick={loadPayments}
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 transition-all shrink-0 border border-white/10"
                    title="Refresh Payments"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Payments List */}
              {loadingPayments ? (
                <div className="py-12 text-center text-gray-400 text-sm font-mono">የክፍያ መረጃዎች በመጫን ላይ ናቸው...</div>
              ) : paymentsList.length === 0 ? (
                <div className="py-16 text-center text-gray-400 text-sm bg-black rounded-2xl border border-white/10">
                  ምንም አይነት የክፍያ መረጃ አልተገኘም። (No payment records found.)
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black">
                  <table className="w-full text-left text-xs text-gray-300">
                    <thead className="bg-[#161616] text-gray-400 uppercase text-[10px] border-b border-white/10 font-mono font-bold">
                      <tr>
                        <th className="p-4">ተፈታኝ Candidate</th>
                        <th className="p-4">ስልክ Phone</th>
                        <th className="p-4">ክፍያ ዘዴ Method</th>
                        <th className="p-4">REF ID</th>
                        <th className="p-4">መጠን Amount</th>
                        <th className="p-4">ደረሰኝ Receipt</th>
                        <th className="p-4">ሁኔታ Status</th>
                        <th className="p-4">ቀን Date</th>
                        <th className="p-4 text-right">እርምጃ Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {paymentsList.map((pay) => (
                        <tr key={pay.id} className="hover:bg-white/5 transition-colors">
                          <td className="p-4 font-bold text-white">{pay.fullName}</td>
                          <td className="p-4 text-gray-400 font-mono">{pay.phoneNumber}</td>
                          <td className="p-4 font-mono text-[11px]">
                            {pay.paymentMethod === 'CBE' ? (
                              <span className="px-2 py-0.5 rounded bg-purple-900/40 text-purple-300 border border-purple-700/50 font-bold inline-flex items-center gap-1">
                                <Building2 className="w-3 h-3" /> CBE Mobile
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded bg-sky-950 text-sky-400 border border-sky-600/40 font-bold inline-flex items-center gap-1">
                                <Smartphone className="w-3 h-3" /> TeleBirr
                              </span>
                            )}
                          </td>
                          <td className="p-4 font-mono font-bold text-[#DC2626] text-xs">{pay.transactionRef}</td>
                          <td className="p-4 font-mono font-bold text-emerald-400">{pay.amount} {pay.currency}</td>
                          <td className="p-4">
                            {pay.screenshotUrl ? (
                              <button
                                onClick={() => setViewingReceiptImage({ url: pay.screenshotUrl!, name: pay.fullName })}
                                className="group/rec flex items-center gap-2 px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-600/40 hover:border-emerald-400 text-emerald-400 hover:text-emerald-300 transition-all font-mono text-[11px]"
                              >
                                <div className="w-6 h-6 rounded overflow-hidden bg-black shrink-0 border border-emerald-600/50">
                                  <img src={pay.screenshotUrl} alt="Receipt" className="w-full h-full object-cover" />
                                </div>
                                <span className="underline group-hover/rec:text-white">View QR / Proof</span>
                              </button>
                            ) : (
                              <span className="text-gray-600 font-mono text-[10px]">No file</span>
                            )}
                          </td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
                              pay.status === 'VERIFIED' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                              pay.status === 'REJECTED' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                              'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            }`}>
                              {pay.status}
                            </span>
                          </td>
                          <td className="p-4 text-gray-500 font-mono text-[11px]">{new Date(pay.submissionDate).toLocaleString()}</td>
                          <td className="p-4 text-right space-x-2">
                            {pay.status !== 'VERIFIED' && (
                              <button
                                onClick={() => handlePaymentAction(pay.id, 'VERIFIED')}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] uppercase tracking-wider transition-all inline-flex items-center gap-1"
                              >
                                <Check className="w-3 h-3" /> አፅድቅ (Approve)
                              </button>
                            )}
                            {pay.status !== 'REJECTED' && (
                              <button
                                onClick={() => handlePaymentAction(pay.id, 'REJECTED')}
                                className="px-3 py-1.5 rounded-lg bg-red-950 hover:bg-red-900 border border-red-700 text-red-400 font-bold text-[10px] uppercase tracking-wider transition-all inline-flex items-center gap-1"
                              >
                                <X className="w-3 h-3" /> ሰርዝ (Reject)
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Lightbox for Payment Receipt Screenshot */}
              {viewingReceiptImage && (
                <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
                  <div className="bg-[#161616] border border-white/20 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl relative">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div>
                        <h4 className="font-bold text-white text-base flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>የክፍያ ደረሰኝ ማስረጃ (Payment Proof Screenshot)</span>
                        </h4>
                        <p className="text-xs text-gray-400 font-mono">ተፈታኝ: {viewingReceiptImage.name}</p>
                      </div>
                      <button
                        onClick={() => setViewingReceiptImage(null)}
                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-300 hover:text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="rounded-2xl overflow-hidden bg-black border border-white/10 max-h-[65vh] flex items-center justify-center">
                      <img
                        src={viewingReceiptImage.url}
                        alt="Payment Receipt Large"
                        className="max-h-[65vh] max-w-full object-contain"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                      <a
                        href={viewingReceiptImage.url}
                        download={`payment_receipt_${viewingReceiptImage.name.replace(/\s+/g, '_')}.png`}
                        className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center gap-2"
                      >
                        Download Image
                      </a>
                      <button
                        onClick={() => setViewingReceiptImage(null)}
                        className="px-5 py-2 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white text-xs font-bold transition-all"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SYSTEM ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {loadingStats || !stats ? (
                <div className="py-12 text-center text-gray-400 text-sm font-mono">አናሊቲክስ በመጫን ላይ ነው...</div>
              ) : (
                <>
                  {/* Stats Bento Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="p-5 rounded-2xl bg-black border border-white/10">
                      <p className="text-[10px] font-mono text-gray-400 uppercase font-bold tracking-widest">ጠቅላላ የተወሰዱ ፈተናዎች</p>
                      <p className="text-3xl font-black text-white mt-1">{stats.totalExamsTaken}</p>
                    </div>
                    <div className="p-5 rounded-2xl bg-black border border-white/10">
                      <p className="text-[10px] font-mono text-gray-400 uppercase font-bold tracking-widest">ያለፉ ተፈታኞች (PASS)</p>
                      <p className="text-3xl font-black text-emerald-400 mt-1">{stats.passCount}</p>
                    </div>
                    <div className="p-5 rounded-2xl bg-black border border-white/10">
                      <p className="text-[10px] font-mono text-gray-400 uppercase font-bold tracking-widest">የወደቁ ተፈታኞች (FAIL)</p>
                      <p className="text-3xl font-black text-red-400 mt-1">{stats.failCount}</p>
                    </div>
                    <div className="p-5 rounded-2xl bg-black border border-white/10">
                      <p className="text-[10px] font-mono text-gray-400 uppercase font-bold tracking-widest">የማለፍ ፐርሰንት (PASS RATE)</p>
                      <p className="text-3xl font-black text-amber-400 mt-1">{stats.overallPassRate}%</p>
                    </div>
                  </div>

                  {/* Category Performance Breakdown */}
                  <div className="p-6 rounded-3xl bg-black border border-white/10 space-y-4">
                    <h3 className="font-bold text-white text-base">የዘርፎች ማለፍ እና አማካይ ውጤት (Category Breakdown)</h3>
                    
                    <div className="space-y-4">
                      {Object.keys(stats.categoryStats).map((catKey) => {
                        const item = stats.categoryStats[catKey as ExamCategory];
                        if (!item) return null;
                        return (
                          <div key={catKey} className="space-y-1.5 text-xs">
                            <div className="flex justify-between font-mono font-bold text-gray-300">
                              <span className="uppercase text-amber-400">{catKey}</span>
                              <span>{item.count} ፈተናዎች | አማካይ፡ {item.avgScore}% | የማለፍ፡ {item.passRate}%</span>
                            </div>
                            <div className="w-full bg-[#111111] h-3 rounded-full overflow-hidden p-0.5 border border-white/10">
                              <div className="bg-[#DC2626] h-full rounded-full transition-all" style={{ width: `${item.passRate}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 4: QUESTION BANK MANAGER */}
          {activeTab === 'questions' && (
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-white">የጥያቄዎች ማከማቻ ባንክ ({questionsList.length} ጥያቄዎች)</h3>
                <button
                  onClick={() => setShowAddQuestionModal(true)}
                  className="px-4 py-2.5 bg-[#DC2626] hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition-all shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>አዲስ ጥያቄ ጨምር (Add Question)</span>
                </button>
              </div>

              <div className="space-y-3">
                {questionsList.map((q) => (
                  <div key={q.id} className="p-4 rounded-2xl bg-black border border-white/10 flex items-start justify-between gap-4">
                    <div className="space-y-1 text-xs">
                      <span className="px-2 py-0.5 rounded bg-[#DC2626]/20 text-[#DC2626] border border-[#DC2626]/40 font-mono font-bold uppercase text-[10px]">
                        {q.category}
                      </span>
                      <h4 className="font-bold text-sm text-white mt-1">{q.questionAm}</h4>
                      <p className="text-gray-400 italic text-[11px]">{q.questionEn}</p>
                      <p className="text-emerald-400 font-semibold pt-1">
                        ትክክለኛ መልስ፡ {['A', 'B', 'C', 'D'][q.correctAnswerIndex]}. {q.optionsAm[q.correctAnswerIndex]}
                      </p>
                    </div>

                    <button
                      onClick={() => handleDeleteQuestion(q.id)}
                      className="p-2 rounded-xl bg-red-950/60 hover:bg-red-800 text-red-400 hover:text-white transition-all shrink-0 border border-red-800/40"
                      title="Delete Question"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: ADMIN PASSWORD CHANGE */}
          {activeTab === 'security' && (
            <div className="p-6 overflow-y-auto space-y-6 flex-1 max-w-2xl mx-auto w-full">
              <div className="p-6 rounded-3xl bg-black border border-white/10 space-y-6 shadow-2xl">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#DC2626]/20 border border-[#DC2626] text-[#DC2626] flex items-center justify-center">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-white">
                      {language === 'am' ? 'የአድሚን ይለፍ ቃል መቀየሪያ' : 'Change Admin Password'}
                    </h3>
                    <p className="text-xs text-gray-400">
                      {language === 'am' ? 'በሲስተም ዳታቤዝ ውስጥ የሚቀመጠውን የአድሚን ፓስወርድ እዚህ መቀየር ይችላሉ።' : 'Update persistent admin security password stored in backend JSON database.'}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleChangePasswordSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                      {language === 'am' ? 'አሁን ያለው የይለፍ ቃል (Current Password)' : 'Current Admin Password'}
                    </label>
                    <input
                      type="password"
                      required
                      value={currPass}
                      onChange={(e) => setCurrPass(e.target.value)}
                      placeholder="••••••••"
                      className="w-full p-3.5 bg-[#111111] border border-white/10 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-[#DC2626]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                        {language === 'am' ? 'አዲስ የይለፍ ቃል (New Password)' : 'New Password'}
                      </label>
                      <input
                        type="password"
                        required
                        value={newPass}
                        onChange={(e) => setNewPass(e.target.value)}
                        placeholder="••••••••"
                        className="w-full p-3.5 bg-[#111111] border border-white/10 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-[#DC2626]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                        {language === 'am' ? 'አዲሱን የይለፍ ቃል ያረጋግጡ (Confirm New Password)' : 'Confirm New Password'}
                      </label>
                      <input
                        type="password"
                        required
                        value={confPass}
                        onChange={(e) => setConfPass(e.target.value)}
                        placeholder="••••••••"
                        className="w-full p-3.5 bg-[#111111] border border-white/10 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-[#DC2626]"
                      />
                    </div>
                  </div>

                  {passMsg && (
                    <div className={`p-4 rounded-xl border text-xs font-bold ${
                      passMsg.isError
                        ? 'bg-red-950/60 border-red-800 text-red-300'
                        : 'bg-emerald-950/60 border-emerald-800 text-emerald-300'
                    }`}>
                      {passMsg.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isUpdatingPass}
                    className="w-full py-4 rounded-full bg-[#DC2626] hover:bg-red-700 text-white font-black uppercase text-xs tracking-widest transition-all shadow-xl shadow-red-950/50 flex items-center justify-center gap-2"
                  >
                    {isUpdatingPass ? (
                      <span>በመቀየር ላይ...</span>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>{language === 'am' ? 'የይለፍ ቃሉን በዳታቤዝ ውስጥ ቀይር (Save New Password)' : 'Update Password in DB'}</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 6: SITE SETTINGS & BRANDING */}
          {activeTab === 'settings' && (
            <div className="p-6 overflow-y-auto space-y-6 flex-1 max-w-4xl mx-auto w-full">
              <form onSubmit={handleSaveSettings} className="space-y-6">
                
                {/* Header Banner */}
                <div className="p-6 rounded-3xl bg-black border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0">
                      <Palette className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-black text-xl text-white">
                        {language === 'am' ? 'የሳይት ብራንዲንግ እና የጽሁፍ ማስተካከያ' : 'Site Branding & Content Manager'}
                      </h3>
                      <p className="text-xs text-gray-400">
                        {language === 'am' 
                          ? 'የዌብሳይቱን ሎጎ፣ ስም፣ ዋና መፈክሮች፣ የአድራሻ መረጃዎች እና የማሳወቂያ ባነሮችን እዚህ ማስተካከል ይችላሉ።' 
                          : 'Customize logo, brand name, hero slogans, office address, and top alert banners stored in JSON database.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetSettings}
                      className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-bold text-gray-300 flex items-center gap-2 transition-all"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{language === 'am' ? 'ወደ ነባሪ መልስ' : 'Reset Defaults'}</span>
                    </button>

                    <button
                      type="submit"
                      disabled={isSavingSettings}
                      className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-emerald-950/50 transition-all"
                    >
                      <Save className="w-4 h-4" />
                      <span>{isSavingSettings ? 'በማስቀመጥ ላይ...' : (language === 'am' ? 'ለውጦችን አስቀምጥ' : 'Save Settings')}</span>
                    </button>
                  </div>
                </div>

                {settingsMsg && (
                  <div className={`p-4 rounded-2xl border text-xs font-bold flex items-center gap-3 ${
                    settingsMsg.isError
                      ? 'bg-red-950/60 border-red-800 text-red-300'
                      : 'bg-emerald-950/60 border-emerald-800 text-emerald-300'
                  }`}>
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>{settingsMsg.text}</span>
                  </div>
                )}

                {/* Section 1: Logo & Brand Identity */}
                <div className="p-6 rounded-3xl bg-black border border-white/10 space-y-5">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <ImageIcon className="w-5 h-5 text-emerald-400" />
                    <h4 className="font-bold text-sm text-white uppercase font-mono">
                      1. {language === 'am' ? 'የሳይቱ ሎጎ እና ስም (Logo & Brand Identity)' : 'Logo & Brand Identity'}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* Logo Preview */}
                    <div className="md:col-span-4 flex flex-col items-center justify-center p-4 rounded-2xl bg-[#111111] border border-white/10 text-center space-y-3">
                      <span className="text-[10px] font-mono text-gray-400 uppercase font-bold">Current Logo Preview</span>
                      <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-slate-700 p-2 flex items-center justify-center overflow-hidden shadow-inner">
                        {settingsForm.logoUrl ? (
                          <img src={settingsForm.logoUrl} alt="Logo" className="w-full h-full object-contain rounded-xl" />
                        ) : (
                          <div className="flex flex-col items-center justify-center text-gray-500 space-y-1">
                            <ImageIcon className="w-8 h-8 text-emerald-400" />
                            <span className="text-[9px] font-mono">Default Icon</span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col w-full gap-2 pt-1">
                        <label className="cursor-pointer px-3 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold font-mono flex items-center justify-center gap-2 transition-all">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{language === 'am' ? 'የሎጎ ምስል ስቀል (Upload Image)' : 'Upload Logo Image'}</span>
                          <input type="file" accept="image/*" onChange={handleLogoFileChange} className="hidden" />
                        </label>

                        {settingsForm.logoUrl && (
                          <button
                            type="button"
                            onClick={() => setSettingsForm(prev => ({ ...prev, logoUrl: '' }))}
                            className="px-3 py-1.5 rounded-xl bg-red-950/40 hover:bg-red-900/40 border border-red-800/40 text-red-300 text-[11px] font-mono font-bold transition-all"
                          >
                            {language === 'am' ? 'የተሰቀለውን ሎጎ አጥፋ (Remove Custom Logo)' : 'Remove Custom Logo'}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Site Title & Badge */}
                    <div className="md:col-span-8 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                            {language === 'am' ? 'የሳይት ስም (Site Name)' : 'Site Name'}
                          </label>
                          <input
                            type="text"
                            required
                            value={settingsForm.siteName}
                            onChange={(e) => setSettingsForm({ ...settingsForm, siteName: e.target.value })}
                            placeholder="DriveEthio"
                            className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-sm font-bold text-white focus:outline-none focus:border-emerald-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                            {language === 'am' ? 'ባጅ / ዓመተ ምህረት (Badge / Year)' : 'Badge / Highlight'}
                          </label>
                          <input
                            type="text"
                            value={settingsForm.siteNameHighlight}
                            onChange={(e) => setSettingsForm({ ...settingsForm, siteNameHighlight: e.target.value })}
                            placeholder="2026"
                            className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-sm font-bold text-emerald-400 focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                            {language === 'am' ? 'አጭር መፈክር (በአማርኛ)' : 'Tagline (Amharic)'}
                          </label>
                          <input
                            type="text"
                            value={settingsForm.taglineAm}
                            onChange={(e) => setSettingsForm({ ...settingsForm, taglineAm: e.target.value })}
                            placeholder="የመንጃ ፈቃድ መማሪያና መፈተኛ"
                            className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                            {language === 'am' ? 'አጭር መፈክር (በእንግሊዝኛ)' : 'Tagline (English)'}
                          </label>
                          <input
                            type="text"
                            value={settingsForm.taglineEn}
                            onChange={(e) => setSettingsForm({ ...settingsForm, taglineEn: e.target.value })}
                            placeholder="Driving Licensing Portal"
                            className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2: Hero Main Headline & Subtitle */}
                <div className="p-6 rounded-3xl bg-black border border-white/10 space-y-5">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <Type className="w-5 h-5 text-emerald-400" />
                    <h4 className="font-bold text-sm text-white uppercase font-mono">
                      2. {language === 'am' ? 'የዋና ገፅ ርዕስና መግለጫ (Hero Title & Slogan)' : 'Hero Main Headline & Subtitle'}
                    </h4>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                          {language === 'am' ? 'ዋና ርዕስ (በአማርኛ)' : 'Hero Title (Amharic)'}
                        </label>
                        <textarea
                          rows={2}
                          value={settingsForm.heroTitleAm}
                          onChange={(e) => setSettingsForm({ ...settingsForm, heroTitleAm: e.target.value })}
                          placeholder="የመንጃ ፈቃድ የብቃት ፈተናዎን በልበ ሙሉነት ይለፉ!"
                          className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                          {language === 'am' ? 'ዋና ርዕስ (በእንግሊዝኛ)' : 'Hero Title (English)'}
                        </label>
                        <textarea
                          rows={2}
                          value={settingsForm.heroTitleEn}
                          onChange={(e) => setSettingsForm({ ...settingsForm, heroTitleEn: e.target.value })}
                          placeholder="Pass Your Ethiopian Driving License Exam With Confidence!"
                          className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                          {language === 'am' ? 'ንኡስ መግለጫ (በአማርኛ)' : 'Hero Subtitle (Amharic)'}
                        </label>
                        <textarea
                          rows={3}
                          value={settingsForm.heroSubtitleAm}
                          onChange={(e) => setSettingsForm({ ...settingsForm, heroSubtitleAm: e.target.value })}
                          placeholder="የኢትዮጵያ መንገድና ትራንስፖርት ባለስልጣን ሕግጋትን፣ የትራፊክ ምልክቶችን..."
                          className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                          {language === 'am' ? 'ንኡስ መግለጫ (በእንግሊዝኛ)' : 'Hero Subtitle (English)'}
                        </label>
                        <textarea
                          rows={3}
                          value={settingsForm.heroSubtitleEn}
                          onChange={(e) => setSettingsForm({ ...settingsForm, heroSubtitleEn: e.target.value })}
                          placeholder="Master Ethiopian road transport regulations, traffic signs..."
                          className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 3: Announcement Alert Banner */}
                <div className="p-6 rounded-3xl bg-black border border-white/10 space-y-5">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <h4 className="font-bold text-sm text-white uppercase font-mono">
                      3. {language === 'am' ? 'የላይኛው ማሳወቂያ ባነር (Top Alert Banner)' : 'Top Announcement Banner'}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                        {language === 'am' ? 'ማሳወቂያ (በአማርኛ)' : 'Announcement (Amharic)'}
                      </label>
                      <input
                        type="text"
                        value={settingsForm.announcementAm}
                        onChange={(e) => setSettingsForm({ ...settingsForm, announcementAm: e.target.value })}
                        placeholder="📢 አዲስ የ2018 የትራፊክ ሕግ ጥያቄዎች በሲስተሙ ውስጥ ተካተዋል!"
                        className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                        {language === 'am' ? 'ማሳወቂያ (በእንግሊዝኛ)' : 'Announcement (English)'}
                      </label>
                      <input
                        type="text"
                        value={settingsForm.announcementEn}
                        onChange={(e) => setSettingsForm({ ...settingsForm, announcementEn: e.target.value })}
                        placeholder="📢 New 2026 Driving Examination Questions Included!"
                        className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 4: Office Address & Contact Information */}
                <div className="p-6 rounded-3xl bg-black border border-white/10 space-y-5">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <MapPin className="w-5 h-5 text-emerald-400" />
                    <h4 className="font-bold text-sm text-white uppercase font-mono">
                      4. {language === 'am' ? 'የአድራሻና የመገናኛ መረጃዎች (Office & Contact Details)' : 'Office & Contact Information'}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                        {language === 'am' ? 'የቢሮ አድራሻ (በአማርኛ)' : 'Office Location (Amharic)'}
                      </label>
                      <input
                        type="text"
                        value={settingsForm.officeAddressAm}
                        onChange={(e) => setSettingsForm({ ...settingsForm, officeAddressAm: e.target.value })}
                        placeholder="ደሴ፣ ኢትዮጵያ"
                        className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-sm font-bold text-emerald-300 focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-gray-300 uppercase">
                        {language === 'am' ? 'የቢሮ አድራሻ (በእንግሊዝኛ)' : 'Office Location (English)'}
                      </label>
                      <input
                        type="text"
                        value={settingsForm.officeAddressEn}
                        onChange={(e) => setSettingsForm({ ...settingsForm, officeAddressEn: e.target.value })}
                        placeholder="Dessie, Ethiopia"
                        className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-gray-300 uppercase flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{language === 'am' ? 'የስልክ ቁጥሮች' : 'Phone Numbers'}</span>
                      </label>
                      <input
                        type="text"
                        value={settingsForm.phoneNumbers}
                        onChange={(e) => setSettingsForm({ ...settingsForm, phoneNumbers: e.target.value })}
                        placeholder="0967474727 / +251 967 47 47 27"
                        className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-gray-300 uppercase flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{language === 'am' ? 'የኢሜይል አድራሻ' : 'Support Email'}</span>
                      </label>
                      <input
                        type="email"
                        value={settingsForm.supportEmail}
                        onChange={(e) => setSettingsForm({ ...settingsForm, supportEmail: e.target.value })}
                        placeholder="yohanneskidus777@gmail.com"
                        className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-gray-300 uppercase flex items-center gap-1">
                        <Send className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{language === 'am' ? 'ቴሌግራም አድራሻ' : 'Telegram Handle'}</span>
                      </label>
                      <input
                        type="text"
                        value={settingsForm.telegramHandle}
                        onChange={(e) => setSettingsForm({ ...settingsForm, telegramHandle: e.target.value })}
                        placeholder="@DriveEthioSupport"
                        className="w-full p-3 bg-[#111111] border border-white/10 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Bar */}
                <div className="p-6 rounded-3xl bg-black border border-white/10 flex items-center justify-between gap-4">
                  <div className="text-xs font-mono text-gray-400">
                    {language === 'am' ? 'ማስታወሻ: የተቀየሩት መረጃዎች በሙሉ በ backend /data/db.json ፋይል ውስጥ በቋሚነት ይቀመጣሉ።' : 'Note: Changes persist permanently in server backend database.'}
                  </div>

                  <button
                    type="submit"
                    disabled={isSavingSettings}
                    className="px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase text-xs tracking-widest transition-all shadow-xl shadow-emerald-950/50 flex items-center justify-center gap-2 shrink-0"
                  >
                    <Save className="w-4 h-4" />
                    <span>{isSavingSettings ? 'በማስቀመጥ ላይ...' : (language === 'am' ? 'ለውጦችን በዳታቤዝ አስቀምጥ' : 'Save Settings to DB')}</span>
                  </button>
                </div>

              </form>
            </div>
          )}


          {/* ADD QUESTION MODAL */}
          {showAddQuestionModal && (
            <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
              <div className="bg-[#111111] border border-white/10 rounded-3xl max-w-xl w-full p-6 text-white space-y-4 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="font-bold text-base">አዲስ የፈተና ጥያቄ መፍጠሪያ</h3>
                  <button onClick={() => setShowAddQuestionModal(false)} className="text-gray-400 hover:text-white font-bold">✕</button>
                </div>

                <form onSubmit={handleAddQuestionSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-gray-300 mb-1">የጥያቄው ዘርፍ (Category)</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as ExamCategory)}
                      className="w-full p-3 rounded-xl bg-black border border-white/10 text-white"
                    >
                      <option value="mechanics">Mechanics (ቴክኒክና መካኒክስ)</option>
                      <option value="signs">Road Signs (የመንገድ ምልክቶች)</option>
                      <option value="safety">Road Safety (የትራፊክ ደህንነት)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-300 mb-1">ጥያቄ በአማርኛ (Question in Amharic)</label>
                    <textarea
                      required
                      value={newQAm}
                      onChange={(e) => setNewQAm(e.target.value)}
                      rows={2}
                      className="w-full p-3 rounded-xl bg-black border border-white/10 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block font-bold text-gray-300">አማራጮች (Options A-D in Amharic)</label>
                    {newOptAm.map((opt, i) => (
                      <input
                        key={i}
                        type="text"
                        required
                        value={opt}
                        onChange={(e) => {
                          const copy = [...newOptAm];
                          copy[i] = e.target.value;
                          setNewOptAm(copy);
                        }}
                        placeholder={`አማራጭ ${['A', 'B', 'C', 'D'][i]}`}
                        className="w-full p-2.5 rounded-xl bg-black border border-white/10 text-white mb-1"
                      />
                    ))}
                  </div>

                  <div>
                    <label className="block font-bold text-gray-300 mb-1">ትክክለኛ መልስ Index</label>
                    <select
                      value={newCorrectIdx}
                      onChange={(e) => setNewCorrectIdx(Number(e.target.value))}
                      className="w-full p-3 rounded-xl bg-black border border-white/10 text-white"
                    >
                      <option value={0}>Option A</option>
                      <option value={1}>Option B</option>
                      <option value={2}>Option C</option>
                      <option value={3}>Option D</option>
                    </select>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddQuestionModal(false)}
                      className="w-1/2 py-3 rounded-full bg-white/10 text-gray-300 font-bold"
                    >
                      ሰርዝ (Cancel)
                    </button>
                    <button
                      type="submit"
                      className="w-1/2 py-3 rounded-full bg-[#DC2626] text-white font-bold shadow-md"
                    >
                      መዝግብ (Save)
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
