import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Each user sends their own key with the request. It is never stored or logged here.
const headerKey = (v: unknown): string => (typeof v === 'string' ? v.trim().slice(0, 200) : '');

const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-flash-lite-latest';

// Strict allowlist of trusted RSS feeds (zero user-supplied URLs)
interface FeedSource {
  id: string;
  name: string;
  url: string;
  defaultSection: string;
  isBangladesh?: boolean;
  preferBangla?: boolean;
}

const RSS_FEEDS: FeedSource[] = [
  {
    id: 'daily-star',
    name: 'The Daily Star',
    url: 'https://www.thedailystar.net/frontpage/rss.xml',
    defaultSection: 'bangladesh',
    isBangladesh: true,
  },
  {
    id: 'prothom-alo-bn',
    name: 'প্রথম আলো',
    url: 'https://www.prothomalo.com/stories.rss',
    defaultSection: 'bangladesh',
    isBangladesh: true,
    preferBangla: true,
  },
  {
    id: 'bbc-bangla',
    name: 'বিবিসি বাংলা',
    url: 'https://feeds.bbci.co.uk/bengali/rss.xml',
    defaultSection: 'bangladesh',
    isBangladesh: true,
    preferBangla: true,
  },
  {
    id: 'prothom-alo-en',
    name: 'Prothom Alo',
    url: 'https://en.prothomalo.com/stories.rss',
    defaultSection: 'bangladesh',
    isBangladesh: true,
  },
  {
    id: 'bbc-world',
    name: 'BBC News',
    url: 'https://feeds.bbci.co.uk/news/world/rss.xml',
    defaultSection: 'world',
  },
  {
    id: 'al-jazeera',
    name: 'Al Jazeera',
    url: 'https://www.aljazeera.com/xml/rss/all.xml',
    defaultSection: 'geopolitics',
  },
  {
    id: 'guardian-world',
    name: 'The Guardian',
    url: 'https://www.theguardian.com/world/rss',
    defaultSection: 'world',
  },
  {
    id: 'bbc-science',
    name: 'BBC Science',
    url: 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml',
    defaultSection: 'science-discoveries',
  },
  {
    id: 'espncricinfo',
    name: 'ESPNcricinfo',
    url: 'https://www.espncricinfo.com/rss/content/story/feeds/0.xml',
    defaultSection: 'sports',
  },
  {
    id: 'nature',
    name: 'Nature',
    url: 'https://www.nature.com/nature.rss',
    defaultSection: 'health-medicine',
  },
];

interface RawNewsArticle {
  sourceId: string;
  title: string;
  summary: string;
  url: string;
  imageUrl?: string;
  publishedAt: string;
  sourceName: string;
  section: string;
  isBangladesh: boolean;
  preferBangla?: boolean;
}

interface GroupedNewsStory {
  id: string;
  section: string;
  featuredInTop: boolean;
  headline: string;
  headlineBn?: string;
  summary: string;
  summaryBn?: string;
  preferBangla?: boolean;
  timeLabel: string;
  readMinutes: number;
  sources: { name: string; url: string }[];
  image?: { src: string; alt: string; credit: string; isAiIllustration: boolean };
  tags: string[];
  score: number;
  publishedAt: string;
  deep: {
    startFromZero?: { text: string; certainty: 'fact' | 'reporting' | 'analysis' | 'disputed' };
    whyNow: { text: string; certainty: 'fact' | 'reporting' | 'analysis' | 'disputed' };
    whyNowBn?: string;
    bangladeshImpact?: { text: string; certainty: 'fact' | 'reporting' | 'analysis' | 'disputed' };
    bangladeshImpactBn?: string;
    askSuggestions: string[];
  };
}

interface FeedHealth {
  id: string;
  name: string;
  status: 'ok' | 'empty' | 'error';
  count: number;
  error?: string;
}

let rawNewsCache: {
  fetchedAt: number;
  articles: RawNewsArticle[];
  health: FeedHealth[];
  usedApis: string[];
} | null = null;

const CACHE_TTL_MS = 10 * 60 * 1000;

function decodeXmlEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_, num) => {
      const code = parseInt(num, 10);
      return Number.isFinite(code) ? String.fromCharCode(code) : '';
    });
}

function stripHtml(str: string): string {
  return decodeXmlEntities(str)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeHttpUrl(raw?: string): string | undefined {
  if (!raw) return undefined;
  try {
    const u = new URL(raw.trim());
    if (u.protocol === 'https:' || u.protocol === 'http:') {
      return u.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

function extractTag(block: string, tagName: string): string {
  const re = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(re);
  return match ? match[1] : '';
}

function extractImageUrl(block: string): string | undefined {
  const mediaMatch =
    block.match(/<media:(?:content|thumbnail)[^>]+url=["']([^"']+)["']/i) ||
    block.match(/<enclosure[^>]+type=["']image\/[^"']*["'][^>]+url=["']([^"']+)["']/i) ||
    block.match(/<enclosure[^>]+url=["']([^"']+\.(?:jpg|jpeg|png|webp)(?:\?[^"']*)?)["']/i) ||
    block.match(/<img[^>]+src=["']([^"']+)["']/i);
  return sanitizeHttpUrl(mediaMatch?.[1]);
}

function parseFeedXml(xml: string, source: FeedSource): RawNewsArticle[] {
  const itemMatches = xml.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/gi) ?? [];
  const articles: RawNewsArticle[] = [];

  for (const rawBlock of itemMatches.slice(0, 12)) {
    const title = stripHtml(extractTag(rawBlock, 'title'));
    let link = stripHtml(extractTag(rawBlock, 'link'));
    if (!link) {
      const atomHref = rawBlock.match(/<link[^>]+href=["']([^"']+)["']/i);
      link = atomHref?.[1] ?? '';
    }
    const safeUrl = sanitizeHttpUrl(link);
    if (!title || !safeUrl) continue;

    const rawDesc =
      extractTag(rawBlock, 'description') ||
      extractTag(rawBlock, 'summary') ||
      extractTag(rawBlock, 'content:encoded') ||
      '';
    const summary = stripHtml(rawDesc).slice(0, 380);
    const rawDate =
      extractTag(rawBlock, 'pubDate') ||
      extractTag(rawBlock, 'updated') ||
      extractTag(rawBlock, 'dc:date') ||
      '';
    const parsedDate = rawDate ? new Date(rawDate) : new Date();
    const publishedAt = Number.isNaN(parsedDate.getTime())
      ? new Date().toISOString()
      : parsedDate.toISOString();

    const imageUrl = extractImageUrl(rawBlock);
    const lower = `${title} ${summary}`.toLowerCase();
    const section = inferSection(lower, source.defaultSection);
    const isBangladesh =
      !!source.isBangladesh ||
      /\b(bangladesh|dhaka|chattogram|chittagong|sylhet|khulna|padma|teesta|rohingya|bpl)\b/.test(lower);

    const isBangla = !!source.preferBangla || /[\u0980-\u09FF]/.test(title);
    articles.push({
      sourceId: source.id,
      title,
      summary:
        summary ||
        (isBangla
          ? `${source.name}-এর সরাসরি সংবাদ। মূল প্রতিবেদন পড়তে সূত্রের লিংকে ক্লিক করুন অথবা সহজ ব্যাখ্যার জন্য Ask about this ব্যবহার করুন।`
          : `Reported by ${source.name}. Open the linked article or tap Ask about this for background context.`),
      url: safeUrl,
      imageUrl,
      publishedAt,
      sourceName: source.name,
      section,
      isBangladesh,
      preferBangla: isBangla,
    });
  }

  return articles;
}

function inferSection(text: string, fallback: string): string {
  if (/\b(cricket|test match|odi|t20|bpl|icc|football|fifa|premier league|goal)\b/.test(text)) {
    return 'sports';
  }
  if (/\b(vaccine|hospital|lancet|clinical|trial|health|cancer|disease|medicine|virus|antibiotic)\b/.test(text)) {
    return 'health-medicine';
  }
  if (/\b(ai|artificial intelligence|software|chip|tech|smartphone|robot|google|apple|openai)\b/.test(text)) {
    return 'technology-ai';
  }
  if (/\b(economy|inflation|bank|trade|gdp|export|remittance|oil|gas|market|tax|budget|garment)\b/.test(text)) {
    return 'economy-business';
  }
  if (/\b(climate|river|flood|cyclone|emission|forest|earthquake|water|sundarbans)\b/.test(text)) {
    return 'geography-environment';
  }
  if (/\b(war|treaty|sanction|diplom|nato|un|israel|gaza|ukraine|russia|china|myanmar|india|border)\b/.test(text)) {
    return 'geopolitics';
  }
  if (/\b(archaeolog|excavat|fossil|ancient|manuscript|archive|history|century)\b/.test(text)) {
    return 'history-archaeology';
  }
  if (/\b(film|movie|cinema|series|festival|oscar|director|actor)\b/.test(text)) {
    return 'movies-tv';
  }
  if (/\b(anime|manga|studio ghibli)\b/.test(text)) {
    return 'anime-manga';
  }
  if (/\b(nasa|space|planet|telescope|physics|quantum|biology)\b/.test(text)) {
    return 'science-discoveries';
  }
  return fallback;
}

function headlineTokens(title: string): Set<string> {
  const stop = new Set([
    'the', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'and', 'or', 'at', 'by', 'with', 'from', 'as', 'is', 'are', 'was', 'be', 'after', 'over', 'amid', 'new', 'says', 'say',
  ]);
  return new Set(
    title
      .toLowerCase()
      .replace(/[^a-z0-9\u0980-\u09FF\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !stop.has(w))
  );
}

function tokenOverlap(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  for (const word of a) {
    if (b.has(word)) shared += 1;
  }
  return shared / Math.min(a.size, b.size);
}

function formatDhakaTime(iso: string): string {
  try {
    return (
      new Intl.DateTimeFormat('en-GB', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZone: 'Asia/Dhaka',
      }).format(new Date(iso)) + ' BST'
    );
  } catch {
    return 'Recent';
  }
}

async function fetchWithTimeout(url: string, timeoutMs = 8000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'BriefingEditorialReader/1.0 (+RSS)',
        Accept: 'application/rss+xml, application/xml, text/xml, application/json;q=0.9',
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchOptionalNewsApis(newsKey: string, gnewsKey: string): Promise<{ articles: RawNewsArticle[]; used: string[] }> {
  const articles: RawNewsArticle[] = [];
  const used: string[] = [];

  if (newsKey) {
    try {
      const apiUrl = `https://newsapi.org/v2/top-headlines?language=en&pageSize=12&apiKey=${encodeURIComponent(newsKey)}`;
      const res = await fetchWithTimeout(apiUrl, 8000);
      if (res.ok) {
        const data = (await res.json()) as {
          articles?: Array<{
            title?: string;
            description?: string;
            url?: string;
            urlToImage?: string;
            publishedAt?: string;
            source?: { name?: string };
          }>;
        };
        for (const a of data.articles ?? []) {
          const safeUrl = sanitizeHttpUrl(a.url);
          if (!a.title || !safeUrl) continue;
          const summary = stripHtml(a.description ?? '').slice(0, 360);
          articles.push({
            sourceId: 'newsapi',
            title: stripHtml(a.title),
            summary: summary || 'Live dispatch from NewsAPI.',
            url: safeUrl,
            imageUrl: sanitizeHttpUrl(a.urlToImage),
            publishedAt: a.publishedAt ?? new Date().toISOString(),
            sourceName: a.source?.name ?? 'NewsAPI',
            section: inferSection(`${a.title} ${summary}`.toLowerCase(), 'world'),
            isBangladesh: /\b(bangladesh|dhaka)\b/i.test(`${a.title} ${summary}`),
          });
        }
        used.push('NewsAPI');
      }
    } catch {
      // Gracefully skip if quota or network fails
    }
  }

  if (gnewsKey) {
    try {
      const apiUrl = `https://gnews.io/api/v4/top-headlines?lang=en&max=10&apikey=${encodeURIComponent(gnewsKey)}`;
      const res = await fetchWithTimeout(apiUrl, 8000);
      if (res.ok) {
        const data = (await res.json()) as {
          articles?: Array<{
            title?: string;
            description?: string;
            url?: string;
            image?: string;
            publishedAt?: string;
            source?: { name?: string };
          }>;
        };
        for (const a of data.articles ?? []) {
          const safeUrl = sanitizeHttpUrl(a.url);
          if (!a.title || !safeUrl) continue;
          const summary = stripHtml(a.description ?? '').slice(0, 360);
          articles.push({
            sourceId: 'gnews',
            title: stripHtml(a.title),
            summary: summary || 'Live dispatch from GNews.',
            url: safeUrl,
            imageUrl: sanitizeHttpUrl(a.image),
            publishedAt: a.publishedAt ?? new Date().toISOString(),
            sourceName: a.source?.name ?? 'GNews',
            section: inferSection(`${a.title} ${summary}`.toLowerCase(), 'world'),
            isBangladesh: /\b(bangladesh|dhaka)\b/i.test(`${a.title} ${summary}`),
          });
        }
        used.push('GNews');
      }
    } catch {
      // Gracefully skip if quota or network fails
    }
  }

  return { articles, used };
}

function deduplicateAndRank(
  all: RawNewsArticle[],
  topicKeywords: string[] = []
): GroupedNewsStory[] {
  const clusters: {
    primary: RawNewsArticle;
    tokens: Set<string>;
    sources: Map<string, string>;
    imageUrl?: string;
  }[] = [];

  for (const article of all) {
    const tokens = headlineTokens(article.title);
    let matchedCluster = null;

    for (const c of clusters) {
      if (tokenOverlap(tokens, c.tokens) >= 0.58) {
        matchedCluster = c;
        break;
      }
    }

    if (matchedCluster) {
      if (!matchedCluster.sources.has(article.sourceName)) {
        matchedCluster.sources.set(article.sourceName, article.url);
      }
      if (!matchedCluster.imageUrl && article.imageUrl) {
        matchedCluster.imageUrl = article.imageUrl;
      }
    } else {
      const sources = new Map<string, string>([[article.sourceName, article.url]]);
      clusters.push({
        primary: article,
        tokens,
        sources,
        imageUrl: article.imageUrl,
      });
    }
  }

  const normalizedTopics = topicKeywords
    .map((t) => t.trim().toLowerCase())
    .filter((t) => t.length >= 2)
    .slice(0, 12);

  const now = Date.now();
  const grouped: GroupedNewsStory[] = clusters.map((c, idx) => {
    const ageHours = Math.max(0, (now - new Date(c.primary.publishedAt).getTime()) / 36e5);
    const recencyScore = Math.max(0, 48 - ageHours) * 1.2;
    const multiSourceScore = c.sources.size * 18;
    const bdBoost = c.primary.isBangladesh ? 20 : 0;
    const haystack = `${c.primary.title} ${c.primary.summary} ${c.primary.section}`.toLowerCase();
    const matchedTopic = normalizedTopics.find((kw) => haystack.includes(kw));
    const topicBoost = matchedTopic ? 40 : 0;
    const score = Math.round(recencyScore + multiSourceScore + bdBoost + topicBoost);
    const sourceList = Array.from(c.sources.entries()).map(([name, url]) => ({ name, url }));
    const isBn = !!c.primary.preferBangla;

    const tags = ['Live'];
    if (c.primary.isBangladesh) tags.push('Bangladesh');
    if (matchedTopic) tags.push(matchedTopic);
    else tags.push(c.primary.sourceName);

    return {
      id: `live-${idx}-${c.primary.title.toLowerCase().replace(/[^a-z0-9\u0980-\u09FF]/g, '').slice(0, 12) || 'item'}`,
      section: c.primary.section,
      featuredInTop: false,
      headline: c.primary.title,
      ...(isBn ? { headlineBn: c.primary.title, summaryBn: c.primary.summary, preferBangla: true } : {}),
      summary: c.primary.summary,
      timeLabel: formatDhakaTime(c.primary.publishedAt),
      readMinutes: Math.max(2, Math.min(6, Math.ceil(c.primary.summary.split(/\s+/).length / 45) + 2)),
      sources: sourceList,
      image: c.imageUrl
        ? {
            src: c.imageUrl,
            alt: c.primary.title,
            credit: `Publisher photo · ${c.primary.sourceName}`,
            isAiIllustration: false,
          }
        : undefined,
      tags,
      score,
      publishedAt: c.primary.publishedAt,
      deep: {
        whyNow: {
          text: `Live report pulled from ${sourceList.map((s) => s.name).join(', ')}. Use "Ask about this" below for a step-by-step Gemini explanation starting from the basics (in English or Bangla).`,
          certainty: 'reporting',
        },
        ...(isBn
          ? {
              whyNowBn: `${sourceList.map((s) => s.name).join(', ')} থেকে সংগৃহীত সরাসরি সংবাদ। মূল প্রতিবেদন পড়তে সূত্রের লিংকে যান অথবা একদম শুরু থেকে সহজ ব্যাখ্যার জন্য নিচে "Ask about this" ব্যবহার করুন।`,
            }
          : {}),
        ...(c.primary.isBangladesh
          ? {
              bangladeshImpact: {
                text: 'Direct Bangladesh coverage — open the source link for the full dispatch or ask for background history and causes.',
                certainty: 'reporting',
              },
              ...(isBn
                ? {
                    bangladeshImpactBn:
                      'সরাসরি বাংলাদেশ ও আঞ্চলিক গুরুত্বপূর্ণ খবর—বিস্তারিত জানতে মূল সূত্রের লিংক খুলুন বা পটভূমি জানতে প্রশ্ন করুন।',
                  }
                : {}),
            }
          : {}),
        askSuggestions: [
          'একদম শুরু থেকে সহজ বাংলায় বুঝিয়ে বলুন',
          'Explain the background like I am new to it',
          'Why does this matter for Bangladesh?',
        ],
      },
    };
  });

  grouped.sort((a, b) => b.score - a.score);
  grouped.slice(0, 10).forEach((s) => {
    s.featuredInTop = true;
  });

  return grouped.slice(0, 48);
}

const app = express();
app.use(express.json({ limit: '64kb' }));

// Stage 2: Live news aggregation with RSS + optional NewsAPI/GNews
app.get('/api/config-status', (_req, res) => {
  res.json({
    gemini: Boolean(process.env.GEMINI_API_KEY),
    newsApi: Boolean(process.env.NEWS_API_KEY),
    gnews: Boolean(process.env.GNEWS_API_KEY),
  });
});

app.get('/api/news', async (req, res) => {
  const forceRefresh = req.query.refresh === '1';
  const validSourceIds = new Set(RSS_FEEDS.map((f) => f.id));
  validSourceIds.add('newsapi');
  validSourceIds.add('gnews');

  const requestedSources =
    typeof req.query.sources === 'string' && req.query.sources.trim().length > 0
      ? new Set(
          req.query.sources
            .split(',')
            .map((s) => s.trim())
            .filter((s) => validSourceIds.has(s))
        )
      : null;

  const topicKeywords =
    typeof req.query.topics === 'string' && req.query.topics.trim().length > 0
      ? req.query.topics
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
          .slice(0, 12)
      : [];

  let cached = false;
  let activeCache = rawNewsCache;

  if (!forceRefresh && activeCache && Date.now() - activeCache.fetchedAt < CACHE_TTL_MS) {
    cached = true;
  } else {
    const health: FeedHealth[] = [];
    const rssResults = await Promise.allSettled(
      RSS_FEEDS.map(async (source) => {
        const response = await fetchWithTimeout(source.url, 8000);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const xml = await response.text();
        return { source, articles: parseFeedXml(xml, source) };
      })
    );

    const collected: RawNewsArticle[] = [];
    rssResults.forEach((result, i) => {
      const source = RSS_FEEDS[i];
      if (result.status === 'fulfilled') {
        const count = result.value.articles.length;
        collected.push(...result.value.articles);
        health.push({
          id: source.id,
          name: source.name,
          status: count > 0 ? 'ok' : 'empty',
          count,
        });
      } else {
        health.push({
          id: source.id,
          name: source.name,
          status: 'error',
          count: 0,
          error: result.reason instanceof Error ? result.reason.message : 'Feed unavailable',
        });
      }
    });

    activeCache = {
      fetchedAt: Date.now(),
      articles: collected,
      health,
      usedApis: [],
    };
    if (collected.length > 0) {
      rawNewsCache = activeCache;
    }
  }

  // Personal news keys: fetched per request and kept out of the shared cache
  const personal = await fetchOptionalNewsApis(
    headerKey(req.headers['x-newsapi-key']),
    headerKey(req.headers['x-gnews-key'])
  );
  const allArticles = [...activeCache.articles, ...personal.articles];

  const filteredArticles =
    requestedSources && requestedSources.size > 0
      ? allArticles.filter(
          (a) => requestedSources.has(a.sourceId) || a.sourceId === 'newsapi' || a.sourceId === 'gnews'
        )
      : allArticles;

  const stories = deduplicateAndRank(filteredArticles, topicKeywords);

  res.json({
    cached,
    fetchedAt: new Date(activeCache.fetchedAt).toISOString(),
    stories,
    health: activeCache.health,
    usedApis: personal.used,
    rssOnlyFallback: personal.used.length === 0,
  });
});

// Stage 3/8 early connection: Server-side Gemini "Ask about this" grounded explainer
app.post('/api/ask', async (req, res) => {
  const apiKey = headerKey(req.headers['x-gemini-key']);
  if (!apiKey) {
    res.status(503).json({
      error:
        'Add your own free Gemini API key in Settings to use live Q&A.',
    });
    return;
  }

  const body = req.body as {
    headline?: string;
    summary?: string;
    section?: string;
    question?: string;
    preferBangla?: boolean;
  };

  const question = typeof body.question === 'string' ? body.question.trim().slice(0, 800) : '';
  const headline = typeof body.headline === 'string' ? body.headline.trim().slice(0, 300) : '';
  const summary = typeof body.summary === 'string' ? body.summary.trim().slice(0, 1200) : '';
  const section = typeof body.section === 'string' ? body.section.trim().slice(0, 80) : '';

  if (!question) {
    res.status(400).json({ error: 'Please type a question first.' });
    return;
  }

  const hasBanglaInQuestion = /[\u0980-\u09FF]/.test(question);
  const respondInBangla = hasBanglaInQuestion || !!body.preferBangla;

  const systemInstruction = `You are Chronicles, a calm, intelligent, patient editorial teacher helping a final-year medical student in Dhaka, Bangladesh truly understand news from first principles.
Rules:
1. Start from zero: assume the reader may not know the background yet. Build gently from simple basics, then explain causes, history, key actors, and why it matters today.
2. Language: ${
    respondInBangla
      ? 'Respond clearly in natural, readable Bangla (বাংলা), keeping technical/proper names accurate.'
      : 'Respond in clear, calm English (or Bangla if the reader asks in Bangla).'
  }
3. Honesty about certainty: explicitly mark uncertain claims as uncertain, and distinguish established fact from reporting or analysis. Never invent numbers, dates, or quotes.
4. Tone: warm, unhurried, respectful, never sensationalised or preachy. Keep it well structured in 3–5 clear short paragraphs.`;

  const prompt = `Story context:
- Section: ${section || 'News'}
- Headline: ${headline || 'General question'}
- Summary: ${summary || 'N/A'}

Reader's question: ${question}`;

  try {
    const client = new GoogleGenAI({ apiKey });
    const request = {
      model: GEMINI_MODEL,
      system_instruction: systemInstruction,
      input: prompt,
      store: false as const,
    };
    // Web search may not be available on every free key, so retry without it
    const interaction = await client.interactions
      .create({ ...request, tools: [{ type: 'google_search' as const }] })
      .catch(() => client.interactions.create(request));

    const answer = interaction.output_text?.trim();
    if (!answer) {
      res.status(502).json({ error: 'No answer text was returned. Please try rephrasing.' });
      return;
    }

    const sources: Array<{ url: string; title?: string }> = [];
    const seenUrls = new Set<string>();
    for (const step of interaction.steps ?? []) {
      if (step.type === 'model_output') {
        for (const block of step.content ?? []) {
          if (block.type === 'text') {
            for (const ann of block.annotations ?? []) {
              if (ann.type === 'url_citation' && ann.url) {
                const safe = sanitizeHttpUrl(ann.url);
                if (safe && !seenUrls.has(safe)) {
                  seenUrls.add(safe);
                  sources.push({ url: safe, title: ann.title });
                }
              }
            }
          }
        }
      }
    }

    res.json({
      answer,
      sources: sources.slice(0, 5),
      modelUsed: GEMINI_MODEL,
      language: respondInBangla ? 'bn' : 'en',
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to reach Gemini API';
    const isQuota = /429|RESOURCE_EXHAUSTED/i.test(message);
    const isAuth = /401|403|API_KEY_INVALID|PERMISSION_DENIED/i.test(message);
    res.status(isQuota ? 429 : isAuth ? 403 : 500).json({
      error: isQuota
        ? 'API quota reached temporarily. Please wait a moment or check your limits in Google AI Studio.'
        : isAuth
        ? 'Please check your Gemini key in Settings.'
        : 'Could not generate a live answer right now. Please try again in a moment.',
    });
  }
});

// Mount Vite dev middleware in dev, or serve dist/ in production
async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      plugins: [
        {
          name: 'disable-hmr-ws-client',
          enforce: 'post',
          transform(code: string, id: string) {
            if (id.includes('vite/dist/client/client.mjs') || id.endsWith('/@vite/client')) {
              return code.replace(
                'transport.connect(createHMRHandler(handleMessage));',
                '/* HMR WebSocket disabled in middleware mode */'
              );
            }
          },
        },
      ],
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Chronicles server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
