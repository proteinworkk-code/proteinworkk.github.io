/** Weight loss page: plan builder (sample week, price by country, WhatsApp message) and the hero video. */
type Market = { code: string; country: string; sym: string; locale: string } & Record<'o12' | 'o20' | 'gr' | 'nu', number>;
type Plan = { key: 'o12' | 'o20' | 'gr'; name: string; note: string; days: [string, string][] };
const root = document.getElementById('week');

if (root) {
  const markets = JSON.parse(root.dataset.markets ?? '[]') as Market[];
  const plans = JSON.parse(root.dataset.plans ?? '[]') as Plan[];
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  const nut = $<HTMLInputElement>('wl-nut');
  const country = $<HTMLSelectElement>('wl-country');
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('button[data-plan]')];
  const cells = [...$('wl-days').children] as HTMLElement[];
  let chosen = 0;

  const render = () => {
    const p = plans[chosen];
    const m = markets.find((x) => x.code === country.value) ?? markets[0];
    const money = (n: number) => `${m.sym}${n.toLocaleString(m.locale)}`;
    const week: [string, string][] = [...p.days, nut.checked ? ['Food', 'Nutrition review'] : ['Rest', 'Full rest day']];
    cells.forEach((li, i) => {
      li.dataset.k = week[i][0];
      li.querySelector('b')!.textContent = week[i][0];
      li.querySelector('small')!.textContent = week[i][1];
    });
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === chosen)));
    $('wl-note').textContent = p.note;
    const total = money(m[p.key] + (nut.checked ? m.nu : 0));
    $('wl-total').textContent = total;
    $('wl-break').textContent = nut.checked ? `${money(m[p.key])} training + ${money(m.nu)} nutrition, tax included` : 'Training only, tax included';
    $<HTMLAnchorElement>('wl-wa').href = `https://wa.me/${root.dataset.wa}?text=${encodeURIComponent(
      `Hi Proteinworkk, I'd like help with weight loss. I'm interested in ${p.name}${nut.checked ? ' with Nutrition Support' : ''} (${total} a month). I'm in ${m.country}.`,
    )}`;
  };

  buttons.forEach((b, i) => b.addEventListener('click', () => { chosen = i; render(); }));
  nut.addEventListener('change', render);
  country.addEventListener('change', render);

  // Start in the visitor's own currency when the time zone clearly matches a country we price for.
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ''; } catch { /* keep rupees */ }
  const guess = /^Europe\/(London|Belfast)$/.test(tz) ? 'GBP' : tz === 'Asia/Dubai' ? 'AED' : tz === 'Asia/Singapore' ? 'SGD' : tz.startsWith('Australia/') ? 'AUD'
    : /^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns|Montreal)$/.test(tz) ? 'CAD'
    : /^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Anchorage|Indiana\/.+|Kentucky\/.+)|Pacific\/Honolulu)$/.test(tz) ? 'USD' : 'INR';
  country.value = guess;
  render();
}

const video = document.getElementById('wl-video') as HTMLVideoElement | null;
if (video && 'IntersectionObserver' in window && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) { video.pause(); return; }
    if (!video.src) video.src = video.dataset.src ?? '';
    video.play().catch(() => { /* the poster stays */ });
  }, { threshold: 0.3 }).observe(video);
}
