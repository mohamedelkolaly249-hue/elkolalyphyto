import { AR_UI, AR_UI_FALLBACK } from './arUi';
import type { GameLanguage } from '../types/game';

/**
 * Translate a single UI string.
 * `lang === 'ar'` → Arabic, otherwise the original English.
 */
export const tr = (lang: GameLanguage | undefined, text: string): string => {
  if (lang !== 'ar') return text;
  return AR_UI_FALLBACK(text);
};

/**
 * Translate a bilingual label pair, e.g. `bi(lang, 'Start Game', 'ابدأ المسابقة')`.
 */
export const bi = (lang: GameLanguage | undefined, en: string, ar: string): string =>
  lang === 'ar' ? ar : en;

/**
 * Returns a bound translator so components can call `ui('Start Game')`
 * without repeating the language argument.
 */
export const makeUi = (lang: GameLanguage | undefined) => (text: string) => tr(lang, text);

export { AR_UI };

import { useMemo } from 'react';
import { useGame } from '../context/GameContext';

/** Hook: returns a translator bound to the active display language. */
export const useUi = () => {
  const { settings } = useGame();
  return useMemo(() => makeUi(settings.language), [settings.language]);
};

/**
 * Team display name — Arabic when the UI runs in Arabic-only mode and a
 * translated name exists, otherwise the (user-editable) English name.
 */
export const useTeamName = () => {
  const { settings } = useGame();
  const arabicOnly = !settings.bilingualMode && settings.language === 'ar';
  return useMemo(
    () => (team?: { name: string; nameAr?: string }) =>
      (arabicOnly && team?.nameAr) || team?.name || '',
    [arabicOnly],
  );
};
