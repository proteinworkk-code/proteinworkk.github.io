/**
 * /pay/ behaviour: create an order, open Razorpay Checkout, then confirm the signature on our server.
 * "Payment received" is shown ONLY after /api/verify-payment answers { verified: true }.
 */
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

const form = document.getElementById('pay-form') as HTMLFormElement | null;

if (form) {
  const $ = (id: string) => document.getElementById(id) as HTMLElement;
  const button = $('pay-button') as HTMLButtonElement;
  const status = $('pay-status');
  const help = $('pay-help') as HTMLAnchorElement;
  const selected = () => form.querySelector<HTMLInputElement>('input[name="plan"]:checked');
  const wa = (text: string) => `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`;

  const label = () => {
    const plan = selected();
    return plan ? `Pay ${plan.dataset.price} securely` : 'Choose a program';
  };
  const refresh = () => {
    const plan = selected();
    $('sum-name').textContent = plan?.dataset.name ?? 'No program selected yet';
    $('sum-detail').textContent = plan?.dataset.detail ?? 'Pick a program to see your total.';
    $('sum-total').textContent = plan?.dataset.price ?? '₹0';
    button.textContent = label();
  };
  const say = (message: string, helpText = '') => {
    status.textContent = message;
    status.hidden = !message;
    help.hidden = !helpText;
    if (helpText) help.href = wa(helpText);
  };
  const busy = (text = '') => {
    button.disabled = Boolean(text);
    button.textContent = text || label();
    form.querySelectorAll<HTMLInputElement>('input[name="plan"]').forEach((i) => (i.disabled = Boolean(text)));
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

  const confirm = async (result: CheckoutResult, name: string, price: string) => {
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
    $('done-name').textContent = name;
    $('done-price').textContent = price;
    $('done-id').textContent = result.razorpay_payment_id;
    ($('done-wa') as HTMLAnchorElement).href = wa(
      `Hi Proteinworkk, I have paid ${price} for ${name}. Payment ID: ${result.razorpay_payment_id}. I would like to schedule my first session.`,
    );
    $('pay-choose').hidden = true;
    $('pay-done').hidden = false;
    $('pay-done').focus();
    window.scrollTo({ top: 0 });
  };

  form.addEventListener('change', () => {
    say('');
    refresh();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const plan = selected();
    if (!plan) {
      say('Choose a program first.');
      form.querySelector<HTMLInputElement>('input[name="plan"]')?.focus();
      return;
    }
    busy('Opening secure payment…');
    if (!(await checkoutReady())) {
      busy();
      say('The payment window could not load. Check your connection or ad blocker, then refresh the page.', 'Hi Proteinworkk, the payment page is not loading for me.');
      return;
    }
    const { name = '', price = '' } = plan.dataset;
    const helpText = `Hi Proteinworkk, I need help paying for ${name}.`;
    say('');
    try {
      const order = await post('/api/create-order', { plan: plan.value });
      let failure = '';
      const checkout = new window.Razorpay!({
        key: order.key_id,
        order_id: order.order_id,
        amount: order.amount,
        currency: order.currency,
        name: 'Proteinworkk',
        description: name,
        image: `${window.location.origin}/images/icon-192.png`,
        theme: { color: '#2f7a12' },
        handler: (result: CheckoutResult) => void confirm(result, name, price),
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

  // Links such as /pay/?plan=dual open with that program selected.
  const wanted = new URLSearchParams(window.location.search).get('plan');
  const match = [...form.querySelectorAll<HTMLInputElement>('input[name="plan"]')].find((i) => i.value === wanted);
  if (match) match.checked = true;
  refresh();
  if (match) $('pay-summary').scrollIntoView({ block: 'nearest' });
}

export {};
