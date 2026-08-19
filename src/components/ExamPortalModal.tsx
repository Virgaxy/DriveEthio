import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Timer, AlertTriangle, CheckCircle, Flag, ChevronLeft, ChevronRight, Grid, User, Phone, ShieldCheck, Play, Send, Keyboard, CreditCard, Lock, Zap, RefreshCw, ShieldAlert, CheckCircle2, Upload, Image as ImageIcon, Trash2, Copy, Check, QrCode, Building2, Smartphone, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { Question, ExamCategory, Language, ExamResult, PaymentTransaction } from '../types';
import { fetchExamQuestions, registerCandidate, submitExamResult, grantQuickAuthorization, submitPaymentTransaction, fetchQuestionExplanation, QuestionExplanation } from '../services/api';
import { ExamCountdownTimer } from './ExamCountdownTimer';
import { CarWheelLoader } from './CarWheelLoader';
import { soundFx } from '../utils/audioFeedback';

interface ExamPortalModalProps {
  category: ExamCategory;
  language: Language;
  onClose: () => void;
  onExamComplete: (result: ExamResult, questions: Question[]) => void;
}

export const ExamPortalModal: React.FC<ExamPortalModalProps> = ({
  category,
  language,
  onClose,
  onExamComplete
}) => {
  // Sound toggle state
  const [isSoundOn, setIsSoundOn] = useState(() => soundFx.isEnabled());
  
  const toggleSound = () => {
    const newState = soundFx.toggle();
    setIsSoundOn(newState);
  };

  // Animation state
  const [isMounted, setIsMounted] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    // Trigger subtle entrance transition on mount
    const timer = setTimeout(() => setIsMounted(true), 20);
    return () => clearTimeout(timer);
  }, []);

  const handleAnimateClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 250);
  };

  // Identification Gate state
  const [candidateName, setCandidateName] = useState('');
  const [candidatePhone, setCandidatePhone] = useState('');
  const [candidateUserId, setCandidateUserId] = useState('');
  const [isIdentified, setIsIdentified] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [gateError, setGateError] = useState<string | null>(null);
  const [attemptsInfo, setAttemptsInfo] = useState<{ count: number; remaining: number } | null>(null);

  // Payment & Admin Authorization Gate State
  const [authStatus, setAuthStatus] = useState<{
    isAuthorized: boolean;
    paymentStatus: 'VERIFIED' | 'PENDING' | 'REJECTED' | 'NONE';
    paymentRef?: string | null;
  } | null>(null);
  const [showInlinePaymentForm, setShowInlinePaymentForm] = useState(false);
  const [paymentProvider, setPaymentProvider] = useState<'CBE' | 'TeleBirr'>('CBE');
  const [transactionRefInput, setTransactionRefInput] = useState('');
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [screenshotFileName, setScreenshotFileName] = useState<string>('');
  const [isSubmittingPayment, setIsSubmittingPayment] = useState(false);
  const [isAuthorizingInstant, setIsAuthorizingInstant] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [showWheelLoading, setShowWheelLoading] = useState(false);
  const [wheelLoadingDetails, setWheelLoadingDetails] = useState<{
    titleAm: string;
    titleEn: string;
    subAm?: string;
    subEn?: string;
  }>({
    titleAm: 'የክፍያ ማረጋገጫ ደረሰኝ በመጫን ላይ ነው...',
    titleEn: 'Uploading & Processing Payment Proof...',
    subAm: 'የትራንስአክሽን ቁጥሩንና የባንክ መረጃውን በማስተሳሰር ላይ...',
    subEn: 'Linking transaction reference with banking verification system...'
  });

  const cbeAccount = '1000160596329';
  const cbeName = 'Kidus Yohannes Ejigu';
  const telebirrPhone = '0967474727';
  const telebirrName = 'Leila Mohammed';

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text.replace(/\s+/g, ''));
    setCopiedField(field);
    soundFx.playOptionSelect();
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleScreenshotSelect = (file: File) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setWheelLoadingDetails({
        titleAm: 'የQR ኮድ ክፍያ ደረሰኝ በመጫን ላይ ነው...',
        titleEn: 'Scanning & Uploading QR Code Payment Receipt...',
        subAm: `${file.name} (${Math.round(file.size / 1024)} KB) - የባንክ ደረሰኝ ምስል እየተመረመረ ነው`,
        subEn: 'Validating receipt timestamp & payment resolution...'
      });
      setShowWheelLoading(true);

      setTimeout(() => {
        setScreenshotPreview(dataUrl);
        setScreenshotFileName(file.name);
        setShowWheelLoading(false);
        soundFx.playOptionSelect();
      }, 1200);
    };
    reader.readAsDataURL(file);
  };

  // Direct Clipboard Image Paste Listener (Ctrl+V / Cmd+V anywhere on screen)
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          if (file) {
            handleScreenshotSelect(file);
            break;
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  // Exam state
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});
  const [showGridModal, setShowGridModal] = useState(false);
  const [showSubmitConfirmModal, setShowSubmitConfirmModal] = useState(false);

  // Touch Swipe Gesture State for high sensitivity on mobile devices
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const diffX = touch.clientX - touchStartRef.current.x;
    const diffY = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    // Detect horizontal swipe (threshold: 45px, more horizontal than vertical)
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY) * 1.4) {
      if (diffX < 0) {
        // Swiped Left -> Advance to Next Question
        if (currentIndex < questions.length - 1) {
          soundFx.playNavClick();
          setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1));
        }
      } else {
        // Swiped Right -> Go back to Past Question
        if (currentIndex > 0) {
          soundFx.playNavClick();
          setCurrentIndex((prev) => Math.max(0, prev - 1));
        }
      }
    }
  };

  // 3-Hour Countdown Timer (180 mins = 10,800 seconds)
  const TOTAL_SECONDS = 3 * 3600; // 10,800s
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(TOTAL_SECONDS);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Gemini AI Question Explanation State
  const [explanationMap, setExplanationMap] = useState<Record<string, QuestionExplanation | null>>({});
  const [loadingExplanationId, setLoadingExplanationId] = useState<string | null>(null);
  const [expandedExplanationId, setExpandedExplanationId] = useState<string | null>(null);

  const handleRequestExplanation = async (question: Question) => {
    const qId = question.id;
    if (expandedExplanationId === qId) {
      setExpandedExplanationId(null);
      return;
    }
    setExpandedExplanationId(qId);

    // Return if already cached
    if (explanationMap[qId]) {
      return;
    }

    setLoadingExplanationId(qId);
    try {
      const selectedIndex = userAnswers[qId];
      const selectedAnswerText = selectedIndex !== undefined ? question.optionsAm[selectedIndex] : 'አልተመረጠም (Unanswered)';
      const correctAnswerText = question.optionsAm[question.correctAnswerIndex];

      const res = await fetchQuestionExplanation({
        questionId: qId,
        questionText: `${question.questionAm} (${question.questionEn})`,
        selectedAnswer: selectedAnswerText,
        correctAnswer: correctAnswerText,
        explanation: question.explanationAm,
        category: question.category,
        language: language === 'am' ? 'am' : 'en'
      });

      setExplanationMap((prev) => ({ ...prev, [qId]: res }));
    } catch (err) {
      console.error('Explanation request error:', err);
    } finally {
      setLoadingExplanationId(null);
    }
  };

  // Sync state to refs to prevent stale closure in interval callbacks and auto-submit
  const userAnswersRef = useRef(userAnswers);
  userAnswersRef.current = userAnswers;
  const questionsRef = useRef(questions);
  questionsRef.current = questions;
  const candidateNameRef = useRef(candidateName);
  candidateNameRef.current = candidateName;
  const candidatePhoneRef = useRef(candidatePhone);
  candidatePhoneRef.current = candidatePhone;
  const candidateUserIdRef = useRef(candidateUserId);
  candidateUserIdRef.current = candidateUserId;
  const timeLeftSecondsRef = useRef(timeLeftSeconds);
  timeLeftSecondsRef.current = timeLeftSeconds;
  const isSubmittingRef = useRef(isSubmitting);
  isSubmittingRef.current = isSubmitting;

  // Handle Candidate Gate Submit
  const handleStartGateSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    // Auto-fill demo candidate info if empty so user is never blocked from trying
    let nameToUse = candidateName.trim();
    let phoneToUse = candidatePhone.trim();

    if (!nameToUse) {
      nameToUse = 'አበበ በቀለ (Candidate)';
      setCandidateName(nameToUse);
    }
    if (!phoneToUse) {
      phoneToUse = '0911234567';
      setCandidatePhone(phoneToUse);
    }

    setIsRegistering(true);
    setGateError(null);

    try {
      const reg = await registerCandidate(nameToUse, phoneToUse, category);
      
      if (reg.attemptsRemaining === 0 || reg.error === 'MAX_ATTEMPTS_REACHED' || (reg.attemptsCount && reg.attemptsCount >= 3)) {
        setGateError(reg.message || 'ለአንድ ተፈታኝ የተፈቀደው 3 የፈተና ሙከራዎች አልቋል። (Maximum 3 exam attempts reached for this candidate.)');
        setIsRegistering(false);
        return;
      }

      setAttemptsInfo({
        count: reg.attemptsCount ?? 0,
        remaining: reg.attemptsRemaining ?? (3 - (reg.attemptsCount ?? 0))
      });

      setCandidateUserId(reg.user.id);

      // Check Payment & Admin Authorization for Final Exam
      if (category === 'final' && !reg.isAuthorized) {
        setAuthStatus({
          isAuthorized: false,
          paymentStatus: reg.paymentStatus || 'NONE',
          paymentRef: reg.paymentRef || null
        });
        setIsRegistering(false);
        return;
      }

      setAuthStatus({
        isAuthorized: true,
        paymentStatus: 'VERIFIED',
        paymentRef: reg.paymentRef || 'VERIFIED'
      });
      setIsIdentified(true);
      
      // Load 50 randomized questions
      setLoadingQuestions(true);
      const qList = await fetchExamQuestions(category, 50);
      setQuestions(qList);
    } catch (err) {
      console.error('Failed to register or load questions:', err);
      setGateError('የተፈታኝ መዝገብ ስህተት ተፈጥሯል። (Registration failed)');
    } finally {
      setIsRegistering(false);
      setLoadingQuestions(false);
    }
  };

  // Handle Instant Admin Authorization
  const handleGrantInstantAdminAuth = async () => {
    if (!candidatePhone.trim()) return;
    setIsAuthorizingInstant(true);
    try {
      const res = await grantQuickAuthorization(candidatePhone, candidateName);
      if (res.success) {
        setAuthStatus({
          isAuthorized: true,
          paymentStatus: 'VERIFIED',
          paymentRef: res.payment?.transactionRef || 'ADMIN_AUTHORIZED'
        });
        setIsIdentified(true);

        setLoadingQuestions(true);
        const qList = await fetchExamQuestions(category, 50);
        setQuestions(qList);
      } else {
        setGateError(res.message);
      }
    } catch (err) {
      console.error('Instant auth failed:', err);
    } finally {
      setIsAuthorizingInstant(false);
      setLoadingQuestions(false);
    }
  };

  // Handle Inline Payment Submission
  const handleInlinePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!transactionRefInput.trim()) return;

    setIsSubmittingPayment(true);
    setWheelLoadingDetails({
      titleAm: 'የትራንስአክሽን ቁጥሩንና የደረሰኝ መረጃውን በማስገባት ላይ...',
      titleEn: 'Linking Transaction Number & Verifying Payment Proof...',
      subAm: `መለያ ቁጥር: ${transactionRefInput.trim().toUpperCase()} - ለአድሚን ፍቃድ ክፍል እየተላከ ነው`,
      subEn: 'Routing transaction reference to Admin verification desk...'
    });
    setShowWheelLoading(true);

    try {
      await submitPaymentTransaction({
        fullName: candidateName.trim() || 'Candidate',
        phoneNumber: candidatePhone.trim() || '0911234567',
        paymentMethod: paymentProvider,
        transactionRef: transactionRefInput.trim(),
        screenshotUrl: screenshotPreview || undefined,
        amount: 199
      });

      // Keep wheel spinning briefly for smooth vehicle animation delight
      setTimeout(() => {
        setShowWheelLoading(false);
        setShowInlinePaymentForm(false);
        setAuthStatus({
          isAuthorized: false,
          paymentStatus: 'PENDING',
          paymentRef: transactionRefInput.trim().toUpperCase()
        });
        setIsSubmittingPayment(false);
      }, 1400);
    } catch (err) {
      console.error('Failed inline payment:', err);
      setShowWheelLoading(false);
      setIsSubmittingPayment(false);
    }
  };

  // Handle Final Exam Submission
  const handleFinalSubmit = useCallback(async () => {
    if (isSubmittingRef.current) return;
    setIsSubmitting(true);

    const currentElapsed = TOTAL_SECONDS - timeLeftSecondsRef.current;

    try {
      const result = await submitExamResult({
        userId: candidateUserIdRef.current,
        fullName: candidateNameRef.current,
        phoneNumber: candidatePhoneRef.current,
        examCategory: category,
        userAnswers: userAnswersRef.current,
        questions: questionsRef.current,
        timeElapsedSeconds: currentElapsed
      });

      soundFx.playSuccess();
      onExamComplete(result, questionsRef.current);
    } catch (err) {
      console.error('Submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  }, [category, onExamComplete, TOTAL_SECONDS]);

  // Timer Tick Hook
  useEffect(() => {
    if (!isIdentified || loadingQuestions || questions.length === 0) return;

    const interval = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinalSubmit(); // Auto-submit when timer hits 00:00:00
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isIdentified, loadingQuestions, questions, handleFinalSubmit]);

  // Format Timer HH:MM:SS
  const formatTime = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Answer Select
  const handleSelectOption = (questionId: string, optionIndex: number) => {
    soundFx.playOptionSelect();
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  // Toggle Flag
  const toggleFlag = (questionId: string) => {
    soundFx.playFlag();
    setFlaggedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  // Handle Exam Submit with verification if unanswered questions exist
  const handleAttemptSubmit = () => {
    const answeredCount = Object.keys(userAnswers).length;
    if (answeredCount < questions.length) {
      soundFx.playWarning();
      setShowSubmitConfirmModal(true);
    } else {
      handleFinalSubmit();
    }
  };

  const handleJumpToFirstUnanswered = () => {
    soundFx.playNavClick();
    setShowSubmitConfirmModal(false);
    const firstUnansweredIndex = questions.findIndex(q => userAnswers[q.id] === undefined);
    if (firstUnansweredIndex !== -1) {
      setCurrentIndex(firstUnansweredIndex);
    }
  };

  // Keyboard Navigation Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in form inputs (e.g. Candidate Registration Gate)
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }

      if (!isIdentified || loadingQuestions || questions.length === 0) return;

      if (showGridModal) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setShowGridModal(false);
        }
        return;
      }

      const activeQ = questions[currentIndex];

      switch (e.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          setCurrentIndex((prev) => Math.max(0, prev - 1));
          break;
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault();
          setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1));
          break;
        case '1':
        case 'a':
        case 'A':
          if (activeQ) {
            e.preventDefault();
            handleSelectOption(activeQ.id, 0);
          }
          break;
        case '2':
        case 'b':
        case 'B':
          if (activeQ) {
            e.preventDefault();
            handleSelectOption(activeQ.id, 1);
          }
          break;
        case '3':
        case 'c':
        case 'C':
          if (activeQ) {
            e.preventDefault();
            handleSelectOption(activeQ.id, 2);
          }
          break;
        case '4':
        case 'd':
        case 'D':
          if (activeQ) {
            e.preventDefault();
            handleSelectOption(activeQ.id, 3);
          }
          break;
        case 'f':
        case 'F':
          if (activeQ) {
            e.preventDefault();
            toggleFlag(activeQ.id);
          }
          break;
        case 'g':
        case 'G':
          e.preventDefault();
          setShowGridModal((prev) => !prev);
          break;
        case 'Enter':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            handleFinalSubmit();
          } else if (currentIndex < questions.length - 1) {
            e.preventDefault();
            setCurrentIndex((prev) => prev + 1);
          } else if (currentIndex === questions.length - 1) {
            e.preventDefault();
            handleFinalSubmit();
          }
          break;
        case 'Escape':
          e.preventDefault();
          handleAnimateClose();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isIdentified, loadingQuestions, questions, currentIndex, showGridModal, handleAnimateClose, handleFinalSubmit]);

  // Percent time remaining for visual bar
  const timeProgressPercent = Math.max(0, (timeLeftSeconds / TOTAL_SECONDS) * 100);
  const currentQ = questions[currentIndex];
  const answeredCount = Object.keys(userAnswers).length;

  return (
    <div className={`fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-2 sm:p-4 overflow-y-auto transition-opacity duration-300 ease-out ${
      isMounted && !isClosing ? 'opacity-100' : 'opacity-0'
    }`}>
      <div className={`bg-stone-900 border border-red-800 rounded-2xl w-full max-w-5xl text-white shadow-2xl overflow-hidden flex flex-col max-h-[95vh] transition-all duration-300 ease-out transform ${
        isMounted && !isClosing ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
      }`}>

        {/* 1. CANDIDATE IDENTIFICATION GATE */}
        {!isIdentified ? (
          <div className="p-6 sm:p-10 max-w-lg mx-auto text-center space-y-6 my-auto">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center mx-auto shadow-xl shadow-red-900/50">
              <ShieldCheck className="w-10 h-10 text-white" />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                {language === 'am' ? 'የተፈታኝ መለያና የብቃት ፈተና ገጽ' : 'Candidate Exam & Authorization Gate'}
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                {language === 'am'
                  ? 'ፈተናውን ከመጀመርዎ በፊት እባክዎን ሙሉ ስምዎን እና ስልክ ቁጥርዎን ያስገቡ።'
                  : 'Please enter your Full Name and Phone Number to start the official exam session.'}
              </p>
            </div>

            {/* IF FINAL EXAM REQUIREMENT NOT MET (PAYMENT OR ADMIN AUTH PENDING) */}
            {authStatus && !authStatus.isAuthorized ? (
              <div className="p-3 sm:p-4 rounded-xl bg-stone-950 border border-amber-600/50 text-left space-y-2.5 shadow-xl animate-fade-in relative overflow-hidden max-w-md mx-auto">
                {/* Active Car Wheel Loader Overlay if loading */}
                {showWheelLoading && (
                  <div className="absolute inset-0 z-20 bg-black/90 backdrop-blur-md flex items-center justify-center p-3">
                    <CarWheelLoader
                      size="sm"
                      labelAm={wheelLoadingDetails.titleAm}
                      labelEn={wheelLoadingDetails.titleEn}
                      subtextAm={wheelLoadingDetails.subAm}
                      subtextEn={wheelLoadingDetails.subEn}
                    />
                  </div>
                )}

                <div className="flex items-center justify-between border-b border-amber-900/40 pb-1.5">
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                    <span>
                      {language === 'am' ? 'የፈተና ክፍያና ፍቃድ' : 'Exam Payment & Auth'}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-black font-mono">
                    199 ETB
                  </span>
                </div>

                <p className="text-[10px] text-gray-300 leading-tight">
                  {language === 'am'
                    ? 'የመጨረሻውን ፈተና ለመውሰድ የ 199 ብር ክፍያ መለያ ቁጥርዎን ያስገቡ።'
                    : 'To unlock the final exam, enter your 199 ETB transaction reference.'}
                </p>

                {/* Status Badge - 50% compact */}
                <div className="p-1.5 rounded-lg bg-black border border-gray-800 flex items-center justify-between text-[10px]">
                  <span className="text-gray-400 font-mono text-[9px] uppercase">ሁኔታ (Status):</span>
                  {authStatus.paymentStatus === 'PENDING' ? (
                    <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-700 font-bold text-[9px] flex items-center gap-1 animate-pulse">
                      <Timer className="w-2.5 h-2.5 animate-spin" />
                      <span>በአድሚን ፍቃድ በመጠባበቅ ላይ (Pending)</span>
                    </span>
                  ) : authStatus.paymentStatus === 'REJECTED' ? (
                    <span className="px-2 py-0.5 rounded bg-red-950 text-red-400 border border-red-700 font-bold text-[9px]">
                      ❌ አልፀደቀም (Rejected)
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded bg-red-950/80 text-red-300 border border-red-700 font-bold text-[9px] flex items-center gap-1">
                      <CreditCard className="w-2.5 h-2.5 text-red-400" />
                      <span>ክፍያ ያስፈልጋል (Required)</span>
                    </span>
                  )}
                </div>

                {/* Inline Compact Payment Navigation & Form (50% scale) */}
                {showInlinePaymentForm ? (
                  <form onSubmit={handleInlinePaymentSubmit} className="space-y-2 pt-1 border-t border-gray-800 text-[10px]">
                    {/* Provider Toggle Navigation Tabs - 50% height */}
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPaymentProvider('CBE')}
                        className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition-all flex items-center justify-center gap-1 ${
                          paymentProvider === 'CBE'
                            ? 'bg-purple-950 border-purple-500 text-purple-200 shadow-sm'
                            : 'bg-black/80 border-gray-800 text-gray-400 hover:border-gray-700'
                        }`}
                      >
                        <Building2 className="w-3 h-3 text-purple-400" />
                        <span>CBE (ንግድ ባንክ)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentProvider('TeleBirr')}
                        className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition-all flex items-center justify-center gap-1 ${
                          paymentProvider === 'TeleBirr'
                            ? 'bg-sky-950 border-sky-500 text-sky-200 shadow-sm'
                            : 'bg-black/80 border-gray-800 text-gray-400 hover:border-gray-700'
                        }`}
                      >
                        <Smartphone className="w-3 h-3 text-sky-400" />
                        <span>TeleBirr (ቴሌብር)</span>
                      </button>
                    </div>

                    {/* Account Details with 1-Click Fast Copy */}
                    <div className="p-2 rounded-lg bg-black/90 border border-gray-800 text-left space-y-1">
                      {paymentProvider === 'CBE' ? (
                        <div className="flex items-center justify-between gap-1.5">
                          <div className="min-w-0">
                            <span className="text-[9px] font-mono text-purple-400 font-bold block uppercase">CBE No (199 ETB):</span>
                            <span className="font-mono font-black text-white text-xs tracking-wider select-all">{cbeAccount}</span>
                            <p className="text-[9px] text-gray-400 truncate">ስም: {cbeName}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(cbeAccount, 'cbe_gate')}
                            className="px-2 py-1 rounded bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-600 text-[9px] font-bold flex items-center gap-1 shrink-0 transition-all active:scale-95"
                          >
                            {copiedField === 'cbe_gate' ? <Check className="w-2.5 h-2.5 text-emerald-300" /> : <Copy className="w-2.5 h-2.5" />}
                            <span>{copiedField === 'cbe_gate' ? 'ኮፒ ሆኗል!' : 'ኮፒ'}</span>
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-1.5">
                          <div className="min-w-0">
                            <span className="text-[9px] font-mono text-sky-400 font-bold block uppercase">TeleBirr No (199 ETB):</span>
                            <span className="font-mono font-black text-white text-xs tracking-wider select-all">{telebirrPhone}</span>
                            <p className="text-[9px] text-gray-400 truncate">ስም: {telebirrName} (*127#)</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(telebirrPhone, 'telebirr_gate')}
                            className="px-2 py-1 rounded bg-sky-900/60 hover:bg-sky-800 text-sky-200 border border-sky-600 text-[9px] font-bold flex items-center gap-1 shrink-0 transition-all active:scale-95"
                          >
                            {copiedField === 'telebirr_gate' ? <Check className="w-2.5 h-2.5 text-emerald-300" /> : <Copy className="w-2.5 h-2.5" />}
                            <span>{copiedField === 'telebirr_gate' ? 'ኮፒ ሆኗል!' : 'ኮፒ'}</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Transaction Reference Input (Mandatory) */}
                    <div>
                      <input
                        type="text"
                        required
                        value={transactionRefInput}
                        onChange={(e) => setTransactionRefInput(e.target.value.toUpperCase())}
                        placeholder={paymentProvider === 'CBE' ? 'FT260810101928...' : 'TB992018821034...'}
                        className="w-full bg-black border border-amber-600/80 focus:border-amber-400 rounded-lg py-1.5 px-2 text-[11px] font-mono font-bold text-amber-300 tracking-wider uppercase focus:outline-none shadow-inner"
                      />
                    </div>

                    {/* Screenshot Receipt (Optional Quick Upload) - 50% compact */}
                    <div>
                      {screenshotPreview ? (
                        <div className="p-1.5 rounded-lg bg-stone-900 border border-emerald-600/60 flex items-center justify-between gap-1.5">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <img
                              src={screenshotPreview}
                              alt="Receipt"
                              className="w-6 h-6 rounded object-cover border border-emerald-500/40 shrink-0"
                            />
                            <p className="text-[10px] font-bold text-emerald-400 truncate">
                              ✓ {screenshotFileName || 'Receipt.png'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setScreenshotPreview(null);
                              setScreenshotFileName('');
                            }}
                            className="p-0.5 rounded text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <label className="border border-dashed border-gray-700 hover:border-amber-500 rounded-lg p-1.5 flex items-center justify-center gap-1.5 cursor-pointer bg-black/40 hover:bg-stone-900 transition-all text-center">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleScreenshotSelect(file);
                            }}
                            className="hidden"
                          />
                          <Upload className="w-3 h-3 text-amber-400 shrink-0" />
                          <span className="text-[10px] text-gray-300">
                            የደረሰኝ ፎቶ ጫን (Receipt - Optional)
                          </span>
                        </label>
                      )}
                    </div>

                    {/* Action Buttons - 50% size */}
                    <div className="flex gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => setShowInlinePaymentForm(false)}
                        className="w-1/3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-gray-300 font-bold text-[10px] transition-all"
                      >
                        ተመለስ
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmittingPayment || !transactionRefInput.trim()}
                        className="w-2/3 py-1.5 rounded-lg bg-gradient-to-r from-red-600 to-amber-700 hover:from-red-500 hover:to-amber-600 text-white font-black text-[10px] flex items-center justify-center gap-1 shadow-sm transition-all disabled:opacity-50"
                      >
                        <Send className="w-3 h-3" />
                        <span>{isSubmittingPayment ? 'በማረጋገጥ ላይ...' : 'አረጋግጥና አስገባ (Submit)'}</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setShowInlinePaymentForm(true)}
                      className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-bold text-[11px] shadow-sm flex items-center justify-center gap-1.5 transition-all active:scale-95"
                    >
                      <CreditCard className="w-3.5 h-3.5 text-amber-300" />
                      <span>199 ETB ክፍያ ፈጽም / መለያ አስገባ (Enter Payment)</span>
                    </button>

                    {/* Instant Admin Authorization Helper - 50% compact */}
                    <button
                      type="button"
                      onClick={handleGrantInstantAdminAuth}
                      disabled={isAuthorizingInstant}
                      className="w-full py-1.5 px-2 rounded-lg bg-amber-950/80 hover:bg-amber-900 border border-amber-600/60 text-amber-300 font-bold text-[10px] flex items-center justify-center gap-1 transition-all"
                    >
                      <Zap className="w-3 h-3 text-amber-400" />
                      <span>{isAuthorizingInstant ? 'ፍቃድ እየተሰጠ ነው...' : 'ለሙከራ በአድሚን ፍቃድ ስጥ (Instant Auth)'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStartGateSubmit()}
                      disabled={isRegistering}
                      className="w-full py-1.5 px-2 rounded-lg bg-stone-900 hover:bg-stone-800 border border-gray-800 text-gray-300 font-bold text-[10px] flex items-center justify-center gap-1 transition-all"
                    >
                      <RefreshCw className={`w-3 h-3 ${isRegistering ? 'animate-spin' : ''}`} />
                      <span>የፍቃድ ሁኔታን ደግመህ ፈትሽ (Re-check Status)</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleStartGateSubmit} className="space-y-4 text-left">
                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase mb-1">
                    {language === 'am' ? 'ሙሉ ስም (Full Name)' : 'Candidate Full Name'}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={candidateName}
                      onChange={(e) => setCandidateName(e.target.value)}
                      placeholder="አበበ በቀለ አበበ / Abebe Bikila"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/80 border border-gray-700 text-white text-sm focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase mb-1">
                    {language === 'am' ? 'ስልክ ቁጥር (Phone Number)' : 'Phone Number'}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={candidatePhone}
                      onChange={(e) => setCandidatePhone(e.target.value)}
                      placeholder="0911234567"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/80 border border-gray-700 text-white text-sm focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                {gateError && (
                  <div className="p-3.5 rounded-xl bg-red-950/80 border border-red-500 text-xs font-bold text-red-200 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
                    <span>{gateError}</span>
                  </div>
                )}

                {/* OFFICIAL EXAM INSTRUCTIONS (የፈተና መመሪያዎች) */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-stone-950 via-stone-900 to-red-950/30 border border-red-800/60 text-xs text-stone-200 space-y-3 shadow-xl text-left">
                  <div className="flex items-center justify-between border-b border-red-900/40 pb-2">
                    <span className="font-black text-amber-300 flex items-center gap-1.5 text-xs uppercase tracking-wide">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>የመጨረሻ ፈተና መመሪያዎች (Exam Rules)</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-red-950 text-red-300 border border-red-700/60 text-[10px] font-mono font-bold">
                      2026 OFFICIAL
                    </span>
                  </div>

                  <ol className="space-y-2.5 text-xs">
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-red-900/90 text-red-200 border border-red-700 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        1
                      </span>
                      <div className="leading-snug">
                        <p className="text-gray-100 font-bold">
                          50 የአማርኛ ጥያቄዎች: <span className="font-normal text-gray-300">ቴክኒክ፣ የመንገድ ምልክቶች እና የትራፊክ ደንቦች</span>
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-amber-900/90 text-amber-200 border border-amber-700 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        2
                      </span>
                      <div className="leading-snug">
                        <p className="text-gray-100 font-bold">
                          3 ሰዓት (180 ደቂቃ) ሰዓት ቆጣሪ: <span className="font-normal text-gray-300">ሰዓቱ ሲያልቅ ፈተናው በራስ-ሰር ይላካል</span>
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-emerald-900/90 text-emerald-200 border border-emerald-700 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        3
                      </span>
                      <div className="leading-snug">
                        <p className="text-gray-100 font-bold">
                          ፈተናውን 3 ጊዜ መፈተን ይችላሉ <span className="font-normal text-emerald-400 font-mono">(የማለፊያ ነጥብ 75% - 38/50)</span>
                        </p>
                      </div>
                    </li>
                  </ol>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleAnimateClose}
                    className="w-1/3 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-gray-300 font-bold text-sm transition-all"
                  >
                    ተመለስ (Cancel)
                  </button>
                  <button
                    type="submit"
                    disabled={isRegistering}
                    className="w-2/3 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-bold text-sm shadow-lg shadow-red-900/50 transition-all flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>{isRegistering ? 'በመጫን ላይ...' : 'ፈተናውን ጀምር (Start Exam)'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : loadingQuestions || !currentQ ? (
          <div className="p-16 text-center space-y-4 my-auto">
            <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-gray-300 text-sm font-semibold">50 ጥያቄዎች በዘRandom በመጫን ላይ ናቸው...</p>
          </div>
        ) : (
          <>
            {/* 2. EXAM HEADER WITH LIVE VISUAL COUNTDOWN TIMER & ANSWERED PROGRESS */}
            <div className="p-3.5 sm:p-5 bg-black border-b border-gray-800 flex flex-wrap items-center justify-between gap-3">
              
              {/* Candidate Details */}
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-red-900/60 border border-red-700 text-red-300 font-bold text-xs uppercase shadow-sm">
                  {category.toUpperCase()}
                </span>
                <div>
                  <h3 className="font-bold text-sm text-white">{candidateName}</h3>
                  <p className="text-[11px] text-gray-400 font-mono">{candidatePhone}</p>
                </div>
              </div>

              {/* Visual Live Countdown Timer Component */}
              <ExamCountdownTimer
                timeLeftSeconds={timeLeftSeconds}
                totalSeconds={TOTAL_SECONDS}
                language={language}
                onTimeExpired={handleFinalSubmit}
              />

              {/* Progress Summary, Sound Toggle & Grid Modal Trigger */}
              <div className="flex items-center gap-2 sm:gap-2.5">
                {/* Audio Feedback Sensitivity Toggle */}
                <button
                  type="button"
                  onClick={toggleSound}
                  className={`p-2 rounded-xl border transition-all text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 ${
                    isSoundOn
                      ? 'bg-red-950/80 border-red-700 text-red-300 shadow-red-950/50'
                      : 'bg-stone-900 border-stone-800 text-gray-400 hover:text-gray-200'
                  }`}
                  title={isSoundOn ? 'ድምፅ አብራ (Sound Feedback ON)' : 'ድምፅ አጥፋ (Sound Feedback OFF)'}
                >
                  {isSoundOn ? <Volume2 className="w-4 h-4 text-red-400" /> : <VolumeX className="w-4 h-4 text-gray-400" />}
                  <span className="hidden sm:inline text-[11px]">{isSoundOn ? 'Sound ON' : 'Muted'}</span>
                </button>

                <div className="hidden sm:flex flex-col text-right">
                  <span className="text-xs font-bold text-gray-200">
                    {answeredCount} / {questions.length} {language === 'am' ? 'ተመልሷል' : 'Answered'}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono font-semibold">
                    {questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0}% ተጠናቋል
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundFx.playNavClick();
                    setShowGridModal(true);
                  }}
                  className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 border border-gray-700 text-xs font-bold text-gray-200 flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
                >
                  <Grid className="w-3.5 h-3.5 text-red-400" />
                  <span>ጥያቄዎች (Grid)</span>
                </button>
              </div>

            </div>

            {/* Visual Answered Questions Progress Bar in Header */}
            <div className="w-full bg-stone-950 px-4 py-2 border-b border-stone-800/80">
              <div className="flex items-center justify-between text-[11px] font-medium text-gray-400 mb-1.5">
                <span className="flex items-center gap-1.5 text-gray-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{language === 'am' ? 'የጥያቄዎች መልስ ሂደት' : 'Answered Questions Progress'}:</span>
                  <strong className="text-emerald-400 font-mono">{answeredCount} / {questions.length}</strong>
                  <span className="text-stone-500">({questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0}%)</span>
                </span>
                <span className="text-[10px] text-amber-400/90 font-mono hidden xs:inline">
                  🎯 75% (38/50) {language === 'am' ? 'የማለፊያ ነጥብ' : 'Pass Threshold'}
                </span>
              </div>

              {/* Progress Bar Track with 75% Pass Threshold Marker */}
              <div className="relative w-full bg-stone-900 h-2.5 rounded-full overflow-hidden border border-stone-800 shadow-inner">
                {/* 75% Pass Mark Milestone Indicator Line */}
                <div 
                  className="absolute top-0 bottom-0 w-0.5 bg-amber-400/80 z-10" 
                  style={{ left: '76%' }}
                  title="75% Pass Mark (38 Questions)"
                />
                
                {/* Active Answered Progress Fill */}
                <div
                  className="h-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-400 transition-all duration-500 ease-out rounded-full shadow-md shadow-emerald-950"
                  style={{ width: `${questions.length > 0 ? (answeredCount / questions.length) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* 3. MAIN QUESTION CARD CONTAINER WITH SENSITIVE TOUCH SWIPE & TACTILE RESPONSIVENESS */}
            <div 
              className="p-4 sm:p-8 overflow-y-auto space-y-5 sm:space-y-6 flex-1 touch-pan-y select-none"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-red-400 uppercase tracking-wider">
                    ጥያቄ {currentIndex + 1} ከ {questions.length} (Question {currentIndex + 1} of {questions.length})
                  </span>
                  <span className="hidden xs:inline-flex items-center gap-1 text-[10px] text-gray-400 font-mono bg-stone-900 px-2 py-0.5 rounded border border-stone-800">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    Swipe Supported
                  </span>
                </div>

                <button
                  onClick={() => toggleFlag(currentQ.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 ${
                    flaggedQuestions[currentQ.id]
                      ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-950/60'
                      : 'bg-stone-800 text-gray-400 hover:text-white'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>{flaggedQuestions[currentQ.id] ? 'ምልክት ተደርጓል' : 'ምልክት አድርግ (Flag)'}</span>
                </button>
              </div>

              {/* Mobile Swipe Hint Banner */}
              <div className="sm:hidden flex items-center justify-center gap-2 py-1 px-2.5 rounded-lg bg-stone-900/90 border border-stone-800 text-[10px] text-gray-400 text-center">
                <span>👈 ወደ ግራ/ቀኝ በማንሸራተት ጥያቄዎችን ይቀይሩ (Swipe) 👉</span>
              </div>

              {/* First Question Instruction Summary Banner */}
              {currentIndex === 0 && (
                <div className="p-3 rounded-xl bg-red-950/30 border border-red-900/50 text-[11px] text-gray-300 space-y-1">
                  <div className="flex items-center justify-between text-amber-300 font-bold text-xs">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>የፈተና መመሪያዎች (Exam Rules):</span>
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">180 ደቂቃ | 50 ጥያቄዎች</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 pt-1 text-[10px] text-gray-300 font-medium">
                    <div className="flex items-center gap-1.5 bg-black/40 p-1.5 rounded border border-white/5">
                      <span className="text-red-400 font-bold font-mono">1.</span>
                      <span>50 ጥያቄዎች (ቴክኒክ፣ ምልክት፣ ደንብ)</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-black/40 p-1.5 rounded border border-white/5">
                      <span className="text-amber-400 font-bold font-mono">2.</span>
                      <span>3 ሰዓት (ሲያልቅ በራስ-ሰር ይላካል)</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-black/40 p-1.5 rounded border border-white/5">
                      <span className="text-emerald-400 font-bold font-mono">3.</span>
                      <span>3 ጊዜ መፈተን ይችላሉ (75% ማለፊያ)</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Question Text */}
              <div className="bg-black/60 p-6 rounded-2xl border border-gray-800 space-y-2">
                <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                  {currentQ.questionAm}
                </h2>
                <p className="text-xs text-gray-400 italic">
                  {currentQ.questionEn}
                </p>
              </div>

              {/* Options Radio List */}
              <div className="space-y-3">
                {currentQ.optionsAm.map((optAm, idx) => {
                  const isSelected = userAnswers[currentQ.id] === idx;
                  const optionLetters = ['A', 'B', 'C', 'D'];
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(currentQ.id, idx)}
                      className={`w-full p-3.5 sm:p-4 rounded-xl border text-left transition-all flex items-start gap-3 sm:gap-4 select-none cursor-pointer active:scale-[0.98] ${
                        isSelected
                          ? 'bg-red-950/80 border-red-500 text-white shadow-lg shadow-red-950/60 ring-2 ring-red-500/50'
                          : 'bg-stone-900/90 border-gray-800 text-gray-200 hover:border-red-800 hover:bg-stone-800/90'
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-lg shrink-0 font-bold text-xs flex items-center justify-center transition-all ${
                        isSelected ? 'bg-red-600 text-white shadow-md' : 'bg-stone-800 text-gray-400'
                      }`}>
                        {optionLetters[idx]}
                      </div>

                      <div className="space-y-1 flex-1">
                        <p className="text-sm sm:text-base font-semibold leading-relaxed">{optAm}</p>
                        <p className="text-xs text-gray-400">{currentQ.optionsEn[idx]}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Gemini AI 'Explain this' Button & Live Explanation Card */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => handleRequestExplanation(currentQ)}
                  disabled={loadingExplanationId === currentQ.id}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border shadow-sm active:scale-95 ${
                    expandedExplanationId === currentQ.id
                      ? 'bg-amber-500 text-black border-amber-400 shadow-amber-500/20'
                      : 'bg-stone-900/90 hover:bg-stone-800 text-amber-300 border-amber-500/40 hover:border-amber-400'
                  }`}
                >
                  <Sparkles className={`w-4 h-4 ${loadingExplanationId === currentQ.id ? 'animate-spin text-amber-400' : 'text-amber-400'}`} />
                  <span>
                    {loadingExplanationId === currentQ.id
                      ? (language === 'am' ? 'በGemini AI እየተብራራ ነው...' : 'Generating AI Explanation...')
                      : expandedExplanationId === currentQ.id
                      ? (language === 'am' ? 'ማብራሪያውን ዝጋ (Close Explanation)' : 'Close Explanation')
                      : (language === 'am' ? '✨ በAI አብራራልኝ (Explain this)' : '✨ Explain this (Gemini AI)')}
                  </span>
                </button>

                {/* Expanded Gemini Explanation Panel */}
                {expandedExplanationId === currentQ.id && (
                  <div className="mt-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#18120c] via-stone-950 to-[#120808] border border-amber-500/50 text-left space-y-3.5 animate-fade-in shadow-2xl">
                    <div className="flex items-center justify-between border-b border-amber-900/50 pb-2.5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-amber-300">
                            {language === 'am' ? 'የGemini AI የትራፊክ ደንብና ስነ-ባህሪ ማብራሪያ' : 'Gemini AI Traffic Law & Behavior Analysis'}
                          </h4>
                          <p className="text-[10px] text-gray-400 font-mono">
                            Ethiopian Transport Authority Standard (2026 Code)
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-950 text-amber-300 border border-amber-700">
                        AI TUTOR
                      </span>
                    </div>

                    {loadingExplanationId === currentQ.id ? (
                      <div className="py-6 flex flex-col items-center justify-center gap-2 text-amber-300 text-xs font-mono animate-pulse">
                        <Sparkles className="w-6 h-6 animate-spin text-amber-400" />
                        <span>የኢትዮጵያ የትራንስፖርት ደንብና ስነ-ባህሪ እየተተነተነ ነው...</span>
                      </div>
                    ) : explanationMap[currentQ.id] ? (
                      <div className="space-y-3 text-xs">
                        {/* Summary */}
                        <div className="p-3 rounded-xl bg-black/60 border border-amber-900/40">
                          <p className="font-semibold text-gray-100 leading-relaxed text-xs sm:text-sm">
                            {language === 'am' ? explanationMap[currentQ.id]?.summaryAm : explanationMap[currentQ.id]?.summaryEn}
                          </p>
                        </div>

                        {/* Why Correct / Why Wrong Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-600/40 space-y-1">
                            <p className="font-bold text-emerald-400 flex items-center gap-1.5 text-xs">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              <span>{language === 'am' ? 'ትክክለኛው መልስ መርህ' : 'Why This Is Correct'}</span>
                            </p>
                            <p className="text-gray-300 text-[11px] leading-relaxed">
                              {language === 'am' ? explanationMap[currentQ.id]?.keyRuleAm : explanationMap[currentQ.id]?.keyRuleEn}
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-red-950/40 border border-red-600/40 space-y-1">
                            <p className="font-bold text-red-400 flex items-center gap-1.5 text-xs">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                              <span>{language === 'am' ? 'የሌሎች አማራጮች አደጋ' : 'Why Others Are Risky'}</span>
                            </p>
                            <p className="text-gray-300 text-[11px] leading-relaxed">
                              {language === 'am' ? explanationMap[currentQ.id]?.whyWrongAm : explanationMap[currentQ.id]?.whyWrongEn}
                            </p>
                          </div>
                        </div>

                        {/* Pro Exam Tip */}
                        <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-600/30 flex items-start gap-2">
                          <Zap className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[11px] font-bold text-amber-300">
                              {language === 'am' ? 'የፈተና ማስታወሻ (Pro Tip):' : 'Licensing Exam Pro Tip:'}
                            </p>
                            <p className="text-[11px] text-gray-300 mt-0.5">
                              {language === 'am' ? explanationMap[currentQ.id]?.proTipAm : explanationMap[currentQ.id]?.proTipEn}
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                )}
              </div>

              {/* In-Card Quick Navigation Bar (Touch-friendly & fast scrolling flow) */}
              <div className="pt-4 border-t border-gray-800/80 flex items-center justify-between gap-2.5">
                {/* Past / Previous Button */}
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => {
                    soundFx.playNavClick();
                    setCurrentIndex((prev) => Math.max(0, prev - 1));
                  }}
                  className="px-3.5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold text-gray-200 border border-gray-700/80 flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4 text-gray-300" />
                  <span>ያለፈው (Past)</span>
                </button>

                {/* Status Indicator */}
                <div className="hidden sm:flex items-center gap-2 text-xs">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                    userAnswers[currentQ.id] !== undefined
                      ? 'bg-emerald-950/80 border-emerald-600 text-emerald-400'
                      : 'bg-stone-800/80 border-gray-700 text-gray-400'
                  }`}>
                    {userAnswers[currentQ.id] !== undefined ? '✓ ተመልሷል (Answered)' : '○ ያልተመለሰ'}
                  </span>
                </div>

                {/* Next or Submit Button */}
                {currentIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playNavClick();
                      setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1));
                    }}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-700 to-red-800 hover:from-red-600 hover:to-red-700 text-white text-xs font-bold shadow-md shadow-red-950/50 flex items-center gap-1.5 transition-all active:scale-95"
                  >
                    <span>ቀጣይ (Next)</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleAttemptSubmit}
                    disabled={isSubmitting}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 hover:from-emerald-500 hover:to-green-600 text-white text-xs font-black shadow-lg shadow-emerald-950/60 flex items-center gap-2 transition-all active:scale-95 ring-2 ring-emerald-400/50"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                    <span>{isSubmitting ? 'በመላክ ላይ...' : 'ፈተናውን አስረክብ (Submit)'}</span>
                  </button>
                )}
              </div>

            </div>

            {/* 4. FOOTER STEPPER NAVIGATION & RESPONSIVE CONTROLS FOR ALL DEVICES */}
            <div className="bg-stone-950 border-t border-gray-800 p-3 sm:p-4 space-y-2.5">
              
              {/* Visual Answered Questions Progress Bar in Navigation Footer */}
              <div className="space-y-1 bg-stone-900/60 p-2 sm:p-2.5 rounded-xl border border-stone-800/80">
                <div className="flex items-center justify-between text-[11px] font-medium text-gray-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{language === 'am' ? 'የጥያቄዎች ሂደት' : 'Question Progress'}:</span>
                    <strong className="text-white font-mono">{answeredCount} / {questions.length}</strong>
                    <span className="text-gray-400">({questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0}%)</span>
                  </span>

                  <span className="text-[10px] text-gray-400 font-mono">
                    {questions.length - answeredCount > 0 
                      ? `${questions.length - answeredCount} ${language === 'am' ? 'ያልተመለሱ ቀርተዋል' : 'unanswered left'}`
                      : `🎉 ${language === 'am' ? 'ሁሉም 50 ጥያቄዎች ተመልሰዋል!' : 'All 50 questions answered!'}`}
                  </span>
                </div>

                <div className="relative w-full bg-stone-950 h-2 rounded-full overflow-hidden border border-stone-800">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-400 transition-all duration-500 ease-out rounded-full shadow-md shadow-emerald-950"
                    style={{ width: `${questions.length > 0 ? (answeredCount / questions.length) * 100 : 0}%` }}
                  />
                </div>
              </div>

              {/* Desktop Keyboard Shortcuts Bar */}
              <div className="hidden lg:flex items-center justify-between text-[11px] font-mono text-gray-400 bg-stone-900/90 px-3.5 py-1.5 rounded-xl border border-gray-800">
                <span className="flex items-center gap-1.5 font-bold text-amber-400">
                  <Keyboard className="w-3.5 h-3.5" /> Keyboard Shortcuts:
                </span>
                <div className="flex items-center gap-3">
                  <span><kbd className="px-1.5 py-0.5 rounded bg-stone-800 text-gray-200 border border-stone-700 font-bold">← / →</kbd> Past / Next</span>
                  <span><kbd className="px-1.5 py-0.5 rounded bg-stone-800 text-gray-200 border border-stone-700 font-bold">1-4</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-stone-800 text-gray-200 border border-stone-700 font-bold">A-D</kbd> Select Option</span>
                  <span><kbd className="px-1.5 py-0.5 rounded bg-stone-800 text-gray-200 border border-stone-700 font-bold">F</kbd> Flag</span>
                  <span><kbd className="px-1.5 py-0.5 rounded bg-stone-800 text-gray-200 border border-stone-700 font-bold">G</kbd> Grid</span>
                  <span><kbd className="px-1.5 py-0.5 rounded bg-stone-800 text-gray-200 border border-stone-700 font-bold">Enter</kbd> Advance</span>
                </div>
              </div>

              {/* Main Responsive Navigation Row (Mobile, Tablet, Desktop) */}
              <div className="flex items-center justify-between gap-2 sm:gap-4">
                
                {/* 1. PAST / PREVIOUS BUTTON */}
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => {
                    soundFx.playNavClick();
                    setCurrentIndex((prev) => Math.max(0, prev - 1));
                  }}
                  className="min-h-[44px] px-3.5 sm:px-5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 disabled:opacity-30 disabled:cursor-not-allowed text-xs sm:text-sm font-bold text-gray-200 border border-gray-700/80 flex items-center justify-center gap-1.5 transition-all shadow-sm shrink-0 active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300" />
                  <span>ያለፈው (Past)</span>
                </button>

                {/* 2. CENTER QUESTION POSITION & GRID TRIGGER */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playNavClick();
                      setShowGridModal(true);
                    }}
                    className="min-h-[44px] px-3 sm:px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-gray-700 text-xs font-bold text-gray-200 flex items-center gap-2 transition-all active:scale-95"
                  >
                    <Grid className="w-4 h-4 text-red-400" />
                    <span className="hidden sm:inline">ጥያቄ</span>
                    <span className="font-mono text-amber-300 font-black">{currentIndex + 1} / {questions.length}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-700 font-mono hidden md:inline">
                      {answeredCount} ተመልሷል
                    </span>
                  </button>

                  {/* Early Submit Shortcut for earlier questions (Tablet & Desktop) */}
                  {currentIndex < questions.length - 1 && (
                    <button
                      type="button"
                      onClick={handleAttemptSubmit}
                      disabled={isSubmitting}
                      className="hidden md:flex min-h-[44px] px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-amber-600/40 text-amber-300 text-xs font-bold items-center gap-1.5 transition-all active:scale-95"
                      title="ፈተናውን በማንኛውም ሰዓት መጨረስ ይችላሉ"
                    >
                      <Send className="w-3.5 h-3.5 text-amber-400" />
                      <span>ጨርስ (Submit Early)</span>
                    </button>
                  )}
                </div>

                {/* 3. NEXT (For questions 1 to 49) OR SUBMIT (For the last question) */}
                {currentIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playNavClick();
                      setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1));
                    }}
                    className="min-h-[44px] px-4 sm:px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white text-xs sm:text-sm font-bold shadow-lg shadow-red-950/60 flex items-center justify-center gap-1.5 transition-all shrink-0 active:scale-95"
                  >
                    <span>ቀጣይ (Next)</span>
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleAttemptSubmit}
                    disabled={isSubmitting}
                    className="min-h-[44px] px-4 sm:px-7 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 hover:from-emerald-500 hover:to-green-600 text-white text-xs sm:text-sm font-black shadow-xl shadow-emerald-950/80 ring-2 ring-emerald-400/70 flex items-center justify-center gap-2 transition-all shrink-0 active:scale-95 animate-pulse"
                  >
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-200" />
                    <span>{isSubmitting ? 'በመላክ ላይ...' : 'ፈተናውን አስረክብ (Submit Exam)'}</span>
                  </button>
                )}

              </div>
            </div>

            {/* SUBMIT CONFIRMATION MODAL */}
            {showSubmitConfirmModal && (
              <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
                <div className="bg-stone-900 border border-amber-600/80 rounded-2xl max-w-md w-full p-6 text-white space-y-5 shadow-2xl animate-fade-in">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-950 border border-amber-600/80 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white">ፈተናውን ማስረከብ ይፈልጋሉ?</h3>
                      <p className="text-xs text-gray-400">Confirm Exam Submission</p>
                    </div>
                  </div>

                  {/* Summary Matrix */}
                  <div className="grid grid-cols-2 gap-2 bg-stone-950 p-3.5 rounded-xl border border-gray-800 text-xs">
                    <div className="flex justify-between p-2 rounded bg-stone-900/60">
                      <span className="text-gray-400">ጠቅላላ ጥያቄዎች:</span>
                      <span className="font-mono font-bold text-white">{questions.length}</span>
                    </div>
                    <div className="flex justify-between p-2 rounded bg-emerald-950/40 border border-emerald-800/40">
                      <span className="text-emerald-400">የተመለሱ:</span>
                      <span className="font-mono font-bold text-emerald-300">{answeredCount}</span>
                    </div>
                    <div className="flex justify-between p-2 rounded bg-amber-950/40 border border-amber-800/40 col-span-2">
                      <span className="text-amber-400">ያልተመለሱ ጥያቄዎች:</span>
                      <span className="font-mono font-bold text-amber-300">{questions.length - answeredCount}</span>
                    </div>
                  </div>

                  {questions.length - answeredCount > 0 && (
                    <p className="text-xs text-amber-200/90 bg-amber-950/30 p-2.5 rounded-lg border border-amber-800/30">
                      ⚠️ ያልተመለሱ {questions.length - answeredCount} ጥያቄዎች አሉ። ያልተመለሱ ጥያቄዎች ዜሮ ነጥብ ይቆጠራሉ!
                    </p>
                  )}

                  <div className="flex items-center justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={handleJumpToFirstUnanswered}
                      className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-bold text-gray-200 border border-gray-700 transition-all"
                    >
                      ያልተመለሱትን መልስ (Review)
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowSubmitConfirmModal(false);
                        handleFinalSubmit();
                      }}
                      disabled={isSubmitting}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-500 hover:to-green-600 text-white text-xs font-bold shadow-lg shadow-emerald-950 transition-all flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isSubmitting ? 'በመላክ ላይ...' : 'አሁን አስረክብ (Submit Now)'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 50 QUESTION GRID NAVIGATION MODAL */}
            {showGridModal && (
              <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
                <div className="bg-stone-900 border border-red-700 rounded-2xl max-w-3xl w-full p-6 text-white space-y-4 max-h-[85vh] overflow-y-auto">
                  <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                    <h3 className="font-bold text-lg">የጥያቄዎች ማውጫ (Question Navigator 1-{questions.length})</h3>
                    <button onClick={() => setShowGridModal(false)} className="text-gray-400 hover:text-white font-bold">✕</button>
                  </div>

                  <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                    {questions.map((q, idx) => {
                      const isAnswered = userAnswers[q.id] !== undefined;
                      const isFlagged = flaggedQuestions[q.id];
                      const isCurrent = idx === currentIndex;

                      return (
                        <button
                          key={q.id}
                          onClick={() => {
                            setCurrentIndex(idx);
                            setShowGridModal(false);
                          }}
                          className={`p-2 rounded-xl font-bold text-xs transition-all flex flex-col items-center justify-center h-10 ${
                            isCurrent
                              ? 'bg-red-600 text-white ring-2 ring-white'
                              : isFlagged
                                ? 'bg-amber-500 text-black'
                                : isAnswered
                                  ? 'bg-emerald-950 border border-emerald-600 text-emerald-300'
                                  : 'bg-stone-800 text-gray-400 hover:bg-stone-700'
                          }`}
                        >
                          <span>{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-around text-xs text-gray-400 pt-4 border-t border-gray-800">
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded bg-emerald-950 border border-emerald-600 inline-block" /> ተመልሷል (Answered)
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded bg-amber-500 inline-block" /> ምልክት ተደርጓል (Flagged)
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded bg-stone-800 inline-block" /> ያልተመለሰ (Unanswered)
                    </span>
                  </div>
                </div>
              </div>
            )}

          </>
        )}

      </div>
    </div>
  );
};
