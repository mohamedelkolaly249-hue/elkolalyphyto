import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  Crown,
  HelpCircle,
  Pill,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { PRODUCTS_DATA } from '../data/botanicalData';
import { ARABIC_BOSS_DATA } from '../data/arabicRoundsData';
import { useGame } from '../context/GameContext';
import { soundEngine } from '../utils/sound';
import { CountdownTimer } from './CountdownTimer';
import { RoundIntroCard } from './RoundIntroCard';
import { SourceBadge } from './SourceBadge';
import { TimeUpStealBanner } from './TimeUpStealBanner';
import { useUi, useTeamName } from '../i18n/useUi';
import { arabicContextOr } from '../data/arabicContextNotes';
import { arabicSourceNoteOr } from '../data/arabicSourceNotes';
import { ARABIC_BOSS_DATA as AB } from '../data/arabicRoundsData';

export const FinalBossScreen: React.FC = () => {
  const {
    contentPack,
    setScreen,
    activeTeam,
    settings,
    timeLeft,
    timerDuration,
    isPaused,
    isTimerRunning,
    startTimer,
    stopTimer,
    awardPoints,
    deductHintPenalty,
    organizerRevealCounter,
    isRoundIntroActive,
    dismissRoundIntro } = useGame();
  const ui = useUi();
  const teamName = useTeamName();
  const arabicOnly = !settings.bilingualMode && settings.language === 'ar';
  const showAr = settings.bilingualMode;

  const introActive = isRoundIntroActive('final_boss');
  const boss = contentPack.finalBoss;

  const [hazardChoices, setHazardChoices] = useState<Record<string, number | null>>({});
  const [finalChoice, setFinalChoice] = useState<number | null>(null);
  const [selectedPillars, setSelectedPillars] = useState<string[]>([]);
  const [hintShown, setHintShown] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isStealAttempt, setIsStealAttempt] = useState(false);
  const [stolenTeamIds, setStolenTeamIds] = useState<string[]>([]);
  const [awardedTotal, setAwardedTotal] = useState<number | null>(null);

  useEffect(() => {
    setHazardChoices({});
    setFinalChoice(null);
    setSelectedPillars([]);
    setHintShown(false);
    setSubmitted(false);
    setIsStealAttempt(false);
    setStolenTeamIds([]);
    setAwardedTotal(null);
    if (introActive) {
      stopTimer();
      return;
    }
    startTimer(settings.bossDuration);
    soundEngine.playDoublePoints();
  }, [boss.id, introActive]);

  useEffect(() => {
    if (organizerRevealCounter > 0 && !submitted) {
      stopTimer();
      setSubmitted(true);
      soundEngine.playReveal();
    }
  }, [organizerRevealCounter]);

  const togglePillar = (id: string) => {
    if (submitted) return;
    soundEngine.playClick();
    setSelectedPillars((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const allReady =
    boss.productHazards.every(
      (ph) => hazardChoices[ph.productId] !== undefined && hazardChoices[ph.productId] !== null
    ) &&
    finalChoice !== null &&
    selectedPillars.length > 0;

  const handleUseHint = () => {
    if (hintShown || submitted) return;
    deductHintPenalty(activeTeam.id, 'Final Boss');
    setHintShown(true);
    soundEngine.playReveal();
  };

  const handleSubmit = () => {
    if (!allReady || submitted) return;
    stopTimer();

    const hazardHits = boss.productHazards.filter(
      (ph) => hazardChoices[ph.productId] === ph.correctHazardIndex
    ).length;
    const finalHit = finalChoice === boss.correctFinalDecisionIndex ? 1 : 0;

    const correctPillars = boss.defensePillars.filter((p) => p.isCorrect).map((p) => p.id);
    const hitPillars = selectedPillars.filter((id) => correctPillars.includes(id)).length;
    const falsePillars = selectedPillars.filter((id) => !correctPillars.includes(id)).length;
    const pillarRatio = Math.max(
      0,
      (hitPillars - falsePillars * 0.5) / Math.max(1, correctPillars.length)
    );

    const totalRatio = (hazardHits / 3) * 0.45 + finalHit * 0.35 + pillarRatio * 0.2;
    const rawPts = Math.round(totalRatio * settings.finalBossPoints);
    const pts = isStealAttempt ? Math.round(rawPts * 0.5) : rawPts;

    const res = awardPoints({
      teamId: activeTeam.id,
      basePoints: pts,
      breakdownKey: 'finalBoss',
      isCorrect: finalHit === 1 && hazardHits >= 2,
      roundLabel: 'Final Boss',
      decisionLabel: `Grand Finale: Triple-Risk Polypharmacy Synthesis${isStealAttempt ? ' (Steal)' : ''}`,
      skipStreak: isStealAttempt,
    });

    setAwardedTotal(res.awarded);
    setSubmitted(true);
    if (finalHit === 1) soundEngine.playVictory();
    else soundEngine.playIncorrect();
  };

  if (introActive) {
    return (
      <RoundIntroCard
        roundBadge={ui("Grand Finale • Boss Encounter")}
        title={ui("THE POLYPHARMACY LABYRINTH")}
        subtitle={ui("All Three Plants. Five Conditions. Five Medications.")}
        mission={ui("In this original Grand Finale synthesis case, confront a high-risk elderly traveler carrying multiple comorbidities and medications. Audit every single herbal product and defend the safest clinical decision.")}
        rules={[
          ui("Evaluate the hazards of Hyoscyamus + Ginger Tea, Ginger Capsules, and Peppermint Oil simultaneously."),
          `Worth up to ${settings.finalBossPoints} decisive finale points.`,
          ui("Defend your final recommendation using valid safety pillars."),
        ]}
        pointsLabel={`${settings.finalBossPoints} Finale pts`}
        timerSeconds={settings.bossDuration}
        safetyNote={ui("Grand Finale Principle: Sometimes the greatest clinical wisdom is knowing when NOT to recommend ANY herbal remedy!")}
        icon={Crown}
        onStart={() => dismissRoundIntro('final_boss')}
      />
    );
  }

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Boss Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-[#D4AF37]/70 bg-gradient-to-r from-[#011A16] via-[#063D32]/90 to-[#011A16] px-5 py-4 shadow-[0_0_40px_rgba(212,175,55,0.2)]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-3 py-0.5 font-display text-[11px] font-bold tracking-widest text-[#011A16] uppercase">
              <Crown className="h-3.5 w-3.5" />
              {ui("Final Boss Encounter")}
            </span>
            <SourceBadge type="educational" label={ui('Grand Finale Synthesis Case')} />
          </div>
          <h1 className="mt-1.5 font-display text-2xl font-bold text-[#F0D472] sm:text-3xl">
            {arabicOnly ? ui(boss.title) : boss.title}
          </h1>
          {showAr && (
            <div dir="rtl" className="font-arabic text-base font-bold text-[#FAF4E4]">
              {ARABIC_BOSS_DATA.titleAr}
            </div>
          )}
          <div className="text-xs text-[#F5EBD1]/80" dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}>
              {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic">{AB.subtitleAr}</span> : boss.subtitle}
            </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-[#D4AF37]/40 bg-[#011A16]/80 px-3.5 py-2 text-right">
            <div className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">
              {isStealAttempt ? ui('⚡ Steal Defense') : ui('Defending Team')}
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
        stealBonusSeconds={30}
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

      {/* Patient Profile */}
      <div className="ivory-parchment mb-6 rounded-2xl p-6">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-red-800 uppercase">
              <AlertOctagon className="h-4 w-4" />
              {ui("High-Risk Polypharmacy Profile")}
            </div>
            <p className="text-base font-bold text-[#011A16]">{settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{AB.patientSummaryAr}</span> : boss.patientSummary}</p>
            {showAr && (
              <p dir="rtl" className="font-arabic text-xs font-semibold text-[#063D32]">
                {ARABIC_BOSS_DATA.patientSummaryAr}
              </p>
            )}
            <blockquote className="rounded-xl border-l-4 border-[#D4AF37] bg-[#063D32] p-4 font-editorial text-lg italic text-[#FAF4E4]">
              {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic not-italic" dir="rtl">{AB.patientPromptAr}</span> : boss.patientPrompt}
              {showAr && (
                <div dir="rtl" className="font-arabic mt-2 border-t border-[#D4AF37]/30 pt-2 text-xs font-semibold not-italic text-[#F0D472]">
                  {ARABIC_BOSS_DATA.patientPromptAr}
                </div>
              )}
            </blockquote>

            {!submitted && (
              <button
                type="button"
                onClick={handleUseHint}
                disabled={hintShown}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#063D32] px-3.5 py-1.5 text-xs font-bold text-[#F5EBD1] hover:bg-[#022B25] disabled:opacity-50"
              >
                <HelpCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                {hintShown ? ui('Boss Clue Shown') : `${ui('Boss Hint')} (-${settings.hintPenalty} ${ui('pts')})`}
              </button>
            )}
            {hintShown && (
              <div className="rounded-xl border border-amber-700/40 bg-amber-50 p-3 text-xs font-medium text-amber-950">
                <strong>{ui("Clue:")}</strong> {settings.language === 'ar' && !settings.bilingualMode ? <span dir="rtl" className="font-arabic">{AB.hintAr}</span> : boss.hint}
              </div>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-xl border border-[#063D32]/25 bg-white/80 p-3.5">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#063D32] uppercase">
                <ShieldAlert className="h-3.5 w-3.5 text-red-700" />
                {ui("Active Conditions (5)")}
              </div>
              <ul className="space-y-1 text-xs font-semibold text-[#011A16]">
                {(settings.language === 'ar' && !settings.bilingualMode ? AB.conditionsAr : boss.conditions).map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
              {showAr && (
                <ul dir="rtl" className="font-arabic mt-2 space-y-0.5 border-t border-[#063D32]/15 pt-1.5 text-xs font-semibold text-[#063D32]">
                  {ARABIC_BOSS_DATA.conditionsAr.map((c) => (
                    <li key={c}>• {c}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-[#063D32]/25 bg-white/80 p-3.5">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#063D32] uppercase">
                <Pill className="h-3.5 w-3.5 text-[#063D32]" />
                {ui("Medication List (5)")}
              </div>
              <ul className="space-y-1 text-xs font-semibold text-[#011A16]">
                {(settings.language === 'ar' && !settings.bilingualMode ? AB.medicationsAr : boss.medications).map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
              {showAr && (
                <ul dir="rtl" className="font-arabic mt-2 space-y-0.5 border-t border-[#063D32]/15 pt-1.5 text-xs font-semibold text-[#063D32]">
                  {ARABIC_BOSS_DATA.medicationsAr.map((m) => (
                    <li key={m}>• {m}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Phase 1: Evaluate Hazards of ALL 3 Products */}
      <div className="mb-6 grid gap-5 lg:grid-cols-3">
        {boss.productHazards.map((ph) => {
          const prod = PRODUCTS_DATA[ph.productId];
          const chosen = hazardChoices[ph.productId];
          return (
            <div key={ph.productId} className="emerald-card flex flex-col rounded-2xl p-4">
              <div className="mb-3 flex items-center gap-3 border-b border-[#D4AF37]/25 pb-3">
                <img
                  src={prod.productImage}
                  alt={prod.shortName}
                  className="h-14 w-14 rounded-xl border border-[#D4AF37]/50 object-cover"
                />
                <div>
                  <div className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">
                    {ui("Hazard Assessment")}
                  </div>
                  <div className="font-display text-sm font-bold text-[#F5EBD1]">
                    {arabicOnly ? ui(ph.productName) : ph.productName}
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-2">
                {ph.hazardOptions.map((opt, idx) => {
                  const isSel = chosen === idx;
                  const isRight = idx === ph.correctHazardIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() => {
                        soundEngine.playClick();
                        setHazardChoices((prev) => ({ ...prev, [ph.productId]: idx }));
                      }}
                      className={`flex w-full items-start justify-between gap-2 rounded-xl border p-3 text-left text-xs leading-relaxed transition ${
                        submitted
                          ? isRight
                            ? 'border-emerald-400 bg-emerald-950/70 text-emerald-100'
                            : isSel
                            ? 'border-red-400 bg-red-950/60 text-red-100'
                            : 'border-[#D4AF37]/15 opacity-55'
                          : isSel
                          ? 'border-[#F0D472] bg-[#063D32] font-semibold text-white ring-1 ring-[#D4AF37]'
                          : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                      }`}
                    >
                      <span>
                        {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{AB.productHazardsAr[ph.productId]?.hazardOptionsAr?.[idx] ?? opt}</span> : opt}
                        {showAr &&
                          ARABIC_BOSS_DATA.productHazardsAr[ph.productId]?.hazardOptionsAr?.[idx] && (
                            <span dir="rtl" className="font-arabic mt-1 block text-xs font-bold opacity-85">
                              {ARABIC_BOSS_DATA.productHazardsAr[ph.productId].hazardOptionsAr[idx]}
                            </span>
                          )}
                      </span>
                      {submitted && isRight && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      )}
                      {submitted && isSel && !isRight && (
                        <XCircle className="h-4 w-4 shrink-0 text-red-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-3 rounded-xl border border-[#D4AF37]/25 bg-[#011A16]/75 p-2.5 text-[11px] leading-relaxed text-[#F5EBD1]/85">
                  {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{AB.productHazardsAr[ph.productId]?.explanationAr ?? ph.explanation}</span> : ph.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Phase 2: Master Decision & Defense */}
      <div className="emerald-card rounded-2xl p-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-6">
            <div className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
              {ui("Final Boss Decision — What Should The Pharmacist Recommend?")}
            </div>
            {showAr && (
              <div dir="rtl" className="font-arabic text-xs font-bold text-[#F0D472]">
                القرار الصيدلاني النهائي: ماذا ينبغي أن ينصح الصيدلي؟
              </div>
            )}
            {boss.finalDecisionOptions.map((opt, idx) => {
              const isSel = finalChoice === idx;
              const isRight = idx === boss.correctFinalDecisionIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    soundEngine.playClick();
                    setFinalChoice(idx);
                  }}
                  className={`flex w-full items-start justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-xs leading-relaxed transition ${
                    submitted
                      ? isRight
                        ? 'border-emerald-400 bg-emerald-950/75 font-semibold text-emerald-100'
                        : isSel
                        ? 'border-red-400 bg-red-950/60 text-red-100'
                        : 'border-[#D4AF37]/15 opacity-55'
                      : isSel
                      ? 'border-[#F0D472] bg-[#063D32] font-semibold text-white ring-1 ring-[#D4AF37]'
                      : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                  }`}
                >
                  <span>
                    {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{AB.finalDecisionOptionsAr?.[idx] ?? opt}</span> : opt}
                    {showAr && ARABIC_BOSS_DATA.finalDecisionOptionsAr?.[idx] && (
                      <span dir="rtl" className="font-arabic mt-1 block text-xs font-bold opacity-85">
                        {ARABIC_BOSS_DATA.finalDecisionOptionsAr[idx]}
                      </span>
                    )}
                  </span>
                  {submitted && isRight && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  )}
                  {submitted && isSel && !isRight && (
                    <XCircle className="h-4 w-4 shrink-0 text-red-400" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5 lg:col-span-6">
            <div className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
              {ui("Defend Your Final Recommendation (Select All Valid Pillars)")}
            </div>
            {showAr && (
              <div dir="rtl" className="font-arabic text-xs font-bold text-[#F0D472]">
                تبرير القرار: اختر كل الركائز العلمية الصحيحة للدفاع عن قرارك
              </div>
            )}
            {boss.defensePillars.map((pillar) => {
              const active = selectedPillars.includes(pillar.id);
              return (
                <button
                  key={pillar.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => togglePillar(pillar.id)}
                  className={`flex w-full items-start justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs leading-relaxed transition ${
                    submitted
                      ? pillar.isCorrect
                        ? 'border-emerald-400/60 bg-emerald-950/45 text-emerald-100'
                        : active
                        ? 'border-red-400 bg-red-950/60 text-red-100'
                        : 'border-[#D4AF37]/15 opacity-55'
                      : active
                      ? 'border-[#F0D472] bg-[#063D32] text-white'
                      : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                  }`}
                >
                  <span>
                    {settings.language === 'ar' && !settings.bilingualMode ? (
                      <span className="font-arabic" dir="rtl">
                        {AB.defensePillarsAr?.[boss.defensePillars.indexOf(pillar)] ?? pillar.text}
                      </span>
                    ) : (
                      pillar.text
                    )}
                    {showAr &&
                      ARABIC_BOSS_DATA.defensePillarsAr?.[boss.defensePillars.indexOf(pillar)] && (
                        <span dir="rtl" className="font-arabic mt-1 block text-xs font-bold opacity-85">
                          {ARABIC_BOSS_DATA.defensePillarsAr[boss.defensePillars.indexOf(pillar)]}
                        </span>
                      )}
                  </span>
                  <span className="shrink-0 font-bold text-[#F0D472]">
                    {active ? '✓' : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {!submitted ? (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              disabled={!allReady}
              onClick={handleSubmit}
              className={`rounded-xl px-8 py-3.5 font-display text-sm font-bold tracking-[0.15em] uppercase transition ${
                allReady
                  ? 'gold-shimmer-btn'
                  : 'cursor-not-allowed border border-[#D4AF37]/25 bg-[#011A16]/60 text-[#F5EBD1]/40'
              }`}
            >
              {ui('Lock In Final Boss Defense')} ({settings.finalBossPoints} {ui('pts')})
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 space-y-4 border-t border-[#D4AF37]/30 pt-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="font-display text-lg font-bold text-[#F0D472]">
                {awardedTotal !== null
                  ? `Final Boss Complete — +${awardedTotal} Points Earned`
                  : 'Final Boss Clinical Synthesis Revealed'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <SourceBadge type="source" label="Safety First Cards" />
                <SourceBadge type="educational" label="Synthesis Case" />
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#F5EBD1]/90" dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}>
              {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic">{AB.masterExplanationAr}</span> : boss.masterExplanation}
            </p>
            {showAr && (
              <p
                dir="rtl"
                className="font-arabic rounded-xl border border-[#D4AF37]/30 bg-[#063D32]/55 p-3 text-xs leading-relaxed font-semibold text-[#FAF4E4]"
              >
                {ARABIC_BOSS_DATA.masterExplanationAr}
              </p>
            )}

            <div className="grid gap-3 text-xs sm:grid-cols-2">
              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/70 p-3 text-[#F5EBD1]/85">
                <strong className="text-[#D4AF37]">{ui("Source Foundation:")} </strong>
                {arabicOnly ? arabicSourceNoteOr(boss.sourceNote) : boss.sourceNote}
                {showAr && (
                  <span dir="rtl" className="font-arabic mt-1 block text-xs font-semibold text-[#D4AF37]/85">
                    {ARABIC_BOSS_DATA.sourceNoteAr}
                  </span>
                )}
              </div>
              <div className="rounded-xl border border-emerald-400/30 bg-emerald-950/35 p-3 text-emerald-100">
                <strong>{ui("Educational Context:")} </strong>
                {arabicOnly ? arabicContextOr(boss.educationalContextNote) : boss.educationalContextNote}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playVictory();
                  setScreen('winner');
                }}
                className="gold-shimmer-btn inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-display text-sm font-bold tracking-widest uppercase"
              >
                <Crown className="h-4 w-4" />
                {ui("Reveal The Master Pharmacist")}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
