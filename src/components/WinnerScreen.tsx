import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Award,
  Crown,
  Download,
  FileBadge2,
  Flame,
  GraduationCap,
  Printer,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { SUPERVISION_INFO } from '../data/bilingualData';
import { useGame } from '../context/GameContext';
import { generateCertificateDataUrl } from '../utils/certificateGenerator';
import { soundEngine } from '../utils/sound';
import { UniversityCrests } from './UniversityCrests';
import { useUi, useTeamName } from '../i18n/useUi';

export const WinnerScreen: React.FC = () => {
  const { teams, activityLog, restartGame, setScreen } = useGame();
  const ui = useUi();
  const teamName = useTeamName();
  const { settings } = useGame();
  const arabicOnly = !settings.bilingualMode && settings.language === 'ar';
  const certDate = arabicOnly ? '٣٠ نوفمبر ٢٠٢٦' : 'November 30, 2026';

  const arabicName = (t?: { name: string; nameAr?: string }) => teamName(t);
  const sorted = [...teams].sort((a, b) => b.score - a.score);
  const winner = sorted[0];
  const isTie = sorted.length > 1 && sorted[0].score === sorted[1].score && sorted[0].score > 0;
  const defaultChampionName = winner
    ? isTie
      ? `${arabicName(sorted[0])} & ${arabicName(sorted[1])}`
      : arabicName(winner)
    : 'Master Pharmacist';

  const [certRecipient, setCertRecipient] = useState(defaultChampionName);
  const [certDataUrl, setCertDataUrl] = useState<string | null>(null);
  const [certLoading, setCertLoading] = useState(false);

  const accuracyPct =
    winner && winner.attemptCount > 0
      ? Math.round((winner.correctCount / winner.attemptCount) * 100)
      : 100;

  useEffect(() => {
    setCertRecipient(defaultChampionName);
  }, [defaultChampionName]);

  useEffect(() => {
    let cancelled = false;
    setCertLoading(true);
    generateCertificateDataUrl({
      winnerName: certRecipient.trim() || defaultChampionName,
      score: winner?.score ?? 0,
      accuracyPct,
      bestDecision: winner?.bestDecision ?? 'Clinical Safety Mastery',
      dateLabel: certDate,
      lang: arabicOnly ? 'ar' : 'en',
    })
      .then((url) => {
        if (!cancelled) setCertDataUrl(url);
      })
      .finally(() => {
        if (!cancelled) setCertLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [certRecipient, defaultChampionName, winner?.score, winner?.bestDecision, accuracyPct]);

  const handleDownloadCertificate = async () => {
    soundEngine.playReveal();
    const url =
      certDataUrl ??
      (await generateCertificateDataUrl({
        winnerName: certRecipient.trim() || defaultChampionName,
        score: winner?.score ?? 0,
        accuracyPct,
        bestDecision: winner?.bestDecision ?? 'Clinical Safety Mastery',
        dateLabel: certDate,
      lang: arabicOnly ? 'ar' : 'en',
      }));
    const safeSlug = (certRecipient.trim() || defaultChampionName)
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-');
    const a = document.createElement('a');
    a.href = url;
    a.download = `mystery-remedy-certificate-${safeSlug || 'winner'}.png`;
    a.click();
  };

  const handlePrintCertificate = async () => {
    soundEngine.playClick();
    const url =
      certDataUrl ??
      (await generateCertificateDataUrl({
        winnerName: certRecipient.trim() || defaultChampionName,
        score: winner?.score ?? 0,
        accuracyPct,
        bestDecision: winner?.bestDecision ?? 'Clinical Safety Mastery',
        dateLabel: certDate,
      lang: arabicOnly ? 'ar' : 'en',
      }));
    const win = window.open('', '_blank', 'width=1100,height=800');
    if (!win) {
      window.print();
      return;
    }
    win.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>Certificate - ${certRecipient}</title>
          <style>
            @page { size: landscape; margin: 10mm; }
            body { margin: 0; display: flex; align-items: center; justify-content: center; background: #011A16; min-height: 100vh; }
            img { max-width: 100%; max-height: 96vh; object-fit: contain; }
          </style>
        </head>
        <body>
          <img src="${url}" onload="window.focus(); window.print();" />
        </body>
      </html>
    `);
    win.document.close();
  };

  useEffect(() => {
    soundEngine.playVictory();
    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.55 },
        colors: ['#D4AF37', '#F0D472', '#F5EBD1', '#10B981'],
      });
    } catch {
      // ignore if canvas-confetti blocked
    }
    return () => {
      try {
        confetti.reset();
      } catch {
        // ignore
      }
    };
  }, []);

  const exportSummary = () => {
    const payload = {
      event: 'MYSTERY REMEDY — Pharmacognosy & Phytotherapy Challenge',
      exportedAt: new Date().toISOString(),
      winner: winner?.name,
      standings: sorted,
      activityLog,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mystery-remedy-results-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="emerald-card relative overflow-hidden rounded-3xl border-2 border-[#D4AF37]/80 p-6 text-center shadow-[0_0_60px_rgba(212,175,55,0.25)] sm:p-10"
      >
        <div className="mb-4 flex justify-center">
          <UniversityCrests size="md" />
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#011A16]/85 px-4 py-1 text-xs font-bold tracking-[0.26em] text-[#F0D472] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          {ui("Grand Finale Honors")}
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-[0.12em] sm:text-5xl">
          <span className="gold-gradient-text">{ui("THE MASTER PHARMACIST")}</span>
        </h1>

        {/* Animated Trophy Emblem */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto my-6 flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#F0D472] bg-gradient-to-b from-[#D4AF37]/30 to-[#011A16] shadow-[0_0_45px_rgba(212,175,55,0.45)]"
        >
          <Trophy className="h-14 w-14 text-[#F0D472]" />
        </motion.div>

        {winner && (
          <div className="space-y-2">
            <div className="text-xs font-bold tracking-[0.24em] text-[#D4AF37] uppercase">
              {isTie ? ui('Co-Champions') : ui('Winning Team / Pharmacist')}
            </div>
            <div className="font-display text-3xl font-bold text-[#F5EBD1] sm:text-4xl">
              {isTie ? `${teamName(sorted[0])} & ${teamName(sorted[1])}` : teamName(winner)}
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-1.5 font-display text-lg font-bold text-[#011A16]">
              <Crown className="h-5 w-5" />
              {winner.score} {ui('Points')}
            </div>
          </div>
        )}

        {/* Final Philosophy Statement (Verbatim!) */}
        <div className="ivory-parchment mx-auto mt-8 max-w-3xl rounded-2xl p-5 sm:p-6">
          <blockquote className="font-editorial text-xl font-semibold italic leading-relaxed text-[#022B25] sm:text-2xl">
            “{ui('Being a good pharmacist is not about knowing which herb to choose. It’s about knowing when NOT to recommend one.')}”
          </blockquote>
        </div>

        {/* Performance Stats & Best Clinical Decision */}
        {winner && (
          <div className="mt-8 grid gap-4 text-left sm:grid-cols-3">
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] uppercase">
                <Target className="h-4 w-4" />
                {ui("Champion Accuracy")}
              </div>
              <div className="mt-1.5 font-display text-2xl font-bold text-[#F5EBD1]">
                {winner.attemptCount > 0
                  ? `${Math.round((winner.correctCount / winner.attemptCount) * 100)}%`
                  : '—'}
              </div>
              <div className="text-xs text-[#F5EBD1]/65">
                {winner.correctCount} {ui('correct out of')} {winner.attemptCount} {ui('scored decisions')}
              </div>
            </div>

            <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] uppercase">
                <Flame className="h-4 w-4" />
                {ui("Peak Clinical Streak")}
              </div>
              <div className="mt-1.5 font-display text-2xl font-bold text-[#F5EBD1]">
                {winner.maxStreak} {ui('in a row')}
              </div>
              <div className="text-xs text-[#F5EBD1]/65">
                {ui('Hints used:')} {winner.hintsUsed} • {ui('Lifelines left:')} {winner.lifelinesRemaining}
              </div>
            </div>

            <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] uppercase">
                <Award className="h-4 w-4" />
                {ui("Best Clinical Decision")}
              </div>
              <div className="mt-1.5 text-sm font-bold text-[#F0D472]">
                {arabicOnly ? ui(winner.bestDecision) : winner.bestDecision}
              </div>
              <div className="text-xs text-[#F5EBD1]/65">
                {ui('Highest single award:')} {winner.bestDecisionPoints} {ui('pts')}
              </div>
            </div>
          </div>
        )}

        {/* Final Standings Podium & Round-by-Round Performance Report */}
        <div className="mt-8 rounded-2xl border border-[#D4AF37]/25 bg-[#011A16]/70 p-5 text-left">
          <div className="mb-3 text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
            {ui('Final Leaderboard & Round-by-Round Breakdown')}
          </div>
          <div className="space-y-2.5">
            {sorted.map((team, idx) => (
              <div
                key={team.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D4AF37]/20 bg-[#063D32]/50 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="font-display text-lg font-bold text-[#F0D472]">#{idx + 1}</span>
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: team.color }}
                  />
                  <span className="font-bold text-[#F5EBD1]">{teamName(team)}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-[#F5EBD1]/80">
                  <span className="rounded bg-[#011A16]/75 px-2 py-0.5">R1: {team.breakdown.round1}</span>
                  <span className="rounded bg-[#011A16]/75 px-2 py-0.5">R2: {team.breakdown.round2}</span>
                  <span className="rounded bg-[#011A16]/75 px-2 py-0.5">R3: {team.breakdown.round3}</span>
                  <span className="rounded bg-[#011A16]/75 px-2 py-0.5">
                    R4: {team.breakdown.round4Decision + team.breakdown.round4Reasoning}
                  </span>
                  <span className="rounded bg-[#011A16]/75 px-2 py-0.5">Boss: {team.breakdown.finalBoss}</span>
                  <span>
                    {ui('Acc:')}{' '}
                    {team.attemptCount > 0
                      ? `${Math.round((team.correctCount / team.attemptCount) * 100)}%`
                      : '0%'}
                  </span>
                  <span className="font-display text-base font-bold text-[#F0D472] tabular-nums">
                    {team.score} {ui('pts')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Official Winner Certificate Studio */}
        <div className="mt-8 rounded-2xl border-2 border-[#D4AF37]/50 bg-[#011A16]/85 p-5 text-left">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/25 pb-3">
            <div className="flex items-center gap-2">
              <FileBadge2 className="h-5 w-5 text-[#D4AF37]" />
              <div>
                <h3 className="font-display text-base font-bold text-[#F0D472] uppercase">
                  {ui("Official Master Pharmacist Certificate")}
                </h3>
                <p className="text-[11px] text-[#F5EBD1]/70">
                  High-resolution commemorative PNG bearing the winning team name &amp; department supervision seals.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handlePrintCertificate}
                disabled={certLoading}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[#063D32] px-4 py-2.5 text-xs font-bold tracking-wider text-[#F0D472] uppercase hover:border-[#D4AF37] disabled:opacity-50"
              >
                <Printer className="h-4 w-4" />
                {ui("Print Certificate")}
              </button>
              <button
                type="button"
                onClick={handleDownloadCertificate}
                disabled={certLoading}
                className="gold-shimmer-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-display text-xs font-bold tracking-wider uppercase disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                {certLoading ? 'Rendering...' : 'Download Winner Certificate (PNG)'}
              </button>
            </div>
          </div>

          <div className="mt-4 grid items-center gap-5 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <label className="block text-xs">
                <span className="mb-1.5 block font-bold tracking-wider text-[#F0D472] uppercase text-[10px]">
                  {ui("Recipient / Winning Team Name on Certificate")}
                </span>
                <input
                  type="text"
                  value={certRecipient}
                  onChange={(e) => setCertRecipient(e.target.value)}
                  placeholder={ui("Enter winning team or pharmacist name...")}
                  className="w-full rounded-xl border border-[#D4AF37]/40 bg-[#022B25] px-3.5 py-2.5 text-sm font-semibold text-[#F5EBD1] outline-none focus:border-[#D4AF37]"
                />
              </label>

              <div className="rounded-xl border border-[#D4AF37]/25 bg-[#063D32]/45 p-3.5 text-xs text-[#F5EBD1]/85">
                <div className="mb-1.5 flex items-center gap-1.5 font-bold text-[#D4AF37]">
                  <GraduationCap className="h-4 w-4" />
                  <span dir="rtl" className="font-arabic">
                    {SUPERVISION_INFO.headingAr} ({SUPERVISION_INFO.headingEn})
                  </span>
                </div>
                <div dir="rtl" className="font-arabic text-xs font-bold text-[#FAF4E4]">
                  {SUPERVISION_INFO.supervisors.map((s) => s.nameAr).join('  •  ')}
                </div>
                <div dir="rtl" className="font-arabic mt-1 text-[11px] text-[#F0D472]/85">
                  {SUPERVISION_INFO.departmentAr}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#D4AF37]/50 bg-[#022B25] shadow-lg">
                {certDataUrl ? (
                  <img
                    src={certDataUrl}
                    alt={`Certificate of Excellence for ${certRecipient}`}
                    className="h-auto w-full object-contain"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center text-xs text-[#F5EBD1]/60">
                    {ui("Rendering commemorative certificate preview...")}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playReveal();
              restartGame();
            }}
            className="gold-shimmer-btn inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-display text-sm font-bold tracking-widest uppercase"
          >
            <RotateCcw className="h-4 w-4" />
            {ui("REPLAY GAME")}
          </button>

          <button
            type="button"
            onClick={handleDownloadCertificate}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[#063D32] px-5 py-3.5 text-xs font-bold tracking-wider text-[#F0D472] uppercase hover:border-[#D4AF37]"
          >
            <FileBadge2 className="h-4 w-4" />
            {ui("Download Certificate")}
          </button>

          <button
            type="button"
            onClick={exportSummary}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/45 bg-[#011A16]/80 px-5 py-3.5 text-xs font-bold tracking-wider text-[#F0D472] uppercase hover:border-[#D4AF37]"
          >
            <Download className="h-4 w-4" />
            {ui("Export Event Results")}
          </button>

          <button
            type="button"
            onClick={() => setScreen('home')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/25 bg-[#063D32]/60 px-5 py-3.5 text-xs font-bold tracking-wider text-[#F5EBD1] uppercase hover:border-[#D4AF37]"
          >
            {ui("Main Screen")}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
