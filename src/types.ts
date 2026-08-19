export type Language = 'am' | 'en';

export type VehicleCategory = 'automobile' | 'bus' | 'pickup' | 'truck';

export interface VehiclePart {
  id: string;
  nameEn: string;
  nameIt: string; // Traditional Ethiopian loanword in Italian
  nameAm: string; // Amharic script
  category: VehicleCategory;
  system: 'engine' | 'braking' | 'transmission' | 'suspension' | 'electrical' | 'body';
  imageUrl: string;
  descriptionAm: string;
  descriptionEn: string;
  maintenanceTipAm?: string;
  maintenanceTipEn?: string;
}

export type ExamCategory = 'mechanics' | 'signs' | 'safety' | 'behavior' | 'final';

export interface Question {
  id: string;
  category: ExamCategory;
  questionAm: string;
  questionEn: string;
  imageUrl?: string;
  signType?: 'regulatory' | 'warning' | 'informational' | 'road_marking';
  optionsAm: string[];
  optionsEn: string[];
  correctAnswerIndex: number;
  explanationAm: string;
  explanationEn: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface UserCandidate {
  id: string;
  fullName: string;
  phoneNumber: string;
  registeredDate: string;
}

export interface ExamResult {
  id: string;
  userId: string;
  fullName: string;
  phoneNumber: string;
  examCategory: ExamCategory;
  score: number;
  totalQuestions: number;
  percentage: number;
  status: 'PASS' | 'FAIL';
  timeElapsedSeconds: number;
  submissionDate: string;
  userAnswers: Record<string, number>; // questionId -> selectedOptionIndex
}

export interface AdminStats {
  totalExamsTaken: number;
  totalCandidates: number;
  passCount: number;
  failCount: number;
  overallPassRate: number;
  categoryStats: Record<ExamCategory, {
    count: number;
    avgScore: number;
    passRate: number;
  }>;
}

export type PaymentMethod = 'CBE' | 'TeleBirr';

export interface PaymentTransaction {
  id: string;
  fullName: string;
  phoneNumber: string;
  paymentMethod: PaymentMethod;
  transactionRef: string;
  screenshotUrl?: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
  submissionDate: string;
  verifiedDate?: string;
  notes?: string;
}

export interface SiteSettings {
  siteName: string;
  siteNameHighlight: string;
  logoUrl?: string;
  taglineAm: string;
  taglineEn: string;
  heroTitleAm: string;
  heroTitleEn: string;
  heroSubtitleAm: string;
  heroSubtitleEn: string;
  announcementAm?: string;
  announcementEn?: string;
  officeAddressAm: string;
  officeAddressEn: string;
  phoneNumbers: string;
  supportEmail: string;
  telegramHandle: string;
  footerTextAm: string;
  footerTextEn: string;
}

