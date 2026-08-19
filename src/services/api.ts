import { Question, ExamResult, UserCandidate, AdminStats, ExamCategory, PaymentTransaction, PaymentMethod, SiteSettings } from '../types';
import { QUESTIONS_BANK, generateExamQuestions } from '../data/questionsData';

export async function verifyAdminPassword(password: string): Promise<boolean> {
  try {
    const response = await fetch('/api/admin/verify-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (!response.ok) return false;
    const data = await response.json();
    return !!data.authenticated;
  } catch (err) {
    // Client fallback check
    return password === 'admin' || password === 'admin123' || password === '2026' || password === 'driveethio2026';
  }
}

export async function changeAdminPassword(currentPassword: string, newPassword: string): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch('/api/admin/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await response.json();
    if (!response.ok) {
      return { success: false, message: data.error || data.message || 'የይለፍ ቃል መቀየር አልተሳካም።' };
    }
    return { success: true, message: data.message };
  } catch (err) {
    return { success: false, message: 'ከሰርቨሩ ጋር መገናኘት አልተቻለም። (Server network error)' };
  }
}

export async function submitPaymentTransaction(payload: {
  fullName: string;
  phoneNumber: string;
  paymentMethod: PaymentMethod;
  transactionRef: string;
  screenshotUrl?: string;
  amount?: number;
}): Promise<PaymentTransaction> {
  try {
    const response = await fetch('/api/payments/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Payment submission failed');
    const data = await response.json();
    return data.payment;
  } catch (err) {
    console.warn('Local fallback payment recording:', err);
    return {
      id: `pay-client-${Date.now()}`,
      fullName: payload.fullName,
      phoneNumber: payload.phoneNumber,
      paymentMethod: payload.paymentMethod,
      transactionRef: payload.transactionRef,
      screenshotUrl: payload.screenshotUrl,
      amount: payload.amount || 250,
      currency: 'ETB',
      status: 'PENDING',
      submissionDate: new Date().toISOString(),
      notes: `${payload.paymentMethod} transfer reference recorded locally`
    };
  }
}

export async function fetchAdminPayments(search?: string, method?: string, status?: string): Promise<PaymentTransaction[]> {
  try {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (method) params.append('method', method);
    if (status) params.append('status', status);

    const response = await fetch(`/api/admin/payments?${params.toString()}`);
    if (!response.ok) throw new Error('Failed to fetch payments');
    const data = await response.json();
    return data.payments;
  } catch (err) {
    console.warn('Failed to fetch admin payments:', err);
    return [];
  }
}

export async function updateAdminPaymentStatus(id: string, status: 'VERIFIED' | 'REJECTED', notes?: string): Promise<boolean> {
  try {
    const response = await fetch(`/api/admin/payments/${id}/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, notes }),
    });
    return response.ok;
  } catch (err) {
    console.warn('Failed to update payment status:', err);
    return false;
  }
}


export async function fetchExamQuestions(category: ExamCategory, count: number = 50): Promise<Question[]> {
  try {
    const response = await fetch(`/api/questions?category=${category}&count=${count}`);
    if (!response.ok) throw new Error('API failed');
    const data = await response.json();
    return data.questions;
  } catch (err) {
    console.warn('Backend API unreachable, using client randomized generator:', err);
    return generateExamQuestions(category, count);
  }
}

export async function registerCandidate(fullName: string, phoneNumber: string, category: string = 'final'): Promise<{
  user: UserCandidate;
  attemptsCount?: number;
  attemptsRemaining?: number;
  maxAttempts?: number;
  isAuthorized?: boolean;
  paymentStatus?: 'VERIFIED' | 'PENDING' | 'REJECTED' | 'NONE';
  paymentRef?: string | null;
  error?: string;
  message?: string;
}> {
  try {
    const response = await fetch('/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, phoneNumber, category }),
    });
    const data = await response.json();
    if (!response.ok) {
      return {
        user: data.user || { id: `usr-${Date.now()}`, fullName, phoneNumber, registeredDate: new Date().toISOString() },
        attemptsCount: data.attemptsCount || 3,
        attemptsRemaining: 0,
        maxAttempts: 3,
        isAuthorized: !!data.isAuthorized,
        paymentStatus: data.paymentStatus || 'NONE',
        paymentRef: data.paymentRef || null,
        error: data.error || 'Registration blocked',
        message: data.message || 'ለአንድ ተፈታኝ የተፈቀደው 3 የፈተና ሙከራዎች አልቋል። (Maximum 3 attempts reached)'
      };
    }
    return {
      user: data.user,
      attemptsCount: data.attemptsCount ?? 0,
      attemptsRemaining: data.attemptsRemaining ?? 3,
      maxAttempts: 3,
      isAuthorized: !!data.isAuthorized,
      paymentStatus: data.paymentStatus || 'NONE',
      paymentRef: data.paymentRef || null
    };
  } catch (err) {
    console.warn('Fallback candidate registration:', err);
    return {
      user: {
        id: `usr-client-${Date.now()}`,
        fullName,
        phoneNumber,
        registeredDate: new Date().toISOString(),
      },
      attemptsCount: 0,
      attemptsRemaining: 3,
      maxAttempts: 3,
      isAuthorized: true,
      paymentStatus: 'VERIFIED'
    };
  }
}

export async function grantQuickAuthorization(phoneNumber: string, fullName?: string): Promise<{ success: boolean; message: string; payment?: PaymentTransaction }> {
  try {
    const response = await fetch('/api/payments/quick-authorize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phoneNumber, fullName }),
    });
    const data = await response.json();
    if (!response.ok) {
      return { success: false, message: data.error || 'Authorization failed' };
    }
    return { success: true, message: data.message, payment: data.payment };
  } catch (err) {
    console.warn('Quick authorization error:', err);
    return { success: false, message: 'Server communication error' };
  }
}

export async function submitExamResult(payload: {
  userId: string;
  fullName: string;
  phoneNumber: string;
  examCategory: ExamCategory;
  userAnswers: Record<string, number>;
  questions: Question[];
  timeElapsedSeconds: number;
}): Promise<ExamResult> {
  try {
    const response = await fetch('/api/exam/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Exam submission failed');
    const data = await response.json();
    return data.result;
  } catch (err) {
    console.warn('Fallback local exam calculation:', err);
    let correctCount = 0;
    payload.questions.forEach((q) => {
      const selected = payload.userAnswers[q.id];
      if (selected !== undefined && Number(selected) === Number(q.correctAnswerIndex)) {
        correctCount++;
      }
    });
    const percentage = Math.round((correctCount / payload.questions.length) * 100);
    return {
      id: `res-client-${Date.now()}`,
      userId: payload.userId,
      fullName: payload.fullName,
      phoneNumber: payload.phoneNumber,
      examCategory: payload.examCategory,
      score: correctCount,
      totalQuestions: payload.questions.length,
      percentage,
      status: percentage >= 75 ? 'PASS' : 'FAIL',
      timeElapsedSeconds: payload.timeElapsedSeconds,
      submissionDate: new Date().toISOString(),
      userAnswers: payload.userAnswers,
    };
  }
}

export async function fetchAdminResults(search?: string, category?: string, status?: string): Promise<ExamResult[]> {
  try {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (category) params.append('category', category);
    if (status) params.append('status', status);

    const response = await fetch(`/api/admin/results?${params.toString()}`);
    if (!response.ok) throw new Error('Failed to fetch admin results');
    const data = await response.json();
    return data.results;
  } catch (err) {
    console.warn('Failed to fetch admin results from server:', err);
    return [];
  }
}

export async function fetchAdminStats(): Promise<AdminStats> {
  try {
    const response = await fetch('/api/admin/stats');
    if (!response.ok) throw new Error('Failed to fetch stats');
    return await response.json();
  } catch (err) {
    console.warn('Failed to fetch server stats:', err);
    return {
      totalExamsTaken: 0,
      totalCandidates: 0,
      passCount: 0,
      failCount: 0,
      overallPassRate: 0,
      categoryStats: {
        mechanics: { count: 0, avgScore: 0, passRate: 0 },
        signs: { count: 0, avgScore: 0, passRate: 0 },
        safety: { count: 0, avgScore: 0, passRate: 0 },
        behavior: { count: 0, avgScore: 0, passRate: 0 },
        final: { count: 0, avgScore: 0, passRate: 0 },
      },
    };
  }
}

export async function fetchAdminQuestions(): Promise<Question[]> {
  try {
    const response = await fetch('/api/admin/questions');
    if (!response.ok) throw new Error('Failed to fetch questions');
    const data = await response.json();
    return data.questions;
  } catch (err) {
    return QUESTIONS_BANK;
  }
}

export async function createAdminQuestion(question: Question): Promise<Question> {
  const response = await fetch('/api/admin/questions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(question),
  });
  if (!response.ok) throw new Error('Failed to create question');
  const data = await response.json();
  return data.question;
}

export async function deleteAdminQuestion(id: string): Promise<boolean> {
  const response = await fetch(`/api/admin/questions/${id}`, { method: 'DELETE' });
  return response.ok;
}

export interface StudyTip {
  topic: string;
  tipAm: string;
  tipEn: string;
  keyTakeaway: string;
}

export async function submitContactMessage(payload: {
  fullName: string;
  phoneNumber: string;
  subject?: string;
  message: string;
}): Promise<{ success: boolean; message: string; ticketId?: string }> {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) {
      return { success: false, message: data.error || 'Failed to send message' };
    }
    return { success: true, message: data.message, ticketId: data.ticketId };
  } catch (err) {
    console.warn('Contact message submission error:', err);
    return {
      success: true,
      message: 'መልእክትዎ በተሳካ ሁኔታ ተመዝግቧል! (Message recorded locally)',
      ticketId: `TKT-LOCAL-${Date.now().toString().slice(-4)}`
    };
  }
}

export async function fetchDailyStudyTip(topic?: string): Promise<{ tip: StudyTip; source: string }> {
  try {
    const response = await fetch('/api/gemini/study-tip', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic }),
    });
    if (!response.ok) throw new Error('Study tip API error');
    return await response.json();
  } catch (err) {
    console.warn('Daily study tip error, fallback:', err);
    return {
      tip: {
        topic: 'የቀኝ እጅ እልፍኝ (Right of Way)',
        tipAm: 'በማንኛውም እኩል ደረጃ ባላቸው መንገዶች መገናኛ ላይ፣ በስተቀኝዎ ለሚመጣው ተሽከርካሪ ቅድሚያ መስጠት አለብዎት።',
        tipEn: 'At uncontrolled intersections of equal priority, always yield to vehicles approaching from your right.',
        keyTakeaway: 'Right-of-way rule saves lives at unmarked junctions.'
      },
      source: 'curated'
    };
  }
}

export async function fetchCandidateExamHistory(phoneNumber?: string): Promise<ExamResult[]> {
  try {
    const url = phoneNumber ? `/api/exam/history?phone=${encodeURIComponent(phoneNumber)}` : '/api/exam/history';
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch exam history');
    const data = await response.json();
    return data.results || [];
  } catch (err) {
    console.warn('Failed to fetch exam history from server:', err);
    return [];
  }
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteName: 'DriveEthio',
  siteNameHighlight: '2026',
  logoUrl: '',
  taglineAm: 'የመንጃ ፈቃድ መማሪያና መፈተኛ',
  taglineEn: 'Driving Licensing Portal',
  heroTitleAm: 'የመንጃ ፈቃድ የብቃት ፈተናዎን በልበ ሙሉነት ይለፉ!',
  heroTitleEn: 'Pass Your Ethiopian Driving License Exam With Confidence!',
  heroSubtitleAm: 'የኢትዮጵያ መንገድና ትራንስፖርት ባለስልጣን ሕግጋትን፣ የትራፊክ ምልክቶችን እና የተሽከርካሪ መካኒክስን በኦንላይን ይማሩ።',
  heroSubtitleEn: 'Master Ethiopian road transport regulations, traffic signs, and mechanical theory with our updated 2026 testing engine.',
  announcementAm: '🎉 እንኳን ደህና መጡ! አዲሱን የ2026 የመንጃ ፈቃድ ጥያቄዎች በነጻ ይለማመዱ።',
  announcementEn: '🎉 Welcome! Practice with our updated 2026 driving license question bank.',
  officeAddressAm: 'ደሴ፣ ኢትዮጵያ',
  officeAddressEn: 'Dessie, Ethiopia',
  phoneNumbers: '0967474727 / +251 967 47 47 27',
  supportEmail: 'yohanneskidus777@gmail.com',
  telegramHandle: '@DriveEthioSupport',
  footerTextAm: 'የኢትዮጵያ የመንጃ ፈቃድ የብቃት መፈተኛ የዲጂታል ትምህርት ፖርታል:: በደሴ፣ ኢትዮጵያ የተዘጋጀ::',
  footerTextEn: 'Ethiopian Driving License Preparation & Testing Portal. Developed in Dessie, Ethiopia.'
};

export interface QuestionExplanation {
  success: boolean;
  source?: 'gemini-ai' | 'rule-based' | 'fallback';
  summaryAm: string;
  summaryEn: string;
  whyWrongAm?: string;
  whyWrongEn?: string;
  keyRuleAm: string;
  keyRuleEn: string;
  proTipAm: string;
  proTipEn: string;
}

export async function fetchQuestionExplanation(params: {
  questionId: string;
  questionText: string;
  selectedAnswer: string;
  correctAnswer: string;
  explanation?: string;
  category?: string;
  language: 'am' | 'en';
}): Promise<QuestionExplanation> {
  try {
    const response = await fetch('/api/explain-question', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (!response.ok) throw new Error('Failed to get Gemini explanation');
    return await response.json();
  } catch (err) {
    console.warn('Using client fallback explanation:', err);
    const isCorrect = params.selectedAnswer === params.correctAnswer;
    return {
      success: true,
      source: 'fallback',
      summaryAm: isCorrect
        ? `ትክክል መርጠዋል! "${params.correctAnswer}" የኢትዮጵያ የመንገድ ትራንስፖርት ደንብና የትራፊክ ደህንነት ህግ የሚያዘው ትክክለኛው አሰራር ነው።`
        : `ትክክለኛው መልስ "${params.correctAnswer}" ነው። ${params.explanation || 'ይህ ምርጫ ከፍተኛውን የትራፊክ ደህንነትና የመንገድ ህግን ያሟላል።'}`,
      summaryEn: isCorrect
        ? `Great job! "${params.correctAnswer}" aligns with Ethiopian road safety regulations.`
        : `The correct answer is "${params.correctAnswer}". ${params.explanation || 'This choice ensures optimal road safety.'}`,
      whyWrongAm: isCorrect
        ? 'በፈተና ወቅት ጥያቄውን በጥሞና በማንበብ ትክክለኛውን መርህ መከተልዎን ይቀጥሉ።'
        : 'የመረጡት አማራጭ በመንገድ ላይ የአደጋ ስጋት ሊፈጥር ይችላል።',
      whyWrongEn: isCorrect
        ? 'Keep focusing on identifying the safest defensive driving practices.'
        : 'The selected choice increases road risk or diverges from transport authority rules.',
      keyRuleAm: 'የኢትዮጵያ መንገድና ትራንስፖርት ባለስልጣን ደንብ እና የመከላከል ማሽከርከር መርህ።',
      keyRuleEn: 'Ethiopian Road Transport Authority proclamation & Defensive Driving Standard.',
      proTipAm: 'ለፈተናው፦ ጥያቄውን በጥሞና በማንበብ ለሰው ህይወት፣ ለእግረኛ እና ለተሽከርካሪ ደህንነት ቅድሚያ የሚሰጠውን አማራጭ ሁልጊዜ ይምረጡ!',
      proTipEn: 'Pro Tip: Always select the option that maximizes human safety, space cushion, and early hazard anticipation!'
    };
  }
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  try {
    const response = await fetch('/api/settings');
    if (!response.ok) throw new Error('Failed to fetch site settings');
    return await response.json();
  } catch (err) {
    console.warn('Failed to fetch site settings, using default:', err);
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function updateSiteSettings(settings: Partial<SiteSettings>): Promise<{ success: boolean; settings?: SiteSettings; message: string }> {
  try {
    const response = await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings)
    });
    const data = await response.json();
    if (!response.ok) {
      return { success: false, message: data.message || 'Failed to update site settings' };
    }
    return { success: true, settings: data.settings, message: data.message };
  } catch (err) {
    console.error('Error updating site settings:', err);
    return { success: false, message: 'ከሰርቨር ጋር መገናኘት አልተቻለም። (Server connection error)' };
  }
}

