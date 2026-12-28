// Payment endpoint tests. Razorpay is simulated: nothing here touches the network.
import { createHmac } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { onRequestPost as createOrder } from '../functions/api/create-order.ts';
import { onRequestPost as verifyPayment } from '../functions/api/verify-payment.ts';
import { PAY_PLANS } from '../src/data/pay-plans.ts';

let pass = 0, failN = 0;
const ok = (c, m) => { if (c) pass++; else { failN++; console.log('  FAIL:', m); } };
console.error = () => {};

const env = { RAZORPAY_KEY_ID: 'rzp_test_dummy', RAZORPAY_KEY_SECRET: 'dummy-secret' };
const call = async (fn, body, e = env) => {
  const request = new Request('https://proteinworkk.com/api', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) });
  const res = await fn({ request, env: e });
  return { status: res.status, data: await res.json() };
};
const start = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
const person = { name: 'Asha Rao', phone: '+91 98765 43210', email: 'asha@example.com', goal: 'Fat loss', start };
let sent;
const razorpayReplies = (status, body) => {
  sent = undefined;
  globalThis.fetch = async (url, init) => {
    sent = { url, auth: init.headers.Authorization, body: JSON.parse(init.body) };
    return new Response(JSON.stringify(body ?? { id: 'order_1', amount: sent.body.amount, currency: sent.body.currency }), { status });
  };
};

console.log('1. Create order');
for (const plan of PAY_PLANS) {
  razorpayReplies(200);
  const r = await call(createOrder, { ...person, plan: plan.id });
  ok(r.status === 200 && r.data.order_id === 'order_1' && r.data.amount === plan.amount * 100 && r.data.currency === 'INR', `${plan.id}: order amount`);
  ok(sent.body.receipt.length <= 40, `${plan.id}: receipt within 40 characters`);
  ok(!JSON.stringify(r.data).includes(env.RAZORPAY_KEY_SECRET), `${plan.id}: secret not returned`);
}
ok(sent.auth === `Basic ${btoa('rzp_test_dummy:dummy-secret')}`, 'uses basic auth');
razorpayReplies(200);
ok((await call(createOrder, { ...person, plan: 'one-to-one-16', amount: 100 })).data.amount === 1999900, 'amount sent by the browser is ignored');
razorpayReplies(200);
ok((await call(createOrder, { ...person, plan: 'nope' })).status === 400 && !sent, 'unknown plan: 400, Razorpay not called');
ok((await call(createOrder, 'not json')).status === 400, 'bad body: 400');
ok((await call(createOrder, { ...person, plan: 'dual' }, {})).status === 500, 'keys missing: 500');
razorpayReplies(401, {});
ok((await call(createOrder, { ...person, plan: 'dual' })).status === 401, 'keys rejected: 401');
razorpayReplies(400, {});
ok((await call(createOrder, { ...person, plan: 'dual' })).status === 500, 'Razorpay error: 500');
globalThis.fetch = async () => { throw new TypeError('network'); };
ok((await call(createOrder, { ...person, plan: 'dual' })).status === 500, 'Razorpay unreachable: 500');

console.log('1b. Client details');
razorpayReplies(200);
await call(createOrder, { ...person, plan: 'dual' });
ok(sent.body.notes.name === 'Asha Rao' && sent.body.notes.whatsapp === '+919876543210' && sent.body.notes.start_date === start && sent.body.notes.goal === 'Fat loss', 'details saved with the order');
ok(Object.values(sent.body.notes).every((v) => v.length <= 256), 'notes within the Razorpay limit');
for (const [key, bad] of [['name', ''], ['phone', '98765'], ['email', 'asha@'], ['goal', 'Anything'], ['start', '2020-01-01'], ['start', '2099-01-01'], ['start', 'soon']]) {
  razorpayReplies(200);
  const res = await call(createOrder, { ...person, plan: 'dual', [key]: bad });
  ok(res.status === 400 && !sent, `bad ${key} "${bad}": 400, Razorpay not called`);
}

console.log('2. Verify payment');
const sig = createHmac('sha256', env.RAZORPAY_KEY_SECRET).update('order_1|pay_1').digest('hex');
const good = { razorpay_order_id: 'order_1', razorpay_payment_id: 'pay_1', razorpay_signature: sig };
let r = await call(verifyPayment, good);
ok(r.status === 200 && r.data.verified === true, 'valid signature accepted');
for (const [name, change] of [['payment id', { razorpay_payment_id: 'pay_2' }], ['order id', { razorpay_order_id: 'order_2' }], ['signature', { razorpay_signature: 'a'.repeat(64) }], ['malformed signature', { razorpay_signature: 'x' }]]) {
  r = await call(verifyPayment, { ...good, ...change });
  ok(r.status === 400 && r.data.verified === false, `changed ${name} rejected`);
}
for (const key of Object.keys(good)) ok((await call(verifyPayment, { ...good, [key]: undefined })).status === 400, `missing ${key}: 400`);
ok((await call(verifyPayment, good, {})).status === 500, 'secret missing: 500');

console.log('3. Built site');
const dist = new URL('../dist/', import.meta.url);
const files = readdirSync(dist, { recursive: true }).filter((f) => /\.(html|js)$/.test(f));
ok(!files.some((f) => /RAZORPAY_KEY_SECRET/.test(readFileSync(new URL(f, dist), 'utf8'))), 'no key secret in the public site');

console.log(`\n${pass} passed, ${failN} failed`);
process.exit(failN ? 1 : 0);
