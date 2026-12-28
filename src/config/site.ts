/**
 * Central brand facts and environment-driven settings.
 * Wording here follows the "consistent fact set" in the content pack (Part 2) and is reused
 * by pages, JSON-LD and llms.txt so facts never drift.
 */

/** Canonical origin without trailing slash. Set via PUBLIC_SITE_URL (see astro.config.mjs). */
export const SITE_URL: string = String(import.meta.env.SITE).replace(/\/+$/, '');

/** Absolute URL for a site path such as "/contact/". */
export const abs = (path: string): string => `${SITE_URL}${path}`;

export const BRAND = {
  name: 'Proteinworkk',
  tagline: 'Strength within reach.',
  email: 'contact@proteinworkk.com',
  locality: 'Bengaluru',
  region: 'Karnataka',
  country: 'India',
  countryCode: 'IN',
  /** Approved one-sentence description (also used for Organization JSON-LD). */
  description:
    'Proteinworkk is an online fitness coaching and nutrition support brand based in Bengaluru, Karnataka, India.',
  philosophy: 'Our philosophy is to make fitness accessible to everyone.',
  delivery: 'All training is delivered online.',
  lastUpdated: 'November 2026',
  /** ISO date used for sitemap <lastmod>. Change only when page content genuinely changes. */
  lastModified: '2026-11-09',
  logoPath: '/images/logo-h512.png',
  ogImagePath: '/images/og-default.png',
  ogImageAlt: 'Proteinworkk logo with the tagline Strength within reach.',
} as const;

export const MEDICAL_DISCLAIMER =
  'Proteinworkk provides fitness coaching and nutrition education. It does not provide medical advice, diagnosis or treatment. Consult a qualified healthcare professional before starting any exercise or nutrition program.';

export const SHORT_MEDICAL_NOTE =
  'Proteinworkk is a fitness coaching service. We do not diagnose conditions or provide medical treatment. Please speak to your doctor before starting a new program if you have a health concern.';

/**
 * Enquiry form endpoint. Default: the Google Apps Script web app that writes enquiries into the
 * owner's Google Sheet (see scripts/google-sheet-enquiries.gs). Paste its /exec URL below once deployed.
 * PUBLIC_FORM_ENDPOINT, if set, overrides it. Empty string = form not connected yet.
 */
const SHEET_FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbz78pMZiOoRntS9Ydi7JG_PEvbUyow0t_EDkxll75NFKvef5RLcImjsGyFt_nlNujrW/exec';
export const FORM_ENDPOINT: string = String(import.meta.env.PUBLIC_FORM_ENDPOINT || SHEET_FORM_ENDPOINT).trim();

/** GA4 measurement ID for site analytics. */
export const GA4_ID: string = (() => {
  const v = String(import.meta.env.PUBLIC_GA4_ID ?? 'G-PDHH0XQZK2').trim();
  return /^G-[A-Z0-9]{4,}$/.test(v) ? v : 'G-PDHH0XQZK2';
})();

/**
 * WhatsApp business contact details.
 * Click-to-chat destination uses the clean digits with country code (919831153184).
 */
export const WHATSAPP = {
  numberFormatted: '+91 9831153184',
  numberDigits: '919831153184',
  countryCode: '+91',
  defaultMessage:
    'Hi Proteinworkk team! I visited your website and would like to know more about your products. Could you please assist me?',
  /**
   * Builds the official wa.me click-to-chat URL with optional custom text.
   */
  buildUrl(message?: string): string {
    const text = message ?? this.defaultMessage;
    return `https://wa.me/${this.numberDigits}?text=${encodeURIComponent(text)}`;
  },
} as const;

/** Calendly page for 30-minute calls with Shubham: free consultations, and welcome calls after payment. */
export const BOOKING_URL = 'https://calendly.com/proteinworkk/30min';

/**
 * Contact methods the business has CONFIRMED it can support.
 */
export const CONTACT_METHODS: string[] = ['Email', 'WhatsApp'];

/** Opens the Proteinworkk Google Business Profile straight on its Reviews tab. */
export const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/place/Proteinworkk/data=!4m8!3m7!1s0x3bae6d6a7f856559:0xb564bed1c684c7c3!8m2!3d12.8781904!4d77.6594214!9m1!1b1!16s%2Fg%2F11n4xljyv6';

/** Social profile URLs rendered in the footer. Add only real profiles. */
export const SOCIAL_LINKS: { label: string; href: string }[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/proteinworkk/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61585593947566' },
  { label: 'Google reviews', href: 'https://share.google/2q5YkoX6tWqhrtbCp' },
  { label: 'Instagram (Head Coach Shubham Kumar)', href: 'https://www.instagram.com/thisisshubhamkr/' },
];

/**
 * The business's OWN profiles (Proteinworkk Instagram, YouTube, LinkedIn, Google Business Profile).
 * Used as Organization sameAs. A coach's personal profile belongs on the coach, not here.
 */
export const ORG_PROFILES: string[] = [
  'https://www.instagram.com/proteinworkk/',
  'https://www.facebook.com/profile.php?id=61585593947566',
  'https://share.google/2q5YkoX6tWqhrtbCp',
];

/** Countries the business serves online (confirmed December 2026). ISO 3166-1 alpha-2 codes. */
export const AREA_SERVED: { name: string; code: string }[] = [
  { name: 'India', code: 'IN' },
  { name: 'United Kingdom', code: 'GB' },
  { name: 'Australia', code: 'AU' },
  { name: 'Canada', code: 'CA' },
  { name: 'United States', code: 'US' },
  { name: 'United Arab Emirates', code: 'AE' },
  { name: 'Singapore', code: 'SG' },
];

