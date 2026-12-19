# SEO copy proposals (draft for owner approval)

Status: **draft, not applied.** Nothing here is in the dictionaries yet. Approve, edit or reject each block; approved text then goes into `src/i18n/*.ts` (and the matching `docs/plan/copy*.md`).

Context: the SEO audit found that the home hero contains no phrase anyone searches for, and the service pages (~350 words each) are too thin to rank. The tagline H1 "Ideas bloom overnight." stays untouched.

Rules applied: brand guardrails from `CLAUDE.md` and `docs/plan/copy.md` §0.2 (banned-word list respected in every locale; no invented clients, metrics, prices or timelines). Anything that needs a fact only the owner has is a visible `[TODO: ...]`.

---

## Part 1: Home hero

**Which key:** `home.hero.body` only. `home.hero.subtitle` is the brand subline ("Plant an idea at night. Wake up to done.") and should stay as is. The body is the right place for search phrases: it is the first real paragraph on the page and sits directly under the H1.

The proposed body keeps the subline rule from §0.2: "done" is followed nearby by what done means (a working prototype, its tests, the decisions).

Trade-off to decide: to make room for the service phrases, the line "following a plan a senior architect has reviewed" drops out of the hero. It still appears in "How it works" (step "Night"). If you want it back in the hero, the body runs to ~55 words.

### EN

- **Current** (`home.hero.body`): Moonbloom Labs is an AI studio for working prototypes. Tell us your idea in a short evening call; AI agents build it overnight, following a plan a senior architect has reviewed. In the morning you review a working prototype, its tests and a short list of decisions only you can make.
- **Proposed** (`home.hero.body`, ~47 words): Moonbloom Labs is an AI studio for working prototypes: a RAG chatbot for your company documents, an internal AI assistant for employees, or AI integration into your existing systems. Describe the idea in the evening; agents build it overnight. In the morning: a working prototype, its tests and your decisions.
- **Phrases targeted:** RAG chatbot for company documents · internal AI assistant for employees · AI integration into existing systems · (AI prototype, already in eyebrow)

### CS `[needs native review]`

- **Current** (`home.hero.body`): Moonbloom Labs je AI studio pro funkční prototypy. Večer nám v krátkém hovoru představíte svůj nápad, přes noc ho AI agenti postaví podle plánu, který prověřil zkušený architekt, a ráno si prohlédnete funkční prototyp, jeho testy a krátký seznam rozhodnutí, která můžete udělat jen vy.
- **Proposed** (`home.hero.body`, ~45 words): Moonbloom Labs je AI studio pro funkční prototypy: RAG chatbot nad firemními dokumenty, interní AI asistent pro zaměstnance nebo integrace AI do vašich stávajících systémů. Večer nápad popíšete, přes noc ho AI agenti postaví. Ráno máte funkční prototyp, jeho testy a rozhodnutí, která jsou na vás.
- **Phrases targeted:** RAG chatbot (nad firemními dokumenty) · AI asistent pro zaměstnance · integrace AI (do systémů) · (AI prototyp, in eyebrow)

### SK `[needs native review]`

- **Current** (`home.hero.body`): Moonbloom Labs je AI štúdio pre funkčné prototypy. Večer nám v krátkom hovore predstavíte svoj nápad, cez noc ho AI agenti postavia podľa plánu, ktorý skontroloval skúsený architekt, a ráno si pozriete funkčný prototyp, jeho testy a krátky zoznam rozhodnutí, ktoré môžete urobiť iba vy.
- **Proposed** (`home.hero.body`, ~45 words): Moonbloom Labs je AI štúdio pre funkčné prototypy: RAG chatbot nad firemnými dokumentmi, interný AI asistent pre zamestnancov alebo integrácia AI do vašich existujúcich systémov. Večer nápad opíšete, cez noc ho AI agenti postavia. Ráno máte funkčný prototyp, jeho testy a rozhodnutia, ktoré sú na vás.
- **Phrases targeted:** RAG chatbot (nad firemnými dokumentmi) · AI asistent pre zamestnancov · integrácia AI (do systémov) · (AI prototyp, in eyebrow)

### DE `[needs native review]`

- **Current** (`home.hero.body`): Moonbloom Labs ist ein KI-Studio für funktionierende Prototypen. Sie erzählen uns Ihre Idee abends in einem kurzen Gespräch; über Nacht bauen KI-Agenten sie nach einem Plan, den ein erfahrener Architekt geprüft hat. Am Morgen sehen Sie sich einen funktionierenden Prototyp an, dazu seine Tests und eine kurze Liste von Entscheidungen, die nur Sie treffen können.
- **Proposed** (`home.hero.body`, ~43 words): Moonbloom Labs ist ein KI-Studio für funktionierende Prototypen: ein RAG-Chatbot für Ihre Unternehmensdokumente, ein interner KI-Assistent für Mitarbeitende oder KI-Integration in bestehende Systeme. Abends beschreiben Sie die Idee, über Nacht bauen KI-Agenten sie. Morgens prüfen Sie den Prototyp, seine Tests und Ihre Entscheidungen.
- **Phrases targeted:** RAG-Chatbot (Unternehmensdokumente) · KI-Assistent für Mitarbeitende · KI-Integration in bestehende Systeme · (KI-Prototyp, in eyebrow)

### ES `[needs native review]`

- **Current** (`home.hero.body`): Moonbloom Labs es un estudio de IA para prototipos funcionales. Nos cuenta su idea en una breve llamada por la tarde; los agentes de IA la construyen durante la noche, siguiendo un plan revisado por un arquitecto sénior. Por la mañana revisa un prototipo funcional, sus pruebas y una breve lista de decisiones que solo usted puede tomar.
- **Proposed** (`home.hero.body`, ~48 words; Spanish runs longer): Moonbloom Labs es un estudio de IA para prototipos funcionales: un chatbot RAG para los documentos de su empresa, un asistente de IA para empleados o la integración de IA en sus sistemas actuales. Nos cuenta la idea por la tarde; por la mañana revisa el prototipo, sus pruebas y sus decisiones.
- **Phrases targeted:** chatbot RAG (documentos de empresa) · asistente de IA para empleados · integración de IA (en sistemas) · (prototipo con IA, in eyebrow)

---

## Part 2: Service page expansion (EN only)

Translation follows approval. Each service gets four new sections that sit **after** the existing `fit` section and **before** the `cta` band:

| Key | Shape | Renders as |
|---|---|---|
| `use_cases` | `title`, `items: string[]` | leaf list |
| `how_it_works` | `title`, `steps: { title, body }[]` | numbered steps |
| `stack` | `title`, `intro`, `items: string[]`, `note` | short list + note |
| `faq` | `title`, `items: { q, a }[]` | question headings with answers |

Implementation notes for later (no code changed now):

- `src/views/ServiceDetail.astro` needs four new sections; keys must exist in all five locales before build (typed dictionaries), so EN cannot ship alone unless the view renders sections conditionally.
- `stack.note` repeats the existing caveat from `docs/plan/copy.md` §0.1: typical choices are a description, not a commitment. Owner must confirm the lists.
- Each block adds roughly 490–570 words, taking each page to ~850–950.

### `service_rag_ai_search`

```yaml
service_rag_ai_search:
  use_cases:
    title: "What can a RAG chatbot for company documents do?"
    items:
      - "Answer staff questions about internal policies, HR rules and procedures, with a link to the exact paragraph"
      - "Search contracts and agreements in plain language: which ones renew this year, which mention a given clause"
      - "Help support teams find the right passage in product manuals and technical documentation"
      - "Give sales and account teams quick, sourced answers from proposals, specifications and past documents"
      - "Let new colleagues ask the questions they would otherwise save up for someone busy"
  how_it_works:
    title: "How does retrieval-augmented generation work?"
    steps:
      - title: "Your documents are split and indexed"
        body: "Each document is cut into passages, and each passage is turned into a numeric representation of its meaning, called an embedding. These go into a search index alongside the original text."
      - title: "A question finds the relevant passages"
        body: "When someone asks a question, the system looks up the passages closest in meaning, often combined with classic keyword search so exact names and codes are not missed."
      - title: "The model answers from those passages only"
        body: "The language model receives the question together with the retrieved passages and is instructed to answer from them, citing each source. If the passages do not cover the question, it says so instead of guessing."
      - title: "You check the answers against a test set"
        body: "A small set of real questions with expected answers shows where the prototype is right, where it is vague and where the documents themselves are missing something."
  stack:
    title: "What is it typically built with?"
    intro: "The right choice depends on your data, your hosting rules and your team. Typical components:"
    items:
      - "Python or TypeScript for the application"
      - "Document parsing for PDF, Word, HTML and similar formats"
      - "A vector index, for example PostgreSQL with pgvector, Qdrant or OpenSearch"
      - "Language and embedding models from established providers, or open-weight models you can host yourself"
      - "A simple web chat interface for testing"
    note: "Typical choices, not a fixed list. If your team has a standard stack, we build on it."
  faq:
    title: "Questions about RAG and AI search"
    items:
      - q: "Will the chatbot make things up?"
        a: "Less often than a general chatbot, and in a way you can check. Every answer cites its sources, and when the documents do not contain an answer the prototype is built to say so. The test set from the morning shows you how it behaves on your own questions before you rely on it."
      - q: "Does our data leave our control?"
        a: "Only where you agree it may. Before the build we agree which AI services may process your data, and we prefer sample or anonymised documents for the prototype. If documents must not leave your environment, open-weight models can run there instead. [TODO: confirm self-hosted / on-premises option is offered]"
      - q: "How is this different from fine-tuning a model on our documents?"
        a: "RAG looks up your documents at the moment of the question, so answers stay current when documents change and every answer can point to a source. Fine-tuning changes the model itself; it is slower to update and cannot show where an answer came from. For answering questions from company documents, RAG is usually the better first step."
      - q: "Can people only see documents they are allowed to see?"
        a: "Yes, in the production version. The overnight prototype works on a sample you choose. After approval we add access control that follows your existing permissions, so the assistant only retrieves passages a person may open."
```

### `service_knowledge_management`

```yaml
service_knowledge_management:
  use_cases:
    title: "What is an AI knowledge base good for?"
    items:
      - "One search across your wiki, shared drives, tickets and chat threads instead of five"
      - "Onboarding: a place where new colleagues find answers without waiting for someone to be free"
      - "Spotting duplicate and outdated pages before someone follows the wrong one"
      - "Keeping process documentation alive with owners and review dates, not good intentions"
      - "Capturing what experienced colleagues know before it exists only in their heads"
  how_it_works:
    title: "How do we build a maintained knowledge base?"
    steps:
      - title: "Connect a sample of your sources"
        body: "We start with a few representative sources, for example one wiki space, one shared folder and one exported chat channel, and bring their content into one index with links back to the original."
      - title: "Group, deduplicate and flag"
        body: "Content is grouped by topic automatically. Pages that say nearly the same thing are flagged as duplicates, and pages that look out of date are flagged for review rather than silently deleted."
      - title: "Make it searchable in plain language"
        body: "People search the way they ask a colleague. Results combine meaning-based and keyword search and always link to the source page, so nothing becomes a second copy that drifts."
      - title: "Agree how it stays current"
        body: "We propose a maintenance structure: an owner per topic, review dates and rules for archiving. This is the part most wikis skip, and the reason most of them go stale."
  stack:
    title: "What is it typically built with?"
    intro: "We work with the tools your team already writes in. Typical components:"
    items:
      - "Connectors or exports for common sources such as Confluence, SharePoint, Google Drive, Notion and Slack or Teams"
      - "A search index that combines keyword and vector search"
      - "Language models for grouping, summaries and duplicate detection"
      - "Python or TypeScript for sync jobs and the search interface"
    note: "Typical choices, not a fixed list. If your team has a standard stack, we build on it."
  faq:
    title: "Questions about knowledge management"
    items:
      - q: "Do we have to move everything into a new tool?"
        a: "No. Your content stays where your team writes it. The knowledge base indexes it, links back to the original and syncs on a schedule, so people keep their current tools and still get one place to search."
      - q: "How is this different from the search we already have?"
        a: "Built-in search usually covers one tool and matches keywords. This searches across sources, understands questions phrased in everyday language and points out duplicates and stale pages. You can compare both on your own content in the morning."
      - q: "Who keeps it up to date?"
        a: "Your team, with help. The prototype suggests owners and review dates per topic, and flags content that looks outdated. The tooling makes maintenance small and visible; the decisions about what is true stay with people."
      - q: "What about permissions?"
        a: "In production, search respects the permissions people already have in each source. The overnight prototype uses a sample you choose, so permissions are one of the open decisions on the morning list."
      - q: "What can we see working the next morning?"
        a: "A prototype knowledge base built from the sample sources you chose, one search across them with links back to the originals, topic groups with duplicates and likely outdated pages flagged, and a suggested maintenance structure. Plus the list of open decisions: which sources to connect next, who owns which topic and where it runs."
```

### `service_chatbots_ai_assistants`

```yaml
service_chatbots_ai_assistants:
  use_cases:
    title: "Where does an AI assistant help most?"
    items:
      - "Customer support for one product or topic, answering from your help centre and documentation"
      - "An internal AI assistant for employees: IT helpdesk basics, HR questions, where to find a form"
      - "Onboarding new colleagues through tools, processes and who to ask"
      - "Drafting replies for your support team to review and send"
      - "Triage: collecting the right details and handing over to the right person"
  how_it_works:
    title: "How do we build an assistant that knows its limits?"
    steps:
      - title: "Pick one use case and its content"
        body: "We agree one clearly defined job, for example support for one product, and the content it may answer from. A narrow first scope makes quality easy to judge."
      - title: "Ground every answer in that content"
        body: "The assistant answers from your material, in the tone you choose. When the content does not cover a question, it says so and offers a handover instead of improvising."
      - title: "Define the handover"
        body: "A clear path to a person, for example a drafted email or ticket with the conversation so far, so nobody has to ask the customer to repeat themselves."
      - title: "Test with typical and tricky questions"
        body: "A test conversation set covers everyday questions, awkward phrasings and things it must never answer. You see the results and decide what to tighten."
  stack:
    title: "What is it typically built with?"
    intro: "The channel and the content decide most of the stack. Typical components:"
    items:
      - "Language models from established providers, or open-weight models"
      - "Retrieval over your help content, the same approach as our RAG work"
      - "A web chat widget for testing; Slack, Microsoft Teams or your helpdesk tool in production"
      - "Conversation logging and review, with the retention rules you set"
    note: "Typical choices, not a fixed list. If your team has a standard stack, we build on it."
  faq:
    title: "Questions about chatbots and AI assistants"
    items:
      - q: "How is this different from a scripted chatbot?"
        a: "A scripted bot follows a decision tree and breaks when a question is phrased differently. An AI assistant understands the question in everyday language and answers from your content, while still following the limits you set."
      - q: "What happens when it doesn't know the answer?"
        a: "It says so and hands over to a person. The handover path is part of the overnight prototype, not an afterthought, because an assistant that invents answers is worse than none."
      - q: "Can we control what it is allowed to say?"
        a: "Yes. Tone, topics it must avoid and things it must never answer are open decisions you make on the morning list. In production we add guardrails you approve and regular review of real conversations."
      - q: "Which languages can it answer in?"
        a: "Modern language models handle many languages well, including Slovak, Czech, German and Spanish. We test the languages you need as part of the test set. [TODO: confirm which languages you support for delivery and review]"
      - q: "Can it work inside Slack, Microsoft Teams or our helpdesk tool?"
        a: "Yes, after the prototype. The overnight version usually runs as a simple web chat so you can test the answers quickly. Once you approve the approach, we connect it to the channels your customers or colleagues already use, with logging and conversation review."
```

### `service_gamification`

```yaml
service_gamification:
  use_cases:
    title: "What can gamification be used for?"
    items:
      - "Employee onboarding as a path with clear steps and visible progress"
      - "Compliance or product training that people finish because they want to see the next level"
      - "Financial literacy: budgeting and saving challenges that let people practise, not just read"
      - "Scenario-based quizzes where choices have consequences you can learn from"
      - "Engagement in an existing app or learning platform, tied to real goals rather than points alone"
  how_it_works:
    title: "How do we prototype a game mechanic overnight?"
    steps:
      - title: "Start from what people should learn or do"
        body: "We agree the outcome first: a skill, a habit or a finished onboarding. The mechanic is chosen to serve that, not the other way round."
      - title: "Write the rules down"
        body: "Goals, scoring, progression and feedback are written as clear rules before anything is built, so you can read and question them."
      - title: "Build one playable core loop"
        body: "One mechanic you can actually play, for example a learning path with levels or a budgeting challenge, with tests that check the scoring and progression behave as designed."
      - title: "Play it, then decide"
        body: "In the morning you play a first session and see a short demo from a player's point of view. What felt rewarding and what felt like a chore shapes the next night."
  stack:
    title: "What is it typically built with?"
    intro: "Most learning games run happily in a browser. Typical components:"
    items:
      - "TypeScript with a web front-end framework, playable on desktop and mobile"
      - "Game rules as plain, tested code so scoring stays predictable"
      - "A lightweight backend for progress and accounts, added after the prototype"
      - "Integration with your learning platform or app where needed"
    note: "Typical choices, not a fixed list. If your team has a standard stack, we build on it."
  faq:
    title: "Questions about gamification"
    items:
      - q: "Isn't gamification just points and badges?"
        a: "It shouldn't be. Points and badges added on top rarely change behaviour. What works is a mechanic that matches the task: practice with feedback, visible progress, choices with consequences. That is what we prototype."
      - q: "Can we test it with real people before a full build?"
        a: "Yes, that is the point of the prototype. It is playable in the morning, so you can put it in front of a few colleagues or learners and see how they respond before deciding whether to invest further."
      - q: "Does it work for serious topics like finance or compliance?"
        a: "Often better than for light ones. Topics that feel abstract benefit most from practice in a safe setting, where a wrong choice costs nothing but teaches something."
      - q: "What about player data and privacy?"
        a: "The overnight prototype needs no personal data. In production we add analytics that follow your privacy rules, and you decide what is measured and why."
      - q: "Do we need a big game design budget to start?"
        a: "No. One playable mechanic is enough to learn whether the idea works. If people enjoy it and learn from it, content, accounts and polish come next, step by approved step. [TODO: pricing]"
```

### `service_ai_integration`

```yaml
service_ai_integration:
  use_cases:
    title: "Which workflows suit AI integration?"
    items:
      - "Classifying incoming emails or tickets and routing them to the right team"
      - "Extracting data from invoices, orders or forms into your existing system"
      - "Drafting replies, summaries or reports for a person to approve"
      - "Enriching records in your CRM or ERP with information from documents"
      - "Connecting an AI agent to internal APIs so it can look things up and prepare actions for sign-off"
  how_it_works:
    title: "How do we integrate AI into your existing systems?"
    steps:
      - title: "Pick one workflow end to end"
        body: "We choose one workflow with a clear input and a clear result, for example an email arriving and a ticket being created, and map every step it touches."
      - title: "Connect to your APIs or a test copy"
        body: "The integration talks to your real interfaces, or to a test copy of them, so the prototype proves something about your systems rather than a demo sandbox."
      - title: "Put a person where it matters"
        body: "Wherever the workflow changes data or contacts someone, there is a human approval step. AI prepares; a person decides."
      - title: "Test the awkward inputs too"
        body: "Tests cover the expected cases and the messy ones: missing fields, unusual formats, ambiguous requests. You see how the integration behaves when things are not tidy."
  stack:
    title: "What is it typically built with?"
    intro: "Integration work follows your systems more than any preference of ours. Typical components:"
    items:
      - "Python or TypeScript services calling your REST or GraphQL APIs"
      - "Language models from established providers, or open-weight models, with structured outputs and tool calling"
      - "Webhooks or message queues for event-driven steps"
      - "Logging, retries and cost limits, added when the integration is hardened"
    note: "Typical choices, not a fixed list. If your team has a standard stack, we build on it."
  faq:
    title: "Questions about AI integration"
    items:
      - q: "Will the AI act on its own in our systems?"
        a: "Only where you decide it may. By default, any step that changes data or contacts someone goes through a human approval. Which steps can run unattended is one of the open decisions you make, and you can widen it later."
      - q: "Our systems are old. Can they still be integrated?"
        a: "Usually, yes. If a system has an API, a database or even a reliable export, there is a way in. The prototype tells you early which connection works and what it would take to harden it. [TODO: confirm any systems or protocols you do not work with]"
      - q: "How do we keep model costs under control?"
        a: "With limits and visibility. Cost limits, model choice and provider are on the morning list of open decisions, and the hardened version includes rate and cost limits plus logging so usage is never a surprise."
      - q: "Which model or provider do you use?"
        a: "The one that fits your data rules, quality needs and budget. We can work with models from established providers or with open-weight models you host. The prototype makes the choice concrete instead of theoretical."
      - q: "What do we need to provide for the overnight build?"
        a: "A description of the workflow, a handful of real or anonymised example inputs, and access to your APIs or a test copy of them. If no test system exists yet, we can build against a mock of your interface and connect the real one after approval."
```

### `service_devops_cloud`

```yaml
service_devops_cloud:
  use_cases:
    title: "When do you need DevOps and cloud work?"
    items:
      - "A prototype or product that is deployed by hand from one laptop"
      - "Moving a service to Kubernetes or managed services on AWS"
      - "Replacing a manually configured server with infrastructure as code you can recreate"
      - "Adding monitoring and alerts so you hear about problems before your users do"
      - "Taking an approved AI prototype to a production system with secrets, backups and rollbacks"
  how_it_works:
    title: "How do we take a prototype to production?"
    steps:
      - title: "Automate the build and the tests"
        body: "A CI/CD pipeline builds the service, runs its tests and deploys it to a test environment, the same way every time."
      - title: "Describe the infrastructure as code"
        body: "The environment is written down, for example in Terraform, so it can be reviewed like any other change and recreated when needed."
      - title: "Make it observable"
        body: "Logs, health checks and a first dashboard show whether the service is healthy. Alerts come later, once you have decided what is worth waking someone for."
      - title: "Write the runbook"
        body: "A short document on how to deploy, roll back and check health, so operating the service does not depend on one person remembering."
  stack:
    title: "What is it typically built with?"
    intro: "We prefer widely used, well-documented tools your team can run without us. Typical components:"
    items:
      - "CI/CD with GitHub Actions or GitLab CI"
      - "Docker containers, deployed to Kubernetes or managed services on AWS"
      - "Terraform for infrastructure as code"
      - "Prometheus, Grafana and OpenTelemetry for metrics, logs and traces"
      - "A secrets manager rather than credentials in code"
    note: "Typical choices, not a fixed list. If your team has a standard stack, we build on it."
  faq:
    title: "Questions about DevOps and cloud"
    items:
      - q: "Do we have to use Kubernetes?"
        a: "No. Kubernetes suits some teams and is overkill for others. For a single service, managed cloud services are often simpler to run. We recommend what fits your size and your team's experience, and say why."
      - q: "Can you work in our existing AWS account or cloud?"
        a: "Yes. Overnight we deploy to a test environment you provide. Production work happens in your account, with access you grant and can revoke. [TODO: confirm clouds other than AWS you support]"
      - q: "Will our team be able to run it without you?"
        a: "That is the aim. Infrastructure as code, a written runbook and handover documentation mean your team can read, change and recreate the setup. Every production change goes through review and your approval."
      - q: "Do you only take your own prototypes to production?"
        a: "No. If you have a product or prototype that is deployed by hand, we can set up the pipeline and infrastructure for it too. [TODO: confirm you take on existing third-party codebases]"
      - q: "What do we get the next morning?"
        a: "A pipeline that builds, tests and deploys one service to your test environment, the infrastructure for it as code, basic observability with a first dashboard, and a runbook. Plus the open decisions: environments, access, cost limits and what deserves an alert."
```

---

## Open `[TODO]` items in this draft

1. `[TODO: confirm self-hosted / on-premises option is offered]` (RAG FAQ, data control)
2. `[TODO: confirm which languages you support for delivery and review]` (chatbots FAQ; the home FAQ currently says English and Slovak only)
3. `[TODO: confirm any systems or protocols you do not work with]` (AI integration FAQ, legacy systems)
4. `[TODO: confirm clouds other than AWS you support]` (DevOps FAQ)
5. `[TODO: confirm you take on existing third-party codebases]` (DevOps FAQ)
6. `[TODO: pricing]` (gamification FAQ, budget question; same placeholder as the home FAQ)

Also inherited, not new: every `stack` list is a description of typical choices and needs the owner's confirmation (same caveat as `docs/plan/copy.md` §0.1).
