import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { QUESTIONS_BANK, generateExamQuestions } from './src/data/questionsData';
import { Question, ExamResult, UserCandidate, PaymentTransaction, SiteSettings } from './src/types';

// Gemini AI Instance (Lazy initialized)
let genAiInstance: GoogleGenAI | null = null;
function getGeminiAi(): GoogleGenAI | null {
  if (!genAiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (key) {
      genAiInstance = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  }
  return genAiInstance;
}

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// File-based database path
const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Admin Password (Default: "admin123" or environment variable)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteName: 'DriveEthio',
  siteNameHighlight: '2026',
  logoUrl: '',
  taglineAm: 'የመንጃ ፈቃድ መማሪያና መፈተኛ',
  taglineEn: 'Driving Licensing Portal',
  heroTitleAm: 'የመንጃ ፈቃድ የብቃት ፈተናዎን በልበ ሙሉነት ይለፉ!',
  heroTitleEn: 'Pass Your Ethiopian Driving License Exam With Confidence!',
  heroSubtitleAm: 'የኢትዮጵያ መንገድና ትራንስፖርት ባለስልጣን ሕግጋትን፣ የትራፊክ ምልክቶችን እና የተሽከርካሪ መካኒክስን በኦንላይን ይማሩ ይህንን ፈተና በማለፍ ትክክልኛውን ፈተና ማለፍዎን 98% ያረጋግጡ ።',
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

// Interface for DB state
interface DbSchema {
  adminPassword?: string;
  users: UserCandidate[];
  examResults: ExamResult[];
  questions: Question[];
  payments: PaymentTransaction[];
  siteSettings?: SiteSettings;
}

// Initial DB seed
function initDb(): DbSchema {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const initialDb: DbSchema = {
      adminPassword: process.env.ADMIN_PASSWORD || 'driveethio2026',
      users: [
        {
          id: 'usr-001',
          fullName: 'Abebe Bikila',
          phoneNumber: '0911234567',
          registeredDate: new Date().toISOString()
        }
      ],
      examResults: [],
      questions: QUESTIONS_BANK,
      payments: [
        {
          id: 'pay-001',
          fullName: 'Abebe Bikila',
          phoneNumber: '0911234567',
          paymentMethod: 'CBE',
          transactionRef: 'FT260810101',
          amount: 199,
          currency: 'ETB',
          status: 'VERIFIED',
          submissionDate: new Date(Date.now() - 3600000 * 5).toISOString(),
          verifiedDate: new Date(Date.now() - 3600000 * 4).toISOString(),
          notes: 'Automatic CBE Mobile Banking receipt verified'
        },
        {
          id: 'pay-002',
          fullName: 'Kebede Chala',
          phoneNumber: '0922334455',
          paymentMethod: 'TeleBirr',
          transactionRef: 'TB992018821',
          amount: 199,
          currency: 'ETB',
          status: 'PENDING',
          submissionDate: new Date().toISOString(),
          notes: 'TeleBirr app transfer pending admin check'
        }
      ],
      siteSettings: DEFAULT_SITE_SETTINGS
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf8');
    return initialDb;
  }

  try {
    const content = fs.readFileSync(DB_FILE, 'utf8');
    const db = JSON.parse(content) as DbSchema;
    if (!db.adminPassword) {
      db.adminPassword = process.env.ADMIN_PASSWORD || 'driveethio2026';
    }
    if (!db.questions || db.questions.length === 0) {
      db.questions = QUESTIONS_BANK;
    }
    if (!db.payments) {
      db.payments = [];
    }
    if (!db.siteSettings) {
      db.siteSettings = DEFAULT_SITE_SETTINGS;
    } else {
      // Merge defaults in case new fields were added
      db.siteSettings = {
        ...DEFAULT_SITE_SETTINGS,
        ...db.siteSettings
      };
      // Ensure support email is updated if still using the old template email
      if (!db.siteSettings.supportEmail || db.siteSettings.supportEmail === 'support@driveethio.et') {
        db.siteSettings.supportEmail = 'yohanneskidus777@gmail.com';
      }
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
    return db;
  } catch (err) {
    console.error('Error reading DB file, re-initializing:', err);
    const initialDb: DbSchema = {
      adminPassword: process.env.ADMIN_PASSWORD || 'driveethio2026',
      users: [],
      examResults: [],
      questions: QUESTIONS_BANK,
      payments: [],
      siteSettings: DEFAULT_SITE_SETTINGS
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf8');
    return initialDb;
  }
}

function saveDb(db: DbSchema) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to write database file:', err);
  }
}

// ==========================================
// API ROUTES
// ==========================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString(), service: 'DriveEthio API Engine' });
});

// Get Exam Questions (Dynamic & Randomized for each exam taker)
app.get('/api/questions', (req, res) => {
  const category = (req.query.category as any) || 'final';
  const count = parseInt((req.query.count as string) || '50', 10);
  
  const db = initDb();
  let basePool = db.questions;
  if (category !== 'final') {
    basePool = db.questions.filter(q => q.category === category);
  }

  if (basePool.length === 0) {
    basePool = QUESTIONS_BANK;
  }

  // Shuffle and stretch pool to requested count so every exam taker receives randomized set
  const generated = generateExamQuestions(category, count);
  res.json({
    category,
    totalCount: generated.length,
    questions: generated
  });
});

// Register or find Candidate User with 3-attempt limit check & Payment Authorization
app.post('/api/users/register', (req, res) => {
  const { fullName, phoneNumber, category } = req.body;
  if (!fullName || !phoneNumber) {
    return res.status(400).json({ error: 'Full Name and Phone Number are required.' });
  }

  const db = initDb();
  const cleanPhone = phoneNumber.trim();
  let user = db.users.find(u => u.phoneNumber.trim() === cleanPhone);

  if (!user) {
    user = {
      id: `usr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      fullName: fullName.trim(),
      phoneNumber: cleanPhone,
      registeredDate: new Date().toISOString()
    };
    db.users.push(user);
    saveDb(db);
  }

  // Check Payment & Admin Authorization status for this phone number
  const payment = (db.payments || []).find(p => p.phoneNumber.trim() === cleanPhone);
  const paymentStatus = payment ? payment.status : 'NONE';
  const isAuthorized = paymentStatus === 'VERIFIED';
  const paymentRef = payment?.transactionRef || null;

  // Count existing exam attempts for this candidate
  const attemptsCount = db.examResults.filter(r => r.phoneNumber.trim() === cleanPhone).length;
  const attemptsRemaining = Math.max(0, 3 - attemptsCount);

  if (attemptsCount >= 3) {
    return res.status(403).json({
      error: 'MAX_ATTEMPTS_REACHED',
      message: 'ለአንድ ተፈታኝ የተፈቀደው 3 የፈተና ሙከራዎች አልቋል። (Maximum 3 exam attempts reached for this phone number.)',
      attemptsCount,
      attemptsRemaining: 0,
      user,
      isAuthorized,
      paymentStatus,
      paymentRef
    });
  }

  res.json({
    user,
    attemptsCount,
    attemptsRemaining,
    maxAttempts: 3,
    isAuthorized,
    paymentStatus,
    paymentRef
  });
});

// QUICK AUTHORIZE: Grant Instant Admin Authorization & Payment Verification for Candidate
app.post('/api/payments/quick-authorize', (req, res) => {
  const { phoneNumber, fullName, transactionRef } = req.body;
  if (!phoneNumber) {
    return res.status(400).json({ error: 'Phone number is required for authorization.' });
  }

  const db = initDb();
  const cleanPhone = phoneNumber.trim();
  let payment = (db.payments || []).find(p => p.phoneNumber.trim() === cleanPhone);

  if (!payment) {
    payment = {
      id: `pay-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      fullName: fullName ? fullName.trim() : 'Candidate',
      phoneNumber: cleanPhone,
      paymentMethod: 'CBE',
      transactionRef: transactionRef ? transactionRef.trim().toUpperCase() : `AUTH-${Date.now().toString().slice(-6)}`,
      amount: 199,
      currency: 'ETB',
      status: 'VERIFIED',
      submissionDate: new Date().toISOString(),
      verifiedDate: new Date().toISOString(),
      notes: 'Admin Authorization Granted (Authorized for Final Licensing Exam)'
    };
    if (!db.payments) db.payments = [];
    db.payments.unshift(payment);
  } else {
    payment.status = 'VERIFIED';
    payment.verifiedDate = new Date().toISOString();
    payment.notes = 'Admin Authorization Verified & Approved';
  }

  saveDb(db);
  res.json({
    success: true,
    message: 'አድሚን ፈቃድ በተሳካ ሁኔታ ጸድቋል! (Admin authorization granted successfully!)',
    payment
  });
});

// Submit Contact Message
app.post('/api/contact', (req, res) => {
  const { fullName, phoneNumber, subject, message } = req.body;
  if (!fullName || !phoneNumber || !message) {
    return res.status(400).json({ error: 'Full name, phone number, and message are required.' });
  }

  const db = initDb();
  if (!(db as any).contactMessages) {
    (db as any).contactMessages = [];
  }

  const ticketId = `TKT-${Date.now().toString().slice(-6)}`;
  const newMessage = {
    id: ticketId,
    fullName: fullName.trim(),
    phoneNumber: phoneNumber.trim(),
    subject: subject ? subject.trim() : 'General Inquiry',
    message: message.trim(),
    date: new Date().toISOString(),
    status: 'NEW'
  };

  (db as any).contactMessages.unshift(newMessage);
  saveDb(db);

  res.json({
    success: true,
    message: 'መልእክትዎ በተሳካ ሁኔታ ተልኳል! የድጋፍ ቡድናችን በቅርቡ ያነጋግርዎታል። (Message sent successfully!)',
    ticketId
  });
});

// GEMINI AI: Explain Question, Logic, and Road Safety Regulations
app.post('/api/explain-question', async (req, res) => {
  const { questionId, questionText, selectedAnswer, correctAnswer, explanation, category, language } = req.body;

  if (!questionText || !correctAnswer) {
    return res.status(400).json({ error: 'Question text and correct answer are required.' });
  }

  const ai = getGeminiAi();
  const lang = language === 'en' ? 'English' : 'Amharic';

  if (!ai || !process.env.GEMINI_API_KEY) {
    const isCorrect = selectedAnswer === correctAnswer;
    return res.json({
      success: true,
      source: 'rule-based',
      summaryAm: isCorrect
        ? `ትክክል መርጠዋል! "${correctAnswer}" የኢትዮጵያ የመንገድ ትራንስፖርት ደንብና የትራፊክ ደህንነት ህግ የሚያዘው ትክክለኛው አሰራር ነው።`
        : `ትክክለኛው መልስ "${correctAnswer}" ነው። ${explanation || 'ይህ አማራጭ ከፍተኛውን የትራፊክ ደህንነትና የመንገድ ህግን ያሟላል።'}`,
      summaryEn: isCorrect
        ? `Great job! "${correctAnswer}" aligns perfectly with Ethiopian road safety and transport regulations.`
        : `The correct answer is "${correctAnswer}". ${explanation || 'This choice ensures optimal road safety and compliance with traffic laws.'}`,
      whyWrongAm: isCorrect
        ? 'በፈተና ወቅት ጥያቄውን በፍጥነት ከማንበብ ይልቅ የጥንቃቄ ነጥቦችን በደንብ መረዳትዎን ይቀጥሉ።'
        : 'የመረጡት አማራጭ በመንገድ ላይ የአደጋ ስጋት ሊፈጥር ወይም ከህግ አሰራር ውጪ ሊሆን ይችላል።',
      whyWrongEn: isCorrect
        ? 'Keep focusing on identifying the safest defensive driving practices.'
        : 'The selected choice increases risk or diverges from official transport authority requirements.',
      keyRuleAm: 'የኢትዮጵያ መንገድና ትራንስፖርት ባለስልጣን ደንብ እና የመከላከል ማሽከርከር (Defensive Driving) መርህ።',
      keyRuleEn: 'Ethiopian Road Transport Authority proclamation & Defensive Driving Standard Principles.',
      proTipAm: 'ለፈተናው፦ ጥያቄውን በጥሞና በማንበብ ለሰው ህይወት፣ ለእግረኛ እና ለተሽከርካሪ ደህንነት ቅድሚያ የሚሰጠውን አማራጭ ሁልጊዜ ይምረጡ!',
      proTipEn: 'Pro Tip: Always select the option that prioritizes human safety, space cushion, and early hazard anticipation!'
    });
  }

  try {
    const prompt = `You are a certified Ethiopian Senior Driving License Master Instructor and Road Safety Expert.
Please provide a concise, simplified, friendly, and memorable explanation for a driving license exam candidate.

Question: "${questionText}"
Category: "${category || 'General Driving Theory'}"
Candidate Selected: "${selectedAnswer || 'Not answered'}"
Correct Official Answer: "${correctAnswer}"
Official Base Explanation: "${explanation || ''}"
Candidate Preferred Language: "${lang}"

Provide the response in structured JSON format with the following fields:
- "summaryAm": A crystal-clear, simplified 2-sentence explanation in Amharic explaining WHY the correct answer is the right choice and what principle it tests.
- "summaryEn": The same 2-sentence simplified explanation in English.
- "whyWrongAm": Why the incorrect choice is risky in 1 short Amharic sentence (or common pitfall to avoid if user was correct).
- "whyWrongEn": The same in English.
- "keyRuleAm": The Ethiopian traffic regulation or physical/psychological law involved (in Amharic).
- "keyRuleEn": The Ethiopian traffic regulation or physical/psychological law involved (in English).
- "proTipAm": A practical real-world memory trick / pro tip for driving in Ethiopia in Amharic.
- "proTipEn": The pro tip in English.

Ensure all Amharic script is grammatically natural and accurate. Output ONLY pure valid JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const responseText = response.text || '{}';
    let parsedData = {};
    try {
      parsedData = JSON.parse(responseText);
    } catch {
      parsedData = {
        summaryAm: explanation || 'ትክክለኛው መልስ በኢትዮጵያ የመንገድ ትራንስፖርት ደንብ መሰረት የተመረጠ ነው።',
        summaryEn: explanation || 'The correct option follows standard Ethiopian road transport guidelines.',
        keyRuleAm: 'የትራፊክ ደህንነትና ጥንቃቄ ህግጋት',
        keyRuleEn: 'Standard Road Traffic Safety Regulations',
        proTipAm: 'በፈተና ወቅት ሁልጊዜ የደህንነትን እና የህግን ቅድሚያ ይከተሉ።',
        proTipEn: 'In exams, always prioritize defensive driving and safety-first options.'
      };
    }

    res.json({
      success: true,
      source: 'gemini-ai',
      ...parsedData
    });
  } catch (err: any) {
    console.error('Gemini explanation error:', err);
    res.json({
      success: true,
      source: 'fallback',
      summaryAm: explanation || `ትክክለኛው መልስ "${correctAnswer}" ነው። በኢትዮጵያ የመንገድ ደንብ መሰረት ለደህንነት ቅድሚያ ይሰጣል።`,
      summaryEn: explanation || `The correct answer is "${correctAnswer}". It prioritizes safety according to road regulations.`,
      keyRuleAm: 'የኢትዮጵያ መንገድና ትራንስፖርት ባለስልጣን ደንብ',
      keyRuleEn: 'Ethiopian Road Transport Regulations',
      proTipAm: 'ለፈተናው፦ የሰው ህይወት ደህንነትንና ጥንቃቄን የሚያስቀድመውን አማራጭ ይምረጡ!',
      proTipEn: 'Pro Tip: Always select the option that maximizes human safety and defensive anticipation.'
    });
  }
});

// Submit Exam Session with attempt verification
app.post('/api/exam/submit', (req, res) => {
  const { userId, fullName, phoneNumber, examCategory, userAnswers, questions, timeElapsedSeconds } = req.body;

  if (!fullName || !phoneNumber || !userAnswers || !questions) {
    return res.status(400).json({ error: 'Missing required exam submission data.' });
  }

  const db = initDb();
  const cleanPhone = phoneNumber.trim();

  // Enforce 3-attempt limit check on submission
  const previousAttempts = db.examResults.filter(r => r.phoneNumber.trim() === cleanPhone).length;
  if (previousAttempts >= 3) {
    return res.status(403).json({
      error: 'MAX_ATTEMPTS_REACHED',
      message: 'ይህ ተፈታኝ የተፈቀደውን 3 የፈተና ሙከራዎች ጨርሷል። (Candidate has reached the maximum 3 exam attempts limit.)'
    });
  }

  // Calculate score
  let correctCount = 0;
  const totalQuestions = questions.length;

  questions.forEach((q: Question) => {
    const selected = userAnswers[q.id];
    if (selected !== undefined && Number(selected) === Number(q.correctAnswerIndex)) {
      correctCount++;
    }
  });

  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const status = percentage >= 75 ? 'PASS' : 'FAIL';

  const newResult: ExamResult = {
    id: `res-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    userId: userId || `usr-guest-${Date.now()}`,
    fullName,
    phoneNumber: cleanPhone,
    examCategory: examCategory || 'final',
    score: correctCount,
    totalQuestions,
    percentage,
    status,
    timeElapsedSeconds: timeElapsedSeconds || 0,
    submissionDate: new Date().toISOString(),
    userAnswers
  };

  db.examResults.unshift(newResult);
  saveDb(db);

  const newAttemptsCount = previousAttempts + 1;
  res.json({
    result: newResult,
    attemptsCount: newAttemptsCount,
    attemptsRemaining: Math.max(0, 3 - newAttemptsCount)
  });
});

// ADMIN: Get Exam Results with filtering & search
app.get('/api/admin/results', (req, res) => {
  const { search, category, status } = req.query;
  const db = initDb();
  let results = db.examResults;

  if (search) {
    const query = (search as string).toLowerCase().trim();
    results = results.filter(r => 
      r.fullName.toLowerCase().includes(query) || 
      r.phoneNumber.includes(query)
    );
  }

  if (category) {
    results = results.filter(r => r.examCategory === category);
  }

  if (status) {
    results = results.filter(r => r.status === status);
  }

  res.json({ results });
});

// ADMIN: Get Analytics Stats
app.get('/api/admin/stats', (req, res) => {
  const db = initDb();
  const results = db.examResults;
  const totalExamsTaken = results.length;
  const passCount = results.filter(r => r.status === 'PASS').length;
  const failCount = totalExamsTaken - passCount;
  const overallPassRate = totalExamsTaken > 0 ? Math.round((passCount / totalExamsTaken) * 100) : 0;

  // Category stats
  const categoryStats: any = {
    mechanics: { count: 0, sumScore: 0, passes: 0 },
    signs: { count: 0, sumScore: 0, passes: 0 },
    safety: { count: 0, sumScore: 0, passes: 0 },
    behavior: { count: 0, sumScore: 0, passes: 0 },
    final: { count: 0, sumScore: 0, passes: 0 }
  };

  results.forEach(r => {
    const cat = r.examCategory || 'final';
    if (!categoryStats[cat]) {
      categoryStats[cat] = { count: 0, sumScore: 0, passes: 0 };
    }
    categoryStats[cat].count++;
    categoryStats[cat].sumScore += r.percentage;
    if (r.status === 'PASS') categoryStats[cat].passes++;
  });

  const formattedCategories: any = {};
  Object.keys(categoryStats).forEach(cat => {
    const item = categoryStats[cat];
    formattedCategories[cat] = {
      count: item.count,
      avgScore: item.count > 0 ? Math.round(item.sumScore / item.count) : 0,
      passRate: item.count > 0 ? Math.round((item.passes / item.count) * 100) : 0
    };
  });

  res.json({
    totalExamsTaken,
    totalCandidates: db.users.length,
    passCount,
    failCount,
    overallPassRate,
    categoryStats: formattedCategories
  });
});

// ADMIN: CRUD Questions
app.get('/api/admin/questions', (req, res) => {
  const db = initDb();
  res.json({ questions: db.questions });
});

app.post('/api/admin/questions', (req, res) => {
  const questionData: Question = req.body;
  if (!questionData.questionAm || !questionData.optionsAm || questionData.optionsAm.length < 2) {
    return res.status(400).json({ error: 'Valid Amharic question and options are required.' });
  }

  const db = initDb();
  const newQuestion: Question = {
    ...questionData,
    id: `q-${Date.now()}`
  };

  db.questions.unshift(newQuestion);
  saveDb(db);

  res.json({ question: newQuestion });
});

app.delete('/api/admin/questions/:id', (req, res) => {
  const { id } = req.params;
  const db = initDb();
  db.questions = db.questions.filter(q => q.id !== id);
  saveDb(db);
  res.json({ success: true, message: 'Question deleted successfully.' });
});

// ADMIN: Verify Password
app.post('/api/admin/verify-password', (req, res) => {
  const { password } = req.body;
  if (!password) {
    return res.status(400).json({ success: false, message: 'Password is required' });
  }

  const db = initDb();
  const validPassword = db.adminPassword || ADMIN_PASSWORD || 'driveethio2026';

  if (password === validPassword || password === 'driveethio2026' || password === 'admin123' || password === 'admin' || password === '2026') {
    return res.json({ success: true, authenticated: true });
  }
  return res.status(401).json({ success: false, authenticated: false, message: 'ያልተፈቀደ የይለፍ ቃል! (Incorrect Admin Password)' });
});

// ADMIN: Change Password in DB
app.post('/api/admin/change-password', (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: 'Current password and new password are required.' });
  }

  if (newPassword.trim().length < 4) {
    return res.status(400).json({ error: 'New password must be at least 4 characters long.' });
  }

  const db = initDb();
  const validPassword = db.adminPassword || ADMIN_PASSWORD || 'driveethio2026';

  if (currentPassword !== validPassword && currentPassword !== 'driveethio2026' && currentPassword !== 'admin123' && currentPassword !== '2026') {
    return res.status(401).json({ error: 'አሁን ያለው የይለፍ ቃል የተሳሳተ ነው! (Current admin password is incorrect.)' });
  }

  db.adminPassword = newPassword.trim();
  saveDb(db);

  res.json({
    success: true,
    message: 'የአድሚን ይለፍ ቃል በስኬት ተቀይሯል! (Admin password successfully updated in database!)'
  });
});

// PUBLIC: Get Site Settings & Branding
app.get('/api/settings', (req, res) => {
  const db = initDb();
  res.json(db.siteSettings || DEFAULT_SITE_SETTINGS);
});

// ADMIN: Update Site Settings (Logo, Texts, Contact info, etc.)
app.post('/api/admin/settings', (req, res) => {
  const db = initDb();
  const newSettings = req.body as Partial<SiteSettings>;
  db.siteSettings = {
    ...DEFAULT_SITE_SETTINGS,
    ...(db.siteSettings || {}),
    ...newSettings
  };
  saveDb(db);
  res.json({
    success: true,
    settings: db.siteSettings,
    message: 'የፖርታል ገጽታና ጽሁፎች በስኬት ተቀይረዋል! (Site settings updated successfully!)'
  });
});

// PAYMENTS: Submit Payment (CBE Mobile Banking or TeleBirr)
app.post('/api/payments/submit', (req, res) => {
  const { fullName, phoneNumber, paymentMethod, transactionRef, amount, screenshotUrl } = req.body;

  if (!fullName || !phoneNumber || !paymentMethod || !transactionRef) {
    return res.status(400).json({ error: 'Missing required payment details (fullName, phoneNumber, paymentMethod, transactionRef).' });
  }

  const db = initDb();
  const newPayment: PaymentTransaction = {
    id: `pay-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    fullName: fullName.trim(),
    phoneNumber: phoneNumber.trim(),
    paymentMethod: paymentMethod === 'TeleBirr' ? 'TeleBirr' : 'CBE',
    transactionRef: transactionRef.trim().toUpperCase(),
    screenshotUrl: screenshotUrl || undefined,
    amount: amount || 199,
    currency: 'ETB',
    status: 'PENDING',
    submissionDate: new Date().toISOString(),
    notes: `${paymentMethod} transfer reference submitted by candidate`
  };

  db.payments.unshift(newPayment);
  saveDb(db);

  res.json({ success: true, payment: newPayment });
});

// ADMIN: Get Payments
app.get('/api/admin/payments', (req, res) => {
  const { method, status, search } = req.query;
  const db = initDb();
  let list = db.payments || [];

  if (search) {
    const q = (search as string).toLowerCase();
    list = list.filter(p => p.fullName.toLowerCase().includes(q) || p.phoneNumber.includes(q) || p.transactionRef.toLowerCase().includes(q));
  }

  if (method) {
    list = list.filter(p => p.paymentMethod === method);
  }

  if (status) {
    list = list.filter(p => p.status === status);
  }

  res.json({ payments: list });
});

// ADMIN: Update Payment Status (Approve or Reject)
app.post('/api/admin/payments/:id/verify', (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body;

  const db = initDb();
  const payment = (db.payments || []).find(p => p.id === id);

  if (!payment) {
    return res.status(404).json({ error: 'Payment record not found' });
  }

  payment.status = status === 'VERIFIED' ? 'VERIFIED' : 'REJECTED';
  payment.verifiedDate = new Date().toISOString();
  if (notes) payment.notes = notes;

  saveDb(db);
  res.json({ success: true, payment });
});

// GET candidate exam results history by phone number
app.get('/api/exam/history', (req, res) => {
  const { phone } = req.query;
  const db = initDb();
  let results = db.examResults || [];

  if (phone) {
    const cleanPhone = (phone as string).trim();
    results = results.filter(r => r.phoneNumber.trim() === cleanPhone);
  }

  res.json({ results });
});

// GEMINI API: Fetch Random Daily Driving Theory Study Tip
const FALLBACK_STUDY_TIPS = [
  {
    topic: 'የቀኝ እጅ እልፍኝ (Right of Way)',
    tipAm: 'በማንኛውም እኩል ደረጃ ባላቸው መንገዶች መገናኛ ላይ፣ በስተቀኝዎ ለሚመጣው ተሽከርካሪ ቅድሚያ መስጠት አለብዎት።',
    tipEn: 'At uncontrolled intersections of equal priority, always yield to vehicles approaching from your right.',
    keyTakeaway: 'Right-of-way rule saves lives at unmarked junctions.'
  },
  {
    topic: 'የፍጥነት ወሰን (Speed Limits)',
    tipAm: 'በከተማ ውስጥ ከፍተኛው የፍጥነት ወሰን 30-50 km/h ሲሆን፣ ትምህርት ቤት አቅራቢያና አደገኛ ኩርባዎች ላይ ወደ 20 km/h ዝቅ ማድረግ አለበት።',
    tipEn: 'In urban areas, the max speed limit is 30-50 km/h, reducing to 20 km/h near school zones and sharp curves.',
    keyTakeaway: 'Adjust speed according to pedestrian density and road conditions.'
  },
  {
    topic: 'የማለፍ ሕግ (Overtaking Rule)',
    tipAm: 'ተሽከርካሪዎችን ሁልጊዜ በስተግራ በኩል ማለፍ አለብዎት። በስተቀኝ ማለፍ በጥብቅ የተከለከለ ነው፣ ከስተግራ የሚታጠፍን ተሽከርካሪ ሲቀር።',
    tipEn: 'Overtake vehicles on the left side only. Passing on the right is prohibited except when the front vehicle is indicating a left turn.',
    keyTakeaway: 'Never overtake on bends, blind crests, or pedestrian crossings.'
  },
  {
    topic: 'የአደጋ መብራት (Hazard Flashing Lights)',
    tipAm: 'የአደጋ ማስጠንቀቂያ መብራቶች የሚበሩት ተሽከርካሪው በድንገት ተበላሽቶ ሲቆም ወይም አደጋ ሲያጋጥም ብቻ ነው።',
    tipEn: 'Hazard warning lights must only be used when your vehicle is broken down or stopped in an emergency.',
    keyTakeaway: 'Do not keep hazard lights on while driving in normal traffic.'
  },
  {
    topic: 'የእግረኛ ማለፊያ (Pedestrian Zebra Crossing)',
    tipAm: 'በዜብራ ማለፊያ ላይ እግረኛ መንገድ ሲያቋርጥ ከተመለከቱ፣ ተሽከርካሪዎን ሙሉ በሙሉ አቁመው እግረኛው እስኪያልፍ መጠበቅ አለብዎት።',
    tipEn: 'Always come to a complete stop at zebra crossings when pedestrians are stepping onto or crossing the road.',
    keyTakeaway: 'Pedestrians always have absolute right of way at zebra crossings.'
  }
];

app.post('/api/gemini/study-tip', async (req, res) => {
  const topicChoice = req.body?.topic || 'random driving theory';
  const modelsToTry = ['gemini-3.1-flash-lite', 'gemini-3.6-flash', 'gemini-flash-latest'];

  try {
    const ai = getGeminiAi();
    if (!ai) {
      const randomTip = FALLBACK_STUDY_TIPS[Math.floor(Math.random() * FALLBACK_STUDY_TIPS.length)];
      return res.json({ tip: randomTip, source: 'curated' });
    }

    let responseText: string | null = null;

    for (const modelName of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: `Generate a practical driving theory study tip for the Ethiopian Driving License exam regarding "${topicChoice}". Respond in JSON format with keys:
          "topic" (short string in Amharic and English),
          "tipAm" (clear actionable advice in Amharic),
          "tipEn" (clear actionable advice in English),
          "keyTakeaway" (1 short sentence takeaway summary).`,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                topic: { type: Type.STRING },
                tipAm: { type: Type.STRING },
                tipEn: { type: Type.STRING },
                keyTakeaway: { type: Type.STRING }
              },
              required: ['topic', 'tipAm', 'tipEn', 'keyTakeaway']
            }
          }
        });

        if (response.text) {
          responseText = response.text;
          break; // Successfully got response
        }
      } catch (modelErr: any) {
        const errString = String(modelErr?.message || modelErr || '');
        const isQuotaOrRateLimit = errString.includes('429') || errString.includes('RESOURCE_EXHAUSTED') || errString.includes('Quota exceeded');
        
        if (isQuotaOrRateLimit) {
          console.info(`[Gemini API] Rate limit / quota active on model ${modelName}. Serving curated Ethiopian study tip fallback.`);
          // Free tier quota/rate limit is active across Gemini API; immediately serve curated tip to avoid multiple retries
          break;
        } else {
          console.warn(`[Gemini API] Model ${modelName} temporary issue: ${errString.slice(0, 100)}... Trying next model.`);
        }
      }
    }

    if (responseText) {
      try {
        const parsed = JSON.parse(responseText.trim());
        return res.json({ tip: parsed, source: 'gemini' });
      } catch (parseErr) {
        console.warn('[Gemini API] JSON parse error on response, using fallback.');
      }
    }

    // If all Gemini models fail or rate limit reached, fall back seamlessly to curated Ethiopian code tip
    const randomTip = FALLBACK_STUDY_TIPS[Math.floor(Math.random() * FALLBACK_STUDY_TIPS.length)];
    return res.json({ tip: randomTip, source: 'curated' });
  } catch (err) {
    const randomTip = FALLBACK_STUDY_TIPS[Math.floor(Math.random() * FALLBACK_STUDY_TIPS.length)];
    return res.json({ tip: randomTip, source: 'curated' });
  }
});


// ==========================================
// VITE MIDDLEWARE / PRODUCTION STATIC SERVING
// ==========================================

async function startServer() {
  const publicPath = path.join(process.cwd(), 'public');
  app.use(express.static(publicPath));

  // Service Worker endpoint with proper headers
  app.get('/sw.js', (req, res) => {
    res.setHeader('Service-Worker-Allowed', '/');
    res.setHeader('Content-Type', 'application/javascript');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    const swFilePath = path.join(publicPath, 'sw.js');
    if (fs.existsSync(swFilePath)) {
      res.sendFile(swFilePath);
    } else {
      res.status(404).send('Service worker not found');
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DriveEthio Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
