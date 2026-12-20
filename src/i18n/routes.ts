// Central, typed route map. Pure data (no Astro imports) so astro.config.ts can use it too.
export const LOCALES = ['en', 'cs', 'sk', 'de', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<
  Locale,
  { name: string; ogLocale: string; short: string; formatLang: string }
> = {
  en: { name: 'English', ogLocale: 'en_US', short: 'EN', formatLang: 'en' },
  cs: { name: 'Čeština', ogLocale: 'cs_CZ', short: 'CS', formatLang: 'cs' },
  sk: { name: 'Slovenčina', ogLocale: 'sk_SK', short: 'SK', formatLang: 'sk' },
  de: { name: 'Deutsch', ogLocale: 'de_DE', short: 'DE', formatLang: 'de' },
  es: { name: 'Español', ogLocale: 'es_ES', short: 'ES', formatLang: 'es' },
};

export const PAGE_KEYS = [
  'home',
  'services',
  'about',
  'contact',
  'thanks',
  'privacy',
  'imprint',
] as const;
export type PageKey = (typeof PAGE_KEYS)[number];

export const PAGE_PATHS: Record<PageKey, Record<Locale, string>> = {
  home: { en: '/', cs: '/cs/', sk: '/sk/', de: '/de/', es: '/es/' },
  services: {
    en: '/services/',
    cs: '/cs/sluzby/',
    sk: '/sk/sluzby/',
    de: '/de/leistungen/',
    es: '/es/servicios/',
  },
  about: {
    en: '/about/',
    cs: '/cs/o-nas/',
    sk: '/sk/o-nas/',
    de: '/de/ueber-uns/',
    es: '/es/sobre-nosotros/',
  },
  contact: {
    en: '/contact/',
    cs: '/cs/kontakt/',
    sk: '/sk/kontakt/',
    de: '/de/kontakt/',
    es: '/es/contacto/',
  },
  thanks: {
    en: '/thanks/',
    cs: '/cs/dekujeme/',
    sk: '/sk/dakujeme/',
    de: '/de/danke/',
    es: '/es/gracias/',
  },
  privacy: {
    en: '/privacy/',
    cs: '/cs/ochrana-osobnich-udaju/',
    sk: '/sk/ochrana-osobnych-udajov/',
    de: '/de/datenschutz/',
    es: '/es/privacidad/',
  },
  imprint: {
    en: '/imprint/',
    cs: '/cs/provozovatel/',
    sk: '/sk/prevadzkovatel/',
    de: '/de/impressum/',
    es: '/es/aviso-legal/',
  },
};

/** Service id (dictionary key suffix) with localized, ASCII-only slugs. */
export const SERVICE_KEYS = [
  'rag_ai_search',
  'knowledge_management',
  'chatbots_ai_assistants',
  'gamification',
  'ai_integration',
  'devops_cloud',
] as const;
export type ServiceKey = (typeof SERVICE_KEYS)[number];

export const SERVICE_SLUGS: Record<ServiceKey, Record<Locale, string>> = {
  rag_ai_search: {
    en: 'rag-ai-search',
    cs: 'rag-ai-vyhledavani',
    sk: 'rag-ai-vyhladavanie',
    de: 'rag-ki-suche',
    es: 'rag-busqueda-ia',
  },
  knowledge_management: {
    en: 'knowledge-management',
    cs: 'sprava-znalosti',
    sk: 'sprava-znalosti',
    de: 'wissensmanagement',
    es: 'gestion-del-conocimiento',
  },
  chatbots_ai_assistants: {
    en: 'chatbots-ai-assistants',
    cs: 'chatboty-ai-asistenti',
    sk: 'chatboty-ai-asistenti',
    de: 'chatbots-ki-assistenten',
    es: 'chatbots-asistentes-ia',
  },
  gamification: {
    en: 'gamification',
    cs: 'gamifikace',
    sk: 'gamifikacia',
    de: 'gamification',
    es: 'gamificacion',
  },
  ai_integration: {
    en: 'ai-integration',
    cs: 'integrace-ai',
    sk: 'ai-integracia',
    de: 'ki-integration',
    es: 'integracion-ia',
  },
  devops_cloud: {
    en: 'devops-cloud',
    cs: 'devops-cloud',
    sk: 'devops-cloud',
    de: 'devops-cloud',
    es: 'devops-cloud',
  },
};

export function pagePath(locale: Locale, key: PageKey): string {
  return PAGE_PATHS[key][locale];
}
export function servicePath(locale: Locale, key: ServiceKey): string {
  return `${PAGE_PATHS.services[locale]}${SERVICE_SLUGS[key][locale]}/`;
}

/** Blog index per locale; post paths are BLOG_PATHS[locale] + slug (see src/lib/blog.ts). */
export const BLOG_PATHS: Record<Locale, string> = {
  en: '/blog/',
  cs: '/cs/blog/',
  sk: '/sk/blog/',
  de: '/de/blog/',
  es: '/es/blog/',
};

/** Projects page; only the locales whose copy exists in src/i18n/work.ts. */
export const WORK_PATHS: Partial<Record<Locale, string>> = {
  en: '/work/',
  cs: '/cs/projekty/',
  sk: '/sk/projekty/',
};

/** What a page is, independent of language. Used for alternates and the language switcher. */
export type PageRef =
  | { kind: 'page'; key: PageKey }
  | { kind: 'service'; key: ServiceKey }
  | { kind: 'notFound' }
  /** Projects page, in the locales of WORK_PATHS. */
  | { kind: 'work' }
  /** Blog index; `locales` = those with at least one post. */
  | { kind: 'blog'; locales: readonly Locale[] }
  /** One post; `paths` holds only the translations that exist. */
  | { kind: 'post'; key: string; paths: Partial<Record<Locale, string>> };

/** Locales a page exists in (blog pages are not translated into every locale). */
export function refLocales(ref: PageRef, active: readonly Locale[]): Locale[] {
  if (ref.kind === 'blog') return active.filter((l) => ref.locales.includes(l));
  if (ref.kind === 'post') return active.filter((l) => l in ref.paths);
  if (ref.kind === 'work') return active.filter((l) => l in WORK_PATHS);
  return [...active];
}

export function refPath(locale: Locale, ref: PageRef): string {
  if (ref.kind === 'page') return pagePath(locale, ref.key);
  if (ref.kind === 'service') return servicePath(locale, ref.key);
  // A blog page missing in this locale falls back to that locale's home.
  if (ref.kind === 'blog')
    return ref.locales.includes(locale) ? BLOG_PATHS[locale] : pagePath(locale, 'home');
  if (ref.kind === 'post') return ref.paths[locale] ?? pagePath(locale, 'home');
  if (ref.kind === 'work') return WORK_PATHS[locale] ?? pagePath(locale, 'home');
  return '/404.html';
}

/** Every concrete page of the site, for getStaticPaths, sitemap and OG generation. */
export function allPages(
  locales: readonly Locale[],
): { locale: Locale; ref: PageRef; path: string }[] {
  const out: { locale: Locale; ref: PageRef; path: string }[] = [];
  for (const locale of locales) {
    for (const key of PAGE_KEYS) {
      out.push({ locale, ref: { kind: 'page', key }, path: pagePath(locale, key) });
    }
    for (const key of SERVICE_KEYS) {
      out.push({ locale, ref: { kind: 'service', key }, path: servicePath(locale, key) });
    }
  }
  return out;
}

/** The Projects page in every given locale that has one. */
export function workPages(
  locales: readonly Locale[],
): { locale: Locale; ref: PageRef; path: string }[] {
  return locales.flatMap((locale) => {
    const path = WORK_PATHS[locale];
    return path ? [{ locale, ref: { kind: 'work' } as PageRef, path }] : [];
  });
}

export const NOINDEX_PAGES: readonly PageKey[] = ['thanks'];
