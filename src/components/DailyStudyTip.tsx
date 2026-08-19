import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, Lightbulb, CheckCircle, Compass, Zap } from 'lucide-react';
import { Language } from '../types';
import { fetchDailyStudyTip, StudyTip } from '../services/api';

interface DailyStudyTipProps {
  language: Language;
  isDarkMode: boolean;
}

const TOPICS = [
  { id: 'random', am: 'ማንኛውም (Random)', en: 'Random Theory' },
  { id: 'Right of Way', am: 'የመንገድ ቅድሚያ (Right of Way)', en: 'Right of Way' },
  { id: 'Traffic Signs', am: 'የትራፊክ ምልክቶች (Road Signs)', en: 'Road Signs' },
  { id: 'Speed Limits', am: 'የፍጥነት ወሰን (Speed Limits)', en: 'Speed Limits' },
  { id: 'Vehicle Mechanics', am: 'የመኪና መካኒክስ (Vehicle Safety)', en: 'Vehicle Safety' },
  { id: 'Night Driving', am: 'የማታ ማሽከርከር (Night Driving)', en: 'Night Driving' },
];

export const DailyStudyTip: React.FC<DailyStudyTipProps> = ({ language, isDarkMode }) => {
  const [tip, setTip] = useState<StudyTip | null>(null);
  const [source, setSource] = useState<string>('gemini');
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedTopic, setSelectedTopic] = useState<string>('random');

  const loadTip = async (topicId?: string) => {
    setLoading(true);
    const chosenTopic = topicId === 'random' ? undefined : topicId;
    const res = await fetchDailyStudyTip(chosenTopic);
    setTip(res.tip);
    setSource(res.source);
    setLoading(false);
  };

  useEffect(() => {
    loadTip('random');
  }, []);

  const handleTopicSelect = (topicId: string) => {
    setSelectedTopic(topicId);
    loadTip(topicId);
  };

  return (
    <div id="studytip" className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className={`p-6 sm:p-8 rounded-3xl border transition-all shadow-2xl relative overflow-hidden ${
        isDarkMode
          ? 'bg-gradient-to-br from-stone-900 via-zinc-950 to-amber-950/40 border-amber-500/30 shadow-amber-950/20'
          : 'bg-gradient-to-br from-white via-amber-50/50 to-orange-50/30 border-amber-200 shadow-amber-100'
      }`}>
        
        {/* Glow & Badge Accent */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-amber-500/20 pb-5 mb-6">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${
              isDarkMode ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-amber-500 text-white'
            }`}>
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className={`font-black text-xl sm:text-2xl tracking-tight ${
                  isDarkMode ? 'text-white' : 'text-stone-900'
                }`}>
                  {language === 'am' ? 'የዕለቱ የትራፊክና የማሽከርከር ትምህርታዊ ምክር' : 'Daily Driving Theory Study Tip'}
                </h3>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider border ${
                  source === 'gemini' 
                    ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-amber-500/40 text-amber-400' 
                    : 'bg-stone-800 border-stone-700 text-stone-300'
                }`}>
                  {source === 'gemini' ? '✨ GEMINI AI POWERED' : '📚 ETHIOPIAN CODE'}
                </span>
              </div>
              <p className={`text-xs ${isDarkMode ? 'text-amber-200/70' : 'text-stone-600'}`}>
                {language === 'am' 
                  ? 'ለኢትዮጵያ የመንጃ ፈቃድ የብቃት ፈተና ዝግጅት የሚረዱ ከፍተኛ ጠቀሜታ ያላቸው የንድፈ ሃሳብ ምክሮች' 
                  : 'High-yield theory advice powered by Gemini AI to help you pass the Ethiopian driving license exam.'}
              </p>
            </div>
          </div>

          <button
            onClick={() => loadTip(selectedTopic)}
            disabled={loading}
            className={`px-5 py-2.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shrink-0 ${
              isDarkMode
                ? 'bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-amber-950/50'
                : 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-200'
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>{language === 'am' ? 'አዲስ ምክር አውጣ' : 'Get Next Tip'}</span>
          </button>
        </div>

        {/* Topic Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {TOPICS.map((t) => (
            <button
              key={t.id}
              onClick={() => handleTopicSelect(t.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                selectedTopic === t.id
                  ? (isDarkMode ? 'bg-amber-500 text-stone-950 border-amber-400 font-extrabold' : 'bg-amber-600 text-white border-amber-600')
                  : (isDarkMode ? 'bg-stone-900/80 hover:bg-stone-800 text-stone-300 border-stone-800' : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border-stone-200')
              }`}
            >
              {language === 'am' ? t.am : t.en}
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        {loading ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-mono font-bold text-amber-400">
              {language === 'am' ? 'በGemini AI ትምህርታዊ ምክር በመመንጨት ላይ...' : 'Fetching daily theory advice via Gemini AI...'}
            </p>
          </div>
        ) : tip ? (
          <div className="space-y-6">
            
            <div className="flex items-center justify-between">
              <span className={`px-3 py-1 rounded-xl text-xs font-mono font-bold uppercase tracking-wider border ${
                isDarkMode ? 'bg-amber-950/60 border-amber-800/80 text-amber-300' : 'bg-amber-100 border-amber-300 text-amber-900'
              }`}>
                📌 TOPIC: {tip.topic}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Amharic Advice Card */}
              <div className={`p-5 rounded-2xl border space-y-2 ${
                isDarkMode ? 'bg-stone-950/80 border-stone-800' : 'bg-white border-amber-100'
              }`}>
                <div className="flex items-center gap-2 text-amber-500 font-bold text-xs uppercase tracking-wider">
                  <Compass className="w-4 h-4" />
                  <span>በአማርኛ (Amharic Advisory)</span>
                </div>
                <p className={`text-sm sm:text-base font-semibold leading-relaxed ${
                  isDarkMode ? 'text-gray-100' : 'text-stone-800'
                }`}>
                  {tip.tipAm}
                </p>
              </div>

              {/* English Advice Card */}
              <div className={`p-5 rounded-2xl border space-y-2 ${
                isDarkMode ? 'bg-stone-950/80 border-stone-800' : 'bg-white border-amber-100'
              }`}>
                <div className="flex items-center gap-2 text-amber-500 font-bold text-xs uppercase tracking-wider">
                  <Lightbulb className="w-4 h-4" />
                  <span>English Translation</span>
                </div>
                <p className={`text-sm sm:text-base font-semibold leading-relaxed ${
                  isDarkMode ? 'text-gray-200' : 'text-stone-700'
                }`}>
                  {tip.tipEn}
                </p>
              </div>

            </div>

            {/* Key Takeaway Box */}
            <div className={`p-4 rounded-2xl border flex items-center gap-3 ${
              isDarkMode
                ? 'bg-amber-950/30 border-amber-500/40 text-amber-200'
                : 'bg-amber-50 border-amber-300 text-amber-900'
            }`}>
              <Zap className="w-5 h-5 text-amber-400 shrink-0" />
              <div className="text-xs">
                <span className="font-extrabold uppercase mr-2">ዋና ነጥብ (Exam Key Takeaway):</span>
                <span>{tip.keyTakeaway}</span>
              </div>
            </div>

          </div>
        ) : null}

      </div>
    </div>
  );
};
