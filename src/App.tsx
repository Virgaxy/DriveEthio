import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VehicleExplorer } from './components/VehicleExplorer';
import { CourseModules } from './components/CourseModules';
import { ContactSection } from './components/ContactSection';
import { DailyStudyTip } from './components/DailyStudyTip';
import { UserProgress } from './components/UserProgress';
import { PastExamPerformance } from './components/PastExamPerformance';
import { ExamPortalModal } from './components/ExamPortalModal';
import { ExamResultView } from './components/ExamResultView';
import { AdminDashboard } from './components/AdminDashboard';
import { PaymentModal } from './components/PaymentModal';
import { Footer } from './components/Footer';
import { CursorGlow } from './components/CursorGlow';
import { Language, ExamCategory, ExamResult, Question, SiteSettings } from './types';
import { fetchSiteSettings, DEFAULT_SITE_SETTINGS } from './services/api';

export default function App() {
  const [language, setLanguage] = useState<Language>('am');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [serverStatus, setServerStatus] = useState<boolean>(false);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);

  // Exam Engine State
  const [activeExamCategory, setActiveExamCategory] = useState<ExamCategory | null>(null);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [showAdminModal, setShowAdminModal] = useState<boolean>(false);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);

  // Load public site settings on boot
  useEffect(() => {
    const loadSettings = async () => {
      const settings = await fetchSiteSettings();
      if (settings) {
        setSiteSettings(settings);
      }
    };
    loadSettings();
  }, []);

  // Check Local Backend Server Health Ping
  useEffect(() => {
    const checkServer = async () => {
      try {
        const res = await fetch('/api/health');
        if (res.ok) {
          setServerStatus(true);
        } else {
          setServerStatus(false);
        }
      } catch (err) {
        setServerStatus(false);
      }
    };
    checkServer();

    const interval = setInterval(checkServer, 15000);
    return () => clearInterval(interval);
  }, []);

  // Smooth scroll handler
  const handleNavigateSection = (section: string) => {
    setActiveSection(section);
    if (section === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(section);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Launch Exam
  const handleLaunchExam = (category: ExamCategory) => {
    setActiveExamCategory(category);
  };

  // Handle Exam Completion
  const handleExamComplete = (result: ExamResult, questions: Question[]) => {
    setActiveExamCategory(null);
    setExamResult(result);
    setExamQuestions(questions);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans relative ${
      isDarkMode ? 'bg-zinc-950 text-gray-100' : 'bg-[#faf6f0] text-[#3b1a08]'
    }`}>
      
      {/* Dynamic Cursor Glow Effect */}
      <CursorGlow isDarkMode={isDarkMode} />

      {/* Header Navbar */}
      <Navbar
        language={language}
        setLanguage={setLanguage}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        activeSection={activeSection}
        setActiveSection={handleNavigateSection}
        onOpenFinalExam={() => handleLaunchExam('final')}
        onOpenAdmin={() => setShowAdminModal(true)}
        onOpenPayment={() => setShowPaymentModal(true)}
        serverStatus={serverStatus}
        siteSettings={siteSettings}
      />

      {/* Hero Section */}
      <HeroSection
        language={language}
        isDarkMode={isDarkMode}
        onStartExam={() => handleLaunchExam('final')}
        onExploreParts={() => handleNavigateSection('explorer')}
        onSelectCategory={(cat) => handleLaunchExam(cat)}
        onOpenPayment={() => setShowPaymentModal(true)}
        siteSettings={siteSettings}
      />

      {/* AI Powered Daily Driving Theory Study Tip */}
      <DailyStudyTip language={language} isDarkMode={isDarkMode} />

      {/* Candidate Progress Dashboard & Module Readiness */}
      <UserProgress
        language={language}
        isDarkMode={isDarkMode}
        onStartExam={() => handleLaunchExam('final')}
      />

      {/* Past Exam Performance Chart & Session Logs */}
      <PastExamPerformance
        language={language}
        isDarkMode={isDarkMode}
        onRetakeExam={() => handleLaunchExam('final')}
        siteSettings={siteSettings}
      />

      {/* Interactive Vehicle Explorer & Visual Part Glossary */}
      <VehicleExplorer language={language} isDarkMode={isDarkMode} />

      {/* Course Practice Modules */}
      <CourseModules
        language={language}
        isDarkMode={isDarkMode}
        onStartCategoryExam={(cat) => handleLaunchExam(cat)}
      />

      {/* Official Support & Contact Section */}
      <ContactSection
        language={language}
        isDarkMode={isDarkMode}
        siteSettings={siteSettings}
      />

      {/* Footer */}
      <Footer
        language={language}
        isDarkMode={isDarkMode}
        onOpenFinalExam={() => handleLaunchExam('final')}
        onOpenAdmin={() => setShowAdminModal(true)}
        setActiveSection={handleNavigateSection}
        serverStatus={serverStatus}
        siteSettings={siteSettings}
      />

      {/* PAYMENT PORTAL MODAL (CBE Mobile Banking & TeleBirr) */}
      {showPaymentModal && (
        <PaymentModal
          language={language}
          onClose={() => setShowPaymentModal(false)}
        />
      )}

      {/* EXAM PORTAL MODAL (100 Qs + 3-Hour Countdown Timer) */}
      {activeExamCategory && (
        <ExamPortalModal
          category={activeExamCategory}
          language={language}
          onClose={() => setActiveExamCategory(null)}
          onExamComplete={handleExamComplete}
        />
      )}

      {/* EXAM RESULT & PASS/FAIL CERTIFICATE VIEW */}
      {examResult && (
        <ExamResultView
          result={examResult}
          questions={examQuestions}
          language={language}
          onRetake={() => {
            const cat = examResult.examCategory;
            setExamResult(null);
            handleLaunchExam(cat);
          }}
          onClose={() => setExamResult(null)}
        />
      )}

      {/* ADMIN DASHBOARD MODAL */}
      {showAdminModal && (
        <AdminDashboard
          language={language}
          onClose={() => setShowAdminModal(false)}
          siteSettings={siteSettings}
          onSettingsUpdated={(updated) => setSiteSettings(updated)}
        />
      )}


    </div>
  );
}

