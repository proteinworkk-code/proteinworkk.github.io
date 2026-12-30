/**
 * Every price on /pricing/ in each currency. Rupee prices come from programs.ts and local 1:1, dual and
 * nutrition amounts from countries.ts, so this page cannot drift from the country pages.
 * Group prices start from the confirmed $49 / ₹3,999 (GROUP_PRICES). Package amounts are rounded
 * conversions at the rates noted in countries.ts; the was amounts are the prices charged until 30 December 2026.
 */
import { COUNTRIES, type CountrySlug } from './countries';
import { GROUP_PRICES } from './programs';

type PackageSet = { q: string; hy: string; y: string };
const PACKAGES: Record<CountrySlug, PackageSet> = {
  india: { q: '25,200', hy: '50,400', y: '99,000' },
  uk: { q: '207', hy: '413', y: '809' },
  usa: { q: '269', hy: '539', y: '1,065' },
  uae: { q: '995', hy: '1,991', y: '3,911' },
  australia: { q: '403', hy: '806', y: '1,584' },
  canada: { q: '388', hy: '775', y: '1,523' },
  singapore: { q: '345', hy: '690', y: '1,356' },
};
const GROUP: Record<CountrySlug, string> = {
  india: GROUP_PRICES.INR.month,
  uk: GROUP_PRICES.GBP.month,
  usa: GROUP_PRICES.USD.month,
  uae: GROUP_PRICES.AED.month,
  australia: GROUP_PRICES.AUD.month,
  canada: GROUP_PRICES.CAD.month,
  singapore: '62',
};
const ORDER: CountrySlug[] = ['india', 'usa', 'uk', 'uae', 'canada', 'australia', 'singapore'];

export const MARKETS = ORDER.map((slug) => {
  const c = COUNTRIES.find((x) => x.slug === slug)!;
  const p = c.prices;
  const m = (v: string) => `${p.sym}${v}`;
  return {
    slug,
    c,
    code: p.code,
    exact: !!p.exact,
    amounts: {
      o12: m(p.oneToOne12), o12w: m(p.was12), o16: m(p.oneToOne16), o16w: m(p.was16), du: m(p.dual), duw: m(p.wasDual),
      gr: m(GROUP[slug]), nu: m(p.nutrition), q: m(PACKAGES[slug].q), hy: m(PACKAGES[slug].hy), y: m(PACKAGES[slug].y),
    },
  };
});
export type AmountKey = keyof (typeof MARKETS)[number]['amounts'];
