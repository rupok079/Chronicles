import React from 'react';
import { CERTAINTY_META } from '../config/sections';
import { CertaintyLevel } from '../types/briefing';

interface CertaintyTagProps {
  level: CertaintyLevel;
  isDark: boolean;
  compact?: boolean;
}

export const CertaintyTag: React.FC<CertaintyTagProps> = ({ level, isDark, compact = false }) => {
  const meta = CERTAINTY_META[level];
  const color = isDark ? meta.colorDark : meta.colorLight;

  return (
    <span
      className="inline-flex items-center gap-1.5 text-[11px] font-medium whitespace-nowrap shrink-0"
      style={{ color }}
      title={meta.label}
    >
      <span
        className="inline-block w-1.5 h-1.5 rounded-[1px]"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      <span className="small-caps tracking-wider">
        {compact ? meta.shortLabel : meta.label}
      </span>
    </span>
  );
};
