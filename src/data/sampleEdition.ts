import {
  ComingUpItem,
  DailyCapsule,
  EditionKey,
  ExplainerGuide,
  HistoryMoment,
  StoryItem,
  StoryThread,
} from '../types/briefing';
import { GENERATED_ASSETS } from '../config/sections';

export const EDITION_META: Record<
  EditionKey,
  { title: string; titleBn: string; dateLabel: string; timeLabel: string; greeting: string; mastheadCredit: string }
> = {
  morning: {
    title: 'The Morning Edition',
    titleBn: 'প্রাত্যহিক সকাল সংস্করণ',
    dateLabel: 'Tuesday, 29 December 2026',
    timeLabel: 'Published 6:30 AM · Asia/Dhaka',
    greeting: 'Winter fog lingers over the Buriganga — a quiet hour to read deeply before the wards.',
    mastheadCredit: 'AI editorial illustration · House watercolour series',
  },
  evening: {
    title: 'The Evening Edition',
    titleBn: 'সন্ধ্যার সংস্করণ',
    dateLabel: 'Monday, 28 December 2026',
    timeLabel: 'Published 6:30 PM · Asia/Dhaka',
    greeting: 'Day in review across Dhaka, South Asia, and the wider world — calm reading for the evening.',
    mastheadCredit: 'AI editorial illustration · House watercolour series',
  },
  earlier: {
    title: 'Earlier Edition',
    titleBn: 'পূর্ববর্তী সংস্করণ',
    dateLabel: 'Sunday, 27 December 2026',
    timeLabel: 'Archived · Asia/Dhaka',
    greeting: 'Saved from your recent archive for offline reading.',
    mastheadCredit: 'AI editorial illustration · House watercolour series',
  },
};

export const COMING_UP: ComingUpItem[] = [
  { dateLabel: 'Jan 2', title: 'Winter Parliament & Trade Talks', category: 'Bangladesh' },
  { dateLabel: 'Jan 11', title: 'Bangladesh vs Sri Lanka Test Window', category: 'Cricket' },
  { dateLabel: 'Jan 18', title: 'Bay of Bengal Connectivity Forum', category: 'Geopolitics' },
  { dateLabel: 'Feb 21', title: 'International Mother Language Day', category: 'Special Edition' },
];

export const SAMPLE_THREADS: StoryThread[] = [
  {
    id: 'bay-of-bengal-corridor',
    title: 'Bay of Bengal Maritime & Port Corridor',
    region: 'South Asia & Indian Ocean',
    status: 'Ongoing · Diplomatic negotiations',
    summary:
      'Ports across Chattogram, Matarbari, Mongla, and neighbouring littorals are shaping how landlocked and coastal states balance trade, energy, and strategic autonomy.',
    lastUpdated: '29 Dec 2026',
    section: 'geopolitics',
    events: [
      {
        date: 'Oct 2023',
        title: 'Deep-sea terminal access channel dredged',
        note: 'Initial maritime infrastructure milestones paved the way for larger feeder vessels near Matarbari.',
        certainty: 'fact',
      },
      {
        date: 'Aug 2025',
        title: 'Regional energy transit proposals reviewed',
        note: 'Analysts noted renewed attention on LNG terminals and cross-border shipping efficiency.',
        certainty: 'reporting',
      },
      {
        date: 'Dec 2026',
        title: 'Sample brief: Multimodal corridor framework tabled',
        note: 'Technical delegations outlined customs streamlining and rail-port coordination timelines.',
        certainty: 'reporting',
      },
    ],
  },
  {
    id: 'teesta-waters',
    title: 'Teesta & Transboundary River Diplomacy',
    region: 'Bangladesh · India · Eastern Himalayas',
    status: 'Ongoing · Seasonal stress',
    summary:
      'Water sharing during the dry season remains one of the defining geographic and agricultural questions linking northern Bangladesh and upstream states.',
    lastUpdated: '29 Dec 2026',
    section: 'geography-environment',
    events: [
      {
        date: '1983',
        title: 'Interim ad-hoc Teesta sharing arrangement',
        note: 'Established temporary percentage allocations pending a permanent treaty.',
        certainty: 'fact',
      },
      {
        date: '2011',
        title: 'Draft agreement deferred',
        note: 'Domestic political objections stalled final signature despite broad technical agreement.',
        certainty: 'fact',
      },
      {
        date: 'Dec 2026',
        title: 'Sample brief: Joint hydrological data window proposed',
        note: 'Engineers emphasise dry-season sediment monitoring and groundwater recharge in Rangpur.',
        certainty: 'analysis',
      },
    ],
  },
  {
    id: 'amr-south-asia',
    title: 'Antimicrobial Resistance in South Asia',
    region: 'Public Health & Clinical Practice',
    status: 'Ongoing · Surveillance watch',
    summary:
      'High over-the-counter antibiotic availability and hospital infection pressures continue to reshape empirical prescribing guidance across Dhaka and the region.',
    lastUpdated: '29 Dec 2026',
    section: 'health-medicine',
    events: [
      {
        date: '2019',
        title: 'Global burden study highlights South Asian risk',
        note: 'Estimated disproportionate mortality linked to resistant gram-negative infections.',
        certainty: 'fact',
      },
      {
        date: '2024',
        title: 'Updated stewardship checklists piloted',
        note: 'Several tertiary teaching hospitals began pairing antibiograms with ward rounds.',
        certainty: 'reporting',
      },
      {
        date: 'Dec 2026',
        title: 'Sample brief: Rapid point-of-care diagnostics reviewed',
        note: 'Lower-cost assays could curb unnecessary empiric prescriptions in outpatient clinics.',
        certainty: 'analysis',
      },
    ],
  },
  {
    id: 'bangladesh-test-cycle',
    title: 'Bangladesh Test Cricket Building Cycle',
    region: 'International Cricket',
    status: 'Ongoing · Home & Away series',
    summary:
      'Tracking how Bangladesh balances pace-bowling depth, spin discipline, and top-order consistency against top-ranked Test sides.',
    lastUpdated: '28 Dec 2026',
    section: 'sports',
    events: [
      {
        date: '2024',
        title: 'Away pace attack breakthrough',
        note: 'Seamers began carrying heavier workloads on flatter surfaces outside Dhaka.',
        certainty: 'fact',
      },
      {
        date: 'Dec 2026',
        title: 'Sample brief: Home Test blueprint refined in Mirpur',
        note: 'Selectors weigh an extra batter versus a fourth specialist bowling option.',
        certainty: 'reporting',
      },
    ],
  },
];

export const SAMPLE_EXPLAINERS: ExplainerGuide[] = [
  {
    id: 'explainer-teesta',
    title: 'The Teesta Water Dispute',
    subtitle: 'Why a 315-kilometre Himalayan river sits at the centre of northern Bangladesh’s agriculture and regional diplomacy.',
    category: 'Geography & Geopolitics',
    readMinutes: 6,
    lastVerified: 'Sample Guide · Stage 1',
    openingParagraph:
      'Rising in the glacial valleys of Sikkim and curving through West Bengal before crossing into northern Bangladesh, the Teesta behaves like two different rivers each year. During the monsoon it swells with silt and floodwater; by February and March, barely a trickle feeds the irrigation canals supporting millions of farmers in Rangpur and Lalmonirhat.',
    timeline: [
      { year: '1947', note: 'Partition draws an international boundary across the lower Bengal river basin.' },
      { year: '1983', note: 'An ad-hoc formula provisionally allocates dry-season flows between India and Bangladesh.' },
      { year: '1996', note: 'The thirty-year Ganges Water Treaty sets a diplomatic precedent for shared rivers.' },
      { year: '2011', note: 'A draft Teesta treaty stalls over state-level political concerns in West Bengal.' },
    ],
    keyPlayers: [
      { name: 'Bangladesh Water Development Board', position: 'Prioritises dry-season irrigation reliability and riverbank protection.' },
      { name: 'Government of India & West Bengal', position: 'Balances federal foreign-policy commitments with upstream irrigation demands.' },
      { name: 'Local farmers in Rangpur division', position: 'Face seasonal drought, erratic siltation, and rising groundwater pumping costs.' },
    ],
    openQuestions: [
      'Can basin-wide storage and ecological flow standards reduce zero-sum bargaining?',
      'How rapidly will Himalayan glacier retreat alter peak monsoon versus winter flows?',
    ],
  },
  {
    id: 'explainer-bengal-terracotta',
    title: 'Terracotta Architecture of Ancient Bengal',
    subtitle: 'How alluvial clay shaped monasteries, mosques, and visual storytelling across twelve centuries.',
    category: 'History & Archaeology',
    readMinutes: 5,
    lastVerified: 'Sample Guide · Stage 1',
    openingParagraph:
      'Because Bengal sits upon a vast alluvial delta with very little natural building stone, its architects turned river clay into permanence. Fired brick walls and hand-carved terracotta plaques allowed builders from the Pala Buddhist period through the Bengal Sultanate to record flora, music, mythology, and daily village life right on the facades of civic monuments.',
    timeline: [
      { year: '8th c.', note: 'Somapura Mahavihara rises at Paharpur as one of South Asia’s great monastic centres.' },
      { year: '15th c.', note: 'Sultans adapt curved bamboo-roof forms into durable brick mosques in Gaur and Bagerhat.' },
      { year: '18th c.', note: 'Late-medieval temple builders in Kantanagar refine dense narrative relief panels.' },
    ],
    keyPlayers: [
      { name: 'Pala artisans', position: 'Established large-scale cruciform monastery geometry and fired plaque workshops.' },
      { name: 'UNESCO & heritage conservators', position: 'Battle monsoon salinity and rising water tables that flake ancient brickwork.' },
    ],
    openQuestions: [
      'Which unexcavated riverine mounds in Bogura and Dinajpur still conceal pre-Pala urban layers?',
    ],
  },
  {
    id: 'explainer-bay-of-bengal',
    title: 'The Bay of Bengal in Modern Geopolitics',
    subtitle: 'From an overlooked backwater to a vital hinge between South and Southeast Asia.',
    category: 'Geopolitics',
    readMinutes: 7,
    lastVerified: 'Sample Guide · Stage 1',
    openingParagraph:
      'For much of the late twentieth century, strategic maps focused heavily on the Persian Gulf and the South China Sea while treating the Bay of Bengal as quiet water. Today, with energy routes, submarine fibre cables, deep-sea ports, and growing coastal economies ringing its shores, the bay sits squarely at the crossroads of maritime trade.',
    timeline: [
      { year: '1997', note: 'BIMSTEC forms to bridge South and Southeast Asian coastal nations.' },
      { year: '2012–14', note: 'International maritime rulings peacefully settle Bangladesh’s boundaries with Myanmar and India.' },
      { year: '2020s', note: 'Deep-sea port construction and Indo-Pacific connectivity initiatives accelerate.' },
    ],
    keyPlayers: [
      { name: 'Bangladesh', position: 'Pursues port-led trade growth while avoiding rigid bloc alignments.' },
      { name: 'India & China', position: 'Both invest in regional transport corridors and energy security around the bay.' },
      { name: 'ASEAN neighbours', position: 'Look westward toward faster maritime supply chains and fisheries stability.' },
    ],
    openQuestions: [
      'How will maritime trade integrate sustainably with cyclone preparedness and coastal fisheries?',
    ],
  },
];

export const THIS_DAY_IN_HISTORY: HistoryMoment[] = [
  {
    year: '1914',
    region: 'বাংলাদেশ ও দক্ষিণ এশিয়া',
    title: 'Birth of Shilpacharya Zainul Abedin',
    titleBn: 'শিল্পাচার্য জয়নুল আবেদিনের জন্মদিন',
    summary:
      'Born in Kishoreganj on 29 December 1914, Zainul Abedin became the foundational figure of modern art in Bangladesh.',
    summaryBn:
      '১৯১৪ সালের ২৯ ডিসেম্বর কিশোরগঞ্জে জন্ম নেওয়া জয়নুল আবেদিন বাংলাদেশের আধুনিক চিত্রকলার পথিকৃৎ।',
    whyItMattered:
      'His stark ink sketches of the 1943 Bengal famine broke with ornamental academic painting, anchoring South Asian modernism in direct human witness and later guiding the founding of Dhaka’s Institute of Fine Arts.',
    whyItMatteredBn:
      '১৯৪৩-এর দুর্ভিক্ষ নিয়ে তাঁর কালির রেখাচিত্র অলংকারপ্রিয় চর্চা ভেঙে সরাসরি মানবিক সাক্ষ্য হয়ে ওঠে। পরে ঢাকায় চারুকলা ইনস্টিটিউট প্রতিষ্ঠার মধ্য দিয়ে তিনি এ দেশের আধুনিক শিল্পধারার ভিত্তি গড়েন।',
    preferBangla: true,
    certainty: 'fact',
  },
  {
    year: '1890',
    region: 'North America',
    title: 'Massacre at Wounded Knee',
    summary:
      'U.S. cavalry troops killed hundreds of Lakota men, women, and children near Wounded Knee Creek in South Dakota.',
    whyItMattered:
      'It marked a devastating turning point in the United States’ military campaign against Indigenous nations on the Great Plains and reshaped modern debates over historical memory and accountability.',
    certainty: 'fact',
  },
  {
    year: '1959',
    region: 'Science',
    title: 'Richard Feynman’s “There’s Plenty of Room at the Bottom”',
    summary:
      'Speaking to the American Physical Society, physicist Richard Feynman imagined manipulating individual atoms and miniaturising data.',
    whyItMattered:
      'Though practical tools arrived decades later, the lecture seeded the conceptual framework behind nanotechnology, microelectronics, and modern precision diagnostics.',
    certainty: 'fact',
  },
  {
    year: '1170',
    region: 'Europe & Law',
    title: 'Assassination of Archbishop Thomas Becket',
    summary:
      'Four knights killed Thomas Becket inside Canterbury Cathedral after a prolonged dispute with King Henry II over church courts.',
    whyItMattered:
      'The backlash forced major royal concessions, turning the clash into an early landmark in the long constitutional struggle between executive power and independent legal jurisdictions.',
    certainty: 'fact',
  },
];

export const DAILY_CAPSULE: DailyCapsule = {
  title: 'The View from Above: Marcus Aurelius & Clinical Composure',
  discipline: 'Philosophy & Psychology · 3 min read',
  readMinutes: 3,
  opening:
    'In the winter of a gruelling shift, when fatigue narrows attention and every monitor demands urgency, the ancient Stoic habit of widening the frame can feel surprisingly practical. Marcus Aurelius called it looking at events from above — not to grow indifferent, but to see proportion clearly before acting.',
  paragraphs: [
    'Modern cognitive psychology calls a closely related skill psychological distancing. When clinicians or students step briefly into third-person framing (“What does the physiology show right now?” rather than “I am overwhelmed”), prefrontal regulation improves and rushed anchoring errors drop.',
    'The crucial distinction is between detachment and callousness. Stoic thinkers argued that steadiness exists precisely so care can remain generous and clear-headed under pressure. Emotion is acknowledged, named, and placed beside evidence rather than allowed to hijack judgment.',
  ],
  takeaway:
    'Separate what is outside your control (delays, outcomes already unfolded) from what remains inside it (preparation, tone of voice, and the next careful question).',
  furtherReading: 'Marcus Aurelius, Meditations (Books IV & VII) · Ethan Kross, Chatter (2021)',
};

export const SAMPLE_STORIES: StoryItem[] = [
  // TOP STORIES & GEOPOLITICS (Lead Hero)
  {
    id: 'story-bay-corridor',
    section: 'geopolitics',
    featuredInTop: true,
    isTopHero: true,
    edition: 'morning',
    headline: 'Bay of Bengal ports gain quiet momentum as regional states weigh shared freight routes',
    headlineBn: 'আঞ্চলিক পণ্য পরিবহন করিডর নিয়ে আলোচনায় বঙ্গোপসাগরের বন্দরগুলোর গুরুত্ব বাড়ছে',
    summary:
      'Transport planners across Bangladesh and neighbouring coastal states are examining how deep-water terminals and smoother customs could shorten shipping times between South and Southeast Asia. Today, most large container ships skip Bangladesh’s river ports and unload in Singapore or Colombo instead, adding days and cost to every garment export and fuel import. Building connected ports, rail lines, and shared customs rules would quietly reshape how Bangladesh trades with the wider Indian Ocean region.',
    summaryBn:
      'দক্ষিণ ও দক্ষিণ-পূর্ব এশিয়ার মধ্যে পণ্য পরিবহনের সময় ও খরচ কমাতে বাংলাদেশ ও প্রতিবেশী দেশগুলো গভীর সমুদ্রবন্দর, রেলপথ এবং সহজ কাস্টমস ব্যবস্থা নিয়ে আলোচনা করছে। বর্তমানে বড় কনটেইনার জাহাজগুলো সরাসরি আমাদের নদী-বন্দরে ঢুকতে না পেরে সিঙ্গাপুর বা কলম্বোতে মাল নামায়, ফলে রপ্তানি ও আমদানিতে বাড়তি সময় এবং খরচ হয়। এই পরিকল্পনা বাস্তবায়িত হলে বঙ্গোপসাগর ঘিরে বাংলাদেশের বাণিজ্যিক অবস্থান অনেকটাই বদলে যাবে।',
    timeLabel: '6:30 AM BST',
    readMinutes: 6,
    sources: [
      { name: 'The Daily Star', url: 'https://www.thedailystar.net' },
      { name: 'Nikkei Asia', url: 'https://asia.nikkei.com' },
      { name: 'Reuters', url: 'https://www.reuters.com' },
    ],
    image: {
      src: GENERATED_ASSETS.geopoliticsBay,
      alt: 'Antique cartographic etching showing the Bay of Bengal and surrounding coastlines',
      credit: 'AI editorial illustration · Antique atlas series',
      isAiIllustration: true,
      objectPosition: 'center 20%',
      zoomClass: 'scale-[1.12]',
    },
    threadId: 'bay-of-bengal-corridor',
    tags: ['Bangladesh', 'Bay of Bengal', 'Trade', 'Geopolitics'],
    deep: {
      startFromZero: {
        text: 'Imagine Bangladesh as a shop sitting right beside a busy ocean highway — the Bay of Bengal. Almost everything we buy from abroad (fuel, wheat, medicine raw materials) and sell abroad (garments) travels by giant ships. Because our main port in Chattogram sits on a relatively shallow river, the largest ships cannot enter directly; smaller feeder ships carry cargo back and forth from deep hubs like Singapore or Colombo. When countries talk about a "maritime corridor," they simply mean dredging deeper ports, linking them to railways, and agreeing on faster border paperwork so goods move smoothly across the bay.',
        certainty: 'fact',
      },
      startFromZeroBn:
        'সহজ করে ভাবুন: বঙ্গোপসাগর যেন এক ব্যস্ত সামুদ্রিক মহাসড়ক, আর বাংলাদেশ তার ঠিক কিনারায় দাঁড়িয়ে আছে। আমাদের দেশের প্রায় সব বড় আমদানি (জ্বালানি, গম, ওষুধের কাঁচামাল) ও রপ্তানি (পোশাক) এই সাগরপথে জাহাজে চলে। কিন্তু চট্টগ্রাম বন্দর নদীর মোহনায় হওয়ায় এর গভীরতা তুলনামূলক কম—তাই বিশাল কনটেইনার জাহাজ সরাসরি ভিড়তে পারে না। আগে ছোট জাহাজে করে সিঙ্গাপুর বা কলম্বোতে মাল পাঠিয়ে সেখান থেকে বড় জাহাজে তুলতে হয়। "মেরিটাইম করিডর" মানে হলো গভীর বন্দর তৈরি, তার সঙ্গে রেল ও সড়ক যুক্ত করা এবং কাস্টমসের কাগজপত্র সহজ করা—যেন পণ্য কম খরচে ও দ্রুত চলাচল করতে পারে।',
      whyNow: {
        text: 'Growing feeder-vessel congestion and shifting manufacturing supply chains have pushed port turnaround efficiency back to the top of diplomatic agendas across Dhaka, Colombo, and Yangon. After years of pandemic and Red Sea shipping delays, governments prefer reliable, shorter regional links over relying on a single chokepoint.',
        certainty: 'reporting',
      },
      whyNowBn:
        'গত কয়েক বছরে বিশ্বব্যাপী জাহাজজট ও সামুদ্রিক পথের বিলম্ব বেড়ে যাওয়ায় ঢাকা, কলম্বো ও প্রতিবেশী দেশগুলো এখন একক বন্দরের ওপর নির্ভর না করে কাছাকাছি বিকল্প ও দ্রুত রুট তৈরি করতে চাইছে। তাই বন্দর সক্ষমতা ও কাস্টমস সংস্কার আবারও কূটনীতির শীর্ষে উঠে এসেছে।',
      background: [
        { year: '2012–14', event: 'Peaceful arbitration settles Bangladesh’s maritime borders with Myanmar and India, giving Dhaka clear legal certainty over offshore waters.', certainty: 'fact' },
        { year: '2023', event: 'Deep dredging milestones at Matarbari open pathways for far larger cargo vessels than traditional river berths.', certainty: 'fact' },
        { year: '2026', event: 'Multimodal rail-to-port customs frameworks enter technical review across regional delegations.', certainty: 'reporting' },
      ],
      backgroundBn: [
        { year: '২০১২–১৪', event: 'আন্তর্জাতিক আদালতের মাধ্যমে মিয়ানমার ও ভারতের সঙ্গে সমুদ্রসীমা শান্তিপূর্ণভাবে নিষ্পত্তি হয়, ফলে বঙ্গোপসাগরে বাংলাদেশের আইনগত অধিকার নিশ্চিত হয়।', certainty: 'fact' },
        { year: '২০২৩', event: 'মাতারবাড়ীতে গভীর চ্যানেল খননের কাজ এগিয়ে যাওয়ায় বড় জাহাজ ভেড়ার সম্ভাবনা তৈরি হয়।', certainty: 'fact' },
        { year: '২০২৬', event: 'বন্দর ও রেলপথ একত্রে ব্যবহারের জন্য কাস্টমস সমন্বয় প্রস্তাব কারিগরি পর্যায়ে পর্যালোচনা চলছে।', certainty: 'reporting' },
      ],
      keyPlayers: [
        {
          name: 'Bangladesh',
          role: 'Central delta littoral',
          wants: 'Lower export freight costs for garments and diversify regional port revenue.',
          pressure: 'Requires capital financing while keeping foreign policy balanced.',
        },
        {
          name: 'India & Nepal / Bhutan',
          role: 'Neighbouring transit partners',
          wants: 'Shorter maritime access for landlocked northeastern and Himalayan economies.',
          pressure: 'Must align cross-border customs with domestic security priorities.',
        },
      ],
      objectivesAndMotives: [
        { text: 'Publicly, every government frames port links around trade cost reduction and regional prosperity.', certainty: 'fact' },
        { text: 'Analysts interpret renewed interest partly as quiet hedging against single-route bottlenecks.', certainty: 'analysis' },
      ],
      termsExplained: [
        {
          term: 'Transshipment',
          origin: 'Maritime trade term',
          definition: 'Transferring cargo from one vessel to another at an intermediate port before final delivery.',
        },
        {
          term: 'Littoral state',
          origin: 'Latin: litus (shore)',
          definition: 'A country whose coastline directly borders a sea, bay, or ocean basin.',
        },
      ],
      bangladeshImpact: {
        text: 'Faster feeder connections around Chattogram and Matarbari can cut garment delivery windows to Europe and East Asia, easing currency and warehousing pressures over time.',
        certainty: 'analysis',
      },
      bangladeshImpactBn:
        'চট্টগ্রাম ও মাতারবাড়ী ঘিরে সরাসরি বড় জাহাজ চলাচল বাড়লে তৈরি পোশাক ইউরোপ ও পূর্ব এশিয়ায় পৌঁছানোর সময় কমবে। এতে রপ্তানি আয় দ্রুত দেশে ফিরবে এবং বন্দরের গুদামজাত খরচও কমবে।',
      competingNarratives: [
        {
          perspective: 'Economic integration view',
          summary: 'Frames deep-sea terminals as overdue infrastructure unlocking regional trade growth.',
          certainty: 'analysis',
        },
        {
          perspective: 'Strategic caution view',
          summary: 'Warns that port financing terms can entangle smaller states in major-power rivalries.',
          certainty: 'disputed',
        },
      ],
      numbersBehindIt: [
        { label: 'Coastline length (Bangladesh)', value: '~580 km', numeric: 58, certainty: 'fact' },
        { label: 'RMG share of national exports', value: '~80%+', numeric: 82, certainty: 'fact' },
        { label: 'Projected feeder turnaround cut', value: 'Under review', numeric: 35, certainty: 'disputed' },
      ],
      whatToWatch: [
        { text: 'Whether pilot customs clearance agreements move from draft memos to active rail links.', certainty: 'analysis' },
      ],
      whatToWatchBn: [
        { text: 'খসড়া কাস্টমস সমঝোতাগুলো বাস্তবে রেল ও বন্দর সংযোগে কার্যকর হয় কি না—তা আগামী কয়েক মাসে দেখার বিষয়।', certainty: 'analysis' },
      ],
      askSuggestions: [
        'Explain transshipment simply',
        'Why does Matarbari matter for Bangladesh?',
      ],
      sampleAnswers: {
        'Explain transshipment simply': {
          answer: 'Instead of sending smaller ships all the way across oceans, cargo moves in bulk to a deep-water hub port and switches onto massive container vessels, lowering unit cost and wait time.',
          certainty: 'fact',
        },
        'Why does Matarbari matter for Bangladesh?': {
          answer: 'Chattogram’s river-mouth draft limits the largest container ships. A deeper sea port reduces reliance on distant transshipment hubs in Singapore or Colombo.',
          certainty: 'analysis',
        },
      },
    },
  },

  // BANGLADESH
  {
    id: 'story-bangladesh-urban-health',
    section: 'bangladesh',
    featuredInTop: true,
    edition: 'morning',
    preferBangla: true,
    headline: 'Dhaka municipal wards test coordinated winter respiratory clinic hours',
    headlineBn: 'শীতে শ্বাসকষ্টজনিত রোগীর চাপ সামলাতে ঢাকার ওয়ার্ড ক্লিনিকে বাড়তি সময় চালুর পরীক্ষা',
    summary:
      'Local urban primary-care centres are reviewing extended morning and early-evening intake windows to reduce pressure on tertiary hospital emergency rooms during seasonal air-quality dips. When winter settles over Dhaka, dust, brick-kiln smoke, and calm wind trap fine particles near ground level, turning ordinary colds into severe wheezing for children and older adults. Stronger neighbourhood clinics mean families can get early nebuliser advice and triage close to home instead of waiting hours in overcrowded wards.',
    summaryBn:
      'শুষ্ক শীতের মৌসুমে ঢাকার বাতাস স্থির হয়ে থাকায় ধুলাবালি ও ইটভাটার ধোঁয়া মাটির কাছাকাছি আটকে থাকে, ফলে শিশু ও বয়স্কদের মধ্যে শ্বাসকষ্ট ও হাঁপানির সমস্যা হঠাৎ বেড়ে যায়। বড় মেডিকেল কলেজ হাসপাতালের জরুরি বিভাগে অতিরিক্ত ভিড় কমাতে স্থানীয় ওয়ার্ডভিত্তিক প্রাথমিক স্বাস্থ্যকেন্দ্রগুলো সকাল ও সন্ধ্যার সময় বাড়ানোর উদ্যোগ খতিয়ে দেখছে। এতে সাধারণ মানুষ বাড়ির কাছেই দ্রুত প্রাথমিক চিকিৎসা, অক্সিজেন পরীক্ষা ও প্রয়োজনীয় পরামর্শ পেতে পারবেন।',
    timeLabel: '6:15 AM BST',
    readMinutes: 5,
    sources: [
      { name: 'Prothom Alo', url: 'https://en.prothomalo.com' },
      { name: 'The Business Standard', url: 'https://www.tbsnews.net' },
    ],
    tags: ['Dhaka', 'Public Health', 'Governance'],
    deep: {
      startFromZero: {
        text: 'Think of healthcare like a two-level filter. Small neighbourhood clinics (primary care) are supposed to catch everyday coughs, mild asthma, and fever early. Big medical college hospitals (tertiary care) are built for emergencies, surgeries, and intensive care. When small clinics close early or lack staff, everyone rushes straight to the big hospital — tiring doctors and delaying care for truly critical patients.',
        certainty: 'fact',
      },
      startFromZeroBn:
        'স্বাস্থ্যব্যবস্থাকে দুই স্তরের ছাঁকনির মতো ভাবুন। প্রথম স্তর হলো এলাকার ছোট ক্লিনিক—যেখানে সর্দি-কাশি, হালকা হাঁপানি বা প্রাথমিক জ্বর সামলানো উচিত। দ্বিতীয় স্তর হলো বড় মেডিকেল কলেজ হাসপাতাল—যেগুলো জটিল অপারেশন ও আইসিইউ-এর জন্য। ছোট ক্লিনিকগুলো যদি বিকেলে বন্ধ হয়ে যায় বা পর্যাপ্ত ডাক্তার না থাকে, তবে সাধারণ রোগীরাও সরাসরি বড় হাসপাতালে ভিড় করেন—ফলে গুরুতর রোগীর চিকিৎসা পিছিয়ে যায়।',
      whyNow: {
        text: 'Dry winter inversions routinely raise fine particulate levels across Dhaka, driving predictable spikes in wheezing, paediatric cough, and COPD exacerbations.',
        certainty: 'fact',
      },
      whyNowBn:
        'শীতকালে বৃষ্টি না থাকায় এবং বাতাসের গতি কম থাকায় ঢাকায় PM2.5 নামক ক্ষুদ্র ধূলিকণা বেড়ে যায়। এই কণা সরাসরি ফুসফুসের গভীরে ঢুকে শ্বাসকষ্ট ও সিওপিডি রোগীদের অবস্থা জটিল করে তোলে।',
      background: [
        { year: '1998', event: 'Urban Primary Health Care programme expands clinic partnerships in major cities.', certainty: 'fact' },
        { year: '2026', event: 'Municipal pilots evaluate extended referral hours for respiratory triage.', certainty: 'reporting' },
      ],
      backgroundBn: [
        { year: '১৯৯৮', event: 'দেশের বড় শহরগুলোতে নগর প্রাথমিক স্বাস্থ্যসেবা প্রকল্পের মাধ্যমে ওয়ার্ডভিত্তিক ক্লিনিক চালু হয়।', certainty: 'fact' },
        { year: '২০২৬', event: 'শীতকালীন শ্বাসকষ্টের রোগী সামলাতে সকাল ও সন্ধ্যায় বাড়তি সেবা চালুর পাইলট পরিকল্পনা পর্যালোচনা চলছে।', certainty: 'reporting' },
      ],
      bangladeshImpact: {
        text: 'Strengthening ward-level triage keeps medical college hospitals focused on acute admissions and gives low-income families closer outpatient care.',
        certainty: 'analysis',
      },
      bangladeshImpactBn:
        'ওয়ার্ড পর্যায়ে প্রাথমিক যাচাই-বাছাই শক্তিশালী হলে নিম্ন-আয়ের পরিবারগুলো কম খরচে ও দ্রুত সেবা পাবে, আর ঢাকা মেডিকেল বা সোহরাওয়ার্দীর মতো বড় হাসপাতালগুলো জরুরি রোগীদের ওপর বেশি মনোযোগ দিতে পারবে।',
      numbersBehindIt: [
        { label: 'Seasonal trend', value: 'Dry winter peak', numeric: 78, certainty: 'fact' },
        { label: 'Typical PM2.5 hazard driver', value: 'Brick kilns, dust, traffic', numeric: 66, certainty: 'reporting' },
      ],
      whatToWatch: [
        { text: 'Whether pulse oximetry and spacer kits are stocked consistently across ward clinics.', certainty: 'analysis' },
      ],
      whatToWatchBn: [
        { text: 'প্রতিটি ওয়ার্ড ক্লিনিকে নিয়মিত পালস অক্সিমিটার, নেবুলাইজার ও ইনহেলার স্পেসার মজুদ রাখা যায় কি না সেটিই আসল পরীক্ষা।', certainty: 'analysis' },
      ],
    },
  },

  // SCIENCE & HEALTH (Generated botanical/microscope image)
  {
    id: 'story-health-amr',
    section: 'health-medicine',
    featuredInTop: true,
    edition: 'morning',
    headline: 'Low-cost rapid diagnostics renew debate over empiric antibiotic prescribing in South Asia',
    headlineBn: 'অ্যান্টিবায়োটিক রেজিস্ট্যান্স কমাতে সাশ্রয়ী দ্রুত পরীক্ষার গুরুত্ব বাড়ছে',
    summary:
      'Researchers evaluating C-reactive protein finger-prick strips alongside standard symptom checks report fewer unnecessary prescriptions for viral fevers in outpatient clinics. Peer-reviewed findings still caution that training matters as much as test hardware.',
    summaryBn:
      'বহির্বিভাগে ভাইরাসজনিত জ্বরে অপ্রয়োজনীয় অ্যান্টিবায়োটিক ব্যবহার কমাতে সহজ রক্ত পরীক্ষার কার্যকারিতা নিয়ে আলোচনা চলছে।',
    timeLabel: '6:00 AM BST',
    readMinutes: 5,
    sources: [
      { name: 'The Lancet', url: 'https://www.thelancet.com' },
      { name: 'BMJ', url: 'https://www.bmj.com' },
    ],
    image: {
      src: GENERATED_ASSETS.scienceCell,
      alt: 'Vintage botanical monograph illustration with brass microscope and cellular diagrams',
      credit: 'AI editorial illustration · Scientific monograph series',
      isAiIllustration: true,
    },
    threadId: 'amr-south-asia',
    tags: ['Medicine', 'Antibiotics', 'Public Health'],
    deep: {
      science: {
        principle: 'Point-of-care CRP testing measures acute-phase liver protein produced during bacterial inflammation, helping clinicians separate self-limiting viral illness from cases needing antibiotics.',
        method: 'Multi-centre pragmatic outpatient comparisons pairing clinical algorithms with rapid capillary blood strips.',
        strength: 'Peer-reviewed',
        limits: 'CRP rises in non-infectious inflammation too, and cannot replace blood cultures in sepsis or severe pneumonia.',
        clinicalOrPracticalImpact: 'For a final-year student rotating through OPD, CRP works best as a decision aid paired with red-flag history — never as a standalone rule-out.',
      },
      termsExplained: [
        {
          term: 'Empiric therapy',
          origin: 'Greek: empeiria (experience)',
          definition: 'Treatment started based on clinical judgment and local resistance patterns before a specific organism is confirmed.',
        },
        {
          term: 'Antibiogram',
          origin: 'Clinical microbiology',
          definition: 'A periodic table summarising how susceptible local bacterial isolates are to standard antibiotics.',
        },
      ],
      bangladeshImpact: {
        text: 'Because pharmacy dispensing without prescription remains widespread, outpatient stewardship requires both clinic diagnostics and clear public communication.',
        certainty: 'analysis',
      },
      askSuggestions: [
        'When does CRP mislead clinically?',
      ],
      sampleAnswers: {
        'When does CRP mislead clinically?': {
          answer: 'Early bacterial infection may show low CRP in the first 6–12 hours, while autoimmune flares, trauma, or malignancy can elevate CRP without any bacteria present.',
          certainty: 'fact',
        },
      },
    },
  },

  // HISTORY & ARCHAEOLOGY (Generated terracotta ruins image)
  {
    id: 'story-history-paharpur',
    section: 'history-archaeology',
    featuredInTop: true,
    edition: 'morning',
    preferBangla: true,
    headline: 'Monsoon drainage studies revisit how ancient Bengal monasteries resisted flooding',
    headlineBn: 'বর্ষার জলাবদ্ধতা ঠেকাতে প্রাচীন বাংলার বিহারগুলোতে কেমন নিষ্কাশন ব্যবস্থা ছিল',
    summary:
      'Archaeological hydrologists examining brick conduits at large deltaic monastery sites note surprisingly deliberate rainwater channeling built centuries before modern urban sewers. Conservators are applying those lessons to protect exposed terracotta plaques.',
    summaryBn:
      'পাহাড়পুরের মতো প্রাচীন বৌদ্ধ বিহারের ইটের নালা বিশ্লেষণ করে প্রত্নতাত্ত্বিকেরা দেখছেন, আধুনিক ড্রেনেজ ব্যবস্থার শত শত বছর আগেই বর্ষার পানি সরিয়ে নেওয়ার সুপরিকল্পিত কৌশল ছিল বাংলায়। এই জ্ঞান এখন পোড়ামাটির ফলক সংরক্ষণে কাজে লাগানো হচ্ছে।',
    timeLabel: '5:50 AM BST',
    readMinutes: 5,
    sources: [
      { name: 'Archaeology Magazine', url: 'https://www.archaeology.org' },
      { name: 'Smithsonian', url: 'https://www.smithsonianmag.com' },
    ],
    image: {
      src: GENERATED_ASSETS.archaeologyRuins,
      alt: 'Watercolor illustration of ancient terracotta brick monastery ruins in Bengal',
      credit: 'AI editorial illustration · Heritage series',
      isAiIllustration: true,
      zoomClass: 'scale-[1.35]',
    },
    tags: ['Archaeology', 'Bengal', 'Architecture'],
    deep: {
      startFromZero: {
        text: 'Ancient Bengal was built on soft river mud rather than hard mountain rock. Every monsoon, fierce rain pours down for months — turning low ground into shallow lakes. To keep thousand-year-old brick monasteries like Paharpur dry inside, builders sloped courtyards and carved hidden brick drains beneath the walls so rainwater flowed quietly outside instead of pooling and crumbling the clay plaques.',
        certainty: 'fact',
      },
      startFromZeroBn:
        'একদম শুরু থেকে ভাবুন: বাংলা মূলত নরম পলিমাটির দেশ, এখানে পাহাড়ের মতো শক্ত পাথর নেই বললেই চলে। তার ওপর প্রতি বছর বর্ষায় টানা কয়েক মাস প্রবল বৃষ্টি হয়। পাহাড়পুরের মতো বিশাল ইটের বিহারগুলোকে পানি থেকে বাঁচাতে প্রাচীন স্থপতিরা উঠানগুলো সামান্য ঢালু করে বানিয়েছিলেন এবং দেয়ালের নিচ দিয়ে ইটের লুকানো নালা রেখেছিলেন। ফলে বৃষ্টির পানি ভেতরে জমে না থেকে ধীরে ধীরে বাইরে বেরিয়ে যেত।',
      background: [
        { year: 'c. 800 CE', event: 'Cruciform terracotta monastic complexes flourish under the Pala dynasty.', certainty: 'fact' },
        { year: '1985', event: 'Somapura Mahavihara inscribed as a UNESCO World Heritage site.', certainty: 'fact' },
      ],
      backgroundBn: [
        { year: 'খ্রি. ৮০০', event: 'পাল রাজবংশের আমলে পাহাড়পুরসহ বড় বড় ক্রুশাকৃতির পোড়ামাটির বৌদ্ধ বিহার গড়ে ওঠে।', certainty: 'fact' },
        { year: '১৯৮৫', event: 'সোমপুর মহাবিহার ইউনেস্কো বিশ্ব ঐতিহ্যের স্বীকৃতি লাভ করে।', certainty: 'fact' },
      ],
      termsExplained: [
        {
          term: 'Terracotta',
          origin: 'Italian: terra cotta (baked earth)',
          definition: 'Kiln-fired unglazed earthenware prized across alluvial plains where quarried stone is scarce.',
        },
      ],
      termsExplainedBn: [
        {
          term: 'টেরাকোটা (পোড়ামাটি)',
          origin: 'ইতালীয় শব্দ: পোড়ানো মাটি',
          definition: 'নরম কাদামাটি দিয়ে নকশা তৈরি করে আগুনে পুড়িয়ে শক্ত করার কৌশল—যা পাথরবিহীন বাংলায় শত শত বছর ধরে স্থাপত্যে ব্যবহৃত হয়েছে।',
        },
      ],
      whyNow: {
        text: 'Intensifying rainfall swings raise subsurface salinity, accelerating flaking along lower brick courses.',
        certainty: 'reporting',
      },
      whyNowBn:
        'সাম্প্রতিক বছরগুলোতে অনিয়মিত ভারী বৃষ্টি ও মাটির নিচের লবণাক্ততা বেড়ে যাওয়ায় প্রাচীন ইটের নিচের স্তর খসে পড়ার ঝুঁকি তৈরি হয়েছে।',
      whatToWatch: [
        { text: 'Non-invasive ground-penetrating radar mapping around unexcavated outer walls.', certainty: 'analysis' },
      ],
      whatToWatchBn: [
        { text: 'মাটি না খুঁড়েই রাডার প্রযুক্তির মাধ্যমে বিহারের চারপাশে আরও কোনো প্রাচীন নালা বা ভবন আছে কি না তা খোঁজা হচ্ছে।', certainty: 'analysis' },
      ],
    },
  },

  // SPORTS - CRICKET (Generated cricket stumps/ball image)
  {
    id: 'story-sports-cricket',
    section: 'sports',
    featuredInTop: true,
    edition: 'morning',
    headline: 'Mirpur winter Test blueprint: why batting patience decides subcontinental draws',
    summary:
      'Ahead of the upcoming home red-ball calendar, Bangladesh’s coaching staff is emphasising first-innings absorption and disciplined reverse-swing workloads. A calm look at the numbers shaping selection.',
    timeLabel: '5:45 AM BST',
    readMinutes: 4,
    sources: [
      { name: 'ESPNcricinfo', url: 'https://www.espncricinfo.com' },
      { name: 'ICC', url: 'https://www.icc-cricket.com' },
    ],
    image: {
      src: GENERATED_ASSETS.cricketStadium,
      alt: 'Watercolor illustration of wooden cricket stumps and leather ball on sunlit turf',
      credit: 'AI editorial illustration · Sporting monograph series',
      isAiIllustration: true,
    },
    threadId: 'bangladesh-test-cycle',
    tags: ['Cricket', 'Bangladesh', 'Test Match'],
    deep: {
      sports: {
        scoreline: 'Sample Match Template · Series Preview',
        result: 'Key focus: first-innings parity (320+ benchmark)',
        format: 'Test Cricket (5 days · Red ball)',
        pitchAndConditions: 'Winter morning moisture assists seamers in the opening hour before low bounce favours finger spin from day three.',
        headToHead: {
          teamA: 'Bangladesh',
          teamB: 'Sri Lanka',
          total: 26,
          winsA: 1,
          winsB: 20,
          draws: 5,
        },
        lastFive: [
          { date: 'Sample 1', summary: 'First innings edge shaped final-day pressure', winner: 'Historical pattern' },
          { date: 'Sample 2', summary: 'Low-scoring thriller turned on day-four spin', winner: 'Away win' },
          { date: 'Sample 3', summary: 'Flat opening track produced a hard-fought draw', winner: 'Draw' },
        ],
        competitionContext: 'World Test Championship points reward home wins heavily, raising the stakes on pitch preparation and middle-order grit.',
        rivalryNote: 'Matches between Bangladesh and Sri Lanka carry deep regional sporting memory — shifting over two decades from lopsided contests to tight tactical duels.',
      },
    },
  },

  // PHILOSOPHY & PSYCHOLOGY (Generated desk image)
  {
    id: 'story-philosophy-attention',
    section: 'philosophy-psychology',
    edition: 'morning',
    headline: 'Why slow reading rewires attention differently from rapid headline scanning',
    summary:
      'Cognitive scientists studying sustained print reading note measurable gains in causal recall and nuance tolerance when readers linger with connected prose rather than fragmented alert feeds.',
    timeLabel: '6:05 AM BST',
    readMinutes: 4,
    sources: [
      { name: 'Aeon', url: 'https://aeon.co' },
      { name: 'APA', url: 'https://www.apa.org' },
    ],
    image: {
      src: GENERATED_ASSETS.philosophyDesk,
      alt: 'Gouache illustration of a scholar wooden desk with books, open journal, and tea',
      credit: 'AI editorial illustration · Study desk series',
      isAiIllustration: true,
    },
    tags: ['Psychology', 'Attention', 'Reading'],
    deep: {
      whyNow: {
        text: 'Growing research on digital skimming explores why readers often remember emotional tone longer than underlying facts.',
        certainty: 'reporting',
      },
      termsExplained: [
        {
          term: 'Cognitive load',
          origin: 'Educational psychology',
          definition: 'The total mental effort demanded of working memory during comprehension and decision making.',
        },
      ],
      whatToWatch: [
        { text: 'Longitudinal studies comparing audio briefings with silent long-form reading on retention.', certainty: 'analysis' },
      ],
    },
  },

  // WORLD
  {
    id: 'story-world-shipping',
    section: 'world',
    edition: 'morning',
    headline: 'Global shipping alliances adjust winter schedules to absorb canal delays',
    summary:
      'Major container operators are redrawing port rotation buffers across Asia and Europe, accepting slightly longer transit times to preserve schedule predictability for importers.',
    timeLabel: '5:30 AM BST',
    readMinutes: 3,
    sources: [
      { name: 'AP News', url: 'https://apnews.com' },
      { name: 'The Guardian', url: 'https://www.theguardian.com' },
    ],
    tags: ['Global Trade', 'Logistics'],
    deep: {
      bangladeshImpact: {
        text: 'Longer ocean transit times tie up working capital for apparel exporters shipping autumn-winter orders out of Chattogram.',
        certainty: 'analysis',
      },
      whatToWatch: [
        { text: 'Quarterly freight indices and marine insurance premiums ahead of spring orders.', certainty: 'reporting' },
      ],
    },
  },

  // GEOGRAPHY & ENVIRONMENT
  {
    id: 'story-geo-teesta',
    section: 'geography-environment',
    featuredInTop: true,
    edition: 'morning',
    preferBangla: true,
    headline: 'Why winter river hydrology turns the Teesta basin into a test of regional adaptation',
    headlineBn: 'শুষ্ক মৌসুমে তিস্তার পানিপ্রবাহ কেন উত্তরাঞ্চলের কৃষি ও আঞ্চলিক কূটনীতির বড় পরীক্ষা',
    summary:
      'Hydrologists compare upstream glacial flow shifts with dry-season groundwater pumping across northern Bangladesh, highlighting the value of shared real-time gauges.',
    summaryBn:
      'শীতকালে উজানের পানিপ্রবাহ কমে যাওয়ায় রংপুর ও লালমনিরহাটের কৃষিতে ভূগর্ভস্থ পানির ওপর নির্ভরতা বাড়ছে। বিশেষজ্ঞদের মতে, দুই দেশের মধ্যে নিয়মিত জলবিজ্ঞান তথ্য বিনিময় ছাড়া দীর্ঘমেয়াদি সমাধান কঠিন।',
    timeLabel: '5:20 AM BST',
    readMinutes: 4,
    sources: [
      { name: 'Dhaka Tribune', url: 'https://www.dhakatribune.com' },
      { name: 'The Hindu', url: 'https://www.thehindu.com' },
    ],
    threadId: 'teesta-waters',
    tags: ['Teesta', 'Rivers', 'Bangladesh'],
    deep: {
      startFromZero: {
        text: 'The Teesta begins high up in the snowy mountains of Sikkim, runs through northern West Bengal in India, and then enters Rangpur in Bangladesh. In summer monsoon months it is wide and powerful; in dry winter months, very little water reaches Bangladesh because upstream dams hold back water for farming. That is why northern farmers end up spending extra money pumping groundwater from deep underground to keep rice crops alive.',
        certainty: 'fact',
      },
      startFromZeroBn:
        'তিস্তা নদীর গল্পটি খুব সহজভাবে বুঝুন: এর জন্ম সিকিমের বরফ ঢাকা পাহাড়ে, তারপর ভারতের পশ্চিমবঙ্গ ঘুরে এটি বাংলাদেশের রংপুর অঞ্চলে ঢোকে। বর্ষাকালে পাহাড়ি ঢলে এই নদী ফুলেফেঁপে ওঠে; কিন্তু শীতকালে উজানের বাঁধ থেকে পানি কম ছাড়ায় বাংলাদেশে ঢোকার পর নদীটি প্রায় শুকিয়ে যায়। তখন উত্তরাঞ্চলের কৃষকদের বোরো ধান বাঁচাতে ডিজেল পুড়িয়ে মাটির নিচ থেকে পানি তুলতে হয়—যা খরচ ও পরিবেশ উভয়ের ওপর চাপ ফেলে।',
      background: [
        { year: '1983', event: 'Interim sharing formula proposed pending a permanent framework.', certainty: 'fact' },
        { year: '2011', event: 'Final signing deferred over upstream state-level politics.', certainty: 'fact' },
      ],
      backgroundBn: [
        { year: '১৯৮৩', event: 'স্থায়ী চুক্তি না হওয়া পর্যন্ত একটি অন্তর্বর্তীকালীন পানি বণ্টন ফর্মুলা প্রস্তাব করা হয়েছিল।', certainty: 'fact' },
        { year: '২০১১', event: 'পশ্চিমবঙ্গের অভ্যন্তরীণ রাজনৈতিক আপত্তির কারণে চূড়ান্ত তিস্তা চুক্তি আটকে যায়।', certainty: 'fact' },
      ],
      termsExplained: [
        {
          term: 'Alluvial siltation',
          origin: 'Geomorphology',
          definition: 'Deposition of sand and clay carried by river currents, gradually raising riverbeds and shifting channels.',
        },
      ],
      bangladeshImpact: {
        text: 'Boro rice farmers in Rangpur depend heavily on reliable winter irrigation; lower river flows raise diesel pumping costs.',
        certainty: 'fact',
      },
      bangladeshImpactBn:
        'রংপুর ও লালমনিরহাটের লাখো কৃষকের শীতকালীন বোরো ধান সরাসরি তিস্তার পানির ওপর নির্ভরশীল। পানি কম থাকলে সেচের খরচ বাড়ে এবং নদীর নাব্যতা হারিয়ে চরাঞ্চল শুকিয়ে যায়।',
    },
  },

  // SCIENCE & DISCOVERIES
  {
    id: 'story-science-exoplanet',
    section: 'science-discoveries',
    edition: 'morning',
    headline: 'Infrared spectroscopy sharpens how astronomers read distant planetary atmospheres',
    summary:
      'New calibration techniques help separate faint stellar noise from true atmospheric absorption bands on small rocky exoplanets, improving confidence before claiming chemical signatures.',
    timeLabel: '5:10 AM BST',
    readMinutes: 4,
    sources: [
      { name: 'Nature', url: 'https://www.nature.com' },
      { name: 'Science', url: 'https://www.science.org' },
    ],
    tags: ['Astronomy', 'Spectroscopy'],
    deep: {
      science: {
        principle: 'When a planet transits its star, tiny fractions of starlight filter through its atmosphere, leaving dark fingerprint wavelengths.',
        method: 'Comparative multi-transit infrared spectral stacking with stricter stellar-spot modeling.',
        strength: 'Peer-reviewed',
        limits: 'Small stars remain magnetically active, which can mimic water or haze signals.',
        clinicalOrPracticalImpact: 'Demonstrates scientific restraint: replicating signals across multiple instruments prevents premature headlines.',
      },
    },
  },

  // ECONOMY & BUSINESS
  {
    id: 'story-economy-remittance',
    section: 'economy-business',
    edition: 'morning',
    preferBangla: true,
    headline: 'Formal remittance channels stay crucial for Bangladesh’s external balance',
    headlineBn: 'বাংলাদেশের বৈদেশিক মুদ্রার ভারসাম্যে বৈধ পথে প্রবাসী আয়ের গুরুত্ব এখনো অপরিসীম',
    summary:
      'Economists track the spread between official banking rates and informal transfers as families budget for winter education fees and healthcare costs.',
    summaryBn:
      'ব্যাংকিং চ্যানেলের বিনিময় হার ও হুন্ডির পার্থক্য কমে এলে প্রবাসীরা বেশি করে বৈধ পথে টাকা পাঠান। এতে জ্বালানি, সার এবং ওষুধের কাঁচামাল আমদানির চাপ অনেকটাই সহজ হয়।',
    timeLabel: '5:05 AM BST',
    readMinutes: 4,
    sources: [
      { name: 'The Business Standard', url: 'https://www.tbsnews.net' },
      { name: 'bdnews24', url: 'https://bdnews24.com' },
    ],
    tags: ['Economy', 'Remittance', 'Bangladesh'],
    deep: {
      numbersBehindIt: [
        { label: 'Core FX pillars', value: 'Exports & Remittances', numeric: 85, certainty: 'fact' },
        { label: 'Key policy lever', value: 'Market-aligned exchange rate', numeric: 62, certainty: 'analysis' },
      ],
      bangladeshImpact: {
        text: 'Strong formal inflows ease import cover for fuel, fertilizer, and essential pharmaceutical raw materials (APIs).',
        certainty: 'fact',
      },
    },
  },

  // TECHNOLOGY & AI
  {
    id: 'story-tech-offline',
    section: 'technology-ai',
    edition: 'morning',
    headline: 'Small efficient models push practical AI tools closer to offline mobile devices',
    summary:
      'Rather than routing every query to distant data centres, engineers increasingly distil focused models that translate, transcribe, and summarise directly on modest Android hardware.',
    timeLabel: '4:55 AM BST',
    readMinutes: 3,
    sources: [
      { name: 'MIT Technology Review', url: 'https://www.technologyreview.com' },
    ],
    tags: ['Technology', 'Mobile', 'AI'],
    deep: {
      bangladeshImpact: {
        text: 'Lower bandwidth requirements make speech transcription and Bangla translation far more usable during unstable mobile connectivity.',
        certainty: 'analysis',
      },
    },
  },

  // ARTS & CULTURE
  {
    id: 'story-arts-zainul',
    section: 'arts-culture',
    edition: 'morning',
    preferBangla: true,
    headline: 'Remembering the ink line: why Zainul Abedin’s famine sketches still teach restraint',
    headlineBn: 'রেখার সংযম: জয়নুল আবেদিনের দুর্ভিক্ষের ছবি আজও কেন শিল্পের গভীরতম পাঠ',
    summary:
      'Marking the artist’s birth anniversary in Dhaka, curators revisit how economy of brushwork turned rough wrapping paper into enduring moral journalism.',
    summaryBn:
      'শিল্পাচার্যের জন্মদিনে ঢাকায় কিউরেটররা স্মরণ করছেন, কীভাবে সাধারণ কাগজে মাত্র কয়েকটি তুলির টানে তিনি ১৯৪৩-এর দুর্ভিক্ষকে চিরন্তন মানবিক দলিলে পরিণত করেছিলেন।',
    timeLabel: '4:50 AM BST',
    readMinutes: 4,
    sources: [
      { name: 'The Daily Star Arts', url: 'https://www.thedailystar.net' },
    ],
    tags: ['Art', 'Bangladesh', 'History'],
    deep: {
      background: [
        { year: '1943', event: 'Drawn during the devastating Bengal famine using cheap brush and black ink.', certainty: 'fact' },
        { year: '1948', event: 'Co-founds the Government Institute of Arts and Crafts in Dhaka.', certainty: 'fact' },
      ],
    },
  },

  // FASHION & DESIGN
  {
    id: 'story-fashion-muslin',
    section: 'fashion-design',
    edition: 'morning',
    preferBangla: true,
    headline: 'Slow craft revival: how Jamdani weavers navigate contemporary garment design',
    headlineBn: 'জামদানি ও আধুনিক নকশা: শীতলক্ষ্যা পাড়ের তাঁতশিল্প কীভাবে নতুন প্রজন্মে টিকে থাকছে',
    summary:
      'Designers pairing archival geometric motifs with breathable natural cotton are positioning handloom craftsmanship as heritage clothing rather than disposable novelty.',
    summaryBn:
      'প্রাকৃতিক সুতি ও পুরোনো জ্যামিতিক নকশার মেলবন্ধনে নকশাকারেরা জামদানিকে ক্ষণস্থায়ী ফ্যাশনের বদলে দীর্ঘস্থায়ী ঐতিহ্যের পোশাক হিসেবে তুলে ধরছেন।',
    timeLabel: '4:45 AM BST',
    readMinutes: 3,
    sources: [
      { name: 'The Daily Star Lifestyle', url: 'https://www.thedailystar.net' },
    ],
    tags: ['Design', 'Textiles', 'Jamdani'],
    deep: {
      termsExplained: [
        {
          term: 'Jamdani',
          origin: 'Persian: jam (flower) + dani (vase)',
          definition: 'A discontinuous supplementary weft weaving technique native to Narayanganj along the Shitalakshya river.',
        },
      ],
    },
  },

  // MOVIES & TV (Spoiler-free toggle!)
  {
    id: 'story-movies-retrospective',
    section: 'movies-tv',
    edition: 'morning',
    headline: 'Quiet realism in South Asian independent cinema finds a wider festival audience',
    summary:
      'Film programmers note a shift away from loud melodrama toward patient, character-driven stories rooted in ordinary cities, memory, and domestic architecture.',
    timeLabel: '4:40 AM BST',
    readMinutes: 4,
    sources: [
      { name: 'Sight and Sound', url: 'https://www.bfi.org.uk/sight-and-sound' },
    ],
    tags: ['Cinema', 'Festivals', 'Culture'],
    deep: {
      media: {
        franchiseBackground: 'Draws lineage from Satyajit Ray’s lyrical restraint and Tareque Masud’s humanist lens in Bengali cinema.',
        sourceMaterial: 'Original screenplays blending oral history with regional location sound.',
        creators: 'Independent directors working with compact sound crews and non-professional supporting casts.',
        culturalContext: 'Explores rapid urban migration, generational memory, and quiet humour.',
        reception: 'Strongly praised by festival critics for naturalistic pacing; niche theatrical footprint remains a hurdle.',
        whyItMatters: 'Demonstrates that regional stories travel internationally when rooted in specific detail.',
        spoilerFreeNote: 'Spoiler-free mode is active: character arcs and final-act turns are kept hidden.',
        spoilerContent: 'In the featured festival essay, the protagonist returns to the family river home only to realise the archived letters were written to her future self — transforming grief into continuity.',
      },
    },
  },

  // ANIME & MANGA
  {
    id: 'story-anime-storytelling',
    section: 'anime-manga',
    edition: 'morning',
    headline: 'How literary pacing reshaped modern prestige anime adaptations',
    summary:
      'Studios investing in long quiet pauses, painterly backgrounds, and restrained orchestral scores are drawing viewers far outside traditional genre audiences.',
    timeLabel: '4:35 AM BST',
    readMinutes: 3,
    sources: [
      { name: 'Anime News Network', url: 'https://www.animenewsnetwork.com' },
    ],
    tags: ['Anime', 'Manga', 'Animation'],
    deep: {
      media: {
        franchiseBackground: 'Builds on decades of handcrafted background art from classic Japanese television and theatrical studios.',
        sourceMaterial: 'Manga series structured like reflective travelogues rather than continuous escalation.',
        creators: 'Key animators paired with sound designers who foreground room tone and weather.',
        culturalContext: 'Echoes mono no aware — a calm awareness of impermanence found in classical Japanese literature.',
        reception: 'Broadly celebrated for emotional clarity and visual craft.',
        whyItMatters: 'Proves animated media can sustain meditative, novelistic themes alongside spectacle.',
        spoilerFreeNote: 'Spoiler-free mode protects late-season plot reveals.',
        spoilerContent: 'The final episode quietly circles back to the opening journey’s smallest memory, reframing the entire season as a reflection on grief rather than a race toward a destination.',
      },
    },
  },

  // GAMING
  {
    id: 'story-gaming-history',
    section: 'gaming',
    edition: 'morning',
    headline: 'Historical strategy games turn ancient maps and trade routes into living classrooms',
    summary:
      'Independent studios consulting archivists and cartographers are designing thoughtful strategy games where geography, logistics, and diplomacy matter more than reflex speed.',
    timeLabel: '4:30 AM BST',
    readMinutes: 3,
    sources: [
      { name: 'Eurogamer', url: 'https://www.eurogamer.net' },
    ],
    tags: ['Gaming', 'History', 'Design'],
    deep: {
      whyNow: {
        text: 'Players increasingly appreciate slower systems that simulate river crossings, grain harvests, and treaty credibility.',
        certainty: 'analysis',
      },
    },
  },

  // READS (Evergreen)
  {
    id: 'story-reads-library',
    section: 'reads',
    edition: 'morning',
    headline: 'How commonplacing turns fleeting reading into lasting personal knowledge',
    summary:
      'Before bookmarks and cloud folders, students kept commonplace books — indexed notebooks of passages, definitions, and reflections revisited across decades.',
    timeLabel: 'Evergreen · Read',
    readMinutes: 5,
    sources: [
      { name: 'Chronicles Library', url: '#' },
    ],
    tags: ['Reading', 'History', 'Study'],
    deep: {
      background: [
        { year: '1685', event: 'John Locke publishes a simple alphabetical indexing method for commonplace notebooks.', certainty: 'fact' },
      ],
      whatToWatch: [
        { text: 'Use Chronicles’s Save button and upcoming Knowledge Notebook (Stage 8) to build your own modern commonplace book.', certainty: 'analysis' },
      ],
    },
  },

  // ADDITIONAL MORNING EDITION CARDS FOR FULL NEWSPAPER COVERAGE
  {
    id: 'story-bd-medical-curriculum',
    section: 'bangladesh',
    featuredInTop: true,
    edition: 'morning',
    preferBangla: true,
    headline: 'Medical colleges review clinical bedside hours for final-year students in Bangladesh',
    headlineBn: 'চূড়ান্ত বর্ষের মেডিকেল শিক্ষার্থীদের ওয়ার্ডে হাতে-কলমে প্রশিক্ষণ বাড়ানো নিয়ে পর্যালোচনা',
    summary:
      'Faculty committees across public and private medical colleges are examining how to protect structured bedside history-taking and emergency triage practice amid crowded wards. For final-year students preparing for internships, the balance between textbook recall and real patient communication remains a central concern. Sample edition brief showing education and health reporting.',
    summaryBn:
      'সরকারি ও বেসরকারি মেডিকেল কলেজগুলোতে অতিরিক্ত রোগীর চাপের মধ্যেও চূড়ান্ত বর্ষের শিক্ষার্থীদের বেডসাইড হিস্ট্রি-টেকিং এবং জরুরি ট্রায়াজ প্রশিক্ষণ কীভাবে আরও কার্যকর করা যায়, তা নিয়ে শিক্ষক কমিটিগুলো আলোচনা করছে। ইন্টার্নশিপে যাওয়ার আগে শুধু মুখস্থ বিদ্যার বদলে বাস্তব রোগীর সঙ্গে যোগাযোগ ও ক্লিনিক্যাল সিদ্ধান্ত নেওয়ার দক্ষতাই এখন সবচেয়ে বড় আলোচ্য বিষয়।',
    timeLabel: '6:22 AM BST',
    readMinutes: 4,
    sources: [
      { name: 'The Daily Star', url: 'https://www.thedailystar.net' },
      { name: 'Prothom Alo', url: 'https://en.prothomalo.com' },
    ],
    tags: ['Bangladesh', 'Medical Education', 'Health'],
    deep: {
      startFromZero: {
        text: 'In Bangladesh, medical training has two main halves: classroom theory (anatomy, pathology, pharmacology) and real hospital ward rounds ("bedside teaching"). When wards hold far more patients than beds, young doctors have less quiet time to learn how to listen, examine, and decide calmly. Updating curriculum checklists aims to protect those practical moments.',
        certainty: 'fact',
      },
      startFromZeroBn:
        'বাংলাদেশে মেডিকেল পড়াশোনার দুটি মূল দিক আছে—শ্রেণিকক্ষের তত্ত্বীয় জ্ঞান আর হাসপাতালের ওয়ার্ডে রোগীর পাশে দাঁড়িয়ে শেখা। কিন্তু ওয়ার্ডে শয্যার চেয়ে রোগী বেশি হলে শিক্ষক ও শিক্ষার্থীদের ধীরস্থিরভাবে কথা বলার সময় কমে যায়। তাই পাঠ্যক্রম পর্যালোচনার মূল লক্ষ্য হলো ইন্টার্নশিপের আগেই প্রতিটি শিক্ষার্থীর জন্য ন্যূনতম ব্যবহারিক প্রশিক্ষণ নিশ্চিত করা।',
      bangladeshImpact: {
        text: 'Stronger internship readiness directly benefits upazila health complexes where newly graduated doctors are often the first clinician a family sees.',
        certainty: 'analysis',
      },
      bangladeshImpactBn:
        'ইন্টার্নশিপের প্রস্তুতি ভালো হলে উপজেলা স্বাস্থ্য কমপ্লেক্সগুলোতে সরাসরি উপকার মেলে—কারণ গ্রামের অধিকাংশ পরিবার প্রথমেই একজন নবীন চিকিৎসকের শরণাপন্ন হয়।',
    },
  },
  {
    id: 'story-geo-sundarbans',
    section: 'geography-environment',
    edition: 'morning',
    preferBangla: true,
    headline: 'How rising winter salinity slowly reshapes the Sundarbans mangrove canopy',
    headlineBn: 'শীতকালীন লবণাক্ততা বৃদ্ধি কীভাবে সুন্দরবনের গাছপালা ও জীববৈচিত্র্যে ধীরে ধীরে পরিবর্তন আনছে',
    summary:
      'Forest ecologists tracking river-water salinity across western Khulna and Satkhira observe freshwater-loving Sundari trees gradually retreating where dry-season river inflows shrink. Because the mangrove forest acts as a living wall slowing cyclones before they strike coastal towns, ecological health carries direct economic and human stakes for southern Bangladesh.',
    summaryBn:
      'খুলনা ও সাতক্ষীরার নদীগুলোর পানি পরীক্ষা করে বন গবেষকেরা দেখছেন, শুষ্ক মৌসুমে মিঠাপানির প্রবাহ কমে যাওয়ায় লবণাক্ততা বাড়ছে—যার ফলে মিঠাপানিপ্রিয় সুন্দরী গাছ ধীরে ধীরে সংকুচিত হচ্ছে। সুন্দরবন শুধু বন্যপ্রাণীর আবাস নয়, এটি ঘূর্ণিঝড়ের গতি কমিয়ে উপকূলীয় লাখো মানুষকে রক্ষা করা এক জীবন্ত ঢাল।',
    timeLabel: '5:15 AM BST',
    readMinutes: 5,
    sources: [
      { name: 'Dhaka Tribune', url: 'https://www.dhakatribune.com' },
      { name: 'Mongabay', url: 'https://news.mongabay.com' },
    ],
    tags: ['Sundarbans', 'Climate', 'Bangladesh'],
    deep: {
      startFromZero: {
        text: 'Mangroves thrive where salty seawater mixes gently with fresh river water coming down from the Himalayas. Think of it like a balanced recipe: if freshwater drops in winter while sea levels inch higher, the water becomes too salty even for trees built to tolerate salt, like Sundari.',
        certainty: 'fact',
      },
      startFromZeroBn:
        'সুন্দরবনের মতো ম্যানগ্রোভ বন টিকে থাকে সমুদ্রের লবণাক্ত পানি আর হিমালয় থেকে নেমে আসা মিঠাপানির সঠিক ভারসাম্যের ওপর। একে একটি রান্নার অনুপাতের মতো ভাবুন: শীতকালে নদীর মিঠাপানি কমে গেলে এবং সমুদ্রের পানি কিছুটা ওপরে উঠলে লবণাক্ততা বেড়ে যায়—তখন লবণসহিষ্ণু গাছেরাও চাপে পড়ে।',
    },
  },
  {
    id: 'story-world-diplomacy',
    section: 'world',
    featuredInTop: true,
    edition: 'morning',
    headline: 'Humanitarian diplomacy tests fragile corridor frameworks across conflict zones',
    headlineBn: 'সংঘাতপূর্ণ অঞ্চলে নিরাপদ ত্রাণ করিডর সচল রাখতে আন্তর্জাতিক কূটনীতির নতুন পরীক্ষা',
    summary:
      'United Nations relief coordinators and regional mediators are working through quiet back-channel talks to keep medical supply convoys moving reliably across active borders. History shows that temporary pauses often succeed only when neutral monitoring teams verify deliveries for every side. This sample card illustrates balanced, non-sensational world coverage.',
    summaryBn:
      'জাতিসংঘ ও আঞ্চলিক মধ্যস্থতাকারীরা ওষুধ ও জরুরি ত্রাণবাহী গাড়ি নিরাপদে পৌঁছে দেওয়ার জন্য নীরব কূটনৈতিক আলোচনা চালিয়ে যাচ্ছেন। ইতিহাস বলে, উভয় পক্ষই নিরপেক্ষ তদারকি মেনে নিলে তবেই সাময়িক বিরতি ও ত্রাণ পথ টিকে থাকে।',
    timeLabel: '5:40 AM BST',
    readMinutes: 5,
    sources: [
      { name: 'Reuters', url: 'https://www.reuters.com' },
      { name: 'Al Jazeera', url: 'https://www.aljazeera.com' },
      { name: 'BBC', url: 'https://www.bbc.com/news' },
    ],
    tags: ['Diplomacy', 'World', 'Humanitarian Law'],
    deep: {
      startFromZero: {
        text: 'A "humanitarian corridor" is a temporary agreed lane — on a road, border crossing, or sea route — where armies pause fighting so food, doctors, and ambulances can pass safely. Agreeing on paper is the easy part; the hard part is building enough trust that neither side worries the lane will be misused.',
        certainty: 'fact',
      },
      startFromZeroBn:
        '"মানবিক করিডর" হলো যুদ্ধবিরতির মতো একটি সাময়িক নিরাপদ পথ, যেখান দিয়ে খাদ্য, অ্যাম্বুলেন্স ও ওষুধ নিরাপদে পৌঁছাতে পারে। কাগজে সই করা সহজ; কিন্তু কঠিন হলো উভয় পক্ষের মধ্যে এমন বিশ্বাস তৈরি করা যেন কেউ আশঙ্কা না করে যে এই পথ সামরিক কাজে ব্যবহার হবে।',
      competingNarratives: [
        {
          perspective: 'Relief agencies',
          summary: 'Stress that uninterrupted access to clean water, insulin, and trauma kits is a legal baseline under Geneva Conventions.',
          certainty: 'fact',
        },
        {
          perspective: 'Security planners',
          summary: 'Argue strict inspection checkpoints remain necessary to prevent non-humanitarian cargo entering.',
          certainty: 'reporting',
        },
      ],
    },
  },
  {
    id: 'story-economy-energy',
    section: 'economy-business',
    edition: 'morning',
    headline: 'Global LNG price swings shape winter power budgets from Europe to Dhaka',
    headlineBn: 'বিশ্ববাজারে এলএনজির দামের ওঠানামা কীভাবে ইউরোপ থেকে ঢাকায় বিদ্যুৎ খরচে প্রভাব ফেলে',
    summary:
      'Asian spot prices for liquefied natural gas remain closely tied to European winter heating demand and shipping distances through major canals. For import-dependent economies like Bangladesh, even modest price jumps quietly widen subsidy bills and push utilities to balance domestic gas extraction with imported cargoes and solar expansion.',
    summaryBn:
      'ইউরোপের শীতকালীন গ্যাসের চাহিদা ও জাহাজ ভাড়ার সঙ্গে এশিয়ার বাজারে এলএনজির দাম সরাসরি জড়িত। বাংলাদেশের মতো আমদানিনির্ভর দেশের জন্য বিশ্ববাজারে সামান্য দাম বাড়লেও বিদ্যুৎ ও জ্বালানি ভর্তুকির চাপ দ্রুত বেড়ে যায়—তাই দেশীয় গ্যাস অনুসন্ধান ও সৌরবিদ্যুতের গুরুত্ব আবারও সামনে আসছে।',
    timeLabel: '5:00 AM BST',
    readMinutes: 4,
    sources: [
      { name: 'The Business Standard', url: 'https://www.tbsnews.net' },
      { name: 'Reuters', url: 'https://www.reuters.com' },
    ],
    tags: ['Energy', 'Economy', 'Bangladesh'],
    deep: {
      startFromZero: {
        text: 'Natural gas cannot easily cross oceans through pipes, so countries cool it until it shrinks into a liquid called LNG and ship it in giant insulated tankers. Because the same pool of tankers serves both cold European winters and South Asian power plants, higher demand in Berlin or Tokyo raises prices in Dhaka too.',
        certainty: 'fact',
      },
      startFromZeroBn:
        'প্রাকৃতিক গ্যাস সহজে পাইপ দিয়ে সাগর পার করা যায় না। তাই সেটিকে খুব ঠান্ডা করে তরলে (LNG) পরিণত করে বিশেষ জাহাজে পাঠানো হয়। একই জাহাজের বহর যেহেতু ইউরোপ ও দক্ষিণ এশিয়া উভয় অঞ্চলেই সরবরাহ করে, তাই ইউরোপে শীত বেশি পড়লে ঢাকায়ও জ্বালানির দাম বেড়ে যায়।',
      bangladeshImpact: {
        text: 'Stable long-term supply contracts and rooftop solar growth help shield households and garment factories from sudden spot-market spikes.',
        certainty: 'analysis',
      },
      bangladeshImpactBn:
        'দীর্ঘমেয়াদি সরবরাহ চুক্তি ও নবায়নযোগ্য সৌরবিদ্যুৎ বাড়াতে পারলে হঠাৎ আন্তর্জাতিক বাজারদর বাড়লেও সাধারণ মানুষ ও কারখানাগুলো কম ধাক্কা খাবে।',
    },
  },
  {
    id: 'story-sports-football',
    section: 'sports',
    edition: 'morning',
    headline: 'European football’s winter congestion tests squad depth and pressing tactics',
    summary:
      'With clubs juggling domestic leagues, cup ties, and expanded continental schedules inside tight winter weeks, managers are rotating full-backs and midfield pivots earlier than in past seasons. Sports medicine teams track sprint deceleration closely to prevent hamstring strain during heavy fixture runs.',
    timeLabel: '4:48 AM BST',
    readMinutes: 4,
    sources: [
      { name: 'The Guardian Football', url: 'https://www.theguardian.com/football' },
      { name: 'BBC Sport', url: 'https://www.bbc.com/sport' },
    ],
    tags: ['Football', 'Tactics', 'Sports Science'],
    deep: {
      startFromZero: {
        text: 'Modern "high pressing" means teams sprint together to win the ball back right near the opponent’s goal. It looks exciting, but when players play every three days with cold weather and travel fatigue, tired legs make tiny timing mistakes — so smart coaches swap between intense pressing and calmer defending.',
        certainty: 'fact',
      },
      science: {
        principle: 'Eccentric hamstring force peaks during sudden braking and direction changes after high-speed sprints.',
        method: 'GPS workload telemetry combined with isometric recovery checks between matches.',
        strength: 'Replicated',
        limits: 'Match intensity varies strongly by opponent style and game state.',
        clinicalOrPracticalImpact: 'A clear real-world example of managing cumulative micro-trauma before it becomes an acute tear.',
      },
    },
  },
  {
    id: 'story-bangladesh-courts',
    section: 'bangladesh',
    edition: 'morning',
    preferBangla: true,
    headline: 'Digital cause-lists offer small but steady relief for Bangladesh’s court backlog',
    headlineBn: 'ডিজিটাল মামলার তালিকা ও অনলাইন নোটিশ কীভাবে বিচারপ্রার্থীদের সময় ও ভোগান্তি কমাতে পারে',
    summary:
      'Lawyers and legal-aid groups note that publishing daily hearing schedules cleanly online saves out-of-town litigants wasted travel days across district courts. While deeper reforms require more judges and faster mediation, transparent scheduling is widely viewed as a practical first step in everyday civic justice.',
    summaryBn:
      'প্রতিদিনের মামলার শুনানির সময়সূচি অনলাইনে পরিষ্কারভাবে প্রকাশ করলে দূর-দূরান্ত থেকে আসা বিচারপ্রার্থীদের অযথা যাতায়াত ও খরচ অনেকটাই কমে যায়। বড় ধরনের সংস্কারের জন্য আরও বিচারক ও মধ্যস্থতা ব্যবস্থা দরকার হলেও, স্বচ্ছ তথ্যপ্রবাহ সাধারণ মানুষের জন্য বাস্তব স্বস্তি আনতে পারে।',
    timeLabel: '5:35 AM BST',
    readMinutes: 4,
    sources: [
      { name: 'The Daily Star Law', url: 'https://www.thedailystar.net' },
      { name: 'bdnews24', url: 'https://bdnews24.com' },
    ],
    tags: ['Bangladesh', 'Law', 'Governance'],
    deep: {
      startFromZero: {
        text: 'A "cause list" is simply the daily timetable posted by a court showing which cases will be heard that day and in what order. Previously, families often had to travel hours just to find out their hearing was postponed. Putting that timetable clearly online gives ordinary citizens predictability.',
        certainty: 'fact',
      },
      startFromZeroBn:
        '"কজ লিস্ট" মানে খুব সহজ—আদালতের প্রতিদিনের রুটিন, যেখানে কোন মামলা কখন শোনা হবে তা লেখা থাকে। আগে অনেক পরিবারকে শুধু শুনানি পিছিয়েছে কি না তা জানতেই ঘণ্টার পর ঘণ্টা দূর থেকে আসতে হতো। অনলাইনে এই তালিকা সহজলভ্য হলে সাধারণ মানুষ আগেই জেনে নিতে পারেন।',
    },
  },

  // EVENING EDITION SAMPLES
  {
    id: 'story-evening-recap',
    section: 'top-stories',
    isTopHero: true,
    edition: 'evening',
    headline: 'Day in Review: Maritime trade talks, winter triage clinics, and river data',
    summary:
      'A calm one-screen recap of Monday’s developments across Bangladesh and South Asia — highlighting what moved substantively and what remains unresolved.',
    timeLabel: '6:30 PM BST',
    readMinutes: 4,
    sources: [
      { name: 'Chronicles Desk', url: '#' },
      { name: 'Reuters', url: 'https://www.reuters.com' },
    ],
    image: {
      src: GENERATED_ASSETS.mastheadRiver,
      alt: 'Watercolor of wooden boats on a Bengal delta river at dusk',
      credit: 'AI editorial illustration · House watercolour series',
      isAiIllustration: true,
    },
    tags: ['Day in Review', 'Bangladesh', 'World'],
    deep: {
      whyNow: {
        text: 'Evening editions distil the day’s lasting shifts without duplicating breaking noise.',
        certainty: 'fact',
      },
      whatToWatch: [
        { text: 'Follow the Bay of Bengal thread for upcoming January working-group updates.', certainty: 'analysis' },
      ],
    },
  },
  {
    id: 'story-evening-cricket',
    section: 'sports',
    edition: 'evening',
    headline: 'Evening Cricket Note: Workload balance for Bangladesh’s young pacers',
    summary:
      'Sports scientists emphasise gradual red-ball over management during compact winter fixtures to safeguard shoulder and lumbar health across formats.',
    timeLabel: '6:10 PM BST',
    readMinutes: 3,
    sources: [
      { name: 'ESPNcricinfo', url: 'https://www.espncricinfo.com' },
    ],
    threadId: 'bangladesh-test-cycle',
    tags: ['Cricket', 'Bangladesh', 'Sports Science'],
    deep: {
      science: {
        principle: 'High bowling spikes without gradual build-up elevate stress-reaction risk in the lower spine.',
        method: 'Longitudinal workload tracking via acute-to-chronic bowling ratios.',
        strength: 'Replicated',
        limits: 'Surface hardness and match pressure alter individual fatigue.',
        clinicalOrPracticalImpact: 'Clear clinical overlap with orthopaedic load management principles.',
      },
    },
  },

  // EARLIER EDITION SAMPLE
  {
    id: 'story-earlier-archive',
    section: 'history-archaeology',
    isTopHero: true,
    edition: 'earlier',
    headline: 'Archive Pick: Tracing river shifts across eighteenth-century Bengal maps',
    summary:
      'Old survey maps show how dramatically the Brahmaputra and Padma altered course over just two centuries — reshaping towns, ports, and livelihoods.',
    timeLabel: '27 Dec · Archived',
    readMinutes: 5,
    sources: [
      { name: 'British Library Cartography (ref)', url: 'https://www.bl.uk' },
    ],
    image: {
      src: GENERATED_ASSETS.archaeologyRuins,
      alt: 'Watercolor of historic Bengal brickwork',
      credit: 'AI editorial illustration · Heritage series',
      isAiIllustration: true,
      zoomClass: 'scale-[1.35]',
    },
    tags: ['Archive', 'Geography', 'History'],
    deep: {
      termsExplained: [
        {
          term: 'Avulsion',
          origin: 'Latin: avulsio (tearing away)',
          definition: 'The sudden shift of a river channel to a new course across its floodplain, common in deltaic Bengal.',
        },
      ],
    },
  },
];

// Automatically extract Glossary entries from all stories' Terms Explained blocks
export function extractGlossaryEntries() {
  const seen = new Map<
    string,
    { term: string; origin?: string; definition: string; storyId: string; storyHeadline: string; section: StoryItem['section'] }
  >();
  for (const story of SAMPLE_STORIES) {
    for (const item of story.deep.termsExplained ?? []) {
      const key = item.term.toLowerCase();
      if (!seen.has(key)) {
        seen.set(key, {
          ...item,
          storyId: story.id,
          storyHeadline: story.headline,
          section: story.section,
        });
      }
    }
  }
  return Array.from(seen.values()).sort((a, b) => a.term.localeCompare(b.term));
}
