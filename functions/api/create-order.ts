/** POST /api/create-order  { plan, name, phone, email, goal, start }  ->  { order_id, amount, currency, key_id } */
import { findPlan } from '../../src/data/pay-plans.ts';
import { checkDetails, cleanDetails } from '../../src/lib/pay-details.ts';
import { json, razorpay, readJson, type Context } from '../../src/lib/razorpay.ts';

const CURRENCY = 'INR';
const MIN_PAISE = 100;

export const onRequestPost = async ({ request, env }: Context): Promise<Response> => {
  const body = await readJson(request);
  const plan = findPlan(body.plan);
  if (!plan) return json({ error: 'Choose a program before paying.' }, 400);

  const details = cleanDetails(body);
  const problem = Object.values(checkDetails(details))[0];
  if (problem) return json({ error: problem }, 400);

  const amount = Math.round(plan.amount * 100);
  if (!(amount >= MIN_PAISE)) return json({ error: 'This program cannot be paid for online.' }, 400);

  if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
    console.error('Razorpay keys are not set for this environment');
    return json({ error: 'Online payment is not available right now.' }, 500);
  }

  try {
    const res = await razorpay(env, '/orders', {
      amount,
      currency: CURRENCY,
      receipt: `pw_${plan.id}_${Date.now().toString(36)}`,
      notes: {
        program: plan.name,
        name: details.name,
        whatsapp: details.phone,
        email: details.email,
        goal: details.goal,
        start_date: details.start,
        plan: plan.id,
      },
    });
    if (res.status === 401) {
      console.error('Razorpay rejected the API keys');
      return json({ error: 'Online payment is not available right now.' }, 401);
    }
    if (!res.ok) {
      console.error('Razorpay order failed', res.status, await res.text());
      return json({ error: 'We could not start the payment. Please try again.' }, 500);
    }
    const order = (await res.json()) as { id: string; amount: number; currency: string };
    return json({ order_id: order.id, amount: order.amount, currency: order.currency, key_id: env.RAZORPAY_KEY_ID });
  } catch (err) {
    console.error('Razorpay order request failed', err);
    return json({ error: 'We could not start the payment. Please try again.' }, 500);
  }
};
