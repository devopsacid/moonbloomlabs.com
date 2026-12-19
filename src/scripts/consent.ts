// Google Consent Mode v2 + GTM, CSP-safe (no inline script). Loaded only when GTM_ID is set.
// Advanced mode: GTM loads at once with everything denied (cookieless pings only); analytics
// storage is granted only after an explicit "Allow". Ads signals stay denied: no ads run here.
type Choice = 'granted' | 'denied';
const KEY = 'mb-consent';
const w = window as unknown as { dataLayer: unknown[] };
w.dataLayer = w.dataLayer || [];
// gtag() must push the `arguments` object itself, not an array: GTM tells commands apart by it.
function gtag(..._args: unknown[]): void {
  // eslint-disable-next-line prefer-rest-params
  w.dataLayer.push(arguments);
}
const push = (o: Record<string, unknown>) => w.dataLayer.push(o);

const read = (): Choice | null => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
};

gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500,
});
const stored = read();
if (stored === 'granted') gtag('consent', 'update', { analytics_storage: 'granted' });

const banner = document.querySelector<HTMLElement>('[data-consent]');
const id = banner?.dataset.gtm;
if (id) {
  push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.append(s);
}

function decide(choice: Choice): void {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    /* private mode: ask again next visit */
  }
  gtag('consent', 'update', { analytics_storage: choice });
  push({ event: 'consent_update', consent: choice });
  if (banner) banner.hidden = true;
}

if (banner) {
  if (!stored) banner.hidden = false;
  banner.querySelector('[data-consent-accept]')?.addEventListener('click', () => decide('granted'));
  banner.querySelector('[data-consent-reject]')?.addEventListener('click', () => decide('denied'));
}
for (const b of document.querySelectorAll<HTMLElement>('[data-consent-open]')) {
  b.addEventListener('click', () => {
    if (!banner) return;
    banner.hidden = false;
    banner.querySelector<HTMLElement>('[data-consent-accept]')?.focus();
  });
}

// --- Events for GTM (GA4 enhanced measurement covers page views, scroll, outbound links) ---
const text = (el: Element) => (el.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 100);
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest('a');
  if (!a) return;
  const href = a.getAttribute('href') ?? '';
  if (href.startsWith('mailto:')) push({ event: 'contact_email_click' });
  else if (a.closest('.lang-list') && a.hreflang)
    push({ event: 'language_switch', language: a.hreflang });
  else if (a.classList.contains('btn'))
    push({
      event: 'cta_click',
      cta_text: text(a),
      cta_id: a.dataset.testid ?? '',
      link_url: href,
    });
});
for (const d of document.querySelectorAll<HTMLDetailsElement>('.faq details')) {
  d.addEventListener('toggle', () => {
    if (d.open) push({ event: 'faq_open', question: text(d.querySelector('summary') ?? d) });
  });
}
