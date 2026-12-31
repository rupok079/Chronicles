import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Pin,
  RefreshCw,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { NEWS_PORTALS, SECTION_MAP, THEME_OPTIONS } from '../config/sections';
import { BriefingPreferences, SectionId } from '../types/briefing';
import { getKey, setKey } from '../hooks/apiKeys';
import { PWAInstallButton } from './ModalsAndSheets';

interface SettingsDrawerProps {
  open: boolean;
  prefs: BriefingPreferences;
  liveCacheCount: number;
  onClose: () => void;
  onUpdate: <K extends keyof BriefingPreferences>(key: K, value: BriefingPreferences[K]) => void;
  onToggleHidden: (id: SectionId) => void;
  onTogglePinned: (id: SectionId) => void;
  onMoveSection: (id: SectionId, dir: -1 | 1) => void;
  onToggleSource: (sourceId: string) => void;
  onApplyFeedPrefs: () => void;
  onClearLiveCache: () => void;
  onClearReadHistory: () => void;
  onReset: () => void;
}

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({
  open,
  prefs,
  liveCacheCount,
  onClose,
  onUpdate,
  onToggleHidden,
  onTogglePinned,
  onMoveSection,
  onToggleSource,
  onApplyFeedPrefs,
  onClearLiveCache,
  onClearReadHistory,
  onReset,
}) => {


  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-canvas border-l border-rule h-full flex flex-col shadow-paper animate-unfold"
        onClick={(e) => e.stopPropagation()}
        aria-label="Settings"
      >
        <div className="p-4 sm:p-5 border-b border-rule flex items-center justify-between bg-surface">
          <div>
            <div className="small-caps text-[11px] text-ink-muted font-semibold">Preferences</div>
            <h2 className="font-editorial text-2xl font-semibold text-ink">Settings</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-sm text-ink-muted hover:text-ink hover:bg-subtle"
            aria-label="Close settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6">
          {/* Install App */}
          <section className="p-4 bg-surface border border-rule rounded-sm space-y-2.5">
            <h3 className="small-caps text-xs font-semibold text-ink">Install on Mobile</h3>
            <PWAInstallButton />
          </section>

          {/* Appearance Theme — Multi-color Editorial Swatches */}
          <section className="space-y-2.5">
            <h3 className="small-caps text-xs font-semibold text-ink">Color Theme</h3>
            <div className="grid grid-cols-2 gap-2">
              {THEME_OPTIONS.map((opt) => {
                const selected = prefs.theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdate('theme', opt.id as BriefingPreferences['theme'])}
                    className={`min-h-[54px] p-2.5 rounded-sm border text-left transition-all flex flex-col justify-between gap-2 ${
                      selected
                        ? 'border-2 bg-surface shadow-paper'
                        : 'bg-surface border-rule hover:border-rule-strong'
                    }`}
                    style={selected ? { borderColor: 'var(--accent-primary)' } : undefined}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span className="text-xs font-semibold text-ink truncate">{opt.label}</span>
                      <span
                        className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                        style={{ background: opt.bg }}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="flex items-center gap-1" aria-hidden="true">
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
            <p className="text-[11px] text-ink-muted">
              Full 6-season Bangladesh (ষড়ঋতু) color palettes with vivid masthead glows and ribbons. Auto Season matches today&apos;s Bengal season by day and switches to Indigo Dusk at night (Asia/Dhaka).
            </p>
          </section>

          {/* Personalize Live News Portals & Topics */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="small-caps text-xs font-semibold text-ink">Your News Portals &amp; Topics</h3>
              <span className="text-[11px] text-ink-muted tabular-nums">
                {prefs.enabledSources.length}/{NEWS_PORTALS.length} on
              </span>
            </div>
            <p className="text-[11px] text-ink-muted leading-relaxed">
              Every reader can choose their own live newsrooms and boost favorite topics right on their device.
            </p>
            <div className="bg-surface border border-rule rounded-sm divide-y divide-rule">
              {NEWS_PORTALS.map((portal) => {
                const checked = prefs.enabledSources.includes(portal.id);
                return (
                  <label
                    key={portal.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 min-h-[42px] cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className={`text-xs font-semibold text-ink truncate ${/[\u0980-\u09FF]/.test(portal.name) ? 'font-bengali' : ''}`}>
                        {portal.name}
                      </div>
                      <div className="text-[10px] text-ink-muted">{portal.region}</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleSource(portal.id)}
                      className="w-4 h-4 accent-[#7C2D36] shrink-0"
                    />
                  </label>
                );
              })}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="topic-keywords" className="text-[11px] font-semibold text-ink block">
                Boost topics (comma-separated)
              </label>
              <input
                id="topic-keywords"
                type="text"
                value={prefs.topicKeywords}
                onChange={(e) => onUpdate('topicKeywords', e.target.value)}
                placeholder="e.g. Dhaka, cricket, medicine, AI, history"
                className="w-full min-h-[40px] px-3 rounded-sm border border-rule bg-surface text-xs text-ink placeholder:text-ink-muted"
              />
            </div>
            <button
              type="button"
              onClick={onApplyFeedPrefs}
              className="w-full min-h-[40px] px-3 rounded-sm bg-accent-primary text-white text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Apply &amp; refresh live feed
            </button>
          </section>

          {/* Startup & Edition */}
          <section className="space-y-2.5">
            <h3 className="small-caps text-xs font-semibold text-ink">Startup &amp; Edition</h3>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'morning', label: 'Morning' },
                  { id: 'evening', label: 'Evening' },
                  { id: 'live', label: 'Live RSS' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdate('defaultStartMode', opt.id)}
                  className={`min-h-[40px] px-2 text-xs font-semibold rounded-sm border transition-colors ${
                    prefs.defaultStartMode === opt.id
                      ? 'bg-accent-primary text-white border-transparent'
                      : 'bg-surface border-rule text-ink hover:bg-subtle'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <label className="flex items-center justify-between p-3 bg-surface border border-rule rounded-sm min-h-[48px] cursor-pointer">
              <span className="text-sm text-ink">Open lead story&apos;s Go deeper automatically</span>
              <input
                type="checkbox"
                checked={prefs.autoExpandLead}
                onChange={(e) => onUpdate('autoExpandLead', e.target.checked)}
                className="w-4 h-4 accent-[#7C2D36]"
              />
            </label>
            <label className="flex items-center justify-between p-3 bg-surface border border-rule rounded-sm min-h-[48px] cursor-pointer">
              <span className="text-sm text-ink">Show Bangla date &amp; monsoon bar</span>
              <input
                type="checkbox"
                checked={prefs.showAlmanacBand}
                onChange={(e) => onUpdate('showAlmanacBand', e.target.checked)}
                className="w-4 h-4 accent-[#7C2D36]"
              />
            </label>
          </section>

          {/* Audiobook */}
          <section className="space-y-2.5">
            <h3 className="small-caps text-xs font-semibold text-ink">Audiobook</h3>
            <div className="grid grid-cols-4 gap-2">
              {[0.85, 1, 1.2, 1.4].map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => onUpdate('audioSpeed', spd)}
                  className={`min-h-[40px] text-xs font-semibold tabular-nums rounded-sm border transition-colors ${
                    prefs.audioSpeed === spd
                      ? 'bg-accent-primary text-white border-transparent'
                      : 'bg-surface border-rule text-ink hover:bg-subtle'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
            <label className="flex items-center justify-between p-3 bg-surface border border-rule rounded-sm min-h-[48px] cursor-pointer">
              <span className="text-sm text-ink">Read Go deeper in full edition audio</span>
              <input
                type="checkbox"
                checked={prefs.audioIncludeDeep}
                onChange={(e) => onUpdate('audioIncludeDeep', e.target.checked)}
                className="w-4 h-4 accent-[#7C2D36]"
              />
            </label>
            <p className="text-[11px] text-ink-muted">
              Works in both English and Bangla. On Android, keep Google Speech Services enabled with the Bangla voice pack downloaded.
            </p>
          </section>

          {/* Default Reading Depth */}
          <section className="space-y-2.5">
            <h3 className="small-caps text-xs font-semibold text-ink">Go Deeper Default Depth</h3>
            <div className="grid grid-cols-3 gap-2">
              {(['short', 'standard', 'deep'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onUpdate('depth', lvl)}
                  className={`min-h-[42px] text-xs font-semibold capitalize rounded-sm border transition-colors ${
                    prefs.depth === lvl
                      ? 'bg-accent-primary text-white border-transparent'
                      : 'bg-surface border-rule text-ink hover:bg-subtle'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </section>

          {/* Typography */}
          <section className="space-y-3">
            <h3 className="small-caps text-xs font-semibold text-ink">Typography &amp; Language</h3>
            <div className="grid grid-cols-3 gap-2">
              {(['small', 'medium', 'large'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onUpdate('textSize', sz)}
                  className={`min-h-[40px] text-xs font-semibold capitalize rounded-sm border transition-colors ${
                    prefs.textSize === sz
                      ? 'bg-accent-primary text-white border-transparent'
                      : 'bg-surface border-rule text-ink hover:bg-subtle'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onUpdate('bodyFont', 'sans')}
                className={`min-h-[40px] text-xs font-medium rounded-sm border ${
                  prefs.bodyFont === 'sans'
                    ? 'bg-subtle border-rule-strong text-ink font-semibold'
                    : 'bg-surface border-rule text-ink-secondary'
                }`}
              >
                Clean Sans Body
              </button>
              <button
                type="button"
                onClick={() => onUpdate('bodyFont', 'serif')}
                className={`min-h-[40px] font-book text-xs font-medium rounded-sm border ${
                  prefs.bodyFont === 'serif'
                    ? 'bg-subtle border-rule-strong text-ink font-semibold'
                    : 'bg-surface border-rule text-ink-secondary'
                }`}
              >
                Book Serif Body
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onUpdate('language', 'smart')}
                className={`min-h-[42px] px-1.5 text-[11px] font-medium rounded-sm border ${
                  prefs.language === 'smart'
                    ? 'bg-accent-primary text-white border-transparent font-semibold'
                    : 'bg-surface border-rule text-ink-secondary'
                }`}
              >
                Smart (বাংলা/EN)
              </button>
              <button
                type="button"
                onClick={() => onUpdate('language', 'en')}
                className={`min-h-[42px] text-xs font-medium rounded-sm border ${
                  prefs.language === 'en'
                    ? 'bg-subtle border-rule-strong text-ink font-semibold'
                    : 'bg-surface border-rule text-ink-secondary'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onUpdate('language', 'bn')}
                className={`min-h-[42px] font-bengali text-xs font-medium rounded-sm border ${
                  prefs.language === 'bn'
                    ? 'bg-subtle border-rule-strong text-ink font-semibold'
                    : 'bg-surface border-rule text-ink-secondary'
                }`}
              >
                বাংলা
              </button>
            </div>
            <p className="text-[11px] text-ink-muted">
              Smart keeps Bangladesh news, culture &amp; history in Bangla while world, science, and sports stay in English. You can still flip any card individually.
            </p>
          </section>

          {/* Visual Controls */}
          <section className="space-y-2">
            <h3 className="small-caps text-xs font-semibold text-ink">Reading Comfort</h3>
            <label className="flex items-center justify-between p-3 bg-surface border border-rule rounded-sm min-h-[48px] cursor-pointer">
              <span className="text-sm text-ink">Hide images</span>
              <input
                type="checkbox"
                checked={prefs.hideImages}
                onChange={(e) => onUpdate('hideImages', e.target.checked)}
                className="w-4 h-4 accent-[#7C2D36]"
              />
            </label>
            <label className="flex items-center justify-between p-3 bg-surface border border-rule rounded-sm min-h-[48px] cursor-pointer">
              <span className="text-sm text-ink">Reduce paper texture &amp; decoration</span>
              <input
                type="checkbox"
                checked={prefs.reduceDecoration}
                onChange={(e) => onUpdate('reduceDecoration', e.target.checked)}
                className="w-4 h-4 accent-[#7C2D36]"
              />
            </label>
            <label className="flex items-center justify-between p-3 bg-surface border border-rule rounded-sm min-h-[48px] cursor-pointer">
              <span className="text-sm text-ink">Spoiler-free by default (movies, anime, games)</span>
              <input
                type="checkbox"
                checked={prefs.defaultSpoilerFree}
                onChange={(e) => onUpdate('defaultSpoilerFree', e.target.checked)}
                className="w-4 h-4 accent-[#7C2D36]"
              />
            </label>
            <label className="flex items-center justify-between p-3 bg-surface border border-rule rounded-sm min-h-[48px] cursor-pointer">
              <span className="text-sm text-ink">Dim stories I have already opened</span>
              <input
                type="checkbox"
                checked={prefs.dimReadStories}
                onChange={(e) => onUpdate('dimReadStories', e.target.checked)}
                className="w-4 h-4 accent-[#7C2D36]"
              />
            </label>
          </section>

          {/* Offline Cache & History */}
          <section className="space-y-2.5">
            <h3 className="small-caps text-xs font-semibold text-ink">Offline Storage &amp; History</h3>
            <div className="bg-surface border border-rule rounded-sm divide-y divide-rule">
              <div className="flex items-center justify-between gap-3 p-3">
                <div className="min-w-0">
                  <div className="text-sm text-ink">Cached live stories</div>
                  <div className="text-[11px] text-ink-muted tabular-nums">
                    {liveCacheCount} stored on this device for offline reading
                  </div>
                </div>
                <button
                  type="button"
                  disabled={liveCacheCount === 0}
                  onClick={onClearLiveCache}
                  className="inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-sm border border-rule text-xs font-medium text-ink-secondary hover:text-ink hover:bg-subtle disabled:opacity-40 shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 p-3">
                <div className="min-w-0">
                  <div className="text-sm text-ink">Read history</div>
                  <div className="text-[11px] text-ink-muted tabular-nums">
                    {prefs.readIds.length} opened · {prefs.savedIds.length} saved
                  </div>
                </div>
                <button
                  type="button"
                  disabled={prefs.readIds.length === 0}
                  onClick={onClearReadHistory}
                  className="inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-sm border border-rule text-xs font-medium text-ink-secondary hover:text-ink hover:bg-subtle disabled:opacity-40 shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            </div>
          </section>

          {/* Section Order, Pin & Visibility */}
          <section className="space-y-2.5">
            <h3 className="small-caps text-xs font-semibold text-ink">Manage Sections</h3>
            <p className="text-xs text-ink-muted">
              Reorder, pin, or hide sections from your Today bar.
            </p>
            <div className="bg-surface border border-rule rounded-sm divide-y divide-rule">
              {prefs.sectionOrder.map((id, idx) => {
                const sec = SECTION_MAP[id];
                const hidden = prefs.hiddenSections.includes(id);
                const pinned = prefs.pinnedSections.includes(id);
                return (
                  <div
                    key={id}
                    className={`flex items-center justify-between gap-2 px-3 py-2 min-h-[46px] ${
                      hidden ? 'opacity-50' : ''
                    }`}
                  >
                    <span className="text-sm text-ink truncate flex-1">{sec.shortName}</span>
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => onTogglePinned(id)}
                        className={`min-w-[34px] min-h-[34px] flex items-center justify-center rounded-sm hover:bg-subtle ${
                          pinned ? 'text-accent-primary' : 'text-ink-muted'
                        }`}
                        aria-label={`Pin ${sec.shortName}`}
                        title={pinned ? 'Pinned' : 'Pin'}
                      >
                        <Pin className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onMoveSection(id, -1)}
                        disabled={idx === 0}
                        className="min-w-[34px] min-h-[34px] flex items-center justify-center rounded-sm text-ink-muted hover:text-ink hover:bg-subtle disabled:opacity-30"
                        aria-label={`Move ${sec.shortName} up`}
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onMoveSection(id, 1)}
                        disabled={idx === prefs.sectionOrder.length - 1}
                        className="min-w-[34px] min-h-[34px] flex items-center justify-center rounded-sm text-ink-muted hover:text-ink hover:bg-subtle disabled:opacity-30"
                        aria-label={`Move ${sec.shortName} down`}
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleHidden(id)}
                        disabled={id === 'top-stories'}
                        className="min-w-[34px] min-h-[34px] flex items-center justify-center rounded-sm text-ink-muted hover:text-ink hover:bg-subtle disabled:opacity-25"
                        aria-label={hidden ? `Show ${sec.shortName}` : `Hide ${sec.shortName}`}
                      >
                        {hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Connected Services (Read-Only — Keys live in Google AI Studio Secrets, never inside the app) */}
          <section className="p-4 bg-surface border border-rule rounded-sm space-y-3">
            <h3 className="small-caps text-xs font-semibold text-ink">Your API keys</h3>
            <p className="text-[11px] text-ink-muted leading-relaxed">
              Keys are saved on this device and sent to the Chronicles server only to make your own requests.
              News works without any key. Questions need a Gemini key from aistudio.google.com.
            </p>
            {([['gemini', 'Gemini key'], ['gnews', 'GNews key (optional)'], ['newsapi', 'NewsAPI key (optional)']] as const).map(
              ([name, label]) => (
                <label key={name} className="block text-[11px] font-semibold text-ink">
                  {label}
                  <input
                    type="password"
                    autoComplete="off"
                    defaultValue={getKey(name)}
                    onChange={(e) => setKey(name, e.target.value)}
                    className="mt-1 w-full min-h-[40px] px-3 rounded-sm border border-rule bg-canvas text-xs"
                  />
                </label>
              )
            )}
          </section>

          <section className="pt-2 pb-6">
            <button
              type="button"
              onClick={onReset}
              className="w-full min-h-[42px] flex items-center justify-center gap-2 rounded-sm border border-rule-strong text-xs font-medium text-ink-secondary hover:text-ink hover:bg-subtle transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset preferences to defaults</span>
            </button>
          </section>
        </div>
      </aside>
    </div>
  );
};
