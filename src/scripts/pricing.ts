/** Pricing page: currency switch, WhatsApp links that carry the chosen plan and price, and the short lead form. */
type Market = { code: string; country: string; slug: string; tz: string[]; amounts: Record<string, string> };
const root = document.getElementById('pricing-page');

if (root) {
  const markets = JSON.parse(root.dataset.markets ?? '[]') as Market[];
  const wa = root.dataset.wa ?? '';
  const waUrl = (text: string) => `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
  const form = document.getElementById('price-form') as HTMLFormElement;
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
  const country = document.getElementById('pf-country') as HTMLSelectElement;

  const show = (code: string, pickCountry = false) => {
    const m = markets.find((x) => x.code === code);
    if (!m) return;
    root.querySelectorAll<HTMLElement>('[data-amt]').forEach((el) => { el.textContent = m.amounts[el.dataset.amt ?? ''] ?? el.textContent; });
    root.querySelectorAll<HTMLButtonElement>('[data-cur]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cur === code)));
    root.querySelectorAll<HTMLAnchorElement>('a[data-plan]').forEach((a) => {
      const key = a.dataset.key;
      const price = key ? ` (${m.amounts[key]})` : '';
      a.href = waUrl(
        a.dataset.plan === 'single'
          ? `Hi Proteinworkk, I'd like to book one live session${price}. I'm in ${m.country}. What times are available?`
          : `Hi Proteinworkk, I'd like to know more about ${a.dataset.plan}${price}. I'm in ${m.country}.`,
      );
    });
    if (pickCountry) country.value = m.country;
  };

  root.querySelectorAll<HTMLButtonElement>('[data-cur]').forEach((b) =>
    b.addEventListener('click', () => {
      show(b.dataset.cur ?? 'INR', true);
      window.pwTrack?.('pricing_currency', { currency: b.dataset.cur ?? '' });
    }),
  );

  // A country picked on the homepage (?country=uk) comes first. Otherwise start in the visitor's own currency when their time zone matches a country we price for.
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ''; } catch { /* keep rupees */ }
  const home = markets.find((m) => m.tz.some((z) => (z.endsWith('/') ? tz.startsWith(z) : tz === z)));
  const asked = markets.find((m) => m.slug === new URLSearchParams(window.location.search).get('country'));
  if (asked) show(asked.code, true);
  else if (home && home.code !== 'INR') show(home.code, true);
  else show('INR', home?.code === 'INR');

  // "Choose" buttons fill in the program and take people to the form.
  root.querySelectorAll<HTMLAnchorElement>('a[data-program]').forEach((a) =>
    a.addEventListener('click', () => { (document.getElementById('pf-program') as HTMLSelectElement).value = a.dataset.program ?? 'not-sure'; }),
  );

  const $ = (id: string) => document.getElementById(id) as HTMLElement;
  const button = $('pf-submit') as HTMLButtonElement;
  const label = button.textContent ?? '';
  const required = ['name', 'phone', 'email', 'consent'];
  const setError = (el: HTMLElement, msg: string) => {
    const box = $(`${el.id}-error`);
    if (msg) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
    box.textContent = msg;
    box.hidden = !msg;
  };
  required.forEach((n) => ['input', 'change'].forEach((ev) => field(n).addEventListener(ev, () => setError(field(n), ''))));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    $('pf-failed').hidden = true;
    const phone = field('phone').value.trim();
    const digits = phone.replace(/\D/g, '');
    const problems: Record<string, string> = {
      name: field('name').value.trim() ? '' : 'Enter your name.',
      phone: digits.length >= 8 && digits.length <= 15 && !/[^\d+()\-\s.]/.test(phone) ? '' : 'Enter your WhatsApp number with the country code, for example +91 98765 43210.',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(field('email').value.trim()) ? '' : 'Enter a valid email address, for example name@example.com.',
      consent: field('consent').checked ? '' : 'Tick this box so we can reply to you.',
    };
    required.forEach((n) => setError(field(n), problems[n]));
    const first = required.find((n) => problems[n]);
    if (first) { field(first).focus(); return; }
    if (field('_gotcha').value) return; // bot

    const program = document.getElementById('pf-program') as HTMLSelectElement;
    const programName = program.options[program.selectedIndex].text;
    const text = `Hi Shubham, I'm ${field('name').value.trim()}. I just asked about prices on your website. I'm interested in: ${programName}. I'm in ${country.value}.`;
    ['pf-wa-done', 'pf-wa-failed'].forEach((id) => { ($(id) as HTMLAnchorElement).href = waUrl(text); });
    const body = new URLSearchParams({
      name: field('name').value.trim(),
      email: field('email').value.trim(),
      phone,
      city: country.value,
      program: programName,
      goal: '',
      contact_method: 'WhatsApp',
      message: 'Asked about prices on the pricing page.',
      page: window.location.pathname,
      _gotcha: '',
    });
    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      const res = await fetch(form.dataset.endpoint ?? '', { method: 'POST', body, headers: { Accept: 'application/json' }, redirect: 'follow' });
      const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (!res.ok || json?.ok !== true) throw new Error('not saved');
      form.hidden = true;
      $('pf-head').hidden = true;
      $('pf-done').hidden = false;
      $('pf-done').focus();
      window.pwTrack?.('generate_lead', { form: 'pricing', program: program.value });
      // The lead is already saved. Open WhatsApp with the message ready, so the coach is notified once they tap Send.
      window.setTimeout(() => window.location.assign(waUrl(text)), 1200);
    } catch {
      $('pf-failed').hidden = false;
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}

export {};
