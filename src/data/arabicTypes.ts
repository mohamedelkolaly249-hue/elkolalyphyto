/**
 * Type definitions for the Arabic (AR) bilingual layer.
 * Every round keeps its English source of truth in `questionsData.ts`
 * and mirrors it here field-by-field so the `AR + EN` toggle never falls back
 * to a half-translated screen.
 */

export interface ArabicRound1Translation {
  titleAr: string;
  scenarioTagAr: string;
  patientBadgeAr: string;
  vignetteAr: string;
  keyCluesAr: string[];
  hintAr: string;
  reasoningAr: string;
  whyNotOthersAr: Record<string, string>;
  sourceNoteAr: string;
}

export interface ArabicRound2Translation {
  topicTagAr: string;
  promptAr: string;
  optionsAr: string[];
  hintAr: string;
  explanationAr: string;
  safetyTakeawayAr: string;
  sourceNoteAr: string;
}

export interface ArabicConsequenceOption {
  labelAr: string;
  evidenceTypeLabelAr: string;
}

export interface ArabicRound3Translation {
  caseCodeAr: string;
  titleAr: string;
  patientVignetteAr: string;
  medicationListAr: string[];
  medicationOptionsAr: string[];
  consequenceOptionsAr: ArabicConsequenceOption[];
  responseOptionsAr: string[];
  hintAr: string;
  clinicalExplanationAr: string;
  evidenceDistinctionNoteAr: string;
  sourceNoteAr: string;
}

export interface ArabicBossHazard {
  hazardOptionsAr: string[];
  explanationAr: string;
}

export interface ArabicBossTranslation {
  titleAr: string;
  subtitleAr: string;
  patientSummaryAr: string;
  patientPromptAr: string;
  conditionsAr: string[];
  medicationsAr: string[];
  productHazardsAr: Record<string, ArabicBossHazard>;
  finalDecisionOptionsAr: string[];
  defensePillarsAr: string[];
  masterExplanationAr: string;
  hintAr: string;
  sourceNoteAr: string;
}

/** Arabic mirror of Round 04's 5-step Decision Wizard. */
export interface ArabicCaseDecisionTranslation {
  appropriatenessOptionsAr: string[];
  contraindicationTagsAr: string[];
  precautionAndAdverseOptionsAr: string[];
  interactionOptionsAr: string[];
  recommendationOptionsAr: string[];
  reasoningPillarsAr: string[];
  verdictBadgeAr: string;
  correctAnswerSummaryAr: string;
  sourceDerivedExplanationAr: string[];
  keyLearningPointAr: string;
}
