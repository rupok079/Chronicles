import React, { useState } from 'react';
import { getSectionAccent, SECTION_MAP } from '../config/sections';
import { SectionConfig, SectionId, StoryItem } from '../types/briefing';

interface MotifPanelProps {
  sectionId: SectionId;
  isDark: boolean;
  className?: string;
  compact?: boolean;
}

export const SectionMotifPanel: React.FC<MotifPanelProps> = ({
  sectionId,
  isDark,
  className = '',
  compact = false,
}) => {
  const section: SectionConfig = SECTION_MAP[sectionId] || SECTION_MAP['top-stories'];
  const accent = getSectionAccent(sectionId, isDark);
  const bgOpacity = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(30,27,24,0.03)';

  return (
    <div
      className={`relative overflow-hidden flex items-end justify-between border border-rule ${className}`}
      style={{
        background: `linear-gradient(135deg, ${accent}${isDark ? '24' : '16'} 0%, ${bgOpacity} 100%)`,
      }}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-25"
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
      >
        {section.motif === 'map' || section.motif === 'compass' ? (
          <g fill="none" stroke={accent} strokeWidth="1">
            <circle cx="245" cy="88" r="56" strokeDasharray="3 4" />
            <circle cx="245" cy="88" r="34" />
            <path d="M245 20v136M177 88h136" strokeOpacity="0.6" />
            <path d="M18 135 Q85 95 140 120 T285 60" strokeOpacity="0.7" />
            <path d="M18 158 Q95 120 160 142 T310 92" strokeOpacity="0.45" />
          </g>
        ) : section.motif === 'delta' || section.motif === 'river' ? (
          <g fill="none" stroke={accent} strokeWidth="1.2">
            <path d="M0 112 C60 88, 110 132, 180 100 S275 84, 320 108" />
            <path d="M0 134 C70 112, 120 152, 195 122 S280 108, 320 130" strokeOpacity="0.65" />
            <path d="M0 156 C80 136, 130 168, 210 144 S285 130, 320 150" strokeOpacity="0.4" />
          </g>
        ) : section.motif === 'stars' ? (
          <g fill="none" stroke={accent} strokeWidth="0.9">
            <circle cx="220" cy="70" r="46" strokeOpacity="0.5" />
            <path d="M120 45 L175 72 L220 55 L268 92 L245 125" strokeDasharray="2 3" />
            <circle cx="120" cy="45" r="2.5" fill={accent} />
            <circle cx="175" cy="72" r="2.5" fill={accent} />
            <circle cx="220" cy="55" r="3" fill={accent} />
            <circle cx="268" cy="92" r="2" fill={accent} />
            <circle cx="245" cy="125" r="2.5" fill={accent} />
          </g>
        ) : section.motif === 'arch' ? (
          <g fill="none" stroke={accent} strokeWidth="1">
            <path d="M170 160 L170 86 Q215 36 260 86 L260 160" />
            <path d="M192 160 L192 96 Q215 62 238 96 L238 160" strokeOpacity="0.7" />
            <line x1="20" y1="160" x2="300" y2="160" />
            <rect x="40" y="132" width="44" height="12" strokeOpacity="0.45" />
            <rect x="52" y="120" width="44" height="12" strokeOpacity="0.45" />
          </g>
        ) : section.motif === 'cricket' ? (
          <g fill="none" stroke={accent} strokeWidth="1.2">
            <circle cx="235" cy="86" r="38" />
            <path d="M206 60 Q235 88 264 112" strokeDasharray="4 3" />
            <path d="M210 56 Q239 84 268 108" strokeDasharray="4 3" strokeOpacity="0.55" />
            <line x1="56" y1="40" x2="56" y2="145" />
            <line x1="72" y1="40" x2="72" y2="145" />
            <line x1="88" y1="40" x2="88" y2="145" />
          </g>
        ) : (
          <g fill="none" stroke={accent} strokeWidth="0.9">
            <rect x="30" y="34" width="260" height="112" strokeOpacity="0.4" />
            <line x1="30" y1="62" x2="290" y2="62" strokeOpacity="0.3" />
            <line x1="30" y1="118" x2="290" y2="118" strokeOpacity="0.3" />
            <circle cx="238" cy="90" r="24" strokeOpacity="0.5" />
            <path d="M54 90 H190" strokeDasharray="3 4" strokeOpacity="0.55" />
          </g>
        )}
      </svg>
      <div className={`relative z-10 ${compact ? 'p-3' : 'p-4'}`}>
        <span
          className="small-caps text-xs font-semibold tracking-wider"
          style={{ color: accent }}
        >
          {section.shortName}
        </span>
      </div>
    </div>
  );
};

interface StoryImageProps {
  story: StoryItem;
  isDark: boolean;
  hideImages: boolean;
  aspectClass?: string;
}

export const StoryImage: React.FC<StoryImageProps> = ({
  story,
  isDark,
  hideImages,
  aspectClass = 'aspect-[16/10]',
}) => {
  const [errored, setErrored] = useState(false);

  if (hideImages) return null;

  if (!story.image || errored) {
    return (
      <SectionMotifPanel
        sectionId={story.section}
        isDark={isDark}
        className={`w-full ${aspectClass} rounded-sm`}
      />
    );
  }

  return (
    <figure className="w-full">
      <div className={`relative w-full ${aspectClass} overflow-hidden rounded-sm bg-subtle`}>
        <img
          src={story.image.src}
          alt={story.image.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setErrored(true)}
          style={{ objectPosition: story.image.objectPosition || 'center center' }}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            story.image.zoomClass || ''
          }`}
        />
      </div>
      <figcaption className="mt-1.5 flex items-center justify-between gap-3 text-[11px] text-ink-muted leading-snug">
        <span className="truncate">{story.image.credit}</span>
        {story.image.isAiIllustration && (
          <span className="small-caps shrink-0 opacity-85">AI illustration</span>
        )}
      </figcaption>
    </figure>
  );
};
