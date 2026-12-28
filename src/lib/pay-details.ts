/** Customer details collected at checkout. Shared by the page and the server so both apply the same rules. */
import { FORM_GOALS } from '../data/programs.ts';

export interface PayDetails {
  name: string;
  phone: string;
  email: string;
  goal: string;
  start: string;
}
export type DetailErrors = Partial<Record<keyof PayDetails, string>>;

export const MAX_START_DAYS = 90;
const DAY = 86_400_000;

export const cleanDetails = (raw: Record<string, unknown>): PayDetails => {
  const text = (key: string, max: number) => (typeof raw[key] === 'string' ? (raw[key] as string).replace(/\s+/g, ' ').trim().slice(0, max) : '');
  return { name: text('name', 100), phone: text('phone', 30).replace(/[\s().-]/g, ''), email: text('email', 200), goal: text('goal', 60), start: text('start', 10) };
};

export const checkDetails = (d: PayDetails, now = Date.now()): DetailErrors => {
  const errors: DetailErrors = {};
  if (d.name.length < 2) errors.name = 'Enter your full name.';
  if (!/^\+[1-9]\d{6,14}$/.test(d.phone)) errors.phone = 'Enter a valid WhatsApp number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) errors.email = 'Enter a valid email address, for example name@example.com.';
  if (!FORM_GOALS.includes(d.goal)) errors.goal = 'Choose your main goal.';
  const start = /^\d{4}-\d{2}-\d{2}$/.test(d.start) ? Date.parse(`${d.start}T00:00:00Z`) : NaN;
  // Two days of slack either way, because the client and server can be in different time zones.
  if (!(start > now - 2 * DAY && start < now + (MAX_START_DAYS + 2) * DAY)) errors.start = `Choose a start date within the next ${MAX_START_DAYS} days.`;
  return errors;
};
