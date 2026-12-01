import React from 'react';
import { Clock, Pause } from 'lucide-react';
import { useUi } from '../i18n/useUi';

interface CountdownTimerProps {
  timeLeft: number;
  duration: number;
  isPaused: boolean;
  isRunning: boolean;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  timeLeft,
  duration,
  isPaused,
  isRunning,
}) => {
  const ui = useUi();
  const pct = duration > 0 ? Math.max(0, Math.min(100, (timeLeft / duration) * 100)) : 0;
  const isWarning = timeLeft <= 15 && timeLeft > 7;
  const isCritical = timeLeft <= 7 && timeLeft > 0;
  const isExpired = timeLeft === 0 && !isRunning;

  const strokeColor = isCritical || isExpired
    ? '#EF4444'
    : isWarning
    ? '#F59E0B'
    : '#D4AF37';

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const formatted = mins > 0 ? `${mins}:${secs.toString().padStart(2, '0')}` : `${secs}s`;

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border px-3.5 py-2 transition-all ${
        isCritical
          ? 'animate-pulse border-red-400/70 bg-red-950/60 shadow-[0_0_20px_rgba(239,68,68,0.3)]'
          : isWarning
          ? 'border-amber-400/60 bg-amber-950/40'
          : 'border-[#D4AF37]/35 bg-[#011A16]/75'
      }`}
    >
      <div className="relative flex h-12 w-12 items-center justify-center">
        <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48">
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="rgba(245, 235, 209, 0.12)"
            strokeWidth="3.5"
          />
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700 ease-linear"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          {isPaused ? (
            <Pause className="h-4 w-4 text-[#D4AF37]" />
          ) : (
            <Clock className="h-4 w-4" style={{ color: strokeColor }} />
          )}
        </div>
      </div>

      <div className="min-w-[72px]">
        <div className="text-[10px] font-semibold tracking-widest text-[#F5EBD1]/60 uppercase">
          {isPaused ? ui('Paused') : isExpired ? ui('Time Up') : ui('Timer')}
        </div>
        <div
          className="font-display text-xl font-bold tabular-nums"
          style={{ color: isCritical || isExpired ? '#FCA5A5' : isWarning ? '#FCD34D' : '#F5EBD1' }}
        >
          {formatted}
        </div>
      </div>
    </div>
  );
};
