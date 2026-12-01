import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Baby,
  CheckCircle2,
  ClipboardList,
  Coffee,
  FastForward,
  HeartPulse,
  Lock,
  Luggage,
  MessageCircleQuestion,
  Pill,
  Plane,
  ShieldAlert,
  Ship,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import {
  CaseConsultationScript,
  ConsultationQuestionId,
  PHARMACIST_CONSULTATION_QUESTIONS,
} from '../data/consultationData';
import { BilingualCaseTranslation, CaseTheme } from '../data/bilingualData';
import { PatientVoicePlayer } from './PatientVoicePlayer';
import { useUi } from '../i18n/useUi';
import { useGame } from '../context/GameContext';

const CASE_THEME_ICONS: Record<CaseTheme, React.ComponentType<{ className?: string }>> = {
  cruise: Ship,
  flight: Plane,
  reflux: Pill,
  breastfeeding: ShieldAlert,
};

interface PatientConsultationStationProps {
  caseId: string;
  caseNumber: string;
  script: CaseConsultationScript;
  arabicCase?: BilingualCaseTranslation;
  bilingualMode: boolean;
  osceQuestionLimit: number;
  onToggleOsceLimit: () => void;
  askedQuestions: ConsultationQuestionId[];
  usedFastTrack: boolean;
  onAskQuestion: (id: ConsultationQuestionId) => void;
  onFastTrackReveal: () => void;
  onProceedToDecision: () => void;
}

const QUESTION_ICONS: Record<ConsultationQuestionId, React.ComponentType<{ className?: string }>> = {
  'q-complaint': Stethoscope,
  'q-diet': Coffee,
  'q-conditions': HeartPulse,
  'q-allergies': ShieldAlert,
  'q-meds': Pill,
  'q-travel-pref': Luggage,
  'q-special': Baby,
  'q-request': MessageCircleQuestion,
};

export const PatientConsultationStation: React.FC<PatientConsultationStationProps> = ({
  caseId,
  caseNumber,
  script,
  arabicCase,
  bilingualMode,
  osceQuestionLimit,
  onToggleOsceLimit,
  askedQuestions,
  usedFastTrack,
  onAskQuestion,
  onFastTrackReveal,
  onProceedToDecision,
}) => {
  const ui = useUi();
  const { settings } = useGame();
  const arabicOnly = !settings.bilingualMode && settings.language === 'ar';
  const feedEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [askedQuestions.length]);

  const criticalTotal = script.criticalQuestions.length;
  const criticalHits = script.criticalQuestions.filter((id) => askedQuestions.includes(id)).length;
  const allAsked = askedQuestions.length === PHARMACIST_CONSULTATION_QUESTIONS.length;
  const missingCriticalCount = criticalTotal - criticalHits;
  const hideContextVisual = caseId === 'case-04-breastfeeding' && !askedQuestions.includes('q-special');
  const ThemeIcon = arabicCase?.caseTheme ? CASE_THEME_ICONS[arabicCase.caseTheme] : Stethoscope;

  const isOsceLimited = osceQuestionLimit > 0 && !usedFastTrack;
  const limitReached = isOsceLimited && askedQuestions.length >= osceQuestionLimit;
  const remainingQuestions = isOsceLimited ? Math.max(0, osceQuestionLimit - askedQuestions.length) : null;

  return (
    <div className="emerald-card flex flex-col overflow-hidden rounded-2xl border-2 border-[#D4AF37]/55">
      {/* Consultation Room Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/30 bg-[#011A16]/90 px-5 py-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 shadow ${
              hideContextVisual
                ? 'border-amber-400/70 bg-amber-950/70 text-amber-200'
                : 'border-[#D4AF37] bg-[#063D32] text-[#F0D472]'
            }`}
            title={
              hideContextVisual
                ? ui('Special clinical context locked until Pregnancy / Breastfeeding / Child question is asked')
                : arabicOnly
                ? arabicCase?.ageSexAr ?? script.patientBadgeEn
                : script.patientBadgeEn
            }
          >
            {hideContextVisual ? <Lock className="h-5 w-5" /> : <ThemeIcon className="h-5 w-5" />}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
                {ui("Pharmacist–Patient Consultation Station")}
              </span>
              <span className="rounded-full border border-[#D4AF37]/40 bg-[#063D32] px-2 py-0.5 text-[10px] font-bold text-[#F0D472]">
                {caseNumber}
              </span>
              <button
                type="button"
                onClick={onToggleOsceLimit}
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase transition ${
                  osceQuestionLimit > 0
                    ? 'border-amber-400/70 bg-amber-950/75 text-amber-200 hover:bg-amber-900'
                    : 'border-emerald-400/50 bg-emerald-950/60 text-emerald-200 hover:bg-emerald-900'
                }`}
                title={ui("Switch between OSCE 4-Question Budget and Unlimited History Mode")}
              >
                {osceQuestionLimit > 0
                  ? `${ui('OSCE Budget:')} ${osceQuestionLimit} ${ui('Qs')}`
                  : ui('Unlimited Qs')}
              </button>
            </div>
            <div className="text-xs text-[#F5EBD1]/80">
              {bilingualMode || arabicOnly ? (
                <span dir="rtl" className="font-arabic font-semibold text-[#FAF4E4]">
                  {osceQuestionLimit > 0
                    ? `تحدي الأوسكي: اختر أهم ${osceQuestionLimit} أسئلة فقط لاكتشاف التاريخ المرضي والخطر قبل القرار`
                    : 'اسأل المريض «عندك إيه؟» واجمع التاريخ المرضي قبل اتخاذ القرار الصيدلاني'}
                </span>
              ) : osceQuestionLimit > 0 ? (
                ui(`OSCE Challenge: You have a ${osceQuestionLimit}-question budget—prioritize clinical screening over low-yield chatter!`)
              ) : (
                ui('Interview the patient to uncover medical history, medications, allergies & safety red flags')
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`rounded-xl border px-3 py-1.5 text-right ${
              limitReached
                ? 'border-amber-400/70 bg-amber-950/60'
                : 'border-[#D4AF37]/35 bg-[#022B25]'
            }`}
          >
            <div className="text-[9px] font-bold tracking-wider text-[#D4AF37] uppercase">
              {isOsceLimited ? ui('Budget Used') : ui('History Taken')}
            </div>
            <div className="font-display text-sm font-bold text-[#F0D472]">
              {isOsceLimited
                ? `${askedQuestions.length} / ${osceQuestionLimit}`
                : `${askedQuestions.length} / ${PHARMACIST_CONSULTATION_QUESTIONS.length}`}
            </div>
          </div>
          <div
            className={`rounded-xl border px-3 py-1.5 text-right ${
              missingCriticalCount === 0 && !usedFastTrack
                ? 'border-emerald-400/50 bg-emerald-950/60'
                : 'border-[#D4AF37]/35 bg-[#022B25]'
            }`}
          >
            <div className="text-[9px] font-bold tracking-wider text-[#F5EBD1]/70 uppercase">
              {ui("Key Screening")}
            </div>
            <div className="font-display text-sm font-bold text-[#F5EBD1]">
              {criticalHits} / {criticalTotal}
            </div>
          </div>
        </div>
      </div>

      {/* Live Dialogue Feed */}
      <div className="max-h-[340px] space-y-3 overflow-y-auto bg-[#011A16]/55 p-4 sm:p-5">
        {/* Patient Greeting Bubble */}
        <div className="flex flex-col items-start">
          <span className="mb-1 text-[10px] font-bold tracking-wider text-[#D4AF37] uppercase">
            {ui('Patient Enters Pharmacy')} •{' '}
            {hideContextVisual
              ? ui('Adult Woman (Age 30)')
              : arabicOnly
              ? arabicCase?.ageSexAr ?? script.patientBadgeEn
              : script.patientBadgeEn}
          </span>
          <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-[#D4AF37]/35 bg-[#063D32]/85 px-4 py-3 text-xs leading-relaxed text-[#FAF4E4] shadow">
            <p>{arabicOnly ? script.greetingAr : script.greetingEn}</p>
            {bilingualMode && (
              <p dir="rtl" className="font-arabic mt-1.5 border-t border-[#D4AF37]/20 pt-1.5 text-xs font-semibold text-[#F0D472]">
                {script.greetingAr}
              </p>
            )}
          </div>
        </div>

        {/* Dynamic Q&A Bubbles */}
        <AnimatePresence>
          {askedQuestions.map((qId) => {
            const prompt = PHARMACIST_CONSULTATION_QUESTIONS.find((q) => q.id === qId);
            const reply = script.replies[qId];
            if (!prompt || !reply) return null;

            return (
              <motion.div
                key={qId}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2.5"
              >
                {/* Pharmacist Question */}
                <div className="flex flex-col items-end">
                  <span className="mb-1 flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#F0D472] uppercase">
                    <UserCheck className="h-3 w-3" />
                    {ui("Pharmacist Inquiry")}
                  </span>
                  <div className="max-w-[88%] rounded-2xl rounded-tr-sm border border-[#F0D472]/50 bg-[#D4AF37] px-4 py-2.5 text-xs font-bold text-[#011A16] shadow">
                    <p>{arabicOnly ? prompt.questionAr : prompt.questionEn}</p>
                    {bilingualMode && (
                      <p dir="rtl" className="font-arabic mt-1 border-t border-[#011A16]/15 pt-1 text-[11px] font-bold text-[#022B25]">
                        {prompt.questionAr}
                      </p>
                    )}
                  </div>
                </div>

                {/* Patient Reply */}
                <div className="flex flex-col items-start">
                  <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase">
                    <span className="text-[#F5EBD1]/70">{ui("Patient Response")}</span>
                    {reply.isRedFlag && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-red-400/60 bg-red-950/80 px-2 py-0.5 text-[9px] text-red-200">
                        <AlertTriangle className="h-2.5 w-2.5" />
                        {ui("Clinical Alert")}
                      </span>
                    )}
                  </div>
                  <div
                    className={`max-w-[92%] rounded-2xl rounded-tl-sm border px-4 py-3 text-xs leading-relaxed shadow ${
                      reply.isRedFlag
                        ? 'border-red-400/60 bg-red-950/50 text-red-50'
                        : 'border-[#D4AF37]/30 bg-[#022B25]/95 text-[#FAF4E4]'
                    }`}
                  >
                    <p>{arabicOnly ? reply.answerAr : reply.answerEn}</p>
                    {bilingualMode && (
                      <p
                        dir="rtl"
                        className={`font-arabic mt-1.5 border-t pt-1.5 text-xs font-semibold ${
                          reply.isRedFlag
                            ? 'border-red-400/30 text-amber-200'
                            : 'border-[#D4AF37]/20 text-[#F0D472]'
                        }`}
                      >
                        {reply.answerAr}
                      </p>
                    )}

                    {/* Attach Patient Voice Audio inside the Product Request Answer */}
                    {qId === 'q-request' && arabicCase && (
                      <PatientVoicePlayer
                        audioEn={arabicCase.audioEn}
                        audioAr={arabicCase.audioAr}
                        defaultLang={bilingualMode || arabicOnly ? 'ar' : 'en'}
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={feedEndRef} />
      </div>

      {/* Pharmacist Question Deck */}
      <div className="border-t border-[#D4AF37]/30 bg-[#022B25]/90 p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#F0D472] uppercase">
            <ClipboardList className="h-4 w-4 text-[#D4AF37]" />
            <span>
              {limitReached
                ? `${ui('OSCE Limit Reached')} (${osceQuestionLimit}/${osceQuestionLimit}) — ${ui('Proceed to Decision')}`
                : remainingQuestions !== null
                ? `${ui('Prioritize')} ${remainingQuestions} ${ui(remainingQuestions === 1 ? 'More Question' : 'More Questions')} (${ui('Choose Wisely')})`
                : ui('Ask the Patient (Select Consultation Questions)')}
            </span>
          </div>
          {!allAsked && (
            <button
              type="button"
              onClick={onFastTrackReveal}
              className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/35 bg-[#011A16]/75 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#F5EBD1]/75 uppercase transition hover:border-[#D4AF37] hover:text-[#F0D472]"
              title={ui("Host/Quick mode: Reveal all remaining patient history without asking individually")}
            >
              <FastForward className="h-3 w-3" />
              {ui("Fast-Track All History")}
            </button>
          )}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {PHARMACIST_CONSULTATION_QUESTIONS.map((q) => {
            const asked = askedQuestions.includes(q.id);
            const blockedByLimit = !asked && limitReached;
            const Icon = QUESTION_ICONS[q.id];
            return (
              <button
                key={q.id}
                type="button"
                disabled={asked || blockedByLimit}
                onClick={() => onAskQuestion(q.id)}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                  asked
                    ? 'border-emerald-400/40 bg-emerald-950/35 text-emerald-200/80 opacity-85'
                    : blockedByLimit
                    ? 'cursor-not-allowed border-[#D4AF37]/15 bg-[#011A16]/45 text-[#F5EBD1]/40 opacity-55'
                    : 'border-[#D4AF37]/40 bg-[#011A16]/85 text-[#F5EBD1] hover:border-[#F0D472] hover:bg-[#063D32]'
                }`}
              >
                <div
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                    asked
                      ? 'border-emerald-400/50 bg-emerald-900/50 text-emerald-300'
                      : blockedByLimit
                      ? 'border-[#D4AF37]/20 bg-[#011A16] text-[#F5EBD1]/35'
                      : 'border-[#D4AF37]/40 bg-[#063D32] text-[#D4AF37]'
                  }`}
                >
                  {asked ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : blockedByLimit ? (
                    <Lock className="h-3.5 w-3.5" />
                  ) : (
                    <Icon className="h-4 w-4" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-bold text-[#F0D472] uppercase">
                      {arabicOnly ? q.shortLabelAr : q.shortLabelEn}
                    </span>
                    {asked && (
                      <span className="text-[9px] font-bold text-emerald-300 uppercase">
                        {ui("Asked ✓")}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-[#F5EBD1]/90">
                    {arabicOnly ? q.questionAr : q.questionEn}
                  </div>
                  {!arabicOnly && (
                    <div dir="rtl" className="font-arabic mt-1 text-[11px] font-semibold text-[#D4AF37]">
                      {q.shortLabelAr} — {q.questionAr}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Proceed CTA */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4AF37]/20 pt-4">
          <div className="text-[11px] text-[#F5EBD1]/75">
            {askedQuestions.length === 0 ? (
              <span>{ui("Ask the patient focused screening questions above to build the chart.")}</span>
            ) : missingCriticalCount === 0 && !usedFastTrack ? (
              <span className="font-semibold text-emerald-300">
                {ui('✓ All critical safety screenings completed (+5 Consultation Mastery Bonus ready!)')}
              </span>
            ) : limitReached ? (
              <span className="font-semibold text-amber-300">
                {ui("OSCE 4-question limit reached. Proceed to Step 05 (or ask Host to Fast-Track if needed).")}
              </span>
            ) : (
              <span className="text-amber-200/90">
                {ui('Tip: Focus on symptoms, conditions, allergies, meds, pregnancy/child & request—skip fluff!')}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={askedQuestions.length === 0}
            onClick={onProceedToDecision}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 font-display text-xs font-bold tracking-widest uppercase transition ${
              askedQuestions.length > 0
                ? 'gold-shimmer-btn'
                : 'cursor-not-allowed border border-[#D4AF37]/25 bg-[#011A16]/60 text-[#F5EBD1]/40'
            }`}
          >
            {ui("Proceed to Step 05: Pharmacist Decision")}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
