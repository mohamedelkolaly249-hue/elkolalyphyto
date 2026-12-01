import React, { useEffect } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { GoldenParticles } from './components/GoldenParticles';
import { TopHud } from './components/TopHud';
import { HomeScreen } from './components/HomeScreen';
import { GameSetupScreen } from './components/GameSetupScreen';
import { MeetThePlants } from './components/MeetThePlants';
import { Round1Identify } from './components/Round1Identify';
import { Round2Danger } from './components/Round2Danger';
import { Round3Detective } from './components/Round3Detective';
import { Round4MysteryCases } from './components/Round4MysteryCases';
import { FinalBossScreen } from './components/FinalBossScreen';
import { LeaderboardScreen } from './components/LeaderboardScreen';
import { WinnerScreen } from './components/WinnerScreen';
import { OrganizerPanel } from './components/OrganizerPanel';

const GameStage: React.FC = () => {
  const { screen, settings, setOrganizerPanelOpen } = useGame();
  const arabicOnly = !settings.bilingualMode && settings.language === 'ar';

  useEffect(() => {
    document.documentElement.dir = arabicOnly ? 'rtl' : 'ltr';
    document.documentElement.lang = settings.language === 'ar' ? 'ar' : 'en';
  }, [arabicOnly, settings.language]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        setOrganizerPanelOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setOrganizerPanelOpen]);

  return (
    <div
      dir={arabicOnly ? 'rtl' : 'ltr'}
      lang={arabicOnly ? 'ar' : 'en'}
      className={`relative min-h-screen overflow-x-hidden bg-[#022B25] text-[#F5EBD1] ${
        settings.projectorMode ? 'stage-projector-mode' : ''
      } ${arabicOnly ? 'arabic-mode' : ''}`}
    >
      <GoldenParticles intensity={screen === 'winner' ? 'celebration' : 'subtle'} />
      <TopHud />

      <main className="relative z-10 pb-12">
        {screen === 'home' && <HomeScreen />}
        {screen === 'setup' && <GameSetupScreen />}
        {screen === 'plants' && <MeetThePlants />}
        {screen === 'round1' && <Round1Identify />}
        {screen === 'round2' && <Round2Danger />}
        {screen === 'round3' && <Round3Detective />}
        {screen === 'round4' && <Round4MysteryCases />}
        {screen === 'final_boss' && <FinalBossScreen />}
        {screen === 'leaderboard' && <LeaderboardScreen />}
        {screen === 'winner' && <WinnerScreen />}
      </main>

      <OrganizerPanel />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <GameProvider>
      <GameStage />
    </GameProvider>
  );
};

export default App;
