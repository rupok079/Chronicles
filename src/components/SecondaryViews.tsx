import React, { useMemo, useState } from 'react';
import { Bookmark, GitBranch, Search } from 'lucide-react';
import { getSectionAccent, SECTION_MAP } from '../config/sections';
import {
  extractGlossaryEntries,
  SAMPLE_EXPLAINERS,
  SAMPLE_STORIES,
  SAMPLE_THREADS,
} from '../data/sampleEdition';
import {
  BodyFont,
  DepthLevel,
  LanguageMode,
  StoryItem,
  StoryThread,
} from '../types/briefing';
import { CertaintyTag } from './CertaintyTag';
import { StoryCard } from './StoryCard';

interface ThreadsViewProps {
  isDark: boolean;
  selectedThreadId: string | null;
  onSelectThread: (id: string | null) => void;
}

export const ThreadsView: React.FC<ThreadsViewProps> = ({
  isDark,
  selectedThreadId,
  onSelectThread,
}) => {
  const activeThread: StoryThread | undefined =
    SAMPLE_THREADS.find((t) => t.id === selectedThreadId) ?? SAMPLE_THREADS[0];

  return (
    <div className="space-y-6 animate-unfold">
      <div className="border-b border-rule pb-4">
        <div className="small-caps text-xs text-ink-muted font-semibold">Ongoing Sagas</div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink mt-1">
          Story Threads
        </h1>
        <p className="text-sm text-ink-secondary mt-1.5 max-w-2xl">
          Long-running stories stitched into calm timelines so you never lose the plot between editions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-3">
          {SAMPLE_THREADS.map((thread) => {
            const active = activeThread?.id === thread.id;
            const accent = getSectionAccent(thread.section, isDark);
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => onSelectThread(thread.id)}
                className={`w-full text-left p-4 rounded-sm border transition-colors ${
                  active
                    ? 'bg-surface border-rule-strong shadow-paper'
                    : 'bg-canvas border-rule hover:bg-surface'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                  <span className="small-caps font-semibold" style={{ color: accent }}>
                    {SECTION_MAP[thread.section].shortName}
                  </span>
                  <span className="tabular-nums">{thread.lastUpdated}</span>
                </div>
                <h2 className="font-editorial text-lg font-semibold text-ink mt-1 leading-snug">
                  {thread.title}
                </h2>
                <p className="text-xs text-ink-secondary mt-1 leading-relaxed line-clamp-2">
                  {thread.summary}
                </p>
              </button>
            );
          })}
        </div>

        {activeThread && (
          <article
            className="lg:col-span-7 bg-surface border border-rule rounded-sm p-5 sm:p-7 shadow-paper space-y-5"
            style={{
              borderTopWidth: '3px',
              borderTopColor: getSectionAccent(activeThread.section, isDark),
            }}
          >
            <header className="border-b border-rule pb-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-ink-muted">
                <GitBranch className="w-3.5 h-3.5" />
                <span>{activeThread.region}</span>
                <span aria-hidden="true">·</span>
                <span>{activeThread.status}</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                {activeThread.title}
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">{activeThread.summary}</p>
            </header>

            <ol className="space-y-4">
              {activeThread.events.map((ev, i) => (
                <li key={i} className="flex gap-4 pb-4 border-b border-rule last:border-b-0 last:pb-0">
                  <div className="w-20 shrink-0 text-xs font-semibold tabular-nums text-ink pt-0.5">
                    {ev.date}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="font-editorial font-semibold text-base text-ink leading-snug">
                      {ev.title}
                    </div>
                    <p className="text-sm text-ink-secondary leading-relaxed">{ev.note}</p>
                    <CertaintyTag level={ev.certainty} isDark={isDark} />
                  </div>
                </li>
              ))}
            </ol>
          </article>
        )}
      </div>
    </div>
  );
};

interface SavedViewProps {
  savedIds: string[];
  readIds: string[];
  isDark: boolean;
  depth: DepthLevel;
  bodyFont: BodyFont;
  hideImages: boolean;
  language: LanguageMode;
  speakingStoryId: string | null;
  onToggleSave: (id: string) => void;
  onMarkRead: (id: string) => void;
  onSpeak: (story: StoryItem, useBangla: boolean) => void;
  onOpenAsk: (story: StoryItem) => void;
  onOpenShare: (story: StoryItem) => void;
  onOpenThread: (id: string) => void;
}

export const SavedView: React.FC<SavedViewProps> = ({
  savedIds,
  readIds,
  isDark,
  depth,
  bodyFont,
  hideImages,
  language,
  speakingStoryId,
  onToggleSave,
  onMarkRead,
  onSpeak,
  onOpenAsk,
  onOpenShare,
  onOpenThread,
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const savedStories = useMemo(
    () => SAMPLE_STORIES.filter((s) => savedIds.includes(s.id)),
    [savedIds]
  );

  const tags = useMemo(() => {
    const set = new Set<string>(['All']);
    savedStories.forEach((s) => s.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [savedStories]);

  const filtered =
    selectedTag === 'All'
      ? savedStories
      : savedStories.filter((s) => s.tags.includes(selectedTag));

  return (
    <div className="space-y-6 animate-unfold">
      <div className="border-b border-rule pb-4">
        <div className="small-caps text-xs text-ink-muted font-semibold">Commonplace Book</div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink mt-1">
          Saved Reading
        </h1>
        <p className="text-sm text-ink-secondary mt-1.5">
          {savedStories.length} bookmarked {savedStories.length === 1 ? 'item' : 'items'} stored offline on this device.
        </p>

        {tags.length > 1 && (
          <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`min-h-[38px] px-3.5 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors ${
                  selectedTag === tag
                    ? 'bg-accent-primary text-white'
                    : 'bg-subtle text-ink-secondary hover:text-ink'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface border border-rule rounded-sm p-10 text-center space-y-2">
          <Bookmark className="w-6 h-6 text-ink-muted mx-auto" />
          <p className="font-editorial text-lg text-ink">Your shelf is quiet today</p>
          <p className="text-sm text-ink-secondary">
            Tap the bookmark icon on any story card to keep it here for offline reading.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((story) => (
            <StoryCard
              key={story.id}
              story={story}
              isDark={isDark}
              depth={depth}
              bodyFont={bodyFont}
              hideImages={hideImages}
              language={language}
              isSaved={true}
              isRead={readIds.includes(story.id)}
              isSpeaking={speakingStoryId === story.id}
              thread={SAMPLE_THREADS.find((t) => t.id === story.threadId)}
              onToggleSave={onToggleSave}
              onMarkRead={onMarkRead}
              onSpeak={onSpeak}
              onOpenAsk={onOpenAsk}
              onOpenShare={onOpenShare}
              onOpenThread={onOpenThread}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface SearchViewProps {
  isDark: boolean;
  depth: DepthLevel;
  bodyFont: BodyFont;
  hideImages: boolean;
  language: LanguageMode;
  savedIds: string[];
  readIds: string[];
  speakingStoryId: string | null;
  onToggleSave: (id: string) => void;
  onMarkRead: (id: string) => void;
  onSpeak: (story: StoryItem, useBangla: boolean) => void;
  onOpenAsk: (story: StoryItem) => void;
  onOpenShare: (story: StoryItem) => void;
  onOpenThread: (id: string) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({
  isDark,
  depth,
  bodyFont,
  hideImages,
  language,
  savedIds,
  readIds,
  speakingStoryId,
  onToggleSave,
  onMarkRead,
  onSpeak,
  onOpenAsk,
  onOpenShare,
  onOpenThread,
}) => {
  const [query, setQuery] = useState('');
  const glossary = useMemo(() => extractGlossaryEntries(), []);
  const q = query.trim().toLowerCase();

  const matchingStories = q
    ? SAMPLE_STORIES.filter(
        (s) =>
          s.headline.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q) ||
          s.tags.some((t) => t.toLowerCase().includes(q)) ||
          SECTION_MAP[s.section].name.toLowerCase().includes(q)
      )
    : [];

  const matchingExplainers = q
    ? SAMPLE_EXPLAINERS.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
      )
    : [];

  const matchingGlossary = q
    ? glossary.filter(
        (g) => g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)
      )
    : [];

  return (
    <div className="space-y-6 animate-unfold">
      <div className="border-b border-rule pb-4 space-y-3">
        <div>
          <div className="small-caps text-xs text-ink-muted font-semibold">Archive &amp; Index</div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink mt-1">
            Search Chronicles
          </h1>
        </div>

        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Teesta, cricket, terracotta, antibiotics..."
            className="w-full min-h-[46px] pl-10 pr-4 bg-surface border border-rule-strong rounded-sm text-sm text-ink placeholder:text-ink-muted"
          />
        </div>

        {!q && (
          <div className="flex flex-wrap gap-2">
            {['Bay of Bengal', 'Teesta', 'Cricket', 'Terracotta', 'Antibiotic', 'Anime'].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="min-h-[36px] px-3 text-xs bg-subtle text-ink-secondary hover:text-ink rounded-sm transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        )}
      </div>

      {q && (
        <div className="space-y-6">
          <div className="text-xs text-ink-muted">
            Showing {matchingStories.length} {matchingStories.length === 1 ? 'story' : 'stories'},{' '}
            {matchingExplainers.length} {matchingExplainers.length === 1 ? 'explainer' : 'explainers'}, and{' '}
            {matchingGlossary.length} glossary {matchingGlossary.length === 1 ? 'term' : 'terms'} for “{query}”.
          </div>

          {matchingStories.length > 0 && (
            <section className="space-y-4">
              <h2 className="small-caps text-xs font-semibold text-ink">Editions</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {matchingStories.map((story) => (
                  <StoryCard
                    key={story.id}
                    story={story}
                    isDark={isDark}
                    depth={depth}
                    bodyFont={bodyFont}
                    hideImages={hideImages}
                    language={language}
                    isSaved={savedIds.includes(story.id)}
                    isRead={readIds.includes(story.id)}
                    isSpeaking={speakingStoryId === story.id}
                    thread={SAMPLE_THREADS.find((t) => t.id === story.threadId)}
                    onToggleSave={onToggleSave}
                    onMarkRead={onMarkRead}
                    onSpeak={onSpeak}
                    onOpenAsk={onOpenAsk}
                    onOpenShare={onOpenShare}
                    onOpenThread={onOpenThread}
                  />
                ))}
              </div>
            </section>
          )}

          {matchingExplainers.length > 0 && (
            <section className="space-y-3">
              <h2 className="small-caps text-xs font-semibold text-ink">Explainers</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchingExplainers.map((e) => (
                  <div key={e.id} className="p-4 bg-surface border border-rule rounded-sm space-y-1">
                    <div className="small-caps text-[11px] text-ink-muted">{e.category}</div>
                    <h3 className="font-editorial font-semibold text-ink text-lg">{e.title}</h3>
                    <p className="text-xs text-ink-secondary leading-relaxed">{e.subtitle}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {matchingGlossary.length > 0 && (
            <section className="space-y-3">
              <h2 className="small-caps text-xs font-semibold text-ink">Glossary</h2>
              <div className="bg-surface border border-rule rounded-sm divide-y divide-rule">
                {matchingGlossary.map((g) => (
                  <div key={g.term} className="p-4">
                    <div className="font-editorial font-semibold text-ink">{g.term}</div>
                    <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">{g.definition}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {matchingStories.length === 0 &&
            matchingExplainers.length === 0 &&
            matchingGlossary.length === 0 && (
              <div className="p-10 bg-surface border border-rule rounded-sm text-center text-sm text-ink-muted italic">
                Nothing matched “{query}” in the Stage 1 sample library.
              </div>
            )}
        </div>
      )}
    </div>
  );
};
