import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Award, Crown, Flame, Medal, Play, Trophy, Zap } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundEngine } from '../utils/sound';
import { useUi, useTeamName } from '../i18n/useUi';

export const LeaderboardScreen: React.FC = () => {
  const { teams, activityLog, setScreen, hasActiveSession, lastGameScreen, } = useGame();
  const ui = useUi();
  const teamName = useTeamName();

  const sorted = [...teams].sort((a, b) => b.score - a.score);
  const topScore = Math.max(1, sorted[0]?.score ?? 1);

  // Arrange top 3 in classic stage podium order: [#2 Left, #1 Center, #3 Right]
  const podiumOrder =
    sorted.length >= 3
      ? [
          { team: sorted[1], rank: 2 },
          { team: sorted[0], rank: 1 },
          { team: sorted[2], rank: 3 },
        ]
      : sorted.length === 2
      ? [
          { team: sorted[1], rank: 2 },
          { team: sorted[0], rank: 1 },
        ]
      : [{ team: sorted[0], rank: 1 }];

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#011A16]/85 p-5 backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
            <Trophy className="h-4 w-4" />
            {ui("Live Competition Standings")}
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#F5EBD1] sm:text-3xl">
            {ui("Team Leaderboard & Round Breakdown")}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              soundEngine.playClick();
              setScreen('home');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/35 bg-[#063D32]/70 px-4 py-2 text-xs font-bold text-[#F5EBD1] hover:border-[#D4AF37]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {ui("Home")}
          </button>
          {hasActiveSession ? (
            <button
              onClick={() => {
                soundEngine.playClick();
                setScreen(lastGameScreen);
              }}
              className="gold-shimmer-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold uppercase"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              {ui("Back to Game")}
            </button>
          ) : (
            <button
              onClick={() => {
                soundEngine.playClick();
                setScreen('setup');
              }}
              className="gold-shimmer-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold uppercase"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              {ui("Start Game")}
            </button>
          )}
          <button
            onClick={() => {
              soundEngine.playVictory();
              setScreen('winner');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37] bg-[#D4AF37]/15 px-4 py-2 text-xs font-bold text-[#F0D472] uppercase hover:bg-[#D4AF37]/25"
          >
            <Award className="h-3.5 w-3.5" />
            {ui("Winner Ceremony")}
          </button>
        </div>
      </div>

      {/* Animated Live Podium Race Stage */}
      {teams.length > 1 && (
        <div className="emerald-card mb-6 rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
              ✦ {ui('Live Podium Race')} ✦
            </span>
            <span className="text-[11px] text-[#F5EBD1]/65">
              {ui("Animated real-time stage standings")}
            </span>
          </div>
          <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-3">
            {podiumOrder.map(({ team, rank }) => {
              if (!team) return null;
              const ratio = team.score > 0 ? Math.max(22, Math.round((team.score / topScore) * 100)) : 16;
              const maxH = rank === 1 ? 160 : rank === 2 ? 124 : 100;
              const targetH = Math.round((ratio / 100) * maxH);
              return (
                <div key={team.id} className="flex flex-col items-center text-center">
                  <div className="mb-2 flex items-center gap-1.5">
                    {rank === 1 && <Crown className="h-4 w-4 text-[#F0D472]" />}
                    <span className="font-display text-sm font-bold text-[#F5EBD1]">
                      {teamName(team)}
                    </span>
                  </div>
                  <div className="mb-2 rounded-full border border-[#D4AF37]/40 bg-[#011A16] px-3 py-0.5 font-display text-sm font-bold text-[#F0D472] tabular-nums">
                    {team.score} {ui('pts')}
                  </div>
                  <div className="flex h-44 w-full max-w-[200px] items-end justify-center rounded-t-2xl border border-[#D4AF37]/20 bg-[#011A16]/60 p-2">
                    <motion.div
                      initial={{ height: 40 }}
                      animate={{ height: Math.max(44, targetH) }}
                      transition={{ duration: 0.85, ease: 'easeOut' }}
                      className="flex w-full items-center justify-center rounded-t-xl border-t-2 border-white/40 shadow-lg"
                      style={{
                        background: `linear-gradient(180deg, ${team.color} 0%, #063D32 100%)`,
                      }}
                    >
                      <span className="rounded-full border border-[#D4AF37]/50 bg-[#011A16]/85 px-3 py-0.5 font-display text-sm font-bold text-[#F0D472] shadow">
                        #{rank}
                      </span>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Team Cards */}
      <div className="space-y-4">
        {sorted.map((team, idx) => {
          const rank = idx + 1;
          const accuracy =
            team.attemptCount > 0
              ? Math.round((team.correctCount / team.attemptCount) * 100)
              : 0;
          const barPct = Math.max(4, Math.round((team.score / topScore) * 100));

          return (
            <motion.div
              key={team.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className={`emerald-card rounded-2xl p-5 ${
                rank === 1 && team.score > 0 ? 'border-[#D4AF37] gold-glow' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border font-display text-xl font-bold ${
                      rank === 1
                        ? 'border-[#F0D472] bg-[#D4AF37] text-[#011A16]'
                        : 'border-[#D4AF37]/40 bg-[#011A16]/80 text-[#F0D472]'
                    }`}
                  >
                    {rank === 1 ? <Medal className="h-6 w-6" /> : `#${rank}`}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: team.color }}
                      />
                      <h2 className="font-display text-xl font-bold text-[#F5EBD1]">
                        {teamName(team)}
                      </h2>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#F5EBD1]/70">
                      <span>{ui('Accuracy')}: {accuracy}% ({team.correctCount}/{team.attemptCount})</span>
                      <span className="inline-flex items-center gap-1 text-amber-300">
                        <Flame className="h-3.5 w-3.5" /> {ui('Best Streak')}: {team.maxStreak}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#F0D472]">
                        <Zap className="h-3.5 w-3.5" /> {ui('Lifelines')}: {team.lifelinesRemaining}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">
                    {ui("Total Score")}
                  </div>
                  <div className="font-display text-3xl font-bold text-[#F0D472] tabular-nums">
                    {team.score} <span className="text-sm font-normal text-[#F5EBD1]/60">{ui("pts")}</span>
                  </div>
                </div>
              </div>

              {/* Animated Progress Bar */}
              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#011A16]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${team.score === 0 ? 0 : barPct}%` }}
                  transition={{ duration: 0.7 }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${team.color}, #F0D472)`,
                  }}
                />
              </div>

              {/* Breakdown Pills */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] sm:grid-cols-6">
                {[
                  { label: ui('R1 Identify'), val: team.breakdown.round1 },
                  { label: ui('R2 Danger'), val: team.breakdown.round2 },
                  { label: ui('R3 Detective'), val: team.breakdown.round3 },
                  { label: ui('R4 Decision'), val: team.breakdown.round4Decision },
                  { label: ui('R4 Reasoning'), val: team.breakdown.round4Reasoning },
                  { label: ui('Final Boss'), val: team.breakdown.finalBoss },
                ].map((b) => (
                  <div
                    key={b.label}
                    className="rounded-lg border border-[#D4AF37]/20 bg-[#011A16]/65 px-2 py-1.5"
                  >
                    <div className="text-[10px] text-[#F5EBD1]/60">{b.label}</div>
                    <div className="font-bold text-[#F0D472] tabular-nums">{b.val}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Live Audit Log */}
      <div className="emerald-card mt-6 rounded-2xl p-5">
        <div className="mb-3 text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
          {ui("Recent Clinical Scoring Log")}
        </div>
        {activityLog.length === 0 ? (
          <div className="rounded-xl bg-[#011A16]/60 p-4 text-center text-xs text-[#F5EBD1]/60">
            {ui("No clinical decisions recorded yet in this session.")}
          </div>
        ) : (
          <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
            {activityLog.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#D4AF37]/15 bg-[#011A16]/65 px-3 py-2 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#F5EBD1]/45 tabular-nums">
                    {entry.timestamp}
                  </span>
                  <span className="font-bold text-[#F0D472]">{entry.teamName}</span>
                  <span className="text-[#F5EBD1]/60">({entry.roundLabel})</span>
                  <span className="text-[#F5EBD1]/85">{entry.detail}</span>
                </div>
                <span
                  className={`font-bold tabular-nums ${
                    entry.delta > 0
                      ? 'text-emerald-300'
                      : entry.delta < 0
                      ? 'text-red-300'
                      : 'text-[#F5EBD1]/60'
                  }`}
                >
                  {entry.delta > 0 ? `+${entry.delta}` : entry.delta} {ui('pts')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
