/**
 * /pay/ behaviour: choose a program, enter details, create an order, open Razorpay Checkout, then confirm the signature on our server.
 * "Payment received" is shown ONLY after /api/verify-payment answers { verified: true }.
 */
import { MAX_START_DAYS, checkDetails, cleanDetails, type PayDetails } from '../lib/pay-details';
import { showCalendar } from './booking';

interface CheckoutResult {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}
interface Checkout {
  open(): void;
  on(event: 'payment.failed', cb: (r: { error?: { description?: string } }) => void): void;
}
declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => Checkout;
  }
}

const root = document.getElementById('pay-checkout');

if (root) {
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
  const button = $<HTMLButtonElement>('pay-button');
  const status = $('pay-status');
  const help = $<HTMLAnchorElement>('pay-help');
  const form = $<HTMLFormElement>('details-form');
  const startInput = $<HTMLInputElement>('p-start');
  const inputs: Record<keyof PayDetails, HTMLInputElement | HTMLSelectElement> = {
    start: startInput,
    name: $<HTMLInputElement>('p-name'),
    phone: $<HTMLInputElement>('p-phone'),
    email: $<HTMLInputElement>('p-email'),
    goal: $<HTMLSelectElement>('p-goal'),
  };
  const plans = [...document.querySelectorAll<HTMLAnchorElement>('a[data-plan]')];
  const wa = (text: string) => `https://wa.me/${root.dataset.wa}?text=${encodeURIComponent(text)}`;
  const niceDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const isoDate = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  let plan: DOMStringMap | undefined;
  let paying = false;

  // ---------- step 1: details ----------
  const readDetails = (): PayDetails => {
    const typed = inputs.phone.value.trim();
    const phone = typed.startsWith('+') ? typed : $<HTMLSelectElement>('p-code').value + typed.replace(/^0+/, '');
    return cleanDetails({ name: inputs.name.value, phone, email: inputs.email.value, goal: inputs.goal.value, start: startInput.value });
  };
  const showError = (key: keyof PayDetails, message = '') => {
    const el = $(`${inputs[key].id}-error`);
    el.textContent = message;
    el.hidden = !message;
    if (message) inputs[key].setAttribute('aria-invalid', 'true');
    else inputs[key].removeAttribute('aria-invalid');
  };
  /** Shows every problem and moves to the first one. Returns the details only when all are valid. */
  const validDetails = (): PayDetails | null => {
    const details = readDetails();
    const errors = checkDetails(details);
    if (!errors.start && (startInput.value < startInput.min || startInput.value > startInput.max)) errors.start = `Choose a start date within the next ${MAX_START_DAYS} days.`;
    const keys = Object.keys(inputs) as (keyof PayDetails)[];
    keys.forEach((k) => showError(k, errors[k]));
    const first = keys.find((k) => errors[k]);
    if (!first) return details;
    if (first !== 'start') openStep(1);
    inputs[first].focus();
    return null;
  };
  const openStep = (step: 1 | 2) => {
    form.hidden = step === 2;
    $('details-done').hidden = step === 1;
    $('edit-details').hidden = step === 1;
    $('pay-body').hidden = step === 1;
    $('step-pay').classList.toggle('locked', step === 1);
  };
  (Object.keys(inputs) as (keyof PayDetails)[]).forEach((k) => inputs[k].addEventListener('input', () => showError(k)));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const d = validDetails();
    if (!d) return;
    $('details-done').textContent = `${d.name} · ${d.phone} · ${d.email} · ${d.goal}`;
    say('');
    openStep(2);
    $('t-pay').focus();
  });
  $('edit-details').addEventListener('click', () => {
    if (paying) return;
    openStep(1);
    inputs.name.focus();
  });

  // ---------- step 2: payment ----------
  const say = (message: string, helpText = '') => {
    status.textContent = message;
    status.hidden = !message;
    help.hidden = !helpText;
    if (helpText) help.href = wa(helpText);
  };
  const busy = (text = '') => {
    paying = Boolean(text);
    button.disabled = paying;
    startInput.disabled = paying;
    button.textContent = text || `Pay ${plan?.price ?? ''} securely`;
  };
  /** On slow connections the Razorpay script can still be loading when Pay is pressed: wait up to 10 seconds. */
  const checkoutReady = async () => {
    for (let i = 0; i < 40 && !window.Razorpay; i++) await new Promise((r) => setTimeout(r, 250));
    return Boolean(window.Razorpay);
  };
  const post = async (url: string, body: unknown) => {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
    return data;
  };

  const confirm = async (result: CheckoutResult, name: string, price: string, details: PayDetails) => {
    busy('Confirming payment…');
    say('');
    let verified = false;
    try {
      verified = (await post('/api/verify-payment', result)).verified === true;
    } catch {
      /* handled below: the payment may still have gone through */
    }
    if (!verified) {
      busy();
      say(
        `We could not confirm this payment automatically. Please do not pay again. Send us payment ID ${result.razorpay_payment_id} and we will check it.`,
        `Hi Proteinworkk, please check my payment for ${name}. Payment ID: ${result.razorpay_payment_id}`,
      );
      return;
    }
    const start = niceDate(details.start);
    $('done-name').textContent = name;
    $('done-start').textContent = start;
    $('done-price').textContent = price;
    $('done-id').textContent = result.razorpay_payment_id;
    $<HTMLAnchorElement>('done-wa').href = wa(
      `Hi Proteinworkk, I am ${details.name}. I have paid ${price} for ${name}. Payment ID: ${result.razorpay_payment_id}. I would like to start on ${start}.`,
    );
    root.hidden = true;
    $('pay-done').hidden = false;
    $('pay-done').focus();
    window.scrollTo({ top: 0 });
    showCalendar(
      $('pay-calendar'),
      {
        name: details.name,
        email: details.email,
        customAnswers: { a1: `PAID: ${name}, ${price}. Payment ID: ${result.razorpay_payment_id}. WhatsApp: ${details.phone}. Goal: ${details.goal}. Preferred start: ${start}.` },
      },
      () => {
        $('next-title').textContent = 'Your welcome call is booked';
        $('next-text').textContent = 'The details are in your email. We look forward to meeting you!';
      },
    );
  };

  button.addEventListener('click', async () => {
    if (!plan || paying) return;
    const details = validDetails();
    if (!details) return;
    const { plan: id, name = '', price = '' } = plan;
    const helpText = `Hi Proteinworkk, I need help paying for ${name}.`;
    say('');
    busy('Opening secure payment…');
    if (!(await checkoutReady())) {
      busy();
      say('The payment window could not load. Check your connection or ad blocker, then refresh the page.', 'Hi Proteinworkk, the payment page is not loading for me.');
      return;
    }
    try {
      const order = await post('/api/create-order', { plan: id, ...details });
      let failure = '';
      const checkout = new window.Razorpay!({
        key: order.key_id,
        order_id: order.order_id,
        amount: order.amount,
        currency: order.currency,
        name: 'Proteinworkk',
        description: name,
        image: `${window.location.origin}/images/icon-192.png`,
        prefill: { name: details.name, email: details.email, contact: details.phone },
        theme: { color: '#2f7a12' },
        handler: (result: CheckoutResult) => void confirm(result, name, price, details),
        modal: {
          confirm_close: true,
          ondismiss: () => {
            busy();
            say(failure || 'You closed the payment window before finishing. If money has left your account, message us before paying again.', helpText);
          },
        },
      });
      checkout.on('payment.failed', (r) => {
        failure = `The payment did not go through. ${r.error?.description ?? 'Please try again or use another payment method.'}`;
        say(failure, helpText);
      });
      checkout.open();
    } catch (err) {
      busy();
      say(err instanceof TypeError ? 'We could not reach the payment service. Check your connection and try again.' : (err as Error).message, helpText);
    }
  });

  // ---------- program list <-> checkout, driven by ?plan= so links and the Back button work ----------
  const render = () => {
    const id = new URLSearchParams(window.location.search).get('plan');
    plan = plans.find((a) => a.dataset.plan === id)?.dataset;
    $('pay-done').hidden = true;
    $('pay-choose').hidden = Boolean(plan);
    root.hidden = !plan;
    if (!plan) return;
    $('sum-name').textContent = plan.name ?? '';
    $('sum-detail').textContent = plan.detail ?? '';
    $('sum-price').textContent = $('sum-total').textContent = plan.price ?? '';
    say('');
    busy();
  };
  const go = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
    event.preventDefault();
    if (paying) return;
    history.pushState(null, '', (event.currentTarget as HTMLAnchorElement).href);
    render();
    window.scrollTo({ top: 0 });
    if (plan) $('checkout-title').focus({ preventScroll: true });
  };
  plans.forEach((a) => a.addEventListener('click', go));
  $('change-plan').addEventListener('click', go);
  window.addEventListener('popstate', render);

  startInput.min = isoDate(0);
  startInput.max = isoDate(MAX_START_DAYS);
  startInput.value = isoDate(1);
  openStep(1);
  render();
}

export {};
