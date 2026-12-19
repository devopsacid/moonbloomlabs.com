import type { Locale } from './routes';

// Analytics consent banner. cs, sk, de, es: [needs native-speaker review]
export const CONSENT_UI: Record<
  Locale,
  { label: string; text: string; more: string; accept: string; reject: string; settings: string }
> = {
  en: {
    label: 'Analytics consent',
    text: 'May we measure how this site is used with Google Analytics? It sets cookies only if you allow it.',
    more: 'Privacy policy',
    accept: 'Allow analytics',
    reject: 'Decline',
    settings: 'Cookie settings',
  },
  cs: {
    label: 'Souhlas s analytikou',
    text: 'Smíme měřit, jak se tento web používá, pomocí Google Analytics? Cookies nastaví jen s vaším souhlasem.',
    more: 'Ochrana osobních údajů',
    accept: 'Povolit analytiku',
    reject: 'Odmítnout',
    settings: 'Nastavení cookies',
  },
  sk: {
    label: 'Súhlas s analytikou',
    text: 'Môžeme merať, ako sa tento web používa, pomocou Google Analytics? Cookies nastaví iba s vaším súhlasom.',
    more: 'Ochrana osobných údajov',
    accept: 'Povoliť analytiku',
    reject: 'Odmietnuť',
    settings: 'Nastavenia cookies',
  },
  de: {
    label: 'Einwilligung zur Webanalyse',
    text: 'Dürfen wir mit Google Analytics messen, wie diese Website genutzt wird? Cookies werden nur mit Ihrer Einwilligung gesetzt.',
    more: 'Datenschutzerklärung',
    accept: 'Analyse erlauben',
    reject: 'Ablehnen',
    settings: 'Cookie-Einstellungen',
  },
  es: {
    label: 'Consentimiento de analítica',
    text: '¿Podemos medir cómo se usa este sitio con Google Analytics? Solo instala cookies si usted lo permite.',
    more: 'Política de privacidad',
    accept: 'Permitir analítica',
    reject: 'Rechazar',
    settings: 'Configuración de cookies',
  },
};
