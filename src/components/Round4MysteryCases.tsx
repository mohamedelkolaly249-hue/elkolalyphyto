import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  HelpCircle,
  Languages,
  Lock,
  MessageSquareQuote,
  Pill,
  Plane,
  ShieldAlert,
  ShieldCheck,
  Ship,
  Sparkles,
  Stethoscope,
  Unlock,
} from 'lucide-react';
import { PRODUCTS_DATA } from '../data/botanicalData';
import { ARABIC_CASE_DATA, CaseTheme, SUPERVISION_INFO } from '../data/bilingualData';
import { ARABIC_ROUND4_DECISION } from '../data/arabicRound4Data';
import {
  CASE_CONSULTATION_SCRIPTS,
  ConsultationQuestionId,
  PHARMACIST_CONSULTATION_QUESTIONS,
} from '../data/consultationData';
import { useGame } from '../context/GameContext';
import { soundEngine } from '../utils/sound';
import { CountdownTimer } from './CountdownTimer';
import { PatientConsultationStation } from './PatientConsultationStation';
import { PatientVoicePlayer } from './PatientVoicePlayer';
import { RoundIntroCard } from './RoundIntroCard';
import { SourceBadge } from './SourceBadge';
import { TimeUpStealBanner } from './TimeUpStealBanner';
import { UniversityCrests } from './UniversityCrests';
import { useUi, useTeamName } from '../i18n/useUi';

const CASE_THEME_ICONS: Record<CaseTheme, React.ComponentType<{ className?: string }>> = {
  cruise: Ship,
  flight: Plane,
  reflux: Pill,
  breastfeeding: ShieldAlert,
};

export const Round4MysteryCases: React.FC = () => {
  const {
    contentPack,
    r4Order,
    r4Index,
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
    awardPoints,
    deductHintPenalty,
    organizerRevealCounter,
    updateSettings,
    isRoundIntroActive,
    dismissRoundIntro } = useGame();
  const ui = useUi();
  const teamName = useTeamName();
  const arabicOnly = !settings.bilingualMode && settings.language === 'ar';
  const showAr = settings.bilingualMode;

  const introActive = isRoundIntroActive('round4');
  const caseIdx = r4Order[r4Index] ?? 0;
  const clinicalCase = contentPack.round4[caseIdx] ?? contentPack.round4[0];
  const arabicCase = ARABIC_CASE_DATA[clinicalCase.id];
  const arabicWizard = ARABIC_ROUND4_DECISION[clinicalCase.id];
  const consultationScript = CASE_CONSULTATION_SCRIPTS[clinicalCase.id];
  const relatedProduct = PRODUCTS_DATA[clinicalCase.patientRequest.relatedProductId];

  // Unsealed dossier steps: 0 = Sealed Mystery Cover, 1..4 = Consultation Room, 5 = Decision Wizard, 6 = Clinical Reveal
  const [revealedStep, setRevealedStep] = useState<number>(0);
  const [decisionSubStep, setDecisionSubStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [askedQuestions, setAskedQuestions] = useState<ConsultationQuestionId[]>([]);
  const [usedFastTrack, setUsedFastTrack] = useState<boolean>(false);
  const [hintShown, setHintShown] = useState(false);
  const [isStealAttempt, setIsStealAttempt] = useState(false);
  const [stolenTeamIds, setStolenTeamIds] = useState<string[]>([]);

  // Step 5 selections
  const [appropIdx, setAppropIdx] = useState<number | null>(null);
  const [selectedContraTags, setSelectedContraTags] = useState<string[]>([]);
  const [precIdx, setPrecIdx] = useState<number | null>(null);
  const [interIdx, setInterIdx] = useState<number | null>(null);
  const [recIdx, setRecIdx] = useState<number | null>(null);
  const [selectedReasoningIds, setSelectedReasoningIds] = useState<string[]>([]);
  const [teamDefenseNote, setTeamDefenseNote] = useState<string>('');

  const [submitted, setSubmitted] = useState(false);
  const [scoreBreakdown, setScoreBreakdown] = useState<{
    decisionPts: number;
    reasoningPts: number;
    interviewBonusPts: number;
    correctParts: number;
    missedCriticalLabels: string[];
  } | null>(null);

  useEffect(() => {
    setRevealedStep(0);
    setDecisionSubStep(1);
    setAskedQuestions([]);
    setUsedFastTrack(false);
    setHintShown(false);
    setIsStealAttempt(false);
    setStolenTeamIds([]);
    setAppropIdx(null);
    setSelectedContraTags([]);
    setPrecIdx(null);
    setInterIdx(null);
    setRecIdx(null);
    setSelectedReasoningIds([]);
    setTeamDefenseNote('');
    setSubmitted(false);
    setScoreBreakdown(null);
    if (introActive) {
      stopTimer();
      return;
    }
    startTimer(settings.round4Duration);
  }, [clinicalCase.id, r4Index, introActive]);

  useEffect(() => {
    if (organizerRevealCounter > 0 && !submitted) {
      stopTimer();
      setAskedQuestions(PHARMACIST_CONSULTATION_QUESTIONS.map((q) => q.id));
      setRevealedStep(6);
      setSubmitted(true);
      soundEngine.playReveal();
    }
  }, [organizerRevealCounter]);

  const handleEnterConsultation = () => {
    soundEngine.playReveal();
    setRevealedStep(1);
  };

  const handleAskQuestion = (qId: ConsultationQuestionId) => {
    if (askedQuestions.includes(qId)) return;
    const reply = consultationScript?.replies[qId];
    if (reply?.isRedFlag) {
      soundEngine.playReveal();
    } else {
      soundEngine.playClick();
    }
    setAskedQuestions((prev) => [...prev, qId]);
  };

  const handleFastTrackReveal = () => {
    soundEngine.playReveal();
    setUsedFastTrack(true);
    setAskedQuestions(PHARMACIST_CONSULTATION_QUESTIONS.map((q) => q.id));
  };

  const toggleContraTag = (tag: string) => {
    if (submitted) return;
    soundEngine.playClick();
    setSelectedContraTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const toggleReasoningId = (id: string) => {
    if (submitted) return;
    soundEngine.playClick();
    setSelectedReasoningIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleUseHint = () => {
    if (hintShown || submitted) return;
    deductHintPenalty(activeTeam.id, `Round 04 (${clinicalCase.caseNumber})`);
    setHintShown(true);
    soundEngine.playReveal();
  };

  const isDecisionReady =
    appropIdx !== null &&
    selectedContraTags.length > 0 &&
    precIdx !== null &&
    interIdx !== null &&
    recIdx !== null &&
    selectedReasoningIds.length > 0;

  const handleSubmitDecision = () => {
    if (!isDecisionReady || submitted) return;
    stopTimer();
    const dc = clinicalCase.decisionChallenge;

    // Evaluate 5 clinical decision sub-parts -> up to settings.round4DecisionPoints (30)
    const p1 = appropIdx === dc.correctAppropriatenessIndex ? 1 : 0;
    const p3 = precIdx === dc.correctPrecautionIndex ? 1 : 0;
    const p4 = interIdx === dc.correctInteractionIndex ? 1 : 0;
    const p5 = recIdx === dc.correctRecommendationIndex ? 1 : 0;

    // Tag accuracy for contraindications
    const targetTags = dc.correctContraindicationTags;
    const matchedTags = selectedContraTags.filter((t) => targetTags.includes(t)).length;
    const wrongTags = selectedContraTags.filter((t) => !targetTags.includes(t)).length;
    const tagScoreRatio = Math.max(0, (matchedTags - wrongTags * 0.5) / Math.max(1, targetTags.length));

    const decisionRatio = (p1 + p3 + p4 + p5 + tagScoreRatio) / 5;
    const stealFactor = isStealAttempt ? 0.5 : 1;
    const decisionPts = Math.round(decisionRatio * settings.round4DecisionPoints * stealFactor);

    // Evaluate reasoning pillars -> up to settings.round4ReasoningPoints (20)
    const correctPillars = dc.reasoningPillars.filter((p) => p.isCorrect).map((p) => p.id);
    const hitPillars = selectedReasoningIds.filter((id) => correctPillars.includes(id)).length;
    const falsePillars = selectedReasoningIds.filter((id) => !correctPillars.includes(id)).length;
    const reasoningRatio = Math.max(
      0,
      (hitPillars - falsePillars * 0.5) / Math.max(1, correctPillars.length)
    );
    const reasoningPts = Math.round(reasoningRatio * settings.round4ReasoningPoints * stealFactor);

    const isSuccess = decisionPts >= Math.round(settings.round4DecisionPoints * 0.6 * stealFactor);

    const dRes = awardPoints({
      teamId: activeTeam.id,
      basePoints: decisionPts,
      breakdownKey: 'round4Decision',
      isCorrect: isSuccess,
      roundLabel: `Round 04 • ${clinicalCase.caseNumber}`,
      decisionLabel: `${clinicalCase.title} Clinical Decision${isStealAttempt ? ' (Steal)' : ''}`,
    });

    const rRes = awardPoints({
      teamId: activeTeam.id,
      basePoints: reasoningPts,
      breakdownKey: 'round4Reasoning',
      isCorrect: reasoningPts > 0,
      roundLabel: `Round 04 • ${clinicalCase.caseNumber}`,
      decisionLabel: `${clinicalCase.title} Clinical Reasoning`,
      skipStreak: true,
    });

    // Consultation interview evaluation (+5 bonus if all critical screening questions were asked manually)
    const criticalIds = consultationScript?.criticalQuestions ?? [];
    const missedIds = criticalIds.filter((id) => !askedQuestions.includes(id));
    const missedCriticalLabels = missedIds.map((id) => {
      const q = PHARMACIST_CONSULTATION_QUESTIONS.find((item) => item.id === id);
      return q ? `${q.shortLabelEn} (${q.shortLabelAr})` : id;
    });

    let interviewBonusPts = 0;
    if (!usedFastTrack && criticalIds.length > 0 && missedIds.length === 0) {
      const bonusRes = awardPoints({
        teamId: activeTeam.id,
        basePoints: 5,
        breakdownKey: 'round4Reasoning',
        isCorrect: true,
        roundLabel: `Round 04 • ${clinicalCase.caseNumber}`,
        decisionLabel: `Consultation Mastery Bonus: Thorough History Taking`,
        skipStreak: true,
      });
      interviewBonusPts = bonusRes.awarded;
    }

    // Ensure full dossier is visible on Reveal step for audience learning
    setAskedQuestions(PHARMACIST_CONSULTATION_QUESTIONS.map((q) => q.id));

    setScoreBreakdown({
      decisionPts: dRes.awarded,
      reasoningPts: rRes.awarded,
      interviewBonusPts,
      correctParts: p1 + p3 + p4 + p5 + (tagScoreRatio >= 0.7 ? 1 : 0),
      missedCriticalLabels,
    });
    setSubmitted(true);
    setRevealedStep(6);

    if (isSuccess) soundEngine.playCorrect();
    else soundEngine.playIncorrect();
  };

  const handleNext = () => {
    soundEngine.playClick();
    advanceTurn();
    if (r4Index + 1 < r4Order.length) {
      setRoundIndex(4, r4Index + 1);
    } else {
      setScreen('final_boss');
    }
  };

  const hasComplaint = askedQuestions.includes('q-complaint');
  const hasConditions = askedQuestions.includes('q-conditions');
  const hasAllergies = askedQuestions.includes('q-allergies');
  const hasMeds = askedQuestions.includes('q-meds');
  const hasSpecial = askedQuestions.includes('q-special');
  const hasRequest = askedQuestions.includes('q-request');
  const hideCase4Spoilers = clinicalCase.id === 'case-04-breastfeeding' && !hasSpecial && !submitted;

  const stepStates = [
    { title: ui('01 Symptoms'), unlocked: revealedStep >= 1 && hasComplaint, current: revealedStep >= 1 && revealedStep < 5 && !hasComplaint },
    { title: ui('02 History'), unlocked: revealedStep >= 1 && (hasConditions || hasAllergies || hasSpecial), current: revealedStep >= 1 && revealedStep < 5 && hasComplaint && !(hasConditions && hasAllergies) },
    { title: ui('03 Medications'), unlocked: revealedStep >= 1 && hasMeds, current: revealedStep >= 1 && revealedStep < 5 && !hasMeds && hasConditions },
    { title: ui('04 Request'), unlocked: revealedStep >= 1 && hasRequest, current: revealedStep >= 1 && revealedStep < 5 && !hasRequest && hasMeds },
    { title: ui('05 Decision'), unlocked: revealedStep >= 5, current: revealedStep === 5 },
    { title: ui('06 Reveal'), unlocked: revealedStep === 6, current: revealedStep === 6 },
  ];

  if (introActive) {
    return (
      <RoundIntroCard
        roundBadge={ui("Round 04 • The Main Event")}
        title={ui("THE MYSTERY CLINICAL CASES")}
        subtitle={ui("Pharmacist–Patient Consultation & Escape-Room Investigation")}
        mission="Welcome each patient into the pharmacy consultation room, ask focused history-taking questions, listen to their live voice argument, and defend your clinical safety verdict."
        rules={[
          `4 official cases (${settings.round4DecisionPoints} pts Clinical Decision + ${settings.round4ReasoningPoints} pts Reasoning + 5 pts Consultation Mastery Bonus).`,
          ui("Ask critical screening questions yourself before deciding—missing pregnancy, breastfeeding, allergy, or PPI/GERD questions leaves hazards hidden!"),
          ui("Listen to real Patient Audio (EN & عربي) once the patient shares their request, and judges can score oral defense in Organizer Panel."),
        ]}
        pointsLabel={`${settings.round4DecisionPoints + settings.round4ReasoningPoints} + 5 pts / case`}
        timerSeconds={settings.round4Duration}
        safetyNote={ui("Never assume safety before taking a complete history. Always separate source-derived facts from additional educational pharmacology context.")}
        icon={FileSearch}
        onStart={() => dismissRoundIntro('round4')}
      />
    );
  }

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/35 bg-[#011A16]/85 px-5 py-4 backdrop-blur-md">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#D4AF37] px-3 py-0.5 font-display text-[11px] font-bold tracking-widest text-[#011A16] uppercase">
              {ui("Round 04 • Main Event — Mystery Clinical Cases")}
            </span>
            <div className="flex items-center gap-1">
              {r4Order.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setRoundIndex(4, idx);
                  }}
                  className={`rounded-md border px-2 py-0.5 font-display text-[10px] font-bold transition ${
                    idx === r4Index
                      ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                      : 'border-[#D4AF37]/30 bg-[#063D32]/65 text-[#F5EBD1]/75 hover:border-[#D4AF37]'
                  }`}
                  title={`Jump to Case 0${idx + 1}`}
                >
                  C0{idx + 1}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                updateSettings({ bilingualMode: !settings.bilingualMode });
              }}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold transition ${
                settings.bilingualMode
                  ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                  : 'border-[#D4AF37]/40 bg-[#063D32] text-[#F0D472]'
              }`}
            >
              <Languages className="h-3 w-3" />
              <span className="font-arabic">
                {settings.bilingualMode ? 'AR + EN Active' : 'تفعيل العربية للمريض'}
              </span>
            </button>
          </div>
          <h1 className="mt-1.5 font-display text-xl font-bold text-[#F5EBD1] sm:text-2xl">
            {arabicOnly ? ui(clinicalCase.caseNumber) : clinicalCase.caseNumber} —{' '}
            {arabicOnly
              ? hideCase4Spoilers
                ? ui('THE CONFIDENTIAL TRAVEL MYSTERY')
                : arabicCase?.titleAr ?? ui(clinicalCase.title)
              : hideCase4Spoilers
              ? 'THE CONFIDENTIAL TRAVEL MYSTERY'
              : clinicalCase.title}
          </h1>
          {showAr && !arabicOnly && arabicCase && (
            <div dir="rtl" className="font-arabic text-sm font-bold text-[#F0D472]">
              {hideCase4Spoilers
                ? 'الحالة ٠٤ — لغز المسافرة السري (اسأل الفحص الخاص لاكتشاف الخطر)'
                : arabicCase.titleAr}
            </div>
          )}
          <div className="text-xs text-[#D4AF37]">
            {hideCase4Spoilers
              ? ui('Complete Patient Consultation History to Uncover Hidden Safety Boundaries')
              : arabicOnly
              ? <span className="font-arabic" dir="rtl">{arabicCase?.complaintAr ?? ui(clinicalCase.subtitle)}</span>
              : clinicalCase.subtitle}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-[#D4AF37]/30 bg-[#063D32]/65 px-3.5 py-2 text-right">
            <div className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">
              {ui("Investigating Team")}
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

      {/* 6-Step Progress Bar */}
      <div className="mb-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {stepStates.map((st, idx) => {
          const stepNum = idx + 1;
          return (
            <button
              key={st.title}
              type="button"
              disabled={stepNum === 6 && !submitted}
              onClick={() => {
                if (stepNum <= 4 && revealedStep === 5 && !submitted) {
                  soundEngine.playClick();
                  setRevealedStep(1);
                } else if (stepNum === 5 && revealedStep >= 1 && askedQuestions.length > 0 && !submitted) {
                  soundEngine.playClick();
                  setRevealedStep(5);
                }
              }}
              className={`flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-bold uppercase transition ${
                st.current
                  ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16] shadow-[0_0_16px_rgba(212,175,55,0.35)]'
                  : st.unlocked
                  ? 'border-[#D4AF37]/50 bg-[#063D32]/85 text-[#F0D472]'
                  : 'border-[#D4AF37]/20 bg-[#011A16]/60 text-[#F5EBD1]/40'
              }`}
            >
              {st.unlocked ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
              <span>{arabicOnly ? ui(st.title) : st.title}</span>
            </button>
          );
        })}
      </div>

      {/* Time Up / Steal Banner */}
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
          setAskedQuestions(PHARMACIST_CONSULTATION_QUESTIONS.map((q) => q.id));
          setRevealedStep(6);
          setSubmitted(true);
        }}
      />

      {/* STEP 0: SEALED MYSTERY CARD FRONT (Exact Aesthetic of Clinical_Cases_Cards_Hidden.pdf!) */}
      {revealedStep === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="emerald-card mx-auto max-w-4xl overflow-hidden rounded-3xl border-2 border-[#D4AF37]/70 p-6 sm:p-10"
        >
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="flex justify-center md:col-span-5">
              <div className="botanical-arch flex aspect-[3/4] w-56 items-center justify-center border-2 border-[#D4AF37] bg-[#FAF4E4] shadow-inner sm:w-64">
                <span className="font-display text-9xl font-bold text-[#063D32]">?</span>
              </div>
            </div>
            <div className="space-y-4 text-center md:col-span-7 md:text-left">
              <div className="text-xs font-bold tracking-[0.26em] text-[#D4AF37] uppercase">
                ✦ {ui('Phytotherapy Activity • Patient Case File')} ✦
              </div>
              <div className="flex flex-wrap items-baseline justify-center gap-4 md:justify-start">
                <div>
                  <div className="text-[11px] font-bold tracking-widest text-[#F5EBD1]/60 uppercase">
                    {ui("CASE No.")}
                  </div>
                  <div className="font-display text-5xl font-bold text-[#F0D472]">
                    0{caseIdx + 1}
                  </div>
                </div>
                <div className="border-l border-[#D4AF37]/30 pl-4">
                  <div className="font-display text-2xl font-bold text-[#F5EBD1]">
                    {ui("MYSTERY REMEDY")}
                  </div>
                  <div className="font-editorial text-lg italic text-[#F0D472]">{ui("Which plant?")}</div>
                </div>
              </div>

              <div className="inline-block rounded-full bg-[#D4AF37] px-4 py-1 text-xs font-bold tracking-widest text-[#011A16] uppercase">
                {settings.language === 'ar' && !settings.bilingualMode ? (hideCase4Spoilers ? 'سفر • فحص سري' : arabicCase?.titleAr ?? clinicalCase.scenarioTag) : (hideCase4Spoilers ? 'TRAVEL • CONFIDENTIAL SCREENING' : clinicalCase.scenarioTag)}
              </div>

              <p className="text-sm text-[#F5EBD1]/80">
                {ui(
                  'The patient is waiting at the pharmacy counter. Enter the Consultation Room, ask focused history-taking questions, and build the patient’s chart before rendering your verdict.',
                )}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <UniversityCrests size="sm" />
                <button
                  type="button"
                  onClick={handleEnterConsultation}
                  className="gold-shimmer-btn inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-display text-xs font-bold tracking-widest uppercase"
                >
                  <Stethoscope className="h-4 w-4" />
                  {ui("Enter Consultation Room • Start Interview")}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* STEPS 1 TO 6: ACTIVE CASE FILE WORKSPACE (3D Unseal Flip Transition) */}
      {revealedStep >= 1 && (
        <motion.div
          key={`unsealed-${clinicalCase.id}`}
          initial={{ opacity: 0, rotateY: -22, scale: 0.96 }}
          animate={{ opacity: 1, rotateY: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          style={{ transformPerspective: 1400 }}
          className="grid gap-6 lg:grid-cols-12"
        >
          {/* LEFT COLUMN: PROGRESSIVE PATIENT DOSSIER (Fills Dynamically as Pharmacist Asks Questions!) */}
          <div className="space-y-4 lg:col-span-5">
            <div className="ivory-parchment rounded-2xl p-5">
              <div className="mb-4 flex flex-col gap-2.5 border-b border-[#022B25]/15 pb-3">
                <div className="flex items-center gap-3">
                  {(() => {
                    const CaseIcon = arabicCase?.caseTheme ? CASE_THEME_ICONS[arabicCase.caseTheme] : Stethoscope;
                    return (
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 shadow ${
                          hideCase4Spoilers
                            ? 'border-amber-700/60 bg-amber-100 text-amber-900'
                            : 'border-[#D4AF37] bg-[#063D32] text-[#F0D472]'
                        }`}
                        title={
                          hideCase4Spoilers
                            ? ui('Ask about Pregnancy / Breastfeeding / Child to reveal full patient safety alert')
                            : arabicOnly
                            ? arabicCase?.ageSexAr ?? consultationScript?.patientBadgeEn
                            : consultationScript?.patientBadgeEn
                        }
                      >
                        {hideCase4Spoilers ? <Lock className="h-5 w-5" /> : <CaseIcon className="h-5 w-5" />}
                      </div>
                    );
                  })()}
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-bold tracking-[0.2em] text-[#063D32] uppercase">
                      {ui("Live Clinical Chart")}
                    </div>
                    <div className="font-display text-xl font-bold text-[#011A16]">
                      {arabicOnly ? ui(clinicalCase.caseNumber) : clinicalCase.caseNumber}
                    </div>
                    {consultationScript && (
                      <div className="text-[11px] font-semibold text-[#063D32]">
                        {hideCase4Spoilers
                          ? ui('Confidential Maternal/Pediatric Screen')
                          : arabicOnly
                          ? arabicCase?.ageSexAr ?? consultationScript.patientBadgeEn
                          : consultationScript.patientBadgeEn}
                        {showAr && !arabicOnly && (
                          <span dir="rtl" className="font-arabic ml-2 text-[#8A6914]">
                            •{' '}
                            {hideCase4Spoilers
                              ? 'فحص خاص مقفول'
                              : consultationScript.patientBadgeAr}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <span className="self-start rounded-full bg-[#063D32] px-3 py-1 text-[10px] font-bold tracking-wider text-[#F0D472] uppercase">
                  {arabicOnly
                    ? hideCase4Spoilers
                      ? ui('TRAVEL • CONFIDENTIAL SCREENING')
                      : arabicCase?.titleAr ?? ui(clinicalCase.scenarioTag)
                    : hideCase4Spoilers
                    ? 'TRAVEL • CONFIDENTIAL SCREENING'
                    : clinicalCase.scenarioTag}
                </span>
              </div>

              {/* STEP 1: SYMPTOMS & PROFILE */}
              <div className="rounded-xl border border-[#063D32]/25 bg-white/75 p-3.5">
                <div className="mb-2 flex items-center justify-between text-xs font-bold tracking-wider text-[#063D32] uppercase">
                  <span className="flex items-center gap-1.5">
                    {hasComplaint ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                    ) : (
                      <Lock className="h-3.5 w-3.5 text-amber-700" />
                    )}
                    {ui("Step 01 \u2014 Symptoms & Profile")}
                  </span>
                </div>
                {hasComplaint ? (
                  <dl className="space-y-1.5 text-xs text-[#011A16]">
                    <div>
                      <dt className="font-bold text-[#063D32] uppercase text-[10px]">{ui("Patient")}</dt>
                      <dd className="font-medium" dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}>{settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic">{arabicCase?.ageSexAr ?? clinicalCase.patientProfile.ageSex}</span> : clinicalCase.patientProfile.ageSex}</dd>
                      {showAr && arabicCase && (
                        <dd dir="rtl" className="font-arabic text-xs font-semibold text-[#063D32]">
                          المريض: {arabicCase.ageSexAr}
                        </dd>
                      )}
                    </div>
                    <div>
                      <dt className="font-bold text-[#063D32] uppercase text-[10px]">{ui("Complaint")}</dt>
                      <dd className="font-medium" dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}>{settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic">{arabicCase?.complaintAr ?? clinicalCase.patientProfile.complaint}</span> : clinicalCase.patientProfile.complaint}</dd>
                      {showAr && arabicCase && (
                        <dd dir="rtl" className="font-arabic text-xs font-semibold text-[#063D32]">
                          الشكوى: {arabicCase.complaintAr}
                        </dd>
                      )}
                    </div>
                    <div>
                      <dt className="font-bold text-[#063D32] uppercase text-[10px]">{ui("Trigger")}</dt>
                      <dd className="font-medium" dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}>{settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic">{arabicCase?.triggerAr ?? clinicalCase.patientProfile.trigger}</span> : clinicalCase.patientProfile.trigger}</dd>
                      {showAr && arabicCase && (
                        <dd dir="rtl" className="font-arabic text-xs font-semibold text-[#063D32]">
                          المحفز: {arabicCase.triggerAr}
                        </dd>
                      )}
                    </div>
                    <div>
                      <dt className="font-bold text-[#063D32] uppercase text-[10px]">{ui("Duration")}</dt>
                      <dd className="font-medium" dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}>{settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic">{arabicCase?.durationAr ?? clinicalCase.patientProfile.duration}</span> : clinicalCase.patientProfile.duration}</dd>
                      {showAr && arabicCase && (
                        <dd dir="rtl" className="font-arabic text-xs font-semibold text-[#063D32]">
                          المدة: {arabicCase.durationAr}
                        </dd>
                      )}
                    </div>
                  </dl>
                ) : (
                  <div className="rounded-lg border border-dashed border-[#063D32]/30 bg-[#063D32]/5 p-2.5 text-[11px] text-[#063D32]/80">
                    🔒 {ui('Ask')} <strong>&ldquo;{ui('Symptoms & Trigger')}&rdquo;</strong> {ui('in the Consultation Station to uncover complaint & duration.')}
                  </div>
                )}
              </div>

              {/* STEP 2: MEDICAL HISTORY, ALLERGIES & SPECIAL SCREENING */}
              <div className="mt-3 rounded-xl border border-[#063D32]/25 bg-white/75 p-3.5">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#063D32] uppercase">
                  {hasConditions && hasAllergies && hasSpecial ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-amber-700" />
                  )}
                  {ui("Step 02 \u2014 Medical History & Screening")}
                </div>
                <dl className="space-y-1.5 text-xs text-[#011A16]">
                  <div>
                    <dt className="font-bold text-[#063D32] uppercase text-[10px]">{ui("Conditions")}</dt>
                    {hasConditions ? (
                      <>
                        <dd className="font-medium" dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}>{settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic">{arabicCase?.conditionsAr ?? clinicalCase.medicalHistory.conditions}</span> : clinicalCase.medicalHistory.conditions}</dd>
                        {showAr && arabicCase && (
                          <dd dir="rtl" className="font-arabic text-xs font-semibold text-[#063D32]">
                            التاريخ المرضي: {arabicCase.conditionsAr}
                          </dd>
                        )}
                      </>
                    ) : (
                      <dd className="text-[11px] italic text-[#063D32]/65">
                        🔒 {ui('Not asked yet — ask about chronic conditions')}
                      </dd>
                    )}
                  </div>
                  <div>
                    <dt className="font-bold text-[#063D32] uppercase text-[10px]">{ui("Allergies")}</dt>
                    {hasAllergies ? (
                      <>
                        <dd className="font-medium" dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}>{settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic">{arabicCase?.allergiesAr ?? clinicalCase.medicalHistory.allergies}</span> : clinicalCase.medicalHistory.allergies}</dd>
                        {showAr && arabicCase && (
                          <dd dir="rtl" className="font-arabic text-xs font-semibold text-[#063D32]">
                            الحساسية: {arabicCase.allergiesAr}
                          </dd>
                        )}
                      </>
                    ) : (
                      <dd className="text-[11px] italic text-[#063D32]/65">
                        🔒 {ui('Not asked yet — ask about allergies')}
                      </dd>
                    )}
                  </div>
                  <div>
                    <dt className="font-bold text-[#063D32] uppercase text-[10px]">
                      {ui("Pregnancy / Breastfeeding / Pediatric Screen")}
                    </dt>
                    {hasSpecial && consultationScript ? (
                      <>
                        <dd
                          className={`font-medium ${
                            consultationScript.replies['q-special'].isRedFlag ? 'font-bold text-red-800' : ''
                          }`}
                        >
                          {arabicOnly
                            ? consultationScript.replies['q-special'].answerAr
                            : consultationScript.replies['q-special'].answerEn}
                        </dd>
                        {showAr && !arabicOnly && (
                          <dd dir="rtl" className="font-arabic text-xs font-semibold text-[#063D32]">
                            {consultationScript.replies['q-special'].answerAr}
                          </dd>
                        )}
                      </>
                    ) : (
                      <dd className="text-[11px] italic text-[#063D32]/65">
                        🔒 {ui('Not asked yet — ask about pregnancy, breastfeeding, or child use')}
                      </dd>
                    )}
                  </div>
                  {clinicalCase.medicalHistory.preference && hasRequest && (
                    <div>
                      <dt className="font-bold text-[#063D32] uppercase text-[10px]">{ui("Preference")}</dt>
                      <dd className="font-medium" dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}>{settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic">{arabicCase?.preferenceAr ?? clinicalCase.medicalHistory.preference}</span> : clinicalCase.medicalHistory.preference}</dd>
                      {showAr && arabicCase?.preferenceAr && (
                        <dd dir="rtl" className="font-arabic text-xs font-semibold text-[#063D32]">
                          التفضيل: {arabicCase.preferenceAr}
                        </dd>
                      )}
                    </div>
                  )}
                </dl>
              </div>

              {/* STEP 3: MEDICATION HISTORY */}
              <div className="mt-3 rounded-xl border border-[#063D32]/25 bg-white/75 p-3.5">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#063D32] uppercase">
                  {hasMeds ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-amber-700" />
                  )}
                  {ui("Step 03 \u2014 Medication History")}
                </div>
                {hasMeds ? (
                  <>
                    <ul className="space-y-1 text-xs font-medium text-[#011A16]">
                      {clinicalCase.medicationHistory.medications.map((m, mIdx) => (
                        <li key={m}>• {m}</li>
                      ))}
                    </ul>
                    {showAr && arabicCase && (
                      <ul dir="rtl" className="font-arabic mt-1.5 space-y-0.5 text-xs font-semibold text-[#063D32]">
                        {arabicCase.medicationsAr.map((m) => (
                          <li key={m}>• {m}</li>
                        ))}
                      </ul>
                    )}
                    {clinicalCase.medicationHistory.additionalPlan && hasSpecial && (
                      <div className="mt-2 rounded-lg border border-red-700/30 bg-red-50 p-2 text-xs font-semibold text-red-900">
                        <div>
                          <strong>{ui("Also Plans:")} </strong>
                          {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{arabicCase?.additionalPlanAr ?? clinicalCase.medicationHistory.additionalPlan}</span> : clinicalCase.medicationHistory.additionalPlan}
                        </div>
                        {showAr && arabicCase?.additionalPlanAr && (
                          <div dir="rtl" className="font-arabic mt-1 text-xs text-red-800">
                            خطة إضافية: {arabicCase.additionalPlanAr}
                          </div>
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="rounded-lg border border-dashed border-[#063D32]/30 bg-[#063D32]/5 p-2.5 text-[11px] text-[#063D32]/80">
                    🔒 {ui('Ask')} <strong>&ldquo;{ui('Current Medications')}&rdquo;</strong> {ui('to review active drugs.')}
                  </div>
                )}
              </div>

              {/* STEP 4: PATIENT REQUEST & QUOTE + INTERACTIVE VOICE */}
              {hasRequest ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 rounded-xl border-2 border-[#D4AF37] bg-[#063D32] p-4 text-[#F5EBD1]"
                >
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#F0D472] uppercase">
                    <MessageSquareQuote className="h-3.5 w-3.5" />
                    {ui("Step 04 — Patient Request")}
                  </div>
                  <div className="text-xs font-bold text-[#F5EBD1]">
                    {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{arabicCase?.proposedProductAr ?? clinicalCase.patientRequest.proposedProduct}</span> : clinicalCase.patientRequest.proposedProduct}
                  </div>
                  {showAr && arabicCase && (
                    <div dir="rtl" className="font-arabic mt-1 text-xs font-semibold text-[#F0D472]">
                      {arabicCase.proposedProductAr}
                    </div>
                  )}
                  <div className="mt-2 text-[11px] text-[#F0D472]/90">
                    {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{arabicCase?.quoteLabelAr ?? clinicalCase.patientRequest.quoteLabel}</span> : clinicalCase.patientRequest.quoteLabel}
                  </div>
                  <blockquote className="mt-1 font-editorial text-base italic leading-snug text-white">
                    {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{arabicCase?.patientQuoteAr ?? clinicalCase.patientRequest.patientQuote}</span> : clinicalCase.patientRequest.patientQuote}
                  </blockquote>

                  {showAr && arabicCase && (
                    <blockquote
                      dir="rtl"
                      className="font-arabic mt-2 rounded-lg border border-[#D4AF37]/30 bg-[#011A16]/55 p-2.5 text-xs leading-relaxed font-semibold text-[#FAF4E4]"
                    >
                      <span className="block text-[10px] text-[#F0D472]">
                        {arabicCase.quoteLabelAr}
                      </span>
                      {arabicCase.patientQuoteAr}
                    </blockquote>
                  )}

                  {arabicCase && (
                    <PatientVoicePlayer
                      audioEn={arabicCase.audioEn}
                      audioAr={arabicCase.audioAr}
                      defaultLang={settings.bilingualMode ? 'ar' : 'en'}
                    />
                  )}
                </motion.div>
              ) : (
                <div className="mt-3 rounded-xl border border-dashed border-[#063D32]/35 bg-white/60 p-3.5 text-[11px] text-[#063D32]/85">
                  <div className="mb-1 flex items-center gap-1.5 font-bold uppercase">
                    <Lock className="h-3.5 w-3.5 text-amber-700" />
                    {ui('Step 04 — Patient Request & Voice')}
                  </div>
                  {ui('Ask')}{' '}
                  <strong>&ldquo;{ui('Product, Preference & Question')}&rdquo;</strong>{' '}
                  {ui("in the Consultation Station to hear the patient's request & audio recording.")}
                </div>
              )}

              {/* Hint Button once investigation starts */}
              {!submitted && (
                <div className="mt-3 border-t border-[#022B25]/15 pt-3">
                  <button
                    type="button"
                    onClick={handleUseHint}
                    disabled={hintShown}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#063D32] px-3 py-1.5 text-xs font-bold text-[#F5EBD1] hover:bg-[#022B25] disabled:opacity-50"
                  >
                    <HelpCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                    {hintShown ? ui('Case Clue Active') : `${ui('Case Hint')} (-${settings.hintPenalty} ${ui('pts')})`}
                  </button>
                  {hintShown && (
                    <div className="mt-2 rounded-lg border border-amber-700/35 bg-amber-50 p-2.5 text-xs text-amber-950">
                      <strong>{ui("Clue:")}</strong> {clinicalCase.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: CONSULTATION STATION, STEP 5 DECISION, OR STEP 6 CLINICAL REVEAL */}
          <div className="lg:col-span-7">
            {revealedStep < 5 && consultationScript && (
              <PatientConsultationStation
                caseId={clinicalCase.id}
                caseNumber={arabicOnly ? ui(clinicalCase.caseNumber) : clinicalCase.caseNumber}
                script={consultationScript}
                arabicCase={arabicCase}
                bilingualMode={settings.bilingualMode}
                osceQuestionLimit={settings.osceQuestionLimit}
                onToggleOsceLimit={() => {
                  soundEngine.playClick();
                  updateSettings({ osceQuestionLimit: settings.osceQuestionLimit > 0 ? 0 : 4 });
                }}
                askedQuestions={askedQuestions}
                usedFastTrack={usedFastTrack}
                onAskQuestion={handleAskQuestion}
                onFastTrackReveal={handleFastTrackReveal}
                onProceedToDecision={() => {
                  soundEngine.playReveal();
                  setDecisionSubStep(1);
                  setRevealedStep(5);
                }}
              />
            )}

            {revealedStep === 5 && !submitted && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="emerald-card space-y-5 rounded-2xl p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4AF37]/25 pb-3">
                  <div>
                    <div className="text-[11px] font-bold tracking-widest text-[#D4AF37] uppercase">
                      {ui('Step 05 — Pharmacist Decision Wizard')} ({decisionSubStep} / 5)
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#F5EBD1]">
                      {ui("Clinical Safety Evaluation")}
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setRevealedStep(1);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/40 bg-[#011A16] px-2.5 py-1 text-[11px] font-bold text-[#F0D472] hover:border-[#D4AF37]"
                    >
                      <ArrowLeft className="h-3 w-3" />
                      {ui("Back to Consultation Room")}
                    </button>
                    <span className="rounded-full border border-[#D4AF37]/40 bg-[#011A16] px-3 py-1 text-xs font-bold text-[#F0D472]">
                      {settings.round4DecisionPoints} {ui('Decision')} + {settings.round4ReasoningPoints} {ui('Reasoning')} {ui('pts')}
                    </span>
                  </div>
                </div>

                {/* Wizard Sub-Step Navigation Tabs (Eliminates long scrolling on Stage Projector) */}
                <div className="grid grid-cols-5 gap-1.5">
                  {[
                    { step: 1 as const, label: '1. Fit', labelAr: 'الملاءمة', done: appropIdx !== null },
                    { step: 2 as const, label: '2. Flags', labelAr: 'الموانع', done: selectedContraTags.length > 0 },
                    { step: 3 as const, label: '3. Risk/DDI', labelAr: 'التداخلات', done: precIdx !== null && interIdx !== null },
                    { step: 4 as const, label: '4. Action', labelAr: 'التوصية', done: recIdx !== null },
                    { step: 5 as const, label: '5. Defense', labelAr: 'التعليل', done: selectedReasoningIds.length > 0 },
                  ].map((tab) => {
                    const isCurrent = decisionSubStep === tab.step;
                    return (
                      <button
                        key={tab.step}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setDecisionSubStep(tab.step);
                        }}
                        className={`rounded-xl border px-2 py-2 text-center transition ${
                          isCurrent
                            ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16] shadow'
                            : tab.done
                            ? 'border-emerald-400/50 bg-emerald-950/50 text-emerald-200'
                            : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/70 hover:border-[#D4AF37]/60'
                        }`}
                      >
                        {arabicOnly ? (
                          <div className="font-arabic text-[10px] font-bold">
                            {tab.done && !isCurrent ? `✓ ${tab.labelAr}` : tab.labelAr}
                          </div>
                        ) : (
                          <>
                            <div className="text-[10px] font-bold uppercase">
                              {tab.done && !isCurrent ? `✓ ${tab.label}` : tab.label}
                            </div>
                            {showAr && (
                              <div dir="rtl" className="font-arabic text-[10px] font-semibold opacity-90">
                                {tab.labelAr}
                              </div>
                            )}
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* WIZARD PAGE 1/5: Product Appropriateness */}
                {decisionSubStep === 1 && (
                  <div className="space-y-2.5">
                    {!arabicOnly && (
                      <div className="text-xs font-bold text-[#F0D472] uppercase">
                        1. Is the requested/proposed product appropriate?
                      </div>
                    )}
                    {(showAr || arabicOnly) && (
                      <div dir="rtl" className="font-arabic text-xs font-bold text-[#D4AF37]">
                        ١. هل المنتج المقترح أو المطلوب مناسب لهذا المريض؟
                      </div>
                    )}
                    <div className="space-y-2.5">
                      {clinicalCase.decisionChallenge.appropriatenessOptions.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setAppropIdx(idx);
                          }}
                          className={`w-full rounded-xl border px-4 py-3 text-left text-xs leading-relaxed transition ${
                            appropIdx === idx
                              ? 'border-[#F0D472] bg-[#063D32] font-semibold text-white ring-1 ring-[#D4AF37]'
                              : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                          }`}
                        >
                          {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{arabicWizard?.appropriatenessOptionsAr?.[idx] ?? opt}</span> : opt}
                          {showAr && arabicWizard?.appropriatenessOptionsAr?.[idx] && (
                            <span dir="rtl" className="font-arabic mt-1.5 block text-xs font-bold opacity-85">
                              {arabicWizard.appropriatenessOptionsAr[idx]}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* WIZARD PAGE 2/5: Contraindications Multi-Select */}
                {decisionSubStep === 2 && (
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-[#F0D472] uppercase">
                      {ui("2. Select Relevant Contraindications / Safety Flags (Select all that apply)")}
                    </div>
                    {showAr && (
                      <div dir="rtl" className="font-arabic text-xs font-bold text-[#D4AF37]">
                        ٢. حدد موانع الاستعمال وعلامات الخطر المرتبطة بالحالة (اختر كل ما ينطبق):
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2.5">
                      {clinicalCase.decisionChallenge.contraindicationTags.map((tag, tagIdx) => {
                        const active = selectedContraTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleContraTag(tag)}
                            className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                              active
                                ? 'border-[#F0D472] bg-[#D4AF37] font-bold text-[#011A16]'
                                : 'border-[#D4AF37]/30 bg-[#011A16]/70 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                            }`}
                          >
                            {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{arabicWizard?.contraindicationTagsAr?.[tagIdx] ?? tag}</span> : tag}
                            {showAr && arabicWizard?.contraindicationTagsAr?.[tagIdx] && (
                              <span dir="rtl" className="font-arabic mt-1 block text-xs font-bold opacity-85">
                                {arabicWizard.contraindicationTagsAr[tagIdx]}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* WIZARD PAGE 3/5: Adverse Effects & Drug-Herbal Interactions */}
                {decisionSubStep === 3 && (
                  <div className="space-y-5">
                    <div>
                      <div className="mb-2 text-xs font-bold text-[#F0D472] uppercase">
                        {ui("3A. Adverse Effects & Precautions to Consider")}
                      </div>
                      {showAr && (
                        <div dir="rtl" className="font-arabic mb-2 text-xs font-bold text-[#D4AF37]">
                          ٣أ. الآثار الجانبية والمحاذير الواجب مراعاتها:
                        </div>
                      )}
                      <div className="space-y-2">
                        {clinicalCase.decisionChallenge.precautionAndAdverseOptions.map((opt, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setPrecIdx(idx);
                            }}
                            className={`w-full rounded-xl border px-4 py-3 text-left text-xs leading-relaxed transition ${
                              precIdx === idx
                                ? 'border-[#F0D472] bg-[#063D32] font-semibold text-white ring-1 ring-[#D4AF37]'
                                : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                            }`}
                          >
                            {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{arabicWizard?.precautionAndAdverseOptionsAr?.[idx] ?? opt}</span> : opt}
                            {showAr && arabicWizard?.precautionAndAdverseOptionsAr?.[idx] && (
                              <span dir="rtl" className="font-arabic mt-1.5 block text-xs font-bold opacity-85">
                                {arabicWizard.precautionAndAdverseOptionsAr[idx]}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="mb-2 text-xs font-bold text-[#F0D472] uppercase">
                        {ui("3B. Drug\u2013Herbal Interaction Assessment")}
                      </div>
                      {showAr && (
                        <div dir="rtl" className="font-arabic mb-2 text-xs font-bold text-[#D4AF37]">
                          ٣ب. تقييم التداخلات الدوائية مع الأعشاب:
                        </div>
                      )}
                      <div className="space-y-2">
                        {clinicalCase.decisionChallenge.interactionOptions.map((opt, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setInterIdx(idx);
                            }}
                            className={`w-full rounded-xl border px-4 py-3 text-left text-xs leading-relaxed transition ${
                              interIdx === idx
                                ? 'border-[#F0D472] bg-[#063D32] font-semibold text-white ring-1 ring-[#D4AF37]'
                                : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                            }`}
                          >
                            {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{arabicWizard?.interactionOptionsAr?.[idx] ?? opt}</span> : opt}
                            {showAr && arabicWizard?.interactionOptionsAr?.[idx] && (
                              <span dir="rtl" className="font-arabic mt-1.5 block text-xs font-bold opacity-85">
                                {arabicWizard.interactionOptionsAr[idx]}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* WIZARD PAGE 4/5: Safest Recommendation */}
                {decisionSubStep === 4 && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold text-[#F0D472] uppercase">
                      {ui("4. Safest Pharmacist Recommendation")}
                    </div>
                    {showAr && (
                      <div dir="rtl" className="font-arabic text-xs font-bold text-[#D4AF37]">
                        ٤. التوصية الصيدلانية الأكثر أماناً للمريض:
                      </div>
                    )}
                    <div className="space-y-2.5">
                      {clinicalCase.decisionChallenge.recommendationOptions.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setRecIdx(idx);
                          }}
                          className={`w-full rounded-xl border px-4 py-3 text-left text-xs leading-relaxed transition ${
                            recIdx === idx
                              ? 'border-[#F0D472] bg-[#063D32] font-semibold text-white ring-1 ring-[#D4AF37]'
                              : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                          }`}
                        >
                          {settings.language === 'ar' && !settings.bilingualMode ? (
                            <span className="font-arabic" dir="rtl">
                              {arabicWizard?.recommendationOptionsAr?.[idx] ?? opt}
                            </span>
                          ) : (
                            opt
                          )}
                            {showAr && arabicWizard?.recommendationOptionsAr?.[idx] && (
                              <span dir="rtl" className="font-arabic mt-1.5 block text-xs font-bold opacity-85">
                                {arabicWizard.recommendationOptionsAr[idx]}
                              </span>
                            )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* WIZARD PAGE 5/5: EXPLAIN YOUR REASONING (20 pts) */}
                {decisionSubStep === 5 && (
                  <div className="rounded-xl border border-[#D4AF37]/40 bg-[#011A16]/75 p-4">
                    <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#D4AF37] uppercase">
                      <span>5. Explain Your Reasoning ({settings.round4ReasoningPoints} ${ui('pts')})</span>
                      <span className="text-[10px] text-[#F5EBD1]/60">{ui("Select all valid pillars")}</span>
                    </div>
                    {showAr && (
                      <div dir="rtl" className="font-arabic mb-2 text-xs font-bold text-[#F0D472]">
                        ٥. علّل قرارك السريري (اختر جميع الركائز العلمية الصحيحة):
                      </div>
                    )}
                    <div className="space-y-2">
                      {clinicalCase.decisionChallenge.reasoningPillars.map((pillar) => {
                        const active = selectedReasoningIds.includes(pillar.id);
                        return (
                          <button
                            key={pillar.id}
                            type="button"
                            onClick={() => toggleReasoningId(pillar.id)}
                            className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left text-xs leading-relaxed transition ${
                              active
                                ? 'border-[#F0D472] bg-[#063D32] text-white'
                                : 'border-[#D4AF37]/20 bg-[#022B25]/70 text-[#F5EBD1]/80 hover:border-[#D4AF37]/60'
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] font-bold ${
                                active
                                  ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                                  : 'border-[#D4AF37]/40'
                              }`}
                            >
                              {active ? '✓' : ''}
                            </span>
                            <span dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}>
                            {settings.language === 'ar' && !settings.bilingualMode ? (
                              <span className="font-arabic">
                                {arabicWizard?.reasoningPillarsAr?.[clinicalCase.decisionChallenge.reasoningPillars.indexOf(pillar)] ?? pillar.text}
                              </span>
                            ) : (
                              pillar.text
                            )}
                            {showAr &&
                              arabicWizard?.reasoningPillarsAr?.[clinicalCase.decisionChallenge.reasoningPillars.indexOf(pillar)] && (
                                <span dir="rtl" className="font-arabic mt-1 block text-xs font-bold opacity-85">
                                  {arabicWizard.reasoningPillarsAr[clinicalCase.decisionChallenge.reasoningPillars.indexOf(pillar)]}
                                </span>
                              )}</span>
                          </button>
                        );
                      })}
                    </div>

                    <textarea
                      value={teamDefenseNote}
                      onChange={(e) => setTeamDefenseNote(e.target.value)}
                      rows={2}
                      placeholder={ui("Optional live defense notes (spoken argument summary for judges)...")}
                      className="mt-3 w-full rounded-lg border border-[#D4AF37]/25 bg-[#022B25]/85 p-2.5 text-xs text-[#F5EBD1] outline-none placeholder:text-[#F5EBD1]/40 focus:border-[#D4AF37]"
                    />
                  </div>
                )}

                {/* Wizard Footer Navigation */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D4AF37]/25 pt-4">
                  <button
                    type="button"
                    disabled={decisionSubStep === 1}
                    onClick={() => {
                      soundEngine.playClick();
                      setDecisionSubStep((prev) => Math.max(1, prev - 1) as 1 | 2 | 3 | 4 | 5);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#011A16] px-4 py-2.5 text-xs font-bold text-[#F5EBD1] transition hover:border-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    {ui("Previous")}
                  </button>

                  {decisionSubStep < 5 ? (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setDecisionSubStep((prev) => Math.min(5, prev + 1) as 1 | 2 | 3 | 4 | 5);
                      }}
                      className="gold-shimmer-btn inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 font-display text-xs font-bold tracking-wider uppercase"
                    >
                      {ui('Next Step')} ({decisionSubStep + 1}/5)
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!isDecisionReady}
                      onClick={handleSubmitDecision}
                      className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-xs font-bold tracking-[0.12em] uppercase transition ${
                        isDecisionReady
                          ? 'gold-shimmer-btn'
                          : 'cursor-not-allowed border border-[#D4AF37]/25 bg-[#011A16]/60 text-[#F5EBD1]/40'
                      }`}
                    >
                      {ui("Lock In Clinical Decision & Reveal Answer")}
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* STEP 6: DRAMATIC CLINICAL REVEAL */}
            {revealedStep === 6 && (
              <motion.div
                initial={{ opacity: 0, rotateY: -8 }}
                animate={{ opacity: 1, rotateY: 0 }}
                transition={{ duration: 0.45 }}
                className="emerald-card space-y-5 rounded-2xl border-2 border-[#D4AF37]/70 p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D4AF37]/25 pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                      <Sparkles className="h-4 w-4" />
                      {ui("Step 06 — Clinical Case Reveal")}
                    </div>
                    <div
                      className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase ${
                        clinicalCase.clinicalReveal.verdictTone === 'unsafe_reject'
                          ? 'border border-red-400/60 bg-red-950/75 text-red-200'
                          : clinicalCase.clinicalReveal.verdictTone === 'caution_modified'
                          ? 'border border-amber-400/60 bg-amber-950/75 text-amber-200'
                          : 'border border-emerald-400/60 bg-emerald-950/75 text-emerald-200'
                      }`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{arabicWizard?.verdictBadgeAr ?? clinicalCase.clinicalReveal.verdictBadge}</span> : clinicalCase.clinicalReveal.verdictBadge}
                      {showAr && arabicWizard?.verdictBadgeAr && (
                        <span dir="rtl" className="font-arabic border-r border-current/30 pr-2">
                          {arabicWizard.verdictBadgeAr}
                        </span>
                      )}
                    </div>
                  </div>

                  {scoreBreakdown && (
                    <div className="rounded-xl border border-[#D4AF37]/50 bg-[#011A16]/80 px-4 py-2 text-right">
                      <div className="text-[10px] font-bold text-[#D4AF37] uppercase">
                        {ui("Points Earned")}
                      </div>
                      <div className="font-display text-xl font-bold text-[#F0D472]">
                        +{scoreBreakdown.decisionPts + scoreBreakdown.reasoningPts + scoreBreakdown.interviewBonusPts} {ui('pts')}
                      </div>
                      <div className="text-[10px] text-[#F5EBD1]/70">
                        Decision {scoreBreakdown.decisionPts}/{settings.round4DecisionPoints} • Reasoning{' '}
                        {scoreBreakdown.reasoningPts}/{settings.round4ReasoningPoints}
                        {scoreBreakdown.interviewBonusPts > 0 && ` • Interview +${scoreBreakdown.interviewBonusPts}`}
                      </div>
                    </div>
                  )}
                </div>

                {/* Pharmacist Consultation Performance Scorecard */}
                {scoreBreakdown && consultationScript && (
                  <div
                    className={`rounded-xl border p-3.5 text-xs ${
                      scoreBreakdown.interviewBonusPts > 0
                        ? 'border-emerald-400/50 bg-emerald-950/40 text-emerald-100'
                        : 'border-amber-400/45 bg-amber-950/35 text-amber-100'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-bold uppercase">
                        <Stethoscope className="h-4 w-4" />
                        {ui("Pharmacist Consultation Review")}
                      </span>
                      {scoreBreakdown.interviewBonusPts > 0 ? (
                        <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                          +{scoreBreakdown.interviewBonusPts} pts Thorough History Bonus ✓
                        </span>
                      ) : usedFastTrack ? (
                        <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
                          {ui("Fast-Track History Mode Used (No Interview Bonus)")}
                        </span>
                      ) : (
                        <span className="rounded-full bg-red-500/25 px-2.5 py-0.5 text-[11px] font-bold text-red-200">
                          {ui("Missed Critical Screening Question(s)")}
                        </span>
                      )}
                    </div>

                    {scoreBreakdown.missedCriticalLabels.length > 0 && (
                      <div className="mt-1.5 text-[11px] text-amber-200">
                        <strong>{ui("Missed during interview:")} </strong>
                        {scoreBreakdown.missedCriticalLabels.join(' • ')}
                      </div>
                    )}
                    <p className="mt-1 text-[11px] opacity-90">{consultationScript.criticalNoteEn}</p>
                    {showAr && (
                      <p dir="rtl" className="font-arabic mt-1 text-xs font-semibold text-[#F0D472]">
                        {consultationScript.criticalNoteAr}
                      </p>
                    )}
                  </div>
                )}

                {/* Plant Plate + Summary */}
                <div className="flex flex-col items-center gap-4 rounded-xl border border-[#D4AF37]/25 bg-[#011A16]/65 p-4 sm:flex-row">
                  <div className="botanical-arch h-32 w-24 shrink-0 overflow-hidden border border-[#D4AF37] bg-[#FAF4E4] p-1">
                    <img
                      src={relatedProduct.botanicalImage}
                      alt={relatedProduct.shortName}
                      className="h-full w-full rounded-t-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-wider text-[#D4AF37] uppercase">
                      {ui("Pharmacist Verdict Summary")}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed font-semibold text-[#F5EBD1]">
                      {settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic" dir="rtl">{arabicWizard?.correctAnswerSummaryAr ?? clinicalCase.clinicalReveal.correctAnswerSummary}</span> : clinicalCase.clinicalReveal.correctAnswerSummary}
                    </p>
                    {showAr && arabicWizard?.correctAnswerSummaryAr && (
                      <p
                        dir="rtl"
                        className="font-arabic mt-2 rounded-lg border border-[#D4AF37]/30 bg-[#063D32]/50 p-2.5 text-xs leading-relaxed font-semibold text-[#FAF4E4]"
                      >
                        {arabicWizard.correctAnswerSummaryAr}
                      </p>
                    )}
                    {showAr && arabicCase && (
                      <p
                        dir="rtl"
                        className="font-arabic mt-2 rounded-lg border border-[#D4AF37]/30 bg-[#063D32]/50 p-2.5 text-xs leading-relaxed font-semibold text-[#FAF4E4]"
                      >
                        {arabicCase.verdictSummaryAr}
                      </p>
                    )}
                  </div>
                </div>

                {/* Source-Derived Explanation */}
                <div className="space-y-2 rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/70 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#F0D472] uppercase">
                      {ui("Source-Derived Clinical Evidence")}
                    </span>
                    <SourceBadge type="source" label="Case File & Safety Card" />
                  </div>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-[#F5EBD1]/90">
                    {clinicalCase.clinicalReveal.sourceDerivedExplanation.map((line, i) => (
                      <li key={i}>
                        • {line}
                        {showAr && arabicWizard?.sourceDerivedExplanationAr?.[i] && (
                          <span dir="rtl" className="font-arabic mt-0.5 block text-xs font-semibold opacity-85">
                            {arabicWizard.sourceDerivedExplanationAr[i]}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Educational Context Explanation */}
                <div className="space-y-2 rounded-xl border border-emerald-400/35 bg-emerald-950/35 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-emerald-200 uppercase">
                      {ui('Additional Educational Context')}
                    </span>
                    <SourceBadge type="educational" />
                  </div>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-emerald-100/90">
                    {clinicalCase.clinicalReveal.additionalEducationalContext.map((line, i) => (
                      <li key={i}>• {line}</li>
                    ))}
                  </ul>
                </div>

                {/* Safety Warning & Key Learning Point */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-red-400/50 bg-red-950/50 p-3.5 text-xs text-red-100">
                    <div className="mb-1 flex items-center gap-1.5 font-bold text-red-300 uppercase">
                      <AlertTriangle className="h-4 w-4" />
                      {ui("Safety Warning")}
                    </div>
                    <p dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}>{settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic">{arabicCase?.safetyWarningAr ?? clinicalCase.clinicalReveal.safetyWarning}</span> : clinicalCase.clinicalReveal.safetyWarning}</p>
                    {showAr && arabicCase && (
                      <p dir="rtl" className="font-arabic mt-2 border-t border-red-400/25 pt-1.5 text-xs font-semibold text-red-200">
                        {arabicCase.safetyWarningAr}
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl border border-[#D4AF37]/50 bg-[#063D32]/75 p-3.5 text-xs text-[#F5EBD1]">
                    <div className="mb-1 flex items-center gap-1.5 font-bold text-[#F0D472] uppercase">
                      <ShieldAlert className="h-4 w-4" />
                      {ui("Key Learning Point")}
                    </div>
                    <p dir={settings.language === 'ar' && !settings.bilingualMode ? 'rtl' : undefined}>{settings.language === 'ar' && !settings.bilingualMode ? <span className="font-arabic">{arabicWizard?.keyLearningPointAr ?? clinicalCase.clinicalReveal.keyLearningPoint}</span> : clinicalCase.clinicalReveal.keyLearningPoint}</p>
                    {showAr && arabicWizard?.keyLearningPointAr && (
                      <p dir="rtl" className="font-arabic mt-1.5 text-xs font-bold text-[#F0D472]">
                        {arabicWizard.keyLearningPointAr}
                      </p>
                    )}
                    {showAr && (
                      <p dir="rtl" className="font-arabic mt-2 border-t border-[#D4AF37]/25 pt-1.5 text-xs font-bold text-[#F0D472]">
                        {SUPERVISION_INFO.cardDisclaimerAr}
                      </p>
                    )}
                  </div>
                </div>

                {teamDefenseNote.trim() && (
                  <div className="rounded-xl border border-[#D4AF37]/25 bg-[#011A16]/60 p-3 text-xs text-[#F5EBD1]/80">
                    <strong className="text-[#D4AF37]">{ui("Recorded Team Defense Note:")} </strong>
                    {teamDefenseNote}
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="gold-shimmer-btn inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-display text-xs font-bold tracking-widest uppercase"
                  >
                    {r4Index + 1 < r4Order.length
                      ? `Proceed to Case 0${r4Index + 2}`
                      : 'Enter Final Boss — Polypharmacy Labyrinth'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};
