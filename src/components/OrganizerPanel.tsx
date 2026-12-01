import React, { useEffect, useState } from 'react';
import {
  Award,
  ClipboardCheck,
  Download,
  Eye,
  EyeOff,
  FileJson,
  Languages,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Timer,
  Trophy,
  Unlock,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { PRODUCTS_DATA } from '../data/botanicalData';
import { useGame } from '../context/GameContext';
import { GameContentPack, GameScreen } from '../types/game';
import { soundEngine } from '../utils/sound';
import { useUi, useTeamName } from '../i18n/useUi';

type PanelTab = 'live' | 'judge_rubric' | 'teams_rules' | 'answer_key' | 'content_json';

export const OrganizerPanel: React.FC = () => {
  const {
    organizerPanelOpen,
    setOrganizerPanelOpen,
    screen,
    setScreen,
    teams,
    activeTeamIndex,
    setActiveTeamIndex,
    setTeamCount,
    renameTeam,
    adjustTeamScore,
    awardPoints,
    settings,
    updateSettings,
    applyTournamentPreset,
    contentPack,
    updateContentPack,
    resetContentPack,
    r1Order,
    r2Order,
    r3Order,
    r4Order,
    r1Index,
    r2Index,
    r3Index,
    r4Index,
    setRoundIndex,
    reshuffleRound,
    isPaused,
    pauseGame,
    resumeGame,
    resetTimer,
    addTimerSeconds,
    timeLeft,
    pickRandomDoubleSpotlight,
    doubleSpotlightId,
    triggerOrganizerReveal,
    showRoundIntro,
    resetScores,
    restartGame } = useGame();
  const ui = useUi();
  const teamName = useTeamName();

  const [tab, setTab] = useState<PanelTab>('live');
  const [keyUnlocked, setKeyUnlocked] = useState(false);
  const [jsonDraft, setJsonDraft] = useState('');
  const [jsonStatus, setJsonStatus] = useState<string | null>(null);

  // Judge Rubric State
  const [rubricTeamId, setRubricTeamId] = useState<string>(teams[activeTeamIndex]?.id ?? teams[0]?.id ?? 'team-1');
  const [rubricCaseLabel, setRubricCaseLabel] = useState<string>('Round 04 Oral Defense');
  const [rubricSafety, setRubricSafety] = useState<number>(5);
  const [rubricPharm, setRubricPharm] = useState<number>(5);
  const [rubricEvidence, setRubricEvidence] = useState<number>(3);
  const [rubricComm, setRubricComm] = useState<number>(4);
  const [rubricNote, setRubricNote] = useState<string>('');
  const [rubricAwardedMsg, setRubricAwardedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (teams[activeTeamIndex]) {
      setRubricTeamId(teams[activeTeamIndex].id);
    }
  }, [activeTeamIndex, teams]);

  useEffect(() => {
    if (tab === 'content_json') {
      setJsonDraft(JSON.stringify(contentPack, null, 2));
      setJsonStatus(null);
    }
  }, [tab, contentPack]);

  if (!organizerPanelOpen) return null;

  const handleSkipQuestion = () => {
    soundEngine.playClick();
    if (screen === 'round1') {
      if (r1Index + 1 < r1Order.length) setRoundIndex(1, r1Index + 1);
      else setScreen('round2');
    } else if (screen === 'round2') {
      if (r2Index + 1 < r2Order.length) setRoundIndex(2, r2Index + 1);
      else setScreen('round3');
    } else if (screen === 'round3') {
      if (r3Index + 1 < r3Order.length) setRoundIndex(3, r3Index + 1);
      else setScreen('round4');
    } else if (screen === 'round4') {
      if (r4Index + 1 < r4Order.length) setRoundIndex(4, r4Index + 1);
      else setScreen('final_boss');
    } else if (screen === 'final_boss') {
      setScreen('winner');
    }
  };

  const applyJsonImport = () => {
    try {
      const parsed = JSON.parse(jsonDraft) as GameContentPack;
      if (
        !Array.isArray(parsed.round1) ||
        !Array.isArray(parsed.round2) ||
        !Array.isArray(parsed.round3) ||
        !Array.isArray(parsed.round4) ||
        !parsed.finalBoss
      ) {
        setJsonStatus('Invalid structure: must include round1, round2, round3, round4, and finalBoss.');
        return;
      }
      updateContentPack(parsed);
      setJsonStatus('Content pack updated & persisted to local storage!');
      soundEngine.playCorrect();
    } catch (err) {
      setJsonStatus(`JSON syntax error: ${(err as Error).message}`);
    }
  };

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(contentPack, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mystery-remedy-questions-cases.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Current active question key (shown ONLY inside unlocked Moderator tab!)
  const renderCurrentAnswerKey = () => {
    if (screen === 'round1') {
      const q = contentPack.round1[r1Order[r1Index] ?? 0];
      if (!q) return null;
      return (
        <div className="space-y-2 text-xs">
          <div className="font-bold text-[#F0D472]">{q.title}</div>
          <div>
            <strong>{ui("Safest Product:")}</strong> {PRODUCTS_DATA[q.correctProductId].code}.{' '}
            {PRODUCTS_DATA[q.correctProductId].shortName}
          </div>
          <p className="text-[#F5EBD1]/85">{q.reasoning}</p>
        </div>
      );
    }
    if (screen === 'round2') {
      const q = contentPack.round2[r2Order[r2Index] ?? 0];
      if (!q) return null;
      return (
        <div className="space-y-2 text-xs">
          <div className="font-bold text-[#F0D472]">{q.topicTag}</div>
          <div>
            <strong>{ui("Correct Option:")}</strong> {String.fromCharCode(65 + q.correctIndex)} —{' '}
            {q.options[q.correctIndex]}
          </div>
          <p className="text-[#F5EBD1]/85">{q.explanation}</p>
        </div>
      );
    }
    if (screen === 'round3') {
      const q = contentPack.round3[r3Order[r3Index] ?? 0];
      if (!q) return null;
      return (
        <div className="space-y-2 text-xs">
          <div className="font-bold text-[#F0D472]">
            {q.caseCode} — {q.title}
          </div>
          <div>
            <strong>1. Product:</strong> {PRODUCTS_DATA[q.correctProductId].shortName}
          </div>
          <div>
            <strong>2. Interacting Drug:</strong> {q.medicationOptions[q.correctMedicationIndex]}
          </div>
          <div>
            <strong>3. Consequence:</strong>{' '}
            {q.consequenceOptions[q.correctConsequenceIndex]?.label}
          </div>
          <div>
            <strong>4. Safest Action:</strong> {q.responseOptions[q.correctResponseIndex]}
          </div>
        </div>
      );
    }
    if (screen === 'round4') {
      const c = contentPack.round4[r4Order[r4Index] ?? 0];
      if (!c) return null;
      return (
        <div className="space-y-2 text-xs">
          <div className="font-bold text-[#F0D472]">
            {c.caseNumber} — {c.title}
          </div>
          <div>
            <strong>{ui("Verdict:")}</strong> {c.clinicalReveal.verdictBadge}
          </div>
          <p className="text-[#F5EBD1]/90">{c.clinicalReveal.correctAnswerSummary}</p>
          <div className="rounded bg-[#011A16] p-2 text-amber-200">
            <strong>{ui("Warning:")}</strong> {c.clinicalReveal.safetyWarning}
          </div>
        </div>
      );
    }
    if (screen === 'final_boss') {
      const b = contentPack.finalBoss;
      return (
        <div className="space-y-2 text-xs">
          <div className="font-bold text-[#F0D472]">{b.title}</div>
          <div>
            <strong>{ui("Final Decision:")}</strong> {b.finalDecisionOptions[b.correctFinalDecisionIndex]}
          </div>
          <p className="text-[#F5EBD1]/85">{b.masterExplanation}</p>
        </div>
      );
    }
    return (
      <div className="text-xs text-[#F5EBD1]/70">
        {ui("Navigate to Round 01–04 or Final Boss to inspect the active question’s answer key.")}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="emerald-card flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-[#D4AF37]/50">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#D4AF37]/30 bg-[#011A16]/95 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="h-5 w-5 text-[#D4AF37]" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#F5EBD1]">
                {ui("Organizer Control Panel")}
              </h2>
              <p className="text-[11px] text-[#F5EBD1]/65">
                {ui("Live Event Host Controls • Projector-Safe Answer Key Lock")}
              </p>
            </div>
          </div>
          <button
            onClick={() => setOrganizerPanelOpen(false)}
            className="rounded-lg border border-[#D4AF37]/35 bg-[#063D32] p-2 text-[#F5EBD1] hover:border-[#D4AF37]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-[#D4AF37]/25 bg-[#011A16]/75 px-4 py-2">
          {[
            { id: 'live', label: ui('Live Show'), icon: Play },
            { id: 'judge_rubric', label: ui('Judge Rubric'), icon: ClipboardCheck },
            { id: 'teams_rules', label: ui('Teams & Rules'), icon: Users },
            { id: 'answer_key', label: ui('Moderator Key'), icon: keyUnlocked ? Unlock : Lock },
            { id: 'content_json', label: ui('Questions JSON'), icon: FileJson },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id as PanelTab)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  tab === t.id
                    ? 'bg-[#D4AF37] text-[#011A16]'
                    : 'text-[#F5EBD1]/75 hover:bg-[#063D32]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {tab === 'live' && (
            <>
              {/* Timer & Flow Control */}
              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                    <Timer className="h-4 w-4" />
                    {ui('Timer & Stage Control')} ({timeLeft}{ui('s left')})
                  </span>
                  <span className="rounded bg-[#063D32] px-2 py-0.5 text-[10px] font-bold text-[#F0D472] uppercase">
                    {isPaused ? ui('PAUSED') : ui('ACTIVE')}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => (isPaused ? resumeGame() : pauseGame())}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37] bg-[#D4AF37] px-3.5 py-2 text-xs font-bold text-[#011A16]"
                  >
                    {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                    {isPaused ? ui('Resume Game') : ui('Pause Game')}
                  </button>
                  <button
                    onClick={() => addTimerSeconds(15)}
                    className="rounded-lg border border-[#D4AF37]/40 bg-[#063D32] px-3 py-2 text-xs font-bold text-[#F5EBD1] hover:border-[#D4AF37]"
                  >
                    +15s
                  </button>
                  <button
                    onClick={() => addTimerSeconds(-10)}
                    className="rounded-lg border border-[#D4AF37]/40 bg-[#063D32] px-3 py-2 text-xs font-bold text-[#F5EBD1] hover:border-[#D4AF37]"
                  >
                    -10s
                  </button>
                  <button
                    onClick={() => resetTimer()}
                    className="rounded-lg border border-[#D4AF37]/40 bg-[#063D32] px-3 py-2 text-xs font-bold text-[#F5EBD1] hover:border-[#D4AF37]"
                  >
                    {ui("Reset Timer")}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2 border-t border-[#D4AF37]/20 pt-3">
                  <button
                    onClick={() => {
                      triggerOrganizerReveal();
                      setOrganizerPanelOpen(false);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-950/60 px-3.5 py-2 text-xs font-bold text-amber-200 hover:bg-amber-900"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {ui("Reveal Active Answer")}
                  </button>

                  <button
                    onClick={handleSkipQuestion}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/45 bg-[#063D32] px-3.5 py-2 text-xs font-bold text-[#F0D472] hover:border-[#D4AF37]"
                  >
                    <SkipForward className="h-3.5 w-3.5" />
                    {ui("Skip Question")}
                  </button>

                  <button
                    onClick={pickRandomDoubleSpotlight}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/45 bg-[#063D32] px-3.5 py-2 text-xs font-bold text-[#F0D472] hover:border-[#D4AF37]"
                    title={`Current 2× spotlight ID: ${doubleSpotlightId ?? 'None'}`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {ui("Randomize 2× Round")}
                  </button>
                </div>
              </div>

              {/* Screen / Round Navigation */}
              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-4">
                <div className="mb-3 text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                  {ui("Navigate Between Screens & Rounds")}
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {(
                    [
                      ['home', ui('Home Screen')],
                      ['setup', ui('Team Setup')],
                      ['plants', ui('Meet The Plants')],
                      ['round1', ui('Round 01: Identify')],
                      ['round2', ui('Round 02: Danger')],
                      ['round3', ui('Round 03: Detective')],
                      ['round4', ui('Round 04: Cases')],
                      ['final_boss', ui('Final Boss')],
                      ['leaderboard', ui('Leaderboard')],
                    ] as [GameScreen, string][]
                  ).map(([scr, label]) => (
                    <button
                      key={scr}
                      onClick={() => {
                        soundEngine.playClick();
                        setScreen(scr);
                      }}
                      className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                        screen === scr
                          ? 'border-[#D4AF37] bg-[#D4AF37] text-[#011A16]'
                          : 'border-[#D4AF37]/25 bg-[#063D32]/50 text-[#F5EBD1]/85 hover:border-[#D4AF37]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {/* Random Draw Triggers & Round Intros + Bilingual */}
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#D4AF37]/20 pt-3">
                  <span className="text-[11px] font-bold text-[#F5EBD1]/70">{ui("Random Draw:")}</span>
                  {([1, 2, 3] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        reshuffleRound(r);
                        soundEngine.playReveal();
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/35 bg-[#063D32] px-2.5 py-1 text-[11px] font-bold text-[#F0D472] hover:border-[#D4AF37]"
                    >
                      <Shuffle className="h-3 w-3" />
                      {ui('Shuffle')} R{r}
                    </button>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#D4AF37]/20 pt-3">
                  <button
                    onClick={() => {
                      const map: Record<string, string> = {
                        round1: 'round1',
                        round2: 'round2',
                        round3: 'round3',
                        round4: 'round4',
                        final_boss: 'final_boss',
                      };
                      const key = map[screen];
                      if (key) {
                        showRoundIntro(key);
                        setOrganizerPanelOpen(false);
                      }
                    }}
                    disabled={!['round1', 'round2', 'round3', 'round4', 'final_boss'].includes(screen)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/40 bg-[#063D32] px-3 py-1.5 text-[11px] font-bold text-[#F0D472] hover:border-[#D4AF37] disabled:opacity-40"
                  >
                    <RotateCcw className="h-3 w-3" />
                    {ui("Replay Current Round Intro")}
                  </button>

                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      updateSettings({ bilingualMode: !settings.bilingualMode });
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition ${
                      settings.bilingualMode
                        ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                        : 'border-[#D4AF37]/40 bg-[#063D32] text-[#F5EBD1]'
                    }`}
                  >
                    <Languages className="h-3.5 w-3.5" />
                    <span className="font-arabic">
                      Bilingual Mode: {settings.bilingualMode ? 'ON (EN+عربي)' : 'OFF (EN)'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Live Score Adjustment & Active Team Selector */}
              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                    {ui("Live Score Control & Active Team")}
                  </span>
                  <button
                    onClick={() => {
                      setScreen('leaderboard');
                      setOrganizerPanelOpen(false);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#F0D472] underline"
                  >
                    <Trophy className="h-3.5 w-3.5" /> {ui("Show Leaderboard")}
                  </button>
                </div>

                <div className="space-y-2.5">
                  {teams.map((t, idx) => (
                    <div
                      key={t.id}
                      className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3 ${
                        idx === activeTeamIndex
                          ? 'border-[#D4AF37] bg-[#063D32]/70'
                          : 'border-[#D4AF37]/20 bg-[#022B25]/60'
                      }`}
                    >
                      <button
                        onClick={() => setActiveTeamIndex(idx)}
                        className="flex items-center gap-2 text-left"
                      >
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: t.color }}
                        />
                        <span className="text-xs font-bold text-[#F5EBD1]">{teamName(t)}</span>
                        <span className="rounded bg-[#011A16] px-2 py-0.5 font-display text-xs font-bold text-[#F0D472]">
                          {t.score}
                        </span>
                      </button>

                      <div className="flex items-center gap-1">
                        {[-5, 5, 10, 20].map((delta) => (
                          <button
                            key={delta}
                            onClick={() =>
                              adjustTeamScore(
                                t.id,
                                delta,
                                delta > 0 ? `Host Bonus (+${delta})` : `Host Correction (${delta})`
                              )
                            }
                            className={`rounded border px-2 py-1 text-[11px] font-bold ${
                              delta > 0
                                ? 'border-emerald-400/40 bg-emerald-950/60 text-emerald-200 hover:bg-emerald-900'
                                : 'border-red-400/40 bg-red-950/60 text-red-200 hover:bg-red-900'
                            }`}
                          >
                            {delta > 0 ? `+${delta}` : delta}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Winner & Reset Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-4">
                <button
                  onClick={() => {
                    soundEngine.playVictory();
                    setScreen('winner');
                    setOrganizerPanelOpen(false);
                  }}
                  className="gold-shimmer-btn inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold uppercase"
                >
                  <Award className="h-4 w-4" />
                  {ui("Trigger Final Winner Screen")}
                </button>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      resetScores();
                      soundEngine.playClick();
                    }}
                    className="rounded-lg border border-amber-400/45 bg-amber-950/50 px-3 py-2 text-xs font-bold text-amber-200 hover:bg-amber-900"
                  >
                    {ui("Reset Scores")}
                  </button>
                  <button
                    onClick={() => {
                      restartGame();
                      setOrganizerPanelOpen(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-400/50 bg-red-950/60 px-3 py-2 text-xs font-bold text-red-200 hover:bg-red-900"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {ui("Restart Game")}
                  </button>
                </div>
              </div>
            </>
          )}

          {tab === 'judge_rubric' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#D4AF37]/35 bg-[#011A16]/85 p-4">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                    {ui("Live Judge Oral Defense Rubric (20 pts max)")}
                  </span>
                  <span className="rounded-full bg-[#D4AF37] px-2.5 py-0.5 font-display text-xs font-bold text-[#011A16]">
                    {rubricSafety + rubricPharm + rubricEvidence + rubricComm} / 20 pts
                  </span>
                </div>
                <p className="text-[11px] text-[#F5EBD1]/70">
                  {ui("Evaluate spoken clinical defenses during Round 04 Mystery Cases or the Final Boss")}
                  Polypharmacy Labyrinth and award points directly to the team&apos;s reasoning score.
                </p>

                {/* Target Team & Case Label */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs">
                    <span className="mb-1 block font-bold text-[#F0D472] uppercase text-[10px]">
                      {ui("Select Team to Score")}
                    </span>
                    <select
                      value={rubricTeamId}
                      onChange={(e) => {
                        setRubricTeamId(e.target.value);
                        setRubricAwardedMsg(null);
                      }}
                      className="w-full rounded-lg border border-[#D4AF37]/35 bg-[#022B25] px-3 py-2 text-xs font-semibold text-[#F5EBD1] outline-none focus:border-[#D4AF37]"
                    >
                      {teams.map((t) => (
                        <option key={t.id} value={t.id}>
                          {teamName(t)} ({t.score} ${ui('pts')})
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs">
                    <span className="mb-1 block font-bold text-[#F0D472] uppercase text-[10px]">
                      {ui("Case / Stage Label")}
                    </span>
                    <select
                      value={rubricCaseLabel}
                      onChange={(e) => setRubricCaseLabel(e.target.value)}
                      className="w-full rounded-lg border border-[#D4AF37]/35 bg-[#022B25] px-3 py-2 text-xs font-semibold text-[#F5EBD1] outline-none focus:border-[#D4AF37]"
                    >
                      <option value="Case 01 — Cruise Mystery">{ui("Case 01 — Cruise Mystery")}</option>
                      <option value="Case 02 — Flight Allergy">{ui("Case 02 — Flight Allergy")}</option>
                      <option value="Case 03 — GERD & Inhaler">{ui("Case 03 — GERD & Inhaler")}</option>
                      <option value="Case 04 — Breastfeeding & Infant">{ui("Case 04 — Breastfeeding & Infant")}</option>
                      <option value="Round 04 Oral Defense">{ui("Round 04 Oral Defense")}</option>
                      <option value="Final Boss Polypharmacy Defense">{ui("Final Boss Polypharmacy Defense")}</option>
                    </select>
                  </label>
                </div>

                {/* 4 Clinical Criteria Sliders / Score Pickers */}
                <div className="mt-4 space-y-3">
                  {[
                    {
                      label: '1. Safety-First Verdict & Contraindication Recognition',
                      desc: 'Refuses unsafe remedies (Hyoscyamus tea, infant oil) & rejects "natural = safe".',
                      max: 6,
                      val: rubricSafety,
                      setVal: setRubricSafety,
                    },
                    {
                      label: '2. Pharmacognosy, Route & Interaction Rigor',
                      desc: 'Separates inhalation vs. enteric-coated oral capsules & cites mechanisms accurately.',
                      max: 6,
                      val: rubricPharm,
                      setVal: setRubricPharm,
                    },
                    {
                      label: '3. Evidence Integrity (Source vs. Context)',
                      desc: 'Distinguishes established, theoretical, and potential interactions without fabricating.',
                      max: 4,
                      val: rubricEvidence,
                      setVal: setRubricEvidence,
                    },
                    {
                      label: '4. Patient Counseling & Communication Clarity',
                      desc: 'Addresses the patient question clearly, empathetically, and professionally (EN/AR).',
                      max: 4,
                      val: rubricComm,
                      setVal: setRubricComm,
                    },
                  ].map((crit) => (
                    <div
                      key={crit.label}
                      className="rounded-xl border border-[#D4AF37]/25 bg-[#063D32]/45 p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold text-[#F5EBD1]">{crit.label}</div>
                          <div className="text-[11px] text-[#F5EBD1]/65">{crit.desc}</div>
                        </div>
                        <span className="shrink-0 font-display text-sm font-bold text-[#F0D472]">
                          {crit.val} / {crit.max}
                        </span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {Array.from({ length: crit.max + 1 }, (_, n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              crit.setVal(n);
                              setRubricAwardedMsg(null);
                            }}
                            className={`h-7 w-7 rounded-md border text-xs font-bold transition ${
                              crit.val === n
                                ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                                : 'border-[#D4AF37]/25 bg-[#011A16]/70 text-[#F5EBD1]/80 hover:border-[#D4AF37]'
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Judge Note */}
                <input
                  type="text"
                  value={rubricNote}
                  onChange={(e) => setRubricNote(e.target.value)}
                  placeholder="Optional judge feedback note (e.g. 'Clear distinction of PPI vs inhalation')..."
                  className="mt-3 w-full rounded-lg border border-[#D4AF37]/30 bg-[#022B25] px-3 py-2 text-xs text-[#F5EBD1] outline-none placeholder:text-[#F5EBD1]/40 focus:border-[#D4AF37]"
                />

                {rubricAwardedMsg && (
                  <div className="mt-3 rounded-lg border border-emerald-400/50 bg-emerald-950/60 px-3 py-2 text-xs font-semibold text-emerald-200">
                    {rubricAwardedMsg}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    const total = rubricSafety + rubricPharm + rubricEvidence + rubricComm;
                    const targetTeam = teams.find((t) => t.id === rubricTeamId) ?? teams[0];
                    if (!targetTeam || total <= 0) return;
                    awardPoints({
                      teamId: targetTeam.id,
                      basePoints: total,
                      breakdownKey: 'round4Reasoning',
                      isCorrect: total >= 12,
                      roundLabel: `Judge Rubric • ${rubricCaseLabel}`,
                      decisionLabel: rubricNote.trim()
                        ? `Oral Defense (${total}/20): ${rubricNote.trim()}`
                        : `Judge Oral Defense (${total}/20)`,
                      skipStreak: true,
                    });
                    soundEngine.playCorrect();
                    setRubricAwardedMsg(
                      `Awarded +${total} Oral Defense pts to ${targetTeam.name}!`
                    );
                  }}
                  className="gold-shimmer-btn mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-display text-xs font-bold tracking-widest uppercase"
                >
                  <ClipboardCheck className="h-4 w-4" />
                  Award Judge Rubric Score (+{rubricSafety + rubricPharm + rubricEvidence + rubricComm} ${ui('pts')})
                </button>
              </div>
            </div>
          )}

          {tab === 'teams_rules' && (
            <div className="space-y-5">
              {/* Team Count & Rename */}
              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                    {ui("Teams & Names")}
                  </span>
                  <div className="flex gap-1.5">
                    {[
                      { val: 1, label: ui('Solo') },
                      { val: 2, label: `${2} ${ui('Teams')}` },
                      { val: 3, label: `${3} ${ui('Teams')}` },
                      { val: 4, label: `${4} ${ui('Teams')}` },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        onClick={() => setTeamCount(opt.val)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
                          teams.length === opt.val
                            ? 'border-[#D4AF37] bg-[#D4AF37] text-[#011A16]'
                            : 'border-[#D4AF37]/30 bg-[#063D32]/50 text-[#F5EBD1]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  {teams.map((t, i) => (
                    <div key={t.id} className="flex items-center gap-2">
                      <span className="w-16 text-xs text-[#F5EBD1]/60">{ui('Team')} {i + 1}</span>
                      <input
                        type="text"
                        value={t.name}
                        onChange={(e) => renameTeam(t.id, e.target.value)}
                        className="flex-1 rounded-lg border border-[#D4AF37]/30 bg-[#022B25] px-3 py-1.5 text-xs font-semibold text-[#F5EBD1] outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Stage & OSCE Settings */}
              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-4">
                <div className="mb-3 text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                  Tournament Pace, Stage Display &amp; OSCE Station Rules
                </div>
                <div className="mb-3 grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      applyTournamentPreset('quick');
                    }}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition ${
                      settings.tournamentPace === 'quick'
                        ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                        : 'border-[#D4AF37]/25 bg-[#022B25] text-[#F5EBD1]/80 hover:border-[#D4AF37]'
                    }`}
                  >
                    <div>{ui("Quick Stage (~20 min)")}</div>
                    <div className="text-[10px] font-medium opacity-80">
                      {ui("3 R1 + 3 R2 + 3 R3 + 4 Cases + Boss")}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      applyTournamentPreset('full');
                    }}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition ${
                      settings.tournamentPace === 'full'
                        ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                        : 'border-[#D4AF37]/25 bg-[#022B25] text-[#F5EBD1]/80 hover:border-[#D4AF37]'
                    }`}
                  >
                    <div>{ui("Full Championship (~45 min)")}</div>
                    <div className="text-[10px] font-medium opacity-80">
                      {ui("6 R1 + 6 R2 + 6 R3 + 4 Cases + Boss")}
                    </div>
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() =>
                      updateSettings({
                        osceQuestionLimit: settings.osceQuestionLimit > 0 ? 0 : 4,
                      })
                    }
                    className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                      settings.osceQuestionLimit > 0
                        ? 'border-[#F0D472] bg-[#063D32] text-[#F0D472]'
                        : 'border-[#D4AF37]/25 bg-[#022B25] text-[#F5EBD1]/80'
                    }`}
                  >
                    <span>{ui("R4 OSCE 4-Question Limit")}</span>
                    <span className="rounded bg-[#011A16] px-2 py-0.5">
                      {settings.osceQuestionLimit > 0 ? ui('4 Qs MAX') : ui('UNLIMITED')}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => updateSettings({ projectorMode: !settings.projectorMode })}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                      settings.projectorMode
                        ? 'border-[#F0D472] bg-[#063D32] text-[#F0D472]'
                        : 'border-[#D4AF37]/25 bg-[#022B25] text-[#F5EBD1]/80'
                    }`}
                  >
                    <span>{ui("Projector Big-Text Mode")}</span>
                    <span className="rounded bg-[#011A16] px-2 py-0.5">
                      {settings.projectorMode ? ui('ON') : ui('OFF')}
                    </span>
                  </button>
                </div>
              </div>

              {/* Configurable Timers */}
              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-4">
                <div className="mb-3 text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                  {ui("Timer Durations (Seconds)")}
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                  {(
                    [
                      ['round1Duration', ui('Round 01')],
                      ['round2Duration', ui('Round 02')],
                      ['round3Duration', ui('Round 03')],
                      ['round4Duration', ui('Round 04')],
                      ['bossDuration', ui('Final Boss')],
                    ] as const
                  ).map(([key, label]) => (
                    <label key={key} className="space-y-1">
                      <span className="block text-[#F5EBD1]/70">{label}</span>
                      <input
                        type="number"
                        min={10}
                        max={600}
                        value={settings[key]}
                        onChange={(e) =>
                          updateSettings({ [key]: Math.max(10, Number(e.target.value) || 30) })
                        }
                        className="w-full rounded-lg border border-[#D4AF37]/30 bg-[#022B25] px-2.5 py-1.5 font-bold text-[#F0D472]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Configurable Scoring & Question Bank Counts */}
              <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/75 p-4">
                <div className="mb-3 text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                  {ui('Scoring & Question Count Configuration')}
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                  {(
                    [
                      ['round1Points', ui('R1 Remedy (10)')],
                      ['round2Points', ui('R2 Danger (20)')],
                      ['round3Points', ui('R3 Detective (20)')],
                      ['round4DecisionPoints', ui('R4 Decision (30)')],
                      ['round4ReasoningPoints', ui('R4 Reasoning (20)')],
                      ['finalBossPoints', ui('Final Boss (50)')],
                      ['hintPenalty', ui('Hint Penalty')],
                      ['streakBonus', ui('Streak Bonus')],
                      ['round1QuestionCount', ui('R1 Questions Drawn')],
                      ['round2QuestionCount', ui('R2 Questions Drawn')],
                      ['round3QuestionCount', ui('R3 Questions Drawn')],
                    ] as const
                  ).map(([key, label]) => (
                    <label key={key} className="space-y-1">
                      <span className="block text-[#F5EBD1]/70">{label}</span>
                      <input
                        type="number"
                        min={0}
                        max={200}
                        value={settings[key]}
                        onChange={(e) =>
                          updateSettings({ [key]: Math.max(0, Number(e.target.value) || 0) })
                        }
                        className="w-full rounded-lg border border-[#D4AF37]/30 bg-[#022B25] px-2.5 py-1.5 font-bold text-[#F0D472]"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'answer_key' && (
            <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/80 p-5">
              <div className="mb-4 flex items-center justify-between border-b border-[#D4AF37]/20 pb-3">
                <div>
                  <div className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                    {ui("Private Moderator Reference")}
                  </div>
                  <div className="text-[11px] text-[#F5EBD1]/65">
                    {ui("Keep locked if mirroring onto a public auditorium projector.")}
                  </div>
                </div>
                <button
                  onClick={() => setKeyUnlocked((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold ${
                    keyUnlocked
                      ? 'border-red-400/50 bg-red-950/60 text-red-200'
                      : 'border-[#D4AF37] bg-[#D4AF37] text-[#011A16]'
                  }`}
                >
                  {keyUnlocked ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {keyUnlocked ? ui('Lock Answer Key') : ui('Unlock Answer Key')}
                </button>
              </div>

              {keyUnlocked ? (
                renderCurrentAnswerKey()
              ) : (
                <div className="py-8 text-center text-xs text-[#F5EBD1]/60">
                  <Lock className="mx-auto mb-2 h-8 w-8 text-[#D4AF37]/60" />
                  {ui("Answer key is masked to prevent accidental public projection leaks.")}
                </div>
              )}
            </div>
          )}

          {tab === 'content_json' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-[#F5EBD1]/80">
                  {ui("Edit, expand, export, or restore the structured JSON bank for all 4 rounds + Final Boss.")}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={downloadJson}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/40 bg-[#063D32] px-3 py-1.5 text-xs font-bold text-[#F0D472]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {ui("Export JSON")}
                  </button>
                  <button
                    onClick={() => {
                      resetContentPack();
                      setJsonStatus('Restored default clinical bank.');
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-400/40 bg-red-950/50 px-3 py-1.5 text-xs font-bold text-red-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {ui("Restore Defaults")}
                  </button>
                </div>
              </div>

              <textarea
                value={jsonDraft}
                onChange={(e) => setJsonDraft(e.target.value)}
                rows={16}
                className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#011A16] p-3 font-mono text-[11px] text-[#F5EBD1] outline-none focus:border-[#D4AF37]"
              />

              {jsonStatus && (
                <div className="rounded-lg border border-[#D4AF37]/40 bg-[#063D32]/70 px-3 py-2 text-xs text-[#F0D472]">
                  {jsonStatus}
                </div>
              )}

              <button
                onClick={applyJsonImport}
                className="gold-shimmer-btn inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-bold uppercase"
              >
                <Upload className="h-4 w-4" />
                {ui("Save & Apply Content Pack")}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
