/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { keyHeaders } from './hooks/apiKeys';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Calendar,
  CloudRain,
  GitBranch,
  Headphones,
  Newspaper,
  Palette,
  Radio,
  RefreshCw,
  Search,
  Settings,
  Square,
  Sun,
} from 'lucide-react';
import {
  GENERATED_ASSETS,
  getSectionAccent,
  SECTION_MAP,
  THEME_OPTIONS,
} from './config/sections';
import {
  COMING_UP,
  EDITION_META,
  SAMPLE_STORIES,
  SAMPLE_THREADS,
  THIS_DAY_IN_HISTORY,
} from './data/sampleEdition';
import { useBriefingPrefs } from './hooks/useBriefingPrefs';
import { EditionKey, NavTab, SectionId, StoryItem } from './types/briefing';
import { getBanglaAlmanac } from './utils/banglaCalendar';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { LearnView } from './components/LearnView';
import {
  AskSheet,
  OfflineIndicator,
  ShareSheet,
} from './components/ModalsAndSheets';
import { SavedView, SearchView, ThreadsView } from './components/SecondaryViews';
import { SettingsDrawer } from './components/SettingsDrawer';
import { StoryCard } from './components/StoryCard';

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'today', label: 'Today', icon: Newspaper },
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'threads', label: 'Threads', icon: GitBranch },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'search', label: 'Search', icon: Search },
];

const AUDIO_SPEEDS = [0.85, 1, 1.2, 1.4];
const LIVE_CACHE_KEY = 'briefing_live_cache_v1';

interface FeedHealth {
  id: string;
  name: string;
  status: 'ok' | 'empty' | 'error';
  count: number;
  error?: string;
}

interface LiveNewsCache {
  fetchedAt: string;
  stories: StoryItem[];
  health: FeedHealth[];
  usedApis: string[];
  rssOnlyFallback?: boolean;
}

function loadLiveCache(): LiveNewsCache | null {
  try {
    const raw = localStorage.getItem(LIVE_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LiveNewsCache;
    if (!Array.isArray(parsed.stories) || !Array.isArray(parsed.health)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function buildNarrationScript(story: StoryItem, useBangla: boolean, includeDeep: boolean): string {
  const headline = useBangla && story.headlineBn ? story.headlineBn : story.headline;
  const summary = useBangla && story.summaryBn ? story.summaryBn : story.summary;
  const parts = [headline, summary];

  if (includeDeep) {
    if (useBangla) {
      if (story.deep.startFromZeroBn) {
        parts.push(`একদম শুরু থেকে: ${story.deep.startFromZeroBn}`);
      }
      if (story.deep.whyNowBn) {
        parts.push(`কেন এখন গুরুত্বপূর্ণ: ${story.deep.whyNowBn}`);
      }
      if (story.deep.bangladeshImpactBn) {
        parts.push(`বাংলাদেশের জন্য তাৎপর্য: ${story.deep.bangladeshImpactBn}`);
      }
    } else {
      if (story.deep.startFromZero?.text) {
        parts.push(`Starting from the basics: ${story.deep.startFromZero.text}`);
      }
      if (story.deep.whyNow?.text) {
        parts.push(`Why now: ${story.deep.whyNow.text}`);
      }
      if (story.deep.bangladeshImpact?.text) {
        parts.push(`Bangladesh impact: ${story.deep.bangladeshImpact.text}`);
      }
      if (story.deep.science?.principle) {
        parts.push(`Science background: ${story.deep.science.principle}`);
      }
    }
  }
  return parts.join('. ');
}

export default function App() {
  const {
    prefs,
    isDark,
    update,
    toggleSaved,
    markRead,
    toggleSource,
    clearReadHistory,
    toggleSectionHidden,
    toggleSectionPinned,
    moveSection,
    resetPrefs,
  } = useBriefingPrefs();

  const [activeNav, setActiveNav] = useState<NavTab>('today');
  const [dataMode, setDataMode] = useState<'sample' | 'live'>(() =>
    prefs.defaultStartMode === 'live' ? 'live' : 'sample'
  );
  const [edition, setEdition] = useState<EditionKey>(() =>
    prefs.defaultStartMode === 'evening' ? 'evening' : 'morning'
  );
  const [activeSection, setActiveSection] = useState<SectionId>('top-stories');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [askStory, setAskStory] = useState<StoryItem | null>(null);
  const [shareStory, setShareStory] = useState<StoryItem | null>(null);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(SAMPLE_THREADS[0].id);
  const [refreshNotice, setRefreshNotice] = useState<string | null>(null);

  // Stage 2: Live RSS & optional NewsAPI/GNews state (with offline cache)
  const [liveCache, setLiveCache] = useState<LiveNewsCache | null>(() => loadLiveCache());
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveError, setLiveError] = useState<string | null>(null);
  const [showFeedHealth, setShowFeedHealth] = useState(false);

  // Audiobook Player state
  const [audioQueue, setAudioQueue] = useState<StoryItem[]>([]);
  const [audioIndex, setAudioIndex] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioPaused, setAudioPaused] = useState(false);
  const [audioModeLabel, setAudioModeLabel] = useState('Audiobook');
  const [audioLangMap, setAudioLangMap] = useState<Record<string, boolean>>({});
  const [hasBanglaVoice, setHasBanglaVoice] = useState(true);
  const audioRunId = useRef(0);
  const didInitialLiveCheck = useRef(false);
  const audioSpeed = AUDIO_SPEEDS.includes(prefs.audioSpeed) ? prefs.audioSpeed : 1;

  const touchStartX = useRef<number | null>(null);

  const almanac = useMemo(() => {
    if (dataMode === 'live') {
      return getBanglaAlmanac(new Date());
    }
    const editionDates: Record<EditionKey, string> = {
      morning: '2026-12-29T06:30:00+06:00',
      evening: '2026-12-28T18:30:00+06:00',
      earlier: '2026-12-27T06:30:00+06:00',
    };
    return getBanglaAlmanac(new Date(editionDates[edition]));
  }, [dataMode, edition]);

  // Detect browser Bengali TTS voice availability & cleanup speech on unmount
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const checkVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        setHasBanglaVoice(voices.some((v) => v.lang.toLowerCase().startsWith('bn')));
      }
    };
    checkVoices();
    window.speechSynthesis.addEventListener('voiceschanged', checkVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', checkVoices);
      window.speechSynthesis.cancel();
    };
  }, []);

  const stopAudio = useCallback(() => {
    audioRunId.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setAudioPlaying(false);
    setAudioPaused(false);
    setAudioQueue([]);
    setAudioIndex(0);
  }, []);

  const speakQueueItem = useCallback(
    (queue: StoryItem[], index: number, speed: number, langMap: Record<string, boolean>, singleMode: boolean) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      const item = queue[index];
      if (!item) {
        stopAudio();
        return;
      }

      const runId = ++audioRunId.current;
      window.speechSynthesis.cancel();

      const useBangla =
        langMap[item.id] ??
        (!!item.headlineBn &&
          (prefs.language === 'bn' || (prefs.language === 'smart' && !!item.preferBangla)));

      const text = buildNarrationScript(item, useBangla, singleMode);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = speed;

      const voices = window.speechSynthesis.getVoices();
      if (useBangla) {
        const bnVoice = voices.find((v) => v.lang.toLowerCase().startsWith('bn'));
        utterance.lang = bnVoice?.lang || 'bn-BD';
        if (bnVoice) utterance.voice = bnVoice;
      } else {
        const enVoice = voices.find(
          (v) => v.lang === 'en-GB' || v.lang === 'en-US' || v.lang.startsWith('en')
        );
        utterance.lang = enVoice?.lang || 'en-GB';
        if (enVoice) utterance.voice = enVoice;
      }

      utterance.onend = () => {
        if (audioRunId.current !== runId) return;
        if (index + 1 < queue.length) {
          setAudioIndex(index + 1);
          speakQueueItem(queue, index + 1, speed, langMap, singleMode);
        } else {
          setAudioPlaying(false);
          setAudioPaused(false);
        }
      };
      utterance.onerror = () => {
        if (audioRunId.current !== runId) return;
        setAudioPlaying(false);
        setAudioPaused(false);
      };

      setAudioPlaying(true);
      setAudioPaused(false);
      window.speechSynthesis.speak(utterance);
    },
    [prefs.language, stopAudio]
  );

  const handleListenStory = (story: StoryItem, useBangla: boolean) => {
    const activeId = audioPlaying ? audioQueue[audioIndex]?.id : null;
    if (activeId === story.id) {
      stopAudio();
      return;
    }
    const q = [story];
    const lm = { [story.id]: useBangla };
    setAudioQueue(q);
    setAudioIndex(0);
    setAudioLangMap(lm);
    setAudioModeLabel('Story Audiobook');
    speakQueueItem(q, 0, audioSpeed, lm, true);
  };

  const handlePlayEdition = () => {
    if (audioPlaying && audioQueue.length > 1) {
      stopAudio();
      return;
    }
    const queue =
      dataMode === 'live' && liveCache
        ? liveCache.stories.filter((s) => s.featuredInTop).slice(0, 12)
        : SAMPLE_STORIES.filter((s) => s.edition === edition && (s.featuredInTop || s.isTopHero));
    if (queue.length === 0) return;
    const lm: Record<string, boolean> = {};
    queue.forEach((s) => {
      lm[s.id] =
        !!s.headlineBn &&
        (prefs.language === 'bn' || (prefs.language === 'smart' && !!s.preferBangla));
    });
    setAudioQueue(queue);
    setAudioIndex(0);
    setAudioLangMap(lm);
    setAudioModeLabel(dataMode === 'live' ? 'Live Audiobook' : 'Edition Audiobook');
    speakQueueItem(queue, 0, audioSpeed, lm, prefs.audioIncludeDeep);
  };

  const handleTogglePlayPause = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (audioPlaying && !audioPaused) {
      window.speechSynthesis.pause();
      setAudioPaused(true);
    } else if (audioPlaying && audioPaused) {
      window.speechSynthesis.resume();
      setAudioPaused(false);
    } else if (audioQueue.length > 0) {
      speakQueueItem(
        audioQueue,
        audioIndex,
        audioSpeed,
        audioLangMap,
        audioQueue.length === 1 || prefs.audioIncludeDeep
      );
    }
  };

  const handlePrevTrack = () => {
    if (audioIndex <= 0) return;
    const nextIdx = audioIndex - 1;
    setAudioIndex(nextIdx);
    speakQueueItem(
      audioQueue,
      nextIdx,
      audioSpeed,
      audioLangMap,
      audioQueue.length === 1 || prefs.audioIncludeDeep
    );
  };

  const handleNextTrack = () => {
    if (audioIndex >= audioQueue.length - 1) return;
    const nextIdx = audioIndex + 1;
    setAudioIndex(nextIdx);
    speakQueueItem(
      audioQueue,
      nextIdx,
      audioSpeed,
      audioLangMap,
      audioQueue.length === 1 || prefs.audioIncludeDeep
    );
  };

  const handleCycleSpeed = () => {
    const idx = AUDIO_SPEEDS.indexOf(audioSpeed);
    const nextSpeed = AUDIO_SPEEDS[(idx + 1) % AUDIO_SPEEDS.length];
    update('audioSpeed', nextSpeed);
    if (audioPlaying && !audioPaused && audioQueue.length > 0) {
      speakQueueItem(
        audioQueue,
        audioIndex,
        nextSpeed,
        audioLangMap,
        audioQueue.length === 1 || prefs.audioIncludeDeep
      );
    }
  };

  // Ordered visible sections with pinned sections respected right after Top Stories
  const visibleSections = useMemo(() => {
    const visible = prefs.sectionOrder.filter((id) => !prefs.hiddenSections.includes(id));
    const pinned = visible.filter((id) => prefs.pinnedSections.includes(id));
    const rest = visible.filter((id) => !prefs.pinnedSections.includes(id));
    return [...pinned, ...rest];
  }, [prefs.sectionOrder, prefs.hiddenSections, prefs.pinnedSections]);

  const currentSection: SectionId = visibleSections.includes(activeSection)
    ? activeSection
    : 'top-stories';

  const editionMeta = EDITION_META[edition];

  const storiesForView = useMemo(() => {
    const pool =
      dataMode === 'live'
        ? liveCache?.stories ?? []
        : SAMPLE_STORIES.filter((s) => s.edition === edition);
    if (currentSection === 'top-stories') {
      const tops = pool.filter((s) => s.featuredInTop || s.isTopHero);
      return tops.length > 0 ? tops : pool;
    }
    return pool.filter((s) => s.section === currentSection);
  }, [dataMode, liveCache, edition, currentSection]);

  const leadStory = storiesForView.find((s) => s.isTopHero) ?? storiesForView[0];
  const secondaryStories = leadStory
    ? storiesForView.filter((s) => s.id !== leadStory.id)
    : [];

  const fetchLiveNews = useCallback(
    async (forceRefresh: boolean, stayOnCurrentMode = false) => {
      setLiveLoading(true);
      setLiveError(null);
      try {
        const params = new URLSearchParams();
        if (forceRefresh) params.set('refresh', '1');
        if (prefs.enabledSources.length > 0) {
          params.set('sources', prefs.enabledSources.join(','));
        }
        if (prefs.topicKeywords.trim()) {
          params.set('topics', prefs.topicKeywords.trim());
        }
        const query = params.toString();
        const response = await fetch(query ? `/api/news?${query}` : '/api/news', {
          headers: keyHeaders('gnews', 'newsapi'),
        });
        if (!response.ok) {
          throw new Error(`Server returned ${response.status}`);
        }
        const data = (await response.json()) as {
          fetchedAt: string;
          stories: Array<Omit<StoryItem, 'edition'> & { section: string }>;
          health: FeedHealth[];
          usedApis?: string[];
          rssOnlyFallback?: boolean;
        };

        const normalizedStories: StoryItem[] = (data.stories || []).map((raw, idx) => {
          const validSection: SectionId = raw.section in SECTION_MAP ? (raw.section as SectionId) : 'world';
          return {
            ...raw,
            section: validSection,
            edition: 'morning',
            isTopHero: idx === 0,
          };
        });

        const nextCache: LiveNewsCache = {
          fetchedAt: data.fetchedAt || new Date().toISOString(),
          stories: normalizedStories,
          health: Array.isArray(data.health) ? data.health : [],
          usedApis: Array.isArray(data.usedApis) ? data.usedApis : [],
          rssOnlyFallback: data.rssOnlyFallback,
        };

        setLiveCache(nextCache);
        if (!stayOnCurrentMode) {
          setDataMode('live');
          setActiveSection('top-stories');
        }
        try {
          localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(nextCache));
        } catch {
          // Storage quota full; keep in memory
        }

        const okFeeds = nextCache.health.filter((h) => h.status === 'ok').length;
        const totalFeeds = nextCache.health.length || 10;
        if (normalizedStories.length === 0) {
          setLiveError('No live stories matched your selected portals right now. Enable more portals in Settings.');
        } else if (!stayOnCurrentMode || forceRefresh) {
          setRefreshNotice(
            `Updated ${normalizedStories.length} live stories from ${okFeeds} of ${totalFeeds} portals${
              nextCache.usedApis.length > 0 ? ` + ${nextCache.usedApis.join(', ')}` : ''
            }.`
          );
          setTimeout(() => setRefreshNotice(null), 5000);
        }
      } catch {
        setLiveError(
          liveCache && liveCache.stories.length > 0
            ? 'Could not refresh live feeds right now — showing your last downloaded live edition.'
            : 'Could not reach live RSS feeds right now. Check your connection and try again.'
        );
      } finally {
        setLiveLoading(false);
      }
    },
    [liveCache, prefs.enabledSources, prefs.topicKeywords]
  );

  const handleSelectLiveMode = () => {
    setDataMode('live');
    setActiveSection('top-stories');
    const ageMs = liveCache?.fetchedAt ? Date.now() - new Date(liveCache.fetchedAt).getTime() : Infinity;
    if (!liveCache || liveCache.stories.length === 0 || ageMs > 15 * 60 * 1000) {
      void fetchLiveNews(false);
    }
  };

  const handleApplyFeedPrefs = () => {
    setSettingsOpen(false);
    void fetchLiveNews(false, false);
  };

  const handleClearLiveCache = () => {
    try {
      localStorage.removeItem(LIVE_CACHE_KEY);
    } catch {
      // ignore storage errors
    }
    setLiveCache(null);
    setLiveError(null);
    if (dataMode === 'live') {
      setDataMode('sample');
    }
    setRefreshNotice('Cleared cached live stories from this device.');
    setTimeout(() => setRefreshNotice(null), 3500);
  };

  // Auto-refresh fresh live news on every app visit when cache is missing or > 15 minutes old
  useEffect(() => {
    if (didInitialLiveCheck.current) return;
    didInitialLiveCheck.current = true;
    const ageMs = liveCache?.fetchedAt ? Date.now() - new Date(liveCache.fetchedAt).getTime() : Infinity;
    const isStale = !liveCache || liveCache.stories.length === 0 || ageMs > 15 * 60 * 1000;
    if (isStale && (typeof navigator === 'undefined' || navigator.onLine)) {
      void fetchLiveNews(false, prefs.defaultStartMode !== 'live');
    }
  }, [prefs.defaultStartMode, liveCache, fetchLiveNews]);

  const handleOpenThread = (threadId: string) => {
    setSelectedThreadId(threadId);
    setActiveNav('threads');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || activeNav !== 'today') return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 70) return;
    const idx = visibleSections.indexOf(currentSection);
    if (dx < 0 && idx < visibleSections.length - 1) {
      setActiveSection(visibleSections[idx + 1]);
    } else if (dx > 0 && idx > 0) {
      setActiveSection(visibleSections[idx - 1]);
    }
  };

  const scaleClass =
    prefs.textSize === 'small'
      ? 'text-scale-small'
      : prefs.textSize === 'large'
      ? 'text-scale-large'
      : 'text-scale-medium';

  const currentAccent = getSectionAccent(currentSection, isDark);
  const currentAudioStory = audioQueue[audioIndex];
  const speakingStoryId = currentAudioStory && audioPlaying ? currentAudioStory.id : null;
  const isBanglaTrack = currentAudioStory
    ? audioLangMap[currentAudioStory.id] ??
      (!!currentAudioStory.headlineBn &&
        (prefs.language === 'bn' || (prefs.language === 'smart' && !!currentAudioStory.preferBangla)))
    : false;
  const askDefaultBangla =
    prefs.language === 'bn' || (prefs.language === 'smart' && !!askStory?.preferBangla);
  const healthyFeedCount = liveCache ? liveCache.health.filter((h) => h.status === 'ok').length : 0;

  return (
    <div
      className={`min-h-dvh bg-canvas text-ink paper-texture flex flex-col ${scaleClass}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Compact single-row Top Bar (3-zone contract, <= 52px on mobile) */}
      <header className="sticky top-0 z-30 h-13 sm:h-15 bg-canvas/95 backdrop-blur-sm border-b border-rule">
        <div
          className="h-[5px] w-full"
          style={{
            background: 'var(--ribbon-gradient)',
          }}
        />
        <div className="max-w-6xl mx-auto h-[calc(100%-5px)] px-4 sm:px-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              setActiveNav('today');
              setActiveSection('top-stories');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-editorial text-xl sm:text-2xl font-bold tracking-tight whitespace-nowrap shrink-0"
            style={{ color: 'var(--accent-primary)' }}
          >
            Briefing
          </button>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-secondary"
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    active
                      ? 'text-ink border-accent-primary font-semibold'
                      : 'border-transparent hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 shrink-0 relative">
            <button
              type="button"
              onClick={() => setThemeMenuOpen((v) => !v)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-sm hover:bg-subtle transition-colors"
              style={{ color: 'var(--accent-primary)' }}
              aria-label="Switch season theme"
              title="Season themes"
            >
              <Palette className="w-5 h-5" />
            </button>
            {themeMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setThemeMenuOpen(false)}
                  aria-hidden="true"
                />
                <div className="absolute right-0 top-12 z-50 w-64 bg-surface border border-rule-strong rounded-sm shadow-paper p-2.5 space-y-1.5 animate-unfold">
                  <div className="px-1.5 py-0.5 small-caps text-[10px] font-semibold text-ink-muted">
                    6 Bengal Seasons &amp; Themes
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {THEME_OPTIONS.map((opt) => {
                      const active = prefs.theme === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            update('theme', opt.id);
                            setThemeMenuOpen(false);
                          }}
                          className={`p-2 rounded-sm border text-left transition-colors space-y-1.5 ${
                            active ? 'border-2 bg-subtle' : 'border-rule bg-canvas hover:bg-subtle'
                          }`}
                          style={active ? { borderColor: 'var(--accent-primary)' } : undefined}
                        >
                          <div className="text-[11px] font-semibold text-ink truncate leading-tight">
                            {opt.label}
                          </div>
                          <div className="flex gap-0.5" aria-hidden="true">
                            {opt.swatches.map((hex) => (
                              <span
                                key={hex}
                                className="h-1.5 flex-1 rounded-full"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-sm text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
              aria-label="Open settings"
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 ${
          audioQueue.length > 0 ? 'pb-40 md:pb-28' : 'pb-24 md:pb-12'
        } space-y-6`}
      >
        {refreshNotice && (
          <div className="p-3 bg-surface border border-rule-strong rounded-sm text-xs text-ink-secondary animate-unfold">
            {refreshNotice}
          </div>
        )}
        {liveError && (
          <div className="p-3 bg-inset border border-rule-strong rounded-sm text-xs text-ink animate-unfold">
            {liveError}
          </div>
        )}

        {activeNav === 'today' && (
          <div className="space-y-6 animate-unfold">
            {/* Editorial Masthead */}
            <section className="space-y-4">
              {/* Newspaper Almanac Band: English Date · Bangla Date · Season & Monsoon Watch */}
              {prefs.showAlmanacBand && (
                <div
                  className="rounded-sm border border-rule-strong px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs shadow-paper"
                  style={{
                    background: 'var(--masthead-glow)',
                  }}
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-ink">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <Calendar className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                      <span>{almanac.englishDate}</span>
                    </span>
                    <span className="text-ink-muted" aria-hidden="true">·</span>
                    <span className="font-bengali font-semibold" style={{ color: 'var(--accent-teal)' }}>
                      {almanac.banglaWeekday}, {almanac.banglaDate}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-ink-secondary">
                    <span className="inline-flex items-center gap-1 font-semibold">
                      {almanac.isMonsoon ? (
                        <CloudRain className="w-3.5 h-3.5" style={{ color: 'var(--accent-teal)' }} />
                      ) : (
                        <Sun className="w-3.5 h-3.5" style={{ color: 'var(--accent-gold)' }} />
                      )}
                      <span className="font-bengali" style={{ color: 'var(--accent-primary)' }}>{almanac.seasonBn}</span>
                      <span>({almanac.monsoonStatus})</span>
                    </span>
                    <span className="hidden lg:inline text-ink-muted" aria-hidden="true">·</span>
                    <span className="hidden lg:inline text-ink-muted tabular-nums">
                      {almanac.daylightNote}
                    </span>
                  </div>
                </div>
              )}

              <div
                className="rounded-sm border border-rule p-4 sm:p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3 shadow-paper"
                style={{ background: 'var(--masthead-glow)' }}
              >
                <div className="space-y-1">
                  <div className="small-caps text-xs font-semibold tabular-nums" style={{ color: 'var(--accent-teal)' }}>
                    {dataMode === 'live'
                      ? `Live Desk · ${
                          liveCache?.fetchedAt
                            ? new Date(liveCache.fetchedAt).toLocaleTimeString('en-BD', {
                                hour: 'numeric',
                                minute: '2-digit',
                                timeZone: 'Asia/Dhaka',
                              }) + ' BST'
                            : 'Fetching…'
                        }`
                      : `Dhaka Desk · ${editionMeta.timeLabel}`}
                  </div>
                  <h1
                    className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.1] headline-balance"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {dataMode === 'live'
                      ? prefs.language === 'bn'
                        ? 'সরাসরি সংবাদ সংস্করণ'
                        : 'Live RSS Edition'
                      : prefs.language === 'bn'
                      ? editionMeta.titleBn
                      : editionMeta.title}
                  </h1>
                  <p className="font-bengali text-sm text-ink-secondary pt-0.5 max-w-2xl leading-relaxed">
                    {almanac.seasonalNoteBn}
                  </p>
                </div>

                {/* Edition switcher + Live RSS + Listen (Audiobook) + Refresh */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <div className="flex items-center bg-subtle rounded-sm p-0.5">
                    {(
                      [
                        { id: 'morning', label: 'Morning' },
                        { id: 'evening', label: 'Evening' },
                        { id: 'earlier', label: 'Earlier' },
                      ] as const
                    ).map((ed) => (
                      <button
                        key={ed.id}
                        type="button"
                        onClick={() => {
                          setDataMode('sample');
                          setEdition(ed.id);
                          setActiveSection('top-stories');
                        }}
                        className={`min-h-[36px] px-2.5 sm:px-3 text-xs font-semibold rounded-sm whitespace-nowrap transition-colors ${
                          dataMode === 'sample' && edition === ed.id
                            ? 'bg-surface text-ink shadow-sm'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {ed.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={handleSelectLiveMode}
                      className={`inline-flex items-center gap-1 min-h-[36px] px-2.5 sm:px-3 text-xs font-semibold rounded-sm whitespace-nowrap transition-colors ${
                        dataMode === 'live'
                          ? 'bg-surface text-ink shadow-sm'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      <Radio className="w-3 h-3" />
                      <span>Live</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handlePlayEdition}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-sm bg-accent-primary text-white text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    {audioPlaying && audioQueue.length > 1 ? (
                      <Square className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Headphones className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {audioPlaying && audioQueue.length > 1 ? 'Stop audio' : 'Listen to edition'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void fetchLiveNews(true)}
                    disabled={liveLoading}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-sm border border-rule text-xs font-semibold text-ink-secondary hover:text-ink hover:bg-subtle transition-colors disabled:opacity-50"
                    aria-label="Fetch fresh live news"
                    title="Refresh live RSS feeds now"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${liveLoading ? 'animate-spin' : ''}`} />
                    <span className="hidden sm:inline">{liveLoading ? 'Fetching…' : 'Refresh'}</span>
                  </button>
                </div>
              </div>

              {/* Concise Live Source Health Strip */}
              {dataMode === 'live' && liveCache && (
                <div className="bg-surface border border-rule rounded-sm px-3.5 py-2.5 text-xs space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-ink-secondary">
                      <strong className="text-ink tabular-nums">{liveCache.stories.length}</strong> live stories ·{' '}
                      <span className="tabular-nums">
                        {healthyFeedCount}/{liveCache.health.length}
                      </span>{' '}
                      RSS feeds active
                      {liveCache.usedApis.length > 0
                        ? ` · + ${liveCache.usedApis.join(', ')}`
                        : ' · Free RSS sources'}
                      {' · '}Direct article links enabled
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowFeedHealth((v) => !v)}
                      className="text-accent-primary font-semibold hover:underline"
                    >
                      {showFeedHealth ? 'Hide feed status' : 'Feed status'}
                    </button>
                  </div>
                  {showFeedHealth && (
                    <div className="pt-2 border-t border-rule grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-ink-muted">
                      {liveCache.health.map((f) => (
                        <div key={f.id} className="flex items-center justify-between gap-1.5 bg-canvas px-2 py-1 rounded-[2px] border border-rule">
                          <span className="truncate text-ink">{f.name}</span>
                          <span className="tabular-nums shrink-0">
                            {f.status === 'ok' ? `${f.count}` : 'down'}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Daily Masthead Illustration Banner */}
              {!prefs.hideImages && currentSection === 'top-stories' && (
                <figure className="relative overflow-hidden rounded-sm border border-rule bg-subtle">
                  <div className="aspect-[21/8] sm:aspect-[21/6] w-full overflow-hidden">
                    <img
                      src={GENERATED_ASSETS.mastheadRiver}
                      alt="Traditional wooden boats drifting across a quiet Bengal delta river at dawn"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="px-3 py-1.5 bg-surface/95 border-t border-rule flex items-center justify-between text-[11px] text-ink-muted">
                    <span>{editionMeta.greeting}</span>
                    <span className="small-caps shrink-0 ml-2">AI illustration</span>
                  </figcaption>
                </figure>
              )}

              {/* Coming Up Strip — gently tinted */}
              <div
                className="flex items-center gap-4 overflow-x-auto no-scrollbar px-3 py-2 border border-rule rounded-sm text-xs"
                style={{
                  backgroundColor: isDark ? 'rgba(212, 171, 92, 0.10)' : 'rgba(154, 112, 38, 0.08)',
                }}
              >
                <span
                  className="small-caps font-semibold whitespace-nowrap shrink-0"
                  style={{ color: isDark ? '#D4AB5C' : '#8A5D1B' }}
                >
                  Coming up
                </span>
                {COMING_UP.map((item, idx) => (
                  <React.Fragment key={item.title}>
                    {idx > 0 && <span className="text-rule-strong" aria-hidden="true">|</span>}
                    <div className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
                      <span className="font-semibold text-ink tabular-nums">{item.dateLabel}</span>
                      <span className="text-ink-secondary">{item.title}</span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </section>

            {/* Horizontally Scrollable Section Tab Bar */}
            <div className="border-b border-rule -mx-4 px-4 sm:mx-0 sm:px-0">
              <div
                className="flex items-center gap-5 overflow-x-auto no-scrollbar"
                role="tablist"
                aria-label="News sections"
              >
                {visibleSections.map((id) => {
                  const sec = SECTION_MAP[id];
                  const active = currentSection === id;
                  const accent = getSectionAccent(id, isDark);
                  const showBnTab =
                    prefs.language === 'bn' ||
                    (prefs.language === 'smart' &&
                      (id === 'bangladesh' || id === 'arts-culture' || id === 'this-day-history'));
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveSection(id)}
                      className={`min-h-[44px] py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                        showBnTab ? 'font-bengali text-[13px]' : ''
                      } ${active ? 'text-ink' : 'text-ink-muted border-transparent hover:text-ink'}`}
                      style={active ? { borderBottomColor: accent, color: accent } : undefined}
                    >
                      {showBnTab ? sec.nameBn : sec.shortName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section Header when browsing a specific desk */}
            {currentSection !== 'top-stories' && (
              <div
                className="p-4 rounded-sm border border-rule space-y-1"
                style={{
                  borderTopWidth: '3px',
                  borderTopColor: currentAccent,
                  backgroundColor: `${currentAccent}${isDark ? '14' : '0A'}`,
                }}
              >
                <h2
                  className="font-editorial text-2xl sm:text-3xl font-semibold"
                  style={{ color: currentAccent }}
                >
                  {prefs.language === 'bn' || currentSection === 'bangladesh'
                    ? SECTION_MAP[currentSection].nameBn
                    : SECTION_MAP[currentSection].name}
                </h2>
                <p className="text-sm text-ink-secondary">
                  {SECTION_MAP[currentSection].description}
                </p>
              </div>
            )}

            {/* Special section view for This Day in History & Explainers */}
            {currentSection === 'this-day-history' ? (
              <div
                className="bg-surface border border-rule rounded-sm p-5 sm:p-6 space-y-4"
                style={{ borderTopWidth: '3px', borderTopColor: isDark ? '#D6AA5E' : '#8E6220' }}
              >
                {THIS_DAY_IN_HISTORY.map((m) => {
                  const useBn = !!m.preferBangla && !!m.titleBn;
                  return (
                    <div key={m.title} className="pb-4 border-b border-rule last:border-b-0 last:pb-0 space-y-1">
                      <div className="text-xs text-ink-muted tabular-nums">
                        <strong className="text-ink">{m.year}</strong> ·{' '}
                        <span className={useBn ? 'font-bengali' : ''}>{m.region}</span>
                      </div>
                      <h3 className={`${useBn ? 'font-bengali' : 'font-editorial'} text-xl font-semibold text-ink`}>
                        {useBn ? m.titleBn : m.title}
                      </h3>
                      <p className={`${useBn ? 'font-bengali' : ''} text-sm text-ink-secondary leading-relaxed`}>
                        {useBn && m.summaryBn ? m.summaryBn : m.summary}
                      </p>
                      <p className={`${useBn ? 'font-bengali' : ''} text-xs text-ink-muted italic pt-1`}>
                        {useBn && m.whyItMatteredBn ? m.whyItMatteredBn : m.whyItMattered}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : currentSection === 'explainers' ? (
              <div className="bg-surface border border-rule rounded-sm p-6 text-center space-y-3">
                <p className="font-editorial text-xl text-ink">
                  Browse standing background guides in Learn
                </p>
                <p className="text-sm text-ink-secondary">
                  Explainers on the Teesta river, Bengal terracotta architecture, and the Bay of Bengal are ready inside the Study Desk.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveNav('learn')}
                  className="min-h-[42px] px-5 rounded-sm bg-accent-primary text-white text-sm font-medium"
                >
                  Open Learn &amp; Explainers
                </button>
              </div>
            ) : leadStory ? (
              <div className="space-y-5">
                <StoryCard
                  story={leadStory}
                  isDark={isDark}
                  depth={prefs.depth}
                  bodyFont={prefs.bodyFont}
                  hideImages={prefs.hideImages}
                  language={prefs.language}
                  isSaved={prefs.savedIds.includes(leadStory.id)}
                  isRead={prefs.readIds.includes(leadStory.id)}
                  isSpeaking={speakingStoryId === leadStory.id}
                  isHero={true}
                  autoExpand={prefs.autoExpandLead}
                  defaultSpoilerFree={prefs.defaultSpoilerFree}
                  dimIfRead={prefs.dimReadStories}
                  thread={SAMPLE_THREADS.find((t) => t.id === leadStory.threadId)}
                  onToggleSave={toggleSaved}
                  onMarkRead={markRead}
                  onSpeak={handleListenStory}
                  onOpenAsk={setAskStory}
                  onOpenShare={setShareStory}
                  onOpenThread={handleOpenThread}
                />

                {secondaryStories.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
                    {secondaryStories.map((story) => (
                      <StoryCard
                        key={story.id}
                        story={story}
                        isDark={isDark}
                        depth={prefs.depth}
                        bodyFont={prefs.bodyFont}
                        hideImages={prefs.hideImages}
                        language={prefs.language}
                        isSaved={prefs.savedIds.includes(story.id)}
                        isRead={prefs.readIds.includes(story.id)}
                        isSpeaking={speakingStoryId === story.id}
                        defaultSpoilerFree={prefs.defaultSpoilerFree}
                        dimIfRead={prefs.dimReadStories}
                        thread={SAMPLE_THREADS.find((t) => t.id === story.threadId)}
                        onToggleSave={toggleSaved}
                        onMarkRead={markRead}
                        onSpeak={handleListenStory}
                        onOpenAsk={setAskStory}
                        onOpenShare={setShareStory}
                        onOpenThread={handleOpenThread}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-surface border border-rule rounded-sm p-8 text-center space-y-2">
                <p className="font-editorial text-xl text-ink">Quiet in this desk today</p>
                <p className="text-sm text-ink-secondary max-w-md mx-auto">
                  Briefing never pads an edition. Try switching to Morning Edition or another section for more context.
                </p>
              </div>
            )}

            {/* Calm End-of-Edition Colophon */}
            <footer className="pt-8 mt-6 border-t border-rule text-center space-y-1.5">
              <div className="font-editorial italic text-lg text-ink">
                You are caught up — enjoy your day.
              </div>
              <p className="text-xs text-ink-muted max-w-xl mx-auto leading-relaxed">
                {dataMode === 'live'
                  ? 'Live RSS edition pulled from trusted Bangladesh and world newsrooms with deduplication, direct publisher links, and grounded Gemini Q&A. Automatic Stage 3 full Go-deeper generation comes next.'
                  : 'Curated sample edition for offline reading. Tap Live or Refresh to fetch real RSS stories from The Daily Star, Prothom Alo, BBC, Al Jazeera, The Guardian, ESPNcricinfo, and Nature.'}
              </p>
            </footer>
          </div>
        )}

        {activeNav === 'learn' && (
          <LearnView
            isDark={isDark}
            bodyFont={prefs.bodyFont}
            hideImages={prefs.hideImages}
          />
        )}

        {activeNav === 'threads' && (
          <ThreadsView
            isDark={isDark}
            selectedThreadId={selectedThreadId}
            onSelectThread={setSelectedThreadId}
          />
        )}

        {activeNav === 'saved' && (
          <SavedView
            savedIds={prefs.savedIds}
            readIds={prefs.readIds}
            isDark={isDark}
            depth={prefs.depth}
            bodyFont={prefs.bodyFont}
            hideImages={prefs.hideImages}
            language={prefs.language}
            speakingStoryId={speakingStoryId}
            onToggleSave={toggleSaved}
            onMarkRead={markRead}
            onSpeak={handleListenStory}
            onOpenAsk={setAskStory}
            onOpenShare={setShareStory}
            onOpenThread={handleOpenThread}
          />
        )}

        {activeNav === 'search' && (
          <SearchView
            isDark={isDark}
            depth={prefs.depth}
            bodyFont={prefs.bodyFont}
            hideImages={prefs.hideImages}
            language={prefs.language}
            savedIds={prefs.savedIds}
            readIds={prefs.readIds}
            speakingStoryId={speakingStoryId}
            onToggleSave={toggleSaved}
            onMarkRead={markRead}
            onSpeak={handleListenStory}
            onOpenAsk={setAskStory}
            onOpenShare={setShareStory}
            onOpenThread={handleOpenThread}
          />
        )}
      </main>

      {/* Audiobook Player Dock */}
      {audioQueue.length > 0 && (
        <AudioPlayerBar
          queue={audioQueue}
          currentIndex={audioIndex}
          isPlaying={audioPlaying}
          isPaused={audioPaused}
          speed={audioSpeed}
          isDark={isDark}
          isBanglaTrack={isBanglaTrack}
          hasBanglaVoice={hasBanglaVoice}
          modeLabel={audioModeLabel}
          onTogglePlayPause={handleTogglePlayPause}
          onPrev={handlePrevTrack}
          onNext={handleNextTrack}
          onCycleSpeed={handleCycleSpeed}
          onClose={stopAudio}
        />
      )}

      {/* Fixed Bottom Navigation for Mobile (5 items, <= 64px height) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-surface/95 backdrop-blur-md border-t border-rule pb-safe"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-5 h-full max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
                  active ? 'text-accent-primary' : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Icon className="w-[20px] h-[20px]" />
                <span className={`text-[10px] mt-1 tracking-tight ${active ? 'font-semibold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <SettingsDrawer
        open={settingsOpen}
        prefs={prefs}
        liveCacheCount={liveCache?.stories.length ?? 0}
        onClose={() => setSettingsOpen(false)}
        onUpdate={update}
        onToggleHidden={toggleSectionHidden}
        onTogglePinned={toggleSectionPinned}
        onMoveSection={moveSection}
        onToggleSource={toggleSource}
        onApplyFeedPrefs={handleApplyFeedPrefs}
        onClearLiveCache={handleClearLiveCache}
        onClearReadHistory={clearReadHistory}
        onReset={resetPrefs}
      />

      <AskSheet
        story={askStory}
        isDark={isDark}
        defaultBangla={askDefaultBangla}
        onClose={() => setAskStory(null)}
      />

      <ShareSheet
        story={shareStory}
        onClose={() => setShareStory(null)}
      />

      <OfflineIndicator />
    </div>
  );
}
