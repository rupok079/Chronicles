// Accurate Bangladesh revised Bangla Academy calendar helper (effective 1426 BS / 2019)

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

const BN_MONTHS = [
  'বৈশাখ',
  'জ্যৈষ্ঠ',
  'আষাঢ়',
  'শ্রাবণ',
  'ভাদ্র',
  'আশ্বিন',
  'কার্তিক',
  'অগ্রহায়ণ',
  'পৌষ',
  'মাঘ',
  'ফাল্গুন',
  'চৈত্র',
];

const BN_WEEKDAYS: Record<number, string> = {
  0: 'রবিবার',
  1: 'সোমবার',
  2: 'মঙ্গলবার',
  3: 'বুধবার',
  4: 'বৃহস্পতিবার',
  5: 'শুক্রবার',
  6: 'শনিবার',
};

export interface BanglaAlmanacInfo {
  englishDate: string;
  banglaDate: string;
  banglaWeekday: string;
  seasonBn: string;
  seasonEn: string;
  isMonsoon: boolean;
  seasonalNoteBn: string;
  seasonalNoteEn: string;
  monsoonStatus: string;
  daylightNote: string;
}

export function toBanglaDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[parseInt(d, 10)] ?? d);
}

function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getMonthLengths(gregorianYear: number): number[] {
  // First 6 months = 31 days; Kartik–Agrahayan–Poush–Magh = 30; Falgun = 30 in leap year else 29; Chaitra = 30
  // Note: Falgun falls in Feb/Mar of gregorianYear + 1
  return [
    31, 31, 31, 31, 31, 31,
    30, 30, 30, 30,
    isGregorianLeapYear(gregorianYear + 1) ? 30 : 29,
    30,
  ];
}

export function getBanglaAlmanac(date: Date = new Date('2026-12-29T06:30:00+06:00')): BanglaAlmanacInfo {
  // Compute calendar day in Asia/Dhaka
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Dhaka',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
  }).formatToParts(date);

  const y = parseInt(parts.find((p) => p.type === 'year')?.value ?? '2026', 10);
  const m = parseInt(parts.find((p) => p.type === 'month')?.value ?? '12', 10);
  const d = parseInt(parts.find((p) => p.type === 'day')?.value ?? '29', 10);
  const dhakaUTC = Date.UTC(y, m - 1, d);
  const weekdayIdx = new Date(dhakaUTC).getUTCDay();

  // Boishakh 1 starts on April 14
  const boishakhStartThisYear = Date.UTC(y, 3, 14);
  let banglaYear = y - 593;
  let refStart = boishakhStartThisYear;
  let leapBaseYear = y;

  if (dhakaUTC < boishakhStartThisYear) {
    banglaYear = y - 594;
    refStart = Date.UTC(y - 1, 3, 14);
    leapBaseYear = y - 1;
  }

  let daysElapsed = Math.floor((dhakaUTC - refStart) / 86400000);
  const lengths = getMonthLengths(leapBaseYear);
  let monthIdx = 0;

  while (monthIdx < 11 && daysElapsed >= lengths[monthIdx]) {
    daysElapsed -= lengths[monthIdx];
    monthIdx += 1;
  }

  const banglaDay = daysElapsed + 1;
  const banglaMonthName = BN_MONTHS[monthIdx];
  const banglaDate = `${toBanglaDigits(banglaDay)} ${banglaMonthName} ${toBanglaDigits(banglaYear)} বঙ্গাব্দ`;
  const banglaWeekday = BN_WEEKDAYS[weekdayIdx] ?? '';

  const englishDate = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Dhaka',
  }).format(date);

  // Determine the 6 traditional Bengali seasons (ষড়ঋতু)
  const seasonIdx = Math.floor(monthIdx / 2);
  const seasonProfiles = [
    {
      bn: 'গ্রীষ্মকাল',
      en: 'Grishma · Summer',
      monsoon: false,
      noteBn: 'তীব্র রোদ ও কালবৈশাখীর মৌসুম — দুপুরের আগে পর্যাপ্ত পানি পান করুন।',
      noteEn: 'High heat & Nor’wester watch ahead of the monsoon.',
      status: 'Pre-monsoon watch',
      daylight: 'Sunrise ~5:25 AM · Sunset ~6:25 PM BST',
    },
    {
      bn: 'বর্ষাকাল',
      en: 'Barsha · Monsoon',
      monsoon: true,
      noteBn: 'মৌসুমি বায়ু সক্রিয় — নদীর পানির উচ্চতা ও নগরের জলাবদ্ধতার খবরে নজর রাখুন।',
      noteEn: 'Southwest monsoon active — tracking river levels & rainfall across the delta.',
      status: 'Monsoon active',
      daylight: 'Sunrise ~5:15 AM · Sunset ~6:45 PM BST',
    },
    {
      bn: 'শরৎকাল',
      en: 'Sharat · Autumn',
      monsoon: false,
      noteBn: 'নীল আকাশ ও কাশফুলের সময় — বৃষ্টি ধীরে ধীরে কমে আসছে।',
      noteEn: 'Post-monsoon transition with clearing skies and cooler evenings.',
      status: 'Monsoon retreating',
      daylight: 'Sunrise ~5:45 AM · Sunset ~5:55 PM BST',
    },
    {
      bn: 'হেমন্তকাল',
      en: 'Hemanta · Late Autumn',
      monsoon: false,
      noteBn: 'নবান্ন ও ভোরের শিশিরের ঋতু — তাপমাত্রা ক্রমশ সহনীয় হচ্ছে।',
      noteEn: 'Dry harvest weather with mild mornings and calm winds.',
      status: 'Dry season',
      daylight: 'Sunrise ~6:10 AM · Sunset ~5:15 PM BST',
    },
    {
      bn: 'শীতকাল',
      en: 'Shheet · Winter',
      monsoon: false,
      noteBn: 'ঢাকায় ভোরের কুয়াশা ও মৃদু শীতল হাওয়া — শুষ্ক আবহাওয়ায় বায়ুমান ও শ্বাসকষ্টে সতর্ক থাকুন।',
      noteEn: 'Cool, dry winter fog across Dhaka; seasonal dip in Teesta flow & air quality watch.',
      status: 'Dry winter · Low river flow',
      daylight: 'Sunrise ~6:40 AM · Sunset ~5:20 PM BST',
    },
    {
      bn: 'বসন্তকাল',
      en: 'Basanta · Spring',
      monsoon: false,
      noteBn: 'ফাল্গুনের মিষ্টি হাওয়া ও পলাশ-শিমুলের সময় — দিন ধীরে ধীরে উষ্ণ হচ্ছে।',
      noteEn: 'Mild spring breeze shifting gradually toward warm afternoons.',
      status: 'Calm transition',
      daylight: 'Sunrise ~6:10 AM · Sunset ~6:05 PM BST',
    },
  ];

  const profile = seasonProfiles[seasonIdx] ?? seasonProfiles[4];

  return {
    englishDate,
    banglaDate,
    banglaWeekday,
    seasonBn: profile.bn,
    seasonEn: profile.en,
    isMonsoon: profile.monsoon,
    seasonalNoteBn: profile.noteBn,
    seasonalNoteEn: profile.noteEn,
    monsoonStatus: profile.status,
    daylightNote: profile.daylight,
  };
}

export type BengalSeasonKey =
  | 'summer'
  | 'monsoon'
  | 'autumn'
  | 'late-autumn'
  | 'winter'
  | 'spring';

export function getBangladeshSeasonKey(date: Date = new Date()): BengalSeasonKey {
  const info = getBanglaAlmanac(date);
  if (info.seasonBn.startsWith('গ্রীষ্ম')) return 'summer';
  if (info.seasonBn.startsWith('বর্ষা')) return 'monsoon';
  if (info.seasonBn.startsWith('শরৎ')) return 'autumn';
  if (info.seasonBn.startsWith('হেমন্ত')) return 'late-autumn';
  if (info.seasonBn.startsWith('শীত')) return 'winter';
  return 'spring';
}
