/** Shows the Calendly calendar inside the page. Nothing is loaded from Calendly until showCalendar() is called. */
interface Prefill {
  name?: string;
  email?: string;
  /** a1 = the "Please share anything that will help prepare" question */
  customAnswers?: { a1: string };
}
interface Calendly {
  initInlineWidget(options: { url: string; parentElement: HTMLElement; prefill?: Prefill; resize?: boolean }): void;
}
declare global {
  interface Window {
    Calendly?: Calendly;
  }
}

/** Calendar box markup: <div data-calendar data-url="..."></div>, with a plain link beside it as the fallback. */
export const showCalendar = (box: HTMLElement, prefill: Prefill = {}, onBooked: () => void = () => {}): void => {
  const url = new URL(box.dataset.url as string);
  url.searchParams.set('hide_event_type_details', '1');
  url.searchParams.set('primary_color', '2f7a12');

  window.addEventListener('message', (e) => {
    if (e.origin === 'https://calendly.com' && e.data?.event === 'calendly.event_scheduled') onBooked();
  });
  const script = document.createElement('script');
  script.src = 'https://assets.calendly.com/assets/external/widget.js';
  script.async = true;
  script.onload = () => {
    box.textContent = '';
    window.Calendly?.initInlineWidget({ url: url.href, parentElement: box, prefill, resize: true });
  };
  script.onerror = () => {
    box.textContent = 'The calendar could not load here. Please use the link below.';
    box.classList.add('failed');
  };
  document.head.append(script);
};
