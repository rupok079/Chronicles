import { CertaintyLevel, SectionConfig, SectionId } from '../types/briefing';

export const SECTIONS: SectionConfig[] = [
  {
    id: 'top-stories',
    name: 'Top Stories',
    shortName: 'Top Stories',
    nameBn: 'প্রধান সংবাদ',
    accentLight: '#7C2D36',
    accentDark: '#D17880',
    motif: 'compass',
    description: 'The most consequential stories across the edition.',
  },
  {
    id: 'bangladesh',
    name: 'Bangladesh',
    shortName: 'Bangladesh',
    nameBn: 'বাংলাদেশ',
    accentLight: '#1E5B45',
    accentDark: '#6AB392',
    motif: 'delta',
    description: 'Politics, governance, law, economy, health, and civic life.',
  },
  {
    id: 'world',
    name: 'World',
    shortName: 'World',
    nameBn: 'বিশ্ব',
    accentLight: '#284B6E',
    accentDark: '#75A3CE',
    motif: 'globe',
    description: 'Major international developments with calm proportion.',
  },
  {
    id: 'geopolitics',
    name: 'Geopolitics & International Relations',
    shortName: 'Geopolitics',
    nameBn: 'ভূ-রাজনীতি',
    accentLight: '#7A2E3A',
    accentDark: '#CC7884',
    motif: 'map',
    description: 'South Asia, Bay of Bengal, treaties, alliances, and rivalries.',
  },
  {
    id: 'history-archaeology',
    name: 'History & Archaeology',
    shortName: 'History',
    nameBn: 'ইতিহাস ও প্রত্নতত্ত্ব',
    accentLight: '#8E6220',
    accentDark: '#D6AA5E',
    motif: 'arch',
    description: 'Excavations, newly opened archives, and historical reassessments.',
  },
  {
    id: 'geography-environment',
    name: 'Geography & Environment',
    shortName: 'Geography',
    nameBn: 'ভূগোল ও পরিবেশ',
    accentLight: '#2F5E3F',
    accentDark: '#73B288',
    motif: 'river',
    description: 'Climate, rivers, borders, water diplomacy, and delta resilience.',
  },
  {
    id: 'science-discoveries',
    name: 'Science & Discoveries',
    shortName: 'Science',
    nameBn: 'বিজ্ঞান',
    accentLight: '#1A5E63',
    accentDark: '#5EB0B6',
    motif: 'stars',
    description: 'Space, physics, biology, and verifiable new research.',
  },
  {
    id: 'health-medicine',
    name: 'Health & Medicine',
    shortName: 'Health',
    nameBn: 'স্বাস্থ্য ও চিকিৎসা',
    accentLight: '#1E5B5E',
    accentDark: '#63B2B5',
    motif: 'botany',
    description: 'Clinical trials, public health, guidelines, and Bangladesh health systems.',
  },
  {
    id: 'philosophy-psychology',
    name: 'Philosophy & Psychology',
    shortName: 'Philosophy',
    nameBn: 'দর্শন ও মনোবিজ্ঞান',
    accentLight: '#3B4477',
    accentDark: '#8F9AD6',
    motif: 'book',
    description: 'Ideas, cognitive research, books, and thoughtful essays.',
  },
  {
    id: 'economy-business',
    name: 'Economy & Business',
    shortName: 'Economy',
    nameBn: 'অর্থনীতি',
    accentLight: '#6F5228',
    accentDark: '#CFA86E',
    motif: 'ledger',
    description: 'Garments, remittances, energy, markets, and household impact.',
  },
  {
    id: 'technology-ai',
    name: 'Technology & AI',
    shortName: 'Tech & AI',
    nameBn: 'প্রযুক্তি',
    accentLight: '#2C4E63',
    accentDark: '#74A4C1',
    motif: 'circuit',
    description: 'Policy, foundational research, and major releases.',
  },
  {
    id: 'sports',
    name: 'Sports',
    shortName: 'Sports',
    nameBn: 'খেলাধুলা',
    accentLight: '#2A5934',
    accentDark: '#72B080',
    motif: 'cricket',
    description: 'Cricket first — Bangladesh, BPL, ICC — plus global football.',
  },
  {
    id: 'arts-culture',
    name: 'Arts & Culture',
    shortName: 'Arts',
    nameBn: 'শিল্প ও সংস্কৃতি',
    accentLight: '#7D4138',
    accentDark: '#D1897D',
    motif: 'brush',
    description: 'Literature, theatre, visual art, music, and exhibitions.',
  },
  {
    id: 'fashion-design',
    name: 'Fashion & Design',
    shortName: 'Fashion',
    nameBn: 'ফ্যাশন ও ডিজাইন',
    accentLight: '#6B4058',
    accentDark: '#C48DAB',
    motif: 'loom',
    description: 'Textile heritage, architecture, industrial design, and craft.',
  },
  {
    id: 'movies-tv',
    name: 'Movies & TV',
    shortName: 'Movies & TV',
    nameBn: 'চলচ্চিত্র',
    accentLight: '#9A4332',
    accentDark: '#DF8A77',
    motif: 'frame',
    description: 'Festivals, releases, series, and historical context in cinema.',
  },
  {
    id: 'anime-manga',
    name: 'Anime & Manga',
    shortName: 'Anime',
    nameBn: 'অ্যানিমে ও মাঙ্গা',
    accentLight: '#5C4378',
    accentDark: '#AE90CC',
    motif: 'ink',
    description: 'Adaptations, seasonal releases, studios, and storytelling craft.',
  },
  {
    id: 'gaming',
    name: 'Gaming',
    shortName: 'Gaming',
    nameBn: 'গেমিং',
    accentLight: '#2E5668',
    accentDark: '#78ABC1',
    motif: 'grid',
    description: 'Game design, releases, industry shifts, and esports.',
  },
  {
    id: 'this-day-history',
    name: 'This Day in History',
    shortName: 'On This Day',
    nameBn: 'ইতিহাসে আজ',
    accentLight: '#845E21',
    accentDark: '#D4A85B',
    motif: 'hourglass',
    description: 'Historical milestones across Bangladesh, South Asia, and the world.',
  },
  {
    id: 'reads',
    name: 'Reads',
    shortName: 'Reads',
    nameBn: 'পঠনপাঠন',
    accentLight: '#4F5246',
    accentDark: '#A3A894',
    motif: 'shelf',
    description: 'Evergreen essays and quiet knowledge-building pieces.',
  },
  {
    id: 'explainers',
    name: 'Explainers',
    shortName: 'Explainers',
    nameBn: 'ব্যাখ্যা',
    accentLight: '#5E3D2F',
    accentDark: '#C29582',
    motif: 'folio',
    description: 'Standing reference guides to enduring regional and global issues.',
  },
];

export const SECTION_MAP: Record<SectionId, SectionConfig> = SECTIONS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SectionId, SectionConfig>
);

export const DEFAULT_SECTION_ORDER: SectionId[] = SECTIONS.map((s) => s.id);

export const CERTAINTY_META: Record<
  CertaintyLevel,
  { label: string; shortLabel: string; colorLight: string; colorDark: string }
> = {
  fact: {
    label: 'Established fact',
    shortLabel: 'Fact',
    colorLight: '#1E5B45',
    colorDark: '#6AB392',
  },
  reporting: {
    label: 'Credible reporting',
    shortLabel: 'Reporting',
    colorLight: '#284B6E',
    colorDark: '#75A3CE',
  },
  analysis: {
    label: 'Analysis or opinion',
    shortLabel: 'Analysis',
    colorLight: '#8A5D1B',
    colorDark: '#D6AA5E',
  },
  disputed: {
    label: 'Disputed or unverified',
    shortLabel: 'Disputed',
    colorLight: '#8C323B',
    colorDark: '#D67C85',
  },
};

export function getSectionAccent(sectionId: SectionId, isDark: boolean): string {
  const sec = SECTION_MAP[sectionId] || SECTION_MAP['top-stories'];
  return isDark ? sec.accentDark : sec.accentLight;
}

export const GENERATED_ASSETS = {
  mastheadRiver: '/src/assets/images/masthead_dhaka_river_1798571355041.jpg',
  geopoliticsBay: '/src/assets/images/hero_geopolitics_bay_1798571355203.jpg',
  archaeologyRuins: '/src/assets/images/card_archaeology_ruins_1798571356682.jpg',
  scienceCell: '/src/assets/images/card_science_cell_1798571356610.jpg',
  cricketStadium: '/src/assets/images/card_cricket_stadium_1798571355415.jpg',
  philosophyDesk: '/src/assets/images/card_philosophy_desk_1798571357626.jpg',
};

export const THEME_OPTIONS = [
  { id: 'spring', label: 'Spring Blossom · বসন্ত বাহার', bg: '#ffc2d4', swatches: ['#b80f4e', '#8a5200', '#00695c', '#2b3ea8'], isDark: false },
  { id: 'summer', label: 'Mango Sunshine · আমের রোদ', bg: '#ffd23f', swatches: ['#b33a00', '#7a4a00', '#005f66', '#2438a6'], isDark: false },
  { id: 'winter', label: 'Winter Lavender · শীতের কুয়াশা', bg: '#cbb8ff', swatches: ['#4b1fa6', '#7a4d00', '#00655a', '#283593'], isDark: false },
  { id: 'monsoon', label: 'Monsoon Lagoon · বর্ষার নীল', bg: '#7fdcef', swatches: ['#00527a', '#7a4d00', '#005f56', '#27348b'], isDark: false },
  { id: 'autumn', label: 'Sunset Coral · গোধূলি', bg: '#ffab8a', swatches: ['#9c2a0b', '#6f4300', '#00584f', '#33268c'], isDark: false },
  { id: 'midnight', label: 'Midnight Neon · রাতের আলো', bg: '#0b1050', swatches: ['#ff7aa8', '#ffd166', '#4fe0d0', '#a9b4ff'], isDark: true },
] as const;

export const NEWS_PORTALS = [
  { id: 'prothom-alo-bn', name: 'প্রথম আলো', region: 'Bangladesh · বাংলা' },
  { id: 'bbc-bangla', name: 'বিবিসি বাংলা', region: 'BD & World · বাংলা' },
  { id: 'daily-star', name: 'The Daily Star', region: 'Bangladesh · EN' },
  { id: 'prothom-alo-en', name: 'Prothom Alo', region: 'Bangladesh · EN' },
  { id: 'bbc-world', name: 'BBC News', region: 'World · EN' },
  { id: 'al-jazeera', name: 'Al Jazeera', region: 'Geopolitics · EN' },
  { id: 'guardian-world', name: 'The Guardian', region: 'World · EN' },
  { id: 'bbc-science', name: 'BBC Science', region: 'Science · EN' },
  { id: 'espncricinfo', name: 'ESPNcricinfo', region: 'Cricket & Sports · EN' },
  { id: 'nature', name: 'Nature', region: 'Health & Medicine · EN' },
] as const;

export const DEFAULT_ENABLED_SOURCES: string[] = NEWS_PORTALS.map((p) => p.id);
