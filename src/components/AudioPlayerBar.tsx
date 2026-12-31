import React from 'react';
import {
  Headphones,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import { getSectionAccent, SECTION_MAP } from '../config/sections';
import { StoryItem } from '../types/briefing';

interface AudioPlayerBarProps {
  queue: StoryItem[];
  currentIndex: number;
  isPlaying: boolean;
  isPaused: boolean;
  speed: number;
  isDark: boolean;
  isBanglaTrack: boolean;
  hasBanglaVoice: boolean;
  modeLabel: string;
  onTogglePlayPause: () => void;
  onPrev: () => void;
  onNext: () => void;
  onCycleSpeed: () => void;
  onClose: () => void;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  queue,
  currentIndex,
  isPlaying,
  isPaused,
  speed,
  isDark,
  isBanglaTrack,
  hasBanglaVoice,
  modeLabel,
  onTogglePlayPause,
  onPrev,
  onNext,
  onCycleSpeed,
  onClose,
}) => {
  const current = queue[currentIndex];
  if (!current) return null;

  const accent = getSectionAccent(current.section, isDark);
  const section = SECTION_MAP[current.section];
  const progressPct = queue.length > 0 ? ((currentIndex + 1) / queue.length) * 100 : 100;
  const displayTitle = isBanglaTrack && current.headlineBn ? current.headlineBn : current.headline;

  return (
    <div
      className="fixed bottom-16 md:bottom-4 left-0 right-0 md:left-1/2 md:-translate-x-1/2 md:max-w-2xl z-40 px-2 md:px-4"
      role="region"
      aria-label="Audio Chronicles Player"
    >
      <div className="bg-surface border border-rule-strong rounded-sm shadow-paper overflow-hidden">
        {/* Progress bar across edition queue */}
        <div className="h-[3px] w-full bg-inset">
          <div
            className="h-full transition-all duration-300"
            style={{ width: `${progressPct}%`, backgroundColor: accent }}
          />
        </div>

        <div className="px-3 py-2.5 flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-sm shrink-0 flex items-center justify-center"
            style={{ backgroundColor: `${accent}1F`, color: accent }}
            aria-hidden="true"
          >
            <Headphones className="w-4 h-4" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[10px] text-ink-muted small-caps font-semibold">
              <span style={{ color: accent }}>{modeLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{isBanglaTrack ? 'বাংলা' : 'EN'}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{section.shortName}</span>
              {queue.length > 1 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums shrink-0">
                    {currentIndex + 1}/{queue.length}
                  </span>
                </>
              )}
            </div>
            <div
              className={`text-xs font-semibold text-ink truncate mt-0.5 ${
                isBanglaTrack ? 'font-bengali' : ''
              }`}
            >
              {displayTitle}
            </div>
          </div>

          <div className="flex items-center gap-0.5 shrink-0">
            {queue.length > 1 && (
              <button
                type="button"
                onClick={onPrev}
                disabled={currentIndex === 0}
                className="min-w-[34px] min-h-[38px] flex items-center justify-center rounded-sm text-ink-secondary hover:text-ink hover:bg-subtle disabled:opacity-30"
                aria-label="Previous story"
              >
                <SkipBack className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onTogglePlayPause}
              className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-sm text-white hover:opacity-90 transition-opacity"
              style={{ backgroundColor: accent }}
              aria-label={isPlaying && !isPaused ? 'Pause audio' : 'Resume audio'}
            >
              {isPlaying && !isPaused ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
            </button>

            {queue.length > 1 && (
              <button
                type="button"
                onClick={onNext}
                disabled={currentIndex >= queue.length - 1}
                className="min-w-[34px] min-h-[38px] flex items-center justify-center rounded-sm text-ink-secondary hover:text-ink hover:bg-subtle disabled:opacity-30"
                aria-label="Next story"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onCycleSpeed}
              className="min-w-[40px] min-h-[36px] px-1.5 text-[11px] font-semibold tabular-nums text-ink-secondary hover:text-ink hover:bg-subtle rounded-sm"
              title="Playback speed"
            >
              {speed}x
            </button>

            <button
              type="button"
              onClick={onClose}
              className="min-w-[34px] min-h-[38px] flex items-center justify-center rounded-sm text-ink-muted hover:text-ink hover:bg-subtle"
              aria-label="Close audio player"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {isBanglaTrack && !hasBanglaVoice && (
          <div className="px-3 py-1.5 bg-subtle border-t border-rule text-[10px] text-ink-muted font-bengali">
            এই ডিভাইসে বাংলা ভয়েস ইনস্টল না থাকলে ইংরেজি ভয়েস ব্যবহার হতে পারে — Android-এ Google Speech Services চালু থাকলে বাংলা শোনা যায়।
          </div>
        )}
      </div>
    </div>
  );
};
