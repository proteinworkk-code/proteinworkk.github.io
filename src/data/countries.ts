/**
 * Country landing pages ("Global presence").
 *
 * Prices are SET per country and fixed for 2027 (owner, 30 December 2026). They do not follow the exchange rate.
 * India is the base; every other country is India plus 20%, converted once on 30 December 2026 (INR per unit:
 * USD 93.7, GBP 119.2, AED 25.5, CAD 65, AUD 60.8, SGD 72) and rounded to a tidy local price. Group and
 * nutrition overseas are about 15% to 20% above the rupee price. This table is the single source for
 * pricing.ts, the country pages and the blog guides. DUAL_PRICES and GROUP_PRICES in programs.ts must match it.
 *
 * Time-zone rows are plain conversions to India Standard Time (IST, UTC+5:30) for December
 * (standard / summer time as noted). They are not promises of coach availability.
 */

export type CountrySlug = 'uk' | 'australia' | 'canada' | 'usa' | 'uae' | 'singapore' | 'india';

export interface LocalPrices {
  /** Currency label shown in headings, e.g. "GBP" */
  code: string;
  sym: string;
  /** One live 1:1 session */
  single: string;
  oneToOne12: string;
  oneToOne20: string;
  /** Prices charged until 30 December 2026, shown struck through */
  was12: string;
  wasDual: string;
  dual: string;
  group: string;
  nutrition: string;
  /** true for India, the base price */
  exact?: boolean;
}

export interface TzRow {
  place: string;
  zone: string;
  morning: string;
  evening: string;
}

export interface Country {
  slug: CountrySlug;
  /** "the UK", "Australia" (used in sentences) */
  inName: string;
  /** "UK", "Australia" (used in labels) */
  short: string;
  /** "UK-based", "Australian" */
  adj: string;
  code: string;
  /** IANA time zone of the hub city, for live clocks */
  tzId: string;
  /** Hub city's offset from IST in minutes in December (local minus IST) */
  offsetMin: number;
  /** H1 line 2, e.g. "in London & across the UK" */
  h1City: string;
  /** Main city named in the H1 */
  hubCity: string;
  title: string;
  description: string;
  heroSub: string;
  quick: string;
  prices: LocalPrices;
  tzIntro: string;
  tz: TzRow[];
  tzNote: string;
  bestFit: string;
  reasons: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  cities: string[];
  /** Premium neighbourhoods coached online */
  areas: string[];
  /** "Best personal trainer in <city>" section: how to verify a trainer locally, and typical in-person prices (sources: personal-trainer-cost guide) */
  best: { credential: string; price: string };
  cardHook: string;
  timeDiff: string;
}

export const COUNTRIES: Country[] = [
  {
    slug: 'uk',
    inName: 'the UK',
    short: 'UK',
    adj: 'UK',
    code: 'GB',
    tzId: 'Europe/London',
    offsetMin: -330,
    h1City: 'in London & across the UK',
    hubCity: 'London',
    title: 'Best Personal Trainer in London? Train Online',
    description:
      'Certified online personal trainer and nutrition coach for London and the UK, live on Zoom. Private 1:1, dual and group coaching from £99 a month.',
    heroSub:
      'Live 1:1, dual and small-group coaching on Zoom, planned around UK working hours. A certified coach watches every rep, so you get real personal training without the commute or the crowded gym.',
    quick:
      'Yes. Proteinworkk coaches clients in the UK live over Zoom. A K11-certified trainer runs every session in real time, corrects your form and adjusts your plan each week. Virtual 1:1 training costs £99 a month for 12 sessions. UK mornings and lunchtimes fall in the Indian afternoon and evening, so scheduling is straightforward.',
    prices: { code: 'GBP', sym: '£', single: '10', oneToOne12: '99', oneToOne20: '179', dual: '149', was12: '125', wasDual: '165', group: '39', nutrition: '29' },
    tzIntro:
      'Your coach works on India Standard Time, which is 5 hours 30 minutes ahead of the UK in winter (GMT) and 4 hours 30 minutes ahead in summer (BST).',
    tz: [
      { place: 'London, Manchester, Birmingham, Edinburgh, Belfast', zone: 'GMT (UTC+0)', morning: '12:30 pm in India', evening: '12:30 am in India (next day)' },
    ],
    tzNote: 'Times shown for winter (GMT). In summer (BST) the gap shrinks by one hour.',
    bestFit:
      'Early mornings, lunchtimes and early evenings in the UK line up with the Indian afternoon and evening, the easiest slots to book.',
    reasons: [
      { title: 'Beat the dark winter evenings', text: 'When it is dark by 4 pm, getting to a gym is the hardest part. Train at home before work or on your lunch break and keep your routine all winter.' },
      { title: 'Skip the January gym rush', text: 'No queues for equipment, no packed changing rooms. Your session starts on time, in your own space, with a coach focused only on you.' },
      { title: 'Train with family back home', text: 'Our Dual (2:1) sessions work across countries. Train with a parent or sibling in India on the same live call, one coach watching both of you.' },
    ],
    faqs: [
      { q: 'Can I hire an online personal trainer from the UK with Proteinworkk?', a: 'Yes. Proteinworkk coaches UK clients live over Zoom. Every session is run in real time by a K11-certified trainer who corrects your form and adjusts your plan each week.' },
      { q: 'How much does an online personal trainer cost in the UK?', a: 'Proteinworkk Virtual 1:1 training is £99 a month for 12 live sessions, or £179 for 20 sessions (5 a week). A single session is £10. These prices are fixed and include all taxes.' },
      { q: 'What time are sessions for UK clients?', a: 'India is 5 hours 30 minutes ahead of the UK in winter and 4 hours 30 minutes ahead in summer. UK mornings, lunchtimes and early evenings are the easiest slots to schedule. We confirm a fixed weekly time on your first call.' },
      { q: 'Do I need a gym membership?', a: 'No. Your coach builds sessions around the space and equipment you have at home. Many clients start with bodyweight, a mat and a pair of dumbbells.' },
    ],
    cities: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Glasgow', 'Edinburgh', 'Leicester', 'Bristol'],
    areas: ['Mayfair', 'Kensington & Chelsea', 'Hampstead', 'Canary Wharf', 'Richmond', 'Surrey', 'Cheshire', 'Edinburgh New Town'],
    best: {
      credential: 'Look for a Level 3 personal trainer qualification and search the name on CIMSPA’s public credentials site.',
      price: '£25–£100+ a session, about £40 on average',
    },
    cardHook: 'Morning and lunchtime sessions that fit the UK working day.',
    timeDiff: 'India is 5h 30m ahead (winter)',
  },
  {
    slug: 'australia',
    inName: 'Australia',
    short: 'Australia',
    adj: 'Australian',
    code: 'AU',
    tzId: 'Australia/Sydney',
    offsetMin: 330,
    h1City: 'in Sydney & across Australia',
    hubCity: 'Sydney',
    title: 'Best Personal Trainer in Sydney? Train Online',
    description:
      'Certified online personal trainer and nutrition coach for Sydney and Australia, live on Zoom. Private 1:1, dual and group coaching from A$199 a month.',
    heroSub:
      'Live 1:1, dual and small-group coaching on Zoom. Your Australian evening is your coach’s afternoon, so after-work sessions fit naturally, with a certified trainer watching every rep.',
    quick:
      'Yes. Proteinworkk coaches clients in Australia live over Zoom. A K11-certified trainer runs each session in real time, corrects your technique and updates your plan weekly. Virtual 1:1 training costs A$199 a month for 12 sessions. Australian evenings fall in the Indian afternoon, which makes after-work sessions easy to schedule.',
    prices: { code: 'AUD', sym: 'A$', single: '20', oneToOne12: '199', oneToOne20: '355', dual: '299', was12: '239', wasDual: '319', group: '74', nutrition: '59' },
    tzIntro:
      'Australia is ahead of India. In December, Sydney and Melbourne are 5 hours 30 minutes ahead, Brisbane 4 hours 30 minutes and Perth 2 hours 30 minutes.',
    tz: [
      { place: 'Sydney, Melbourne, Canberra, Hobart', zone: 'AEDT (UTC+11)', morning: '1:30 am in India', evening: '1:30 pm in India' },
      { place: 'Brisbane, Gold Coast', zone: 'AEST (UTC+10)', morning: '2:30 am in India', evening: '2:30 pm in India' },
      { place: 'Adelaide', zone: 'ACDT (UTC+10:30)', morning: '2:00 am in India', evening: '2:00 pm in India' },
      { place: 'Perth', zone: 'AWST (UTC+8)', morning: '4:30 am in India', evening: '4:30 pm in India' },
    ],
    tzNote: 'Times shown for December (daylight saving in NSW, Victoria, ACT, Tasmania and South Australia). In winter the gap is one hour smaller in those states.',
    bestFit:
      'After-work evenings in Australia land in the Indian afternoon, the best fit for most Australian clients.',
    reasons: [
      { title: 'After-work sessions that just fit', text: 'A 6 pm or 7 pm session in Sydney is early afternoon for your coach. No early alarms, no late nights, just a consistent evening routine.' },
      { title: 'Train indoors through the summer heat', text: 'On hot, humid days a structured indoor session keeps you consistent when outdoor runs and park workouts feel impossible.' },
      { title: 'Stay connected with family in India', text: 'Dual (2:1) training lets you share live sessions with a parent or sibling in India, one coach guiding you both.' },
    ],
    faqs: [
      { q: 'Can I get an online personal trainer in Australia through Proteinworkk?', a: 'Yes. Proteinworkk coaches Australian clients live over Zoom. A K11-certified trainer runs every session in real time and adjusts your training and nutrition each week.' },
      { q: 'How much does an online personal trainer cost in Australia?', a: 'Virtual 1:1 training is A$199 a month for 12 live sessions, or A$355 for 20 sessions (5 a week). A single session is A$20. These prices are fixed and include all taxes.' },
      { q: 'What time are sessions for Australian clients?', a: 'In December, Sydney and Melbourne are 5 hours 30 minutes ahead of India, Brisbane 4 hours 30 minutes and Perth 2 hours 30 minutes. Australian evenings fall in the Indian afternoon, the easiest time to schedule.' },
      { q: 'Can I train with a partner in another city?', a: 'Yes. With Dual (2:1) training you and a partner join the same live session from different homes, cities or even countries.' },
    ],
    cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Canberra', 'Gold Coast', 'Hobart'],
    areas: ['Eastern Suburbs', 'North Shore', 'Mosman', 'Toorak', 'South Yarra', 'Brighton (VIC)', 'Peppermint Grove', 'Ascot (QLD)'],
    best: {
      credential: 'Certificate IV in Fitness is the recommended minimum. Check the name in AUSactive’s directory of registered professionals.',
      price: 'A$40–A$90 a session, about A$75 on average',
    },
    cardHook: 'Your evening is your coach’s afternoon. After-work sessions fit.',
    timeDiff: 'Sydney is 5h 30m ahead (December)',
  },
  {
    slug: 'canada',
    inName: 'Canada',
    short: 'Canada',
    adj: 'Canadian',
    code: 'CA',
    tzId: 'America/Toronto',
    offsetMin: -630,
    h1City: 'in Toronto & across Canada',
    hubCity: 'Toronto',
    title: 'Best Personal Trainer in Toronto? Train Online',
    description:
      'Certified online personal trainer and nutrition coach for Toronto and Canada, live on Zoom. Private 1:1, dual and group coaching from C$185 a month.',
    heroSub:
      'Live 1:1, dual and small-group coaching on Zoom, from Toronto to Vancouver. Skip the icy commute to the gym and train at home with a certified coach watching every rep.',
    quick:
      'Yes. Proteinworkk coaches clients in Canada live over Zoom. A K11-certified trainer runs each session in real time, corrects your form and updates your plan weekly. Virtual 1:1 training costs C$185 a month for 12 sessions. Early mornings in Canada fall in the Indian evening, so before-work sessions are the easiest to book.',
    prices: { code: 'CAD', sym: 'C$', single: '18', oneToOne12: '185', oneToOne20: '329', dual: '279', was12: '229', wasDual: '309', group: '70', nutrition: '55' },
    tzIntro:
      'India is ahead of Canada. In winter, India is 10 hours 30 minutes ahead of Toronto, 12 hours 30 minutes ahead of Calgary and 13 hours 30 minutes ahead of Vancouver.',
    tz: [
      { place: 'Toronto, Ottawa, Montreal', zone: 'EST (UTC−5)', morning: '5:30 pm in India', evening: '5:30 am in India (next day)' },
      { place: 'Winnipeg', zone: 'CST (UTC−6)', morning: '6:30 pm in India', evening: '6:30 am in India (next day)' },
      { place: 'Calgary, Edmonton', zone: 'MST (UTC−7)', morning: '7:30 pm in India', evening: '7:30 am in India (next day)' },
      { place: 'Vancouver, Victoria', zone: 'PST (UTC−8)', morning: '8:30 pm in India', evening: '8:30 am in India (next day)' },
    ],
    tzNote: 'Times shown for winter (standard time). During daylight saving time the gap is one hour smaller.',
    bestFit:
      'Before-work mornings in Canada land in the Indian evening, and late evenings in Canada land in the Indian early morning. Both can work.',
    reasons: [
      { title: 'No icy commute to the gym', text: 'When the roads are snowed in and it is −15°C outside, your session still happens. Train warm at home with a coach on screen.' },
      { title: 'One coach for every time zone', text: 'From Halifax to Vancouver, we set a fixed weekly slot in your local time and keep it, so training becomes a habit, not a negotiation.' },
      { title: 'Train with family across borders', text: 'Dual (2:1) sessions let you train live with a parent or sibling in India or another province, one coach guiding you both.' },
    ],
    faqs: [
      { q: 'Can I hire an online personal trainer in Canada with Proteinworkk?', a: 'Yes. Proteinworkk coaches Canadian clients live over Zoom. A K11-certified trainer runs every session in real time, corrects your technique and adjusts your plan weekly.' },
      { q: 'How much does an online personal trainer cost in Canada?', a: 'Virtual 1:1 training is C$185 a month for 12 live sessions, or C$329 for 20 sessions (5 a week). A single session is C$18. These prices are fixed and include all taxes.' },
      { q: 'What time are sessions for Canadian clients?', a: 'India is 10 hours 30 minutes ahead of Toronto and 13 hours 30 minutes ahead of Vancouver in winter. Early mornings in Canada fall in the Indian evening, which is usually the easiest time to book.' },
      { q: 'Do I need equipment for winter home workouts?', a: 'Not much. Many clients start with a mat, resistance bands and a pair of dumbbells. Your coach plans around what you already have.' },
    ],
    cities: ['Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Ottawa', 'Edmonton', 'Mississauga', 'Brampton'],
    areas: ['Yorkville', 'Rosedale', 'Forest Hill', 'Oakville', 'West Vancouver', 'Shaughnessy', 'Westmount', 'Mount Royal (Calgary)'],
    best: {
      credential: 'Ask which body certified them, such as canfitpro or CSEP, and confirm the certificate is current with that body.',
      price: 'C$50–C$120 a session',
    },
    cardHook: 'Before-work mornings that fall in your coach’s evening.',
    timeDiff: 'India is 10h 30m ahead of Toronto',
  },
  {
    slug: 'usa',
    inName: 'the USA',
    short: 'USA',
    adj: 'US',
    code: 'US',
    tzId: 'America/New_York',
    offsetMin: -630,
    h1City: 'in New York & across the USA',
    hubCity: 'New York',
    title: 'Best Personal Trainer in New York? Train Online',
    description:
      'Certified online personal trainer and nutrition coach for New York and the USA, live on Zoom. Private 1:1, dual and group coaching from $129 a month.',
    heroSub:
      'Live 1:1, dual and small-group coaching on Zoom, coast to coast. A real certified coach on every session, watching your form in real time, not an app sending you workouts.',
    quick:
      'Yes. Proteinworkk coaches clients in the USA live over Zoom. A K11-certified trainer runs each session in real time, corrects your form and updates your plan weekly, unlike apps that only send workouts. Virtual 1:1 training costs $129 a month for 12 sessions. Early mornings in the US fall in the Indian evening.',
    prices: { code: 'USD', sym: '$', single: '13', oneToOne12: '129', oneToOne20: '229', dual: '189', was12: '159', wasDual: '215', group: '49', nutrition: '36' },
    tzIntro:
      'India is ahead of the USA. In winter, India is 10 hours 30 minutes ahead of New York, 11 hours 30 minutes ahead of Chicago and 13 hours 30 minutes ahead of Los Angeles.',
    tz: [
      { place: 'New York, Boston, Atlanta, Miami', zone: 'EST (UTC−5)', morning: '5:30 pm in India', evening: '5:30 am in India (next day)' },
      { place: 'Chicago, Dallas, Houston', zone: 'CST (UTC−6)', morning: '6:30 pm in India', evening: '6:30 am in India (next day)' },
      { place: 'Denver, Phoenix', zone: 'MST (UTC−7)', morning: '7:30 pm in India', evening: '7:30 am in India (next day)' },
      { place: 'Los Angeles, San Francisco, Seattle', zone: 'PST (UTC−8)', morning: '8:30 pm in India', evening: '8:30 am in India (next day)' },
    ],
    tzNote: 'Times shown for winter (standard time). During daylight saving time the gap is one hour smaller, except in most of Arizona.',
    bestFit:
      'Before-work mornings in the US land in the Indian evening, and late evenings in the US land in the Indian early morning.',
    reasons: [
      { title: 'A real coach, live, every session', text: 'Many online training options are apps that send workouts. Here a certified trainer is on the call with you, watching every rep and correcting form in real time.' },
      { title: 'Built for long workdays', text: 'Sessions run 45 to 60 minutes from home, before work or after the kids are asleep. No commute, no waiting for equipment.' },
      { title: 'Coaching across every time zone', text: 'East Coast, Central, Mountain or Pacific, we set a fixed weekly slot in your local time and keep it.' },
    ],
    faqs: [
      { q: 'Can I hire an online personal trainer in the USA with Proteinworkk?', a: 'Yes. Proteinworkk coaches US clients live over Zoom. A K11-certified trainer runs every session in real time and adjusts your training and nutrition every week.' },
      { q: 'How much does an online personal trainer cost in the USA?', a: 'Virtual 1:1 training is $129 a month for 12 live sessions, or $229 for 20 sessions (5 a week). A single session is $13. Small-group training is $49 a month. These prices are fixed and include all taxes.' },
      { q: 'Is this a live trainer or an app?', a: 'A live trainer. Every session is a real-time Zoom call with your coach, who watches your form, corrects it on the spot and adjusts the plan as you progress.' },
      { q: 'What time are sessions for US clients?', a: 'India is 10 hours 30 minutes ahead of New York and 13 hours 30 minutes ahead of Los Angeles in winter. US early mornings fall in the Indian evening and are usually the easiest to book.' },
    ],
    cities: ['New York', 'San Francisco', 'Los Angeles', 'Chicago', 'Dallas', 'Houston', 'Seattle', 'New Jersey'],
    areas: ['Manhattan', 'Brooklyn Heights', 'Greenwich (CT)', 'The Hamptons', 'Silicon Valley', 'Beverly Hills', 'Bellevue (WA)', 'Edison & Princeton (NJ)'],
    best: {
      credential: 'Look for an NCCA-accredited certificate, such as ACE, NASM, ACSM or NSCA, and search the name on the USREPS registry.',
      price: '$40–$120 a session',
    },
    cardHook: 'A real coach live on Zoom, not an app sending workouts.',
    timeDiff: 'India is 10h 30m ahead of New York',
  },
  {
    slug: 'uae',
    inName: 'the UAE',
    short: 'UAE',
    adj: 'UAE',
    code: 'AE',
    tzId: 'Asia/Dubai',
    offsetMin: -90,
    h1City: 'in Dubai & across the UAE',
    hubCity: 'Dubai',
    title: 'Best Personal Trainer in Dubai? Train Online',
    description:
      'Certified online personal trainer and nutrition coach for Dubai and the UAE, live on Zoom. Private 1:1, dual and group coaching from AED 469 a month.',
    heroSub:
      'Live 1:1, dual and small-group coaching on Zoom for Dubai, Abu Dhabi and Sharjah. Just 1 hour 30 minutes from your coach, so almost any time of day works.',
    quick:
      'Yes. Proteinworkk coaches clients in Dubai, Abu Dhabi and across the UAE live over Zoom. A K11-certified trainer runs every session in real time, corrects your form and updates your plan weekly. Virtual 1:1 training costs AED 469 a month for 12 sessions. India is only 1 hour 30 minutes ahead, so morning and evening slots both fit.',
    prices: { code: 'AED', sym: 'AED ', single: '47', oneToOne12: '469', oneToOne20: '849', dual: '709', was12: '589', wasDual: '789', group: '179', nutrition: '129' },
    tzIntro:
      'India is just 1 hour 30 minutes ahead of the UAE all year round. Neither country changes its clocks, so your slot never shifts.',
    tz: [
      { place: 'Dubai, Abu Dhabi, Sharjah, Ajman, Al Ain', zone: 'GST (UTC+4)', morning: '8:30 am in India', evening: '8:30 pm in India' },
    ],
    tzNote: 'No daylight saving in either country, so these times hold all year.',
    bestFit:
      'With only a 1 hour 30 minute gap, early mornings, lunch breaks and evenings in the UAE all fall in normal hours in India.',
    reasons: [
      { title: 'Train indoors through the summer heat', text: 'When it is over 40°C outside, outdoor workouts stop. A structured indoor session at home keeps you consistent all year.' },
      { title: 'Almost the same time zone', text: 'India is just 1 hour 30 minutes ahead with no clock changes, so your weekly slot never moves.' },
      { title: 'Flexible around Ramadan', text: 'Tell your coach your fasting schedule and you can plan lighter sessions and timings around iftar and suhoor together.' },
    ],
    faqs: [
      { q: 'Can I hire an online personal trainer in Dubai with Proteinworkk?', a: 'Yes. Proteinworkk coaches clients in Dubai, Abu Dhabi, Sharjah and across the UAE live over Zoom. A K11-certified trainer runs every session in real time.' },
      { q: 'How much does an online personal trainer cost in the UAE?', a: 'Virtual 1:1 training is AED 469 a month for 12 live sessions, or AED 849 for 20 sessions (5 a week). A single session is AED 47. Dual training for two is AED 709 for both people. These prices are fixed and include all taxes.' },
      { q: 'What time are sessions for UAE clients?', a: 'India is 1 hour 30 minutes ahead of the UAE all year, with no clock changes. A 7 am session in Dubai is 8:30 am in India, and a 7 pm session is 8:30 pm.' },
      { q: 'Can I keep training during Ramadan?', a: 'Yes. Share your fasting schedule with your coach and plan session timing and intensity together, for example lighter sessions after iftar.' },
    ],
    cities: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Al Ain', 'Ras Al Khaimah', 'Fujairah'],
    areas: ['Palm Jumeirah', 'Emirates Hills', 'Downtown Dubai', 'Dubai Marina', 'Jumeirah', 'Arabian Ranches', 'Saadiyat Island', 'Al Reem Island'],
    best: {
      credential: 'Trainers working in the UAE register with REPs UAE, which vets their qualifications. Ask for the registration and check it.',
      price: 'AED 250–AED 450 a session',
    },
    cardHook: 'Just 1h 30m apart, so almost any slot works.',
    timeDiff: 'India is 1h 30m ahead, all year',
  },
  {
    slug: 'singapore',
    inName: 'Singapore',
    short: 'Singapore',
    adj: 'Singapore',
    code: 'SG',
    tzId: 'Asia/Singapore',
    offsetMin: 150,
    h1City: 'in Singapore',
    hubCity: 'Singapore',
    title: 'Best Personal Trainer in Singapore? Train Online',
    description:
      'Certified online personal trainer and nutrition coach in Singapore, live on Zoom. Private 1:1, dual and group coaching from S$169 a month.',
    heroSub:
      'Private 1:1, dual and small-group coaching on Zoom, planned around long Singapore workdays. Your evening is your coach’s afternoon, and a certified trainer watches every rep.',
    quick:
      'Yes. Proteinworkk coaches clients in Singapore live over Zoom. A K11-certified trainer runs each session in real time, corrects your form and adjusts your training and nutrition every week. Virtual 1:1 training costs S$169 a month for 12 sessions. Singapore is 2 hours 30 minutes ahead of India, so evening sessions fall in the Indian afternoon.',
    prices: { code: 'SGD', sym: 'S$', single: '17', oneToOne12: '169', oneToOne20: '299', dual: '249', was12: '205', wasDual: '274', group: '62', nutrition: '49' },
    tzIntro:
      'Singapore is 2 hours 30 minutes ahead of India all year. Neither country changes its clocks, so your weekly slot never shifts.',
    tz: [
      { place: 'Singapore (all areas)', zone: 'SGT (UTC+8)', morning: '4:30 am in India', evening: '4:30 pm in India' },
    ],
    tzNote: 'No daylight saving in either country, so these times hold all year.',
    bestFit:
      'Lunch breaks and after-work evenings in Singapore fall in normal working hours in India, so they are the easiest slots to book.',
    reasons: [
      { title: 'Built for long workdays', text: 'Late meetings and early flights make gym time hard to protect. A fixed 45 to 60 minute session at home, in your condo gym or a hotel room keeps you consistent.' },
      { title: 'Train indoors, whatever the weather', text: 'Heat, humidity and sudden afternoon downpours stop outdoor plans. Your coached session happens anyway, in air-conditioned comfort.' },
      { title: 'Trainer and nutrition coach in one', text: 'Hawker centres, client dinners and travel make eating well tricky. Your coach builds practical nutrition around the way you actually live.' },
    ],
    faqs: [
      { q: 'Can I hire an online personal trainer in Singapore with Proteinworkk?', a: 'Yes. Proteinworkk coaches clients in Singapore live over Zoom. A K11-certified trainer runs every session in real time and adjusts your training and nutrition each week.' },
      { q: 'How much does an online personal trainer cost in Singapore?', a: 'Virtual 1:1 training is S$169 a month for 12 live sessions, or S$299 for 20 sessions (5 a week). A single session is S$17. These prices are fixed and include all taxes.' },
      { q: 'What time are sessions for Singapore clients?', a: 'Singapore is 2 hours 30 minutes ahead of India all year. A 7 pm session in Singapore is 4:30 pm in India, and a 12:30 pm lunch session is 10 am in India.' },
      { q: 'Can I train in my condo gym?', a: 'Yes. Prop your phone or laptop so your coach can see you head to toe, and your trainer will plan sessions around the equipment your condo gym has.' },
    ],
    cities: ['Singapore'],
    areas: ['Orchard', 'Marina Bay', 'Sentosa Cove', 'Holland Village', 'Bukit Timah', 'Tanglin', 'River Valley', 'East Coast'],
    best: {
      credential: 'Ask for a certificate from a recognised body, such as ACE, NASM, ACSM or NCSF, and confirm it with the issuer.',
      price: 'S$100–S$150 a session',
    },
    cardHook: 'Evening sessions that fall in your coach’s afternoon.',
    timeDiff: 'Singapore is 2h 30m ahead, all year',
  },
  {
    slug: 'india',
    inName: 'India',
    short: 'India',
    adj: 'Indian',
    code: 'IN',
    tzId: 'Asia/Kolkata',
    offsetMin: 0,
    h1City: 'in Bangalore & across India',
    hubCity: 'Bangalore',
    title: 'Best Personal Trainer in Bangalore? Train Online',
    description:
      'Certified online personal trainer and nutrition coach in Bangalore and across India, live on Zoom. Private 1:1, dual and group coaching from ₹9,999 a month.',
    heroSub:
      'Live 1:1, dual and small-group coaching on Zoom from our Bangalore (Bengaluru) team. No traffic, no commute, and Indian food-first nutrition, with a certified coach watching every rep.',
    quick:
      'Yes. Proteinworkk is an online personal training service based in Bangalore (Bengaluru) that coaches clients across India live over Zoom. A K11-certified trainer runs each session in real time, corrects your form and adjusts your plan weekly. Virtual 1:1 training costs ₹9,999 a month for 12 sessions or ₹17,999 for 20, with Indian food-first nutrition guidance.',
    prices: { code: 'INR', sym: '₹', single: '999', oneToOne12: '9,999', oneToOne20: '17,999', dual: '14,999', was12: '14,999', wasDual: '20,000', group: '3,999', nutrition: '2,999', exact: true },
    tzIntro: 'Your coach is on India Standard Time too, so early mornings, lunch breaks and evenings are all available to schedule.',
    tz: [
      { place: 'Bengaluru, Mumbai, Delhi NCR, Hyderabad, Chennai, Pune, Kolkata', zone: 'IST (UTC+5:30)', morning: '7:00 am, same time', evening: '7:00 pm, same time' },
    ],
    tzNote: 'Same time zone as your coach, all year.',
    bestFit: 'Pick the slot that suits your day: before work, a lunch break or after the evening commute.',
    reasons: [
      { title: 'No traffic, no commute', text: 'Skip the drive to the gym through city traffic. Your session starts at home, on time, with your coach already on the call.' },
      { title: 'Indian food-first nutrition', text: 'Plans built around dal, roti, rice, paneer, eggs and the food you already eat, vegetarian or not. No imported diet products required.' },
      { title: 'Clear rupee pricing', text: 'Virtual 1:1 from ₹9,999 a month, Dual for two at ₹14,999 for 12 sessions, or a single session for ₹999.' },
    ],
    faqs: [
      { q: 'Who is the best online personal trainer in India for beginners?', a: 'Look for a certified coach who trains you live, not just a workout app. Proteinworkk’s K11-certified trainers coach beginners in real time over Zoom, starting at your level and correcting form on every rep.' },
      { q: 'How much does an online personal trainer cost in India?', a: 'At Proteinworkk, Virtual 1:1 training is ₹9,999 a month for 12 live sessions or ₹17,999 for 20. A single session is ₹999. Dual training for two is ₹14,999 for 12 sessions, and small-group classes are ₹3,999 a month.' },
      { q: 'Do you coach outside Bengaluru?', a: 'Yes. Proteinworkk is based in Bengaluru but coaches clients across India, from Mumbai and Delhi NCR to Hyderabad, Chennai and Pune, live over Zoom.' },
      { q: 'Is the nutrition plan suitable for vegetarians?', a: 'Yes. Plans are food-first and built around Indian meals, including fully vegetarian diets. Your coach adjusts portions and protein sources to your preferences.' },
    ],
    cities: ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad'],
    areas: ['Koramangala', 'Indiranagar', 'Whitefield', 'Sadashivanagar', 'HSR Layout', 'Bandra & Juhu (Mumbai)', 'South Mumbai', 'Golf Course Road (Gurugram)'],
    best: {
      credential: 'Ask for a certificate from a recognised academy or body, such as K11, ACE or ISSA, and confirm it with the issuer.',
      price: '₹500–₹1,500 an hour with independent trainers, or ₹15,000–₹25,000 a month at large metro gyms',
    },
    cardHook: 'Our home base. Food-first Indian nutrition, rupee pricing.',
    timeDiff: 'Same time zone as your coach',
  },
];

export const countryBySlug = (slug: string) => COUNTRIES.find((c) => c.slug === slug);
