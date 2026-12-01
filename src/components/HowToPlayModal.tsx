import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Award,
  FlaskConical,
  HelpCircle,
  Search,
  ShieldAlert,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { useUi } from '../i18n/useUi';

export const HowToPlayModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { settings, } = useGame();
  const ui = useUi();

  const rounds = [
    {
      num: ui('ROUND 01'),
      title: ui('Identify the Remedy'),
      pts: `${settings.round1Points} ${ui('pts')}`,
      icon: Search,
      desc: ui('Evaluate nausea & travel patient scenarios across three remedies: Hyoscyamus + Ginger Tea, Ginger Capsules, and Peppermint Oil Inhalation. Never assume a traditional remedy is automatically safe!'),
    },
    {
      num: ui('ROUND 02'),
      title: ui('Spot the Danger'),
      pts: `${settings.round2Points} ${ui('pts')}`,
      icon: ShieldAlert,
      desc: ui('Rapid-fire challenges (MCQ, True/False, Contraindication Spotter, Adverse Effect ID) covering bleeding risks, gallstones, GERD/hiatal hernia, pediatric restrictions, glaucoma, and anticholinergic toxidrome.'),
    },
    {
      num: ui('ROUND 03'),
      title: ui('Drug Interaction Detective'),
      pts: `${settings.round3Points} ${ui('pts')}`,
      icon: FlaskConical,
      desc: ui('Solve 4-step clinical mysteries: pinpoint the herbal product, spot the interacting medicine, distinguish Potential vs. Theoretical vs. Formulation-Specific vs. Additive risks, and select the safest pharmacist response.'),
    },
    {
      num: ui('ROUND 04'),
      title: ui('The Mystery Clinical Cases (Main Event)'),
      pts: `${settings.round4DecisionPoints} + ${settings.round4ReasoningPoints} ${ui('pts')}`,
      icon: Sparkles,
      desc: ui('Enter the Pharmacist–Patient Consultation Station (4-question OSCE budget by default, toggleable to Unlimited), prioritize clinical screening, listen to patient voice clips, and defend your verdict in the 5-step decision wizard.'),
    },
    {
      num: ui('FINAL BOSS'),
      title: ui('The Polypharmacy Labyrinth'),
      pts: `${settings.finalBossPoints} ${ui('pts')}`,
      icon: Award,
      desc: ui('A high-stakes elderly multi-morbid traveler tests all three products at once. Identify every hazard and prove when a pharmacist must say NO.'),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="emerald-card relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-6 sm:p-8"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg border border-[#D4AF37]/30 bg-[#011A16]/70 p-2 text-[#F5EBD1]/80 transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
          aria-label={ui("Close")}
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 border-b border-[#D4AF37]/25 pb-4">
          <div className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
            <HelpCircle className="h-4 w-4" />
            {ui("Tournament Briefing")}
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#F5EBD1] sm:text-3xl">
            {ui("How To Play — Mystery Remedy")}
          </h2>
          <p className="mt-1 text-sm text-[#F5EBD1]/75">
            {ui("Designed for 2–4 competing pharmacy teams or individual clinical simulation mode.")}
          </p>
        </div>

        {/* 100-Point Core Cycle Banner */}
        <div className="mb-6 rounded-xl border border-[#D4AF37]/40 bg-[#011A16]/75 p-4">
          <div className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
            {ui("Core 100-Point Pharmacist Mastery Benchmark")}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs sm:grid-cols-5">
            <div className="rounded-lg bg-[#063D32]/70 p-2 text-center">
              <div className="font-bold text-[#F0D472]">{settings.round1Points} {ui("pts")}</div>
              <div className="text-[#F5EBD1]/80">{ui("Identify Remedy")}</div>
            </div>
            <div className="rounded-lg bg-[#063D32]/70 p-2 text-center">
              <div className="font-bold text-[#F0D472]">{settings.round2Points} {ui('pts')}</div>
              <div className="text-[#F5EBD1]/80">{ui("Spot Danger")}</div>
            </div>
            <div className="rounded-lg bg-[#063D32]/70 p-2 text-center">
              <div className="font-bold text-[#F0D472]">{settings.round3Points} {ui('pts')}</div>
              <div className="text-[#F5EBD1]/80">{ui("Interaction Lab")}</div>
            </div>
            <div className="rounded-lg bg-[#063D32]/70 p-2 text-center">
              <div className="font-bold text-[#F0D472]">{settings.round4DecisionPoints} {ui('pts')}</div>
              <div className="text-[#F5EBD1]/80">{ui("Clinical Decision")}</div>
            </div>
            <div className="rounded-lg bg-[#063D32]/70 p-2 text-center">
              <div className="font-bold text-[#F0D472]">{settings.round4ReasoningPoints} {ui('pts')}</div>
              <div className="text-[#F5EBD1]/80">{ui("Explain Reasoning")}</div>
            </div>
          </div>
        </div>

        {/* Rounds Breakdown */}
        <div className="space-y-3">
          {rounds.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.num}
                className="flex flex-col gap-2 rounded-xl border border-[#D4AF37]/25 bg-[#022B25]/70 p-4 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-lg border border-[#D4AF37]/40 bg-[#011A16] p-2 text-[#D4AF37]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold tracking-widest text-[#D4AF37] uppercase">
                      {r.num}
                    </div>
                    <div className="font-display text-base font-bold text-[#F5EBD1]">{r.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#F5EBD1]/80">{r.desc}</p>
                  </div>
                </div>
                <span className="shrink-0 self-start rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-1 text-xs font-bold text-[#F0D472]">
                  {r.pts}
                </span>
              </div>
            );
          })}
        </div>

        {/* Lifelines & Mechanics */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#D4AF37]/25 bg-[#011A16]/65 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#F0D472] uppercase">
              <Zap className="h-3.5 w-3.5" />
              {ui("Pharmacist Lifeline")}
            </div>
            <p className="mt-1 text-xs text-[#F5EBD1]/75">
              {ui('Each team gets')} {settings.lifelinesPerTeam} {ui('50/50 lifelines to eliminate wrong options on tough rounds.')}
            </p>
          </div>
          <div className="rounded-xl border border-[#D4AF37]/25 bg-[#011A16]/65 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#F0D472] uppercase">
              <HelpCircle className="h-3.5 w-3.5" />
              {ui("Hint & Streak Bonus")}
            </div>
            <p className="mt-1 text-xs text-[#F5EBD1]/75">
              {ui('Hints reveal a clinical clue')} (-{settings.hintPenalty} {ui('pts')}). {ui('Streaks earn')} +{settings.streakBonus}, {ui('and timed-out questions unlock 50% Steal Turns for opposing teams!')}
            </p>
          </div>
          <div className="rounded-xl border border-red-400/35 bg-red-950/35 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-300 uppercase">
              <AlertTriangle className="h-3.5 w-3.5" />
              {ui("Golden Safety Rule")}
            </div>
            <p className="mt-1 text-xs text-red-100/80">
              {ui("Never treat Hyoscyamus as a harmless tea, never confuse inhaled vs. oral enteric peppermint, and never equate “natural” with safe.")}
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="gold-shimmer-btn rounded-xl px-6 py-2.5 font-display text-sm font-bold tracking-wider uppercase"
          >
            {ui("Got It — Ready To Compete")}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
