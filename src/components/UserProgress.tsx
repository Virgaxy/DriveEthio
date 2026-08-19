import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { 
  CheckSquare, Square, Award, BookOpen, Layers, CheckCircle2, 
  PlayCircle, BarChart2, AlertTriangle, Sparkles, TrendingUp, 
  Flame, HelpCircle, ArrowRight, Brain, ShieldAlert
} from 'lucide-react';
import { Language, ExamCategory } from '../types';

interface UserProgressProps {
  language: Language;
  isDarkMode: boolean;
  onStartExam?: (category?: ExamCategory) => void;
}

interface ModuleStatus {
  id: string;
  titleAm: string;
  titleEn: string;
  category: ExamCategory;
  completed: boolean;
}

interface TopicMasteryData {
  topicKey: string;
  titleAm: string;
  titleEn: string;
  category: ExamCategory;
  descriptionAm: string;
  descriptionEn: string;
  scores: number[]; // e.g. [55, 62, 70, 68, 74, 72] for Sessions 1..5 + Current
  averageScore: number;
  struggleLevel: 'high_struggle' | 'moderate' | 'mastered';
}

const INITIAL_MODULES: ModuleStatus[] = [
  { id: 'm1', titleAm: 'የትራፊክ ምልክቶችና ትርጉማቸው (Road Signs)', titleEn: 'Traffic Signs & Meanings', category: 'signs', completed: true },
  { id: 'm2', titleAm: 'የመንገድ ቅድሚያና ማለፍ ሕጎች (Right of Way)', titleEn: 'Right of Way & Overtaking', category: 'safety', completed: true },
  { id: 'm3', titleAm: 'የአሽከርካሪ ስነ-ልቦናና ባህሪ ሳይንስ (Driver Psychology & Behavior)', titleEn: 'Driver Psychology & Behavioral Science', category: 'behavior', completed: false },
  { id: 'm4', titleAm: 'የመኪና መካኒክስና የውስጥ አካላት (Vehicle Mechanics)', titleEn: 'Vehicle Mechanics & Safety', category: 'mechanics', completed: false },
  { id: 'm5', titleAm: 'የአውራ ጎዳና ደህንነትና የፍጥነት ወሰን (Highway Code)', titleEn: 'Highway Driving & Speed Limits', category: 'safety', completed: false },
  { id: 'm6', titleAm: 'የመጀመሪያ እርዳታና ድንገተኛ አደጋ (First Aid & Emergency)', titleEn: 'First Aid & Emergency Handling', category: 'safety', completed: false }
];

const TOPIC_HEATMAP_DATA: TopicMasteryData[] = [
  {
    topicKey: 'signs',
    titleAm: 'የትራፊክ ምልክቶችና መብራቶች',
    titleEn: 'Traffic Signs & Road Markings',
    category: 'signs',
    descriptionAm: 'የማስጠንቀቂያ፣ የክልከላ እና የመረጃ ሰሌዳዎች ትርጓሜ',
    descriptionEn: 'Regulatory, warning, and guide road signage recognition',
    scores: [78, 82, 85, 90, 88, 92],
    averageScore: 86,
    struggleLevel: 'mastered'
  },
  {
    topicKey: 'right_of_way',
    titleAm: 'የመንገድ ቅድሚያና አደባባይ (Right-of-Way)',
    titleEn: 'Right of Way & Roundabouts',
    category: 'safety',
    descriptionAm: 'ያልተቆጣጠሩ መገናኛዎችና የቀኝ እጅ ቅድሚያ ደንብ',
    descriptionEn: 'Intersection priority rules, roundabout merges & yielding',
    scores: [45, 52, 58, 60, 64, 62],
    averageScore: 57,
    struggleLevel: 'high_struggle'
  },
  {
    topicKey: 'behavioral_science',
    titleAm: 'የአሽከርካሪ ስነ-ልቦናና ባህሪ ሳይንስ',
    titleEn: 'Behavioral Science & Driver Psychology',
    category: 'behavior',
    descriptionAm: 'የስሜት ቁጥጥር፣ ድካም፣ ትኩረት መዘናጋትና አደጋን አስቀድሞ መገመት',
    descriptionEn: 'Emotional regulation, fatigue, distraction & hazard anticipation',
    scores: [50, 58, 62, 70, 75, 76],
    averageScore: 65,
    struggleLevel: 'moderate'
  },
  {
    topicKey: 'mechanics',
    titleAm: 'የተሽከርካሪ መካኒክስና ቴክኒክ',
    titleEn: 'Vehicle Mechanics & Diagnostics',
    category: 'mechanics',
    descriptionAm: 'የሞተር ሙቀት፣ የፍሬን ግፊትና የዘይት ዝውውር መቆጣጠር',
    descriptionEn: 'Engine cooling, braking hydraulics, and fluids maintenance',
    scores: [60, 65, 68, 72, 78, 80],
    averageScore: 71,
    struggleLevel: 'moderate'
  },
  {
    topicKey: 'highway_speed',
    titleAm: 'የፍጥነት ወሰንና አውራ ጎዳና',
    titleEn: 'Speed Limits & Highway Code',
    category: 'safety',
    descriptionAm: 'የከተማና የአውራ ጎዳና የፍጥነት ገደብና የርቀት ክፍተት',
    descriptionEn: 'Speed adaptation (velocitization) and 3-4 second rule',
    scores: [70, 72, 80, 84, 88, 89],
    averageScore: 81,
    struggleLevel: 'mastered'
  },
  {
    topicKey: 'emergency',
    titleAm: 'ድንገተኛ ብሬክና የመከላከል ማሽከርከር',
    titleEn: 'Emergency Maneuvers & Defensive Driving',
    category: 'safety',
    descriptionAm: 'የፍሬን መበላሸት፣ የጎማ መፈንዳትና የዝናብ አደጋዎችን መቆጣጠር',
    descriptionEn: 'Brake failure response, tire blowouts & hydroplaning control',
    scores: [48, 50, 55, 62, 60, 58],
    averageScore: 56,
    struggleLevel: 'high_struggle'
  }
];

export const UserProgress: React.FC<UserProgressProps> = ({ language, isDarkMode, onStartExam }) => {
  const [modules, setModules] = useState<ModuleStatus[]>(() => {
    const saved = localStorage.getItem('driveethio_user_modules');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.length >= INITIAL_MODULES.length) return parsed;
      } catch (e) {
        return INITIAL_MODULES;
      }
    }
    return INITIAL_MODULES;
  });

  const [examAttempts, setExamAttempts] = useState<number>(() => {
    const attempts = localStorage.getItem('driveethio_attempts_count');
    return attempts ? parseInt(attempts, 10) : 1;
  });

  const [hoveredCell, setHoveredCell] = useState<{
    topic: TopicMasteryData;
    sessionIdx: number;
    score: number;
    x: number;
    y: number;
  } | null>(null);

  const [selectedFilter, setSelectedFilter] = useState<'all' | 'high_struggle' | 'moderate' | 'mastered'>('all');

  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    localStorage.setItem('driveethio_user_modules', JSON.stringify(modules));
  }, [modules]);

  const toggleModule = (id: string) => {
    setModules(prev =>
      prev.map(m => (m.id === id ? { ...m, completed: !m.completed } : m))
    );
  };

  const completedModulesCount = modules.filter(m => m.completed).length;
  const totalModules = modules.length;
  const moduleProgressPct = Math.round((completedModulesCount / totalModules) * 100);

  // Computed Readiness Score
  const readinessIndex = Math.round(moduleProgressPct * 0.6 + (examAttempts > 0 ? 35 : 0));
  const isExamReady = readinessIndex >= 75;

  const sessions = ['Session 1', 'Session 2', 'Session 3', 'Session 4', 'Session 5', 'Current Level'];
  const sessionLabelsAm = ['ሙከራ 1', 'ሙከራ 2', 'ሙከራ 3', 'ሙከራ 4', 'ሙከራ 5', 'የአሁን ደረጃ'];

  // D3 Heatmap Rendering
  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const containerWidth = svgRef.current.parentElement?.clientWidth || 800;
    const margin = { top: 40, right: 30, bottom: 20, left: language === 'am' ? 240 : 220 };
    const width = Math.max(700, containerWidth) - margin.left - margin.right;
    const height = TOPIC_HEATMAP_DATA.length * 52;

    svg.attr('viewBox', `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`);

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    // X and Y scales
    const xScale = d3.scaleBand()
      .domain(sessions)
      .range([0, width])
      .padding(0.08);

    const yScale = d3.scaleBand()
      .domain(TOPIC_HEATMAP_DATA.map(d => d.topicKey))
      .range([0, height])
      .padding(0.12);

    // Color Interpolator: Red (<60%) -> Amber (60-79%) -> Emerald (>=80%)
    const getColor = (score: number) => {
      if (score < 60) return '#ef4444'; // Red (Struggle)
      if (score < 75) return '#f59e0b'; // Amber (Review)
      if (score < 85) return '#10b981'; // Emerald (Good)
      return '#059669'; // Dark Emerald (Mastered)
    };

    // Draw Column Headers
    sessions.forEach((sess, i) => {
      const x = (xScale(sess) || 0) + xScale.bandwidth() / 2;
      g.append('text')
        .attr('x', x)
        .attr('y', -14)
        .attr('text-anchor', 'middle')
        .attr('font-size', '11px')
        .attr('font-family', 'monospace')
        .attr('font-weight', 'bold')
        .attr('fill', isDarkMode ? '#9ca3af' : '#4b5563')
        .text(language === 'am' ? sessionLabelsAm[i] : sess);
    });

    // Draw Rows and Topic Labels
    TOPIC_HEATMAP_DATA.forEach((topic) => {
      const y = (yScale(topic.topicKey) || 0) + yScale.bandwidth() / 2;

      // Topic Row Label
      const textGroup = g.append('g')
        .attr('transform', `translate(-12, ${y})`)
        .attr('cursor', 'pointer')
        .on('click', () => {
          if (onStartExam) onStartExam(topic.category);
        });

      textGroup.append('text')
        .attr('text-anchor', 'end')
        .attr('dominant-baseline', 'middle')
        .attr('font-size', '12px')
        .attr('font-weight', 'bold')
        .attr('fill', isDarkMode ? '#f3f4f6' : '#111827')
        .text(language === 'am' ? topic.titleAm : topic.titleEn);

      // Render Heatmap Cells for this topic
      topic.scores.forEach((score, sIdx) => {
        const sessName = sessions[sIdx];
        const cellX = xScale(sessName) || 0;
        const cellY = yScale(topic.topicKey) || 0;
        const cellWidth = xScale.bandwidth();
        const cellHeight = yScale.bandwidth();
        const cellColor = getColor(score);

        const cellGroup = g.append('g')
          .attr('class', 'heatmap-cell-group')
          .style('cursor', 'pointer');

        // Cell Background Rect
        const rect = cellGroup.append('rect')
          .attr('x', cellX)
          .attr('y', cellY)
          .attr('width', cellWidth)
          .attr('height', cellHeight)
          .attr('rx', 8)
          .attr('ry', 8)
          .attr('fill', cellColor)
          .attr('fill-opacity', isDarkMode ? 0.85 : 0.9)
          .attr('stroke', isDarkMode ? '#18181b' : '#ffffff')
          .attr('stroke-width', 2)
          .style('transition', 'all 0.2s ease');

        // Score Text Inside Cell
        cellGroup.append('text')
          .attr('x', cellX + cellWidth / 2)
          .attr('y', cellY + cellHeight / 2)
          .attr('text-anchor', 'middle')
          .attr('dominant-baseline', 'central')
          .attr('font-size', '12px')
          .attr('font-family', 'monospace')
          .attr('font-weight', 'bold')
          .attr('fill', '#ffffff')
          .style('pointer-events', 'none')
          .text(`${score}%`);

        // Interactive Tooltip Events
        cellGroup
          .on('mouseenter', function (event) {
            rect.attr('stroke', '#ffffff').attr('stroke-width', 3).attr('fill-opacity', 1);
            const rectBox = (this as SVGGElement).getBoundingClientRect();
            setHoveredCell({
              topic,
              sessionIdx: sIdx,
              score,
              x: rectBox.left + rectBox.width / 2,
              y: rectBox.top
            });
          })
          .on('mouseleave', function () {
            rect.attr('stroke', isDarkMode ? '#18181b' : '#ffffff').attr('stroke-width', 2).attr('fill-opacity', isDarkMode ? 0.85 : 0.9);
            setHoveredCell(null);
          })
          .on('click', () => {
            if (onStartExam) onStartExam(topic.category);
          });
      });
    });

  }, [language, isDarkMode, onStartExam]);

  // Identify struggling topics
  const strugglingTopics = TOPIC_HEATMAP_DATA.filter(t => t.struggleLevel === 'high_struggle');
  const moderateTopics = TOPIC_HEATMAP_DATA.filter(t => t.struggleLevel === 'moderate');
  const masteredTopics = TOPIC_HEATMAP_DATA.filter(t => t.struggleLevel === 'mastered');

  return (
    <div id="progress" className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className={`p-6 sm:p-8 rounded-3xl border transition-all shadow-2xl space-y-8 ${
        isDarkMode
          ? 'bg-gradient-to-br from-stone-900 via-zinc-950 to-emerald-950/20 border-emerald-500/20 shadow-black'
          : 'bg-white border-stone-200 shadow-stone-100'
      }`}>
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-800/40 pb-6">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${
              isDarkMode ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-emerald-600 text-white'
            }`}>
              <BarChart2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className={`font-black text-xl sm:text-2xl tracking-tight ${
                  isDarkMode ? 'text-white' : 'text-stone-900'
                }`}>
                  {language === 'am' ? 'የተማሪው የትምህርትና እድገት ሁኔታ' : 'Learning Analytics & Topic Heatmap'}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-red-950/80 border border-red-500/40 text-red-300">
                  D3.js POWERED
                </span>
              </div>
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-stone-600'}`}>
                {language === 'am'
                  ? 'በየትኞቹ የመንገድ ሕግጋትና ስነ-ልቦና ርዕሶች ላይ ተደጋጋሚ ድክመት እንዳለቦት በD3.js Heatmap ይመልከቱ'
                  : 'Interactive D3.js heatmap visualizing your topic mastery and recurring traffic law struggle areas.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className={`px-4 py-2 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider border flex items-center gap-2 ${
              isExamReady
                ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                : 'bg-amber-950/80 border-amber-500 text-amber-300'
            }`}>
              <CheckCircle2 className="w-4 h-4" />
              <span>{isExamReady ? (language === 'am' ? 'ለፈተና ዝግጁ! (EXAM READY)' : 'READY FOR EXAM') : (language === 'am' ? 'በትምህርት ላይ (IN PROGRESS)' : 'IN PROGRESS')}</span>
            </span>
          </div>
        </div>

        {/* Progress Bar Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Module Completion Bar */}
          <div className={`p-5 rounded-2xl border space-y-3 ${
            isDarkMode ? 'bg-stone-950/80 border-stone-800' : 'bg-stone-50 border-stone-200'
          }`}>
            <div className="flex items-center justify-between text-xs font-mono font-bold">
              <span className="text-gray-400 uppercase">የሞጁሎች ማጠናቀቂያ (Completed Modules)</span>
              <span className="text-emerald-400">{completedModulesCount} / {totalModules}</span>
            </div>
            
            <div className="w-full bg-stone-800 h-3.5 rounded-full overflow-hidden p-0.5 border border-stone-700">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${moduleProgressPct}%` }}
              />
            </div>

            <p className="text-[11px] text-gray-400">
              {moduleProgressPct}% of comprehensive learning modules completed
            </p>
          </div>

          {/* Exam Attempts Bar */}
          <div className={`p-5 rounded-2xl border space-y-3 ${
            isDarkMode ? 'bg-stone-950/80 border-stone-800' : 'bg-stone-50 border-stone-200'
          }`}>
            <div className="flex items-center justify-between text-xs font-mono font-bold">
              <span className="text-gray-400 uppercase">የፈተና ሙከራዎች (Exams Attempted)</span>
              <span className="text-amber-400">{examAttempts} / 3 Attempts</span>
            </div>

            <div className="w-full bg-stone-800 h-3.5 rounded-full overflow-hidden p-0.5 border border-stone-700">
              <div
                className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(examAttempts / 3) * 100}%` }}
              />
            </div>

            <p className="text-[11px] text-gray-400">
              Remaining: {Math.max(0, 3 - examAttempts)} allowed exam sessions
            </p>
          </div>

          {/* Readiness Index Bar */}
          <div className={`p-5 rounded-2xl border space-y-3 ${
            isDarkMode ? 'bg-stone-950/80 border-stone-800' : 'bg-stone-50 border-stone-200'
          }`}>
            <div className="flex items-center justify-between text-xs font-mono font-bold">
              <span className="text-gray-400 uppercase">አጠቃላይ ዝግጁነት (Readiness Index)</span>
              <span className="text-red-400">{readinessIndex}%</span>
            </div>

            <div className="w-full bg-stone-800 h-3.5 rounded-full overflow-hidden p-0.5 border border-stone-700">
              <div
                className="bg-gradient-to-r from-red-600 to-red-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${readinessIndex}%` }}
              />
            </div>

            <p className="text-[11px] text-gray-400">
              Ethiopian licensing pass mark: 75% (38/50 correct)
            </p>
          </div>

        </div>

        {/* ========================================== */}
        {/* D3.JS TRAFFIC LAW TOPIC STRUGGLE HEATMAP */}
        {/* ========================================== */}
        <div className={`p-6 rounded-3xl border space-y-6 ${
          isDarkMode ? 'bg-stone-950/90 border-stone-800' : 'bg-stone-50/80 border-stone-200'
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-500" />
                <h4 className={`font-black text-base sm:text-lg ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>
                  {language === 'am' ? 'የተማሪው የርዕሶች ድክመትና ብቃት ካርታ (Traffic Law Topic Heatmap)' : 'Topic Weakness & Struggle Heatmap'}
                </h4>
              </div>
              <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-stone-600'}`}>
                {language === 'am'
                  ? 'ቀይ (ድክመት <60%) • ቢጫ (ክለሳ የሚያስፈልገው 60-79%) • አረንጓዴ (ብቃት >=80%)'
                  : 'Red (<60% Struggle) • Amber (60-79% Review) • Green (>=80% Mastered)'}
              </p>
            </div>

            {/* Heatmap Legend */}
            <div className="flex items-center gap-2 text-[11px] font-mono">
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-red-500 inline-block" />
                <span className="text-gray-400">&lt;60% {language === 'am' ? 'ድክመት' : 'Struggle'}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-amber-500 inline-block" />
                <span className="text-gray-400">60-79% {language === 'am' ? 'ክለሳ' : 'Review'}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-emerald-500 inline-block" />
                <span className="text-gray-400">80%+ {language === 'am' ? 'ብቃት' : 'Mastery'}</span>
              </div>
            </div>
          </div>

          {/* Interactive D3 SVG Canvas Container */}
          <div className="w-full overflow-x-auto pb-2">
            <svg ref={svgRef} className="w-full min-w-[700px] h-[360px]" />
          </div>

          {/* Struggle Alert Highlight Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            
            {/* High Struggle Warning Card */}
            <div className="p-4 rounded-2xl bg-red-950/30 border border-red-600/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold text-red-400 uppercase">
                  <ShieldAlert className="w-4 h-4 text-red-500" />
                  <span>{language === 'am' ? 'ከፍተኛ ድክመት ያለባቸው ርዕሶች' : 'Top Struggle Areas'}</span>
                </span>
                <span className="px-2 py-0.5 rounded bg-red-900/60 text-red-300 text-[10px] font-mono">
                  {strugglingTopics.length} TOPICS IDENTIFIED
                </span>
              </div>
              <ul className="text-xs text-gray-300 space-y-1.5">
                {strugglingTopics.map((t) => (
                  <li key={t.topicKey} className="flex items-center justify-between py-1 border-b border-red-900/40 last:border-0">
                    <span className="font-semibold text-red-200">
                      • {language === 'am' ? t.titleAm : t.titleEn}
                    </span>
                    <button
                      onClick={() => onStartExam && onStartExam(t.category)}
                      className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white text-[11px] font-bold transition-all"
                    >
                      {language === 'am' ? 'ተለማመድ' : 'Practice'}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Behavioral Science & Psychology Focus Card */}
            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-600/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase">
                  <Brain className="w-4 h-4 text-emerald-400" />
                  <span>{language === 'am' ? 'የአሽከርካሪ ስነ-ልቦናና ባህሪ ሳይንስ' : 'Behavioral Science & Driver Mindset'}</span>
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-300 text-[10px] font-mono">
                  65% AVG SCORE
                </span>
              </div>
              <p className="text-xs text-gray-300">
                {language === 'am'
                  ? 'የመንገድ ላይ ንዴት (Road Rage)፣ የድካም መከላከል እና አደጋን አስቀድሞ የመገመት ስነ-ልቦናዊ ዝግጁነትዎን ያጠናክሩ።'
                  : 'Master hazard perception, road rage de-escalation, and fatigue management in defensive driving.'}
              </p>
              <button
                onClick={() => onStartExam && onStartExam('behavior')}
                className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <span>{language === 'am' ? 'የስነ-ባህሪ ፈተናዎችን ብቻ ተለማመድ' : 'Practice Behavioral Science Theory'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

        {/* Module Progress Checklist */}
        <div className="space-y-3">
          <h4 className={`font-bold text-sm ${isDarkMode ? 'text-gray-200' : 'text-stone-800'}`}>
            {language === 'am' ? 'የመማሪያ ሞጁሎች ዝርዝር (Checklist)' : 'Module Completion Checklist'}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {modules.map((m) => (
              <button
                key={m.id}
                onClick={() => toggleModule(m.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                  m.completed
                    ? (isDarkMode ? 'bg-emerald-950/20 border-emerald-500/50 text-white' : 'bg-emerald-50 border-emerald-300 text-stone-900')
                    : (isDarkMode ? 'bg-stone-900/60 border-stone-800 text-gray-400 hover:border-stone-700' : 'bg-stone-50 border-stone-200 text-stone-600')
                }`}
              >
                <div className="flex items-center gap-3">
                  {m.completed ? (
                    <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <Square className="w-5 h-5 text-gray-500 shrink-0" />
                  )}
                  <div>
                    <p className={`font-bold text-xs ${m.completed ? 'text-emerald-300' : ''}`}>
                      {language === 'am' ? m.titleAm : m.titleEn}
                    </p>
                    <p className="text-[10px] text-gray-500 font-mono">
                      Category: {m.category.toUpperCase()}
                    </p>
                  </div>
                </div>

                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                  m.completed ? 'bg-emerald-900/80 text-emerald-200' : 'bg-stone-800 text-stone-400'
                }`}>
                  {m.completed ? 'DONE ✓' : 'TO DO'}
                </span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
