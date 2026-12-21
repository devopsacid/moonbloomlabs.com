// Projects page copy and data. Same pattern as blog-ui.ts: typed per locale, only the locales in
// WORK_PATHS (src/i18n/routes.ts). Facts only from the projects' own public pages and READMEs.
// cs: [needs native-speaker review]
// onetime entry, builtPoints, labels.index, the Chronos lines and the Agent Kováč entry (2026-12-21):
// sk and cs [need native-speaker review]

export type WorkLocale = 'en' | 'sk' | 'cs';

/** Display order; also the HTML anchor ids on the Projects page. */
export const WORK_IDS = [
  'sentinel',
  'stubarag',
  'chronos',
  'language-analytics',
  'onetime',
] as const;
export type WorkId = (typeof WORK_IDS)[number];

export const WORK_PROJECTS: Record<
  WorkId,
  {
    url: string;
    repo?: string;
    image?: { src: string; width: number; height: number };
    stack: string[];
    /** Emblem: a name from src/components/art/Icon.astro. */
    icon: 'glossary' | 'orbit' | 'chatbots_ai_assistants' | 'hours' | 'key';
    /** Blog post `key` that explains the problem behind the project, when there is one. */
    blogKey?: string;
    /** Built in-house at Moonbloom Labs (vs. built by the team behind Moonbloom Labs). */
    inhouse: boolean;
  }
> = {
  stubarag: {
    url: 'https://agentkovac.sk/',
    image: { src: '/work/agent-kovac.webp', width: 1200, height: 750 },
    stack: [
      'OpenAI (GPT-5.1)',
      'RAG',
      'LightRAG',
      'Knowledge graph',
      'Vector search',
      'Graph database (MongoDB)',
      'LangGraph',
      'LangChain',
      'MCP',
      'FastAPI',
      'Redis semantic cache',
      'Langfuse',
      'Vue',
      'Keycloak (SSO)',
      'Kubernetes',
    ],
    icon: 'chatbots_ai_assistants',
    blogKey: 'university-ai-assistant',
    inhouse: false,
  },
  'language-analytics': {
    url: 'https://devopsacid.github.io/language-analytics/',
    repo: 'https://github.com/devopsacid/language-analytics',
    image: { src: '/work/language-analytics.webp', width: 1200, height: 750 },
    stack: [
      'OpenAI',
      'RAG',
      'Vector search',
      'Web and document scraping',
      'Data analysis',
      'FastAPI',
      'LangGraph',
      'MongoDB',
      'Redis + Dramatiq',
      'Stanza (Slovak NLP)',
      'Tesseract OCR',
      'React + TypeScript',
      'Vite',
      'Tailwind',
      'TanStack Query',
      'Recharts',
    ],
    icon: 'glossary',
    blogKey: 'measuring-terminology-extraction',
    inhouse: true,
  },
  sentinel: {
    url: 'https://sentinelassistant.com/',
    image: { src: '/work/sentinel.webp', width: 1200, height: 590 },
    stack: ['Copernicus Sentinel-1/2/3/5P', 'ERA5'],
    icon: 'orbit',
    blogKey: 'satellite-data-without-gis',
    inhouse: false,
  },
  chronos: {
    url: 'https://devopsacid.github.io/chronos/',
    image: { src: '/work/chronos.webp', width: 1200, height: 750 },
    stack: ['FastAPI', 'PostgreSQL', 'Redis', 'Keycloak (OIDC)', 'Vue 3 PWA', 'MCP'],
    icon: 'hours',
    blogKey: 'time-tracking-research-teams',
    inhouse: false,
  },
  // Facts from the project's README (github.com/devopsacid/onetime) and its live page only.
  onetime: {
    url: 'https://onetimepass.pages.dev/',
    repo: 'https://github.com/devopsacid/onetime',
    image: { src: '/work/onetime.webp', width: 1200, height: 750 },
    stack: [
      'TypeScript',
      'Web Crypto (AES-256-GCM)',
      'Cloudflare Pages Functions',
      'Cloudflare D1',
      'Node.js CLI',
    ],
    icon: 'key',
    inhouse: false,
  },
};

interface ProjectCopy {
  name: string;
  /** Overrides role_team / role_inhouse for this project. */
  role?: string;
  tagline: string;
  problem: string;
  /** Lead sentence of the "What we built" box. */
  built: string;
  /** Short points shown as a list under `built`. */
  builtPoints?: string[];
  outcome: string;
  partner?: string;
  alt?: string;
}

export interface WorkUi {
  nav: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  role_team: string;
  role_inhouse: string;
  labels: {
    role: string;
    partner: string;
    stack: string;
    link: string;
    repo: string;
    read_more: string;
    /** Accessible name of the project index under the intro. */
    index: string;
    problem: string;
    built: string;
    outcome: string;
  };
  research: { title: string; intro: string; authors: string; paper: string; status: string };
  projects: Record<WorkId, ProjectCopy>;
  home: { all_link: string };
}

const PAPER =
  'Measuring the Quality of Monolingual Automatic Terminology Extraction. A comparative case study of prompt assistance and a hybrid terminology workflow';
const AUTHORS = 'Jozef Štefčík, Filip Kalaš, Michal Maxian, Boris Hnila';

export const WORK_UI: Record<WorkLocale, WorkUi> = {
  sk: {
    nav: 'Projekty',
    title: 'Projekty a výskum | Moonbloom Labs',
    description:
      'AI asistent pre STU, analýza terminológie s EUBA, satelitné dáta bez GIS, evidencia času a jednorazové odkazy na heslá. Projekty, za ktorými stojí tím Moonbloom Labs.',
    h1: 'Nápady, ktoré už rozkvitli',
    intro:
      'Päť projektov, na ktorých si môžete overiť, ako pracujeme. Každý má verejnú stránku a pri každom píšeme, akú úlohu v ňom mal náš tím.',
    role_team: 'Za projektom stojí tím Moonbloom Labs',
    role_inhouse: 'Vznikol v Moonbloom Labs v spolupráci s EUBA',
    labels: {
      role: 'Naša úloha',
      partner: 'Partner',
      stack: 'Technológie',
      link: 'Pozrieť projekt',
      repo: 'Zdrojový kód',
      read_more: 'Prečítajte si viac o probléme, ktorý rieši',
      index: 'Projekty na tejto stránke',
      problem: 'Problém',
      built: 'Čo sme postavili',
      outcome: 'Kde je dnes',
    },
    research: {
      title: 'Výskum',
      intro:
        'Z práce na projekte language-analytics vznikol vedecký článok o tom, ako merať kvalitu automatickej extrakcie terminológie.',
      authors: AUTHORS,
      paper: PAPER,
      status: 'Odoslaný do recenzného konania.',
    },
    projects: {
      stubarag: {
        name: 'Agent Kováč (STU AI Platform)',
        role: 'Mentoring a vedenie tímu na univerzite',
        tagline:
          'AI asistent, ktorý odpovedá študentom aj zamestnancom z webu a dokumentov ich školy, s odkazom na zdroj.',
        problem:
          'Študijné oddelenia odpovedajú e-mailom aj telefonicky stále na tie isté otázky, najmä na začiatku semestra. Odpovede sú roztrúsené po weboch, v PDF dokumentoch (aj naskenovaných) a v interných smerniciach a často nie je jasné, odkiaľ odpoveď pochádza a či platí pre vašu fakultu.',
        built:
          'Grafovú RAG platformu, ktorá zo schválených univerzitných zdrojov postaví znalostný graf a odpovedá z neho, vždy s odkazom na zdroj.',
        builtPoints: [
          'Dokumenty (PDF, DOCX, skeny), FAQ a povolené webové stránky spracuje LightRAG, ktorý pomocou modelov OpenAI z nich vytiahne entity a vzťahy do znalostného grafu. Web pravidelne prechádza znova.',
          'Každá odpoveď spája vektorové vyhľadávanie s vyhľadávaním v grafe, zobrazuje sa priebežne a odkazuje na dokumenty, z ktorých vychádza. Sémantická cache v Redise odpovedá na opakované otázky rýchlejšie.',
          'Verejné znalosti pre študentov, interné len pre prihlásených zamestnancov, cez univerzitné jednotné prihlásenie (Keycloak) a roly.',
          'MCP nástroje pre rozvrhy, jedálne lístky, študentský kalendár a navigáciu po budove medzi miestnosťami.',
          'Akčné karty: asistent navrhne zmenu v kalendári alebo v profile a študent ju potvrdí skôr, než sa čokoľvek zmení.',
          'Administrácia obsahu, prehľad konverzácií, hodnotenia od používateľov a správy o kvalite v porovnaní s overenými odpoveďami, s každým krokom zaznamenaným v Langfuse.',
          'Chat vo webovej aplikácii aj v Discorde, po slovensky, anglicky a ukrajinsky.',
        ],
        outcome:
          'Je v prevádzke na Slovenskej technickej univerzite v Bratislave, na univerzitnej úrovni aj na fakultách FEI, FAD a SvF: štyri nasadenia na jednej platforme, ktoré používa viac ako 15 000 študentov a zamestnancov.',
        partner:
          'STU (Slovenská technická univerzita v Bratislave): univerzitná úroveň a fakulty FEI, FAD a SvF',
        alt: 'Úvodná stránka Agenta Kováča: nadpis „AI asistent pre školy, ktorý odpovedá z vašich materiálov“ a odpoveď v chate s odkazom na študijný poriadok a návody pre študentov',
      },
      'language-analytics': {
        name: 'language-analytics',
        tagline:
          'Výskum slovenského odborného jazyka: terminológia z dokumentov, dohľadateľná až po stranu.',
        problem:
          'Glosár odborných termínov sa zvyčajne skladá ručne a pri každom termíne je ťažké overiť, odkiaľ pochádza a či je správny.',
        built:
          'Výskumnú aplikáciu, ktorá číta slovenské odborné dokumenty, nachádza v nich terminológiu a buduje schválený glosár.',
        builtPoints: [
          'Dokumenty získava nahraním aj scrapovaním webu a dokumentov a číta PDF, DOCX, DOC, XLSX, HTML aj skeny cez OCR.',
          'Kandidátov na termíny najprv ohodnotí slovenská NLP (Stanza) a štatistika; až potom model OpenAI roztriedi užší výber a napíše definície, anglické ekvivalenty a poddomény.',
          'Každý termín odkazuje na dokument, stranu a presný rozsah znakov a recenzent ho schváli, upraví alebo zlúči.',
          'Hybridné vyhľadávanie spája vektorové vyhľadávanie nad embeddingmi s fulltextovým.',
          'RAG chatový asistent odpovedá z dokumentov a cituje ich.',
          'Analýza dát: prehľad metrík korpusu a terminológie, s kvalitou meranou voči zmrazeným zlatým datasetom.',
          'Frontend: jednostránková aplikácia v Reacte a TypeScripte (Vite, Tailwind, TanStack Query, Recharts) na nahrávanie, prehliadanie termínov, frontu na recenziu, vyhľadávanie, asistenta a analytiku, nad backendom vo FastAPI.',
        ],
        outcome:
          'Repozitár obsahuje 193 zdrojových súborov v šiestich doménach a z práce vznikol vedecký článok o meraní extrakcie terminológie v slovenčine, ktorý je v recenznom konaní. Projekt je verejný vrátane zdrojového kódu.',
        partner: 'EUBA (Ekonomická univerzita v Bratislave)',
        alt: 'Úvodná stránka language-analytics: úryvok zákona so zvýrazneným termínom a schválený záznam glosára s odkazom na stranu a rozsah znakov',
      },
      sentinel: {
        name: 'Sentinel Assistant',
        tagline: 'Satelitné odpovede pre polia, lesy a mestá bez GIS softvéru.',
        problem:
          'Dáta z programu Copernicus sú zadarmo, ale ich analýza vyžaduje GIS nástroje a znalosti diaľkového prieskumu Zeme, ktoré väčšina firiem a samospráv nemá.',
        built:
          'Asistenta, ktorému položíte otázku bežnou rečou. Vyberie vhodné satelitné snímky (Sentinel-1, 2, 3, 5P) a klimatické dáta ERA5, spustí analýzu a výsledok ukáže na mape, v grafe alebo v PDF správe.',
        outcome:
          'Je verejne dostupný na sentinelassistant.com a pokrýva Česko, Slovensko a pohraničné oblasti.',
        alt: 'Úvodná stránka Sentinel Assistant: mapa s vrstvou vegetácie (NDVI) a otázka položená bežnou rečou',
      },
      chronos: {
        name: 'Chronos',
        tagline: 'Inteligentná evidencia práce a času pre projektové tímy.',
        problem:
          'Projektové tímy musia vykazovať hodiny na projekty, no tabuľky sa zaokrúhľujú, dopĺňajú spätne a na konci mesiaca sa ťažko kontrolujú.',
        built: 'Webovú aplikáciu, v ktorej sa čas zapisuje ako rozsah od–do k úlohe.',
        builtPoints: [
          'Mesiac sa odovzdáva jedným krokom.',
          'Hodiny sa dajú exportovať do CSV alebo XLSX.',
          'Prepojenie s GitHubom, kalendárom a e-mailom, notifikácie cez Discord.',
          'Pripomienky a auditný záznam.',
          'Bezpečný prístup pre AI asistenta cez MCP s osobnými tokenmi.',
        ],
        outcome: 'Je dostupný v slovenčine, angličtine a ukrajinčine.',
        alt: 'Úvodná stránka Chronos: nadpis „Know where your working hours go“ a časová os so záznamami práce',
      },
      onetime: {
        name: 'onetime',
        tagline: 'Heslo alebo malý súbor pošlete odkazom, ktorý funguje iba raz.',
        problem:
          'Heslá a tokeny sa posielajú cez chat alebo e-mail a zostávajú tam čitateľné v histórii dlho po tom, čo ich niekto potreboval.',
        built:
          'Stránku, ktorá tajomstvo zašifruje v prehliadači a vráti odkaz, ktorý sa dá otvoriť iba raz. Bez účtov.',
        builtPoints: [
          'Šifrovanie AES-256-GCM. Kľúč je v časti odkazu za znakom #, ktorú prehliadače na server neposielajú.',
          'Voliteľná prístupová fráza s jedným pokusom.',
          'Server vydá zašifrované dáta a zmaže ich v jednom atomickom kroku.',
          'Neotvorený text vyprší po 1 hodine, 1 dni alebo 7 dňoch, súbor po 1 hodine.',
          'Krátke odkazy s kódom, ktorý sa dá prečítať nahlas, a generátor hesiel, tokenov a UUID.',
          'Klient pre príkazový riadok v jednom súbore pre Node, kompatibilný s webovou stránkou.',
        ],
        outcome:
          'Beží na onetimepass.pages.dev a dá sa prevádzkovať aj na vlastnom serveri. Aplikácia nenastavuje cookies, neukladá IP adresy a nenačítava nič z iných stránok. Zdrojový kód je verejný.',
        alt: 'Úvodná stránka onetime: nadpis „Share a secret with a link that works once“ a formulár na vloženie tajomstva',
      },
    },
    home: {
      all_link: 'Všetky projekty a výskum',
    },
  },
  en: {
    nav: 'Projects',
    title: 'Projects and research | Moonbloom Labs',
    description:
      'An AI assistant for STU, terminology analysis with EUBA, satellite data without GIS, time tracking and one-time links for secrets. Projects built by the Moonbloom Labs team.',
    h1: 'Ideas that have bloomed',
    intro:
      'Five projects you can check for yourself. Each one has a public page, and we say plainly what our team did.',
    role_team: 'Built by the Moonbloom Labs team',
    role_inhouse: 'Developed in-house at Moonbloom Labs in collaboration with EUBA',
    labels: {
      role: 'Our role',
      partner: 'Partner',
      stack: 'Technology',
      link: 'See the project',
      repo: 'Source code',
      read_more: 'Read more about the problem it solves',
      index: 'Projects on this page',
      problem: 'The problem',
      built: 'What we built',
      outcome: 'Where it is today',
    },
    research: {
      title: 'Research',
      intro:
        'Our work on language-analytics led to a research paper on how to measure the quality of automatic terminology extraction.',
      authors: AUTHORS,
      paper: PAPER,
      status: 'Submitted, under peer review.',
    },
    projects: {
      stubarag: {
        name: 'Agent Kováč (STU AI Platform)',
        role: 'Mentoring and leading the university team',
        tagline:
          'An AI assistant that answers students and staff from their school’s own web pages and documents, with a link to the source.',
        problem:
          'Study offices answer the same questions by email and phone again and again, above all at the start of a semester. The answers are scattered across web pages, PDFs (some of them scanned) and internal regulations, and it is often unclear where an answer comes from and whether it applies to your faculty.',
        built:
          'A graph RAG platform that turns approved university sources into a knowledge graph and answers from it, always citing the source.',
        builtPoints: [
          'Documents (PDF, DOCX, scans), FAQs and allowlisted web pages are ingested into LightRAG, which uses OpenAI models to extract entities and relations into a knowledge graph. The web is re-crawled on a schedule.',
          'Each answer combines vector search with graph lookups, streams in as it is written and links to the documents it relies on. A Redis semantic cache answers repeated questions faster.',
          'Public knowledge for students, internal knowledge only for signed-in staff, through university single sign-on (Keycloak) and roles.',
          'MCP tools for timetables, canteen menus, the student calendar and indoor navigation between rooms.',
          'Action cards: the assistant proposes a change to the calendar or profile, and the student confirms it before anything changes.',
          'An admin panel for content, conversation review, user ratings and quality reports against verified answers, with every step traced in Langfuse.',
          'Chat in a web app and on Discord, in Slovak, English and Ukrainian.',
        ],
        outcome:
          'It runs at the Slovak University of Technology in Bratislava, university-wide and at the FEI, FAD and SvF faculties: four deployments on one platform, used by more than 15,000 students and staff.',
        partner:
          'STU (Slovak University of Technology in Bratislava): university-wide and the FEI, FAD and SvF faculties',
        alt: 'Agent Kováč home page: the heading “AI assistant for schools that answers from your materials” and a chat answer that cites the study regulations and the school’s student guides',
      },
      'language-analytics': {
        name: 'language-analytics',
        tagline:
          'Research on Slovak professional language: terminology from documents, traceable to the page.',
        problem:
          'A glossary of technical terms is usually put together by hand, and for each term it is hard to check where it came from and whether it is right.',
        built:
          'A research application that reads Slovak professional documents, finds their terminology and builds an approved glossary.',
        builtPoints: [
          'Collects documents by upload and by web and document scraping, and reads PDF, DOCX, DOC, XLSX, HTML and scans through OCR.',
          'Scores term candidates with Slovak NLP (Stanza) and statistics first; only then does an OpenAI model classify the shortlist and write definitions, English equivalents and subdomains.',
          'Every term links to its document, page and exact character range, and a reviewer approves, edits or merges it.',
          'Hybrid search combines vector search over embeddings with full-text search.',
          'A RAG chat assistant answers from the documents and cites them.',
          'Data analysis: a dashboard of corpus and terminology metrics, with quality measured against frozen gold datasets.',
          'Frontend: a React and TypeScript single-page app (Vite, Tailwind, TanStack Query, Recharts) for upload, term browsing, the review queue, search, the assistant and analytics, on a FastAPI backend.',
        ],
        outcome:
          'Its repository includes 193 source files in six domains, and the work led to a research paper on measuring terminology extraction in Slovak, now under peer review. The project is public, source code included.',
        partner: 'EUBA (Bratislava University of Economics and Business)',
        alt: 'language-analytics home page: a passage of Slovak law with a highlighted term and an approved glossary entry citing the page and character range',
      },
      sentinel: {
        name: 'Sentinel Assistant',
        tagline: 'Satellite answers for fields, forests and towns, without GIS software.',
        problem:
          'Copernicus data is free, but analysing it takes GIS tools and remote-sensing skills that most companies and municipalities do not have.',
        built:
          'An assistant you ask in plain language. It picks suitable satellite images (Sentinel-1, 2, 3, 5P) and ERA5 climate data, runs the analysis and shows the result on a map, in a chart or in a PDF report.',
        outcome:
          'It is publicly available at sentinelassistant.com and covers Czechia, Slovakia and the border regions.',
        alt: 'Sentinel Assistant home page: a map with a vegetation (NDVI) layer and a question asked in plain language',
      },
      chronos: {
        name: 'Chronos',
        tagline: 'Smart work and time tracking for project teams.',
        problem:
          'Project teams have to report hours against projects, but spreadsheets get rounded, filled in after the fact and are hard to check at the end of the month.',
        built: 'A web application where time is logged as a from–to range against a task.',
        builtPoints: [
          'The month is submitted in one step.',
          'Hours export to CSV or XLSX.',
          'Integrated with GitHub, calendar and email, with notifications in Discord.',
          'Reminders and an audit log.',
          'Safe access for an AI assistant through MCP with personal tokens.',
        ],
        outcome: 'It is available in Slovak, English and Ukrainian.',
        alt: 'Chronos home page: the heading "Know where your working hours go" and a timeline of work entries',
      },
      onetime: {
        name: 'onetime',
        tagline: 'Share a password or a small file with a link that works once.',
        problem:
          'Passwords and tokens get sent through chat or email, where they stay readable in the history long after anyone needed them.',
        built:
          'A page that encrypts the secret in the browser and returns a link that opens only once. No accounts.',
        builtPoints: [
          'AES-256-GCM encryption. The key sits in the part of the link after the #, which browsers never send to the server.',
          'An optional passphrase, with one try.',
          'The server hands over the encrypted data and deletes it in one atomic step.',
          'An unopened text expires after 1 hour, 1 day or 7 days, a file after 1 hour.',
          'Short links with a code you can read aloud, and a generator for passwords, tokens and UUIDs.',
          'A command-line client in a single Node file, compatible with the web page.',
        ],
        outcome:
          'It runs at onetimepass.pages.dev and can also be self-hosted. The app sets no cookies, stores no IP addresses and loads nothing from other sites. The source code is public.',
        alt: 'onetime home page: the heading "Share a secret with a link that works once" and a form for pasting the secret',
      },
    },
    home: {
      all_link: 'All projects and research',
    },
  },
  cs: {
    nav: 'Projekty',
    title: 'Projekty a výzkum | Moonbloom Labs',
    description:
      'AI asistent pro STU, analýza terminologie s EUBA, satelitní data bez GIS, evidence času a jednorázové odkazy na hesla. Projekty, za kterými stojí tým Moonbloom Labs.',
    h1: 'Nápady, které už rozkvetly',
    intro:
      'Pět projektů, na kterých si můžete ověřit, jak pracujeme. Každý má veřejnou stránku a u každého píšeme, jakou roli v něm měl náš tým.',
    role_team: 'Za projektem stojí tým Moonbloom Labs',
    role_inhouse: 'Vznikl v Moonbloom Labs ve spolupráci s EUBA',
    labels: {
      role: 'Naše role',
      partner: 'Partner',
      stack: 'Technologie',
      link: 'Podívat se na projekt',
      repo: 'Zdrojový kód',
      read_more: 'Přečtěte si víc o problému, který řeší',
      index: 'Projekty na této stránce',
      problem: 'Problém',
      built: 'Co jsme postavili',
      outcome: 'Kde je dnes',
    },
    research: {
      title: 'Výzkum',
      intro:
        'Z práce na projektu language-analytics vznikl vědecký článek o tom, jak měřit kvalitu automatické extrakce terminologie.',
      authors: AUTHORS,
      paper: PAPER,
      status: 'Odesláno do recenzního řízení.',
    },
    projects: {
      stubarag: {
        name: 'Agent Kováč (STU AI Platform)',
        role: 'Mentoring a vedení týmu na univerzitě',
        tagline:
          'AI asistent, který odpovídá studentům i zaměstnancům z webu a dokumentů jejich školy, s odkazem na zdroj.',
        problem:
          'Studijní oddělení odpovídají e-mailem i telefonicky stále na tytéž otázky, hlavně na začátku semestru. Odpovědi jsou roztroušené po webech, v PDF dokumentech (i naskenovaných) a v interních směrnicích a často není jasné, odkud odpověď pochází a zda platí pro vaši fakultu.',
        built:
          'Grafovou RAG platformu, která ze schválených univerzitních zdrojů postaví znalostní graf a odpovídá z něj, vždy s odkazem na zdroj.',
        builtPoints: [
          'Dokumenty (PDF, DOCX, skeny), FAQ a povolené webové stránky zpracuje LightRAG, který pomocí modelů OpenAI vytáhne entity a vztahy do znalostního grafu. Web pravidelně prochází znovu.',
          'Každá odpověď spojuje vektorové vyhledávání s vyhledáváním v grafu, zobrazuje se průběžně a odkazuje na dokumenty, ze kterých vychází. Sémantická cache v Redisu odpovídá na opakované otázky rychleji.',
          'Veřejné znalosti pro studenty, interní jen pro přihlášené zaměstnance, přes univerzitní jednotné přihlášení (Keycloak) a role.',
          'MCP nástroje pro rozvrhy, jídelní lístky, studentský kalendář a navigaci po budově mezi místnostmi.',
          'Akční karty: asistent navrhne změnu v kalendáři nebo v profilu a student ji potvrdí dřív, než se cokoli změní.',
          'Administrace obsahu, přehled konverzací, hodnocení od uživatelů a zprávy o kvalitě ve srovnání s ověřenými odpověďmi, s každým krokem zaznamenaným v Langfuse.',
          'Chat ve webové aplikaci i na Discordu, slovensky, anglicky a ukrajinsky.',
        ],
        outcome:
          'Je v provozu na Slovenské technické univerzitě v Bratislavě, na univerzitní úrovni i na fakultách FEI, FAD a SvF: čtyři nasazení na jedné platformě, která používá více než 15 000 studentů a zaměstnanců.',
        partner:
          'STU (Slovenská technická univerzita v Bratislavě): univerzitní úroveň a fakulty FEI, FAD a SvF',
        alt: 'Úvodní stránka Agenta Kováče: nadpis „AI asistent pre školy, ktorý odpovedá z vašich materiálov“ a odpověď v chatu s odkazem na studijní řád a návody pro studenty',
      },
      'language-analytics': {
        name: 'language-analytics',
        tagline:
          'Výzkum slovenského odborného jazyka: terminologie z dokumentů, dohledatelná až po stranu.',
        problem:
          'Glosář odborných termínů se obvykle skládá ručně a u každého termínu je těžké ověřit, odkud pochází a zda je správný.',
        built:
          'Výzkumnou aplikaci, která čte slovenské odborné dokumenty, nachází v nich terminologii a buduje schválený glosář.',
        builtPoints: [
          'Dokumenty získává nahráním i scrapováním webu a dokumentů a čte PDF, DOCX, DOC, XLSX, HTML i skeny přes OCR.',
          'Kandidáty na termíny nejprve ohodnotí slovenská NLP (Stanza) a statistika; teprve potom model OpenAI roztřídí užší výběr a napíše definice, anglické ekvivalenty a subdomény.',
          'Každý termín odkazuje na dokument, stranu a přesný rozsah znaků a recenzent ho schválí, upraví nebo sloučí.',
          'Hybridní vyhledávání spojuje vektorové vyhledávání nad embeddingy s fulltextovým.',
          'RAG chatovací asistent odpovídá z dokumentů a cituje je.',
          'Analýza dat: přehled metrik korpusu a terminologie, s kvalitou měřenou vůči zmrazeným zlatým datasetům.',
          'Frontend: jednostránková aplikace v Reactu a TypeScriptu (Vite, Tailwind, TanStack Query, Recharts) pro nahrávání, procházení termínů, frontu k recenzi, vyhledávání, asistenta a analytiku, nad backendem ve FastAPI.',
        ],
        outcome:
          'Repozitář obsahuje 193 zdrojových souborů v šesti doménách a z práce vznikl vědecký článek o měření extrakce terminologie ve slovenštině, který je v recenzním řízení. Projekt je veřejný včetně zdrojového kódu.',
        partner: 'EUBA (Ekonomická univerzita v Bratislavě)',
        alt: 'Úvodní stránka language-analytics: úryvek zákona se zvýrazněným termínem a schválený záznam glosáře s odkazem na stranu a rozsah znaků',
      },
      sentinel: {
        name: 'Sentinel Assistant',
        tagline: 'Satelitní odpovědi pro pole, lesy a města bez GIS softwaru.',
        problem:
          'Data z programu Copernicus jsou zdarma, ale jejich analýza vyžaduje GIS nástroje a znalosti dálkového průzkumu Země, které většina firem a samospráv nemá.',
        built:
          'Asistenta, kterému položíte otázku běžnou řečí. Vybere vhodné satelitní snímky (Sentinel-1, 2, 3, 5P) a klimatická data ERA5, spustí analýzu a výsledek ukáže na mapě, v grafu nebo v PDF zprávě.',
        outcome:
          'Je veřejně dostupný na sentinelassistant.com a pokrývá Česko, Slovensko a příhraniční oblasti.',
        alt: 'Úvodní stránka Sentinel Assistant: mapa s vrstvou vegetace (NDVI) a otázka položená běžnou řečí',
      },
      chronos: {
        name: 'Chronos',
        tagline: 'Chytrá evidence práce a času pro projektové týmy.',
        problem:
          'Projektové týmy musí vykazovat hodiny na projekty, ale tabulky se zaokrouhlují, doplňují zpětně a na konci měsíce se těžko kontrolují.',
        built: 'Webovou aplikaci, ve které se čas zapisuje jako rozsah od–do k úkolu.',
        builtPoints: [
          'Měsíc se odevzdává jedním krokem.',
          'Hodiny lze exportovat do CSV nebo XLSX.',
          'Propojení s GitHubem, kalendářem a e-mailem, notifikace přes Discord.',
          'Připomínky a auditní záznam.',
          'Bezpečný přístup pro AI asistenta přes MCP s osobními tokeny.',
        ],
        outcome: 'Je dostupný ve slovenštině, angličtině a ukrajinštině.',
        alt: 'Úvodní stránka Chronos: nadpis „Know where your working hours go“ a časová osa se záznamy práce',
      },
      onetime: {
        name: 'onetime',
        tagline: 'Heslo nebo malý soubor pošlete odkazem, který funguje jen jednou.',
        problem:
          'Hesla a tokeny se posílají přes chat nebo e-mail a zůstávají tam čitelné v historii dlouho poté, co je někdo potřeboval.',
        built:
          'Stránku, která tajemství zašifruje v prohlížeči a vrátí odkaz, který lze otevřít jen jednou. Bez účtů.',
        builtPoints: [
          'Šifrování AES-256-GCM. Klíč je v části odkazu za znakem #, kterou prohlížeče na server neposílají.',
          'Volitelná přístupová fráze s jedním pokusem.',
          'Server vydá zašifrovaná data a smaže je v jednom atomickém kroku.',
          'Neotevřený text vyprší po 1 hodině, 1 dni nebo 7 dnech, soubor po 1 hodině.',
          'Krátké odkazy s kódem, který lze přečíst nahlas, a generátor hesel, tokenů a UUID.',
          'Klient pro příkazový řádek v jednom souboru pro Node, kompatibilní s webovou stránkou.',
        ],
        outcome:
          'Běží na onetimepass.pages.dev a lze ho provozovat i na vlastním serveru. Aplikace nenastavuje cookies, neukládá IP adresy a nenačítá nic z jiných stránek. Zdrojový kód je veřejný.',
        alt: 'Úvodní stránka onetime: nadpis „Share a secret with a link that works once“ a formulář pro vložení tajemství',
      },
    },
    home: {
      all_link: 'Všechny projekty a výzkum',
    },
  },
};

export const isWorkLocale = (l: string): l is WorkLocale => l in WORK_UI;

/** Role line for a project: its own wording, else in-house vs. team wording. */
export const roleOf = (ui: WorkUi, id: WorkId): string =>
  ui.projects[id].role ?? (WORK_PROJECTS[id].inhouse ? ui.role_inhouse : ui.role_team);
