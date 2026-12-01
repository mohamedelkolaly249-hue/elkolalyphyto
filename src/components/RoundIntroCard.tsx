import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock, LucideIcon, Play, Sparkles, Trophy } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import { UniversityCrests } from './UniversityCrests';
import { useUi } from '../i18n/useUi';
import { useGame } from '../context/GameContext';

interface RoundIntroCardProps {
  roundBadge: string;
  title: string;
  subtitle: string;
  mission: string;
  rules: string[];
  pointsLabel: string;
  timerSeconds: number;
  safetyNote: string;
  icon: LucideIcon;
  onStart: () => void;
}

export const RoundIntroCard: React.FC<RoundIntroCardProps> = ({
  roundBadge,
  title,
  subtitle,
  mission,
  rules,
  pointsLabel,
  timerSeconds,
  safetyNote,
  icon: Icon,
  onStart,
}) => {
  const ui = useUi();
  const { settings } = useGame();
  const arabicOnly = !settings.bilingualMode && settings.language === 'ar';
  const cardDir = arabicOnly ? { dir: 'rtl' as const } : {};
  return (
    <div className="relative z-10 mx-auto flex min-h-[calc(100vh-110px)] max-w-4xl items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="emerald-card w-full overflow-hidden rounded-3xl border-2 border-[#D4AF37]/70 p-6 text-center shadow-[0_0_60px_rgba(212,175,55,0.2)] sm:p-10"
      >
        <div {...cardDir} className="mb-4 flex justify-center">
          <UniversityCrests size="sm" />
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#011A16]/85 px-4 py-1 text-xs font-bold tracking-[0.26em] text-[#F0D472] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          {ui(roundBadge)}
        </div>

        <div className="mx-auto my-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/60 bg-[#011A16] text-[#F0D472] shadow-[0_0_25px_rgba(212,175,55,0.25)]">
          <Icon className="h-8 w-8" />
        </div>

        <h1 className="font-display text-3xl font-bold tracking-wider sm:text-4xl">
          <span className="gold-gradient-text">{title}</span>
        </h1>
        <p className="mt-1 font-editorial text-lg italic text-[#F0D472]">{subtitle}</p>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#F5EBD1]/85">
          <span className={arabicOnly ? 'font-arabic' : undefined}>{ui(mission)}</span>
        </p>

        {/* Stats Strip */}
        <div className="mx-auto mt-6 grid max-w-lg grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/75 px-4 py-3">
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#D4AF37] uppercase">
              <Trophy className="h-3.5 w-3.5" />
              {ui("Scoring")}
            </div>
            <div className="mt-1 font-display text-lg font-bold text-[#F5EBD1]">{ui(pointsLabel)}</div>
          </div>
          <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/75 px-4 py-3">
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#D4AF37] uppercase">
              <Clock className="h-3.5 w-3.5" />
              {ui("Countdown")}
            </div>
            <div className="mt-1 font-display text-lg font-bold text-[#F5EBD1]">
              {timerSeconds} {ui('s / challenge')}
            </div>
          </div>
        </div>

        {/* Briefing Rules */}
        <div className="ivory-parchment mx-auto mt-6 max-w-2xl rounded-2xl p-4 text-left">
          <div className="mb-2 text-xs font-bold tracking-widest text-[#063D32] uppercase">
            {ui("Stage Instructions")}
          </div>
          <ul className="space-y-1.5 text-xs font-medium text-[#011A16]">
            {rules.map((r, i) => (
              <li key={i} className={arabicOnly ? 'font-arabic' : undefined}>
                • {arabicOnly ? ui(r) : r}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-700/35 bg-amber-50 p-2.5 text-xs font-semibold text-amber-950">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span className={arabicOnly ? 'font-arabic' : undefined}>{ui(safetyNote)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playReveal();
            onStart();
          }}
          className="gold-shimmer-btn mt-7 inline-flex items-center gap-2.5 rounded-xl px-8 py-4 font-display text-sm font-bold tracking-[0.15em] uppercase"
        >
          <Play className="h-4 w-4 fill-current" />
          {ui("Begin Round & Start Timer")}
        </button>
      </motion.div>
    </div>
  );
};
