import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_CONTENT_PACK } from '../data/questionsData';
import {
  ActivityLogEntry,
  GameContentPack,
  GameMode,
  GameScreen,
  GameSettings,
  Team,
} from '../types/game';
import { soundEngine } from '../utils/sound';

const STORAGE_STATE_KEY = 'mystery_remedy_state_v1';
const STORAGE_CONTENT_KEY = 'mystery_remedy_content_v1';

export const TEAM_PALETTES = [
  { name: 'Emerald Guild', nameAr: 'الطائفة الزمردية', color: '#D4AF37' },
  { name: 'Apothecary Vanguard', nameAr: 'طليعة العطّارين', color: '#58D68D' },
  { name: 'Botanical Alchemists', nameAr: 'كيميائيو الأعشاب', color: '#7FB3D5' },
  { name: 'Galen Clinical Corps', nameAr: 'فيلق جالينوس الإكلينيكي', color: '#E59866' },
];

export const DEFAULT_SETTINGS: GameSettings = {
  mode: 'teams',
  round1Duration: 45,
  round2Duration: 40,
  round3Duration: 75,
  round4Duration: 120,
  bossDuration: 150,
  round1Points: 10,
  round2Points: 20,
  round3Points: 20,
  round4DecisionPoints: 30,
  round4ReasoningPoints: 20,
  finalBossPoints: 50,
  hintPenalty: 3,
  streakBonus: 5,
  doublePointsMultiplier: 2,
  round1QuestionCount: 6,
  round2QuestionCount: 6,
  round3QuestionCount: 6,
  tournamentPace: 'full',
  randomizeQuestions: true,
  soundEnabled: true,
  lifelinesPerTeam: 2,
  bilingualMode: false,
  language: 'en',
  osceQuestionLimit: 4,
  projectorMode: false,
};

function makeInitialTeams(count = 3, mode: GameMode = 'teams', lifelines = 2): Team[] {
  if (mode === 'individual') {
    return [
      {
        id: 'team-1',
        name: 'Clinical Pharmacist',
        nameAr: 'الصيدلي الإكلينيكي',
        color: '#D4AF37',
        score: 0,
        streak: 0,
        maxStreak: 0,
        correctCount: 0,
        attemptCount: 0,
        hintsUsed: 0,
        lifelinesRemaining: lifelines,
        bestDecision: 'Awaiting first clinical challenge',
        bestDecisionPoints: 0,
        breakdown: {
          round1: 0,
          round2: 0,
          round3: 0,
          round4Decision: 0,
          round4Reasoning: 0,
          finalBoss: 0,
        },
      },
    ];
  }
  return Array.from({ length: count }, (_, i) => ({
    id: `team-${i + 1}`,
    name: TEAM_PALETTES[i]?.name ?? `Team ${i + 1}`,
    nameAr: TEAM_PALETTES[i]?.nameAr,
    color: TEAM_PALETTES[i]?.color ?? '#D4AF37',
    score: 0,
    streak: 0,
    maxStreak: 0,
    correctCount: 0,
    attemptCount: 0,
    hintsUsed: 0,
    lifelinesRemaining: lifelines,
    bestDecision: 'Awaiting first clinical challenge',
    bestDecisionPoints: 0,
    breakdown: {
      round1: 0,
      round2: 0,
      round3: 0,
      round4Decision: 0,
      round4Reasoning: 0,
      finalBoss: 0,
    },
  }));
}

function shuffledIndices(length: number, randomize: boolean): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  if (!randomize) return arr;
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

interface PersistedGameState {
  screen: GameScreen;
  lastGameScreen: GameScreen;
  teams: Team[];
  activeTeamIndex: number;
  settings: GameSettings;
  r1Order: number[];
  r2Order: number[];
  r3Order: number[];
  r4Order: number[];
  r1Index: number;
  r2Index: number;
  r3Index: number;
  r4Index: number;
  doubleSpotlightId: string | null;
  activityLog: ActivityLogEntry[];
  hasActiveSession: boolean;
  roundIntroDismissed: Record<string, boolean>;
}

interface GameContextValue {
  screen: GameScreen;
  lastGameScreen: GameScreen;
  setScreen: (screen: GameScreen) => void;
  teams: Team[];
  activeTeam: Team;
  activeTeamIndex: number;
  setActiveTeamIndex: (index: number) => void;
  advanceTurn: () => void;
  setTeamCount: (count: number) => void;
  renameTeam: (teamId: string, name: string) => void;
  settings: GameSettings;
  updateSettings: (patch: Partial<GameSettings>) => void;
  contentPack: GameContentPack;
  updateContentPack: (pack: GameContentPack) => void;
  resetContentPack: () => void;
  r1Order: number[];
  r2Order: number[];
  r3Order: number[];
  r4Order: number[];
  r1Index: number;
  r2Index: number;
  r3Index: number;
  r4Index: number;
  setRoundIndex: (round: 1 | 2 | 3 | 4, idx: number) => void;
  reshuffleRound: (round: 1 | 2 | 3 | 4) => void;
  timeLeft: number;
  timerDuration: number;
  isPaused: boolean;
  isTimerRunning: boolean;
  startTimer: (duration: number) => void;
  pauseGame: () => void;
  resumeGame: () => void;
  resetTimer: (newDuration?: number) => void;
  addTimerSeconds: (delta: number) => void;
  stopTimer: () => void;
  doubleSpotlightId: string | null;
  isChallengeDoublePoints: (challengeId: string) => boolean;
  toggleDoubleSpotlight: (challengeId: string) => void;
  pickRandomDoubleSpotlight: () => void;
  organizerRevealCounter: number;
  triggerOrganizerReveal: () => void;
  organizerPanelOpen: boolean;
  setOrganizerPanelOpen: (open: boolean) => void;
  isRoundIntroActive: (roundKey: string) => boolean;
  dismissRoundIntro: (roundKey: string) => void;
  showRoundIntro: (roundKey: string) => void;
  activityLog: ActivityLogEntry[];
  hasActiveSession: boolean;
  awardPoints: (params: {
    teamId: string;
    basePoints: number;
    breakdownKey: keyof Team['breakdown'];
    isCorrect: boolean;
    roundLabel: string;
    decisionLabel: string;
    challengeId?: string;
    skipStreak?: boolean;
    partialCredit?: boolean;
  }) => { awarded: number; streakBonusAwarded: number; wasDouble: boolean };
  deductHintPenalty: (teamId: string, roundLabel: string) => number;
  consumeLifeline: (teamId: string, roundLabel: string) => boolean;
  adjustTeamScore: (teamId: string, delta: number, reason: string) => void;
  applyTournamentPreset: (pace: 'quick' | 'full') => void;
  startNewTournament: (configuredTeams: { name: string; color: string }[], mode: GameMode, startScreen?: GameScreen) => void;
  resetScores: () => void;
  restartGame: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

function loadContentPack(): GameContentPack {
  try {
    const raw = localStorage.getItem(STORAGE_CONTENT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as GameContentPack;
      if (parsed?.round1?.length && parsed?.round2?.length && parsed?.round3?.length && parsed?.round4?.length && parsed?.finalBoss) {
        return parsed;
      }
    }
  } catch {
    // ignore invalid JSON
  }
  return DEFAULT_CONTENT_PACK;
}

function buildDefaultState(pack: GameContentPack): PersistedGameState {
  const settings = DEFAULT_SETTINGS;
  return {
    screen: 'home',
    lastGameScreen: 'round1',
    teams: makeInitialTeams(3, 'teams', settings.lifelinesPerTeam),
    activeTeamIndex: 0,
    settings,
    r1Order: shuffledIndices(pack.round1.length, false),
    r2Order: shuffledIndices(pack.round2.length, true).slice(0, settings.round2QuestionCount),
    r3Order: shuffledIndices(pack.round3.length, false),
    r4Order: shuffledIndices(pack.round4.length, false),
    r1Index: 0,
    r2Index: 0,
    r3Index: 0,
    r4Index: 0,
    doubleSpotlightId: pack.round2[2]?.id ?? pack.round1[1]?.id ?? null,
    activityLog: [],
    hasActiveSession: false,
    roundIntroDismissed: {},
  };
}

function loadInitialState(pack: GameContentPack): PersistedGameState {
  try {
    const raw = localStorage.getItem(STORAGE_STATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedGameState;
      if (parsed && Array.isArray(parsed.teams) && parsed.teams.length > 0) {
        return {
          ...buildDefaultState(pack),
          ...parsed,
          settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
        };
      }
    }
  } catch {
    // ignore corrupted local storage
  }
  return buildDefaultState(pack);
}

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [contentPack, setContentPack] = useState<GameContentPack>(() => loadContentPack());
  const [state, setState] = useState<PersistedGameState>(() => loadInitialState(contentPack));
  const [timeLeft, setTimeLeft] = useState<number>(DEFAULT_SETTINGS.round1Duration);
  const [timerDuration, setTimerDuration] = useState<number>(DEFAULT_SETTINGS.round1Duration);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [organizerRevealCounter, setOrganizerRevealCounter] = useState<number>(0);
  const [organizerPanelOpen, setOrganizerPanelOpen] = useState<boolean>(false);

  const lastTickSecond = useRef<number | null>(null);

  useEffect(() => {
    soundEngine.setEnabled(state.settings.soundEnabled);
  }, [state.settings.soundEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CONTENT_KEY, JSON.stringify(contentPack));
    } catch {
      // ignore storage quota errors
    }
  }, [contentPack]);

  // Timer tick engine
  useEffect(() => {
    if (!isTimerRunning || isPaused) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          soundEngine.playTimeUp();
          return 0;
        }
        const next = prev - 1;
        if (next <= 7 && next > 0 && lastTickSecond.current !== next) {
          lastTickSecond.current = next;
          soundEngine.playTick();
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isTimerRunning, isPaused]);

  const setScreen = useCallback((screen: GameScreen) => {
    const isRound = ['round1', 'round2', 'round3', 'round4', 'final_boss'].includes(screen);
    setState((prev) => ({
      ...prev,
      screen,
      lastGameScreen: isRound ? screen : prev.lastGameScreen,
      hasActiveSession: prev.hasActiveSession || isRound,
    }));
  }, []);

  const setActiveTeamIndex = useCallback((index: number) => {
    setState((prev) => ({
      ...prev,
      activeTeamIndex: Math.max(0, Math.min(index, prev.teams.length - 1)),
    }));
  }, []);

  const advanceTurn = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeTeamIndex: prev.teams.length > 1 ? (prev.activeTeamIndex + 1) % prev.teams.length : 0,
    }));
  }, []);

  const setTeamCount = useCallback((count: number) => {
    const safeCount = Math.max(1, Math.min(4, count));
    setState((prev) => {
      const nextTeams: Team[] = Array.from({ length: safeCount }, (_, i) => {
        if (prev.teams[i]) return prev.teams[i];
        return makeInitialTeams(4, 'teams', prev.settings.lifelinesPerTeam)[i];
      });
      return {
        ...prev,
        teams: nextTeams,
        activeTeamIndex: Math.min(prev.activeTeamIndex, nextTeams.length - 1),
        settings: {
          ...prev.settings,
          mode: safeCount === 1 ? 'individual' : 'teams',
        },
      };
    });
  }, []);

  const renameTeam = useCallback((teamId: string, name: string) => {
    setState((prev) => ({
      ...prev,
      teams: prev.teams.map((t) => (t.id === teamId ? { ...t, name } : t)),
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<GameSettings>) => {
    setState((prev) => {
      const nextSettings = { ...prev.settings, ...patch };
      let nextR1Order = prev.r1Order;
      let nextR2Order = prev.r2Order;
      let nextR3Order = prev.r3Order;
      let nextR1Idx = prev.r1Index;
      let nextR2Idx = prev.r2Index;
      let nextR3Idx = prev.r3Index;

      if (patch.round1QuestionCount !== undefined || patch.randomizeQuestions !== undefined) {
        const pool1 = shuffledIndices(contentPack.round1.length, nextSettings.randomizeQuestions);
        nextR1Order = pool1.slice(0, Math.min(nextSettings.round1QuestionCount, contentPack.round1.length));
        nextR1Idx = Math.min(prev.r1Index, Math.max(0, nextR1Order.length - 1));
      }
      if (patch.round2QuestionCount !== undefined || patch.randomizeQuestions !== undefined) {
        const pool2 = shuffledIndices(contentPack.round2.length, nextSettings.randomizeQuestions);
        nextR2Order = pool2.slice(0, Math.min(nextSettings.round2QuestionCount, contentPack.round2.length));
        nextR2Idx = Math.min(prev.r2Index, Math.max(0, nextR2Order.length - 1));
      }
      if (patch.round3QuestionCount !== undefined || patch.randomizeQuestions !== undefined) {
        const pool3 = shuffledIndices(contentPack.round3.length, nextSettings.randomizeQuestions);
        nextR3Order = pool3.slice(0, Math.min(nextSettings.round3QuestionCount, contentPack.round3.length));
        nextR3Idx = Math.min(prev.r3Index, Math.max(0, nextR3Order.length - 1));
      }
      return {
        ...prev,
        settings: nextSettings,
        r1Order: nextR1Order,
        r2Order: nextR2Order,
        r3Order: nextR3Order,
        r1Index: nextR1Idx,
        r2Index: nextR2Idx,
        r3Index: nextR3Idx,
      };
    });
  }, [contentPack.round1.length, contentPack.round2.length, contentPack.round3.length]);

  const applyTournamentPreset = useCallback(
    (pace: 'quick' | 'full') => {
      const counts = pace === 'quick' ? 3 : 6;
      updateSettings({
        tournamentPace: pace,
        round1QuestionCount: Math.min(counts, contentPack.round1.length),
        round2QuestionCount: Math.min(counts, contentPack.round2.length),
        round3QuestionCount: Math.min(counts, contentPack.round3.length),
      });
    },
    [contentPack.round1.length, contentPack.round2.length, contentPack.round3.length, updateSettings]
  );

  const updateContentPack = useCallback((pack: GameContentPack) => {
    setContentPack(pack);
    setState((prev) => ({
      ...prev,
      r1Order: shuffledIndices(pack.round1.length, false).slice(
        0,
        Math.min(prev.settings.round1QuestionCount, pack.round1.length)
      ),
      r2Order: shuffledIndices(pack.round2.length, prev.settings.randomizeQuestions).slice(
        0,
        Math.min(prev.settings.round2QuestionCount, pack.round2.length)
      ),
      r3Order: shuffledIndices(pack.round3.length, false).slice(
        0,
        Math.min(prev.settings.round3QuestionCount, pack.round3.length)
      ),
      r4Order: shuffledIndices(pack.round4.length, false),
      r1Index: 0,
      r2Index: 0,
      r3Index: 0,
      r4Index: 0,
    }));
  }, []);

  const resetContentPack = useCallback(() => {
    updateContentPack(DEFAULT_CONTENT_PACK);
  }, [updateContentPack]);

  const setRoundIndex = useCallback((round: 1 | 2 | 3 | 4, idx: number) => {
    setState((prev) => {
      const key = `r${round}Index` as const;
      const orderKey = `r${round}Order` as const;
      const maxLen = prev[orderKey].length;
      const safeIdx = Math.max(0, Math.min(idx, Math.max(0, maxLen - 1)));
      return { ...prev, [key]: safeIdx };
    });
  }, []);

  const reshuffleRound = useCallback(
    (round: 1 | 2 | 3 | 4) => {
      setState((prev) => {
        if (round === 1) {
          return {
            ...prev,
            r1Order: shuffledIndices(contentPack.round1.length, true).slice(
              0,
              Math.min(prev.settings.round1QuestionCount, contentPack.round1.length)
            ),
            r1Index: 0,
          };
        }
        if (round === 2) {
          return {
            ...prev,
            r2Order: shuffledIndices(contentPack.round2.length, true).slice(
              0,
              Math.min(prev.settings.round2QuestionCount, contentPack.round2.length)
            ),
            r2Index: 0,
          };
        }
        if (round === 3) {
          return {
            ...prev,
            r3Order: shuffledIndices(contentPack.round3.length, true).slice(
              0,
              Math.min(prev.settings.round3QuestionCount, contentPack.round3.length)
            ),
            r3Index: 0,
          };
        }
        return { ...prev, r4Order: shuffledIndices(contentPack.round4.length, true), r4Index: 0 };
      });
    },
    [contentPack]
  );

  const startTimer = useCallback((duration: number) => {
    lastTickSecond.current = null;
    setTimerDuration(duration);
    setTimeLeft(duration);
    setIsPaused(false);
    setIsTimerRunning(true);
  }, []);

  const pauseGame = useCallback(() => setIsPaused(true), []);
  const resumeGame = useCallback(() => setIsPaused(false), []);
  const stopTimer = useCallback(() => setIsTimerRunning(false), []);

  const resetTimer = useCallback(
    (newDuration?: number) => {
      const target = newDuration ?? timerDuration;
      lastTickSecond.current = null;
      setTimerDuration(target);
      setTimeLeft(target);
      setIsPaused(false);
      setIsTimerRunning(true);
    },
    [timerDuration]
  );

  const addTimerSeconds = useCallback((delta: number) => {
    setTimeLeft((prev) => {
      const next = Math.max(0, prev + delta);
      if (next > 0 && delta > 0) {
        setIsTimerRunning(true);
        setIsPaused(false);
      }
      return next;
    });
    setTimerDuration((prev) => Math.max(prev, prev + delta));
  }, []);

  const isChallengeDoublePoints = useCallback(
    (challengeId: string) => Boolean(state.doubleSpotlightId && state.doubleSpotlightId === challengeId),
    [state.doubleSpotlightId]
  );

  const toggleDoubleSpotlight = useCallback((challengeId: string) => {
    setState((prev) => ({
      ...prev,
      doubleSpotlightId: prev.doubleSpotlightId === challengeId ? null : challengeId,
    }));
  }, []);

  const pickRandomDoubleSpotlight = useCallback(() => {
    const candidates = [
      ...contentPack.round1.map((q) => q.id),
      ...contentPack.round2.map((q) => q.id),
      ...contentPack.round3.map((q) => q.id),
    ];
    if (!candidates.length) return;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    setState((prev) => ({ ...prev, doubleSpotlightId: chosen }));
    soundEngine.playDoublePoints();
  }, [contentPack]);

  const triggerOrganizerReveal = useCallback(() => {
    setOrganizerRevealCounter((c) => c + 1);
  }, []);

  const isRoundIntroActive = useCallback(
    (roundKey: string) => !state.roundIntroDismissed?.[roundKey],
    [state.roundIntroDismissed]
  );

  const dismissRoundIntro = useCallback((roundKey: string) => {
    setState((prev) => ({
      ...prev,
      roundIntroDismissed: { ...(prev.roundIntroDismissed || {}), [roundKey]: true },
    }));
  }, []);

  const showRoundIntro = useCallback((roundKey: string) => {
    setState((prev) => ({
      ...prev,
      roundIntroDismissed: { ...(prev.roundIntroDismissed || {}), [roundKey]: false },
    }));
  }, []);

  const awardPoints = useCallback(
    ({
      teamId,
      basePoints,
      breakdownKey,
      isCorrect,
      roundLabel,
      decisionLabel,
      challengeId,
      skipStreak = false,
      partialCredit = false,
    }: {
      teamId: string;
      basePoints: number;
      breakdownKey: keyof Team['breakdown'];
      isCorrect: boolean;
      roundLabel: string;
      decisionLabel: string;
      challengeId?: string;
      skipStreak?: boolean;
      partialCredit?: boolean;
    }) => {
      const wasDouble = Boolean(challengeId && state.doubleSpotlightId === challengeId);
      const mult = wasDouble ? state.settings.doublePointsMultiplier : 1;
      const effectiveBase = isCorrect || partialCredit ? basePoints * mult : 0;

      let computedStreakBonus = 0;
      let resolvedTotal = effectiveBase;

      setState((prev) => {
        const targetTeam = prev.teams.find((t) => t.id === teamId);
        if (!targetTeam) return prev;

        const nextStreak = skipStreak ? targetTeam.streak : isCorrect ? targetTeam.streak + 1 : 0;
        const streakBonusAwarded =
          !skipStreak && isCorrect && nextStreak >= 2 ? prev.settings.streakBonus : 0;

        computedStreakBonus = streakBonusAwarded;
        resolvedTotal = effectiveBase + streakBonusAwarded;

        const updatedTeams = prev.teams.map((t) => {
          if (t.id !== teamId) return t;
          const nextScore = Math.max(0, t.score + resolvedTotal);
          const isBest = resolvedTotal > t.bestDecisionPoints && (isCorrect || partialCredit);
          return {
            ...t,
            score: nextScore,
            streak: nextStreak,
            maxStreak: Math.max(t.maxStreak, nextStreak),
            correctCount: t.correctCount + (isCorrect && !skipStreak ? 1 : 0),
            attemptCount: t.attemptCount + (!skipStreak ? 1 : 0),
            bestDecision: isBest ? decisionLabel : t.bestDecision,
            bestDecisionPoints: isBest ? resolvedTotal : t.bestDecisionPoints,
            breakdown: {
              ...t.breakdown,
              [breakdownKey]: t.breakdown[breakdownKey] + resolvedTotal,
            },
          };
        });

        const logEntry: ActivityLogEntry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          teamName: targetTeam.name,
          roundLabel,
          detail: `${decisionLabel}${wasDouble && isCorrect ? ' (2× Double Points!)' : ''}${
            streakBonusAwarded > 0 ? ` (+${streakBonusAwarded} streak)` : ''
          }`,
          delta: resolvedTotal,
        };

        return {
          ...prev,
          teams: updatedTeams,
          activityLog: [logEntry, ...prev.activityLog].slice(0, 60),
        };
      });

      return { awarded: resolvedTotal, streakBonusAwarded: computedStreakBonus, wasDouble };
    },
    [state.doubleSpotlightId, state.settings.doublePointsMultiplier]
  );

  const deductHintPenalty = useCallback((teamId: string, roundLabel: string) => {
    let penalty = 0;
    setState((prev) => {
      penalty = prev.settings.hintPenalty;
      const target = prev.teams.find((t) => t.id === teamId);
      if (!target) return prev;
      const updatedTeams = prev.teams.map((t) =>
        t.id === teamId
          ? {
              ...t,
              score: Math.max(0, t.score - penalty),
              hintsUsed: t.hintsUsed + 1,
            }
          : t
      );
      const entry: ActivityLogEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        teamName: target.name,
        roundLabel,
        detail: 'Pharmacist Hint requested',
        delta: -penalty,
      };
      return {
        ...prev,
        teams: updatedTeams,
        activityLog: [entry, ...prev.activityLog].slice(0, 60),
      };
    });
    return penalty;
  }, []);

  const consumeLifeline = useCallback((teamId: string, roundLabel: string) => {
    const team = state.teams.find((t) => t.id === teamId);
    if (!team || team.lifelinesRemaining <= 0) return false;
    setState((prev) => {
      const target = prev.teams.find((t) => t.id === teamId);
      if (!target || target.lifelinesRemaining <= 0) return prev;
      const entry: ActivityLogEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        teamName: target.name,
        roundLabel,
        detail: 'Used Pharmacist 50/50 Lifeline',
        delta: 0,
      };
      return {
        ...prev,
        teams: prev.teams.map((t) =>
          t.id === teamId ? { ...t, lifelinesRemaining: t.lifelinesRemaining - 1 } : t
        ),
        activityLog: [entry, ...prev.activityLog].slice(0, 60),
      };
    });
    return true;
  }, [state.teams]);

  const adjustTeamScore = useCallback((teamId: string, delta: number, reason: string) => {
    setState((prev) => {
      const target = prev.teams.find((t) => t.id === teamId);
      if (!target) return prev;
      const entry: ActivityLogEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        teamName: target.name,
        roundLabel: 'Organizer Adjustment',
        detail: reason,
        delta,
      };
      return {
        ...prev,
        teams: prev.teams.map((t) =>
          t.id === teamId ? { ...t, score: Math.max(0, t.score + delta) } : t
        ),
        activityLog: [entry, ...prev.activityLog].slice(0, 60),
      };
    });
  }, []);

  const startNewTournament = useCallback(
    (
      configuredTeams: { name: string; color: string }[],
      mode: GameMode,
      startScreen: GameScreen = 'round1'
    ) => {
      setState((prev) => {
        const cleanTeams: Team[] = configuredTeams.map((ct, idx) => ({
          id: `team-${idx + 1}`,
          name: ct.name.trim() || (mode === 'individual' ? 'Clinical Pharmacist' : `Team ${idx + 1}`),
          color: ct.color,
          score: 0,
          streak: 0,
          maxStreak: 0,
          correctCount: 0,
          attemptCount: 0,
          hintsUsed: 0,
          lifelinesRemaining: prev.settings.lifelinesPerTeam,
          bestDecision: 'Awaiting first clinical challenge',
          bestDecisionPoints: 0,
          breakdown: {
            round1: 0,
            round2: 0,
            round3: 0,
            round4Decision: 0,
            round4Reasoning: 0,
            finalBoss: 0,
          },
        }));

        const r1Order = shuffledIndices(contentPack.round1.length, prev.settings.randomizeQuestions).slice(
          0,
          Math.min(prev.settings.round1QuestionCount, contentPack.round1.length)
        );
        const r2Order = shuffledIndices(contentPack.round2.length, prev.settings.randomizeQuestions).slice(
          0,
          Math.min(prev.settings.round2QuestionCount, contentPack.round2.length)
        );
        const r3Order = shuffledIndices(contentPack.round3.length, prev.settings.randomizeQuestions).slice(
          0,
          Math.min(prev.settings.round3QuestionCount, contentPack.round3.length)
        );
        const r4Order = shuffledIndices(contentPack.round4.length, false); // keep Cases 01-04 in clean narrative sequence

        const doubleCandidates = [
          ...r1Order.map((idx) => contentPack.round1[idx].id),
          ...r2Order.map((idx) => contentPack.round2[idx].id),
          ...r3Order.map((idx) => contentPack.round3[idx].id),
        ];
        const randomDouble =
          doubleCandidates.length > 0
            ? doubleCandidates[Math.floor(Math.random() * doubleCandidates.length)]
            : null;

        return {
          ...prev,
          screen: startScreen,
          lastGameScreen: startScreen,
          teams: cleanTeams,
          activeTeamIndex: 0,
          settings: { ...prev.settings, mode },
          r1Order,
          r2Order,
          r3Order,
          r4Order,
          r1Index: 0,
          r2Index: 0,
          r3Index: 0,
          r4Index: 0,
          doubleSpotlightId: randomDouble,
          activityLog: [],
          hasActiveSession: true,
          roundIntroDismissed: {},
        };
      });
    },
    [contentPack]
  );

  const resetScores = useCallback(() => {
    setState((prev) => ({
      ...prev,
      teams: prev.teams.map((t) => ({
        ...t,
        score: 0,
        streak: 0,
        maxStreak: 0,
        correctCount: 0,
        attemptCount: 0,
        hintsUsed: 0,
        lifelinesRemaining: prev.settings.lifelinesPerTeam,
        bestDecision: 'Awaiting first clinical challenge',
        bestDecisionPoints: 0,
        breakdown: {
          round1: 0,
          round2: 0,
          round3: 0,
          round4Decision: 0,
          round4Reasoning: 0,
          finalBoss: 0,
        },
      })),
      activityLog: [],
    }));
  }, []);

  const restartGame = useCallback(() => {
    setIsTimerRunning(false);
    setIsPaused(false);
    setState((prev) => ({
      ...prev,
      screen: 'setup',
      r1Index: 0,
      r2Index: 0,
      r3Index: 0,
      r4Index: 0,
      activeTeamIndex: 0,
      hasActiveSession: false,
      roundIntroDismissed: {},
      teams: prev.teams.map((t) => ({
        ...t,
        score: 0,
        streak: 0,
        maxStreak: 0,
        correctCount: 0,
        attemptCount: 0,
        hintsUsed: 0,
        lifelinesRemaining: prev.settings.lifelinesPerTeam,
        bestDecision: 'Awaiting first clinical challenge',
        bestDecisionPoints: 0,
        breakdown: {
          round1: 0,
          round2: 0,
          round3: 0,
          round4Decision: 0,
          round4Reasoning: 0,
          finalBoss: 0,
        },
      })),
      activityLog: [],
    }));
  }, []);

  const activeTeam = useMemo(
    () => state.teams[state.activeTeamIndex] ?? state.teams[0],
    [state.teams, state.activeTeamIndex]
  );

  const value: GameContextValue = {
    screen: state.screen,
    lastGameScreen: state.lastGameScreen,
    setScreen,
    teams: state.teams,
    activeTeam,
    activeTeamIndex: state.activeTeamIndex,
    setActiveTeamIndex,
    advanceTurn,
    setTeamCount,
    renameTeam,
    settings: state.settings,
    updateSettings,
    contentPack,
    updateContentPack,
    resetContentPack,
    r1Order: state.r1Order,
    r2Order: state.r2Order,
    r3Order: state.r3Order,
    r4Order: state.r4Order,
    r1Index: state.r1Index,
    r2Index: state.r2Index,
    r3Index: state.r3Index,
    r4Index: state.r4Index,
    setRoundIndex,
    reshuffleRound,
    timeLeft,
    timerDuration,
    isPaused,
    isTimerRunning,
    startTimer,
    pauseGame,
    resumeGame,
    resetTimer,
    addTimerSeconds,
    stopTimer,
    doubleSpotlightId: state.doubleSpotlightId,
    isChallengeDoublePoints,
    toggleDoubleSpotlight,
    pickRandomDoubleSpotlight,
    organizerRevealCounter,
    triggerOrganizerReveal,
    organizerPanelOpen,
    setOrganizerPanelOpen,
    isRoundIntroActive,
    dismissRoundIntro,
    showRoundIntro,
    activityLog: state.activityLog,
    hasActiveSession: state.hasActiveSession,
    awardPoints,
    deductHintPenalty,
    consumeLifeline,
    adjustTeamScore,
    applyTournamentPreset,
    startNewTournament,
    resetScores,
    restartGame,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
