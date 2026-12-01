import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  ShieldAlert,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import { PLANTS_DATA } from '../data/botanicalData';
import { ARABIC_ROUND2_DATA } from '../data/arabicRoundsData';
import { useGame } from '../context/GameContext';
import { Round2Format } from '../types/game';
import { soundEngine } from '../utils/sound';
import { CountdownTimer } from './CountdownTimer';
import { RoundIntroCard } from './RoundIntroCard';
import { SourceBadge } from './SourceBadge';
import { TimeUpStealBanner } from './TimeUpStealBanner';
import { useUi, useTeamName } from '../i18n/useUi';
import { AR_FAMILIES, AR_PARTS, AR_PLANT_NAMES } from '../data/arabicBotanicalData';
import { arabicSourceNoteOr } from '../data/arabicSourceNotes';

const FORMAT_LABELS: Record<Round2Format, { label: string; badgeClass: string }> = {
  mcq: {
    label: 'Multiple Choice',
    badgeClass: 'border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#F0D472]',
  },
  true_false: {
    label: 'True or False',
    badgeClass: 'border-sky-400/50 bg-sky-950/60 text-sky-200',
  },
  danger_select: {
    label: 'Select the Dangerous Contraindication',
    badgeClass: 'border-red-400/60 bg-red-950/60 text-red-200',
  },
  adverse_effect: {
    label: 'Identify the Adverse Effect',
    badgeClass: 'border-amber-400/60 bg-amber-950/60 text-amber-200',
  },
};

export const Round2Danger: React.FC = () => {
  const {
    contentPack,
    r2Order,
    r2Index,
    setRoundIndex,
    setScreen,
    activeTeam,
    advanceTurn,
    settings,
    timeLeft,
    timerDuration,
    isPaused,
    isTimerRunning,
    startTimer,
    stopTimer,
    isChallengeDoublePoints,
    awardPoints,
    deductHintPenalty,
    consumeLifeline,
    organizerRevealCounter,
    isRoundIntroActive,
    dismissRoundIntro } = useGame();
  const ui = useUi();
  const teamName = useTeamName();
  const arabicOnly = !settings.bilingualMode && settings.language === 'ar';
  const showAr = settings.bilingualMode;

  const introActive = isRoundIntroActive('round2');
  const questionIdx = r2Order[r2Index] ?? 0;
  const question = contentPack.round2[questionIdx] ?? contentPack.round2[0];
  const arabicR2 = ARABIC_ROUND2_DATA[question.id];
  const plant = PLANTS_DATA[question.plantFocus];
  const formatInfo = FORMAT_LABELS[question.format];
  const formatLabel = ui(formatInfo.label);

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [hintShown, setHintShown] = useState(false);
  const [eliminatedIndices, setEliminatedIndices] = useState<number[]>([]);
  const [isStealAttempt, setIsStealAttempt] = useState(false);
  const [stolenTeamIds, setStolenTeamIds] = useState<string[]>([]);
  const [scoreResult, setScoreResult] = useState<{
    awarded: number;
    streakBonus: number;
    wasDouble: boolean;
  } | null>(null);

  const isDouble = isChallengeDoublePoints(question.id);

  useEffect(() => {
    setSelectedIdx(null);
    setSubmitted(false);
    setHintShown(false);
    setEliminatedIndices([]);
    setIsStealAttempt(false);
    setStolenTeamIds([]);
    setScoreResult(null);
    if (introActive) {
      stopTimer();
      return;
    }
    startTimer(settings.round2Duration);
    if (isChallengeDoublePoints(question.id)) {
      soundEngine.playDoublePoints();
    }
  }, [question.id, r2Index, introActive]);

  useEffect(() => {
    if (organizerRevealCounter > 0 && !submitted) {
      stopTimer();
      setSubmitted(true);
      soundEngine.playReveal();
    }
  }, [organizerRevealCounter]);

  const handleUseHint = () => {
    if (hintShown || submitted) return;
    deductHintPenalty(activeTeam.id, 'Round 02');
    setHintShown(true);
    soundEngine.playReveal();
  };

  const handleLifeline = () => {
    if (
      submitted ||
      eliminatedIndices.length > 0 ||
      question.options.length <= 2 ||
      activeTeam.lifelinesRemaining <= 0
    ) {
      return;
    }
    const wrongIndices = question.options
      .map((_, i) => i)
      .filter((i) => i !== question.correctIndex);
    const toRemove = wrongIndices.slice(0, Math.min(2, wrongIndices.length - 0));
    if (consumeLifeline(activeTeam.id, 'Round 02')) {
      setEliminatedIndices(toRemove);
      if (selectedIdx !== null && toRemove.includes(selectedIdx)) {
        setSelectedIdx(null);
      }
      soundEngine.playReveal();
    }
  };

  const handleSubmit = () => {
    if (selectedIdx === null || submitted) return;
    stopTimer();
    const isCorrect = selectedIdx === question.correctIndex;
    const basePts = isStealAttempt ? Math.round(settings.round2Points * 0.5) : settings.round2Points;
    const res = awardPoints({
      teamId: activeTeam.id,
      basePoints: basePts,
      breakdownKey: 'round2',
      isCorrect,
      roundLabel: 'Round 02',
      decisionLabel: `${question.topicTag}${isStealAttempt ? ' (Steal)' : ''}`,
      challengeId: question.id,
      skipStreak: isStealAttempt,
    });
    setScoreResult({
      awarded: res.awarded,
      streakBonus: res.streakBonusAwarded,
      wasDouble: res.wasDouble,
    });
    setSubmitted(true);
    if (isCorrect) soundEngine.playCorrect();
    else soundEngine.playIncorrect();
  };

  const handleNext = () => {
    soundEngine.playClick();
    advanceTurn();
    if (r2Index + 1 < r2Order.length) {
      setRoundIndex(2, r2Index + 1);
    } else {
      setScreen('round3');
    }
  };

  if (introActive) {
    return (
      <RoundIntroCard
        roundBadge={ui("Round 02 • Rapid Safety Screening")}
        title={ui("SPOT THE DANGER")}
        subtitle={ui("Contraindications, Side Effects & Clinical Red Flags")}
        mission={ui("Test your speed and accuracy across Multiple Choice, True/False, Contraindication Spotter, and Adverse Effect challenges drawn from the three Safety First Cards.")}
        rules={[
          `${r2Order.length} randomized safety challenges drawn from the 12-topic question bank.`,
          `Worth ${settings.round2Points} points each (watch for the hidden 2× Double Points spotlight!).`,
          ui("Consecutive correct answers build Streak Bonuses (+5 pts)."),
        ]}
        pointsLabel={`${settings.round2Points} ${ui('pts')} / alert`}
        timerSeconds={settings.round2Duration}
        safetyNote={ui("Remember: Narrow-angle glaucoma, urinary retention, GERD, pediatric age limits, bleeding risks, and pregnancy precautions all appear here!")}
        icon={ShieldAlert}
        onStart={() => dismissRoundIntro('round2')}
      />
    );
  }

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#011A16]/80 px-5 py-4 backdrop-blur-md">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#D4AF37] px-3 py-0.5 font-display text-[11px] font-bold tracking-widest text-[#011A16] uppercase">
              {ui("Round 02 • Spot the Danger")}
            </span>
            <div className="flex items-center gap-1">
              {r2Order.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setRoundIndex(2, idx);
                  }}
                  className={`rounded-md border px-2 py-0.5 font-display text-[10px] font-bold transition ${
                    idx === r2Index
                      ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                      : 'border-[#D4AF37]/30 bg-[#063D32]/65 text-[#F5EBD1]/75 hover:border-[#D4AF37]'
                  }`}
                  title={`Alert ${idx + 1} of ${r2Order.length}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${formatInfo.badgeClass}`}
            >
              {formatLabel}
            </span>
            {isDouble && (
              <span className="inline-flex animate-pulse items-center gap-1 rounded-full border border-[#F0D472] bg-[#D4AF37]/25 px-3 py-0.5 text-[11px] font-bold text-[#F0D472] uppercase">
                <Sparkles className="h-3 w-3" />
                {ui('2× Double Points')}
              </span>
            )}
          </div>
          <h1 className="mt-1.5 font-display text-xl font-bold text-[#F5EBD1] sm:text-2xl">
            {arabicOnly ? ui(question.topicTag) : question.topicTag}
          </h1>
          {showAr && !arabicOnly && arabicR2 && (
            <div dir="rtl" className="font-arabic text-sm font-bold text-[#F0D472]">
              {arabicR2.topicTagAr}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-[#D4AF37]/30 bg-[#063D32]/65 px-3.5 py-2 text-right">
            <div className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">
              {isStealAttempt ? ui('⚡ Steal Turn') : ui('Active Turn')}
            </div>
            <div className="text-sm font-bold text-[#F5EBD1]">{teamName(activeTeam)}</div>
          </div>
          <CountdownTimer
            timeLeft={timeLeft}
            duration={timerDuration}
            isPaused={isPaused}
            isRunning={isTimerRunning}
          />
        </div>
      </div>

      {/* Time's Up / Steal Banner */}
      <TimeUpStealBanner
        visible={timeLeft === 0 && !isTimerRunning && !submitted}
        stealBonusSeconds={20}
        alreadyStealing={isStealAttempt}
        stolenTeamIds={stolenTeamIds}
        onActivateSteal={(_, teamId) => {
          setIsStealAttempt(true);
          setStolenTeamIds((prev) => [...prev, teamId]);
          setSelectedIdx(null);
        }}
        onRevealAnswer={() => {
          stopTimer();
          setSubmitted(true);
        }}
      />

      {/* Main Challenge Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Botanical Focus Card */}
        <div className="emerald-card flex flex-col items-center rounded-2xl p-5 text-center lg:col-span-4">
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-[#D4AF37] uppercase">
            <ShieldAlert className="h-3.5 w-3.5" />
            {ui("Botanical Target")}
          </div>
          <div className="botanical-arch mb-3 aspect-[3/4] w-44 overflow-hidden border-2 border-[#D4AF37]/65 bg-[#FAF4E4] p-1.5">
            <img
              src={plant.botanicalImage}
              alt={plant.commonName}
              className="h-full w-full rounded-t-full object-contain"
            />
          </div>
          <div className="font-display text-xl font-bold text-[#F0D472]">
            {arabicOnly ? AR_PLANT_NAMES[plant.id] ?? plant.commonName : plant.commonName}
          </div>
          <div className="font-editorial text-sm italic text-[#F5EBD1]/85">
            {plant.scientificName}
          </div>
          <div className="mt-1 text-xs text-[#F5EBD1]/65">
            {ui('Family')}: {arabicOnly ? AR_FAMILIES[plant.family] ?? plant.family : plant.family} •{' '}
            {arabicOnly ? AR_PARTS[plant.partUsed] ?? plant.partUsed : plant.partUsed}
          </div>

          {!submitted && (
            <div className="mt-5 w-full space-y-2 border-t border-[#D4AF37]/20 pt-4">
              <button
                type="button"
                onClick={handleUseHint}
                disabled={hintShown}
                className={`flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  hintShown
                    ? 'border-[#D4AF37]/20 bg-[#011A16]/40 text-[#F5EBD1]/40'
                    : 'border-[#D4AF37]/45 bg-[#011A16]/75 text-[#F0D472] hover:bg-[#063D32]'
                }`}
              >
                <HelpCircle className="h-3.5 w-3.5" />
                {hintShown ? ui('Hint Shown') : `${ui('Use Hint')} (-${settings.hintPenalty} ${ui('pts')})`}
              </button>

              {question.options.length > 2 && (
                <button
                  type="button"
                  onClick={handleLifeline}
                  disabled={eliminatedIndices.length > 0 || activeTeam.lifelinesRemaining <= 0}
                  className={`flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                    eliminatedIndices.length > 0 || activeTeam.lifelinesRemaining <= 0
                      ? 'border-[#D4AF37]/20 bg-[#011A16]/40 text-[#F5EBD1]/40'
                      : 'border-amber-400/50 bg-amber-950/60 text-amber-200 hover:bg-amber-900/70'
                  }`}
                >
                  <Zap className="h-3.5 w-3.5" />
                  {ui('50/50 Lifeline')} ({activeTeam.lifelinesRemaining} {ui('left')})
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right Question & Options */}
        <div className="space-y-4 lg:col-span-8">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="ivory-parchment rounded-2xl p-6"
          >
            <div className="flex items-center justify-between text-xs font-bold tracking-widest text-[#063D32] uppercase">
              <span>{ui("Safety Alert Assessment")}</span>
              <span>
                {isDouble
                  ? settings.round2Points * settings.doublePointsMultiplier
                  : settings.round2Points}{' '}
                {ui('Points')}
              </span>
            </div>
            <p
              className="mt-2.5 text-lg leading-relaxed font-semibold text-[#011A16]"
              dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}
            >
              {settings.language === 'ar' && !settings.bilingualMode
                ? <span className="font-arabic">{arabicR2?.promptAr ?? question.prompt}</span>
                : question.prompt}
            </p>
            {showAr && arabicR2 && (
              <p
                dir="rtl"
                className="font-arabic mt-3 rounded-xl border border-[#063D32]/20 bg-[#063D32]/10 p-3 text-sm leading-relaxed font-bold text-[#022B25]"
              >
                {arabicR2.promptAr}
              </p>
            )}
            {hintShown && (
              <div className="mt-3 rounded-xl border border-amber-700/40 bg-amber-50 p-3 text-xs font-medium text-amber-950">
                <strong className="uppercase">{ui("Clue:")} </strong>
                {question.hint}
                {showAr && arabicR2?.hintAr && (
                  <span dir="rtl" className="font-arabic mt-1.5 block font-bold text-amber-950/90">
                    تلميح: {arabicR2.hintAr}
                  </span>
                )}
              </div>
            )}
          </motion.div>

          {/* Answer Options */}
          <div className="space-y-3">
            {question.options.map((opt, idx) => {
              const isEliminated = eliminatedIndices.includes(idx);
              const isSelected = selectedIdx === idx;
              const isCorrect = idx === question.correctIndex;
              const letter = String.fromCharCode(65 + idx);

              let cls =
                'border-[#D4AF37]/30 bg-[#011A16]/75 text-[#F5EBD1] hover:border-[#D4AF37] hover:bg-[#063D32]/75';
              if (submitted) {
                if (isCorrect) {
                  cls = 'border-emerald-400 bg-emerald-950/75 text-emerald-100 ring-1 ring-emerald-400';
                } else if (isSelected && !isCorrect) {
                  cls = 'border-red-400 bg-red-950/70 text-red-100';
                } else {
                  cls = 'border-[#D4AF37]/15 bg-[#011A16]/45 text-[#F5EBD1]/50';
                }
              } else if (isSelected) {
                cls = 'border-[#F0D472] bg-[#063D32] text-[#F5EBD1] ring-2 ring-[#D4AF37] gold-glow';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submitted || isEliminated}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedIdx(idx);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-4 text-left transition ${cls} ${
                    isEliminated ? 'pointer-events-none opacity-30 line-through' : ''
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/50 bg-[#022B25] font-display text-sm font-bold text-[#F0D472]">
                      {letter}
                    </span>
                    <div>
                      <div
                        className="text-sm font-medium sm:text-base"
                        dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}
                      >
                        {settings.language === 'ar' && !settings.bilingualMode
                          ? <span className="font-arabic">{arabicR2?.optionsAr?.[idx] ?? opt}</span>
                          : opt}
                      </div>
                      {showAr && arabicR2?.optionsAr[idx] && (
                        <div dir="rtl" className="font-arabic mt-1 text-xs font-semibold text-[#F0D472]/95">
                          {arabicR2.optionsAr[idx]}
                        </div>
                      )}
                    </div>
                  </div>
                  {submitted && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  )}
                  {submitted && isSelected && !isCorrect && (
                    <XCircle className="h-5 w-5 shrink-0 text-red-400" />
                  )}
                </button>
              );
            })}
          </div>

          {!submitted ? (
            <div className="pt-2">
              <button
                type="button"
                disabled={selectedIdx === null}
                onClick={handleSubmit}
                className={`w-full rounded-xl py-3.5 font-display text-sm font-bold tracking-[0.14em] uppercase transition ${
                  selectedIdx !== null
                    ? 'gold-shimmer-btn'
                    : 'cursor-not-allowed border border-[#D4AF37]/25 bg-[#011A16]/60 text-[#F5EBD1]/40'
                }`}
              >
                {ui("Submit Safety Answer")}
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="emerald-card rounded-2xl p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                {selectedIdx === question.correctIndex ? (
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    {ui("Danger Identified!")}
                    {scoreResult && (
                      <span className="rounded bg-emerald-400/20 px-2 py-0.5 text-xs">
                        +{scoreResult.awarded} {ui('pts')}
                        {scoreResult.wasDouble ? ' (2×)' : ''}
                        {scoreResult.streakBonus > 0 ? ` • +${scoreResult.streakBonus} ${ui('Streak')}` : ''}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-red-300">
                    <AlertTriangle className="h-4 w-4" />
                    {ui('Correct Answer: Option')} {String.fromCharCode(65 + question.correctIndex)}
                  </div>
                )}
                <SourceBadge type="source" label={arabicOnly ? arabicSourceNoteOr(question.sourceNote) : question.sourceNote} />
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#F5EBD1]/90">
                {arabicOnly && arabicR2?.explanationAr ? arabicR2.explanationAr : question.explanation}
              </p>
              {showAr && arabicR2 && (
                <p
                  dir="rtl"
                  className="font-arabic mt-2.5 rounded-lg border border-[#D4AF37]/25 bg-[#063D32]/50 p-2.5 text-xs leading-relaxed font-semibold text-[#FAF4E4]"
                >
                  {arabicR2.explanationAr}
                </p>
              )}

              <div className="mt-3 rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-3 text-xs text-[#F0D472]">
                <strong>{ui('Clinical Takeaway:')}</strong>{' '}
                {arabicOnly && arabicR2?.safetyTakeawayAr ? arabicR2.safetyTakeawayAr : question.safetyTakeaway}
                {showAr && arabicR2 && (
                  <div dir="rtl" className="font-arabic mt-1 font-semibold text-[#FAF4E4]">
                    الخلاصة السريرية: {arabicR2.safetyTakeawayAr}
                  </div>
                )}
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="gold-shimmer-btn inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-xs font-bold tracking-widest uppercase"
                >
                  {r2Index + 1 < r2Order.length ? ui('Next Safety Alert') : ui('Advance to Round 03')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
