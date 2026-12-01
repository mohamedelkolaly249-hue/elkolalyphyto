import React from 'react';
import { useGame } from '../context/GameContext';

/**
 * Inline language switch for clinical content.
 *
 *  - English only  → renders `en`
 *  - العربية only  → renders `ar` (falls back to `en` when a translation is missing)
 *  - AR + EN       → renders `en` followed by the Arabic line
 */
export const BiText: React.FC<{
  en: React.ReactNode;
  ar?: React.ReactNode;
  className?: string;
  arClassName?: string;
  inline?: boolean;
}> = ({ en, ar, className, arClassName, inline = false }) => {
  const { settings } = useGame();
  const arOnly = !settings.bilingualMode && settings.language === 'ar';
  const bilingual = settings.bilingualMode;

  if (arOnly) {
    return <>{ar ?? en}</>;
  }
  if (!bilingual || !ar) {
    return <>{en}</>;
  }
  return (
    <>
      {en}
      {inline ? (
        <span dir="rtl" className={`font-arabic ${arClassName ?? ''}`}>
          {' '}
          · {ar}
        </span>
      ) : (
        <span dir="rtl" className={`font-arabic mt-1 block ${arClassName ?? ''}`}>
          {ar}
        </span>
      )}
    </>
  );
};

/** Marks whether the current render should be Arabic-first (RTL) layout. */
export const useArabicOnly = () => {
  const { settings } = useGame();
  return !settings.bilingualMode && settings.language === 'ar';
};
