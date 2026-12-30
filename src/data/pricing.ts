/** Amounts for the pricing page and the homepage country list. The prices themselves live in countries.ts. */
import { COUNTRIES, type CountrySlug } from './countries';

const ORDER: CountrySlug[] = ['india', 'usa', 'uk', 'uae', 'canada', 'australia', 'singapore'];
/** s1 one session, o12/o20 1:1 a month, du dual, gr group, nu nutrition; w = price until 30 December 2026 */
const FIELDS = { s1: 'single', o12: 'oneToOne12', o12w: 'was12', o20: 'oneToOne20', du: 'dual', duw: 'wasDual', gr: 'group', nu: 'nutrition' } as const;
export type AmountKey = keyof typeof FIELDS;

/** Rupee amounts for structured data. */
export const INR = { single: 999, month12: 9999, month20: 17999, dual: 14999, group: 3999, nutrition: 2999 } as const;

export const MARKETS = ORDER.map((slug) => {
  const c = COUNTRIES.find((x) => x.slug === slug)!;
  const amounts = Object.fromEntries(Object.entries(FIELDS).map(([k, f]) => [k, `${c.prices.sym}${c.prices[f]}`])) as Record<AmountKey, string>;
  return { slug, c, code: c.prices.code, amounts };
});
