/**
 * Ebook download form. Saves the lead to the same Google Sheet as the enquiry form, then starts the download.
 * The download is released only after the server confirms the details were saved.
 */
const form = document.getElementById('ebook-form') as HTMLFormElement | null;

if (form) {
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
  const button = $<HTMLButtonElement>('eb-submit');
  const label = button.textContent ?? '';
  const done = $('eb-done');
  const failed = $('eb-failed');
  const required = ['name', 'email', 'phone', 'consent'];

  const setError = (el: HTMLElement, message: string) => {
    const box = $(`${el.id}-error`);
    if (message) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
    box.textContent = message;
    box.hidden = !message;
  };

  const validate = () => {
    const digits = field('phone').value.replace(/\D/g, '');
    const problems: Record<string, string> = {
      name: field('name').value.trim() ? '' : 'Enter your name.',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(field('email').value.trim()) ? '' : 'Enter a valid email address, for example name@example.com.',
      phone: digits.length >= 8 && digits.length <= 15 && !/[^\d+()\-\s.]/.test(field('phone').value) ? '' : 'Enter your WhatsApp number with the country code, for example +91 98765 43210.',
      consent: field('consent').checked ? '' : 'Tick this box so we can send you the ebook.',
    };
    required.forEach((n) => setError(field(n), problems[n]));
    return required.filter((n) => problems[n]);
  };

  required.forEach((n) => ['input', 'change'].forEach((ev) => field(n).addEventListener(ev, () => setError(field(n), ''))));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    failed.hidden = true;
    const bad = validate();
    if (bad.length) {
      field(bad[0]).focus();
      return;
    }
    if (field('_gotcha').value) return; // bot

    const title = form.dataset.title ?? '';
    const whatsapp = field('wa_ok').checked;
    const goal = (form.elements.namedItem('goal') as HTMLSelectElement).value;
    const body = new URLSearchParams({
      name: field('name').value.trim(),
      email: field('email').value.trim(),
      phone: field('phone').value.trim(),
      goal,
      program: `Free ebook: ${title}`,
      contact_method: whatsapp ? 'WhatsApp' : 'Email',
      message: `Downloaded the free ebook "${title}". OK to message on WhatsApp: ${whatsapp ? 'Yes' : 'No'}.`,
      page: window.location.pathname,
      _gotcha: '',
    });

    button.disabled = true;
    button.textContent = 'Getting your ebook…';
    try {
      const response = await fetch(form.dataset.endpoint ?? '', { method: 'POST', body, headers: { Accept: 'application/json' }, redirect: 'follow' });
      const json = (await response.json().catch(() => null)) as { ok?: boolean } | null;
      if (!response.ok || json?.ok !== true) throw new Error('not saved');
      form.hidden = true;
      $('eb-head').hidden = true;
      done.hidden = false;
      done.focus();
      window.pwTrack?.('ebook_download', { ebook: title, goal });
      $<HTMLAnchorElement>('eb-file').click();
    } catch {
      failed.hidden = false;
      failed.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}

export {};
