export type CertaintyLevel = 'fact' | 'reporting' | 'analysis' | 'disputed';

export type EditionKey = 'morning' | 'evening' | 'earlier';

export type DepthLevel = 'short' | 'standard' | 'deep';

export type ThemeMode =
  | 'spring'
  | 'summer'
  | 'monsoon'
  | 'autumn'
  | 'late-autumn'
  | 'winter'
  | 'parchment'
  | 'midnight'
  | 'indigo-dusk'
  | 'auto';

export type TextSize = 'small' | 'medium' | 'large';

export type BodyFont = 'sans' | 'serif';

export type LanguageMode = 'smart' | 'en' | 'bn';

export type NavTab = 'today' | 'learn' | 'threads' | 'saved' | 'search';

export type SectionId =
  | 'top-stories'
  | 'bangladesh'
  | 'world'
  | 'geopolitics'
  | 'history-archaeology'
  | 'geography-environment'
  | 'science-discoveries'
  | 'health-medicine'
  | 'philosophy-psychology'
  | 'economy-business'
  | 'technology-ai'
  | 'sports'
  | 'arts-culture'
  | 'fashion-design'
  | 'movies-tv'
  | 'anime-manga'
  | 'gaming'
  | 'this-day-history'
  | 'reads'
  | 'explainers';

export interface SourceRef {
  name: string;
  url: string;
}

export interface CertainClaim {
  text: string;
  certainty: CertaintyLevel;
}

export interface TimelineEntry {
  year: string;
  event: string;
  certainty: CertaintyLevel;
}

export interface KeyPlayer {
  name: string;
  role: string;
  wants: string;
  pressure: string;
}

export interface ExplainedTerm {
  term: string;
  origin?: string;
  definition: string;
}

export interface StatPoint {
  label: string;
  value: string;
  numeric?: number;
  note?: string;
  certainty: CertaintyLevel;
}

export interface NarrativeView {
  perspective: string;
  summary: string;
  certainty: CertaintyLevel;
}

export interface SportsContext {
  scoreline: string;
  result: string;
  format: string;
  pitchAndConditions?: string;
  headToHead: {
    teamA: string;
    teamB: string;
    total: number;
    winsA: number;
    winsB: number;
    draws: number;
  };
  lastFive: { date: string; summary: string; winner: string }[];
  competitionContext: string;
  rivalryNote: string;
}

export interface MediaContext {
  franchiseBackground: string;
  sourceMaterial: string;
  creators: string;
  culturalContext: string;
  reception: string;
  whyItMatters: string;
  spoilerFreeNote: string;
  spoilerContent: string;
}

export interface ScienceEvidence {
  principle: string;
  method: string;
  strength: 'Preliminary' | 'Peer-reviewed' | 'Replicated';
  limits: string;
  clinicalOrPracticalImpact: string;
}

export interface StoryDeepContext {
  startFromZero?: CertainClaim;
  startFromZeroBn?: string;
  elaborateNote?: string;
  elaborateNoteBn?: string;
  background?: TimelineEntry[];
  backgroundBn?: TimelineEntry[];
  whyNow?: CertainClaim;
  whyNowBn?: string;
  keyPlayers?: KeyPlayer[];
  objectivesAndMotives?: CertainClaim[];
  termsExplained?: ExplainedTerm[];
  termsExplainedBn?: ExplainedTerm[];
  bangladeshImpact?: CertainClaim;
  bangladeshImpactBn?: string;
  competingNarratives?: NarrativeView[];
  numbersBehindIt?: StatPoint[];
  whatToWatch?: CertainClaim[];
  whatToWatchBn?: CertainClaim[];
  relatedReading?: SourceRef[];
  sports?: SportsContext;
  media?: MediaContext;
  science?: ScienceEvidence;
  askSuggestions?: string[];
  sampleAnswers?: Record<string, { answer: string; certainty: CertaintyLevel }>;
}

export interface StoryItem {
  id: string;
  section: SectionId;
  featuredInTop?: boolean;
  edition: EditionKey;
  headline: string;
  headlineBn?: string;
  summary: string;
  summaryBn?: string;
  preferBangla?: boolean;
  timeLabel: string;
  readMinutes: number;
  sources: SourceRef[];
  image?: {
    src: string;
    alt: string;
    credit: string;
    isAiIllustration?: boolean;
    objectPosition?: string;
    zoomClass?: string;
  };
  threadId?: string;
  isTopHero?: boolean;
  tags: string[];
  deep: StoryDeepContext;
}

export interface StoryThread {
  id: string;
  title: string;
  region: string;
  status: string;
  summary: string;
  lastUpdated: string;
  section: SectionId;
  events: { date: string; title: string; note: string; certainty: CertaintyLevel }[];
}

export interface ExplainerGuide {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  readMinutes: number;
  lastVerified: string;
  openingParagraph: string;
  timeline: { year: string; note: string }[];
  keyPlayers: { name: string; position: string }[];
  openQuestions: string[];
}

export interface HistoryMoment {
  year: string;
  region: string;
  title: string;
  titleBn?: string;
  summary: string;
  summaryBn?: string;
  whyItMattered: string;
  whyItMatteredBn?: string;
  preferBangla?: boolean;
  certainty: CertaintyLevel;
}

export interface DailyCapsule {
  title: string;
  discipline: string;
  readMinutes: number;
  opening: string;
  paragraphs: string[];
  takeaway: string;
  furtherReading: string;
}

export interface ComingUpItem {
  dateLabel: string;
  title: string;
  category: string;
}

export interface SectionConfig {
  id: SectionId;
  name: string;
  shortName: string;
  nameBn: string;
  accentLight: string;
  accentDark: string;
  motif:
    | 'map'
    | 'delta'
    | 'globe'
    | 'compass'
    | 'arch'
    | 'river'
    | 'stars'
    | 'botany'
    | 'book'
    | 'ledger'
    | 'circuit'
    | 'cricket'
    | 'brush'
    | 'loom'
    | 'frame'
    | 'ink'
    | 'grid'
    | 'hourglass'
    | 'shelf'
    | 'folio';
  description: string;
}

export interface BriefingPreferences {
  theme: ThemeMode;
  depth: DepthLevel;
  textSize: TextSize;
  bodyFont: BodyFont;
  hideImages: boolean;
  reduceDecoration: boolean;
  language: LanguageMode;
  audioSpeed: number;
  audioIncludeDeep: boolean;
  defaultStartMode: 'morning' | 'evening' | 'live';
  autoExpandLead: boolean;
  showAlmanacBand: boolean;
  defaultSpoilerFree: boolean;
  dimReadStories: boolean;
  enabledSources: string[];
  topicKeywords: string;
  sectionOrder: SectionId[];
  hiddenSections: SectionId[];
  pinnedSections: SectionId[];
  savedIds: string[];
  readIds: string[];
}

export interface FutureDeliveryHooks {
  widgetEnabled: boolean;
  emailDigestEnabled: boolean;
  telegramEnabled: boolean;
}
