import React, { useEffect, useState } from 'react';
import { Timer, AlertTriangle } from 'lucide-react';
import { Language } from '../types';
import { soundFx } from '../utils/audioFeedback';

interface ExamCountdownTimerProps {
  timeLeftSeconds: number;
  totalSeconds: number;
  language: Language;
  onTimeExpired: () => void;
}

export const ExamCountdownTimer: React.FC<ExamCountdownTimerProps> = ({
  timeLeftSeconds,
  totalSeconds,
  language,
  onTimeExpired
}) => {
  const [hasExpired, setHasExpired] = useState(false);

  useEffect(() => {
    if (timeLeftSeconds <= 0 && !hasExpired) {
      setHasExpired(true);
      soundFx.playWarning();
      onTimeExpired();
    } else if (timeLeftSeconds === 600 || timeLeftSeconds === 300 || timeLeftSeconds === 60) {
      // 10m, 5m, 1m warning chimes
      soundFx.playWarning();
    }
  }, [timeLeftSeconds, hasExpired, onTimeExpired]);

  const hours = Math.floor(timeLeftSeconds / 3600);
  const minutes = Math.floor((timeLeftSeconds % 3600) / 60);
  const seconds = timeLeftSeconds % 60;

  const percentRemaining = Math.max(0, Math.min(100, (timeLeftSeconds / totalSeconds) * 100));

  // Determine urgency tier: normal (>30m), warning (10-30m), critical (<10m)
  const isCritical = timeLeftSeconds < 600; // < 10 mins
  const isWarning = timeLeftSeconds < 1800 && !isCritical; // 10-30 mins

  // Circular gauge calculations (radius 18, circumference 2 * PI * 18 = 113.1)
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentRemaining / 100) * circumference;

  const colorClass = isCritical
    ? 'text-red-500'
    : isWarning
      ? 'text-amber-400'
      : 'text-emerald-400';

  const strokeColor = isCritical
    ? '#ef4444'
    : isWarning
      ? '#f59e0b'
      : '#10b981';

  const badgeBg = isCritical
    ? 'bg-red-950/90 border-red-700/90 shadow-red-950/70 ring-1 ring-red-500/40'
    : isWarning
      ? 'bg-amber-950/80 border-amber-700/80 shadow-amber-950/50'
      : 'bg-stone-900/90 border-stone-800 shadow-black/60';

  return (
    <div className={`flex items-center gap-2 sm:gap-3 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border shadow-lg transition-all duration-300 select-none ${badgeBg}`}>
      {/* Circular Progress Gauge */}
      <div className="relative w-8 h-8 sm:w-10 sm:h-10 shrink-0 flex items-center justify-center">
        <svg className="w-8 h-8 sm:w-10 sm:h-10 -rotate-90" viewBox="0 0 44 44">
          <circle
            cx="22"
            cy="22"
            r={radius}
            className="stroke-stone-800"
            strokeWidth="3.5"
            fill="transparent"
          />
          <circle
            cx="22"
            cy="22"
            r={radius}
            stroke={strokeColor}
            strokeWidth="3.5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-linear"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          {isCritical ? (
            <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 animate-ping" />
          ) : (
            <Timer className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${colorClass}`} />
          )}
        </div>
      </div>

      {/* Numerical Time Segments */}
      <div className="flex flex-col">
        <div className="flex items-center gap-0.5 sm:gap-1 font-mono font-black text-xs sm:text-base tracking-wider text-white">
          <span className={`px-1 sm:px-1.5 py-0.5 rounded bg-black/70 border border-stone-800 ${colorClass}`}>
            {hours.toString().padStart(2, '0')}
          </span>
          <span className="text-stone-500 font-bold">:</span>
          <span className={`px-1 sm:px-1.5 py-0.5 rounded bg-black/70 border border-stone-800 ${colorClass}`}>
            {minutes.toString().padStart(2, '0')}
          </span>
          <span className="text-stone-500 font-bold">:</span>
          <span className={`px-1 sm:px-1.5 py-0.5 rounded bg-black/70 border border-stone-800 ${colorClass} ${isCritical ? 'animate-pulse' : ''}`}>
            {seconds.toString().padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center justify-between text-[9px] sm:text-[10px] text-gray-400 font-medium tracking-tight mt-0.5 gap-1.5">
          <span>{language === 'am' ? 'የቀረው ሰዓት' : 'Time Remaining'}</span>
          {isCritical && (
            <span className="text-red-400 font-bold animate-pulse">
              {language === 'am' ? 'ጊዜ ሊያልቅ ነው!' : 'Expiring Soon!'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

