export type PlantId = 'ginger' | 'peppermint' | 'hyoscyamus';
export type ProductId = 'hyoscyamus_ginger_tea' | 'ginger_capsules' | 'peppermint_inhalation';

export type SourceTag = 'source' | 'educational';

export interface ClinicalFactItem {
  text: string;
  sourceTag: SourceTag;
  highlight?: boolean;
}

export interface PlantProfile {
  id: PlantId;
  commonName: string;
  altName?: string;
  scientificName: string;
  family: string;
  partUsed: string;
  keyConstituents: string[];
  productFormUsed: string;
  productId: ProductId;
  botanicalImage: string;
  safetyLevel: 'caution_moderate' | 'caution_route_specific' | 'high_toxicity_hazard';
  safetySummary: string;
  contraindications: ClinicalFactItem[];
  sideEffects: ClinicalFactItem[];
  precautions: ClinicalFactItem[];
  interactions: ClinicalFactItem[];
}

export interface HerbalProduct {
  id: ProductId;
  code: 'A' | 'B' | 'C';
  productNumber: string;
  name: string;
  shortName: string;
  route: string;
  botanicalSources: {
    plantId: PlantId;
    name: string;
    scientificName: string;
    family: string;
    partUsed: string;
    keyConstituents: string[];
  }[];
  productImage: string;
  botanicalImage: string;
  therapeuticContext: string;
  criticalSafetyRule?: string;
  contraindications: ClinicalFactItem[];
  sideEffects: ClinicalFactItem[];
  precautions: ClinicalFactItem[];
  interactions: ClinicalFactItem[];
}

export interface Round1Scenario {
  id: string;
  title: string;
  scenarioTag: string;
  patientBadge: string;
  vignette: string;
  keyClues: string[];
  correctProductId: ProductId;
  hint: string;
  reasoning: string;
  whyNotOthers: Record<ProductId, string>;
  sourceNote: string;
  hasEducationalContext?: boolean;
  educationalContextNote?: string;
}

export type Round2Format = 'mcq' | 'true_false' | 'danger_select' | 'adverse_effect';

export interface Round2Question {
  id: string;
  format: Round2Format;
  plantFocus: PlantId;
  topicTag: string;
  prompt: string;
  clinicalContext?: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
  safetyTakeaway: string;
  sourceNote: string;
  educationalContextNote?: string;
}

export type InteractionEvidenceLevel =
  | 'potential'
  | 'theoretical'
  | 'formulation_specific'
  | 'additive_pharmacodynamic';

export interface Round3DetectiveCase {
  id: string;
  caseCode: string;
  title: string;
  patientVignette: string;
  medicationList: string[];
  // Step 1: Identify Herbal Product
  correctProductId: ProductId;
  // Step 2: Identify Interacting Medication
  medicationOptions: string[];
  correctMedicationIndex: number;
  // Step 3: Evidence Classification & Consequence
  evidenceLevel: InteractionEvidenceLevel;
  consequenceOptions: {
    label: string;
    evidenceTypeLabel: string;
  }[];
  correctConsequenceIndex: number;
  // Step 4: Safest Pharmacist Response
  responseOptions: string[];
  correctResponseIndex: number;
  hint: string;
  clinicalExplanation: string;
  evidenceDistinctionNote: string;
  sourceNote: string;
  educationalContextNote?: string;
}

export interface ClinicalCaseFile {
  id: string;
  caseNumber: string;
  title: string;
  subtitle: string;
  scenarioTag: string;
  // Step 1
  patientProfile: {
    ageSex: string;
    complaint: string;
    trigger: string;
    duration: string;
  };
  // Step 2
  medicalHistory: {
    conditions: string;
    allergies: string;
    additionalNote?: string;
    preference?: string;
  };
  // Step 3
  medicationHistory: {
    medications: string[];
    additionalPlan?: string;
  };
  // Step 4
  patientRequest: {
    proposedProduct: string;
    relatedProductId: ProductId;
    quoteLabel: string;
    patientQuote: string;
  };
  // Step 5
  decisionChallenge: {
    appropriatenessOptions: string[];
    correctAppropriatenessIndex: number;
    contraindicationTags: string[];
    correctContraindicationTags: string[];
    precautionAndAdverseOptions: string[];
    correctPrecautionIndex: number;
    interactionOptions: string[];
    correctInteractionIndex: number;
    recommendationOptions: string[];
    correctRecommendationIndex: number;
    reasoningPillars: {
      id: string;
      text: string;
      isCorrect: boolean;
    }[];
  };
  // Step 6
  clinicalReveal: {
    verdictBadge: string;
    verdictTone: 'safe_conditional' | 'caution_modified' | 'unsafe_reject';
    correctAnswerSummary: string;
    sourceDerivedExplanation: string[];
    additionalEducationalContext: string[];
    safetyWarning: string;
    keyLearningPoint: string;
  };
  hint: string;
}

export interface FinalBossCase {
  id: string;
  title: string;
  subtitle: string;
  patientSummary: string;
  conditions: string[];
  medications: string[];
  patientPrompt: string;
  productHazards: {
    productId: ProductId;
    productName: string;
    hazardOptions: string[];
    correctHazardIndex: number;
    explanation: string;
  }[];
  finalDecisionOptions: string[];
  correctFinalDecisionIndex: number;
  defensePillars: {
    id: string;
    text: string;
    isCorrect: boolean;
  }[];
  masterExplanation: string;
  sourceNote: string;
  educationalContextNote: string;
  hint: string;
}

export interface GameContentPack {
  round1: Round1Scenario[];
  round2: Round2Question[];
  round3: Round3DetectiveCase[];
  round4: ClinicalCaseFile[];
  finalBoss: FinalBossCase;
}

export interface Team {
  id: string;
  name: string;
  /** Arabic display name (used when the UI runs in Arabic-only mode). */
  nameAr?: string;
  color: string;
  score: number;
  streak: number;
  maxStreak: number;
  correctCount: number;
  attemptCount: number;
  hintsUsed: number;
  lifelinesRemaining: number;
  bestDecision: string;
  bestDecisionPoints: number;
  breakdown: {
    round1: number;
    round2: number;
    round3: number;
    round4Decision: number;
    round4Reasoning: number;
    finalBoss: number;
  };
}

export type GameMode = 'teams' | 'individual';

export type GameScreen =
  | 'home'
  | 'how_to_play'
  | 'plants'
  | 'setup'
  | 'round1'
  | 'round2'
  | 'round3'
  | 'round4'
  | 'final_boss'
  | 'leaderboard'
  | 'winner';

export interface GameSettings {
  mode: GameMode;
  round1Duration: number;
  round2Duration: number;
  round3Duration: number;
  round4Duration: number;
  bossDuration: number;
  round1Points: number;
  round2Points: number;
  round3Points: number;
  round4DecisionPoints: number;
  round4ReasoningPoints: number;
  finalBossPoints: number;
  hintPenalty: number;
  streakBonus: number;
  doublePointsMultiplier: number;
  round1QuestionCount: number;
  round2QuestionCount: number;
  round3QuestionCount: number;
  tournamentPace: 'quick' | 'full';
  randomizeQuestions: boolean;
  soundEnabled: boolean;
  lifelinesPerTeam: number;
  bilingualMode: boolean;
  /** Display language. 'ar' renders the WHOLE interface (and content) in Arabic. */
  language: GameLanguage;
  osceQuestionLimit: number;
  projectorMode: boolean;
}

export type GameLanguage = 'en' | 'ar';

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  teamName: string;
  roundLabel: string;
  detail: string;
  delta: number;
}
