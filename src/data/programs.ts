/**
 * Programs, prices and group size: the single source for every page, card, table and JSON-LD offer.
 *
 * PRICE CONFIRMATION
 * - Confirmed (December 2026): Virtual 1:1 ₹19,999 per month for 16 sessions or ₹14,999 per month for 12 sessions;
 *   1:1 packages of 16 sessions a month: ₹41,999 quarterly, ₹83,998 half-yearly, ₹1,64,999 yearly.
 *   Girl Power and Men's groups are capped at 6 (SMALL_GROUP_CAP).
 * - Confirmed (December 2026): Virtual Dual 2:1 is ₹20,000 for two people, 12 live sessions (₹10,000 each).
 *   Foreign-currency figures in DUAL_PRICES are rounded conversions at early-December 2026 rates.
 * - Previously confirmed: online group (₹3,999 / $49 per month), and nutrition support (₹2,999 / $36 per month).
 * - Provisional (NOT shown publicly, NOT in JSON-LD): Girl Power and Men's, ₹3,999 per month.
 *   When the owner confirms a price, set the matching `...Confirmed` constant below to true.
 *   The price then appears on the page, in FAQs, in the meta description and in the Offer
 *   markup automatically.
 */

/** Online Group Training: up to 6 people on one Zoom call (confirmed December 2026). */
export const GROUP_CAP = 6;

/** Online Group Training: 4 live sessions every week (confirmed December 2026). */
export const GROUP_SESSIONS_WEEK = 4;

/**
 * Online Group Training monthly price in each currency. $49 a month is the base price (₹3,999 in India).
 * Others are rounded conversions from $49 at early-December 2026 rates (EUR 0.92, GBP 0.77, AUD 1.52, CAD 1.42, AED 3.67).
 * per = monthly price ÷ 16 sessions (4 a week).
 */
export const GROUP_PRICES = {
  USD: { sym: '$', month: '49', per: '3.06' },
  INR: { sym: '₹', month: '3,999', per: '250' },
  GBP: { sym: '£', month: '38', per: '2.38' },
  EUR: { sym: '€', month: '45', per: '2.81' },
  AUD: { sym: 'A$', month: '74', per: '4.63' },
  CAD: { sym: 'C$', month: '70', per: '4.38' },
  AED: { sym: 'AED ', month: '180', per: '11.25' },
} as const;

/** Girl Power and Men's groups: up to 6 people on the same Zoom call. */
export const SMALL_GROUP_CAP = 6;

/** Every live session (1:1, dual and group) lasts 45 minutes (confirmed by the owner, December 2026). */
export const SESSION_MINUTES = 45;

/**
 * Group class times, confirmed by the owner (December 2026). Times are India Standard Time.
 */
export const SCHEDULE = {
  girlPower: { days: 'Monday, Wednesday and Friday', time: '7:30 PM IST', perWeek: 3 },
  mens: { days: 'Monday to Thursday', time: '8:30 PM IST', perWeek: 4 },
  group: { days: 'Monday to Thursday', time: '7:00 AM IST', perWeek: 4 },
} as const;

/** Booking and policy facts, confirmed by the owner (December 2026). Reused on pages, FAQs and llms.txt. */
export const POLICIES = {
  payment:
    'Pay online. All prices include GST and all other taxes, so the price you see is the price you pay.',
  freeConsultation:
    'Every program starts with a free consultation call on WhatsApp or Zoom. You talk through your goals, schedule and any health considerations, and the coach recommends a plan. There is no obligation to join.',
  reschedule:
    'Missed 1:1 sessions are always rescheduled. Tell your coach when you can’t make a session and you’ll agree a new slot, so you never lose a session you have paid for.',
  refund:
    'Fees are not refundable once your program has started. Sessions you miss are rescheduled instead, so you still get every session you paid for.',
} as const;

export const PRICES = {
  oneToOneMonth: { amount: 19999, label: '₹14,999–₹19,999 per month (12 or 16 sessions)' },
  oneToOne16: { amount: 19999, label: '₹19,999 per month for 16 sessions' },
  oneToOne12: { amount: 14999, label: '₹14,999 per month for 12 sessions' },
  packageQuarterly: { amount: 41999, label: '₹41,999 for 3 months' },
  packageHalfYearly: { amount: 83998, label: '₹83,998 for 6 months' },
  packageYearly: { amount: 164999, label: '₹1,64,999 for 12 months' },
  dualTraining: { amount: 20000, label: '₹20,000 for two people, 12 live sessions' },
  group: { amount: 3999, label: '$49 (₹3,999) per month for 4 live sessions a week' },
  nutrition: { amount: 2999, label: '₹2,999 / $36 per month' },
  nutritionShort: { amount: 2999, label: '₹2,999 a month' },
} as const;

/**
 * Virtual Dual (2:1): one price covers BOTH people for 12 live sessions.
 * Rounded conversions at early-December 2026 rates (USD≈92.9, EUR≈101, GBP≈122, AED≈25.3 per ₹).
 * total = both people, each = per person, sess = per session for the pair, pps = per person per session,
 * solo = 1:1 with 12 sessions for one person, save = what each person saves vs that 1:1 plan.
 */
export const DUAL_PRICES = {
  INR: { sym: '₹', total: '20,000', each: '10,000', sess: '1,667', pps: '833', solo: '14,999', save: '4,999' },
  USD: { sym: '$', total: '215', each: '108', sess: '18', pps: '9', solo: '159', save: '51' },
  EUR: { sym: '€', total: '199', each: '100', sess: '17', pps: '8', solo: '149', save: '49' },
  GBP: { sym: '£', total: '165', each: '83', sess: '14', pps: '7', solo: '125', save: '42' },
  AED: { sym: 'AED ', total: '789', each: '395', sess: '66', pps: '33', solo: '589', save: '194' },
} as const;
export const DUAL_SESSIONS = 12;

/** Girl Power and Men's monthly price, confirmed by the owner in December 2026. */
const PROVISIONAL = { amount: 3999, label: '₹3,999 per month' } as const;

export const PRICE_ON_ENQUIRY = 'Pricing on enquiry';

export type ProgramId = 'one-to-one' | 'group' | 'girl-power' | 'mens';

export interface Program {
  id: ProgramId;
  /** Full name used in headings and schema */
  name: string;
  /** Short name used in navigation and compact lists */
  short: string;
  href: string;
  audience: string;
  format: string;
  summary: string;
  benefits: string[];
  priceConfirmed: boolean;
  /** Text shown wherever a price appears */
  priceLabel: string;
  /** Offers for JSON-LD. Empty while the price is unconfirmed. */
  offers: { name: string; amount: number }[];
  cta: string;
  tone: 'one' | 'group' | 'women' | 'men';
}

const girlPowerConfirmed = true; // owner confirmed ₹3,999/month (December 2026)
const mensConfirmed = true; // owner confirmed ₹3,999/month (December 2026)

export const programs: Record<ProgramId, Program> = {
  'one-to-one': {
    id: 'one-to-one',
    name: 'Virtual 1:1 Personal Training',
    short: 'Virtual 1:1 Personal Training',
    href: '/online-personal-training/',
    audience: 'Individual planning and a trainer’s full attention',
    format: 'Virtual 1:1, delivered online',
    summary:
      'Private online coaching built around your goals, schedule and experience, coached live by a certified trainer.',
    benefits: [
      '12 or 16 live sessions a month',
      'Personalised exercise plan',
      'Weekly progress review',
      'Nutrition guidance',
      'Trainer accountability',
    ],
    priceConfirmed: true,
    priceLabel: `${PRICES.oneToOne16.label} or ${PRICES.oneToOne12.label}`,
    offers: [
      { name: 'Virtual 1:1 Personal Training, 16 sessions a month', amount: PRICES.oneToOne16.amount },
      { name: 'Virtual 1:1 Personal Training, 12 sessions a month', amount: PRICES.oneToOne12.amount },
    ],
    cta: 'Choose Personal Training',
    tone: 'one',
  },
  group: {
    id: 'group',
    name: 'Online Group Training',
    short: 'Group Training',
    href: '/online-group-training/',
    audience: 'Structure and community at a lower monthly cost',
    format: `Group of up to ${GROUP_CAP} people, 4 live Zoom sessions a week`,
    summary: `Live coach-led group workouts on Zoom, 4 sessions a week, in groups of no more than ${GROUP_CAP}, so your coach sees and corrects every rep.`,
    benefits: [
      '4 live coached sessions every week',
      `Groups capped at ${GROUP_CAP} people`,
      '$49 (₹3,999) a month, about $3 a session',
    ],
    priceConfirmed: true,
    priceLabel: PRICES.group.label,
    offers: [{ name: 'Monthly membership', amount: PRICES.group.amount }],
    cta: 'Join Online Group Training',
    tone: 'group',
  },
  'girl-power': {
    id: 'girl-power',
    name: 'Girl Power — Women’s Online Group Training',
    short: 'Girl Power',
    href: '/girl-power-womens-online-fitness/',
    audience: 'A women-only, beginner-friendly space',
    format: `Women-only group of up to ${SMALL_GROUP_CAP}, live on Zoom ${SCHEDULE.girlPower.days} at ${SCHEDULE.girlPower.time}`,
    summary:
      'A women-only online community focused on strength, confidence, conditioning and habits you can maintain. Beginners are welcome and training progresses at a sensible pace.',
    benefits: [
      'Women-only and beginner-friendly',
      'Strength, confidence, conditioning and sustainable habits',
      `Groups capped at ${SMALL_GROUP_CAP} women`,
    ],
    priceConfirmed: girlPowerConfirmed,
    priceLabel: girlPowerConfirmed ? PROVISIONAL.label : PRICE_ON_ENQUIRY,
    offers: girlPowerConfirmed ? [{ name: 'Monthly membership', amount: PROVISIONAL.amount }] : [],
    cta: 'Explore Girl Power',
    tone: 'women',
  },
  mens: {
    id: 'mens',
    name: 'Men’s Online Group Training',
    short: 'Men’s Training',
    href: '/mens-online-fitness-training/',
    audience: 'Strength, muscle and conditioning in a group',
    format: `Men’s group of up to ${SMALL_GROUP_CAP}, live on Zoom ${SCHEDULE.mens.days} at ${SCHEDULE.mens.time}`,
    summary:
      'Structured group workouts centered on strength, muscle development, endurance and conditioning, with a practical approach to weight management. Built on progression, not ego lifting.',
    benefits: [
      'Strength, muscle development, endurance and conditioning',
      'A practical approach to weight management',
      `Groups capped at ${SMALL_GROUP_CAP} men`,
    ],
    priceConfirmed: mensConfirmed,
    priceLabel: mensConfirmed ? PROVISIONAL.label : PRICE_ON_ENQUIRY,
    offers: mensConfirmed ? [{ name: 'Monthly membership', amount: PROVISIONAL.amount }] : [],
    cta: 'Start Men’s Training',
    tone: 'men',
  },
};

export const programList: Program[] = [
  programs['one-to-one'],
  programs.group,
  programs['girl-power'],
  programs.mens,
];

/** Enquiry-form program options (values double as the ?program= query parameter). */
export const FORM_PROGRAMS: { value: string; label: string }[] = [
  { value: 'one-to-one', label: 'Virtual 1:1 Personal Training' },
  { value: 'dual-training', label: 'Virtual Dual Personal Training (2:1)' },
  { value: 'yoga', label: 'Online Yoga & Meditation' },
  { value: 'yoga-combo', label: 'Strength + Yoga Combo (3 + 2 days)' },
  { value: 'group', label: 'Online Group Training' },
  { value: 'girl-power', label: 'Girl Power Women’s Training' },
  { value: 'mens', label: 'Men’s Online Group Training' },
  { value: 'nutrition', label: 'Nutrition Support' },
  { value: 'not-sure', label: 'Not Sure — Help Me Choose' },
];

export const FORM_GOALS: string[] = [
  'Fat loss',
  'Muscle building',
  'Strength and endurance',
  'General fitness',
  'Weight management',
  'Nutrition guidance',
  'Flexibility and mobility',
  'Stress, sleep and relaxation',
  'Other',
];

/** Link to the enquiry form with a program pre-selected. */
export const enquiryHref = (program: string = 'not-sure'): string =>
  `/contact/?program=${encodeURIComponent(program)}#enquiry`;
