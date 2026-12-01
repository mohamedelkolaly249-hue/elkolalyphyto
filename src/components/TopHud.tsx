import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Coins,
  Flame,
  Home,
  Languages,
  Maximize2,
  Minimize2,
  Monitor,
  SlidersHorizontal,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { GameScreen } from '../types/game';
import { soundEngine } from '../utils/sound';
import { useUi, useTeamName } from '../i18n/useUi';

const ROUND_STEPS: { screen: GameScreen; short: string; label: string }[] = [
  { screen: 'round1', short: 'R1', label: 'Identify' },
  { screen: 'round2', short: 'R2', label: 'Danger' },
  { screen: 'round3', short: 'R3', label: 'Detective' },
  { screen: 'round4', short: 'R4', label: 'Cases' },
  { screen: 'final_boss', short: 'BOSS', label: 'Finale' },
];

export const TopHud: React.FC = () => {
  const {
    screen,
    setScreen,
    teams,
    activeTeamIndex,
    setActiveTeamIndex,
    settings,
    updateSettings,
    adjustTeamScore,
    setOrganizerPanelOpen } = useGame();
  const ui = useUi();
  const teamName = useTeamName();
  const showAr = settings.bilingualMode || settings.language === 'ar';

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [quickScoreOpen, setQuickScoreOpen] = useState(false);

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if iframe restricts fullscreen
    }
  };

  const isGameRound = ['round1', 'round2', 'round3', 'round4', 'final_boss'].includes(screen);

  return (
    <header className="sticky top-0 z-30 border-b border-[#D4AF37]/25 bg-[#011A16]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Left: Brand & Round Stepper */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              soundEngine.playClick();
              setScreen('home');
            }}
            className="group flex items-center gap-2.5 rounded-lg border border-[#D4AF37]/30 bg-[#063D32]/65 px-3 py-1.5 text-left transition hover:border-[#D4AF37]"
            title={ui("Return to Main Home Screen")}
          >
            <Home className="h-4 w-4 text-[#D4AF37] transition group-hover:scale-110" />
            <div>
              <div className="font-display text-xs font-bold tracking-[0.18em] text-[#D4AF37]">
                {ui("MYSTERY REMEDY")}
              </div>
              <div className="text-[10px] tracking-wider text-[#F5EBD1]/60 uppercase">
                {ui("Pharmacognosy & Phytotherapy")}
              </div>
            </div>
          </button>

          {screen !== 'home' && (
            <nav className="hidden items-center gap-1 rounded-xl border border-[#D4AF37]/20 bg-[#022B25]/90 p-1 lg:flex">
              {ROUND_STEPS.map((step) => {
                const active = screen === step.screen;
                return (
                  <button
                    key={step.screen}
                    onClick={() => {
                      soundEngine.playClick();
                      setScreen(step.screen);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#D4AF37] text-[#011A16] shadow-[0_0_14px_rgba(212,175,55,0.35)]'
                        : 'text-[#F5EBD1]/70 hover:bg-[#063D32] hover:text-[#F5EBD1]'
                    }`}
                  >
                    <span className="font-bold">{step.short}</span>
                    <span className="ml-1 hidden xl:inline">· {ui(step.label)}</span>
                  </button>
                );
              })}
            </nav>
          )}
        </div>

        {/* Center: Live Team Chips during gameplay */}
        {isGameRound && (
          <div className="flex flex-wrap items-center gap-1.5">
            {teams.map((team, idx) => {
              const isActive = idx === activeTeamIndex;
              return (
                <div
                  key={team.id}
                  className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition ${
                    isActive
                      ? 'border-[#D4AF37] bg-[#063D32] shadow-[0_0_16px_rgba(212,175,55,0.28)]'
                      : 'border-[#D4AF37]/20 bg-[#022B25]/70 opacity-85 hover:opacity-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveTeamIndex(idx);
                    }}
                    title={ui("Click to set active answering team")}
                    className="flex items-center gap-2"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: team.color }}
                    />
                    <span className="max-w-[165px] truncate font-semibold text-[#F5EBD1]">
                      {teamName(team)}
                    </span>
                    <span className="rounded bg-[#011A16]/80 px-1.5 py-0.5 font-display text-xs font-bold text-[#F0D472] tabular-nums">
                      {team.score}
                    </span>
                    {team.streak >= 2 && (
                      <span
                        className="flex items-center gap-0.5 text-[10px] font-bold text-amber-300"
                        title={`${team.streak} answer streak`}
                      >
                        <Flame className="h-3 w-3" />
                        {team.streak}
                      </span>
                    )}
                  </button>

                  {quickScoreOpen && (
                    <span className="ml-1 flex items-center gap-1 border-l border-[#D4AF37]/25 pl-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          adjustTeamScore(team.id, -5, 'Stage Quick Adjustment (-5)');
                        }}
                        className="rounded border border-red-400/50 bg-red-950/70 px-1.5 py-0.5 text-[10px] font-bold text-red-200 hover:bg-red-900"
                        title={`Deduct 5 pts from ${teamName(team)}`}
                      >
                        -5
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playCorrect();
                          adjustTeamScore(team.id, 5, 'Stage Quick Bonus (+5)');
                        }}
                        className="rounded border border-emerald-400/50 bg-emerald-950/70 px-1.5 py-0.5 text-[10px] font-bold text-emerald-200 hover:bg-emerald-900"
                        title={`Award +5 bonus pts to ${teamName(team)}`}
                      >
                        +5
                      </button>
                    </span>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setQuickScoreOpen((v) => !v);
              }}
              className={`flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold transition ${
                quickScoreOpen
                  ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                  : 'border-[#D4AF37]/30 bg-[#063D32]/55 text-[#F0D472] hover:border-[#D4AF37]'
              }`}
              title={ui("Toggle Quick +5 / -5 Stage Score Buttons")}
            >
              <Coins className="h-3.5 w-3.5" />
              <span>±5</span>
            </button>
          </div>
        )}

        {/* Right: Utility Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => {
              soundEngine.playClick();
              setScreen('plants');
            }}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              screen === 'plants'
                ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#F0D472]'
                : 'border-[#D4AF37]/25 bg-[#063D32]/55 text-[#F5EBD1]/85 hover:border-[#D4AF37]/60'
            }`}
            title={ui("Meet the Plants — Botanical Encyclopedia")}
          >
            <BookOpen className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span className="hidden sm:inline">{ui("Plants")}</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              setScreen('leaderboard');
            }}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              screen === 'leaderboard'
                ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#F0D472]'
                : 'border-[#D4AF37]/25 bg-[#063D32]/55 text-[#F5EBD1]/85 hover:border-[#D4AF37]/60'
            }`}
            title={ui("Live Team Leaderboard")}
          >
            <Trophy className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span className="hidden sm:inline">{ui("Standings")}</span>
          </button>

          {isGameRound && (
            <button
              onClick={() => {
                soundEngine.playVictory();
                setScreen('winner');
              }}
              className="hidden items-center gap-1 rounded-lg border border-[#D4AF37]/30 bg-[#063D32]/55 px-2.5 py-1.5 text-xs font-semibold text-[#F0D472] transition hover:border-[#D4AF37] md:flex"
              title={ui("Finish & Show Master Pharmacist Winner Screen")}
            >
              <Award className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">{ui("Finish")}</span>
            </button>
          )}

          <button
            onClick={() => {
              soundEngine.playClick();
              updateSettings({ projectorMode: !settings.projectorMode });
            }}
            className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
              settings.projectorMode
                ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                : 'border-[#D4AF37]/25 bg-[#063D32]/55 text-[#F5EBD1]/85 hover:border-[#D4AF37]/60'
            }`}
            title={ui("Toggle Auditorium Projector Big-Text Mode")}
          >
            <Monitor className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{settings.projectorMode ? ui('Stage LG') : ui('Stage')}</span>
          </button>

          {/* Language selector: EN only · العربية only · AR + EN */}
          <div
            className="flex items-center gap-0.5 rounded-lg border border-[#D4AF37]/25 bg-[#063D32]/55 p-0.5"
            title="Language / اللغة"
          >
            <Languages className="mx-1 h-3.5 w-3.5 text-[#D4AF37]" />
            {(
              [
                { key: 'en', label: 'EN', title: 'English only' },
                { key: 'ar', label: 'عربي', title: 'العربية فقط — كل الواجهة بالعربية' },
                { key: 'bi', label: 'AR+EN', title: 'Bilingual — show both languages' },
              ] as const
            ).map((opt) => {
              const active =
                opt.key === 'bi'
                  ? settings.bilingualMode
                  : !showAr && settings.language === opt.key;
              return (
                <button
                  key={opt.key}
                  onClick={() => {
                    soundEngine.playClick();
                    if (opt.key === 'bi') {
                      updateSettings({ bilingualMode: true, language: 'en' });
                    } else {
                      updateSettings({ bilingualMode: false, language: opt.key });
                    }
                  }}
                  className={`rounded-md px-2 py-1 text-[11px] font-bold transition ${
                    active
                      ? 'bg-[#D4AF37] text-[#011A16]'
                      : 'text-[#F5EBD1]/80 hover:bg-[#D4AF37]/15 hover:text-[#F0D472]'
                  } ${opt.key === 'ar' ? 'font-arabic' : ''}`}
                  title={opt.title}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
            className="rounded-lg border border-[#D4AF37]/25 bg-[#063D32]/55 p-1.5 text-[#F5EBD1]/80 transition hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
            title={settings.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          >
            {settings.soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            onClick={toggleFullscreen}
            className="rounded-lg border border-[#D4AF37]/25 bg-[#063D32]/55 p-1.5 text-[#F5EBD1]/80 transition hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen Presentation Mode'}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              setOrganizerPanelOpen(true);
            }}
            className="flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/60 bg-[#D4AF37]/15 px-2.5 py-1.5 text-xs font-semibold text-[#F0D472] transition hover:bg-[#D4AF37]/25"
            title={ui("Open Organizer Control Dashboard")}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{ui("Organizer")}</span>
          </button>
        </div>
      </div>

      {/* Tablet / Mobile Round Stepper */}
      {screen !== 'home' && (
        <div className="flex items-center gap-1.5 overflow-x-auto border-t border-[#D4AF37]/15 px-4 py-1.5 lg:hidden">
          {ROUND_STEPS.map((step) => {
            const active = screen === step.screen;
            return (
              <button
                key={step.screen}
                onClick={() => {
                  soundEngine.playClick();
                  setScreen(step.screen);
                }}
                className={`shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37] text-[#011A16]'
                    : 'border-[#D4AF37]/20 bg-[#022B25]/80 text-[#F5EBD1]/75'
                }`}
              >
                {step.short} · {ui(step.label)}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
