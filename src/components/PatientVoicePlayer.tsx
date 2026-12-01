import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2 } from 'lucide-react';
import { useUi } from '../i18n/useUi';
import { useGame } from '../context/GameContext';

interface PatientVoicePlayerProps {
  audioEn: string;
  audioAr: string;
  defaultLang?: 'en' | 'ar';
}

export const PatientVoicePlayer: React.FC<PatientVoicePlayerProps> = ({
  audioEn,
  audioAr,
  defaultLang = 'en',
}) => {
  const ui = useUi();
  const [activeLang, setActiveLang] = useState<'en' | 'ar'>(defaultLang);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setActiveLang(defaultLang);
  }, [defaultLang]);

  useEffect(() => {
    // Stop previous audio when switching case or language
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  }, [audioEn, audioAr, activeLang]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = async (langToPlay?: 'en' | 'ar') => {
    const targetLang = langToPlay ?? activeLang;
    if (langToPlay && langToPlay !== activeLang) {
      setActiveLang(langToPlay);
    }

    const src = targetLang === 'ar' ? audioAr : audioEn;
    if (!audioRef.current || audioRef.current.getAttribute('data-src') !== src) {
      if (audioRef.current) audioRef.current.pause();
      const el = new Audio(src);
      el.setAttribute('data-src', src);
      el.onended = () => setIsPlaying(false);
      el.onerror = () => setIsPlaying(false);
      audioRef.current = el;
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
      return;
    }

    if (isPlaying && !langToPlay) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="mt-3 rounded-xl border border-[#D4AF37]/45 bg-[#011A16]/85 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void togglePlay()}
            className="gold-shimmer-btn inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold uppercase"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            {isPlaying ? 'Pause Patient' : 'Listen to Patient'}
          </button>

          {/* Animated Waveform Equalizer */}
          <div className="flex h-5 items-end gap-0.5 px-1" aria-hidden="true">
            {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45].map((h, i) => (
              <span
                key={i}
                className={`w-1 rounded-full bg-[#D4AF37] transition-all ${
                  isPlaying ? 'animate-pulse' : 'opacity-40'
                }`}
                style={{
                  height: isPlaying ? `${Math.round(h * 18)}px` : '5px',
                  animationDelay: `${i * 110}ms`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[#D4AF37]/30 bg-[#022B25] p-0.5 text-[10px] font-bold">
          <Volume2 className="ml-1 h-3 w-3 text-[#D4AF37]" />
          <button
            type="button"
            onClick={() => void togglePlay('en')}
            className={`rounded px-2 py-1 transition ${
              activeLang === 'en'
                ? 'bg-[#D4AF37] text-[#011A16]'
                : 'text-[#F5EBD1]/75 hover:text-[#F0D472]'
            }`}
          >
            {ui("EN Voice")}
          </button>
          <button
            type="button"
            onClick={() => void togglePlay('ar')}
            className={`font-arabic rounded px-2 py-1 transition ${
              activeLang === 'ar'
                ? 'bg-[#D4AF37] text-[#011A16]'
                : 'text-[#F5EBD1]/75 hover:text-[#F0D472]'
            }`}
          >
            صوت عربي
          </button>
        </div>
      </div>
    </div>
  );
};
