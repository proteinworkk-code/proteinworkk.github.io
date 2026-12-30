/**
 * Free ebooks (lead magnets). To add one: put the PDF in public/downloads/, the page images in
 * public/images/ebooks/<slug>/ and add an entry here. The Resources page, download page, sitemap and
 * llms.txt pick it up. Also add the new page to PAGES in scripts/verify-build.mjs.
 */
export interface Ebook {
  slug: string;
  title: string;
  subtitle: string;
  pages: number;
  size: string;
  /** Path under /public. Anyone who has this link can open the file. */
  file: string;
  metaTitle: string;
  metaDescription: string;
  cardText: string;
  intro: string;
  inside: { title: string; text: string }[];
  previews: { src: string; alt: string }[];
  published: string;
  faqs: { q: string; a: string }[];
}

const img = '/images/ebooks/strong-from-scratch';

export const EBOOKS: Ebook[] = [
  {
    slug: 'strong-from-scratch',
    title: 'Strong From Scratch',
    subtitle: 'A beginner’s guide to how muscle works, how to train it, and how to keep going',
    pages: 43,
    size: '3.5 MB',
    file: '/downloads/strong-from-scratch-proteinworkk.pdf',
    metaTitle: 'Free Strength Training Ebook for Beginners (PDF) | Proteinworkk',
    metaDescription:
      'Download Strong From Scratch, a free 43-page strength training ebook: 22 exercises, 3 ready-made programmes and a protein chart for Indian foods.',
    cardText: '22 exercises, 3 ready-made programmes, a protein chart for Indian foods and a printable training log.',
    intro:
      'A free 43-page ebook for people who are new to lifting. Learn the basic exercises, pick a programme for home or the gym, and know what to eat and when to add weight.',
    inside: [
      { title: '22 exercises explained', text: 'How to set up, how to move, common mistakes, and easier and harder versions.' },
      { title: '3 ready-made programmes', text: 'Two days at home, three days in the gym, or four days when you are ready for more.' },
      { title: 'Protein in Indian foods', text: 'A simple chart from paneer and dal to eggs and chicken, plus a sample vegetarian day.' },
      { title: 'When to add weight', text: 'One easy rule that tells you when to go heavier and when to stay where you are.' },
      { title: 'Pain and plateaus', text: 'What is normal, what is not, and what to change when progress stops.' },
      { title: 'A printable training log', text: 'Plus a one-page checklist and a short monthly review.' },
    ],
    previews: [
      { src: `${img}/exercise-guide.webp`, alt: 'Ebook page explaining the split squat with start and bottom positions' },
      { src: `${img}/training-programmes.webp`, alt: 'Ebook page with a two-day home programme and a three-day gym programme' },
      { src: `${img}/protein-foods.webp`, alt: 'Ebook page with a bar chart of protein in everyday Indian foods' },
      { src: `${img}/muscle-chart.webp`, alt: 'Ebook page with a chart showing why beginners get stronger before muscles grow' },
    ],
    published: '2026-12-30',
    faqs: [
      { q: 'Is the ebook really free?', a: 'Yes. Fill in the form and the PDF download starts. There is nothing to pay and no obligation to join a program.' },
      { q: 'Do I need a gym to use it?', a: 'No. Programme A needs a pair of adjustable dumbbells and a resistance band. Programmes B and C are for the gym.' },
      { q: 'Is it suitable for complete beginners?', a: 'Yes. It is written for healthy adults who are new to lifting or have trained on and off without a plan. If you have a health condition, a recent injury or are pregnant, speak to your doctor first.' },
      { q: 'What happens to my details?', a: 'We use them to send you this ebook and to follow up about it. We message you on WhatsApp only if you tick that box. You can ask us to delete your details at any time.' },
    ],
  },
];
