import React from 'react';
import { motion } from 'framer-motion';
import { AlarmClockOff, Clock, Eye, Zap } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { soundEngine } from '../utils/sound';
import { useUi, useTeamName } from '../i18n/useUi';

interface TimeUpStealBannerProps {
  visible: boolean;
  stealBonusSeconds?: number;
  alreadyStealing: boolean;
  stolenTeamIds: string[];
  onActivateSteal: (teamIndex: number, teamId: string) => void;
  onRevealAnswer?: () => void;
}

export const TimeUpStealBanner: React.FC<TimeUpStealBannerProps> = ({
  visible,
  stealBonusSeconds = 20,
  alreadyStealing,
  stolenTeamIds,
  onActivateSteal,
  onRevealAnswer,
}) => {
  const { teams, activeTeam, activeTeamIndex, addTimerSeconds, startTimer, setActiveTeamIndex, settings } =
    useGame();
  const ui = useUi();
  const teamName = useTeamName();
  const showAr = settings.bilingualMode;

  if (!visible) return null;

  const eligibleStealTeams = teams
    .map((t, idx) => ({ team: t, idx }))
    .filter(
      ({ team, idx }) =>
        idx !== activeTeamIndex && !stolenTeamIds.includes(team.id)
    );

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="mb-5 rounded-2xl border-2 border-red-400/80 bg-gradient-to-r from-red-950/90 via-[#1b080a]/95 to-amber-950/85 p-4 shadow-[0_0_30px_rgba(239,68,68,0.28)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-400/60 bg-red-900/60 text-red-200">
            <AlarmClockOff className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-sm font-bold tracking-wider text-red-200 uppercase">
                ⏱ Time&apos;s Up!
              </span>
              <span className="rounded-full bg-red-500/20 px-2.5 py-0.5 text-[11px] font-bold text-red-200">
                {teamName(activeTeam)} {alreadyStealing ? ui('missed the steal window') : ui('ran out of time')}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#F5EBD1]/85">
              {teams.length <= 1
                ? 'Time elapsed in solo mode. Grant +15s grace time or reveal the clinical answer.'
                : eligibleStealTeams.length > 0
                ? `Steal Opportunity Active: Pass turn to an opposing team for 50% points & +${stealBonusSeconds}s, or grant grace time.`
                : 'Host can add +15s grace time or reveal the clinical answer below.'}
              {showAr && (
                <span dir="rtl" className="font-arabic mt-1 block text-xs font-semibold text-[#F0D472]">
                  {teams.length <= 1
                    ? 'انتهى الوقت! يمكنك إضافة ١٥ ثانية إضافية أو عرض الإجابة الصحيحة.'
                    : 'انتهى الوقت! يمكن نقل السؤال للفريق المنافس لاقتناص ٥٠٪ من النقاط أو إضافة وقت إضافي.'}
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {eligibleStealTeams.map(({ team, idx }) => (
            <button
              key={team.id}
              type="button"
              onClick={() => {
                soundEngine.playSteal();
                setActiveTeamIndex(idx);
                startTimer(stealBonusSeconds);
                onActivateSteal(idx, team.id);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F0D472] bg-[#D4AF37] px-3.5 py-2 text-xs font-bold text-[#011A16] shadow transition hover:bg-[#F0D472]"
            >
              <Zap className="h-3.5 w-3.5" />
              {ui('Steal:')} {teamName(team)} (50% {ui('pts')} • {stealBonusSeconds}{ui('s')})
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              addTimerSeconds(15);
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-[#D4AF37]/50 bg-[#063D32] px-3 py-2 text-xs font-bold text-[#F5EBD1] hover:border-[#D4AF37]"
          >
            <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
            +15s Grace
          </button>

          {onRevealAnswer && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playReveal();
                onRevealAnswer();
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-amber-400/50 bg-amber-950/70 px-3 py-2 text-xs font-bold text-amber-200 hover:bg-amber-900"
            >
              <Eye className="h-3.5 w-3.5" />
              {ui("Reveal Answer")}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
