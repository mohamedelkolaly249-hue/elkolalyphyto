import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Languages, Play, Shield, Trophy, User, Users, Zap } from 'lucide-react';
import { TEAM_PALETTES, useGame } from '../context/GameContext';
import { GameMode, GameScreen } from '../types/game';
import { soundEngine } from '../utils/sound';
import { useUi, useTeamName } from '../i18n/useUi';

export const GameSetupScreen: React.FC = () => {
  const { teams, settings, updateSettings, applyTournamentPreset, startNewTournament, setScreen, } = useGame();
  const ui = useUi();
  const teamName = useTeamName();

  const [mode, setMode] = useState<GameMode>(settings.mode);
  const [teamCount, setTeamCount] = useState<number>(Math.max(2, Math.min(4, teams.length || 3)));
  const [teamNames, setTeamNames] = useState<string[]>(() =>
    Array.from({ length: 4 }, (_, i) => teamName(teams[i]) || TEAM_PALETTES[i].name)
  );
  const [soloName, setSoloName] = useState<string>(
    settings.mode === 'individual' && teams[0]?.name ? teams[0].name : 'Dr. Pharmacist'
  );
  const [startRound, setStartRound] = useState<GameScreen>('round1');

  const handleLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playReveal();
    if (mode === 'individual') {
      startNewTournament([{ name: soloName, color: TEAM_PALETTES[0].color }], 'individual', startRound);
    } else {
      const configured = Array.from({ length: teamCount }, (_, i) => ({
        name: teamNames[i] || `Team ${i + 1}`,
        color: TEAM_PALETTES[i]?.color ?? '#D4AF37',
      }));
      startNewTournament(configured, 'teams', startRound);
    }
  };

  return (
    <div className="relative z-10 mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="emerald-card rounded-2xl p-6 sm:p-8"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/25 pb-4">
          <div>
            <div className="text-xs font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
              {ui("Pre-Competition Lobby")}
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold text-[#F5EBD1] sm:text-3xl">
              {ui("Configure Teams & Challenge Rules")}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setScreen('home')}
            className="rounded-lg border border-[#D4AF37]/30 px-3 py-1.5 text-xs font-semibold text-[#F5EBD1]/80 hover:border-[#D4AF37]"
          >
            {ui("Back Home")}
          </button>
        </div>

        <form onSubmit={handleLaunch} className="space-y-6">
          {/* Mode Selector */}
          <div>
            <label className="mb-2 block text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
              {ui("1. Competition Format")}
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setMode('teams');
                }}
                className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                  mode === 'teams'
                    ? 'border-[#D4AF37] bg-[#063D32] shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                    : 'border-[#D4AF37]/25 bg-[#011A16]/60 opacity-80 hover:opacity-100'
                }`}
              >
                <Users className="h-6 w-6 text-[#D4AF37]" />
                <div>
                  <div className="font-display text-sm font-bold text-[#F5EBD1]">
                    {ui("Team Championship (2–4 Teams)")}
                  </div>
                  <div className="text-xs text-[#F5EBD1]/70">
                    {ui("Competitive stage mode with turn rotation & live buzzer switching")}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setMode('individual');
                }}
                className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                  mode === 'individual'
                    ? 'border-[#D4AF37] bg-[#063D32] shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                    : 'border-[#D4AF37]/25 bg-[#011A16]/60 opacity-80 hover:opacity-100'
                }`}
              >
                <User className="h-6 w-6 text-[#D4AF37]" />
                <div>
                  <div className="font-display text-sm font-bold text-[#F5EBD1]">
                    {ui("Individual Pharmacist Mode")}
                  </div>
                  <div className="text-xs text-[#F5EBD1]/70">
                    {ui("Solo clinical simulation on a laptop or tablet")}
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Tournament Pace Preset */}
          <div>
            <label className="mb-2 block text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
              {ui('2. Tournament Pace & Stage Duration')}
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  applyTournamentPreset('quick');
                }}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  settings.tournamentPace === 'quick'
                    ? 'border-[#D4AF37] bg-[#063D32] shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                    : 'border-[#D4AF37]/25 bg-[#011A16]/60 opacity-80 hover:opacity-100'
                }`}
              >
                <Zap className="mt-0.5 h-5 w-5 shrink-0 text-[#F0D472]" />
                <div>
                  <div className="flex items-center gap-2 font-display text-sm font-bold text-[#F5EBD1]">
                    <span>{ui("Quick Stage")}</span>
                    <span className="rounded-full bg-[#D4AF37]/20 px-2 py-0.5 text-[10px] text-[#F0D472]">
                      {ui('~20 min')}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs text-[#F5EBD1]/70">
                    {ui("3+3+3 warm-up scenarios in R1\u2013R3 + all 4 Round 04 Mystery Cases + Final Boss")}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  applyTournamentPreset('full');
                }}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  settings.tournamentPace === 'full'
                    ? 'border-[#D4AF37] bg-[#063D32] shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                    : 'border-[#D4AF37]/25 bg-[#011A16]/60 opacity-80 hover:opacity-100'
                }`}
              >
                <Trophy className="mt-0.5 h-5 w-5 shrink-0 text-[#F0D472]" />
                <div>
                  <div className="flex items-center gap-2 font-display text-sm font-bold text-[#F5EBD1]">
                    <span>{ui("Full Championship")}</span>
                    <span className="rounded-full bg-[#D4AF37]/20 px-2 py-0.5 text-[10px] text-[#F0D472]">
                      {ui('~45 min')}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs text-[#F5EBD1]/70">
                    {ui("Full 6+6+6 clinical bank in R1–R3 + all 4 Round 04 Mystery Cases + Final Boss")}
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Team Names */}
          {mode === 'teams' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                  {ui("3. Number of Competing Teams")}
                </label>
                <div className="flex gap-2">
                  {[2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setTeamCount(num);
                      }}
                      className={`h-9 w-14 rounded-lg border font-display text-sm font-bold transition ${
                        teamCount === num
                          ? 'border-[#D4AF37] bg-[#D4AF37] text-[#011A16]'
                          : 'border-[#D4AF37]/30 bg-[#011A16]/70 text-[#F5EBD1]'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {Array.from({ length: teamCount }, (_, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-xl border border-[#D4AF37]/25 bg-[#011A16]/70 px-3.5 py-2.5"
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full ring-2 ring-[#F5EBD1]/30"
                      style={{ backgroundColor: TEAM_PALETTES[idx].color }}
                    />
                    <div className="flex-1">
                      <div className="text-[10px] font-semibold tracking-wider text-[#F5EBD1]/55 uppercase">
                        {ui('Team')} 0{idx + 1}
                      </div>
                      <input
                        type="text"
                        value={teamNames[idx]}
                        dir={settings.language === 'ar' ? 'rtl' : undefined}
                        maxLength={28}
                        onChange={(e) => {
                          const next = [...teamNames];
                          next[idx] = e.target.value;
                          setTeamNames(next);
                        }}
                        className="w-full bg-transparent text-sm font-semibold text-[#F5EBD1] outline-none placeholder:text-[#F5EBD1]/35"
                        placeholder={ui('Team Name')}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <label className="mb-2 block text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                {ui("3. Participant Name")}
              </label>
              <input
                type="text"
                value={soloName}
                maxLength={32}
                onChange={(e) => setSoloName(e.target.value)}
                className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#011A16]/80 px-4 py-3 text-sm font-semibold text-[#F5EBD1] outline-none focus:border-[#D4AF37]"
                placeholder={ui("Enter your name")}
              />
            </div>
          )}

          {/* Starting Round & Quick Settings */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                {ui("4. Starting Stage")}
              </label>
              <select
                value={startRound}
                onChange={(e) => setStartRound(e.target.value as GameScreen)}
                className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#011A16]/85 px-3.5 py-2.5 text-sm font-medium text-[#F5EBD1] outline-none focus:border-[#D4AF37]"
              >
                <option value="round1">
                  {ui('Round 01 — Identify the Remedy')} ({settings.round1QuestionCount} {ui('Qs')})
                </option>
                <option value="round2">
                  {ui('Round 02 — Spot the Danger')} ({settings.round2QuestionCount} {ui('Qs')})
                </option>
                <option value="round3">
                  {ui('Round 03 — Drug Interaction Detective')} ({settings.round3QuestionCount} {ui('Qs')})
                </option>
                <option value="round4">{ui('Round 04 — The Mystery Clinical Cases (Main Event)')}</option>
                <option value="final_boss">{ui("Final Boss — Polypharmacy Labyrinth")}</option>
              </select>
              <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#F5EBD1]/65">
                <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>
                  {ui('Current pace:')} {settings.round1QuestionCount} R1 + {settings.round2QuestionCount} R2 +{' '}
                  {settings.round3QuestionCount} R3 + 4 {ui('Cases')} + {ui('Boss')}
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
                {ui('5. Stage Options & OSCE Station Mode')}
              </label>
              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/25 bg-[#011A16]/70 px-3.5 py-2 text-xs">
                  <span className="text-[#F5EBD1]/85">{ui("Randomize R1–R3 Question Order")}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateSettings({ randomizeQuestions: !settings.randomizeQuestions })
                    }
                    className={`rounded-full px-3 py-1 font-bold transition ${
                      settings.randomizeQuestions
                        ? 'bg-[#D4AF37] text-[#011A16]'
                        : 'bg-[#063D32] text-[#F5EBD1]/70'
                    }`}
                  >
                    {settings.randomizeQuestions ? 'ON' : 'OFF'}
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/25 bg-[#011A16]/70 px-3.5 py-2 text-xs">
                  <span className="text-[#F5EBD1]/85">{ui("R4 Consultation OSCE 4-Q Limit")}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateSettings({ osceQuestionLimit: settings.osceQuestionLimit > 0 ? 0 : 4 })
                    }
                    className={`rounded-full px-3 py-1 font-bold transition ${
                      settings.osceQuestionLimit > 0
                        ? 'bg-[#D4AF37] text-[#011A16]'
                        : 'bg-[#063D32] text-[#F5EBD1]/70'
                    }`}
                  >
                    {settings.osceQuestionLimit > 0 ? ui('4-Q OSCE') : ui('UNLIMITED')}
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/25 bg-[#011A16]/70 px-3.5 py-2 text-xs">
                  <span className="flex items-center gap-1.5 text-[#F5EBD1]/85">
                    <Languages className="h-3.5 w-3.5 text-[#D4AF37]" />
                    {ui("Bilingual Display (EN + عربي)")}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateSettings({ bilingualMode: !settings.bilingualMode })}
                    className={`rounded-full px-3 py-1 font-bold transition ${
                      settings.bilingualMode
                        ? 'bg-[#D4AF37] text-[#011A16]'
                        : 'bg-[#063D32] text-[#F5EBD1]/70'
                    }`}
                  >
                    {settings.bilingualMode
                      ? 'AR + EN'
                      : settings.language === 'ar'
                      ? ui('AR ONLY')
                      : 'EN ONLY'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D4AF37]/25 pt-5">
            <div className="flex items-center gap-2 text-xs text-[#F5EBD1]/70">
              <Shield className="h-4 w-4 text-[#D4AF37]" />
              {ui("Timers, custom scoring, and case editing remain live in the Organizer Panel.")}
            </div>
            <button
              type="submit"
              className="gold-shimmer-btn inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-display text-sm font-bold tracking-[0.14em] uppercase"
            >
              <Play className="h-4 w-4 fill-current" />
              {ui("Enter Pharmacy")}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
