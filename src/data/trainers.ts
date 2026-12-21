/**
 * Verified trainer profiles. Add real people only, with details the owner has confirmed.
 * Put photos in public/images/trainers/ and reference them as "/images/trainers/name.jpg".
 */
export interface Trainer {
  name: string;
  role: string;
  photo?: string;
  photoAlt?: string;
  credentials: string[];
  experience: string;
  /** Short list of coaching specialities */
  specialities: string[];
  approach: string;
  /** Public profile URLs (used for the page links and Person schema sameAs) */
  profiles?: { label: string; href: string }[];
  verified: boolean;
}

export const trainers: Trainer[] = [
  {
    name: 'Shubham Kumar',
    role: 'Head Coach, Proteinworkk',
    credentials: ['K11 certified fitness trainer'],
    experience: '5 years coaching clients',
    specialities: [
      'Weight management',
      'Muscle building',
      'Strength and conditioning',
      'Training around hormonal health: thyroid, PCOS/PCOD and cortisol (stress)',
      'Gut health and lifestyle habits',
    ],
    approach:
      'Shubham coaches clients live on Zoom, combining strength training, practical nutrition and lifestyle habits. He works alongside, never in place of, each client’s doctor.',
    profiles: [{ label: 'Instagram', href: 'https://www.instagram.com/thisisshubhamkr/' }],
    verified: true,
  },
];
