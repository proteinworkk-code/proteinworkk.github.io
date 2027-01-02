import type { APIRoute } from 'astro';
import { BRAND, abs } from '../config/site';
import { ROUTES, COUNTRY_ROUTES } from '../config/routes';
import { COUNTRIES } from '../data/countries';
import { programs, PRICES, GROUP_CAP, SMALL_GROUP_CAP, SESSION_MINUTES, SCHEDULE, POLICIES } from '../data/programs';
import { trainers } from '../data/trainers';
import { EBOOKS } from '../data/ebooks';
import { EBOOK_ROUTES } from '../config/routes';

/**
 * Optional llms.txt (a proposed convention; no search engine has confirmed it affects results).
 * Facts come from the same config as the visible pages. Unconfirmed prices are left out.
 */
export const GET: APIRoute = () => {
  const g = programs['girl-power'];
  const m = programs.mens;
  const body = `# ${BRAND.name}

> ${BRAND.description} ${BRAND.delivery} Contact: ${BRAND.email}

## Programs

- [${programs['one-to-one'].name}](${abs(ROUTES.oneToOne.path)}): Private online coaching. ${PRICES.oneToOneMonth.label} (12 or 20 live sessions/month, personalised exercise plan, weekly review, nutrition guidance & trainer accountability).
- [Virtual Dual Personal Training (2:1)](${abs(ROUTES.dual.path)}): One trainer coaching two clients together in live sessions. ${PRICES.dualTraining.label}.
- [Weight Loss Trainer & Nutrition Guides](${abs(ROUTES.weightLoss.path)}): Live online weight loss and fat loss coaching on Zoom with a certified coach, 1:1 (${PRICES.oneToOneMonth.label}) or in a small group, with an optional personal diet plan (Nutrition Support, ${PRICES.nutrition.label}).
- [Online Yoga & Meditation Classes](${abs(ROUTES.yoga.path)}): Live yoga, breathwork (pranayama) and guided meditation on Zoom, 1:1 or in a small group, plus a Strength + Yoga combo with 3 strength-training days and 2 yoga and meditation days a week. Price confirmed on WhatsApp or by enquiry, based on format and schedule.
- [${programs.group.name}](${abs(ROUTES.group.path)}): Trainer-guided online groups, maximum ${GROUP_CAP} members. ${PRICES.group.label}.
- [Nutrition Support](${abs(ROUTES.nutrition.path)}): Online nutrition coaching with a certified nutritionist (50+ clients guided): personalised diet plan for any cuisine and food choice, food education, weekly review every Sunday and daily WhatsApp support. ${PRICES.nutrition.label}. Available to clients worldwide, on its own or added to any training plan.
- [Girl Power - Women's Online Group Training](${abs(ROUTES.girlPower.path)}): Women-only online group training, maximum ${SMALL_GROUP_CAP} members, live ${SCHEDULE.girlPower.days} at ${SCHEDULE.girlPower.time}.${g.priceConfirmed ? ` ${g.priceLabel}.` : ''}
- [Men's Online Group Training](${abs(ROUTES.mens.path)}): Online group training for strength and muscle, maximum ${SMALL_GROUP_CAP} members, live at ${SCHEDULE.mens.time}.${m.priceConfirmed ? ` ${m.priceLabel}.` : ''}

## Key facts

- Every live session (1:1, dual or group) lasts ${SESSION_MINUTES} minutes on Zoom.
- Free consultation: ${POLICIES.freeConsultation}
- Payment: ${POLICIES.payment}
- Missed sessions: ${POLICIES.reschedule}
- Refunds: ${POLICIES.refund} Policy: ${abs(ROUTES.policies.path)}
- Coaches: ${trainers.filter((t) => t.verified).map((t) => `${t.name} (${t.role}; ${t.credentials.join(', ')}; ${t.experience}; specialities: ${t.specialities.join(', ')})`).join('; ')}. Profile: ${abs(ROUTES.coaches.path)}
- 5 years in business, 50+ clients trained, 30+ documented results.

## Pricing

- [Online Personal Training Prices](${abs(ROUTES.pricing.path)}): Every plan and price in INR, USD, GBP, AED, CAD, AUD and SGD. 1:1 is ${PRICES.oneToOne1.label}, ${PRICES.oneToOne12.label} or ${PRICES.oneToOne20.label} in India. Dual is ${PRICES.dualTraining.label}. Group is ${PRICES.group.label}. Nutrition support is ${PRICES.nutrition.label}. All prices include tax.

## Free resources

- [Resources](${abs(ROUTES.resources.path)}): Free ebooks, the blog and a BMI calculator.
${EBOOKS.map((e) => `- [${e.topic} (free ebook, ${e.pages} pages, PDF)](${abs(EBOOK_ROUTES[e.slug].path)}): ${e.quickAnswer} Includes ${e.cardText}`).join('\n')}

## Online personal trainer by location

- [Global Presence: online personal trainer worldwide](${abs(ROUTES.globalPresence.path)}): Live Zoom coaching for clients in the UK, Australia, Canada, the USA, the UAE, Singapore and India, with local prices and time zones.
${COUNTRIES.map((c) => `- [${COUNTRY_ROUTES[c.slug].name}](${abs(COUNTRY_ROUTES[c.slug].path)}): Live online personal training and nutrition coaching${c.hubCity === c.short ? '' : ` for ${c.hubCity} and ${c.inName}`}${c.hubCity === c.short ? ` in ${c.inName}` : ''}. Virtual 1:1 from ${c.prices.sym}${c.prices.oneToOne12} a month for 12 sessions. ${c.timeDiff}.`).join('\n')}

## About and contact

- [Client Results, Live Sessions and Prices](${abs(ROUTES.start.path)}): Client results, session videos and current prices in INR, GBP, USD and AED.
- [Client Results and Google Reviews](${abs(ROUTES.results.path)}): Before and after photos and Google reviews from clients.
- [Write for Us](${abs(ROUTES.writeForUs.path)}): Topics, rules and pitch form for free guest articles on fitness, nutrition and yoga.
- [About ${BRAND.name}](${abs(ROUTES.about.path)}): Key facts about the brand.
- [BMI Calculator for Adults: Calculate Your Body Mass Index](${abs(ROUTES.bmiCalculator.path)}): Free evidence-based BMI tool with Indian adult consensus ranges (18.5–22.9 kg/m²) and WHO international classifications.
- [Contact ${BRAND.name}](${abs(ROUTES.contact.path)}): Email ${BRAND.email} or send an enquiry.
- [Fitness Blog and Training Guides](${abs(ROUTES.blog.path)}): Evidence-based fitness guides, coaching insights, and nutrition habits.
- [How to Choose the Best Personal Trainer for You: 8 Checks and a Scorecard](${abs(ROUTES.blogBestTrainer.path)}): Eight checks, ten first-call questions, an interactive scorecard, how to verify a trainer's certificate and typical in-person prices in London, Sydney, Toronto, New York, Dubai, Singapore and Bangalore, when in-person training beats live online training, red flags, and Proteinworkk's own answers to the same checks.
- [Strength Training on GLP-1: How to Keep Muscle While You Lose Weight](${abs(ROUTES.blogGlp1Strength.path)}): How much lean mass is lost on semaglutide and tirzepatide, results of the 2026 T-REx trial (three lifting sessions a week cut lean tissue loss by about 24% and raised strength), a three-day home strength plan, 1.2–1.6 g/kg protein with a low appetite, training on nausea days, what happens after stopping, and when a live online coach helps. Education only, not medical advice.
- [How Much Does a Personal Trainer Cost? 2026–27 Prices](${abs(ROUTES.blogTrainerCost.path)}): Typical in-person prices per session and per month in the US ($40–$120), UK (average £40 an hour), Canada, Australia (average A$75), Dubai, Singapore and India, prices by format (app, online package, live online 1:1, small group, in person), a cost calculator, what each monthly budget buys, why prices vary, hidden costs, ways to pay less, questions to ask a trainer, and Proteinworkk's own prices.
- [Online Personal Training for Muscle Building: Build Strength From Home](${abs(ROUTES.blogMuscleBuilding.path)}): How live online coaching builds muscle at home, ACSM 2026 guidance (all major muscles twice a week, about 10 weekly sets per muscle), a 2025 trial of coached vs app vs written-plan training, a six-week progression example, equipment levels, a three-day dumbbell plan, 1.6 g/kg protein targets by body weight, calories by goal, risks and fixes, a 12-week roadmap and questions to ask a trainer.
- [Exercise Biomechanics Explained: How to Choose the Right Exercises for Your Body and Goals](${abs(ROUTES.blogBiomechanics.path)}): Plain-language exercise biomechanics and muscle mechanics: length–tension and force–velocity, concentric, eccentric and isometric muscle actions, effort and fiber recruitment, moment arms and torque in a dumbbell curl, resistance profiles of free weights, cables, bands, machines and body weight, how limb length, hip and shoulder structure and mobility change exercise choice, nine movement patterns with home and gym options, a six-step exercise selection framework and checklist, exercise selection by goal, stretch-focused muscle-building choices for each muscle, real-world examples, common mistakes and a sample three-day full-body week.
- [Online Personal Training: Get Expert Fitness Coaching From Anywhere](${abs(ROUTES.blogExpertCoaching.path)}): What live online personal training is and how it compares with in-person trainers, apps and self-guided plans, WHO 2022 inactivity (31% of adults) and overweight figures, the supervision and accountability effects, a five-step coaching journey, a minute-by-minute 60-minute session, equipment tiers and camera setup, training and nutrition focus by goal with 1.2–1.6 g/kg protein, who it suits (professionals, beginners, women and postpartum, lifters, adults 30–55 and seniors, travelers and NRIs), a time zone table for the UK, UAE, US, Canada, Australia and Singapore, real-world examples, risks and fixes, questions to ask a trainer and a 90-day roadmap.
- [Online Personal Training With Diet Plan: Combine Exercise and Nutrition](${abs(ROUTES.blogDietPlan.path)}): Why exercise alone or diet alone usually falls short, how live online coaching and a personal diet plan work together, a calorie and 1.2–1.6 g/kg protein blueprint with an Indian and international protein food table, the plate method, a vegetarian and non-vegetarian sample day of eating, weekly training structures by goal, real-world scenarios, risks and fixes, questions to ask a coach, and a first-month plan.
- [Live Online Personal Training Classes: Get Real-Time Workout Guidance](${abs(ROUTES.blogLivePersonalTraining.path)}): How live one-to-one coaching over Zoom works, the real-time see-cue-adjust-progress loop, a minute-by-minute 60-minute session, five pillars of fat loss (calorie deficit, strength training, steps, 1.2–1.6 g/kg protein, sleep), a realistic 12-week weight loss timeline at 0.5–1 kg a week, WHO 2022 overweight and obesity figures, who benefits most, real-world scenarios, risks and fixes, questions to ask a trainer, and 1:1 vs dual vs small group formats with prices.
- [Virtual Personal Training for Two Beginners: Learn With Expert Guidance](${abs(ROUTES.blogTwoBeginners.path)}): How live dual (2:1) online personal training works for two beginners, why pairs stay consistent, a minute-by-minute session for two, how one coach scales for two fitness levels, home setup, seven risks and fixes, a 12-week beginner roadmap and sample week, weight loss and shared-plate nutrition, and progress tracking.
- [Online Workout Sessions for Busy Professionals: Exercise Together on Your Schedule](${abs(ROUTES.blogBusyProfessionals.path)}): How live online training for two people fits around office hours, remote work and family life, why training with a partner cuts dropout rates, session lengths and time slots, a sample 40-minute dual session and weekly plan, how one coach scales a session for two fitness levels, common risks and fixes, and best practices.
- [Live Online Workout Classes: Join Expert-Led Fitness Sessions From Home](${abs(ROUTES.blogLiveClasses.path)}): How live, coach-led Zoom workouts work, a minute-by-minute class breakdown, class types (strength, HIIT, mobility, full-body), who benefits most, how three classes a week meet WHO activity guidelines, common risks and fixes, home setup and camera tips, and group vs dual vs 1:1 formats with prices.
- [Fitness Guide for Beginners: Workouts, Nutrition and Recovery](${abs(ROUTES.blogBeginnerGuide.path)}): An 8-week beginner plan with two full-body home workouts, a weekly schedule, protein targets by body weight, sample vegetarian and non-vegetarian meals, sleep and rest guidance, and how to tell soreness from injury.
- [How Much Protein Do You Need Per Day? 2026 Guide](${abs(ROUTES.blogProteinPerDay.path)}): Daily protein targets in g/kg by goal (0.83 g/kg minimum, 1.2–1.6 g/kg active, 1.6–2.2 g/kg muscle gain and fat loss), 2026 guideline comparison, protein per meal, Indian vegetarian and non-vegetarian protein foods, and an interactive calculator.
- [Are Carbohydrates Bad for Weight Loss? Good Carbs, Bad Carbs and Fat Loss](${abs(ROUTES.blogCarbsWeightLoss.path)}): Why carbs do not cause weight gain on their own (DIETFITS trial), good vs bad carbs, carbs per day by activity (WHO, ICMR-NIN 2024), carb values for rice, roti, idli, dosa, poha and oats, glycemic index, carbs before and after workouts, and common carb myths.
- [Proteinmaxxing: Is It Worth It?](${abs(ROUTES.blogProteinmaxxing.path)}): What the proteinmaxxing trend gets right and wrong: muscle gains plateau near 1.6 g/kg/day, risks of cutting carbs and fibre, how to judge protein-fortified snacks, and kidney safety.
- [Best Weight Loss Programs: Find a Plan That Works](${abs(ROUTES.blogWeightLoss.path)}): Evidence-based guide comparing weight loss programs, calorie deficits, strength training, and sustainable habits.
- [Women's Strength Training Guide: Overcoming Myths and Building Resilient Strength](${abs(ROUTES.blogWomensStrength.path)}): Complete evidence-based guide covering weightlifting myths, female physiology, beginner workouts, bone health, and nutrition.
- [Is Online Personal Training Worth It?](${abs(ROUTES.blogWorthIt.path)}): Comprehensive guide on online coaching benefits, costs, weight loss and muscle results.

## Notes

- ${BRAND.name} provides fitness coaching and nutrition education, not medical advice or treatment.
- Last updated: ${BRAND.lastUpdated}.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
