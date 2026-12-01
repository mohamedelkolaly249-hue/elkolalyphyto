import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Search,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import { PRODUCT_LIST, PRODUCTS_DATA } from '../data/botanicalData';
import { ARABIC_ROUND1_DATA } from '../data/arabicRoundsData';
import { useGame } from '../context/GameContext';
import { ProductId } from '../types/game';
import { soundEngine } from '../utils/sound';
import { CountdownTimer } from './CountdownTimer';
import { RoundIntroCard } from './RoundIntroCard';
import { SourceBadge } from './SourceBadge';
import { TimeUpStealBanner } from './TimeUpStealBanner';
import { useUi, useTeamName } from '../i18n/useUi';
import {
  AR_CONSTITUENTS,
  AR_PARTS,
  AR_PLANT_NAMES,
  AR_PRODUCT_FIELDS,
} from '../data/arabicBotanicalData';
import { arabicContextOr } from '../data/arabicContextNotes';
import { arabicSourceNoteOr } from '../data/arabicSourceNotes';
import { arabicWhyNotOr } from '../data/arabicWhyNotOthers';

const AR_LETTERS: Record<string, string> = { A: 'أ', B: 'ب', C: 'ج' };
import { BiText } from '../i18n/BiText';

export const Round1Identify: React.FC = () => {
  const {
    contentPack,
    r1Order,
    r1Index,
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

  const introActive = isRoundIntroActive('round1');
  const questionIdx = r1Order[r1Index] ?? 0;
  const question = contentPack.round1[questionIdx] ?? contentPack.round1[0];
  const arabicR1 = ARABIC_ROUND1_DATA[question.id];

  const [selectedId, setSelectedId] = useState<ProductId | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [hintShown, setHintShown] = useState(false);
  const [eliminatedId, setEliminatedId] = useState<ProductId | null>(null);
  const [isStealAttempt, setIsStealAttempt] = useState(false);
  const [stolenTeamIds, setStolenTeamIds] = useState<string[]>([]);
  const [scoreResult, setScoreResult] = useState<{
    awarded: number;
    streakBonus: number;
    wasDouble: boolean;
  } | null>(null);

  const isDouble = isChallengeDoublePoints(question.id);

  // Reset local state when question changes
  useEffect(() => {
    setSelectedId(null);
    setSubmitted(false);
    setHintShown(false);
    setEliminatedId(null);
    setIsStealAttempt(false);
    setStolenTeamIds([]);
    setScoreResult(null);
    if (introActive) {
      stopTimer();
      return;
    }
    startTimer(settings.round1Duration);
    if (isChallengeDoublePoints(question.id)) {
      soundEngine.playDoublePoints();
    }
  }, [question.id, r1Index, introActive]);

  // Listen for Organizer Force Reveal
  useEffect(() => {
    if (organizerRevealCounter > 0 && !submitted) {
      stopTimer();
      setSubmitted(true);
      soundEngine.playReveal();
    }
  }, [organizerRevealCounter]);

  const handleUseHint = () => {
    if (hintShown || submitted) return;
    deductHintPenalty(activeTeam.id, 'Round 01');
    setHintShown(true);
    soundEngine.playReveal();
  };

  const handleUseLifeline = () => {
    if (eliminatedId || submitted || activeTeam.lifelinesRemaining <= 0) return;
    const wrongProducts = PRODUCT_LIST.filter((p) => p.id !== question.correctProductId);
    // Prefer eliminating a distractor that is NOT currently selected
    const candidate =
      wrongProducts.find((p) => p.id !== selectedId) ?? wrongProducts[0];
    if (!candidate) return;
    if (consumeLifeline(activeTeam.id, 'Round 01')) {
      setEliminatedId(candidate.id);
      if (selectedId === candidate.id) setSelectedId(null);
      soundEngine.playReveal();
    }
  };

  const handleSubmit = () => {
    if (!selectedId || submitted) return;
    stopTimer();
    const isCorrect = selectedId === question.correctProductId;
    const basePts = isStealAttempt ? Math.round(settings.round1Points * 0.5) : settings.round1Points;
    const res = awardPoints({
      teamId: activeTeam.id,
      basePoints: basePts,
      breakdownKey: 'round1',
      isCorrect,
      roundLabel: 'Round 01',
      decisionLabel: `${question.title}: ${PRODUCTS_DATA[selectedId].shortName}${isStealAttempt ? ' (Steal)' : ''}`,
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
    if (r1Index + 1 < r1Order.length) {
      setRoundIndex(1, r1Index + 1);
    } else {
      setScreen('round2');
    }
  };

  const selectedProduct = selectedId ? PRODUCTS_DATA[selectedId] : null;
  const correctProduct = PRODUCTS_DATA[question.correctProductId];

  if (introActive) {
    return (
      <RoundIntroCard
        roundBadge={ui("Round 01 • Clinical Triage")}
        title={ui("IDENTIFY THE REMEDY")}
        subtitle={ui("Three Products. One Safe Decision.")}
        mission={ui("Read each patient's travel-nausea scenario carefully and select the safest herbal product from Hyoscyamus + Ginger Tea, Ginger Capsules, or Peppermint Oil Inhalation.")}
        rules={[
          ui(`Each team rotates turns (or host switches active team live). Worth ${settings.round1Points} points per scenario.`),
          ui("Use Pharmacist Hint or 50/50 Lifeline strategically when facing hidden drug-interaction traps."),
          ui("Botanical profile and reasoning reveal only after locking in your answer."),
        ]}
        pointsLabel={`${settings.round1Points} ${ui('pts')} / scenario`}
        timerSeconds={settings.round1Duration}
        safetyNote={ui("Do NOT assume a product is safe simply because it is traditionally used for nausea — always screen medications, reflux, surgery, and tropane toxicity!")}
        icon={Search}
        onStart={() => dismissRoundIntro('round1')}
      />
    );
  }

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Round Header Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#011A16]/80 px-5 py-4 backdrop-blur-md">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#D4AF37] px-3 py-0.5 font-display text-[11px] font-bold tracking-widest text-[#011A16] uppercase">
              {ui("Round 01 • Identify the Remedy")}
            </span>
            <div className="flex items-center gap-1">
              {r1Order.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setRoundIndex(1, idx);
                  }}
                  className={`rounded-md border px-2 py-0.5 font-display text-[10px] font-bold transition ${
                    idx === r1Index
                      ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                      : 'border-[#D4AF37]/30 bg-[#063D32]/65 text-[#F5EBD1]/75 hover:border-[#D4AF37]'
                  }`}
                  title={`Scenario ${idx + 1} of ${r1Order.length}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
            {isDouble && (
              <span className="inline-flex animate-pulse items-center gap-1 rounded-full border border-[#F0D472] bg-[#D4AF37]/25 px-3 py-0.5 text-[11px] font-bold tracking-wider text-[#F0D472] uppercase">
                <Sparkles className="h-3 w-3" />
                {ui('2× Double Points Challenge')}
              </span>
            )}
          </div>
          <h1 className="mt-1.5 font-display text-xl font-bold text-[#F5EBD1] sm:text-2xl">
            {arabicOnly ? arabicR1?.titleAr ?? ui(question.title) : <BiText en={question.title} ar={arabicR1?.titleAr} />}
          </h1>
          {showAr && !arabicOnly && arabicR1 && (
            <div dir="rtl" className="font-arabic text-sm font-bold text-[#F0D472]">
              {arabicR1.titleAr}
            </div>
          )}
          <div className="text-xs text-[#D4AF37]">
            {arabicOnly ? arabicR1?.scenarioTagAr ?? ui(question.scenarioTag) : <BiText en={question.scenarioTag} ar={arabicR1?.scenarioTagAr} />}
          </div>
          {showAr && !arabicOnly && arabicR1?.scenarioTagAr && (
            <div dir="rtl" className="font-arabic text-xs font-semibold text-[#D4AF37]/85">
              {arabicR1.scenarioTagAr}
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

      {/* Time's Up / Steal Opportunity */}
      <TimeUpStealBanner
        visible={timeLeft === 0 && !isTimerRunning && !submitted}
        stealBonusSeconds={20}
        alreadyStealing={isStealAttempt}
        stolenTeamIds={stolenTeamIds}
        onActivateSteal={(_, teamId) => {
          setIsStealAttempt(true);
          setStolenTeamIds((prev) => [...prev, teamId]);
          setSelectedId(null);
        }}
        onRevealAnswer={() => {
          stopTimer();
          setSubmitted(true);
        }}
      />

      {/* Patient Scenario Dossier */}
      <motion.div
        key={question.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="ivory-parchment mb-6 rounded-2xl p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#022B25]/15 pb-3">
          <div className="font-display text-xs font-bold tracking-[0.2em] text-[#063D32] uppercase">
            {ui("Incoming Pharmacy Consultation")}
          </div>
          <span className="flex flex-wrap items-center gap-2 rounded-full bg-[#063D32] px-3 py-1 text-xs font-bold text-[#F5EBD1]">
            {settings.language === 'ar' && !settings.bilingualMode ? (
              <span dir="rtl" className="font-arabic text-xs font-bold text-[#F0D472]">
                {arabicR1?.patientBadgeAr ?? question.patientBadge}
              </span>
            ) : (
              <>
                {question.patientBadge}
                {showAr && arabicR1?.patientBadgeAr && (
                  <span dir="rtl" className="font-arabic border-r border-[#D4AF37]/40 pr-2 text-xs font-bold text-[#F0D472]">
                    {arabicR1.patientBadgeAr}
                  </span>
                )}
              </>
            )}
          </span>
        </div>

        <p className="mt-3 text-base leading-relaxed font-medium text-[#011A16] sm:text-lg">
          {settings.language === 'ar' && !settings.bilingualMode ? (
            <span dir="rtl" className="font-arabic block text-right text-[#022B25]">
              {arabicR1?.vignetteAr ?? question.vignette}
            </span>
          ) : (
            question.vignette
          )}
        </p>
        {showAr && arabicR1 && (
          <div
            dir="rtl"
            className="font-arabic mt-3 rounded-xl border border-[#063D32]/20 bg-[#063D32]/10 p-3.5 text-sm leading-relaxed font-semibold text-[#022B25]"
          >
            {arabicR1.vignetteAr}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {question.keyClues.map((clue, i) => (
            <span
              key={i}
              className="rounded-lg border border-[#063D32]/25 bg-[#063D32]/10 px-3 py-1 text-xs font-semibold text-[#022B25]"
            >
              {settings.language === 'ar' && !settings.bilingualMode
                ? `دليل ${i + 1}: ${arabicR1?.keyCluesAr?.[i] ?? clue}`
                : `Clue ${i + 1}: ${clue}`}
              {showAr && arabicR1?.keyCluesAr?.[i] && (
                <span dir="rtl" className="font-arabic mt-1 block text-xs font-bold text-[#8A6914]">
                  دليل {i + 1}: {arabicR1.keyCluesAr[i]}
                </span>
              )}
            </span>
          ))}
        </div>

        {/* Lifelines & Hint Controls */}
        {!submitted && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#022B25]/15 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleUseHint}
                disabled={hintShown}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  hintShown
                    ? 'border-[#063D32]/30 bg-[#063D32]/15 text-[#063D32]/60'
                    : 'border-[#063D32] bg-[#063D32] text-[#F5EBD1] hover:bg-[#022B25]'
                }`}
              >
                <HelpCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                {hintShown ? ui('Hint Revealed') : `${ui('Pharmacist Hint')} (-${settings.hintPenalty} ${ui('pts')})`}
              </button>

              <button
                type="button"
                onClick={handleUseLifeline}
                disabled={Boolean(eliminatedId) || activeTeam.lifelinesRemaining <= 0}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  eliminatedId || activeTeam.lifelinesRemaining <= 0
                    ? 'border-[#063D32]/25 bg-[#063D32]/10 text-[#063D32]/50'
                    : 'border-amber-700 bg-amber-800 text-[#FAF4E4] hover:bg-amber-900'
                }`}
              >
                <Zap className="h-3.5 w-3.5 text-[#F0D472]" />
                {ui('Eliminate 1 Option')} ({activeTeam.lifelinesRemaining} {ui('left')})
              </button>
            </div>

            <span className="text-xs font-semibold text-[#063D32]/80">
              {ui('Worth')} {isDouble ? settings.round1Points * settings.doublePointsMultiplier : settings.round1Points} {ui('pts')}
            </span>
          </div>
        )}

        {hintShown && (
          <div className="mt-3 rounded-xl border border-amber-700/40 bg-amber-50 p-3 text-xs font-medium text-amber-950">
            <span className="font-bold uppercase">{ui("Pharmacist Clue:")} </span>
            {question.hint}
            {showAr && arabicR1?.hintAr && (
              <span dir="rtl" className="font-arabic mt-1.5 block font-bold text-amber-950/90">
                تلميح الصيدلي: {arabicR1.hintAr}
              </span>
            )}
          </div>
        )}
      </motion.div>

      {/* Three Product Cards A, B, C */}
      <div className="grid gap-5 md:grid-cols-3">
        {PRODUCT_LIST.map((product) => {
          const isEliminated = eliminatedId === product.id;
          const isSelected = selectedId === product.id;
          const isCorrect = question.correctProductId === product.id;

          let ringStyle = 'border-[#D4AF37]/35 hover:border-[#D4AF37]';
          if (submitted) {
            if (isCorrect) {
              ringStyle = 'border-emerald-400 ring-2 ring-emerald-400/50 shadow-[0_0_28px_rgba(52,211,153,0.28)]';
            } else if (isSelected && !isCorrect) {
              ringStyle = 'border-red-400 ring-2 ring-red-400/50';
            } else {
              ringStyle = 'border-[#D4AF37]/20 opacity-65';
            }
          } else if (isSelected) {
            ringStyle = 'border-[#F0D472] ring-2 ring-[#D4AF37] gold-glow-strong -translate-y-1';
          }

          return (
            <motion.button
              key={product.id}
              type="button"
              disabled={submitted || isEliminated}
              onClick={() => {
                soundEngine.playClick();
                setSelectedId(product.id);
              }}
              whileHover={!submitted && !isEliminated ? { y: -4 } : undefined}
              className={`emerald-card relative flex flex-col overflow-hidden rounded-2xl border text-left transition ${ringStyle} ${
                isEliminated ? 'pointer-events-none opacity-35 grayscale' : ''
              }`}
            >
              <div className="relative h-48 w-full overflow-hidden border-b border-[#D4AF37]/25 bg-black">
                <img
                  src={product.productImage}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#011A16] via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37] bg-[#011A16]/90 font-display text-sm font-bold text-[#F0D472]">
                    {arabicOnly ? AR_LETTERS[product.code] ?? product.code : product.code}
                  </span>
                  <span className="rounded-full border border-[#D4AF37]/40 bg-[#011A16]/85 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#F5EBD1] uppercase">
                    {ui(product.productNumber)}
                  </span>
                </div>
                {isEliminated && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/65">
                    <span className="rounded-lg border border-red-400/50 bg-red-950/90 px-3 py-1 text-xs font-bold text-red-200 uppercase">
                      {ui("Eliminated by Lifeline")}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#F5EBD1]">
                    {arabicOnly ? AR_LETTERS[product.code] ?? product.code : product.code}. {arabicOnly ? AR_PRODUCT_FIELDS[product.id]?.shortNameAr ?? product.shortName : product.shortName}
                  </h3>
                  <div className="mt-1 text-xs font-medium text-[#D4AF37]">
                    {arabicOnly ? AR_PRODUCT_FIELDS[product.id]?.routeAr ?? product.route : product.route}
                  </div>

                  <div className="mt-3 space-y-1.5 text-xs text-[#F5EBD1]/80">
                    {product.botanicalSources.map((src) => (
                      <div key={src.plantId} className="rounded-lg bg-[#011A16]/60 px-2.5 py-1.5">
                        <span className="font-semibold text-[#F0D472]">
                          {arabicOnly
                            ? AR_PLANT_NAMES[src.plantId] ?? AR_PLANT_NAMES[src.name] ?? src.name
                            : src.name}
                        </span>{' '}
                        <span className="font-editorial italic">({src.scientificName})</span>
                        <div className="text-[11px] text-[#F5EBD1]/65">
                          {arabicOnly ? AR_PARTS[src.partUsed] ?? src.partUsed : src.partUsed} •{' '}
                          {src.keyConstituents
                            .map((c) => (arabicOnly ? AR_CONSTITUENTS[c] ?? c : c))
                            .join(arabicOnly ? ' و ' : ', ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#D4AF37]/20 pt-3 text-xs">
                  <span className="font-semibold text-[#F5EBD1]/70">
                    {submitted
                      ? isCorrect
                        ? ui('Safest Selection')
                        : isSelected
                        ? ui('Selected Choice')
                        : ui('Alternative')
                      : isSelected
                      ? ui('Selected')
                      : ui('Click to Select')}
                  </span>
                  {submitted && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  )}
                  {submitted && isSelected && !isCorrect && (
                    <XCircle className="h-5 w-5 text-red-400" />
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Submit Action */}
      {!submitted && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            disabled={!selectedId}
            onClick={handleSubmit}
            className={`rounded-xl px-8 py-3.5 font-display text-sm font-bold tracking-[0.15em] uppercase transition ${
              selectedId
                ? 'gold-shimmer-btn cursor-pointer'
                : 'cursor-not-allowed border border-[#D4AF37]/25 bg-[#011A16]/60 text-[#F5EBD1]/40'
            }`}
          >
            {ui("Lock In Remedy Decision")}
          </button>
        </div>
      )}

      {/* Post-Submission Clinical Feedback & Botanical Reveal */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="emerald-card mt-6 rounded-2xl p-6"
        >
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Reasoning & Points */}
            <div className="space-y-4 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {selectedId === question.correctProductId ? (
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-950/70 px-4 py-1.5 text-sm font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    {ui("Correct Clinical Choice!")}
                    {scoreResult && (
                      <span className="ml-1 rounded bg-emerald-400/20 px-2 py-0.5 text-xs text-emerald-200">
                        +{scoreResult.awarded} {ui('pts')}
                        {scoreResult.wasDouble ? ' (2×)' : ''}
                        {scoreResult.streakBonus > 0 ? ` • +${scoreResult.streakBonus} Streak` : ''}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-full border border-red-400/50 bg-red-950/70 px-4 py-1.5 text-sm font-bold text-red-200">
                    <XCircle className="h-4 w-4" />
                    {selectedId
                      ? `${ui('Unsafe / Suboptimal Choice — Safest is')} ${arabicOnly ? AR_LETTERS[correctProduct.code] ?? correctProduct.code : correctProduct.code}. ${arabicOnly ? AR_PRODUCT_FIELDS[correctProduct.id]?.shortNameAr ?? correctProduct.shortName : correctProduct.shortName}`
                      : `${ui('Revealed Answer:')} ${arabicOnly ? AR_LETTERS[correctProduct.code] ?? correctProduct.code : correctProduct.code}. ${arabicOnly ? AR_PRODUCT_FIELDS[correctProduct.id]?.shortNameAr ?? correctProduct.shortName : correctProduct.shortName}`}
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  <SourceBadge type="source" label={arabicOnly ? arabicSourceNoteOr(question.sourceNote) : question.sourceNote} />
                  {question.hasEducationalContext && (
                    <SourceBadge type="educational" />
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-4">
                <div className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                  {ui("Clinical Reasoning")}
                </div>
                <p
                  className="mt-1.5 text-sm leading-relaxed text-[#F5EBD1]/90"
                  dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}
                >
                  {settings.language === 'ar' && !settings.bilingualMode
                    ? arabicR1?.reasoningAr ?? question.reasoning
                    : question.reasoning}
                </p>
                {showAr && !arabicOnly && arabicR1 && (
                  <p
                    dir="rtl"
                    className="font-arabic mt-2.5 rounded-lg border border-[#D4AF37]/25 bg-[#063D32]/50 p-2.5 text-xs leading-relaxed font-semibold text-[#FAF4E4]"
                  >
                    {arabicR1.reasoningAr}
                  </p>
                )}
                {question.educationalContextNote && (
                  <p className="mt-2 border-t border-[#D4AF37]/20 pt-2 text-xs text-emerald-200/90">
                    <strong className="text-emerald-200/90">{ui('Educational Context:')}</strong>{' '}
                    {arabicOnly ? arabicContextOr(question.educationalContextNote) : question.educationalContextNote}
                  </p>
                )}
              </div>

              <div className="grid gap-2.5 sm:grid-cols-3">
                {PRODUCT_LIST.map((p) => (
                  <div
                    key={p.id}
                    className={`rounded-xl border p-3 text-xs ${
                      p.id === question.correctProductId
                        ? 'border-emerald-400/45 bg-emerald-950/35 text-emerald-100'
                        : 'border-red-400/25 bg-red-950/25 text-red-100/85'
                    }`}
                  >
                    <div className="font-bold">
                      {arabicOnly ? AR_LETTERS[p.code] ?? p.code : p.code}.{' '}
                      {arabicOnly ? AR_PRODUCT_FIELDS[p.id]?.shortNameAr ?? p.shortName : p.shortName}
                    </div>
                    <p
                      className="mt-1 leading-relaxed opacity-90"
                      dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}
                    >
                      {arabicOnly
                        ? arabicR1?.whyNotOthersAr?.[p.id] ?? arabicContextOr(question.whyNotOthers[p.id])
                        : question.whyNotOthers[p.id]}
                    </p>
                    {showAr && !arabicOnly && arabicR1?.whyNotOthersAr?.[p.id] && (
                      <p
                        dir="rtl"
                        className="font-arabic mt-1.5 border-t border-current/20 pt-1.5 text-xs leading-relaxed font-semibold opacity-90"
                      >
                        {arabicR1.whyNotOthersAr[p.id]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Botanical Plate of Selected/Correct Plant */}
            <div className="flex flex-col items-center justify-between rounded-2xl border border-[#D4AF37]/35 bg-[#011A16]/80 p-4 text-center lg:col-span-4">
              <div className="text-[11px] font-bold tracking-widest text-[#D4AF37] uppercase">
                {selectedProduct
                  ? `${ui('Botanical Specimen')} (${arabicOnly ? AR_PRODUCT_FIELDS[selectedProduct.id]?.shortNameAr ?? selectedProduct.shortName : selectedProduct.shortName})`
                  : ui('Correct Botanical Specimen')}
              </div>
              <div className="botanical-arch my-3 aspect-[3/4] w-44 overflow-hidden border-2 border-[#D4AF37]/70 bg-[#FAF4E4] p-1.5">
                <img
                  src={(selectedProduct ?? correctProduct).botanicalImage}
                  alt={(selectedProduct ?? correctProduct).shortName}
                  className="h-full w-full rounded-t-full object-contain"
                />
              </div>
              {selectedProduct?.id === 'hyoscyamus_ginger_tea' && (
                <div className="mb-3 flex items-center gap-1.5 rounded-lg border border-red-400/50 bg-red-950/60 px-2.5 py-1.5 text-[11px] text-red-200">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  {ui("Toxic tropane alkaloids — never safe as unsupervised tea!")}
                </div>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="gold-shimmer-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-display text-xs font-bold tracking-widest uppercase"
              >
                {r1Index + 1 < r1Order.length ? ui('Next Patient Scenario') : ui('Advance to Round 02')}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
