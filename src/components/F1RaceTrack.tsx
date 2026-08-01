import React, { useEffect, useState } from 'react';
import { RacerCharacter } from '../types';
import { Flame, Zap, Gauge, Trophy } from 'lucide-react';

interface F1RaceTrackProps {
  playerCharacter: RacerCharacter;
  speedKmh: number;
  position: number; // 1 to 4
  lapProgress: number; // 0 to 100 %
  isNitroActive: boolean;
  isFlatTire: boolean;
  comboCount: number;
}

export const F1RaceTrack: React.FC<F1RaceTrackProps> = ({
  playerCharacter,
  speedKmh,
  position,
  lapProgress,
  isNitroActive,
  isFlatTire,
  comboCount
}) => {
  const [trackOffset, setTrackOffset] = useState(0);

  // Animate track scrolling based on speed
  useEffect(() => {
    let animationFrameId: number;
    const updateScroll = () => {
      // Speed multiplier for track movement
      const speedFactor = (speedKmh / 300) * 8;
      setTrackOffset((prev) => (prev + speedFactor) % 80);
      animationFrameId = requestAnimationFrame(updateScroll);
    };

    animationFrameId = requestAnimationFrame(updateScroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [speedKmh]);

  // Competitor positions relative to player
  // Position 1: Player is ahead of all 3
  // Position 2: 1 rival ahead, 2 rivals behind
  // Position 3: 2 rivals ahead, 1 rival behind
  // Position 4: All 3 rivals ahead
  const rivals = [
    { name: 'Racer Alex', color: '#3b82f6', lane: 0 },
    { name: 'Racer Mia', color: '#10b981', lane: 1 },
    { name: 'Racer Leo', color: '#ef4444', lane: 3 }
  ];

  // Map lane index: Player is in Lane 2 (center-bottom)
  const getRivalLeftPos = (index: number) => {
    if (position === 1) {
      // All rivals behind player (towards left)
      return 10 + index * 18;
    } else if (position === 2) {
      if (index === 0) return 72; // 1 ahead
      return 12 + index * 20;
    } else if (position === 3) {
      if (index < 2) return 68 + index * 14; // 2 ahead
      return 15;
    } else {
      // All rivals ahead (P4)
      return 55 + index * 14;
    }
  };

  return (
    <div className="relative w-full overflow-hidden rounded-2xl glass-panel p-4 border border-slate-700/60 shadow-2xl">
      {/* HUD Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 px-2">
        {/* Speedometer Gauge */}
        <div className="flex items-center gap-3 bg-slate-900/80 backdrop-blur px-4 py-2 rounded-xl border border-slate-700">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 border border-slate-600">
            <Gauge className={`w-6 h-6 ${isNitroActive ? 'text-amber-400 animate-pulse' : 'text-cyan-400'}`} />
          </div>
          <div>
            <div className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Tốc Độ F1</div>
            <div className="flex items-baseline gap-1">
              <span className={`text-2xl font-black font-mono tracking-tight ${isNitroActive ? 'text-amber-400 text-glow-yellow' : isFlatTire ? 'text-red-400' : 'text-cyan-300'}`}>
                {speedKmh}
              </span>
              <span className="text-xs font-bold text-slate-400">KM/H</span>
            </div>
          </div>
        </div>

        {/* Combo Nitro Status */}
        {comboCount > 1 && (
          <div className="flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 px-3 py-1.5 rounded-xl border border-amber-500/40 animate-nitro">
            <Zap className="w-5 h-5 text-amber-400 fill-amber-400 animate-bounce" />
            <span className="text-sm font-black text-amber-300 tracking-wide uppercase">
              Combo x{comboCount} Nitro Surge!
            </span>
          </div>
        )}

        {/* Race Rank / Position */}
        <div className="flex items-center gap-3 bg-slate-900/80 backdrop-blur px-4 py-2 rounded-xl border border-slate-700">
          <Trophy className={`w-6 h-6 ${position === 1 ? 'text-yellow-400 animate-bounce' : 'text-slate-400'}`} />
          <div>
            <div className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Vị Trí Chặng</div>
            <div className="text-2xl font-black text-white font-mono">
              P<span className={position === 1 ? 'text-yellow-400' : 'text-slate-200'}>{position}</span>
              <span className="text-xs text-slate-400 font-normal"> / 4</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2D Race Track Circuit View */}
      <div className={`relative h-44 sm:h-52 w-full rounded-xl overflow-hidden bg-slate-900 border-2 ${isFlatTire ? 'border-red-500/80 animate-shake' : isNitroActive ? 'border-amber-400 shadow-amber-500/30' : 'border-slate-700'}`}>
        
        {/* Asphalt Road Texture */}
        <div 
          className="absolute inset-0 bg-slate-800"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(0deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
            backgroundSize: '20px 20px'
          }}
        />

        {/* Red & White Curb Edges (Top & Bottom) */}
        <div 
          className="absolute top-0 left-0 right-0 h-3"
          style={{
            background: `repeating-linear-gradient(90deg, #ef4444 0px, #ef4444 20px, #ffffff 20px, #ffffff 40px)`,
            backgroundPosition: `${-trackOffset}px 0`
          }}
        />
        <div 
          className="absolute bottom-0 left-0 right-0 h-3"
          style={{
            background: `repeating-linear-gradient(90deg, #ef4444 0px, #ef4444 20px, #ffffff 20px, #ffffff 40px)`,
            backgroundPosition: `${-trackOffset}px 0`
          }}
        />

        {/* Lane Marking Lines */}
        <div 
          className="absolute top-1/4 left-0 right-0 h-[2px]"
          style={{
            background: `repeating-linear-gradient(90deg, rgba(255,255,255,0.3) 0px, rgba(255,255,255,0.3) 30px, transparent 30px, transparent 60px)`,
            backgroundPosition: `${-trackOffset * 1.5}px 0`
          }}
        />
        <div 
          className="absolute top-2/4 left-0 right-0 h-[2px]"
          style={{
            background: `repeating-linear-gradient(90deg, rgba(255,255,255,0.5) 0px, rgba(255,255,255,0.5) 30px, transparent 30px, transparent 60px)`,
            backgroundPosition: `${-trackOffset * 1.5}px 0`
          }}
        />
        <div 
          className="absolute top-3/4 left-0 right-0 h-[2px]"
          style={{
            background: `repeating-linear-gradient(90deg, rgba(255,255,255,0.3) 0px, rgba(255,255,255,0.3) 30px, transparent 30px, transparent 60px)`,
            backgroundPosition: `${-trackOffset * 1.5}px 0`
          }}
        />

        {/* Finish Line Checkered Bar (if lap complete near 100%) */}
        {lapProgress >= 90 && (
          <div 
            className="absolute top-3 bottom-3 right-8 w-8 z-10 opacity-90 border-l border-white shadow-lg"
            style={{
              background: `repeating-conic-gradient(#000000 0% 25%, #ffffff 0% 50%) 50% / 12px 12px`
            }}
          />
        )}

        {/* Opponent Rival Cars */}
        {rivals.map((rival, idx) => {
          const leftPos = getRivalLeftPos(idx);
          const topPercent = 18 + rival.lane * 24;

          return (
            <div
              key={rival.name}
              className="absolute z-10 transition-all duration-700 ease-out flex items-center gap-1"
              style={{
                left: `${leftPos}%`,
                top: `${topPercent}%`,
                transform: 'translateY(-50%)'
              }}
            >
              {/* Rival F1 SVG Car */}
              <div className="relative w-16 h-8 filter drop-shadow-md">
                <svg viewBox="0 0 100 40" className="w-full h-full">
                  {/* Wheels */}
                  <rect x="10" y="2" width="16" height="8" rx="2" fill="#0f172a" />
                  <rect x="70" y="2" width="16" height="8" rx="2" fill="#0f172a" />
                  <rect x="10" y="30" width="16" height="8" rx="2" fill="#0f172a" />
                  <rect x="70" y="30" width="16" height="8" rx="2" fill="#0f172a" />
                  {/* Body */}
                  <path d="M 5,20 Q 30,10 60,10 L 85,16 Q 95,20 85,24 L 60,30 Q 30,30 5,20 Z" fill={rival.color} />
                  {/* Cockpit */}
                  <ellipse cx="45" cy="20" rx="10" ry="5" fill="#1e293b" />
                  {/* Wing */}
                  <rect x="2" y="8" width="6" height="24" rx="2" fill="#334155" />
                  <rect x="86" y="14" width="8" height="12" rx="1" fill="#334155" />
                </svg>
              </div>
              <span className="text-[10px] font-bold bg-slate-900/80 text-slate-300 px-1.5 py-0.5 rounded border border-slate-700 whitespace-nowrap">
                {rival.name}
              </span>
            </div>
          );
        })}

        {/* PLAYER F1 CAR (Positioned at Lane 2 - Center) */}
        <div
          className={`absolute z-20 transition-all duration-300 ease-out flex items-center gap-1 ${isFlatTire ? 'rotate-3 scale-95 opacity-90' : ''}`}
          style={{
            left: `${position === 1 ? 52 : position === 2 ? 42 : position === 3 ? 32 : 22}%`,
            top: '48%',
            transform: 'translateY(-50%)'
          }}
        >
          {/* Flame / Exhaust trail on Nitro */}
          {isNitroActive && (
            <div className="absolute -left-10 top-1/2 -translate-y-1/2 flex items-center gap-1 animate-pulse">
              <Flame className="w-8 h-8 text-orange-500 fill-amber-400 rotate-90" />
              <div className="w-6 h-2 bg-gradient-to-r from-amber-400 to-transparent rounded-full blur-xs" />
            </div>
          )}

          {/* Flat Tire Smoke Effect on Wrong Answer */}
          {isFlatTire && (
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 text-xs font-black bg-red-600 text-white px-2 py-0.5 rounded shadow-lg animate-bounce">
              💨 XỊT LỐP!
            </div>
          )}

          {/* Player Main F1 Car SVG */}
          <div className="relative w-20 sm:w-24 h-10 filter drop-shadow-xl">
            <svg viewBox="0 0 100 40" className="w-full h-full">
              {/* Wheels */}
              <rect x="10" y="1" width="18" height="9" rx="2" fill="#020617" stroke="#334155" strokeWidth="1" />
              <rect x="70" y="1" width="18" height="9" rx="2" fill="#020617" stroke="#334155" strokeWidth="1" />
              <rect x="10" y="30" width="18" height="9" rx="2" fill="#020617" stroke="#334155" strokeWidth="1" />
              <rect x="70" y="30" width="18" height="9" rx="2" fill="#020617" stroke="#334155" strokeWidth="1" />
              
              {/* Main Sleek Chassis */}
              <path d="M 5,20 Q 25,8 60,8 L 88,14 Q 98,20 88,26 L 60,32 Q 25,32 5,20 Z" fill={playerCharacter.carSvgColor} />
              
              {/* Racing Stripe Accent */}
              <path d="M 15,20 L 85,20" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
              
              {/* Cockpit & Driver Helmet */}
              <ellipse cx="48" cy="20" rx="11" ry="6" fill="#0f172a" />
              <circle cx="50" cy="20" r="4" fill="#f59e0b" />
              
              {/* Front & Rear Spoilers */}
              <rect x="2" y="6" width="6" height="28" rx="2" fill="#1e293b" />
              <rect x="88" y="12" width="10" height="16" rx="2" fill="#1e293b" />
            </svg>
          </div>

          {/* Player Name Tag Badge */}
          <div className="flex items-center gap-1 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-extrabold px-2 py-0.5 rounded-lg border border-amber-400/80 shadow-md whitespace-nowrap text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            {playerCharacter.name.split(' ')[0]} (BẠN)
          </div>
        </div>
      </div>

      {/* Circuit Lap Progress Bar */}
      <div className="mt-3 px-2">
        <div className="flex justify-between items-center text-xs font-bold text-slate-300 mb-1">
          <span className="flex items-center gap-1">
            <FlagIcon className="w-3.5 h-3.5 text-red-400" />
            TIẾN TRÌNH ĐƯỜNG ĐUA F1
          </span>
          <span className="text-cyan-400 font-mono">{Math.round(lapProgress)}% CHẶNG ĐUA</span>
        </div>
        <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700 p-0.5">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 via-amber-400 to-emerald-400 rounded-full transition-all duration-500 shadow-sm"
            style={{ width: `${Math.min(100, Math.max(2, lapProgress))}%` }}
          />
        </div>
      </div>
    </div>
  );
};

function FlagIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
    </svg>
  );
}
