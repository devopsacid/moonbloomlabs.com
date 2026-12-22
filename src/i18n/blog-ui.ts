import type { Locale } from './routes';

// Blog chrome. Same pattern as the legal draft note: every locale typed, no dictionary import step.
// cs, sk, de, es: [needs native-speaker review]
export const BLOG_UI: Record<
  Locale,
  {
    nav: string;
    title: string;
    description: string;
    h1: string;
    intro: string;
    published: string;
    related: string;
    draft: string;
    /** Topic filter on the index: group label and the "all topics" chip. */
    filter: string;
    all: string;
  }
> = {
  en: {
    nav: 'Blog',
    title: 'Blog: RAG, AI assistants and prototypes | Moonbloom Labs',
    description:
      'Plain answers on RAG, company knowledge, AI assistants and data protection, from the people who build the prototypes.',
    h1: 'Notes from the night garden of ideas',
    intro: 'Plain answers to the questions we hear before a build.',
    published: 'Published',
    related: 'Related service',
    draft: 'Draft, not published',
    filter: 'Show posts on',
    all: 'All topics',
  },
  cs: {
    nav: 'Blog',
    title: 'Blog: RAG, AI asistenti a prototypy | Moonbloom Labs',
    description:
      'Srozumitelné odpovědi o RAG, firemních znalostech, AI asistentech a ochraně dat od lidí, kteří prototypy stavějí.',
    h1: 'Poznámky z noční zahrady nápadů',
    intro: 'Srozumitelné odpovědi na otázky, které slýcháme před stavbou.',
    published: 'Publikováno',
    related: 'Související služba',
    draft: 'Koncept, nepublikováno',
    filter: 'Zobrazit články k tématu',
    all: 'Všechna témata',
  },
  sk: {
    nav: 'Blog',
    title: 'Blog: RAG, AI asistenti a prototypy | Moonbloom Labs',
    description:
      'Zrozumiteľné odpovede o RAG, firemných znalostiach, AI asistentoch a ochrane dát od ľudí, ktorí prototypy stavajú.',
    h1: 'Poznámky z nočnej záhrady nápadov',
    intro: 'Zrozumiteľné odpovede na otázky, ktoré počúvame pred stavbou.',
    published: 'Publikované',
    related: 'Súvisiaca služba',
    draft: 'Koncept, nepublikované',
    filter: 'Zobraziť články k téme',
    all: 'Všetky témy',
  },
  de: {
    nav: 'Blog',
    title: 'Blog: RAG, KI-Assistenten und Prototypen | Moonbloom Labs',
    description:
      'Klare Antworten zu RAG, Unternehmenswissen, KI-Assistenten und Datenschutz, von den Menschen, die die Prototypen bauen.',
    h1: 'Notizen aus dem nächtlichen Ideengarten',
    intro: 'Klare Antworten auf die Fragen, die wir vor einem Build hören.',
    published: 'Veröffentlicht',
    related: 'Passende Leistung',
    draft: 'Entwurf, nicht veröffentlicht',
    filter: 'Beiträge zum Thema',
    all: 'Alle Themen',
  },
  es: {
    nav: 'Blog',
    title: 'Blog: RAG, asistentes de IA y prototipos | Moonbloom Labs',
    description:
      'Respuestas claras sobre RAG, conocimiento de empresa, asistentes de IA y protección de datos, de quienes construyen los prototipos.',
    h1: 'Notas del jardín nocturno de ideas',
    intro: 'Respuestas claras a las preguntas que oímos antes de construir.',
    published: 'Publicado',
    related: 'Servicio relacionado',
    draft: 'Borrador, no publicado',
    filter: 'Artículos sobre',
    all: 'Todos los temas',
  },
};
