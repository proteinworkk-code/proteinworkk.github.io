/**
 * Free ebooks (lead magnets). To add one: put the PDF in public/downloads/, the page images in
 * public/images/ebooks/<slug>/ and add an entry here. The Resources page, download page, sitemap and
 * llms.txt pick it up. Also add the new page to PAGES in scripts/verify-build.mjs.
 */
export interface Ebook {
  slug: string;
  /** Name on the cover, used in the Google Sheet. */
  title: string;
  /** Search-led page heading: plain part, then the coloured part. */
  h1: [string, string];
  /** Short topic name for menus and breadcrumbs. */
  topic: string;
  subtitle: string;
  pages: number;
  size: string;
  /** Path under /public. Anyone who has this link can open the file. */
  file: string;
  metaTitle: string;
  metaDescription: string;
  cardText: string;
  intro: string;
  points: string[];
  quickAnswer: string;
  inside: { title: string; text: string }[];
  previews: { src: string; alt: string }[];
  published: string;
  faqs: { q: string; a: string }[];
}

const img = '/images/ebooks/strength-training-for-beginners';

export const EBOOKS: Ebook[] = [
  {
    slug: 'strength-training-for-beginners',
    title: 'Strong From Scratch',
    h1: ['Strength training for beginners:', 'free workout plan PDF'],
    topic: 'Strength Training for Beginners',
    subtitle: 'A free ebook with home and gym workout plans',
    pages: 43,
    size: '3.5 MB',
    file: '/downloads/strength-training-for-beginners-proteinworkk.pdf',
    metaTitle: 'Strength Training for Beginners: Free Workout Plan PDF',
    metaDescription:
      'New to strength training? Follow a 3-day gym or 2-day home dumbbell plan, then download the free 43-page PDF ebook with 22 exercises and a protein chart.',
    cardText: '22 exercises, 3 ready-made workout plans, a protein chart for Indian foods and a printable training log.',
    intro: 'Not sure what to do in the gym, or how to start at home? Download a free 43-page ebook with the exercises, workout plans and food basics you need.',
    points: ['3-day gym workout plan', '2-day home dumbbell plan', '22 exercises with form tips', 'Protein chart for Indian foods', 'Printable training log'],
    quickAnswer:
      'Beginners should strength train two or three days a week and work the whole body each time. Pick five to seven exercises, do two or three sets of 6 to 12 repetitions, and stop with one to three good repetitions left. When every set reaches the top of the range, add a little weight.',
    inside: [
      { title: '22 exercises explained', text: 'How to set up, how to move, common mistakes, and easier and harder versions.' },
      { title: '3 ready-made workout plans', text: 'Two days at home, three days in the gym, or four days when you are ready for more.' },
      { title: 'Protein in Indian foods', text: 'A simple chart from paneer and dal to eggs and chicken, plus a sample vegetarian day.' },
      { title: 'When to add weight', text: 'One easy rule that tells you when to go heavier and when to stay where you are.' },
      { title: 'Pain and plateaus', text: 'What is normal, what is not, and what to change when progress stops.' },
      { title: 'A printable training log', text: 'Plus a one-page checklist and a short monthly review.' },
    ],
    previews: [
      { src: `${img}/exercise-guide.webp`, alt: 'Split squat for beginners: start and bottom positions, from the free ebook' },
      { src: `${img}/training-programmes.webp`, alt: 'Beginner workout plan PDF page with a two-day home plan and a three-day gym plan' },
      { src: `${img}/protein-foods.webp`, alt: 'Bar chart of protein in everyday Indian foods, from the free ebook' },
      { src: `${img}/muscle-chart.webp`, alt: 'Chart showing why beginners get stronger before their muscles grow' },
    ],
    published: '2026-12-30',
    faqs: [
      { q: 'How many days a week should a beginner strength train?', a: 'Two or three days a week is enough. The World Health Organization advises adults to work all the major muscle groups on at least two days a week. Leave a day between full-body sessions so you can recover.' },
      { q: 'Can I do strength training at home without a gym?', a: 'Yes. The two-day home plan needs only a pair of adjustable dumbbells and a resistance band. Push-ups, glute bridges and planks use your own body weight.' },
      { q: 'What weight should a beginner start with?', a: 'Choose a weight you can lift for about 8 good repetitions with two more still possible. If your form changes or you cannot finish the set, go lighter. There is no single starting weight that suits everyone.' },
      { q: 'How long does it take to see results from strength training?', a: 'Movements usually feel easier in the first four weeks and weights rise steadily up to week 12. Changes other people can see often take four months or longer. Age, food, sleep and consistency all affect this.' },
      { q: 'Is strength training good for women beginners?', a: 'Yes. Women respond to the same training and gain strength at similar relative rates. Lifting heavier weights will not suddenly make you bulky, because large muscles take years of training and eating.' },
      { q: 'Is the workout plan PDF really free?', a: 'Yes. Fill in the form and the 43-page PDF downloads. There is nothing to pay and no obligation to join a program.' },
      { q: 'What happens to my details?', a: 'We use them to give you this ebook and to follow up about it. We message you on WhatsApp only if you tick that box. You can ask us to delete your details at any time.' },
    ],
  },
];
