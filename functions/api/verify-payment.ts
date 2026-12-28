/** POST /api/verify-payment  { razorpay_order_id, razorpay_payment_id, razorpay_signature }  ->  { verified } */
import { json, readJson, signatureMatches, type Context } from '../../src/lib/razorpay.ts';

export const onRequestPost = async ({ request, env }: Context): Promise<Response> => {
  const body = await readJson(request);
  const [orderId, paymentId, signature] = ['razorpay_order_id', 'razorpay_payment_id', 'razorpay_signature'].map((k) => body[k]);
  if (![orderId, paymentId, signature].every((v) => typeof v === 'string' && v)) {
    return json({ verified: false, error: 'Payment details are missing.' }, 400);
  }
  if (!env.RAZORPAY_KEY_SECRET) {
    console.error('RAZORPAY_KEY_SECRET is not set for this environment');
    return json({ verified: false, error: 'We could not confirm the payment.' }, 500);
  }
  if (!(await signatureMatches(orderId as string, paymentId as string, signature as string, env.RAZORPAY_KEY_SECRET))) {
    return json({ verified: false, error: 'Payment signature does not match.' }, 400);
  }
  return json({ verified: true, payment_id: paymentId, order_id: orderId });
};
