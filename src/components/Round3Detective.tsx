import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Pill,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PRODUCT_LIST, PRODUCTS_DATA } from '../data/botanicalData';
import { ARABIC_ROUND3_DATA } from '../data/arabicRoundsData';
import { useGame } from '../context/GameContext';
import { ProductId } from '../types/game';
import { soundEngine } from '../utils/sound';
import { CountdownTimer } from './CountdownTimer';
import { RoundIntroCard } from './RoundIntroCard';
import { SourceBadge } from './SourceBadge';
import { TimeUpStealBanner } from './TimeUpStealBanner';
import { useUi, useTeamName } from '../i18n/useUi';
import { AR_PLANT_NAMES, AR_PRODUCT_FIELDS } from '../data/arabicBotanicalData';
import { arabicContextOr } from '../data/arabicContextNotes';
import { arabicSourceNoteOr } from '../data/arabicSourceNotes';

export const Round3Detective: React.FC = () => {
  const {
    contentPack,
    r3Order,
    r3Index,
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
    organizerRevealCounter,
    isRoundIntroActive,
    dismissRoundIntro } = useGame();
  const ui = useUi();
  const teamName = useTeamName();
  const arabicOnly = !settings.bilingualMode && settings.language === 'ar';
  const showAr = settings.bilingualMode;

  const introActive = isRoundIntroActive('round3');
  const caseIdx = r3Order[r3Index] ?? 0;
  const detCase = contentPack.round3[caseIdx] ?? contentPack.round3[0];
  const arabicR3 = ARABIC_ROUND3_DATA[detCase.id];
  const isDouble = isChallengeDoublePoints(detCase.id);

  const [step1Product, setStep1Product] = useState<ProductId | null>(null);
  const [step2MedIdx, setStep2MedIdx] = useState<number | null>(null);
  const [step3ConsIdx, setStep3ConsIdx] = useState<number | null>(null);
  const [step4RespIdx, setStep4RespIdx] = useState<number | null>(null);
  const [hintShown, setHintShown] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isStealAttempt, setIsStealAttempt] = useState(false);
  const [stolenTeamIds, setStolenTeamIds] = useState<string[]>([]);
  const [resultInfo, setResultInfo] = useState<{
    stepsCorrect: number;
    awarded: number;
    wasDouble: boolean;
  } | null>(null);

  useEffect(() => {
    setStep1Product(null);
    setStep2MedIdx(null);
    setStep3ConsIdx(null);
    setStep4RespIdx(null);
    setHintShown(false);
    setSubmitted(false);
    setIsStealAttempt(false);
    setStolenTeamIds([]);
    setResultInfo(null);
    if (introActive) {
      stopTimer();
      return;
    }
    startTimer(settings.round3Duration);
    if (isChallengeDoublePoints(detCase.id)) {
      soundEngine.playDoublePoints();
    }
  }, [detCase.id, r3Index, introActive]);

  useEffect(() => {
    if (organizerRevealCounter > 0 && !submitted) {
      stopTimer();
      setSubmitted(true);
      soundEngine.playReveal();
    }
  }, [organizerRevealCounter]);

  const allSelected =
    step1Product !== null &&
    step2MedIdx !== null &&
    step3ConsIdx !== null &&
    step4RespIdx !== null;

  const handleUseHint = () => {
    if (hintShown || submitted) return;
    deductHintPenalty(activeTeam.id, 'Round 03');
    setHintShown(true);
    soundEngine.playReveal();
  };

  const handleSubmit = () => {
    if (!allSelected || submitted) return;
    stopTimer();

    const s1 = step1Product === detCase.correctProductId;
    const s2 = step2MedIdx === detCase.correctMedicationIndex;
    const s3 = step3ConsIdx === detCase.correctConsequenceIndex;
    const s4 = step4RespIdx === detCase.correctResponseIndex;
    const stepsCorrect = [s1, s2, s3, s4].filter(Boolean).length;

    // 5 pts per correct detective pillar (or proportional to settings.round3Points)
    const perStep = settings.round3Points / 4;
    const rawBase = Math.round(stepsCorrect * perStep);
    const earnedBase = isStealAttempt ? Math.round(rawBase * 0.5) : rawBase;
    const isFullPass = stepsCorrect >= 3;

    const res = awardPoints({
      teamId: activeTeam.id,
      basePoints: earnedBase,
      breakdownKey: 'round3',
      isCorrect: isFullPass,
      partialCredit: earnedBase > 0 && !isFullPass,
      roundLabel: 'Round 03',
      decisionLabel: `${detCase.caseCode}: ${stepsCorrect}/4 Detective Steps${isStealAttempt ? ' (Steal)' : ''}`,
      challengeId: detCase.id,
      skipStreak: isStealAttempt,
    });

    setResultInfo({
      stepsCorrect,
      awarded: res.awarded,
      wasDouble: res.wasDouble,
    });
    setSubmitted(true);
    if (stepsCorrect >= 3) soundEngine.playCorrect();
    else soundEngine.playIncorrect();
  };

  const handleNext = () => {
    soundEngine.playClick();
    advanceTurn();
    if (r3Index + 1 < r3Order.length) {
      setRoundIndex(3, r3Index + 1);
    } else {
      setScreen('round4');
    }
  };

  if (introActive) {
    return (
      <RoundIntroCard
        roundBadge={ui("Round 03 • Forensic Pharmacology")}
        title={ui("DRUG INTERACTION DETECTIVE")}
        subtitle={ui("Decode Medication Charts & Evidence Tiers")}
        mission={ui("Investigate complex medication regimens across 4 forensic steps: identify the herbal product, pinpoint the interacting drug, classify the evidence tier & consequence, and choose the safest pharmacist action.")}
        rules={[
          `4 detective steps per mystery (${settings.round3Points / 4} pts each — up to ${settings.round3Points} pts per file).`,
          ui("Distinguish carefully between POTENTIAL, THEORETICAL, FORMULATION-SPECIFIC, and ADDITIVE pharmacodynamic interactions."),
          ui("Covers warfarin/antiplatelets, NSAIDs, diabetes meds, felodipine/cyclosporine, antacids/PPIs, antihistamines, TCAs, antipsychotics, and sympathomimetics."),
        ]}
        pointsLabel={`${settings.round3Points} ${ui('pts')} / mystery`}
        timerSeconds={settings.round3Duration}
        safetyNote={ui("Never claim a POTENTIAL or THEORETICAL interaction is definitively established—and never confuse oral enteric-coated capsule dissolution with aromatic inhalation!")}
        icon={FlaskConical}
        onStart={() => dismissRoundIntro('round3')}
      />
    );
  }

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#011A16]/80 px-5 py-4 backdrop-blur-md">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#D4AF37] px-3 py-0.5 font-display text-[11px] font-bold tracking-widest text-[#011A16] uppercase">
              {ui("Round 03 • Drug Interaction Detective")}
            </span>
            <div className="flex items-center gap-1">
              {r3Order.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setRoundIndex(3, idx);
                  }}
                  className={`rounded-md border px-2 py-0.5 font-display text-[10px] font-bold transition ${
                    idx === r3Index
                      ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                      : 'border-[#D4AF37]/30 bg-[#063D32]/65 text-[#F5EBD1]/75 hover:border-[#D4AF37]'
                  }`}
                  title={`File ${idx + 1} of ${r3Order.length}`}
                >
                  F{idx + 1}
                </button>
              ))}
            </div>
            <span className="text-xs font-semibold text-[#F5EBD1]/70">
              ({detCase.caseCode})
            </span>
            {isDouble && (
              <span className="inline-flex animate-pulse items-center gap-1 rounded-full border border-[#F0D472] bg-[#D4AF37]/25 px-3 py-0.5 text-[11px] font-bold text-[#F0D472] uppercase">
                <Sparkles className="h-3 w-3" />
                {ui('2× Double Points')}
              </span>
            )}
          </div>
          <h1 className="mt-1.5 font-display text-xl font-bold text-[#F5EBD1] sm:text-2xl">
            {arabicOnly ? ui(detCase.title) : detCase.title}
          </h1>
          {showAr && !arabicOnly && arabicR3 && (
            <div dir="rtl" className="font-arabic text-sm font-bold text-[#F0D472]">
              {arabicR3.titleAr}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-[#D4AF37]/30 bg-[#063D32]/65 px-3.5 py-2 text-right">
            <div className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">
              {isStealAttempt ? ui('⚡ Steal Detective') : ui('Active Detective Team')}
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
        stealBonusSeconds={25}
        alreadyStealing={isStealAttempt}
        stolenTeamIds={stolenTeamIds}
        onActivateSteal={(_, teamId) => {
          setIsStealAttempt(true);
          setStolenTeamIds((prev) => [...prev, teamId]);
        }}
        onRevealAnswer={() => {
          stopTimer();
          setSubmitted(true);
        }}
      />

      {/* Patient Case Brief & Medication Chart */}
      <div className="ivory-parchment mb-6 rounded-2xl p-5 sm:p-6">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="text-xs font-bold tracking-[0.2em] text-[#063D32] uppercase">
              {ui("Clinical Presentation")}
            </div>
            <p className="mt-2 text-base leading-relaxed font-semibold text-[#011A16]">
              {settings.language === 'ar' && !settings.bilingualMode ? (
                <span className="font-arabic" dir="rtl">
                  {arabicR3?.patientVignetteAr ?? detCase.patientVignette}
                </span>
              ) : (
                detCase.patientVignette
              )}
            </p>
            {showAr && arabicR3 && (
              <p
                dir="rtl"
                className="font-arabic mt-3 rounded-xl border border-[#063D32]/20 bg-[#063D32]/10 p-3 text-sm leading-relaxed font-semibold text-[#022B25]"
              >
                {arabicR3.patientVignetteAr}
              </p>
            )}
            {!submitted && (
              <button
                type="button"
                onClick={handleUseHint}
                disabled={hintShown}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#063D32] px-3 py-1.5 text-xs font-bold text-[#F5EBD1] hover:bg-[#022B25] disabled:opacity-50"
              >
                <HelpCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                {hintShown ? ui('Detective Clue Open') : `${ui('Request Clue')} (-${settings.hintPenalty} ${ui('pts')})`}
              </button>
            )}
            {hintShown && (
              <div className="mt-2.5 rounded-xl border border-amber-700/40 bg-amber-50 p-3 text-xs font-medium text-amber-950">
                <strong>{ui("Clue:")}</strong> {detCase.hint}
                {showAr && arabicR3?.hintAr && (
                  <span dir="rtl" className="font-arabic mt-1.5 block font-bold text-amber-950/90">
                    تلميح: {arabicR3.hintAr}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#063D32]/25 bg-[#063D32]/10 p-4 lg:col-span-5">
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#063D32] uppercase">
              <Pill className="h-3.5 w-3.5" />
              {ui("Current Medication Chart")}
            </div>
            <ul className="mt-2.5 space-y-1.5">
              {detCase.medicationList.map((med, i) => (
                <li
                  key={med}
                  className="rounded-lg border border-[#063D32]/20 bg-white/75 px-3 py-1.5 text-xs font-semibold text-[#011A16]"
                >
                  {settings.language === 'ar' && !settings.bilingualMode
                    ? <span className="font-arabic" dir="rtl">{arabicR3?.medicationListAr?.[i] ?? med}</span>
                    : <>• {med}</>}
                  {showAr && arabicR3?.medicationListAr?.[i] && (
                    <span dir="rtl" className="font-arabic mt-0.5 block text-xs font-bold text-[#063D32]/80">
                      {arabicR3.medicationListAr[i]}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 4-Step Detective Board */}
      <div className="grid gap-5 md:grid-cols-2">
        {/* STEP 1: IDENTIFY THE HERBAL PRODUCT */}
        <div className="emerald-card rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                {ui("Step 01 • Identify the Herbal Product")}
              </span>
              {showAr && (
                <div dir="rtl" className="font-arabic text-xs font-bold text-[#F0D472]">
                  الخطوة ١: حدد المنتج العشبي المشتبه به
                </div>
              )}
            </div>
            <span className="text-[11px] text-[#F5EBD1]/65">
              {settings.round3Points / 4} {ui('pts')}
            </span>
          </div>
          <div className="space-y-2.5">
            {PRODUCT_LIST.map((p) => {
              const selected = step1Product === p.id;
              const correct = detCase.correctProductId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    soundEngine.playClick();
                    setStep1Product(p.id);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition ${
                    submitted
                      ? correct
                        ? 'border-emerald-400 bg-emerald-950/70 text-emerald-100'
                        : selected
                        ? 'border-red-400 bg-red-950/60 text-red-100'
                        : 'border-[#D4AF37]/15 opacity-55'
                      : selected
                      ? 'border-[#F0D472] bg-[#063D32] text-[#F5EBD1] ring-1 ring-[#D4AF37]'
                      : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                  }`}
                >
                  <div>
                    <div className="font-bold">
                      {arabicOnly ? AR_PRODUCT_FIELDS[p.id]?.shortNameAr ?? p.shortName : p.shortName}
                    </div>
                    <div className="text-[11px] text-[#F5EBD1]/65">
                      {arabicOnly
                        ? p.botanicalSources
                            .map((s) => AR_PLANT_NAMES[s.plantId] ?? s.scientificName)
                            .join(' + ')
                        : p.botanicalSources.map((s) => s.scientificName).join(' + ')}
                    </div>
                  </div>
                  {submitted && correct && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                  {submitted && selected && !correct && <XCircle className="h-4 w-4 text-red-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* STEP 2: IDENTIFY INTERACTING MEDICATION */}
        <div className="emerald-card rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                {ui("Step 02 • Spot Interacting Medication(s)")}
              </span>
              {showAr && (
                <div dir="rtl" className="font-arabic text-xs font-bold text-[#F0D472]">
                  الخطوة ٢: اكتشف الدواء المتداخل من قائمة المريض
                </div>
              )}
            </div>
            <span className="text-[11px] text-[#F5EBD1]/65">
              {settings.round3Points / 4} {ui('pts')}
            </span>
          </div>
          <div className="space-y-2.5">
            {detCase.medicationOptions.map((med, idx) => {
              const selected = step2MedIdx === idx;
              const correct = detCase.correctMedicationIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    soundEngine.playClick();
                    setStep2MedIdx(idx);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition ${
                    submitted
                      ? correct
                        ? 'border-emerald-400 bg-emerald-950/70 text-emerald-100'
                        : selected
                        ? 'border-red-400 bg-red-950/60 text-red-100'
                        : 'border-[#D4AF37]/15 opacity-55'
                      : selected
                      ? 'border-[#F0D472] bg-[#063D32] text-[#F5EBD1] ring-1 ring-[#D4AF37]'
                      : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                  }`}
                >
                  <span>
                    {settings.language === 'ar' && !settings.bilingualMode
                      ? <span className="font-arabic" dir="rtl">{arabicR3?.medicationOptionsAr?.[idx] ?? med}</span>
                      : med}
                    {showAr && arabicR3?.medicationOptionsAr?.[idx] && (
                      <span dir="rtl" className="font-arabic mt-1 block text-xs font-bold opacity-85">
                        {arabicR3.medicationOptionsAr[idx]}
                      </span>
                    )}
                  </span>
                  {submitted && correct && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                  {submitted && selected && !correct && <XCircle className="h-4 w-4 text-red-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* STEP 3: CONSEQUENCE & EVIDENCE DISTINCTION */}
        <div className="emerald-card rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                {ui("Step 03 • Possible Consequence & Evidence Tier")}
              </span>
              {showAr && (
                <div dir="rtl" className="font-arabic text-xs font-bold text-[#F0D472]">
                  الخطوة ٣: حدد النتيجة المحتملة ومستوى الدليل العلمي
                </div>
              )}
            </div>
            <span className="text-[11px] text-[#F5EBD1]/65">
              {settings.round3Points / 4} {ui('pts')}
            </span>
          </div>
          <div className="space-y-2.5">
            {detCase.consequenceOptions.map((opt, idx) => {
              const selected = step3ConsIdx === idx;
              const correct = detCase.correctConsequenceIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    soundEngine.playClick();
                    setStep3ConsIdx(idx);
                  }}
                  className={`flex w-full items-start justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-xs transition ${
                    submitted
                      ? correct
                        ? 'border-emerald-400 bg-emerald-950/70 text-emerald-100'
                        : selected
                        ? 'border-red-400 bg-red-950/60 text-red-100'
                        : 'border-[#D4AF37]/15 opacity-55'
                      : selected
                      ? 'border-[#F0D472] bg-[#063D32] text-[#F5EBD1] ring-1 ring-[#D4AF37]'
                      : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                  }`}
                >
                  <div>
                    {settings.language === 'ar' && !settings.bilingualMode ? (
                      <div className="font-arabic font-semibold leading-relaxed" dir="rtl">
                        {arabicR3?.consequenceOptionsAr?.[idx]?.labelAr ?? opt.label}
                      </div>
                    ) : (
                      <div className="font-semibold leading-relaxed">{opt.label}</div>
                    )}
                    <span className="mt-1 inline-block rounded bg-[#D4AF37]/15 px-2 py-0.5 text-[10px] font-bold text-[#F0D472]">
                      {settings.language === 'ar' && !settings.bilingualMode
                        ? arabicR3?.consequenceOptionsAr?.[idx]?.evidenceTypeLabelAr ?? opt.evidenceTypeLabel
                        : opt.evidenceTypeLabel}
                    </span>
                    {showAr && arabicR3?.consequenceOptionsAr?.[idx] && (
                      <div dir="rtl" className="font-arabic mt-1.5 border-t border-current/20 pt-1.5">
                        <div className="text-[11px] leading-relaxed font-bold">
                          {arabicR3.consequenceOptionsAr[idx].labelAr}
                        </div>
                        <span className="mt-1 inline-block rounded bg-[#D4AF37]/15 px-2 py-0.5 text-[10px] font-bold text-[#F0D472]">
                          {arabicR3.consequenceOptionsAr[idx].evidenceTypeLabelAr}
                        </span>
                      </div>
                    )}
                  </div>
                  {submitted && correct && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  )}
                  {submitted && selected && !correct && (
                    <XCircle className="h-4 w-4 shrink-0 text-red-400" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* STEP 4: SAFEST PHARMACIST RESPONSE */}
        <div className="emerald-card rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                {ui("Step 04 • Safest Pharmacist Response")}
              </span>
              {showAr && (
                <div dir="rtl" className="font-arabic text-xs font-bold text-[#F0D472]">
                  الخطوة ٤: اختر التصرف الصيدلاني الأكثر أماناً
                </div>
              )}
            </div>
            <span className="text-[11px] text-[#F5EBD1]/65">
              {settings.round3Points / 4} {ui('pts')}
            </span>
          </div>
          <div className="space-y-2.5">
            {detCase.responseOptions.map((resp, idx) => {
              const selected = step4RespIdx === idx;
              const correct = detCase.correctResponseIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    soundEngine.playClick();
                    setStep4RespIdx(idx);
                  }}
                  className={`flex w-full items-start justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-xs leading-relaxed font-medium transition ${
                    submitted
                      ? correct
                        ? 'border-emerald-400 bg-emerald-950/70 text-emerald-100'
                        : selected
                        ? 'border-red-400 bg-red-950/60 text-red-100'
                        : 'border-[#D4AF37]/15 opacity-55'
                      : selected
                      ? 'border-[#F0D472] bg-[#063D32] text-[#F5EBD1] ring-1 ring-[#D4AF37]'
                      : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                  }`}
                >
                  <span>
                    {settings.language === 'ar' && !settings.bilingualMode
                      ? <span className="font-arabic" dir="rtl">{arabicR3?.responseOptionsAr?.[idx] ?? resp}</span>
                      : resp}
                    {showAr && arabicR3?.responseOptionsAr?.[idx] && (
                      <span dir="rtl" className="font-arabic mt-1 block text-xs font-bold opacity-85">
                        {arabicR3.responseOptionsAr[idx]}
                      </span>
                    )}
                  </span>
                  {submitted && correct && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  )}
                  {submitted && selected && !correct && (
                    <XCircle className="h-4 w-4 shrink-0 text-red-400" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Submit Detective Report */}
      {!submitted ? (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            disabled={!allSelected}
            onClick={handleSubmit}
            className={`inline-flex items-center gap-2 rounded-xl px-8 py-3.5 font-display text-sm font-bold tracking-[0.14em] uppercase transition ${
              allSelected
                ? 'gold-shimmer-btn'
                : 'cursor-not-allowed border border-[#D4AF37]/25 bg-[#011A16]/60 text-[#F5EBD1]/40'
            }`}
          >
            <FlaskConical className="h-4 w-4" />
            {ui("Submit 4-Step Detective Report")}
          </button>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="emerald-card mt-6 rounded-2xl p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-base font-bold text-[#F0D472]">
              <ShieldCheck className="h-5 w-5 text-[#D4AF37]" />
              {resultInfo
                ? `Solved ${resultInfo.stepsCorrect}/4 Detective Steps (+${resultInfo.awarded} pts${
                    resultInfo.wasDouble ? ' • 2×' : ''
                  })`
                : `${ui('Detective File Revealed')} — ${arabicOnly ? AR_PRODUCT_FIELDS[detCase.correctProductId]?.shortNameAr ?? PRODUCTS_DATA[detCase.correctProductId].shortName : PRODUCTS_DATA[detCase.correctProductId].shortName}`}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <SourceBadge type="source" label={arabicOnly ? arabicSourceNoteOr(detCase.sourceNote) : detCase.sourceNote} />
              {showAr && arabicR3?.sourceNoteAr && (
                <div dir="rtl" className="font-arabic mt-1 text-xs font-semibold text-[#D4AF37]/85">
                  {arabicR3.sourceNoteAr}
                </div>
              )}
              {detCase.educationalContextNote && <SourceBadge type="educational" />}
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#F5EBD1]/90">
            {settings.language === 'ar' && !settings.bilingualMode
                      ? arabicR3?.clinicalExplanationAr ?? detCase.clinicalExplanation
                      : detCase.clinicalExplanation}
          </p>
          {showAr && arabicR3 && (
            <p
              dir="rtl"
              className="font-arabic mt-2.5 rounded-lg border border-[#D4AF37]/25 bg-[#063D32]/50 p-2.5 text-xs leading-relaxed font-semibold text-[#FAF4E4]"
            >
              {arabicR3.clinicalExplanationAr}
            </p>
          )}

          <div className="mt-3 rounded-xl border border-[#D4AF37]/40 bg-[#011A16]/80 p-3.5 text-xs leading-relaxed text-[#F0D472]">
            <strong>{ui("Evidence Classification Distinction:")} </strong>
            {detCase.evidenceDistinctionNote}
            {showAr && arabicR3 && (
              <div dir="rtl" className="font-arabic mt-1.5 font-semibold text-[#FAF4E4]">
                {arabicR3.evidenceDistinctionNoteAr}
              </div>
            )}
          </div>

          {detCase.educationalContextNote && (
            <div className="mt-2.5 rounded-xl border border-emerald-400/30 bg-emerald-950/35 p-3 text-xs text-emerald-100">
              <strong>{ui("Additional Educational Context:")} </strong>
              {arabicOnly ? arabicContextOr(detCase.educationalContextNote) : detCase.educationalContextNote}
            </div>
          )}

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="gold-shimmer-btn inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-xs font-bold tracking-widest uppercase"
            >
              {r3Index + 1 < r3Order.length ? ui('Next Interaction Mystery') : ui('Enter Round 04 — Main Event')}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
