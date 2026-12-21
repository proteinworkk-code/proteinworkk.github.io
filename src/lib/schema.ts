/**
 * JSON-LD builders. Everything here reads from the same config and data as the visible pages,
 * so structured data and visible copy cannot drift apart.
 *
 * Deliberately NOT generated: LocalBusiness, Review, AggregateRating, telephone, street address.
 * Add them only when the facts are real and visible. Organization sameAs (ORG_PROFILES) and areaServed come from site.ts.
 */
import { BRAND, abs, ORG_PROFILES, AREA_SERVED } from '../config/site';
import type { Trainer } from '../data/trainers';

const areaServed = () => AREA_SERVED.map((c) => ({ '@type': 'Country', name: c.name }));
import type { Crumb } from '../config/routes';
import type { Program } from '../data/programs';

export interface FaqItem {
  q: string;
  a: string;
}

export const organization = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: BRAND.name,
  url: abs('/'),
  logo: abs(BRAND.logoPath),
  email: BRAND.email,
  description: BRAND.description,
  address: {
    '@type': 'PostalAddress',
    addressLocality: BRAND.locality,
    addressRegion: BRAND.region,
    addressCountry: BRAND.countryCode,
  },
  slogan: BRAND.tagline,
  areaServed: areaServed(),
  ...(ORG_PROFILES.length ? { sameAs: ORG_PROFILES } : {}),
});

/** Person markup for a verified coach, linked to the Organization. */
export const person = (t: Trainer, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${abs(path)}#${t.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  name: t.name,
  jobTitle: t.role,
  description: t.approach,
  knowsAbout: t.specialities,
  hasCredential: t.credentials.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c })),
  worksFor: { '@type': 'Organization', name: BRAND.name, url: abs('/') },
  url: abs(path),
  ...(t.photo ? { image: abs(t.photo) } : {}),
  ...(t.profiles?.length ? { sameAs: t.profiles.map((p) => p.href) } : {}),
});

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: BRAND.name,
  url: abs('/'),
});

export const breadcrumbs = (items: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: abs(c.path),
  })),
});

export const faqPage = (items: FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const service = (opts: {
  program: Program;
  serviceType: string;
  description: string;
}) => {
  const { program, serviceType, description } = opts;
  const offers = program.offers.map((o) => ({
    '@type': 'Offer',
    name: o.name,
    price: String(o.amount),
    priceCurrency: 'INR',
    url: abs(program.href),
  }));
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: program.name,
    serviceType,
    description,
    provider: { '@type': 'Organization', name: BRAND.name, url: abs('/') },
    areaServed: areaServed(),
    url: abs(program.href),
    // Offer markup only exists once a price is confirmed.
    ...(offers.length === 1 ? { offers: offers[0] } : {}),
    ...(offers.length > 1 ? { offers } : {}),
  };
};

export const contactPage = (path: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: `Contact ${BRAND.name}`,
  url: abs(path),
  description,
  about: { '@type': 'Organization', name: BRAND.name, url: abs('/'), email: BRAND.email },
});

export const aboutPage = (path: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: `About ${BRAND.name}`,
  url: abs(path),
  description,
  about: { '@type': 'Organization', name: BRAND.name, url: abs('/') },
});

export const collectionPage = (path: string, name: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name,
  url: abs(path),
  description,
  about: { '@type': 'Organization', name: BRAND.name, url: abs('/') },
});

export const webPage = (opts: {
  path: string;
  name: string;
  description: string;
  dateModified?: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${abs(opts.path)}#webpage`,
  url: abs(opts.path),
  name: opts.name,
  description: opts.description,
  inLanguage: 'en-IN',
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${abs('/')}#website`,
    name: BRAND.name,
    url: abs('/'),
  },
  ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
});

export const blogPosting = (opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  authorName?: string;
  keywords?: string[];
  inLanguage?: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: opts.headline,
  description: opts.description,
  url: abs(opts.path),
  mainEntityOfPage: { '@type': 'WebPage', '@id': abs(opts.path) },
  image: opts.image ? abs(opts.image) : abs(BRAND.ogImagePath),
  datePublished: opts.datePublished,
  dateModified: opts.dateModified,
  inLanguage: opts.inLanguage ?? 'en-IN',
  ...(opts.keywords && opts.keywords.length ? { keywords: opts.keywords.join(', ') } : {}),
  contentLocation: {
    '@type': 'Place',
    name: `${BRAND.locality}, ${BRAND.region}, ${BRAND.country}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: BRAND.locality,
      addressRegion: BRAND.region,
      addressCountry: BRAND.countryCode,
    },
  },
  author: {
    '@type': 'Organization',
    name: opts.authorName ?? BRAND.name,
    url: abs('/'),
  },
  publisher: {
    '@type': 'Organization',
    name: BRAND.name,
    url: abs('/'),
    logo: {
      '@type': 'ImageObject',
      url: abs(BRAND.logoPath),
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: BRAND.locality,
      addressRegion: BRAND.region,
      addressCountry: BRAND.countryCode,
    },
  },
});

