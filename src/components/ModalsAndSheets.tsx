import React, { useState } from 'react';
import { Check, Copy, Download, Send, WifiOff, X } from 'lucide-react';
import { SECTION_MAP } from '../config/sections';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import { StoryItem } from '../types/briefing';
import { keyHeaders } from '../hooks/apiKeys';
import { CertaintyTag } from './CertaintyTag';

interface AskSheetProps {
  story: StoryItem | null;
  isDark: boolean;
  defaultBangla?: boolean;
  onClose: () => void;
}

interface AskMessage {
  role: 'user' | 'briefing' | 'error';
  text: string;
  language?: 'en' | 'bn';
  sources?: { url: string; title?: string }[];
}

export const AskSheet: React.FC<AskSheetProps> = ({
  story,
  isDark,
  defaultBangla = false,
  onClose,
}) => {
  const [input, setInput] = useState('');
  const [preferBangla, setPreferBangla] = useState(defaultBangla);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<AskMessage[]>([]);

  React.useEffect(() => {
    setPreferBangla(defaultBangla);
    setMessages([]);
    setInput('');
  }, [story?.id, defaultBangla]);

  if (!story) return null;

  const sectionName = SECTION_MAP[story.section]?.name ?? 'News';
  const suggestions = story.deep.askSuggestions ?? [
    'একদম শুরু থেকে সহজ বাংলায় বুঝিয়ে বলুন',
    'Explain this like I am new to it',
    'Why does this matter for Bangladesh?',
  ];

  const handleAsk = async (question: string) => {
    const q = question.trim();
    if (!q || loading) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setLoading(true);

    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...keyHeaders('gemini') },
        body: JSON.stringify({
          headline: preferBangla && story.headlineBn ? story.headlineBn : story.headline,
          summary: preferBangla && story.summaryBn ? story.summaryBn : story.summary,
          section: sectionName,
          question: q,
          preferBangla,
        }),
      });
      const data = (await response.json()) as {
        answer?: string;
        sources?: { url: string; title?: string }[];
        language?: 'en' | 'bn';
        error?: string;
      };

      if (!response.ok || !data.answer) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'error',
            text: data.error || 'Could not reach the answer service right now. Please try again.',
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'briefing',
            text: data.answer!,
            language: data.language,
            sources: data.sources,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'error',
          text: 'Network error while connecting to the server. Check your connection and try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-surface border-t sm:border border-rule rounded-t-xl sm:rounded-sm shadow-paper max-h-[86dvh] flex flex-col animate-unfold"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-rule flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="small-caps text-xs text-accent-primary font-semibold">
                Ask about this
              </span>
              <button
                type="button"
                onClick={() => setPreferBangla((v) => !v)}
                className="text-[11px] font-semibold px-2 py-0.5 rounded-[2px] border border-rule-strong text-ink hover:bg-subtle transition-colors"
              >
                {preferBangla ? 'Answer: বাংলা' : 'Answer: English'}
              </button>
            </div>
            <h3
              className={`${
                preferBangla && story.headlineBn ? 'font-bengali' : 'font-editorial'
              } font-semibold text-ink text-base leading-snug mt-1 line-clamp-2`}
            >
              {preferBangla && story.headlineBn ? story.headlineBn : story.headline}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-sm text-ink-muted hover:text-ink hover:bg-subtle shrink-0"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          <p className="text-xs text-ink-muted leading-relaxed">
            {preferBangla
              ? 'যেকোনো প্রশ্ন করুন—একদম শুরু থেকে সহজ বাংলায় ব্যাখ্যা ও নির্ভরযোগ্য সূত্রসহ উত্তর পাবেন।'
              : 'Ask anything about this story—Chronicles answers step by step from the basics using grounded web search.'}
          </p>

          <div className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                disabled={loading}
                onClick={() => handleAsk(s)}
                className={`text-left text-xs px-3 py-2 min-h-[38px] rounded-sm border border-rule-strong text-ink hover:bg-subtle transition-colors disabled:opacity-50 ${
                  /[\u0980-\u09FF]/.test(s) ? 'font-bengali' : ''
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {messages.map((m, i) => (
            <div
              key={i}
              className={`p-3.5 rounded-sm text-sm leading-[1.72] ${
                m.role === 'user'
                  ? 'bg-subtle text-ink ml-8'
                  : m.role === 'error'
                  ? 'border border-rule-strong bg-inset text-ink mr-2'
                  : 'border border-rule bg-canvas text-ink-secondary mr-3'
              } ${m.language === 'bn' || /[\u0980-\u09FF]/.test(m.text) ? 'font-bengali' : ''}`}
            >
              <div className="whitespace-pre-wrap">{m.text}</div>
              {m.role === 'briefing' && (
                <div className="mt-2.5 pt-2 border-t border-rule space-y-1.5">
                  <CertaintyTag level="reporting" isDark={isDark} compact />
                  {m.sources && m.sources.length > 0 && (
                    <div className="flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-ink-muted">
                      <span>Sources:</span>
                      {m.sources.map((src, idx) => (
                        <React.Fragment key={src.url}>
                          {idx > 0 && <span aria-hidden="true">·</span>}
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-rule-strong underline-offset-2 hover:text-ink"
                          >
                            {src.title || new URL(src.url).hostname.replace(/^www\./, '')}
                          </a>
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="p-3 rounded-sm border border-rule text-xs text-ink-muted italic mr-6">
              {preferBangla
                ? 'একদম শুরু থেকে সহজভাবে গুছিয়ে লিখছি...'
                : 'Building a clear step-by-step explanation...'}
            </div>
          )}
        </div>

        <form
          className="p-3 border-t border-rule flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk(input);
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            placeholder={
              preferBangla
                ? 'বাংলা বা ইংরেজিতে প্রশ্ন লিখুন...'
                : 'Ask a follow-up question...'
            }
            className={`flex-1 min-h-[44px] px-3 bg-canvas border border-rule rounded-sm text-sm text-ink placeholder:text-ink-muted ${
              preferBangla ? 'font-bengali' : ''
            }`}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-sm bg-accent-primary text-white hover:opacity-90 transition-opacity disabled:opacity-45"
            aria-label="Send question"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

interface ShareSheetProps {
  story: StoryItem | null;
  onClose: () => void;
}

export const ShareSheet: React.FC<ShareSheetProps> = ({ story, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!story) return null;

  const section = SECTION_MAP[story.section];
  const shareText = `${story.headline}\n\n${story.summary}\n\n— Chronicles (${section.shortName})`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface border border-rule rounded-sm shadow-paper p-5 space-y-4 animate-unfold"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <span className="small-caps text-xs font-semibold text-ink-muted">Share card preview</span>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-sm text-ink-muted hover:bg-subtle"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 border border-rule-strong bg-canvas rounded-sm space-y-3">
          <div className="flex items-center justify-between text-[11px] text-ink-muted small-caps">
            <span>Chronicles</span>
            <span>{section.shortName}</span>
          </div>
          <h4 className="font-editorial text-xl font-semibold text-ink leading-snug">
            {story.headline}
          </h4>
          <p className="text-sm text-ink-secondary leading-relaxed">{story.summary}</p>
          <div className="pt-2 border-t border-rule text-[11px] text-ink-muted">
            Sources: {story.sources.map((s) => s.name).join(' · ')}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-sm bg-accent-primary text-white text-sm font-medium hover:opacity-90 transition-opacity"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied summary to clipboard' : 'Copy briefing card text'}</span>
        </button>
      </div>
    </div>
  );
};

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return (
      <div className="text-xs text-ink-muted">
        Chronicles is installed on this device.
      </div>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-sm bg-accent-primary text-white text-sm font-medium hover:opacity-90 transition-opacity"
      >
        <Download className="w-4 h-4" />
        <span>Add Chronicles to Home Screen</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-sm border border-rule-strong text-ink text-sm font-medium hover:bg-subtle transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>How to install on iPhone / iPad</span>
        </button>
        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm bg-surface border border-rule rounded-sm p-5 space-y-3 shadow-paper"
              onClick={(e) => e.stopPropagation()}
            >
              <h4 className="font-editorial text-lg font-semibold text-ink">
                Install Chronicles on iOS
              </h4>
              <p className="text-sm text-ink-secondary leading-relaxed">
                1. Tap the <strong>Share</strong> icon in Safari.<br />
                2. Choose <strong>Add to Home Screen</strong>.<br />
                3. Chronicles will open in full portrait reading mode.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[42px] rounded-sm bg-subtle text-ink text-sm font-medium"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <p className="text-xs text-ink-muted leading-relaxed">
      Open Chronicles in Chrome on Android or Safari on iPhone to add it to your home screen for offline reading.
    </p>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-xs z-40 flex items-center gap-2.5 px-3.5 py-2.5 bg-surface border border-rule-strong rounded-sm shadow-paper text-xs text-ink">
      <WifiOff className="w-4 h-4 text-accent-primary shrink-0" />
      <span>Offline mode — showing your cached edition.</span>
    </div>
  );
};
