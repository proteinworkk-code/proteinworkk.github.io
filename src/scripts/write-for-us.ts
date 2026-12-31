/** Guest article form: saves the pitch to the enquiries Google Sheet, then offers WhatsApp with the same text. */
const form = document.getElementById('write-form') as HTMLFormElement | null;

if (form) {
  const $ = (id: string) => document.getElementById(id) as HTMLElement;
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
  const button = $('wf-submit') as HTMLButtonElement;
  const label = button.textContent ?? '';
  const required = ['name', 'email', 'title', 'idea', 'consent'];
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
    if (button.disabled) return;
    $('wf-failed').hidden = true;
    const val = (n: string) => field(n).value.trim();
    const problems: Record<string, string> = {
      name: val('name') ? '' : 'Enter your name.',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email')) ? '' : 'Enter a valid email address, for example name@example.com.',
      title: val('title') ? '' : 'Enter a title or topic.',
      idea: val('idea').length >= 40 ? '' : 'Tell us a little more, at least a sentence or two.',
      consent: field('consent').checked ? '' : 'Tick this box to send your idea.',
    };
    required.forEach((n) => setError(field(n), problems[n]));
    const first = required.find((n) => problems[n]);
    if (first) { field(first).focus(); return; }
    if (field('_gotcha').value) return; // bot

    const text = ['Hi Proteinworkk, I would like to write for your blog.', `Name: ${val('name')}`, `Email: ${val('email')}`, `I am a: ${val('role')}`, val('link') && `Profile: ${val('link')}`, `Title: ${val('title')}`, `Idea: ${val('idea').slice(0, 1200)}`].filter(Boolean).join('\n');
    ['wf-wa-done', 'wf-wa-failed'].forEach((id) => { ($(id) as HTMLAnchorElement).href = `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`; });
    const body = new URLSearchParams({
      name: val('name'),
      email: val('email'),
      phone: '',
      city: '',
      program: 'Guest article pitch',
      goal: val('title'),
      contact_method: 'Email',
      message: `${val('role')}${val('link') ? ` | ${val('link')}` : ''} | ${val('idea')}`,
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
      $('wf-head').hidden = true;
      $('wf-done').hidden = false;
      $('wf-done').focus();
      window.pwTrack?.('guest_article_pitch');
    } catch {
      $('wf-failed').hidden = false;
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}

export {};
