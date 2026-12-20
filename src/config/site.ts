export const SITE_URL = 'https://moonbloomlabs.com';
export const SITE_NAME = 'Moonbloom Labs';
/** Receives "Book a call" mailto links. The contact form recipient is set server-side. */
export const BOOKING_EMAIL = 'info@moonbloomlabs.com';
export const TURNSTILE_SITEKEY = import.meta.env.PUBLIC_TURNSTILE_SITEKEY?.trim() ?? '';
export const CF_ANALYTICS_TOKEN = import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN?.trim() ?? '';
/** Production builds hide copy that is still a [TODO]; PUBLIC_SHOW_TODOS=1 shows it (review builds). */
export const SHOW_TODOS = !import.meta.env.PROD || import.meta.env.PUBLIC_SHOW_TODOS === '1';
/** Renders unpublished blog drafts, always noindex. Review builds only. */
export const SHOW_DRAFTS = import.meta.env.PUBLIC_SHOW_DRAFTS === '1';
/**
 * Google Tag Manager container, production builds only (dev runs send no hits). Consent Mode v2:
 * cookies only after "Allow"; PUBLIC_GTM_ID overrides, an empty value turns tracking off.
 */
export const GTM_ID = import.meta.env.PROD
  ? (import.meta.env.PUBLIC_GTM_ID ?? 'GTM-KVR9LDXZ').trim()
  : '';

/** Founders on the About page; translated role/bio live in about.team.people[key]. */
export const TEAM = [
  {
    key: 'michal',
    name: 'Michal Maxian',
    email: 'michal@moonbloomlabs.com',
    photo: '/team/michal-maxian.webp',
    width: 480,
    height: 600,
    linkedin: 'https://www.linkedin.com/in/mmaxian',
    sameAs: ['https://www.linkedin.com/in/mmaxian', 'https://www.maxian.sk/'],
    knowsAbout: [
      'Cloud architecture',
      'DevOps',
      'Retrieval-augmented generation',
      'AWS',
      'Azure',
      'Kubernetes',
      'Infrastructure as code',
    ],
  },
  {
    key: 'boris',
    name: 'Boris Hnila',
    email: 'boris@moonbloomlabs.com',
    photo: '/team/boris-hnila.webp',
    width: 640,
    height: 800,
    linkedin: 'https://www.linkedin.com/in/boris-hnila-21a734267',
    sameAs: ['https://www.linkedin.com/in/boris-hnila-21a734267'],
    knowsAbout: [
      'Large language models',
      'Prompt engineering',
      'Retrieval-augmented generation',
      'Computer vision',
      'Model Context Protocol',
    ],
  },
] as const;
