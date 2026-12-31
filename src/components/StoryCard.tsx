import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  GitBranch,
  Globe,
  Headphones,
  MessageSquare,
  Share2,
  Square,
} from 'lucide-react';
import { getSectionAccent, SECTION_MAP } from '../config/sections';
import {
  BodyFont,
  DepthLevel,
  LanguageMode,
  StoryItem,
  StoryThread,
} from '../types/briefing';
import { CertaintyTag } from './CertaintyTag';
import { StoryImage } from './SectionVisual';

interface StoryCardProps {
  story: StoryItem;
  isDark: boolean;
  depth: DepthLevel;
  bodyFont: BodyFont;
  hideImages: boolean;
  language: LanguageMode;
  isSaved: boolean;
  isRead: boolean;
  isSpeaking: boolean;
  isHero?: boolean;
  autoExpand?: boolean;
  defaultSpoilerFree?: boolean;
  dimIfRead?: boolean;
  thread?: StoryThread;
  onToggleSave: (id: string) => void;
  onMarkRead: (id: string) => void;
  onSpeak: (story: StoryItem, useBangla: boolean) => void;
  onOpenAsk: (story: StoryItem) => void;
  onOpenShare: (story: StoryItem) => void;
  onOpenThread: (threadId: string) => void;
}

export const StoryCard: React.FC<StoryCardProps> = ({
  story,
  isDark,
  depth,
  bodyFont,
  hideImages,
  language,
  isSaved,
  isRead,
  isSpeaking,
  isHero = false,
  autoExpand = false,
  defaultSpoilerFree = true,
  dimIfRead = false,
  thread,
  onToggleSave,
  onMarkRead,
  onSpeak,
  onOpenAsk,
  onOpenShare,
  onOpenThread,
}) => {
  const [expanded, setExpanded] = useState(autoExpand);
  const [showBangladeshLens, setShowBangladeshLens] = useState(false);
  const [spoilerFree, setSpoilerFree] = useState(defaultSpoilerFree);
  const [localLangOverride, setLocalLangOverride] = useState<'en' | 'bn' | null>(null);

  useEffect(() => {
    setSpoilerFree(defaultSpoilerFree);
  }, [defaultSpoilerFree]);

  useEffect(() => {
    if (autoExpand) setExpanded(true);
  }, [autoExpand, story.id]);

  const section = SECTION_MAP[story.section];
  const accent = getSectionAccent(story.section, isDark);
  const hasBanglaCopy = !!story.headlineBn && !!story.summaryBn;
  const defaultIsBangla =
    hasBanglaCopy &&
    (language === 'bn' || (language === 'smart' && !!story.preferBangla));
  const showBangla =
    hasBanglaCopy &&
    (localLangOverride ? localLangOverride === 'bn' : defaultIsBangla);

  const headline = showBangla ? story.headlineBn : story.headline;
  const summary = showBangla && story.summaryBn ? story.summaryBn : story.summary;
  const proseClass = showBangla
    ? 'font-bengali'
    : bodyFont === 'serif'
    ? 'body-prose-serif'
    : 'body-prose-sans';

  // Sources known to allow being shown inside the app. Add a host after testing it.
  const EMBEDDABLE: string[] = [];
  const [reader, setReader] = useState<string | null>(null);

  const handleCardClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, textarea, [data-deep]') || window.getSelection()?.toString()) return;
    const url = story.sources[0]?.url;
    if (!story.id.startsWith('live-') || !url?.startsWith('http')) {
      if (hasDeep) handleToggleExpand();
      return;
    }
    onMarkRead(story.id);
    if (EMBEDDABLE.includes(new URL(url).hostname)) setReader(url);
    else window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleToggleExpand = () => {
    const next = !expanded;
    setExpanded(next);
    if (next) onMarkRead(story.id);
  };

  const hasDeep =
    !!story.deep.startFromZero ||
    !!story.deep.startFromZeroBn ||
    !!story.deep.whyNow ||
    !!story.deep.background?.length ||
    !!story.deep.keyPlayers?.length ||
    !!story.deep.objectivesAndMotives?.length ||
    !!story.deep.termsExplained?.length ||
    !!story.deep.bangladeshImpact ||
    !!story.deep.competingNarratives?.length ||
    !!story.deep.numbersBehindIt?.length ||
    !!story.deep.whatToWatch?.length ||
    !!story.deep.sports ||
    !!story.deep.media ||
    !!story.deep.science;

  const activeBackground = showBangla && story.deep.backgroundBn?.length
    ? story.deep.backgroundBn
    : story.deep.background;
  const activeTerms = showBangla && story.deep.termsExplainedBn?.length
    ? story.deep.termsExplainedBn
    : story.deep.termsExplained;
  const activeWatch = showBangla && story.deep.whatToWatchBn?.length
    ? story.deep.whatToWatchBn
    : story.deep.whatToWatch;

  return (
    <article
      onClick={handleCardClick}
      className={`cursor-pointer rounded-sm border border-rule transition-all shadow-paper ${
        isHero ? 'p-4 sm:p-6' : 'p-4 sm:p-5'
      } ${dimIfRead && isRead && !expanded ? 'opacity-70 hover:opacity-100' : ''}`}
      style={{
        borderTopWidth: '4px',
        borderTopColor: accent,
        background: isDark
          ? `linear-gradient(180deg, ${accent}22 0%, var(--bg-surface) 155px)`
          : `linear-gradient(180deg, ${accent}15 0%, var(--bg-surface) 155px)`,
      }}
    >
      {/* Top kicker — unboxed editorial metadata with color */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <span
            className="small-caps font-semibold tracking-wider px-2 py-0.5 rounded-[2px]"
            style={{ backgroundColor: `${accent}${isDark ? '24' : '14'}`, color: accent }}
          >
            {showBangla ? section.nameBn : section.shortName}
          </span>
          <span className="tabular-nums">{story.timeLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{story.readMinutes} min</span>
        </div>
        <div className="flex items-center gap-2">
          {hasBanglaCopy && (
            <button
              type="button"
              onClick={() => setLocalLangOverride(showBangla ? 'en' : 'bn')}
              className="text-[11px] font-semibold px-2 py-1 min-h-[28px] rounded-[2px] border border-rule text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
              title="Switch story language"
            >
              {showBangla ? 'EN' : 'বাংলা'}
            </button>
          )}
          {isRead && (
            <span className="text-[11px] text-ink-muted small-caps">Read</span>
          )}
        </div>
      </div>

      {/* Hero layout splits gently on wide screens */}
      <div className={isHero && !hideImages && story.image ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 lg:items-stretch' : ''}>
        {story.image && !hideImages && (
          <div className={isHero ? 'lg:col-span-7 mb-3 lg:mb-0' : 'mb-3.5'}>
            <StoryImage
              story={story}
              isDark={isDark}
              hideImages={hideImages}
              aspectClass={isHero ? 'aspect-[16/10]' : 'aspect-[16/9] sm:aspect-[16/10]'}
            />
          </div>
        )}

        <div className={isHero && !hideImages && story.image ? 'lg:col-span-5 flex flex-col justify-between' : ''}>
          <div>
            <h2
              className={`${
                showBangla ? 'font-bengali' : 'font-editorial'
              } headline-balance font-semibold leading-[1.24] ${
                isHero ? 'text-2xl sm:text-[1.85rem]' : 'text-[1.28rem] sm:text-[1.42rem]'
              }`}
              style={{ color: accent }}
            >
              {headline}
            </h2>

            <p className={`${proseClass} mt-2.5 text-ink-secondary leading-[1.72] text-[0.96rem]`}>
              {summary}
            </p>
          </div>

          <div className="mt-3.5 space-y-2.5">
            {/* Sources — clean unboxed text with links */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
              <span>Sources:</span>
              {story.sources.map((src, idx) => (
                <React.Fragment key={src.name}>
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  {src.url === '#' ? (
                    <span>{src.name}</span>
                  ) : (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-rule-strong underline-offset-2 hover:text-ink transition-colors"
                    >
                      {src.name}
                    </a>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Thread link (interactive) */}
            {thread && (
              <button
                type="button"
                onClick={() => onOpenThread(thread.id)}
                className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline underline-offset-2 transition-colors min-h-[32px]"
                style={{ color: accent }}
              >
                <GitBranch className="w-3.5 h-3.5 shrink-0" />
                <span>Part of: {thread.title}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Action toolbar — generous touch targets */}
      <div className="mt-4 pt-3 border-t border-rule flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          {hasDeep && (
            <button
              type="button"
              onClick={handleToggleExpand}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-3 rounded-sm text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              style={{
                backgroundColor: expanded ? accent : 'transparent',
                color: expanded ? (isDark ? '#141821' : '#FDFBF6') : accent,
                border: `1px solid ${expanded ? accent : 'var(--rule-strong)'}`,
              }}
              aria-expanded={expanded}
            >
              {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              <span>{expanded ? 'Hide context' : 'Go deeper'}</span>
            </button>
          )}

          {story.deep.bangladeshImpact && !expanded && (
            <button
              type="button"
              onClick={() => setShowBangladeshLens((v) => !v)}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-2.5 rounded-sm text-xs font-medium text-ink-secondary hover:text-ink hover:bg-subtle transition-colors whitespace-nowrap shrink-0"
              aria-pressed={showBangladeshLens}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>BD lens</span>
            </button>
          )}
        </div>

        <div className="flex items-center">
          <button
            type="button"
            onClick={() => onToggleSave(story.id)}
            className={`min-w-[42px] min-h-[42px] flex items-center justify-center rounded-sm hover:bg-subtle transition-colors ${
              isSaved ? 'text-accent-primary' : 'text-ink-muted hover:text-ink'
            }`}
            aria-label={isSaved ? 'Remove bookmark' : 'Save story'}
            title={isSaved ? 'Saved' : 'Save'}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => onOpenShare(story)}
            className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-sm text-ink-muted hover:text-ink hover:bg-subtle transition-colors"
            aria-label="Share card"
            title="Share card"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onSpeak(story, showBangla)}
            className={`min-h-[42px] px-2.5 inline-flex items-center gap-1 rounded-sm hover:bg-subtle transition-colors text-xs font-medium ${
              isSpeaking ? 'text-accent-primary' : 'text-ink-muted hover:text-ink'
            }`}
            aria-label={isSpeaking ? 'Stop listening' : 'Listen to this story'}
            title={isSpeaking ? 'Stop audio' : 'Listen (Audiobook mode)'}
          >
            {isSpeaking ? <Square className="w-3.5 h-3.5 fill-current" /> : <Headphones className="w-4 h-4" />}
            <span className="hidden sm:inline">{isSpeaking ? 'Stop' : 'Listen'}</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenAsk(story)}
            className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-sm text-ink-muted hover:text-ink hover:bg-subtle transition-colors"
            aria-label="Ask about this story"
            title="Ask about this"
          >
            <MessageSquare className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* One-tap Bangladesh lens quick drawer */}
      {showBangladeshLens && story.deep.bangladeshImpact && !expanded && (
        <div className="mt-3 p-3.5 bg-subtle rounded-sm animate-unfold">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="small-caps text-xs font-semibold text-ink">
              {showBangla ? 'বাংলাদেশের ওপর প্রভাব' : 'Bangladesh & regional impact'}
            </span>
            <CertaintyTag level={story.deep.bangladeshImpact.certainty} isDark={isDark} compact />
          </div>
          <p className={`${proseClass} text-sm text-ink-secondary leading-relaxed`}>
            {showBangla && story.deep.bangladeshImpactBn
              ? story.deep.bangladeshImpactBn
              : story.deep.bangladeshImpact.text}
          </p>
        </div>
      )}

      {/* Unfolding Go Deeper Context Engine */}
      {expanded && hasDeep && (
        <div data-deep className="mt-4 pt-4 border-t border-rule-strong space-y-5 animate-unfold">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <span className={`${showBangla ? 'font-bengali font-semibold' : 'font-editorial italic'} text-sm text-ink`}>
              {showBangla ? 'বিস্তারিত জানুন (শুরু থেকে)' : 'Go deeper — step by step'}
            </span>
            <div className="flex items-center gap-2">
              {hasBanglaCopy && (
                <button
                  type="button"
                  onClick={() => setLocalLangOverride(showBangla ? 'en' : 'bn')}
                  className="text-[11px] font-semibold px-2 py-0.5 rounded-[2px] border border-rule text-ink-secondary hover:text-ink hover:bg-subtle"
                >
                  {showBangla ? 'Read in English' : 'বাংলায় পড়ুন'}
                </button>
              )}
              <span className="small-caps">Depth: {depth}</span>
            </div>
          </div>

          {/* Beginner-first: Start from zero */}
          {(story.deep.startFromZero || story.deep.startFromZeroBn) && (
            <section
              className="p-4 rounded-sm border border-rule space-y-2"
              style={{ backgroundColor: `${accent}${isDark ? '1C' : '10'}` }}
            >
              <div className="flex items-center justify-between gap-2">
                <h3
                  className={`${showBangla ? 'font-bengali font-semibold' : 'small-caps font-semibold'} text-xs`}
                  style={{ color: accent }}
                >
                  {showBangla ? 'একদম শুরু থেকে (সহজ ব্যাখ্যা)' : 'Start from zero — the basics'}
                </h3>
                {story.deep.startFromZero && (
                  <CertaintyTag level={story.deep.startFromZero.certainty} isDark={isDark} compact />
                )}
              </div>
              <p className={`${proseClass} text-[0.94rem] text-ink leading-[1.78]`}>
                {showBangla && story.deep.startFromZeroBn
                  ? story.deep.startFromZeroBn
                  : story.deep.startFromZero?.text}
              </p>
            </section>
          )}

          {/* Why now */}
          {story.deep.whyNow && (
            <section>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h3 className={`${showBangla ? 'font-bengali' : 'small-caps'} text-xs font-semibold text-ink`}>
                  {showBangla && story.deep.whyNowBn ? 'কেন এখন গুরুত্বপূর্ণ' : 'Why now'}
                </h3>
                <CertaintyTag level={story.deep.whyNow.certainty} isDark={isDark} />
              </div>
              <p className={`${proseClass} text-sm text-ink-secondary leading-[1.75]`}>
                {showBangla && story.deep.whyNowBn ? story.deep.whyNowBn : story.deep.whyNow.text}
              </p>
            </section>
          )}

          {/* Sports Match Template */}
          {story.deep.sports && (
            <section className="space-y-4">
              <div className="p-3.5 bg-subtle rounded-sm">
                <div className="text-xs text-ink-muted">{story.deep.sports.format}</div>
                <div className="font-editorial text-lg font-semibold text-ink mt-0.5">
                  {story.deep.sports.scoreline}
                </div>
                <div className="text-sm text-ink-secondary mt-1">{story.deep.sports.result}</div>
              </div>

              {/* Head-to-head bar chart */}
              <div>
                <h3 className="small-caps text-xs font-semibold text-ink mb-2">
                  Head-to-head ({story.deep.sports.headToHead.teamA} vs {story.deep.sports.headToHead.teamB})
                </h3>
                {(() => {
                  const h = story.deep.sports!.headToHead;
                  const pA = (h.winsA / h.total) * 100;
                  const pD = (h.draws / h.total) * 100;
                  const pB = (h.winsB / h.total) * 100;
                  return (
                    <div className="space-y-2">
                      <div className="flex h-3 w-full overflow-hidden rounded-sm bg-inset">
                        <div style={{ width: `${pA}%`, backgroundColor: isDark ? '#6AB392' : '#1E5B45' }} />
                        <div style={{ width: `${pD}%`, backgroundColor: isDark ? '#8C929C' : '#9E9689' }} />
                        <div style={{ width: `${pB}%`, backgroundColor: isDark ? '#D17880' : '#7C2D36' }} />
                      </div>
                      <div className="flex items-center justify-between text-xs text-ink-secondary tabular-nums">
                        <span>{h.teamA}: {h.winsA}</span>
                        <span>Draws: {h.draws}</span>
                        <span>{h.teamB}: {h.winsB}</span>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {story.deep.sports.pitchAndConditions && (
                <div>
                  <h3 className="small-caps text-xs font-semibold text-ink mb-1">Pitch &amp; conditions</h3>
                  <p className={`${proseClass} text-sm text-ink-secondary leading-relaxed`}>
                    {story.deep.sports.pitchAndConditions}
                  </p>
                </div>
              )}

              {depth !== 'short' && (
                <>
                  <div>
                    <h3 className="small-caps text-xs font-semibold text-ink mb-1">Competition context</h3>
                    <p className={`${proseClass} text-sm text-ink-secondary leading-relaxed`}>
                      {story.deep.sports.competitionContext}
                    </p>
                  </div>
                  <div>
                    <h3 className="small-caps text-xs font-semibold text-ink mb-1.5">Recent meetings</h3>
                    <ul className="divide-y divide-rule border-t border-b border-rule">
                      {story.deep.sports.lastFive.map((m) => (
                        <li key={m.date} className="py-2 flex items-start justify-between gap-3 text-xs">
                          <span className="text-ink-muted tabular-nums shrink-0">{m.date}</span>
                          <span className="text-ink-secondary flex-1">{m.summary}</span>
                          <span className="font-medium text-ink shrink-0">{m.winner}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
              {depth === 'deep' && (
                <div>
                  <h3 className="small-caps text-xs font-semibold text-ink mb-1">Rivalry history</h3>
                  <p className={`${proseClass} text-sm text-ink-secondary leading-relaxed`}>
                    {story.deep.sports.rivalryNote}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* Science & Health Evidence Template */}
          {story.deep.science && (
            <section className="space-y-3">
              <div className="p-3.5 bg-subtle rounded-sm space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="small-caps text-xs font-semibold text-ink">Evidence strength</span>
                  <span className="text-xs font-semibold" style={{ color: accent }}>
                    {story.deep.science.strength}
                  </span>
                </div>
                <p className={`${proseClass} text-sm text-ink-secondary leading-relaxed`}>
                  <strong className="text-ink">Underlying principle:</strong> {story.deep.science.principle}
                </p>
              </div>
              {depth !== 'short' && (
                <>
                  <p className={`${proseClass} text-sm text-ink-secondary leading-relaxed`}>
                    <strong className="text-ink">Limits:</strong> {story.deep.science.limits}
                  </p>
                  <p className={`${proseClass} text-sm text-ink-secondary leading-relaxed`}>
                    <strong className="text-ink">Practical &amp; clinical note:</strong>{' '}
                    {story.deep.science.clinicalOrPracticalImpact}
                  </p>
                </>
              )}
            </section>
          )}

          {/* Movie / TV / Anime Template with Spoiler-free Toggle */}
          {story.deep.media && (
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2 p-3 bg-subtle rounded-sm">
                <span className="text-xs font-medium text-ink">Spoiler protection</span>
                <button
                  type="button"
                  onClick={() => setSpoilerFree((v) => !v)}
                  className="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-sm border border-rule-strong text-xs font-medium text-ink hover:bg-surface transition-colors"
                >
                  {spoilerFree ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{spoilerFree ? 'Spoiler-free on' : 'Showing spoilers'}</span>
                </button>
              </div>
              <p className={`${proseClass} text-sm text-ink-secondary leading-relaxed`}>
                <strong className="text-ink">Lineage:</strong> {story.deep.media.franchiseBackground}
              </p>
              <p className={`${proseClass} text-sm text-ink-secondary leading-relaxed`}>
                <strong className="text-ink">Cultural context:</strong> {story.deep.media.culturalContext}
              </p>
              {depth !== 'short' && (
                <p className={`${proseClass} text-sm text-ink-secondary leading-relaxed`}>
                  <strong className="text-ink">Why it matters:</strong> {story.deep.media.whyItMatters}
                </p>
              )}
              <div className="p-3 border border-rule rounded-sm text-sm text-ink-secondary italic">
                {spoilerFree ? story.deep.media.spoilerFreeNote : story.deep.media.spoilerContent}
              </div>
            </section>
          )}

          {/* Background timeline */}
          {activeBackground && activeBackground.length > 0 && (
            <section>
              <h3 className={`${showBangla && story.deep.backgroundBn?.length ? 'font-bengali' : 'small-caps'} text-xs font-semibold text-ink mb-2`}>
                {showBangla && story.deep.backgroundBn?.length ? 'পটভূমি ও সময়রেখা' : 'Background timeline'}
              </h3>
              <ol className="space-y-2.5">
                {activeBackground.map((step) => (
                  <li key={`${step.year}-${step.event}`} className="flex gap-3 text-sm">
                    <span className={`${showBangla && story.deep.backgroundBn?.length ? 'font-bengali' : 'tabular-nums'} font-semibold text-ink shrink-0 w-16`}>
                      {step.year}
                    </span>
                    <div className="flex-1 space-y-0.5">
                      <p className={`${proseClass} text-ink-secondary leading-relaxed`}>{step.event}</p>
                      <CertaintyTag level={step.certainty} isDark={isDark} compact />
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Bangladesh & regional impact */}
          {story.deep.bangladeshImpact && (
            <section className="p-3.5 bg-subtle rounded-sm">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h3 className={`${showBangla && story.deep.bangladeshImpactBn ? 'font-bengali' : 'small-caps'} text-xs font-semibold text-ink`}>
                  {showBangla && story.deep.bangladeshImpactBn ? 'বাংলাদেশ ও আঞ্চলিক প্রভাব' : 'Bangladesh & regional impact'}
                </h3>
                <CertaintyTag level={story.deep.bangladeshImpact.certainty} isDark={isDark} />
              </div>
              <p className={`${proseClass} text-sm text-ink-secondary leading-[1.75]`}>
                {showBangla && story.deep.bangladeshImpactBn
                  ? story.deep.bangladeshImpactBn
                  : story.deep.bangladeshImpact.text}
              </p>
            </section>
          )}

          {/* Key players (Standard & Deep) */}
          {depth !== 'short' && story.deep.keyPlayers && story.deep.keyPlayers.length > 0 && (
            <section>
              <h3 className="small-caps text-xs font-semibold text-ink mb-2">Key players</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {story.deep.keyPlayers.map((kp) => (
                  <div key={kp.name} className="p-3 border border-rule rounded-sm space-y-1 text-sm">
                    <div className="font-semibold text-ink">{kp.name}</div>
                    <div className="text-xs text-ink-muted">{kp.role}</div>
                    <p className="text-xs text-ink-secondary leading-relaxed pt-1">
                      <span className="font-medium text-ink">Wants:</span> {kp.wants}
                    </p>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      <span className="font-medium text-ink">Pressure:</span> {kp.pressure}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Objectives & motives (Deep) */}
          {depth === 'deep' &&
            story.deep.objectivesAndMotives &&
            story.deep.objectivesAndMotives.length > 0 && (
              <section>
                <h3 className="small-caps text-xs font-semibold text-ink mb-2">
                  Objectives &amp; motives
                </h3>
                <ul className="space-y-2">
                  {story.deep.objectivesAndMotives.map((c, i) => (
                    <li key={i} className="text-sm text-ink-secondary space-y-0.5">
                      <p className={`${proseClass} leading-relaxed`}>{c.text}</p>
                      <CertaintyTag level={c.certainty} isDark={isDark} />
                    </li>
                  ))}
                </ul>
              </section>
            )}

          {/* Competing narratives */}
          {depth !== 'short' &&
            story.deep.competingNarratives &&
            story.deep.competingNarratives.length > 0 && (
              <section>
                <h3 className="small-caps text-xs font-semibold text-ink mb-2">
                  Competing narratives
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {story.deep.competingNarratives.map((nv) => (
                    <div key={nv.perspective} className="p-3 bg-subtle rounded-sm space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-ink">{nv.perspective}</span>
                        <CertaintyTag level={nv.certainty} isDark={isDark} compact />
                      </div>
                      <p className="text-xs text-ink-secondary leading-relaxed">{nv.summary}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

          {/* Numbers behind it */}
          {story.deep.numbersBehindIt && story.deep.numbersBehindIt.length > 0 && (
            <section>
              <h3 className="small-caps text-xs font-semibold text-ink mb-2">Numbers behind it</h3>
              <div className="space-y-2.5">
                {story.deep.numbersBehindIt.map((n) => (
                  <div key={n.label} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-ink-secondary">{n.label}</span>
                      <span className="font-semibold text-ink tabular-nums">{n.value}</span>
                    </div>
                    {typeof n.numeric === 'number' && (
                      <div className="h-1.5 w-full bg-inset rounded-sm overflow-hidden">
                        <div
                          className="h-full rounded-sm"
                          style={{ width: `${Math.min(100, Math.max(8, n.numeric))}%`, backgroundColor: accent }}
                        />
                      </div>
                    )}
                    <CertaintyTag level={n.certainty} isDark={isDark} compact />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Terms explained */}
          {activeTerms && activeTerms.length > 0 && (
            <section>
              <h3 className={`${showBangla && story.deep.termsExplainedBn?.length ? 'font-bengali' : 'small-caps'} text-xs font-semibold text-ink mb-2`}>
                {showBangla && story.deep.termsExplainedBn?.length ? 'সহজ শব্দকোষ' : 'Terms explained'}
              </h3>
              <dl className="divide-y divide-rule border-t border-b border-rule">
                {activeTerms.map((t) => (
                  <div key={t.term} className="py-2.5 text-sm">
                    <dt className="font-semibold text-ink inline">
                      {t.term}
                      {t.origin && (
                        <span className="font-normal italic text-xs text-ink-muted ml-2">
                          ({t.origin})
                        </span>
                      )}
                    </dt>
                    <dd className={`${proseClass} text-ink-secondary text-sm mt-0.5 leading-relaxed`}>
                      {t.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* What to watch next */}
          {activeWatch && activeWatch.length > 0 && (
            <section>
              <h3 className={`${showBangla && story.deep.whatToWatchBn?.length ? 'font-bengali' : 'small-caps'} text-xs font-semibold text-ink mb-1.5`}>
                {showBangla && story.deep.whatToWatchBn?.length ? 'সামনে কী দেখবেন' : 'What to watch next'}
              </h3>
              <ul className="space-y-2">
                {activeWatch.map((w, i) => (
                  <li key={i} className="text-sm text-ink-secondary">
                    <p className={`${proseClass} leading-relaxed`}>{w.text}</p>
                    <div className="mt-0.5">
                      <CertaintyTag level={w.certainty} isDark={isDark} compact />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
      {reader && (
        <div data-deep className="fixed inset-0 z-50 flex flex-col bg-surface">
          <div className="flex justify-between p-3 border-b border-rule">
            <button type="button" onClick={() => setReader(null)} className="font-semibold">← Back</button>
            <a href={reader} target="_blank" rel="noopener noreferrer" className="underline">Open in browser</a>
          </div>
          <iframe src={reader} title={story.headline} className="flex-1 w-full" />
        </div>
      )}
    </article>
  );
};
