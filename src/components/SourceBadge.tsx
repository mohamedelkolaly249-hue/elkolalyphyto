import React from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { SourceTag } from '../types/game';
import { useUi } from '../i18n/useUi';

export const SourceBadge: React.FC<{ type: SourceTag; label?: string }> = ({ type, label }) => {
  const ui = useUi();
  if (type === 'source') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#063D32]/85 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#F0D472] uppercase">
        <BookOpen className="h-2.5 w-2.5" />
        {label ?? ui('Source Card')}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-950/80 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-emerald-200 uppercase">
      <Sparkles className="h-2.5 w-2.5" />
      {label ?? ui('Educational Context')}
    </span>
  );
};
