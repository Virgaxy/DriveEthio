import React from 'react';

interface CarWheelLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  labelAm?: string;
  labelEn?: string;
  subtextAm?: string;
  subtextEn?: string;
  showRoad?: boolean;
}

export const CarWheelLoader: React.FC<CarWheelLoaderProps> = ({
  size = 'md',
  labelAm = 'የክፍያ ማረጋገጫ ደረሰኝ በመጫን ላይ ነው...',
  labelEn = 'Uploading & Processing Payment Proof...',
  subtextAm = 'የትራንስአክሽን ቁጥሩንና የባንክ መረጃውን በማስተሳሰር ላይ...',
  subtextEn = 'Linking transaction reference with banking verification system...',
  showRoad = true,
}) => {
  const wheelSizeClass = size === 'sm' ? 'w-16 h-16' : size === 'lg' ? 'w-28 h-28' : 'w-20 h-20';
  const containerPadding = size === 'sm' ? 'p-3' : size === 'lg' ? 'p-6' : 'p-4';

  return (
    <div className={`flex flex-col items-center justify-center text-center ${containerPadding} animate-fade-in`}>
      {/* Wheel and Road Container */}
      <div className="relative flex flex-col items-center justify-center my-2">
        {/* Ambient Glow behind the wheel */}
        <div className="absolute inset-0 bg-red-600/20 blur-xl rounded-full scale-125 pointer-events-none" />

        {/* Speed Wind / Motion Streaks */}
        <div className="absolute -left-6 top-1/3 flex flex-col gap-1 pointer-events-none opacity-80">
          <div className="w-4 h-0.5 bg-gradient-to-r from-transparent to-red-500 rounded-full animate-pulse" />
          <div className="w-6 h-0.5 bg-gradient-to-r from-transparent to-amber-400 rounded-full animate-pulse delay-75" />
          <div className="w-3 h-0.5 bg-gradient-to-r from-transparent to-red-400 rounded-full animate-pulse delay-150" />
        </div>

        {/* Custom SVG Spinning Car Wheel */}
        <div className={`relative ${wheelSizeClass} select-none`}>
          {/* Wheel Graphic */}
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full drop-shadow-[0_10px_15px_rgba(0,0,0,0.8)]"
          >
            <defs>
              {/* Metallic Rim Gradient */}
              <linearGradient id="rimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d1d5db" />
                <stop offset="50%" stopColor="#9ca3af" />
                <stop offset="100%" stopColor="#4b5563" />
              </linearGradient>
              {/* Tread Pattern Shadow */}
              <radialGradient id="treadGrad" cx="50%" cy="50%" r="50%">
                <stop offset="70%" stopColor="#18181b" />
                <stop offset="90%" stopColor="#09090b" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              {/* Disc Rotor Gradient */}
              <radialGradient id="rotorGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#374151" />
                <stop offset="85%" stopColor="#1f2937" />
                <stop offset="100%" stopColor="#111827" />
              </radialGradient>
            </defs>

            {/* Static Brake Caliper (Behind Rotating Rim) */}
            <path
              d="M 68 28 A 38 38 0 0 1 82 48 L 72 48 A 28 28 0 0 0 60 34 Z"
              fill="#dc2626"
              stroke="#991b1b"
              strokeWidth="0.8"
            />
            {/* Caliper Bleeder / Bolt */}
            <circle cx="75" cy="38" r="1.5" fill="#f87171" />

            {/* ROTATING WHEEL GROUP */}
            <g className="origin-center animate-[spin_0.65s_linear_infinite]">
              {/* Outer Rubber Tire */}
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="url(#treadGrad)"
                stroke="#27272a"
                strokeWidth="2"
              />

              {/* Tire Tread Grooves (12 radial notches around tire edge) */}
              {[...Array(12)].map((_, i) => (
                <line
                  key={i}
                  x1="50"
                  y1="4"
                  x2="50"
                  y2="10"
                  stroke="#3f3f46"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  transform={`rotate(${i * 30} 50 50)`}
                />
              ))}

              {/* Inner Tire Sidewall Ring */}
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#18181b"
                strokeWidth="2"
              />

              {/* Outer Alloy Rim Lip */}
              <circle
                cx="50"
                cy="50"
                r="36"
                fill="url(#rotorGrad)"
                stroke="url(#rimGrad)"
                strokeWidth="2.5"
              />

              {/* Drilled Brake Disc Rotor Holes */}
              {[...Array(8)].map((_, i) => (
                <circle
                  key={i}
                  cx="50"
                  cy="24"
                  r="1.2"
                  fill="#4b5563"
                  transform={`rotate(${i * 45} 50 50)`}
                />
              ))}

              {/* 5-Double Sports Rim Spokes */}
              {[...Array(5)].map((_, i) => (
                <g key={i} transform={`rotate(${i * 72} 50 50)`}>
                  {/* Spoke Left */}
                  <path
                    d="M 47 50 L 44 16 L 48 16 L 49 50 Z"
                    fill="url(#rimGrad)"
                    stroke="#111827"
                    strokeWidth="0.4"
                  />
                  {/* Spoke Right */}
                  <path
                    d="M 53 50 L 56 16 L 52 16 L 51 50 Z"
                    fill="url(#rimGrad)"
                    stroke="#111827"
                    strokeWidth="0.4"
                  />
                  {/* Spoke Highlight */}
                  <line
                    x1="48.5"
                    y1="18"
                    x2="48.5"
                    y2="42"
                    stroke="#f3f4f6"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                  />
                </g>
              ))}

              {/* Center Wheel Hub Centerpiece */}
              <circle
                cx="50"
                cy="50"
                r="12"
                fill="#18181b"
                stroke="url(#rimGrad)"
                strokeWidth="1.5"
              />

              {/* 5 Wheel Lug Nuts */}
              {[...Array(5)].map((_, i) => (
                <circle
                  key={i}
                  cx="50"
                  cy="42"
                  r="1.6"
                  fill="#e5e7eb"
                  stroke="#374151"
                  strokeWidth="0.5"
                  transform={`rotate(${i * 72} 50 50)`}
                />
              ))}

              {/* Central Drive Center Cap Emblem (Red Star) */}
              <circle
                cx="50"
                cy="50"
                r="6"
                fill="#dc2626"
                stroke="#ffffff"
                strokeWidth="0.8"
              />
              <path
                d="M 50 46 L 51.2 48.5 L 54 48.8 L 52 50.8 L 52.5 53.5 L 50 52.2 L 47.5 53.5 L 48 50.8 L 46 48.8 L 48.8 48.5 Z"
                fill="#ffffff"
              />
            </g>
          </svg>
        </div>

        {/* Animated Asphalt Road Track Underneath Wheel */}
        {showRoad && (
          <div className="relative w-36 sm:w-44 h-2.5 mt-1 overflow-hidden">
            {/* Road Base */}
            <div className="w-full h-1 bg-stone-700 rounded-full" />
            {/* Fast moving dashed center lane stripes */}
            <div className="absolute inset-0 flex items-center gap-2 animate-[pulse_0.4s_linear_infinite]">
              <div className="w-6 h-0.5 bg-amber-400 rounded-full" />
              <div className="w-6 h-0.5 bg-amber-400 rounded-full" />
              <div className="w-6 h-0.5 bg-amber-400 rounded-full" />
              <div className="w-6 h-0.5 bg-amber-400 rounded-full" />
            </div>
            {/* Tire contact smoke particles */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-1 w-8 h-1 bg-stone-500/30 blur-sm rounded-full animate-ping" />
          </div>
        )}
      </div>

      {/* Loading Status Typography */}
      <div className="mt-3 space-y-1">
        <div className="flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <h4 className="text-xs sm:text-sm font-black text-white tracking-wide font-sans">
            {labelAm}
          </h4>
        </div>
        <p className="text-[11px] font-mono text-amber-400 font-semibold">
          {labelEn}
        </p>
        {(subtextAm || subtextEn) && (
          <p className="text-[10px] text-gray-400 max-w-xs mx-auto leading-relaxed pt-0.5">
            {subtextAm} <br />
            <span className="text-stone-500 font-mono">{subtextEn}</span>
          </p>
        )}
      </div>
    </div>
  );
};
