// Blog posts: src/blog/<locale>/<slug>.md with a flat YAML frontmatter. Plain fs (no Astro APIs),
// so astro.config.ts can list the same pages for the sitemap.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import {
  LOCALES,
  BLOG_PATHS,
  SERVICE_KEYS,
  type Locale,
  type PageRef,
  type ServiceKey,
} from '../i18n/routes';

export interface Post {
  locale: Locale;
  slug: string;
  key: string;
  title: string;
  description: string;
  date: string;
  service?: ServiceKey | undefined;
  draft: boolean;
  path: string;
}

const DIR = join(process.cwd(), 'src/blog');

function parse(locale: Locale, file: string): Post {
  const src = readFileSync(join(DIR, locale, file), 'utf8');
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(src);
  if (!m) throw new Error(`src/blog/${locale}/${file}: missing frontmatter`);
  const fm: Record<string, string> = {};
  for (const line of m[1]!.split('\n')) {
    const kv = /^(\w+):\s*(.*)$/.exec(line);
    if (kv) fm[kv[1]!] = kv[2]!.replace(/^(["'])(.*)\1$/, '$2');
  }
  for (const k of ['title', 'description', 'date', 'key'])
    if (!fm[k]) throw new Error(`src/blog/${locale}/${file}: frontmatter "${k}" missing`);
  if (fm.service && !(SERVICE_KEYS as readonly string[]).includes(fm.service))
    throw new Error(`src/blog/${locale}/${file}: unknown service "${fm.service}"`);
  const slug = file.replace(/\.md$/, '');
  const draft = fm.draft !== 'false';
  // A published post must not carry a [TODO]: markdown bypasses the visible-TODO markup and the deploy gate.
  if (!draft && m[2]!.includes('[TODO'))
    throw new Error(`src/blog/${locale}/${file}: published post still contains a [TODO]`);
  return {
    locale,
    slug,
    key: fm.key!,
    title: fm.title!,
    description: fm.description!,
    date: fm.date!,
    service: fm.service as ServiceKey | undefined,
    draft,
    path: `${BLOG_PATHS[locale]}${slug}/`,
  };
}

/** Posts in the given locales, newest first. Drafts only when asked (review builds). */
export function posts(locales: readonly Locale[], drafts: boolean): Post[] {
  return locales
    .filter((l) => existsSync(join(DIR, l)))
    .flatMap((l) =>
      readdirSync(join(DIR, l))
        .filter((f) => f.endsWith('.md'))
        .map((f) => parse(l, f)),
    )
    .filter((p) => drafts || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

/** Blog index + post pages, in the same shape as allPages(). Nothing when there are no posts. */
export function blogPages(
  locales: readonly Locale[],
  drafts: boolean,
): { locale: Locale; ref: PageRef; path: string }[] {
  const all = posts(locales, drafts);
  const withPosts = LOCALES.filter((l) => all.some((p) => p.locale === l));
  const index = withPosts.map((locale) => ({
    locale,
    ref: { kind: 'blog', locales: withPosts } as PageRef,
    path: BLOG_PATHS[locale],
  }));
  const items = all.map((p) => {
    const paths: Partial<Record<Locale, string>> = {};
    for (const t of all.filter((o) => o.key === p.key)) paths[t.locale] = t.path;
    return { locale: p.locale, ref: { kind: 'post', key: p.key, paths } as PageRef, path: p.path };
  });
  return [...index, ...items];
}
