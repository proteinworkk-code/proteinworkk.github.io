/**
 * Programs that can be paid for online at /pay/. Amounts come from programs.ts, so a price only
 * ever changes in one place. The server (functions/api/create-order.ts) reads this same list:
 * the browser sends a plan id, never an amount, so nobody can edit the price they pay.
 */
import { PRICES, SCHEDULE, SESSION_MINUTES, programs } from './programs.ts';

export interface PayPlan {
  id: string;
  group: string;
  name: string;
  detail: string;
  /** Whole rupees, taxes included */
  amount: number;
}

const ONE = 'Virtual 1:1 training';
const PAIR = 'Dual training for two';
const GROUP = 'Small-group classes';
const FOOD = 'Nutrition';

export const PAY_PLANS: PayPlan[] = [
  { id: 'one-to-one-16', group: ONE, name: 'Virtual 1:1, 16 sessions', detail: '1 month, 16 live sessions', amount: PRICES.oneToOne16.amount },
  { id: 'one-to-one-12', group: ONE, name: 'Virtual 1:1, 12 sessions', detail: '1 month, 12 live sessions', amount: PRICES.oneToOne12.amount },
  { id: 'one-to-one-quarterly', group: ONE, name: '1:1 Quarterly', detail: '3 months, 16 live sessions a month', amount: PRICES.packageQuarterly.amount },
  { id: 'one-to-one-half-yearly', group: ONE, name: '1:1 Half-yearly', detail: '6 months, 16 live sessions a month', amount: PRICES.packageHalfYearly.amount },
  { id: 'one-to-one-yearly', group: ONE, name: '1:1 Yearly', detail: '12 months, 16 live sessions a month', amount: PRICES.packageYearly.amount },
  { id: 'dual', group: PAIR, name: 'Dual 2:1', detail: '12 live sessions, price covers both people', amount: PRICES.dualTraining.amount },
  { id: 'group', group: GROUP, name: 'Online Group Training', detail: `1 month, ${SCHEDULE.group.days}, ${SCHEDULE.group.time}`, amount: PRICES.group.amount },
  { id: 'girl-power', group: GROUP, name: 'Girl Power (women only)', detail: `1 month, ${SCHEDULE.girlPower.days}, ${SCHEDULE.girlPower.time}`, amount: programs['girl-power'].offers[0].amount },
  { id: 'mens', group: GROUP, name: 'Men’s Group', detail: `1 month, ${SCHEDULE.mens.days}, ${SCHEDULE.mens.time}`, amount: programs.mens.offers[0].amount },
  { id: 'nutrition', group: FOOD, name: 'Nutrition Support', detail: '1 month, weekly review and daily WhatsApp support', amount: PRICES.nutrition.amount },
];

export const PAY_SESSION_NOTE = `Live sessions are ${SESSION_MINUTES} minutes on Zoom.`;
export const findPlan = (id: unknown): PayPlan | undefined => PAY_PLANS.find((p) => p.id === id);
export const inr = (rupees: number): string => `₹${rupees.toLocaleString('en-IN')}`;
