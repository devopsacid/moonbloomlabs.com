/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_TURNSTILE_SITEKEY?: string;
  readonly PUBLIC_CF_ANALYTICS_TOKEN?: string;
  readonly PUBLIC_ENABLE_ALL_LOCALES?: string;
  readonly PUBLIC_SHOW_TODOS?: string;
  readonly PUBLIC_SHOW_DRAFTS?: string;
  readonly PUBLIC_GTM_ID?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
