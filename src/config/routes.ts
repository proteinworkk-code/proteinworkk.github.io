/**
 * One centralized route table. Paths, titles, descriptions, breadcrumb names, navigation labels
 * and sitemap flags all live here, so links, canonicals, sitemap entries, metadata and
 * structured data stay consistent. Paths match the content pack (Part 9) exactly.
 */
import { BRAND, abs } from './site';
import { programs, PRICES, GROUP_CAP, SMALL_GROUP_CAP, enquiryHref } from '../data/programs';
import { COUNTRIES, type CountrySlug } from '../data/countries';
import { EBOOKS } from '../data/ebooks';

export interface Route {
  path: string;
  /** Breadcrumb / link name */
  name: string;
  /** Short label for the main navigation (omit to keep out of the nav) */
  nav?: string;
  title: string;
  description: string;
  /** false = noindex and excluded from the sitemap */
  indexable: boolean;
  /** ISO date for this page's sitemap <lastmod>; falls back to BRAND.lastModified */
  lastModified?: string;
}

const girl = programs['girl-power'];
const men = programs.mens;

export const ROUTES = {
  home: {
    path: '/',
    name: 'Home',
    nav: 'Home',
    lastModified: '2026-12-30',
    title: 'Online Personal Trainer for Live 1:1 Coaching | Proteinworkk',
    description:
      'Work with a certified online personal trainer, live on Zoom. 1:1, dual or small-group online personal training for weight loss and strength. Free consultation.',
    indexable: true,
  },
  /** Static page in public/start/index.html: keep its title and description in sync. */
  start: {
    path: '/start/',
    name: 'Client Results, Live Sessions & Prices',
    title: 'Online Coaching Results, Live Sessions & Prices | Proteinworkk',
    description:
      'See Proteinworkk client results, watch live Zoom training sessions and compare prices for 1:1, dual and group coaching. Start with a free WhatsApp chat.',
    indexable: true,
    lastModified: '2026-12-30',
  },
  about: {
    path: '/about/',
    lastModified: '2026-12-05',
    name: 'About Proteinworkk',
    nav: 'About',
    title: 'About Proteinworkk | Online Fitness Coaching from Bengaluru',
    description:
      'Proteinworkk is an online fitness coaching and nutrition support brand based in Bengaluru, Karnataka, India. See our programs, prices and how training works.',
    indexable: true,
  },
  oneToOne: {
    path: '/online-personal-training/',
    lastModified: '2026-12-30',
    name: 'Online Personal Training',
    nav: 'One-to-One Training',
    title: 'Live Online Personal Training, Worldwide | Proteinworkk',
    description: `Virtual 1:1 online personal training on Zoom: 12 or 20 live sessions a month, custom plan and accountability from ₹9,999 a month. Dual 2:1 for two.`,
    indexable: true,
  },
  dual: {
    path: '/dual-personal-training/',
    lastModified: '2026-12-30',
    name: 'Dual Personal Training for Two',
    nav: 'Dual Training',
    title: 'Dual Personal Training for Two, Live Online | Proteinworkk',
    description:
      'Couples, friends or family: train together with one certified coach on Zoom. ₹14,999 for two people, 12 live sessions ($189 · £149).',
    indexable: true,
  },
  weightLoss: {
    path: '/online-weight-loss-trainer/',
    name: 'Weight Loss Trainer & Nutrition Guides',
    lastModified: '2027-01-02',
    title: 'Online Weight Loss Trainer & Nutrition Guides | Proteinworkk',
    description:
      'Lose weight with a live online weight loss trainer and nutrition guides built on food you like. 1:1 fat loss coaching on Zoom from ₹9,999 a month.',
    indexable: true,
  },
  yoga: {
    path: '/online-yoga-classes/',
    name: 'Online Yoga & Meditation Classes',
    nav: 'Yoga & Meditation',
    lastModified: '2026-12-17',
    title: 'Online Yoga & Meditation Classes, Live on Zoom | Proteinworkk',
    description:
      'Live online yoga and meditation classes on Zoom, 1:1 or in a small group, plus a strength + yoga combo: 3 training days and 2 yoga days a week. Get your price.',
    indexable: true,
  },
  group: {
    path: '/online-group-training/',
    name: 'Online Group Training',
    nav: 'Group Training',
    lastModified: '2026-12-30',
    title: 'Online Group Fitness Classes on Zoom, $49/Month | Proteinworkk',
    description: `Live online group fitness classes with a certified coach: 4 Zoom sessions a week, max ${GROUP_CAP} people, $49 (₹3,999) a month. Strength, fat loss and fitness from home.`,
    indexable: true,
  },
  girlPower: {
    path: '/girl-power-womens-online-fitness/',
    lastModified: '2026-12-05',
    name: 'Girl Power Women’s Online Group Training',
    nav: 'Girl Power',
    title: 'Women’s Online Fitness Classes | Girl Power | Proteinworkk',
    description: girl.priceConfirmed
      ? `Girl Power is a women-only online group training program with up to ${SMALL_GROUP_CAP} members per group. Build strength and consistency for ${girl.priceLabel.replace('per month', 'a month')}.`
      : `Girl Power is a women-only online group training program with up to ${SMALL_GROUP_CAP} members per group. Build strength, confidence and consistency. Beginners welcome.`,
    indexable: true,
  },
  mens: {
    path: '/mens-online-fitness-training/',
    lastModified: '2026-12-05',
    name: 'Men’s Online Group Training',
    nav: 'Men’s Training',
    title: 'Online Fitness Training for Men | Proteinworkk',
    description: men.priceConfirmed
      ? `Men’s online group training for strength, muscle and conditioning. Structured workouts, groups of up to ${SMALL_GROUP_CAP} and nutrition guidance. ${men.priceLabel}.`
      : `Men’s online group training for strength, muscle and conditioning. Structured workouts, groups of up to ${SMALL_GROUP_CAP} and nutrition guidance.`,
    indexable: true,
  },
  contact: {
    path: '/contact/',
    lastModified: '2026-12-05',
    name: 'Contact',
    nav: 'Contact',
    title: 'Contact Proteinworkk | Online Fitness Consultation',
    description:
      'Ask about online personal training, group workouts, Girl Power or nutrition support. Email contact@proteinworkk.com or send an enquiry form.',
    indexable: true,
  },
  blog: {
    path: '/blog/',
    name: 'Blog',
    nav: 'Blog',
    title: 'Fitness Blog, Training Guides & Nutrition | Proteinworkk',
    description:
      'Evidence-based guides on online personal training, muscle building, fat loss, and sustainable nutrition habits from certified fitness coaches.',
    indexable: true,
    lastModified: '2026-12-30',
  },
  blogBestTrainer: {
    path: '/blog/how-to-choose-best-personal-trainer/',
    name: 'How to Choose the Best Personal Trainer',
    title: 'Best Personal Trainer: How to Choose the Right One for You',
    description:
      'How to choose the best personal trainer: 8 checks, 10 questions to ask, a free scorecard, and how to verify trainers in Dubai, London, New York and more.',
    indexable: true,
    lastModified: '2026-12-30',
  },
  blogGlp1Strength: {
    path: '/blog/strength-training-on-glp-1/',
    name: 'Strength Training on GLP-1',
    title: 'Strength Training on GLP-1: How to Keep Muscle (2027 Guide)',
    description:
      'Losing muscle on a GLP-1? See what the 2026 T-REx trial found, plus a 3-day home workout plan, protein targets and tips for low-energy days.',
    indexable: true,
    lastModified: '2026-12-30',
  },
  blogBiomechanics: {
    path: '/blog/exercise-biomechanics-exercise-selection/',
    name: 'Exercise Biomechanics and Exercise Selection',
    title: 'Exercise Biomechanics: How to Choose the Right Exercises for You',
    description:
      'Learn how muscles, joints and levers shape every lift, and use a simple framework to choose the right exercises for your body, equipment and fitness goals.',
    indexable: true,
    lastModified: '2026-12-19',
  },
  blogExpertCoaching: {
    path: '/blog/online-personal-training-expert-coaching/',
    name: 'Online Personal Training: Expert Coaching From Anywhere',
    title: 'Online Personal Training: Get Expert Fitness Coaching From Anywhere',
    description:
      'Train live with a certified coach from home, office or hotel room. How online personal training works, who it suits, costs, setup and a diet plan that fits.',
    indexable: true,
    lastModified: '2026-12-18',
  },
  blogDietPlan: {
    path: '/blog/online-personal-training-with-diet-plan/',
    name: 'Online Personal Training With Diet Plan',
    title: 'Online Personal Training With Diet Plan: Combine Exercise and Nutrition',
    description:
      'Get online personal training with a diet plan built around your food, schedule and goals. Live coaching plus nutrition for lasting weight loss and strength.',
    indexable: true,
    lastModified: '2026-12-17',
  },
  blogLivePersonalTraining: {
    path: '/blog/live-online-personal-training-classes/',
    name: 'Live Online Personal Training Classes',
    title: 'Live Online Personal Training Classes: Get Real-Time Workout Guidance',
    description:
      'Want live workout guidance from home? Explore online personal training classes with real-time coaching, structured sessions and professional exercise support.',
    indexable: true,
    lastModified: '2026-12-13',
  },
  blogTrainerCost: {
    path: '/blog/personal-trainer-cost/',
    name: 'How Much Does a Personal Trainer Cost?',
    title: 'How Much Does a Personal Trainer Cost? 2026–27 Prices',
    description:
      'Personal trainer cost per session and per month in the US, UK, Canada, Australia, Dubai, Singapore and India, plus a free calculator.',
    indexable: true,
    lastModified: '2026-12-30',
  },
  blogMuscleBuilding: {
    path: '/blog/online-personal-training-for-muscle-building/',
    name: 'Online Personal Training for Muscle Building',
    title: 'Online Personal Training for Muscle Building: Build Strength From Home',
    description:
      'Build muscle and strength from home with personalized online training. Discover expert coaching, effective workouts and nutrition guidance.',
    indexable: true,
    lastModified: '2026-12-23',
  },
  blogTwoBeginners: {
    path: '/blog/virtual-personal-training-for-two-beginners/',
    name: 'Virtual Personal Training for Two Beginners',
    title: 'Virtual Personal Training for Two Beginners: Learn With Expert Guidance',
    description:
      'Train together from home with a certified coach. Live virtual sessions for two beginners, built around busy schedules, weight loss goals and fitness levels.',
    indexable: true,
    lastModified: '2026-12-12',
  },
  blogBusyProfessionals: {
    path: '/blog/online-workout-sessions-for-busy-professionals/',
    name: 'Online Workout Sessions for Busy Professionals',
    title: 'Online Workout Sessions for Busy Professionals: Exercise Together on Your Schedule',
    description:
      'Live online workout sessions for busy professionals. Train together as a pair, on your schedule, with a certified coach. Book a free consultation today.',
    indexable: true,
    lastModified: '2026-12-10',
  },
  blogLiveClasses: {
    path: '/blog/live-online-workout-classes/',
    name: 'Live Online Workout Classes',
    title: 'Live Online Workout Classes: Expert-Led Sessions From Home',
    description:
      'Join live online workout classes led by certified coaches. Strength, HIIT, mobility and full-body sessions from home, with real-time form correction.',
    indexable: true,
    lastModified: '2026-12-09',
  },
  blogBeginnerGuide: {
    path: '/blog/fitness-guide-for-beginners/',
    name: 'Fitness Guide for Beginners',
    title: 'Fitness Guide for Beginners: Workouts, Food & Recovery',
    description:
      'New to fitness? Follow a simple 8-week beginner plan with home workouts, protein targets, sample meals and recovery tips from Proteinworkk coaches.',
    indexable: true,
    lastModified: '2026-12-07',
  },
  blogProteinPerDay: {
    path: '/blog/how-much-protein-per-day/',
    name: 'How Much Protein Do You Need Per Day?',
    title: 'How Much Protein Per Day? Calculator, Chart & Indian Foods (2026)',
    description:
      'How much protein do you need per day? Free protein calculator, chart by weight, protein for weight loss and muscle gain, plus high-protein Indian foods.',
    indexable: true,
    lastModified: '2026-12-03',
  },
  blogCarbsWeightLoss: {
    path: '/blog/are-carbohydrates-bad-for-weight-loss/',
    name: 'Are Carbohydrates Bad for Weight Loss?',
    title: 'Are Carbs Bad for Weight Loss? Good vs Bad Carbs Explained',
    description:
      'Are carbohydrates bad for weight loss? Learn the science of good vs bad carbs, carbs per day, rice vs roti and Indian food carb values.',
    indexable: true,
    lastModified: '2026-12-06',
  },
  blogProteinmaxxing: {
    path: '/blog/proteinmaxxing/',
    name: 'Proteinmaxxing: Is It Worth It?',
    title: 'Proteinmaxxing: Is It Worth It? What the Science Says',
    description:
      'Proteinmaxxing searches are up 1,142%. What the trend gets right, where it goes wrong, and whether protein snacks are worth it, from Proteinworkk coaches.',
    indexable: true,
    lastModified: '2026-12-05',
  },
  blogWorthIt: {
    path: '/blog/is-online-personal-training-worth-it/',
    lastModified: '2026-12-05',
    name: 'Is Online Personal Training Worth It?',
    title: 'Is Online Personal Training Worth It? Cost, Benefits & Results',
    description:
      'Is online personal training worth it? Discover real costs, pros and cons, results for weight loss and muscle building, and how to choose the right coach.',
    indexable: true,
  },
  blogWeightLoss: {
    path: '/blog/best-weight-loss-programs/',
    lastModified: '2026-12-05',
    name: 'Best Weight Loss Programs',
    title: 'Best Weight Loss Programs: Find a Plan That Works | Proteinworkk',
    description:
      'Compare weight loss programs and learn how to choose one that fits your lifestyle, fitness level and goals, with structured workouts and nutrition guidance.',
    indexable: true,
  },
  blogWomensStrength: {
    path: '/blog/womens-strength-training-guide/',
    name: 'Women’s Strength Training Guide',
    title: 'Women’s Strength Training Guide: Myths, Workouts & Nutrition',
    description:
      'Learn how women’s strength training builds muscle, bone health, and lasting confidence. Myths busted, beginner workouts, nutrition tips, and a weekly plan.',
    indexable: true,
  },
  bmiCalculator: {
    path: '/bmi-calculator/',
    name: 'BMI Calculator',
    nav: 'BMI Calculator',
    title: 'BMI Calculator for Adults: Calculate Your BMI | Proteinworkk',
    description:
      'Calculate your BMI using your height and weight. Understand BMI categories, Indian healthy BMI ranges and how BMI relates to fitness and nutrition.',
    indexable: true,
  },
  privacy: {
    path: '/privacy-policy/',
    name: 'Privacy Policy',
    title: 'Privacy Policy | Proteinworkk',
    description:
      'How Proteinworkk uses the details you send us, and how cookies, Google Analytics and the Meta Pixel are used on this website.',
    indexable: true,
    lastModified: '2026-12-30',
  },
  nutrition: {
    path: '/online-nutrition-coaching/',
    name: 'Nutrition Support',
    title: 'Online Nutritionist & Diet Plan, Any Cuisine | Proteinworkk',
    description:
      'Online nutrition coaching with a certified nutritionist: a diet plan for any cuisine, weekly Sunday review and daily WhatsApp support. ₹2,999 ($36) a month.',
    indexable: true,
    lastModified: '2026-12-21',
  },
  coaches: {
    path: '/coaches/',
    name: 'Our Coaches',
    title: 'Meet Your Online Personal Trainer: Shubham Kumar | Proteinworkk',
    description:
      'Meet Proteinworkk head coach Shubham Kumar: K11 certified, 5 years coaching weight management, muscle building, strength and hormonal health, live on Zoom.',
    indexable: true,
    lastModified: '2026-12-21',
  },
  policies: {
    path: '/refund-and-cancellation-policy/',
    name: 'Refund & Rescheduling Policy',
    title: 'Refund, Rescheduling & Free Consultation Policy | Proteinworkk',
    description:
      'How Proteinworkk handles free consultations, missed and rescheduled sessions, and refunds for online personal training and group classes.',
    indexable: true,
    lastModified: '2026-12-21',
  },
  terms: {
    path: '/terms-and-conditions/',
    name: 'Terms and Conditions',
    title: 'Terms and Conditions | Proteinworkk',
    description: 'The terms for using the Proteinworkk website and joining our online training, group classes and nutrition programs.',
    indexable: true,
    lastModified: '2026-12-28',
  },
  shipping: {
    path: '/shipping-and-delivery-policy/',
    name: 'Shipping & Delivery Policy',
    title: 'Shipping & Delivery Policy | Proteinworkk',
    description: 'Proteinworkk programs are delivered online over Zoom and WhatsApp. No physical products are shipped. See how and when your program starts.',
    indexable: true,
    lastModified: '2026-12-28',
  },
  consultation: {
    path: '/free-consultation/',
    name: 'Free Consultation',
    title: 'Book a Free Fitness Consultation Online | Proteinworkk',
    description: 'Pick a time for a free 30-minute video call with head coach Shubham Kumar. Discuss your goals and schedule, and find the right program. No obligation.',
    indexable: true,
    lastModified: '2026-12-30',
  },
  /** Checkout page: kept out of search results. Uses the functions in /functions/api. */
  pay: {
    path: '/pay/',
    name: 'Pay Online',
    title: 'Pay Online for Your Program | Proteinworkk',
    description: 'Pay securely online for your Proteinworkk 1:1, dual, group training or nutrition program.',
    indexable: false,
  },
  pricing: {
    path: '/pricing/',
    name: 'Pricing',
    nav: 'Pricing',
    title: 'Online Personal Training Prices: 1:1, Group & Classes',
    description:
      'Online personal trainer prices by country: ₹9,999 a month in India, $129 in the USA, £99 in the UK. Single sessions, 1:1, couples and group classes.',
    indexable: true,
    lastModified: '2026-12-30',
  },
  results: {
    path: '/client-results/',
    name: 'Client Results',
    nav: 'Results',
    title: 'Client Results & Google Reviews | Proteinworkk',
    description:
      'See before and after photos of Proteinworkk clients and read their Google reviews, shown word for word with a screenshot of each original.',
    indexable: true,
    lastModified: '2026-12-30',
  },
  writeForUs: {
    path: '/write-for-us/',
    name: 'Write for Us',
    title: 'Write for Us: Fitness & Nutrition Guest Posts | Proteinworkk',
    description:
      'Trainers, nutritionists and yoga teachers: pitch a free guest article to the Proteinworkk blog. See the topics we want, our rules and how to send your idea.',
    indexable: true,
    lastModified: '2026-12-30',
  },
  resources: {
    path: '/resources/',
    name: 'Resources',
    nav: 'Resources',
    title: 'Free Fitness Resources: Ebooks, Guides & Tools | Proteinworkk',
    description:
      'Free fitness ebooks, training and nutrition guides, and a BMI calculator from the Proteinworkk coaching team. Download a beginner strength training ebook.',
    indexable: true,
    lastModified: '2026-12-30',
  },
  globalPresence: {
    path: '/online-personal-trainer/',
    name: 'Global Presence',
    title: 'Online Personal Trainer Worldwide | Proteinworkk',
    description:
      'Live online personal training on Zoom for clients in the UK, Australia, Canada, the USA, the UAE, Singapore and India. Local prices and time zones.',
    indexable: true,
    lastModified: '2026-12-30',
  },
} satisfies Record<string, Route>;

/** One route per country page, built from src/data/countries.ts */
export const COUNTRY_ROUTES = Object.fromEntries(
  COUNTRIES.map((c) => [
    c.slug,
    {
      path: `/online-personal-trainer/${c.slug}/`,
      name: `Online Personal Trainer in ${c.inName}`,
      title: `${c.title} | Proteinworkk`,
      description: c.description,
      indexable: true,
      lastModified: '2026-12-30',
    } satisfies Route,
  ]),
) as Record<CountrySlug, Route>;

/** One download page per ebook, built from src/data/ebooks.ts */
export const EBOOK_ROUTES: Record<string, Route> = Object.fromEntries(
  EBOOKS.map((e) => [
    e.slug,
    { path: `/resources/${e.slug}/`, name: e.topic, title: e.metaTitle, description: e.metaDescription, indexable: true, lastModified: e.published },
  ]),
);

export type RouteKey = keyof typeof ROUTES;

export const routeList: Route[] = [...Object.values(ROUTES), ...Object.values(COUNTRY_ROUTES), ...Object.values(EBOOK_ROUTES)];

export interface SubNavItem {
  label: string;
  path: string;
  desc?: string;
}

export interface NavItem {
  label: string;
  path?: string;
  children?: SubNavItem[];
}

export const TRAINING_SERVICES: SubNavItem[] = [
  { label: 'Virtual 1:1 Personal Training', path: ROUTES.oneToOne.path, desc: '12 or 20 live sessions a month, custom plan & 1:1 coaching' },
  { label: 'Weight Loss Trainer & Nutrition', path: ROUTES.weightLoss.path, desc: 'Live fat loss coaching with food guidance' },
  { label: 'Dual Training for Two (2:1)', path: ROUTES.dual.path, desc: '₹14,999 for 2 people · 12 live sessions together' },
  { label: 'Yoga & Meditation (Online)', path: ROUTES.yoga.path, desc: 'Live yoga, breathwork & meditation · 3+2 strength-and-yoga combo' },
  { label: 'Online Group Training', path: ROUTES.group.path, desc: `Small groups capped at ${GROUP_CAP} members` },
  { label: 'Girl Power (Women’s Training)', path: ROUTES.girlPower.path, desc: 'Women-only online group training & strength' },
  { label: 'Men’s Online Training', path: ROUTES.mens.path, desc: 'Hypertrophy, strength & conditioning for men' },
  { label: 'Nutrition Support', path: ROUTES.nutrition.path, desc: 'Certified nutritionist · diet for any cuisine · daily WhatsApp' },
];

/** Company dropdown: about, global presence (country pages), contact. */
export const COMPANY_LINKS: SubNavItem[] = [
  { label: 'About Us', path: ROUTES.about.path, desc: 'Our story and how we work' },
  { label: 'Our Coaches', path: ROUTES.coaches.path, desc: 'Meet head coach Shubham Kumar' },
  { label: 'Global Presence', path: ROUTES.globalPresence.path, desc: 'UK, Australia, Canada, USA, UAE, Singapore and India' },
  { label: 'Contact Us', path: ROUTES.contact.path, desc: 'WhatsApp, email or send an enquiry' },
];

/** Resources dropdown: free ebooks, blog and tools. */
export const RESOURCE_LINKS: SubNavItem[] = [
  { label: 'Free Ebooks', path: ROUTES.resources.path, desc: 'Strength training for beginners: free workout plan PDF' },
  { label: 'Blog', path: ROUTES.blog.path, desc: 'Training, nutrition and fat loss guides' },
  { label: 'BMI Calculator', path: ROUTES.bmiCalculator.path, desc: 'Check your BMI with Indian and WHO ranges' },
  { label: 'Write for Us', path: ROUTES.writeForUs.path, desc: 'Pitch a guest article for our blog' },
];

/** Main navigation, in display order with Training and Company dropdowns. */
export const NAV_ITEMS: NavItem[] = [
  { label: ROUTES.home.nav as string, path: ROUTES.home.path },
  {
    label: 'Training',
    children: TRAINING_SERVICES,
  },
  { label: ROUTES.pricing.nav as string, path: ROUTES.pricing.path },
  { label: ROUTES.results.nav as string, path: ROUTES.results.path },
  {
    label: 'Company',
    children: COMPANY_LINKS,
  },
  {
    label: 'Resources',
    children: RESOURCE_LINKS,
  },
];

export interface Crumb {
  name: string;
  path: string;
}

/** Breadcrumb trail for an inner page: Home > Page. */
export const crumbsFor = (route: Route): Crumb[] => [
  { name: ROUTES.home.name, path: ROUTES.home.path },
  { name: route.name, path: route.path },
];

/** Breadcrumb trail for a blog post: Home > Blog > Post. */
export const blogPostCrumbs = (postRoute: Route): Crumb[] => [
  { name: ROUTES.home.name, path: ROUTES.home.path },
  { name: ROUTES.blog.name, path: ROUTES.blog.path },
  { name: postRoute.name, path: postRoute.path },
];

export const canonicalFor = (route: Route): string => abs(route.path);
export const ORG_NAME = BRAND.name;
