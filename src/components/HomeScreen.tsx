import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  BookOpen,
  HelpCircle,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { PLANT_LIST } from '../data/botanicalData';
import { SUPERVISION_INFO } from '../data/bilingualData';
import { useGame } from '../context/GameContext';
import { soundEngine } from '../utils/sound';
import { UniversityCrests } from './UniversityCrests';
import { HowToPlayModal } from './HowToPlayModal';
import { useUi } from '../i18n/useUi';

export const HomeScreen: React.FC = () => {
  const { setScreen, hasActiveSession, teams, lastGameScreen, settings, } = useGame();
  const ui = useUi();
  const showAr = settings.bilingualMode;
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  const hasScores = teams.some((t) => t.score > 0);

  return (
    <div className="relative z-10 mx-auto flex min-h-[calc(100vh-60px)] max-w-7xl flex-col justify-between px-4 py-6 sm:px-6 lg:py-10">
      {/* Top Ceremonial Department Header */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#011A16]/65 px-5 py-3.5 backdrop-blur-md sm:flex-row"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="h-4 w-4 text-[#D4AF37]" />
          <div className="text-center sm:text-left">
            <div className="text-[11px] font-bold tracking-[0.26em] text-[#D4AF37] uppercase">
              {ui("Department of Pharmacognosy & Phytotherapy")}
            </div>
            <div className="text-xs text-[#F5EBD1]/70">
              {settings.bilingualMode ? (
                <span className="font-arabic text-[#F0D472]" dir="rtl">
                  {SUPERVISION_INFO.departmentAr}
                </span>
              ) : (
                ui('Live Clinical Apothecary Simulation • University Phytotherapy Event')
              )}
            </div>
          </div>
        </div>
        <UniversityCrests size="sm" />
      </motion.div>

      {/* Main Center Hero */}
      <div className="my-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Cinematic Title & Primary Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-6 text-center lg:col-span-6 lg:text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#063D32]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#F0D472] uppercase shadow-[0_0_20px_rgba(212,175,55,0.18)]">
            <ShieldCheck className="h-3.5 w-3.5" />
            {ui("The Pharmacist Challenge")}
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-4xl leading-none font-bold tracking-[0.09em] sm:text-6xl xl:text-7xl">
              <span className="gold-gradient-text drop-shadow-[0_6px_22px_rgba(0,0,0,0.8)]">
                {settings.language === 'ar' && !settings.bilingualMode ? 'العلاج' : 'MYSTERY'}
              </span>
              <br />
              <span className="text-[#F5EBD1]">{settings.language === 'ar' && !settings.bilingualMode ? 'الغامض' : 'REMEDY'}</span>
            </h1>

            <p className="font-editorial text-xl italic tracking-wide text-[#F0D472] sm:text-2xl">
              {ui("“Three plants. Three remedies. One mission: Keep your patients safe.”")}
            </p>
            <p className="text-sm font-medium tracking-[0.16em] text-[#F5EBD1]/75 uppercase">
              {ui("Can You Think Like a Pharmacist?")}
            </p>
          </div>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#F5EBD1]/80 sm:text-base lg:mx-0">
            {ui('Step into the botanical pharmacy. Investigate patient histories, spot hidden contraindications, untangle drug–herbal interactions, and defend your clinical decisions under time pressure.')}
          </p>

          {/* Primary CTA Grid */}
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundEngine.playReveal();
                setScreen('setup');
              }}
              className="gold-shimmer-btn inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 font-display text-base font-bold tracking-[0.14em] uppercase transition"
            >
              <Play className="h-5 w-5 fill-current" />
              {ui("START GAME")}
            </motion.button>

            {hasActiveSession && hasScores && (
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setScreen(lastGameScreen);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[#063D32]/90 px-5 py-4 text-sm font-bold tracking-wider text-[#F0D472] uppercase transition hover:bg-[#063D32]"
              >
                <RotateCcw className="h-4 w-4" />
                {ui("Resume Session")}
              </button>
            )}
          </div>

          {/* Secondary Action Buttons */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <button
              onClick={() => {
                soundEngine.playClick();
                setShowHowToPlay(true);
              }}
              className="flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/70 px-3 py-3 text-xs font-bold tracking-wider text-[#F5EBD1] uppercase transition hover:border-[#D4AF37] hover:bg-[#063D32]/70"
            >
              <HelpCircle className="h-4 w-4 shrink-0 text-[#D4AF37]" />
              {ui("How To Play")}
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                setScreen('plants');
              }}
              className="flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/70 px-3 py-3 text-xs font-bold tracking-wider text-[#F5EBD1] uppercase transition hover:border-[#D4AF37] hover:bg-[#063D32]/70"
            >
              <BookOpen className="h-4 w-4 shrink-0 text-[#D4AF37]" />
              {ui("Meet The Plants")}
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                setScreen('leaderboard');
              }}
              className="flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/70 px-3 py-3 text-xs font-bold tracking-wider text-[#F5EBD1] uppercase transition hover:border-[#D4AF37] hover:bg-[#063D32]/70"
            >
              <Trophy className="h-4 w-4 shrink-0 text-[#D4AF37]" />
              {ui("Team Leaderboard")}
            </button>
          </div>
        </motion.div>

        {/* Right: The Three Botanical Specimens (Arched Safety Card Showcase) */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="lg:col-span-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PLANT_LIST.map((plant, index) => {
              const isHazard = plant.id === 'hyoscyamus';
              return (
                <motion.button
                  key={plant.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setScreen('plants');
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 + index * 0.12 }}
                  whileHover={{ y: -6 }}
                  className="emerald-card group flex flex-col items-center rounded-2xl p-3.5 text-center transition hover:border-[#D4AF37] hover:shadow-[0_0_32px_rgba(212,175,55,0.25)]"
                >
                  <div className="mb-2 flex w-full items-center justify-between text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">
                    <span>0{index + 1}</span>
                    {isHazard ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-950/90 px-2 py-0.5 text-[9px] text-red-300 border border-red-400/40">
                        <AlertTriangle className="h-2.5 w-2.5" />
                        {ui("Toxic Hazard")}
                      </span>
                    ) : (
                      <span className="rounded-full border border-[#D4AF37]/30 bg-[#011A16]/70 px-2 py-0.5 text-[9px] text-[#F5EBD1]/75">
                        {ui("Specimen")}
                      </span>
                    )}
                  </div>

                  {/* Iconic Arched Botanical Frame */}
                  <div className="botanical-arch relative mb-3 aspect-[3/4] w-full overflow-hidden border-2 border-[#D4AF37]/60 bg-[#FAF4E4] p-1.5 shadow-inner">
                    <img
                      src={plant.botanicalImage}
                      alt={`${plant.commonName} (${plant.scientificName})`}
                      className="h-full w-full rounded-t-full object-contain transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="font-display text-base font-bold tracking-wider text-[#F0D472]">
                    {settings.language === 'ar' && !settings.bilingualMode
                      ? plant.id === 'ginger' ? 'الزنجبيل' : plant.id === 'peppermint' ? 'النعناع' : 'الهيوسياموس'
                      : plant.commonName}
                  </div>
                  <div className="font-editorial text-sm italic text-[#F5EBD1]/85">
                    {plant.scientificName}
                  </div>
                  <div className="mt-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#F0D472] uppercase">
                    {plant.family}
                  </div>
                  <div className="mt-2 text-[11px] text-[#F5EBD1]/65">
                    {ui(plant.partUsed)}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* 4-Round Championship Roadmap Strip */}
          <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-[#D4AF37]/25 bg-[#011A16]/70 p-3 sm:grid-cols-5">
            {[
              { code: 'R1', name: ui('Identify Herb'), pts: ui('10 pts') },
              { code: 'R2', name: ui('Spot Danger'), pts: ui('20 pts') },
              { code: 'R3', name: ui('Interaction Lab'), pts: ui('20 pts') },
              { code: 'R4', name: ui('Mystery Cases'), pts: ui('50 pts') },
              { code: 'BOSS', name: ui('Final Synthesis'), pts: ui('Final Challenge') },
            ].map((stage) => (
              <div
                key={stage.code}
                className="rounded-lg border border-[#D4AF37]/20 bg-[#063D32]/40 px-2 py-2 text-center"
              >
                <div className="font-display text-xs font-bold text-[#D4AF37]">{stage.code}</div>
                <div className="text-[11px] font-medium text-[#F5EBD1]/90">{stage.name}</div>
                <div className="text-[10px] text-[#F0D472]/75">{stage.pts}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Academic Supervision & Educational Disclaimer Footer */}
      <div className="space-y-2 rounded-xl border border-[#D4AF37]/25 bg-[#011A16]/80 px-4 py-3 text-center text-xs text-[#F5EBD1]/75">
        <div
          dir="rtl"
          className="font-arabic flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-semibold text-[#F0D472]"
        >
          <span className="text-[#D4AF37]">
            {settings.language === 'ar' || settings.bilingualMode
              ? SUPERVISION_INFO.headingAr
              : 'Under the Supervision of'}
          </span>
          {SUPERVISION_INFO.supervisors.map((sup, i) => (
            <span key={sup.nameAr} title={sup.roleHint} className="inline-flex items-center gap-2">
              {i > 0 && <span className="text-[#D4AF37]/50">•</span>}
              <span>{sup.nameAr}</span>
            </span>
          ))}
        </div>
        <div className="border-t border-[#D4AF37]/15 pt-2 text-[11px] text-[#F5EBD1]/70">
          <span className="font-semibold text-[#D4AF37]">{ui("Safety First — Know Before You Use:")}</span>{' '}
          {ui('For university educational use only — Always consult a qualified healthcare professional before use.')}
          {showAr && (
            <span className="font-arabic ml-2 text-[#F0D472]" dir="rtl">
              • {SUPERVISION_INFO.cardDisclaimerAr}
            </span>
          )}
        </div>
      </div>

      {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
    </div>
  );
};
