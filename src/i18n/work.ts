// Projects page copy and data. Same pattern as blog-ui.ts: typed per locale, only the locales in
// WORK_PATHS (src/i18n/routes.ts). Facts only from the projects' own public pages and READMEs.
// cs: [needs native-speaker review]
// onetime entry, builtPoints, labels.index and the stubarag alt (2026-12-21): sk and cs [need native-speaker review]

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
    url: 'https://chatbot.fei.stuba.sk/',
    stack: [
      'FastAPI',
      'LangChain',
      'LightRAG',
      'MongoDB',
      'Redis',
      'MCP',
      'Vue',
      'Keycloak',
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
    stack: ['OCR', 'LLM'],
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
        name: 'STU AI Platform (STUBARAG)',
        role: 'Mentoring a vedenie tímu na univerzite',
        tagline: 'AI asistent, ktorý odpovedá z univerzitných informácií.',
        problem:
          'Študenti aj zamestnanci hľadajú odpovede v desiatkach dokumentov, smerníc a webov fakulty. Bežné vyhľadávanie vráti zoznam súborov, nie odpoveď.',
        built:
          'RAG platformu, ktorá najprv vyhľadá relevantné pasáže v univerzitných zdrojoch a až potom z nich napíše odpoveď. Funguje cez webový chat aj Discord, s prihlásením univerzitným účtom.',
        outcome:
          'Je v prevádzke na chatbot.fei.stuba.sk a používa ju viac ako 15 000 študentov a zamestnancov.',
        partner: 'FEI STU (Fakulta elektrotechniky a informatiky STU v Bratislave)',
        alt: 'Ilustrácia: odpoveď v chate, ktorá odkazuje na pasáže v dvoch zdrojových dokumentoch',
      },
      'language-analytics': {
        name: 'language-analytics',
        tagline: 'Terminológia zo slovenských odborných dokumentov, dohľadateľná až po stranu.',
        problem:
          'Glosár odborných termínov sa zvyčajne skladá ručne a pri každom termíne je ťažké overiť, odkiaľ pochádza a či je správny.',
        built:
          'Aplikáciu, ktorá číta slovenské odborné dokumenty, nachádza v nich terminológiu a buduje schválený glosár.',
        builtPoints: [
          'Číta PDF, DOCX, DOC, XLSX, HTML aj skeny cez OCR.',
          'Záznamy glosára majú definície, anglické ekvivalenty a poddomény.',
          'Každý termín odkazuje na dokument, stranu a presný rozsah znakov.',
          'Recenzent termíny schvaľuje, upravuje alebo zlučuje.',
          'Kvalitu meriame voči zmrazeným zlatým datasetom.',
        ],
        outcome:
          'Repozitár obsahuje 193 zdrojových súborov v šiestich doménach. Projekt je verejný vrátane zdrojového kódu.',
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
        name: 'STU AI Platform (STUBARAG)',
        role: 'Mentoring and leading the university team',
        tagline: 'An AI assistant that answers from university information.',
        problem:
          'Students and staff look for answers across dozens of faculty documents, regulations and web pages. Ordinary search returns a list of files, not an answer.',
        built:
          'A RAG platform that first finds the relevant passages in university sources and only then writes an answer from them. It works through a web chat and Discord, with sign-in through the university account.',
        outcome:
          'It runs at chatbot.fei.stuba.sk and is used by more than 15,000 students and staff.',
        partner:
          'FEI STU (Faculty of Electrical Engineering and Information Technology, Slovak University of Technology in Bratislava)',
        alt: 'Illustration: a chat answer that points to passages in two source documents',
      },
      'language-analytics': {
        name: 'language-analytics',
        tagline: 'Terminology from Slovak professional documents, traceable to the page.',
        problem:
          'A glossary of technical terms is usually put together by hand, and for each term it is hard to check where it came from and whether it is right.',
        built:
          'An application that reads Slovak professional documents, finds their terminology and builds an approved glossary.',
        builtPoints: [
          'Reads PDF, DOCX, DOC, XLSX, HTML and scans through OCR.',
          'Glossary entries carry definitions, English equivalents and subdomains.',
          'Every term links to its document, page and exact character range.',
          'A reviewer approves, edits or merges terms.',
          'Quality is measured against frozen gold datasets.',
        ],
        outcome:
          'Its repository includes 193 source files in six domains. The project is public, source code included.',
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
        name: 'STU AI Platform (STUBARAG)',
        role: 'Mentoring a vedení týmu na univerzitě',
        tagline: 'AI asistent, který odpovídá z univerzitních informací.',
        problem:
          'Studenti i zaměstnanci hledají odpovědi v desítkách dokumentů, směrnic a webů fakulty. Běžné vyhledávání vrátí seznam souborů, ne odpověď.',
        built:
          'RAG platformu, která nejprve vyhledá relevantní pasáže v univerzitních zdrojích a teprve potom z nich napíše odpověď. Funguje přes webový chat i Discord, s přihlášením univerzitním účtem.',
        outcome:
          'Je v provozu na chatbot.fei.stuba.sk a používá ji více než 15 000 studentů a zaměstnanců.',
        partner: 'FEI STU (Fakulta elektrotechniky a informatiky STU v Bratislavě)',
        alt: 'Ilustrace: odpověď v chatu, která odkazuje na pasáže ve dvou zdrojových dokumentech',
      },
      'language-analytics': {
        name: 'language-analytics',
        tagline: 'Terminologie ze slovenských odborných dokumentů, dohledatelná až po stranu.',
        problem:
          'Glosář odborných termínů se obvykle skládá ručně a u každého termínu je těžké ověřit, odkud pochází a zda je správný.',
        built:
          'Aplikaci, která čte slovenské odborné dokumenty, nachází v nich terminologii a buduje schválený glosář.',
        builtPoints: [
          'Čte PDF, DOCX, DOC, XLSX, HTML i skeny přes OCR.',
          'Záznamy glosáře mají definice, anglické ekvivalenty a subdomény.',
          'Každý termín odkazuje na dokument, stranu a přesný rozsah znaků.',
          'Recenzent termíny schvaluje, upravuje nebo slučuje.',
          'Kvalitu měříme vůči zmrazeným zlatým datasetům.',
        ],
        outcome:
          'Repozitář obsahuje 193 zdrojových souborů v šesti doménách. Projekt je veřejný včetně zdrojového kódu.',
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
