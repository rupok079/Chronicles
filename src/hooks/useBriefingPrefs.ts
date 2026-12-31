import { useEffect, useState } from 'react';
import { DEFAULT_ENABLED_SOURCES, DEFAULT_SECTION_ORDER } from '../config/sections';
import { BriefingPreferences, SectionId } from '../types/briefing';
import { getBangladeshSeasonKey } from '../utils/banglaCalendar';

const STORAGE_KEY = 'briefing_prefs_v1';

export const DEFAULT_PREFS: BriefingPreferences = {
  theme: 'spring',
  depth: 'standard',
  textSize: 'medium',
  bodyFont: 'sans',
  hideImages: false,
  reduceDecoration: false,
  language: 'smart',
  audioSpeed: 1,
  audioIncludeDeep: false,
  defaultStartMode: 'live',
  autoExpandLead: false,
  showAlmanacBand: true,
  defaultSpoilerFree: true,
  dimReadStories: false,
  enabledSources: DEFAULT_ENABLED_SOURCES,
  topicKeywords: '',
  sectionOrder: DEFAULT_SECTION_ORDER,
  hiddenSections: [],
  pinnedSections: ['top-stories', 'bangladesh', 'geopolitics'],
  savedIds: ['story-bay-corridor'],
  readIds: [],
};

function getDhakaHour(): number {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      hour: 'numeric',
      hour12: false,
      timeZone: 'Asia/Dhaka',
    }).formatToParts(new Date());
    const hourPart = parts.find((p) => p.type === 'hour');
    return hourPart ? parseInt(hourPart.value, 10) : 9;
  } catch {
    return 9;
  }
}

export function resolveActiveTheme(theme: BriefingPreferences['theme']): BriefingPreferences['theme'] {
  return theme;
}

export function resolveIsDark(theme: BriefingPreferences['theme']): boolean {
  return theme === 'midnight';
}

const THEME_META_COLOR: Record<BriefingPreferences['theme'], string> = { spring: '#ffc2d4', summer: '#ffd23f', winter: '#cbb8ff', monsoon: '#7fdcef', autumn: '#ffab8a', midnight: '#0b1050' };

export function useBriefingPrefs() {
  const [prefs, setPrefs] = useState<BriefingPreferences>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PREFS;
      const parsed = JSON.parse(raw) as Partial<BriefingPreferences>;
      const mergedOrder = Array.isArray(parsed.sectionOrder)
        ? [
            ...parsed.sectionOrder.filter((id): id is SectionId =>
              DEFAULT_SECTION_ORDER.includes(id as SectionId)
            ),
            ...DEFAULT_SECTION_ORDER.filter((id) => !parsed.sectionOrder?.includes(id)),
          ]
        : DEFAULT_SECTION_ORDER;
      const validSources = Array.isArray(parsed.enabledSources)
        ? parsed.enabledSources.filter((id) => DEFAULT_ENABLED_SOURCES.includes(id))
        : DEFAULT_ENABLED_SOURCES;
      const validThemes: BriefingPreferences['theme'][] = ['spring', 'summer', 'winter', 'monsoon', 'autumn', 'midnight'];
      let savedTheme: BriefingPreferences['theme'] = parsed.theme ?? 'spring';
      if (!validThemes.includes(savedTheme)) savedTheme = 'spring';
      return {
        ...DEFAULT_PREFS,
        ...parsed,
        theme: savedTheme,
        defaultStartMode: parsed.defaultStartMode ?? 'live',
        enabledSources: validSources.length > 0 ? validSources : DEFAULT_ENABLED_SOURCES,
        sectionOrder: mergedOrder,
      };
    } catch {
      return DEFAULT_PREFS;
    }
  });

  const activeTheme = resolveActiveTheme(prefs.theme);
  const isDark = resolveIsDark(prefs.theme);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage quota failures
    }
  }, [prefs]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.setAttribute('data-theme', activeTheme);
    root.classList.toggle('reduce-decoration', prefs.reduceDecoration);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', THEME_META_COLOR[activeTheme]);
    }
  }, [activeTheme, isDark, prefs.reduceDecoration]);

  const update = <K extends keyof BriefingPreferences>(key: K, value: BriefingPreferences[K]) => {
    setPrefs((prev) => ({ ...prev, [key]: value }));
  };

  const toggleSaved = (id: string) => {
    setPrefs((prev) => ({
      ...prev,
      savedIds: prev.savedIds.includes(id)
        ? prev.savedIds.filter((item) => item !== id)
        : [id, ...prev.savedIds],
    }));
  };

  const markRead = (id: string) => {
    setPrefs((prev) =>
      prev.readIds.includes(id) ? prev : { ...prev, readIds: [...prev.readIds, id] }
    );
  };

  const toggleSectionHidden = (id: SectionId) => {
    if (id === 'top-stories') return;
    setPrefs((prev) => ({
      ...prev,
      hiddenSections: prev.hiddenSections.includes(id)
        ? prev.hiddenSections.filter((s) => s !== id)
        : [...prev.hiddenSections, id],
    }));
  };

  const toggleSectionPinned = (id: SectionId) => {
    setPrefs((prev) => ({
      ...prev,
      pinnedSections: prev.pinnedSections.includes(id)
        ? prev.pinnedSections.filter((s) => s !== id)
        : [...prev.pinnedSections, id],
    }));
  };

  const moveSection = (id: SectionId, dir: -1 | 1) => {
    setPrefs((prev) => {
      const idx = prev.sectionOrder.indexOf(id);
      const next = idx + dir;
      if (idx < 0 || next < 0 || next >= prev.sectionOrder.length) return prev;
      const arr = [...prev.sectionOrder];
      const [item] = arr.splice(idx, 1);
      arr.splice(next, 0, item);
      return { ...prev, sectionOrder: arr };
    });
  };

  const toggleSource = (sourceId: string) => {
    setPrefs((prev) => {
      const has = prev.enabledSources.includes(sourceId);
      if (has && prev.enabledSources.length <= 1) return prev; // keep at least 1 active
      return {
        ...prev,
        enabledSources: has
          ? prev.enabledSources.filter((s) => s !== sourceId)
          : [...prev.enabledSources, sourceId],
      };
    });
  };

  const clearReadHistory = () => {
    setPrefs((prev) => ({ ...prev, readIds: [] }));
  };

  const resetPrefs = () => setPrefs(DEFAULT_PREFS);

  return {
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
  };
}
