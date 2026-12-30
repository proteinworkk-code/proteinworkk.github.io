/**
 * Country prices (agreed 30 December 2026).
 * India: ₹999 for one session, ₹9,999 a month for 12, ₹17,999 a month for 20 (5 a week), ₹14,999 for dual.
 * Every other country: the India price plus 20%, converted at 30 December 2026 rates and rounded to a tidy local
 * price (INR per unit: USD 93.7, GBP 119.2, AED 25.5, CAD 65, AUD 60.8, SGD 72). These are set prices: they do
 * not move with the exchange rate. Group and nutrition prices are the ones already shown on the homepage, which
 * are already about 15% to 20% above the rupee price; CAD, AUD and SGD follow the same rule.
 * `w` amounts are the prices shown until 30 December 2026.
 */
import { COUNTRIES, type CountrySlug } from './countries';

const A = {
  india: { s1: '999', o12: '9,999', o12w: '14,999', o20: '17,999', du: '14,999', duw: '20,000', gr: '3,999', nu: '2,999' },
  usa: { s1: '13', o12: '129', o12w: '159', o20: '229', du: '189', duw: '215', gr: '49', nu: '36' },
  uk: { s1: '10', o12: '99', o12w: '125', o20: '179', du: '149', duw: '165', gr: '39', nu: '29' },
  uae: { s1: '47', o12: '469', o12w: '589', o20: '849', du: '709', duw: '789', gr: '179', nu: '129' },
  canada: { s1: '18', o12: '185', o12w: '229', o20: '329', du: '279', duw: '309', gr: '70', nu: '55' },
  australia: { s1: '20', o12: '199', o12w: '239', o20: '355', du: '299', duw: '319', gr: '74', nu: '59' },
  singapore: { s1: '17', o12: '169', o12w: '205', o20: '299', du: '249', duw: '274', gr: '62', nu: '49' },
} satisfies Record<CountrySlug, Record<string, string>>;

export type AmountKey = keyof (typeof A)['india'];

/** Rupee amounts for structured data. */
export const INR = { single: 999, month12: 9999, month20: 17999, dual: 14999, group: 3999, nutrition: 2999 } as const;

export const MARKETS = (Object.keys(A) as CountrySlug[]).map((slug) => {
  const c = COUNTRIES.find((x) => x.slug === slug)!;
  const amounts = Object.fromEntries(Object.entries(A[slug]).map(([k, v]) => [k, `${c.prices.sym}${v}`])) as Record<AmountKey, string>;
  return { slug, c, code: c.prices.code, amounts };
});
