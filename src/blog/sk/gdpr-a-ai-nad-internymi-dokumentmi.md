---
title: 'GDPR a AI nad internými dokumentmi: čo vyriešiť vopred'
description: 'Skôr než AI prototyp prečíta vaše interné dokumenty: minimalizácia údajov, anonymizovaná vzorka, sprostredkovatelia, hosting v EÚ, zmluvy a uchovávanie.'
date: 2026-12-19
key: gdpr-ai-internal-documents
service: knowledge_management
draft: true
reviewed: false
---

> [TODO: native-speaker review]

[TODO: legal review]

AI prototyp nad internými dokumentmi sa dá postaviť v súlade s GDPR, no niektoré otázky je oveľa jednoduchšie vyriešiť pred odovzdaním prvého súboru než potom. Stručne: použite len údaje, ktoré prototyp naozaj potrebuje, uprednostnite anonymizované alebo vzorové dáta, vedzte, ktorí sprostredkovatelia text uvidia a kde, majte uzavretú zmluvu o spracúvaní osobných údajov a dohodnite sa, ako dlho sa čo uchováva. Tento článok je praktický kontrolný zoznam, nie právne poradenstvo; posledné slovo má vaša zodpovedná osoba alebo právnik.

## Prečo si interné dokumenty vôbec vyžadujú pozornosť?

Interné dokumenty na prvý pohľad zriedka vyzerajú ako osobné údaje. Príručka pre podporu, projektová wiki, zdieľaný disk so zmluvami. Takmer všetky však nejaké obsahujú: mená a e-mailové adresy kolegov, údaje zákazníkov v tiketoch, podpisy v zmluvách, v personálnych spisoch niekedy aj údaje o zdraví či mzde.

Hneď ako AI systém tieto dokumenty číta, spracúva aj tieto osobné údaje. [Všeobecné nariadenie o ochrane údajov](https://eur-lex.europa.eu/legal-content/SK/TXT/?uri=CELEX:32016R0679) sa na toto spracúvanie vzťahuje rovnako ako na akýkoľvek iný systém. AI z neho nerobí výnimku, pridáva však miesta, kam sa údaje môžu dostať: indexy, logy, poskytovateľov modelov a testovacie sady.

## Aký je účel a aký právny základ?

Začnite tým, že jednou alebo dvoma vetami napíšete, na čo prototyp slúži. „Overiť, či zamestnanci nájdu odpovede v IT smerniciach rýchlejšie“ je účel. „Preskúmať, čo dokáže AI s našimi dátami“ účel nie je.

Jasný účel urobí tri veci:

- určí, ktoré dokumenty sú naozaj potrebné,
- dá vašej zodpovednej osobe niečo konkrétne, voči čomu môže posúdiť právny základ (článok 6 GDPR),
- neskôr udrží rozsah pod kontrolou.

O právnom základe rozhoduje vaša organizácia ako prevádzkovateľ. Prototyp na tom nič nemení.

## S akým najmenším množstvom údajov si prototyp vystačí?

Najviac praktického úžitku tu prináša zásada minimalizácie údajov (článok 5 ods. 1 písm. c)). Pri prototype otázka zriedka znie „smieme tieto údaje použiť?“, ale skôr „potrebujeme ich vôbec?“

Od najvhodnejšej možnosti:

1. **Dokumenty bez osobných údajov.** Smernice, príručky, produktová dokumentácia a technické špecifikácie často samy odpovedia na kľúčovú otázku.
2. **Anonymizované dokumenty.** Mená, kontakty a identifikátory odstránené tak, že ich nemožno rozumne obnoviť. Skutočne anonymizované údaje nespadajú pod GDPR (odôvodnenie 26).
3. **Pseudonymizované dokumenty.** Identifikátory nahradené zástupnými údajmi, pričom kľúč k nim niekde existuje. Riziko to znižuje, no pseudonymizované údaje sú stále osobné údaje a platia na ne všetky pravidlá.
4. **Skutočné dokumenty s osobnými údajmi**, len ak sa na otázku nedá odpovedať inak a ostatné body tohto zoznamu sú vyriešené.

Zvyčajne stačí reprezentatívna vzorka. Zmyslom prototypu je zistiť, či prístup funguje na vašom type obsahu, nie nahrať všetko, čo máte.

## Kto údaje spracúva a kde?

Na AI systéme nad dokumentmi sa zvyčajne podieľa niekoľko strán a každá z nich patrí do vášho zoznamu:

- **Poskytovateľ modelu**, ktorý dostane otázku a nájdené pasáže.
- **Poskytovateľ embeddingov**, ak je iný, ktorý prevádza pasáže na vektory.
- **Poskytovateľ hostingu** pre index, aplikáciu a logy.
- **Ten, kto prototyp stavia**, ak s dokumentmi pracuje.

Pri každom si overte:

- **Jeho rolu.** Väčšina bude v pozícii sprostredkovateľa, ktorý spracúva údaje vo vašom mene. To si vyžaduje zmluvu podľa článku 28 GDPR, zvyčajne nazývanú zmluva o spracúvaní osobných údajov (DPA).
- **Jeho ďalších sprostredkovateľov.** Zmluva by vám mala povedať, komu údaje posúva ďalej.
- **Miesto spracúvania.** Hosting v EÚ alebo EHP veci zjednodušuje. Prenosy mimo neho sú možné, no potrebujú základ podľa kapitoly V, napríklad rozhodnutie o primeranosti alebo štandardné zmluvné doložky.
- **Použitie vašich údajov na trénovanie.** Mnohé firemné ponuky poskytovateľov modelov uvádzajú, že vstupy zákazníkov sa na trénovanie nepoužívajú. Prečítajte si podmienky konkrétnej služby a úrovne, ktorú budete používať, namiesto toho, aby ste to predpokladali.

Modely s otvorenými váhami prevádzkované vo vašom prostredí vyradia externého poskytovateľa modelu z tohto zoznamu. Prinášajú však vlastné kompromisy v kvalite, nákladoch a prevádzke, a práve takéto rozhodnutie vie prototyp spraviť viditeľným.

## Čo sa stane s údajmi po prototype?

Zásada minimalizácie uchovávania (článok 5 ods. 1 písm. e)) platí pre prototyp rovnako ako pre produkciu. Vopred sa dohodnite:

- ako dlho sa uchovávajú vzorové dokumenty, index a vektory,
- čo sa loguje (otázky, nájdené pasáže, odpovede) a ako dlho,
- čo si na svojej strane uchováva poskytovateľ modelu a ako dlho,
- ako sa na konci všetko vymaže a kto to potvrdí.

Jeden detail sa ľahko prehliadne. Pasáže a vektory odvodené z dokumentov s osobnými údajmi treba považovať tiež za osobné údaje. Ak sa dokument musí vymazať, napríklad na základe uplatnenia práva na vymazanie, musia z indexu zmiznúť aj jeho pasáže. Pri RAG ide o bežné zmazanie. Pri modeli natrénovanom na týchto údajoch nie.

## Potrebujete posúdenie vplyvu?

Posúdenie vplyvu na ochranu údajov (DPIA, článok 35) je povinné, ak spracúvanie pravdepodobne povedie k vysokému riziku pre ľudí. Prototyp nad anonymizovanými smernicami túto hranicu pravdepodobne nedosiahne. Systém nad personálnymi spismi, komunikáciou so zákazníkmi alebo osobitnými kategóriami osobných údajov ju dosiahnuť môže.

Národné dozorné orgány zverejňujú zoznamy spracovateľských operácií, pri ktorých je posúdenie vplyvu povinné, a [Európsky výbor pre ochranu údajov](https://www.edpb.europa.eu/) vydáva usmernenia, ktoré sa oplatí prečítať. Pýtajte sa včas: posúdenie vplyvu sa oveľa ľahšie píše pre jasne ohraničený prototyp než dodatočne pre produkčný systém.

## A čo prístupové práva vo vnútri firmy?

GDPR očakáva aj primeranú bezpečnosť (článok 32) a špecificky navrhnutú ochranu údajov (článok 25). Pri AI nad dokumentmi je najčastejšou medzerou práve oprávnenie: chat, ktorý vie odpovedať zo všetkých dokumentov, ochotne každému prezradí, čo je v personálnom priečinku.

Pri prototype je jednoduché riešenie zahrnúť len dokumenty, ktoré už teraz smie vidieť každý v testovacej skupine. V produkcii sa oprávnenia musia uplatňovať pri vyhľadaní pasáží, aby sa odpoveď skladala len z dokumentov, ktoré smie čítať ten, kto sa pýta.

## Krátky kontrolný zoznam pred odovzdaním prvého dokumentu

- Účel je zapísaný v jednej či dvoch vetách.
- Vzorka obsahuje len to, čo účel vyžaduje, podľa možnosti anonymizované.
- Každá strana, ktorá text uvidí, je zapísaná aj s rolou, miestom spracúvania a zmluvou.
- Trénovanie na vašich údajoch je v podmienkach používanej služby vylúčené.
- Uchovávanie a vymazanie je dohodnuté pre dokumenty, index, vektory aj logy.
- Vaša zodpovedná osoba plán videla a rozhodla, či je potrebné posúdenie vplyvu.
- Pri citlivom obsahu je podpísaná NDA.

## Ako to môže prototyp za jednu noc bezpečne otestovať?

Prototyp je dobrá chvíľa na vyriešenie týchto otázok, pretože rozsah je malý a rozhodnutia sa ešte dajú lacno zmeniť.

Takýto prototyp by sa zvyčajne začal večer dohodou o tom, ktoré dokumenty a v akej podobe doň vstúpia a ktoré AI služby ich smú spracúvať. Ráno by ste popri funkčnom prototype dostali krátky zoznam otvorených rozhodnutí: možnosti modelu a hostingu aj s miestom spracúvania údajov, čo sa loguje a ako dlho, a čo sa zmení pri prechode na skutočné dáta. Vaša zodpovedná osoba tak má čo konkrétne posúdiť ešte predtým, než sa postaví niečo väčšie.
