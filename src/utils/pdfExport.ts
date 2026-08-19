import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ExamResult, ExamCategory } from '../types';

export interface PDFExportOptions {
  history: ExamResult[];
  searchedPhone?: string;
  candidateName?: string;
  siteName?: string;
}

export function generatePerformancePDF({
  history,
  searchedPhone,
  candidateName,
  siteName = 'DriveEthio'
}: PDFExportOptions): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;

  // Filter or sort history chronologically
  const sortedHistory = [...history].sort(
    (a, b) => new Date(a.submissionDate).getTime() - new Date(b.submissionDate).getTime()
  );

  const totalExams = sortedHistory.length;
  const passedExams = sortedHistory.filter(h => h.status === 'PASS').length;
  const failedExams = totalExams - passedExams;
  const passRate = totalExams > 0 ? Math.round((passedExams / totalExams) * 100) : 0;
  const highestScore = totalExams > 0 ? Math.max(...sortedHistory.map(h => h.percentage)) : 0;
  const avgScore = totalExams > 0 ? Math.round(sortedHistory.reduce((acc, h) => acc + h.percentage, 0) / totalExams) : 0;

  // Identify candidate name
  const effectiveCandidateName = candidateName || (sortedHistory.length > 0 ? sortedHistory[0].fullName : 'Candidate / Student');
  const effectivePhone = searchedPhone || (sortedHistory.length > 0 ? sortedHistory[0].phoneNumber : 'N/A');
  const reportRef = `REP-ETH-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`;
  const generationDate = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  // Category breakdown calculation
  const categories: ExamCategory[] = ['mechanics', 'signs', 'safety', 'behavior', 'final'];
  const categoryLabels: Record<ExamCategory, string> = {
    mechanics: 'Vehicle Mechanics & Safety',
    signs: 'Road Signs & Signals',
    safety: 'Traffic Laws & Road Safety',
    behavior: 'Driver Psychology & Behavioral Science',
    final: '50-Question Final Mock'
  };

  const categoryStats = categories.map(cat => {
    const catItems = sortedHistory.filter(h => h.examCategory === cat);
    const catCount = catItems.length;
    const catPassed = catItems.filter(h => h.status === 'PASS').length;
    const catAvg = catCount > 0 ? Math.round(catItems.reduce((a, b) => a + b.percentage, 0) / catCount) : 0;
    const catPassRate = catCount > 0 ? Math.round((catPassed / catCount) * 100) : 0;
    return {
      category: cat,
      label: categoryLabels[cat],
      attempts: catCount,
      passed: catPassed,
      avgScore: catAvg,
      passRate: catPassRate,
      status: catCount === 0 ? 'Not Taken' : catAvg >= 75 ? 'Proficient' : 'Needs Practice'
    };
  });

  // --- HEADER SECTION ---
  // Top Banner
  doc.setFillColor(153, 27, 27); // #991B1B (Deep Crimson)
  doc.rect(0, 0, pageWidth, 28, 'F');

  // Accent Line
  doc.setFillColor(217, 119, 6); // #D97706 (Amber)
  doc.rect(0, 28, pageWidth, 2, 'F');

  // Header Title
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(`${siteName.toUpperCase()} 2026`, margin, 12);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('ETHIOPIAN DRIVER LICENSING EXAMINATION & LEARNING PORTAL', margin, 18);
  doc.text('Official Candidate Performance & Progress Report', margin, 23);

  // Right-aligned report metadata in header
  doc.setFontSize(8);
  doc.text(`Ref: ${reportRef}`, pageWidth - margin, 12, { align: 'right' });
  doc.text(`Issued: ${generationDate}`, pageWidth - margin, 18, { align: 'right' });
  doc.text('Pass Mark Standard: 75%', pageWidth - margin, 23, { align: 'right' });

  let currentY = 36;

  // --- CANDIDATE INFO STRIP ---
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, currentY, pageWidth - (margin * 2), 20, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  doc.text('CANDIDATE NAME:', margin + 4, currentY + 7);
  doc.text('CONTACT PHONE:', margin + 4, currentY + 14);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  doc.text(effectiveCandidateName, margin + 40, currentY + 7);
  doc.text(effectivePhone, margin + 40, currentY + 14);

  // Right side of candidate info: Overall Readiness Badge
  const readinessText = passRate >= 75 && avgScore >= 75
    ? 'EXAM READY (Qualified)'
    : avgScore >= 60
    ? 'INTERMEDIATE (Near Readiness)'
    : 'PRACTICE REQUIRED';
  const badgeBg = passRate >= 75 && avgScore >= 75 ? [220, 252, 231] : avgScore >= 60 ? [254, 243, 199] : [254, 226, 226];
  const badgeTextCol = passRate >= 75 && avgScore >= 75 ? [22, 101, 52] : avgScore >= 60 ? [146, 64, 14] : [153, 27, 27];

  doc.setFillColor(badgeBg[0], badgeBg[1], badgeBg[2]);
  doc.setDrawColor(badgeTextCol[0], badgeTextCol[1], badgeTextCol[2]);
  doc.roundedRect(pageWidth - margin - 75, currentY + 3.5, 71, 13, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(badgeTextCol[0], badgeTextCol[1], badgeTextCol[2]);
  doc.text('READINESS STATUS:', pageWidth - margin - 71, currentY + 8);
  doc.setFontSize(8.5);
  doc.text(readinessText, pageWidth - margin - 71, currentY + 13.5);

  currentY += 26;

  // --- EXECUTIVE SCORECARD METRICS (4 CARDS) ---
  const cardWidth = (pageWidth - (margin * 2) - 9) / 4;
  const cardHeight = 18;

  const metrics = [
    { title: 'TOTAL EXAMS', val: `${totalExams}`, sub: `${passedExams} passed / ${failedExams} failed`, color: [15, 23, 42] },
    { title: 'HIGHEST SCORE', val: `${highestScore}%`, sub: highestScore >= 75 ? 'Above Pass Mark' : 'Below 75% Mark', color: [217, 119, 6] },
    { title: 'AVERAGE SCORE', val: `${avgScore}%`, sub: `Overall Cumulative`, color: avgScore >= 75 ? [5, 150, 105] : [220, 38, 38] },
    { title: 'PASS RATE', val: `${passRate}%`, sub: totalExams > 0 ? `${passRate >= 75 ? 'Eligible' : 'Target: 75%+'}` : 'No records', color: passRate >= 75 ? [5, 150, 105] : [220, 38, 38] }
  ];

  metrics.forEach((m, idx) => {
    const cardX = margin + idx * (cardWidth + 3);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(cardX, currentY, cardWidth, cardHeight, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(100, 116, 139);
    doc.text(m.title, cardX + 3, currentY + 4.5);

    doc.setFontSize(11);
    doc.setTextColor(m.color[0], m.color[1], m.color[2]);
    doc.text(m.val, cardX + 3, currentY + 11.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.setTextColor(100, 116, 139);
    doc.text(m.sub, cardX + 3, currentY + 15.5);
  });

  currentY += cardHeight + 6;

  // --- SECTION: CATEGORY PROFICIENCY MATRIX ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text('1. MODULE & CATEGORY PROFICIENCY BREAKDOWN', margin, currentY);

  currentY += 2;

  const categoryRows = categoryStats.map(c => [
    c.label,
    c.attempts.toString(),
    c.passed.toString(),
    `${c.avgScore}%`,
    `${c.passRate}%`,
    c.status
  ]);

  autoTable(doc, {
    startY: currentY,
    margin: { left: margin, right: margin },
    head: [['Module / Subject Area', 'Attempts', 'Passed', 'Avg Score', 'Pass Rate', 'Status']],
    body: categoryRows,
    theme: 'grid',
    headStyles: {
      fillColor: [153, 27, 27],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
      cellPadding: 2
    },
    bodyStyles: {
      fontSize: 7.5,
      cellPadding: 2,
      textColor: [30, 41, 59]
    },
    columnStyles: {
      0: { cellWidth: 65, fontStyle: 'bold' },
      1: { halign: 'center' },
      2: { halign: 'center' },
      3: { halign: 'center', fontStyle: 'bold' },
      4: { halign: 'center', fontStyle: 'bold' },
      5: { halign: 'center', fontStyle: 'bold' }
    },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index === 5) {
        const val = data.cell.raw;
        if (val === 'Proficient') {
          data.cell.styles.textColor = [5, 150, 105];
        } else if (val === 'Needs Practice') {
          data.cell.styles.textColor = [220, 38, 38];
        } else {
          data.cell.styles.textColor = [100, 116, 139];
        }
      }
    }
  });

  // @ts-expect-error autoTable adds lastAutoTable to jsPDF instance
  currentY = doc.lastAutoTable.finalY + 6;

  // --- SECTION: DETAILED EXAM SESSION LOGS ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text('2. CHRONOLOGICAL EXAM ATTEMPT LOGS', margin, currentY);

  currentY += 2;

  const sessionRows = sortedHistory.map((item, index) => {
    const dateFormatted = new Date(item.submissionDate).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    const mins = Math.floor((item.timeElapsedSeconds || 0) / 60);
    const secs = (item.timeElapsedSeconds || 0) % 60;
    const timeSpent = `${mins}m ${secs}s`;
    const catName = categoryLabels[item.examCategory] || item.examCategory.toUpperCase();

    return [
      `#${index + 1}`,
      dateFormatted,
      catName,
      `${item.score}/${item.totalQuestions}`,
      `${item.percentage}%`,
      timeSpent,
      item.status
    ];
  });

  if (sessionRows.length === 0) {
    sessionRows.push(['-', 'No exam records recorded yet', '-', '-', '-', '-', '-']);
  }

  autoTable(doc, {
    startY: currentY,
    margin: { left: margin, right: margin },
    head: [['#', 'Date & Time', 'Exam Subject', 'Raw Score', 'Percentage', 'Duration', 'Result']],
    body: sessionRows,
    theme: 'striped',
    headStyles: {
      fillColor: [30, 41, 59],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
      cellPadding: 2
    },
    bodyStyles: {
      fontSize: 7.5,
      cellPadding: 2,
      textColor: [30, 41, 59]
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 10 },
      1: { cellWidth: 38 },
      2: { cellWidth: 52 },
      3: { halign: 'center', cellWidth: 22 },
      4: { halign: 'center', cellWidth: 22, fontStyle: 'bold' },
      5: { halign: 'center', cellWidth: 20 },
      6: { halign: 'center', cellWidth: 18, fontStyle: 'bold' }
    },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index === 6) {
        if (data.cell.raw === 'PASS') {
          data.cell.styles.textColor = [5, 150, 105];
          data.cell.styles.fontStyle = 'bold';
        } else if (data.cell.raw === 'FAIL') {
          data.cell.styles.textColor = [220, 38, 38];
          data.cell.styles.fontStyle = 'bold';
        }
      }
    }
  });

  // @ts-expect-error autoTable adds lastAutoTable to doc
  currentY = doc.lastAutoTable.finalY + 6;

  // Check if we need a new page or have room for recommendations and verification block
  if (currentY > pageHeight - 45) {
    doc.addPage();
    currentY = 20;
  }

  // --- SECTION: STUDY RECOMMENDATIONS & NEXT STEPS ---
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, currentY, pageWidth - (margin * 2), 22, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(153, 27, 27);
  doc.text('OFFICIAL LICENSING EXAM RECOMMENDATIONS:', margin + 4, currentY + 5.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);

  let recommendation = 'Candidate has maintained passing consistency across tests and is recommended to schedule the official Ethiopian Road Transport Authority exam.';
  if (passRate < 75 || avgScore < 75) {
    recommendation = 'Focus specifically on Road Signs & Traffic Signals and Vehicle Mechanics modules before attempting the final 50-question licensing exam. Achieve 75%+ in all mock tests.';
  }

  doc.text(`* Standard: 75% (minimum 38/50 correct answers required for official driving license qualification).`, margin + 4, currentY + 11);
  doc.text(`* Assessment: ${recommendation}`, margin + 4, currentY + 16.5, { maxWidth: pageWidth - (margin * 2) - 8 });

  currentY += 28;

  // --- FOOTER & SIGN-OFF / WATERMARK ---
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, pageHeight - 16, pageWidth - margin, pageHeight - 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(148, 163, 184);
  doc.text(
    'DriveEthio 2026 • Verified Electronic Performance Record • Generated automatically for candidate study review.',
    margin,
    pageHeight - 11
  );

  doc.text(
    `Page ${doc.getNumberOfPages()} of ${doc.getNumberOfPages()} • Ref: ${reportRef}`,
    pageWidth - margin,
    pageHeight - 11,
    { align: 'right' }
  );

  return doc;
}

export function downloadPerformancePDF(options: PDFExportOptions, filename?: string) {
  const doc = generatePerformancePDF(options);
  const cleanPhone = options.searchedPhone ? options.searchedPhone.replace(/\D/g, '') : 'all';
  const defaultName = `DriveEthio_Performance_Report_${cleanPhone}_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(filename || defaultName);
}
