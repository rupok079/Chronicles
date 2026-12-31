import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Clock, Search } from 'lucide-react';
import { GENERATED_ASSETS, SECTION_MAP } from '../config/sections';
import {
  DAILY_CAPSULE,
  extractGlossaryEntries,
  SAMPLE_EXPLAINERS,
  THIS_DAY_IN_HISTORY,
} from '../data/sampleEdition';
import { BodyFont } from '../types/briefing';
import { CertaintyTag } from './CertaintyTag';

type LearnTab = 'daily' | 'explainers' | 'glossary';

interface LearnViewProps {
  isDark: boolean;
  bodyFont: BodyFont;
  hideImages: boolean;
}

export const LearnView: React.FC<LearnViewProps> = ({ isDark, bodyFont, hideImages }) => {
  const [subTab, setSubTab] = useState<LearnTab>('daily');
  const [expandedHistoryIdx, setExpandedHistoryIdx] = useState<number | null>(0);
  const [openExplainerId, setOpenExplainerId] = useState<string>(SAMPLE_EXPLAINERS[0].id);
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const proseClass = bodyFont === 'serif' ? 'body-prose-serif' : 'body-prose-sans';
  const glossary = useMemo(() => extractGlossaryEntries(), []);
  const filteredGlossary = glossary.filter(
    (entry) =>
      entry.term.toLowerCase().includes(glossaryQuery.toLowerCase()) ||
      entry.definition.toLowerCase().includes(glossaryQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-unfold">
      <div className="border-b border-rule pb-4">
        <div className="small-caps text-xs text-ink-muted font-semibold">Study Desk</div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink mt-1">
          Learn &amp; Library
        </h1>
        <p className="text-sm text-ink-secondary mt-1.5 max-w-2xl">
          Daily perspective, standing background guides, and terms collected automatically from the stories you read.
        </p>

        <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'daily', label: 'Daily Study' },
            { id: 'explainers', label: 'Explainers' },
            { id: 'glossary', label: `Glossary (${glossary.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id as LearnTab)}
              className={`min-h-[40px] px-4 text-xs font-semibold rounded-sm whitespace-nowrap shrink-0 transition-colors ${
                subTab === tab.id
                  ? 'bg-accent-primary text-white'
                  : 'bg-subtle text-ink-secondary hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'daily' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Daily Knowledge Capsule with Drop Cap */}
          <article
            className="lg:col-span-7 bg-surface border border-rule rounded-sm p-5 sm:p-7 shadow-paper space-y-4"
            style={{ borderTopWidth: '3px', borderTopColor: isDark ? '#8F9AD6' : '#3B4477' }}
          >
            <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
              <span
                className="small-caps font-semibold px-2 py-0.5 rounded-[2px]"
                style={{
                  backgroundColor: isDark ? 'rgba(143,154,214,0.18)' : 'rgba(59,68,119,0.10)',
                  color: isDark ? '#B1BBE8' : '#3B4477',
                }}
              >
                Daily Knowledge Capsule
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                {DAILY_CAPSULE.readMinutes} min
              </span>
            </div>

            {!hideImages && (
              <figure>
                <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-subtle">
                  <img
                    src={GENERATED_ASSETS.philosophyDesk}
                    alt="Warm study desk with books, open journal, and tea"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-1.5 text-[11px] text-ink-muted flex justify-between">
                  <span>Study desk watercolour · Chronicles library</span>
                  <span className="small-caps">AI illustration</span>
                </figcaption>
              </figure>
            )}

            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink headline-balance leading-tight">
              {DAILY_CAPSULE.title}
            </h2>
            <p className="text-xs text-ink-muted small-caps">{DAILY_CAPSULE.discipline}</p>

            <p className={`${proseClass} editorial-dropcap text-ink-secondary leading-[1.78] text-[0.98rem]`}>
              {DAILY_CAPSULE.opening}
            </p>
            {DAILY_CAPSULE.paragraphs.map((p, idx) => (
              <p key={idx} className={`${proseClass} text-ink-secondary leading-[1.78] text-[0.98rem]`}>
                {p}
              </p>
            ))}

            <div className="pt-4 border-t border-rule space-y-1.5">
              <div className="small-caps text-xs font-semibold text-ink">Key takeaway</div>
              <p className="font-editorial italic text-base text-ink leading-relaxed">
                “{DAILY_CAPSULE.takeaway}”
              </p>
              <p className="text-xs text-ink-muted pt-1">
                Further reading: {DAILY_CAPSULE.furtherReading}
              </p>
            </div>
          </article>

          {/* This Day in History */}
          <section
            className="lg:col-span-5 bg-surface border border-rule rounded-sm p-5 space-y-4"
            style={{ borderTopWidth: '3px', borderTopColor: isDark ? '#D6AA5E' : '#8E6220' }}
          >
            <div className="border-b border-rule pb-3">
              <div
                className="small-caps text-xs font-semibold"
                style={{ color: isDark ? '#D6AA5E' : '#8E6220' }}
              >
                29 December · ১৪ পৌষ ১৪৩৩
              </div>
              <h2 className="font-editorial text-2xl font-semibold text-ink mt-0.5">
                This Day in History
              </h2>
            </div>
            <ul className="divide-y divide-rule">
              {THIS_DAY_IN_HISTORY.map((item, idx) => {
                const open = expandedHistoryIdx === idx;
                const useBn = !!item.preferBangla && !!item.titleBn;
                return (
                  <li key={item.title} className="py-3.5 first:pt-1 last:pb-1">
                    <button
                      type="button"
                      onClick={() => setExpandedHistoryIdx(open ? null : idx)}
                      className="w-full text-left flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-ink-muted">
                          <span className="font-semibold text-ink tabular-nums">{item.year}</span>
                          <span aria-hidden="true">·</span>
                          <span className={useBn ? 'font-bengali' : ''}>{item.region}</span>
                        </div>
                        <h3
                          className={`${
                            useBn ? 'font-bengali' : 'font-editorial'
                          } font-semibold text-ink text-base leading-snug`}
                        >
                          {useBn ? item.titleBn : item.title}
                        </h3>
                        <p className={`${useBn ? 'font-bengali' : ''} text-xs text-ink-secondary leading-relaxed`}>
                          {useBn && item.summaryBn ? item.summaryBn : item.summary}
                        </p>
                      </div>
                      <span className="mt-1 text-ink-muted shrink-0">
                        {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                    </button>
                    {open && (
                      <div className="mt-2.5 p-3 bg-subtle rounded-sm text-xs text-ink-secondary leading-relaxed space-y-1.5 animate-unfold">
                        <div className="flex items-center justify-between">
                          <span className="small-caps font-semibold text-ink">
                            {useBn ? 'কেন গুরুত্বপূর্ণ ছিল' : 'Why it mattered'}
                          </span>
                          <CertaintyTag level={item.certainty} isDark={isDark} compact />
                        </div>
                        <p className={useBn ? 'font-bengali' : ''}>
                          {useBn && item.whyItMatteredBn ? item.whyItMatteredBn : item.whyItMattered}
                        </p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      )}

      {subTab === 'explainers' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            {SAMPLE_EXPLAINERS.map((ex) => {
              const active = ex.id === openExplainerId;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setOpenExplainerId(ex.id)}
                  className={`w-full text-left p-4 rounded-sm border transition-colors ${
                    active
                      ? 'bg-surface border-rule-strong shadow-paper'
                      : 'bg-canvas border-rule hover:bg-surface'
                  }`}
                >
                  <div className="small-caps text-[11px] text-ink-muted font-semibold">
                    {ex.category} · {ex.readMinutes} min
                  </div>
                  <h3 className="font-editorial font-semibold text-ink text-base mt-1 leading-snug">
                    {ex.title}
                  </h3>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            {(() => {
              const ex = SAMPLE_EXPLAINERS.find((e) => e.id === openExplainerId) ?? SAMPLE_EXPLAINERS[0];
              return (
                <article className="bg-surface border border-rule-strong rounded-sm p-5 sm:p-8 shadow-paper space-y-6">
                  <header className="border-b border-rule pb-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                      <span className="inline-flex items-center gap-1.5 small-caps font-semibold">
                        <BookOpen className="w-3.5 h-3.5" />
                        Standing Guide
                      </span>
                      <span>{ex.lastVerified}</span>
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                      {ex.title}
                    </h2>
                    <p className="text-sm text-ink-secondary leading-relaxed">{ex.subtitle}</p>
                  </header>

                  <p className={`${proseClass} editorial-dropcap text-ink-secondary leading-[1.8] text-[0.98rem]`}>
                    {ex.openingParagraph}
                  </p>

                  <section>
                    <h3 className="small-caps text-xs font-semibold text-ink mb-3">Key Timeline</h3>
                    <ol className="divide-y divide-rule border-t border-b border-rule">
                      {ex.timeline.map((t) => (
                        <li key={t.year} className="py-2.5 flex gap-4 text-sm">
                          <span className="font-semibold tabular-nums text-ink shrink-0 w-16">
                            {t.year}
                          </span>
                          <span className="text-ink-secondary leading-relaxed">{t.note}</span>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section>
                    <h3 className="small-caps text-xs font-semibold text-ink mb-2">Key Players</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {ex.keyPlayers.map((kp) => (
                        <div key={kp.name} className="p-3 bg-subtle rounded-sm text-sm">
                          <div className="font-semibold text-ink">{kp.name}</div>
                          <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                            {kp.position}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="small-caps text-xs font-semibold text-ink mb-2">Open Questions</h3>
                    <ul className="space-y-1.5 text-sm text-ink-secondary list-disc list-inside">
                      {ex.openQuestions.map((q) => (
                        <li key={q} className="leading-relaxed">{q}</li>
                      ))}
                    </ul>
                  </section>
                </article>
              );
            })()}
          </div>
        </div>
      )}

      {subTab === 'glossary' && (
        <section className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder="Search saved terms..."
              className="w-full min-h-[44px] pl-9 pr-3 bg-surface border border-rule rounded-sm text-sm text-ink placeholder:text-ink-muted"
            />
          </div>

          <dl className="bg-surface border border-rule rounded-sm divide-y divide-rule">
            {filteredGlossary.map((g) => (
              <div key={g.term} className="p-4 sm:p-5 space-y-1">
                <dt className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-editorial text-lg font-semibold text-ink">
                    {g.term}
                    {g.origin && (
                      <span className="font-sans font-normal italic text-xs text-ink-muted ml-2">
                        {g.origin}
                      </span>
                    )}
                  </span>
                  <span className="small-caps text-[11px] text-ink-muted">
                    {SECTION_MAP[g.section].shortName}
                  </span>
                </dt>
                <dd className={`${proseClass} text-sm text-ink-secondary leading-relaxed`}>
                  {g.definition}
                </dd>
                <div className="text-[11px] text-ink-muted pt-1">
                  First seen in: <span className="italic">{g.storyHeadline}</span>
                </div>
              </div>
            ))}
            {filteredGlossary.length === 0 && (
              <div className="p-8 text-center text-sm text-ink-muted italic">
                No matching terms in your glossary yet.
              </div>
            )}
          </dl>
        </section>
      )}
    </div>
  );
};
