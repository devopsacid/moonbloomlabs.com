---
title: 'Čo je RAG a kedy ho firma naozaj potrebuje?'
description: 'RAG umožňuje jazykovému modelu odpovedať z vašich dokumentov a citovať ich. Kedy je lepší ako bežné vyhľadávanie alebo hotový chatbot a kedy nie.'
date: 2026-12-19
key: what-is-rag
service: rag_ai_search
draft: false
reviewed: true
---

RAG (retrieval-augmented generation, generovanie doplnené o vyhľadávanie) je postup, pri ktorom jazykový model najprv vyhľadá relevantné pasáže vo vašich dokumentoch a až potom z nich napíše odpoveď, pričom uvedie, odkiaľ ktorá časť pochádza. Firma ho potrebuje vtedy, keď sa ľudia pýtajú vlastnými slovami, odpovede sú v interných dokumentoch a niekto musí vedieť overiť zdroj. Ak ľudia väčšinou hľadajú konkrétny súbor alebo sa pýtajú na verejne známe veci, často stačí bežné vyhľadávanie alebo hotový chatbot.

## Čo RAG v skutočnosti robí?

Samotný jazykový model pozná iba to, čo bolo v jeho trénovacích dátach. Vaše zmluvy, interné smernice ani minulomesačnú príručku k produktu nikdy nevidel. Keď sa ho na ne opýtate, buď povie, že nevie, alebo, čo je horšie, sebavedomo odpovie niečo, čo len znie správne.

RAG túto medzeru zaplní bez pretrénovania modelu. Myšlienku opísali Lewis a kol. v článku [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) (2020) a základná podoba sa odvtedy nezmenila:

1. **Spracovanie dokumentov.** Dokumenty sa rozdelia na pasáže (angl. chunks) a každá pasáž sa prevedie na vektor, teda číselné vyjadrenie jej významu. Vektory sa uložia do indexu, často popri klasickom fulltextovom indexe.
2. **Vyhľadanie.** Keď niekto položí otázku, systém nájde pasáže, ktoré sa jej týkajú najviac, zvyčajne kombináciou významovej podobnosti a zhody kľúčových slov.
3. **Generovanie.** Model dostane otázku spolu s týmito pasážami a pokyn odpovedať iba z nich a uviesť, ktorá pasáž podporuje ktoré tvrdenie.

Úloha modelu sa tak mení z „pamätaj si všetko“ na „prečítaj si týchto päť strán a starostlivo odpovedz“. A to jazykové modely robia dobre.

## Čím sa RAG líši od bežného vyhľadávania?

Vyhľadávanie vráti dokumenty. RAG vráti odpoveď a dokumenty k nej priloží ako dôkaz.

Ten rozdiel je dôležitý, keď:

- otázka nemá s odpoveďou spoločné slová („Môžem si zobrať notebook ku klientovi do Švajčiarska?“ oproti časti cestovnej smernice s názvom „Vybavenie mimo EÚ“),
- odpoveď je rozdelená medzi dva alebo tri dokumenty,
- človek, ktorý sa pýta, nevie, ktorý dokument hľadať.

Bežné vyhľadávanie je stále lepší nástroj, keď ľudia vedia, čo chcú („rámcová zmluva s dodávateľom X z roku 2025“), alebo keď potrebujú celý dokument, nie jednu vetu z neho. Dobré RAG systémy aj tak stoja na vyhľadávaní: vyhľadanie pasáží _je_ vyhľadávanie a slabý krok vyhľadania je najčastejší dôvod, prečo RAG systém odpovedá zle.

## Prečo nestačí hotový chatbot?

Univerzálni AI asistenti sú dnes veľmi schopní a mnohí umožňujú nahrať súbory alebo pripojiť disk. Pre jedného človeka a niekoľko dokumentov to môže stačiť.

Prestáva to stačiť, keď:

- **Dokumentov je veľa alebo sa často menia.** Ručné nahrávanie súborov nefunguje pri tisícoch strán, ktoré sa aktualizujú každý týždeň.
- **Záleží na prístupových právach.** Finančnú smernicu ani personálny spis by nemal vidieť každý, kto sa vie opýtať. Oprávnenia treba uplatniť už pri vyhľadaní, skôr než sa čokoľvek dostane k modelu.
- **Odpovede musia byť dohľadateľné.** Ak sa podľa odpovede bude konať, niekto si musí vedieť prekliknúť na presnú pasáž, z ktorej pochádza.
- **Chcete mať kontrolu nad tým, kam dáta idú.** Ktorý model text spracúva, kde beží, čo sa loguje a ako dlho, sú rozhodnutia, ktoré možno chcete urobiť sami, a nie prevziať z predvolených nastavení produktu.
- **Chcete merať kvalitu.** Systém na mieru sa dá pri každej zmene otestovať na pevnej sade skutočných otázok.

## Kedy firma RAG naozaj potrebuje?

Užitočné pravidlo: RAG má zmysel, keď platia všetky tri body.

1. **Otázky sa opakujú a kladú sa bežnou rečou.** Váš tím, zákazníci alebo noví kolegovia sa pýtajú stále podobné veci.
2. **Odpovede sú vo vašom vlastnom obsahu.** V príručkách, zmluvách, smerniciach, tiketoch, špecifikáciách či výskumných poznámkach.
3. **Nesprávna odpoveď niečo stojí.** Preto odpoveď potrebuje zdroj, ktorý si niekto vie overiť.

Typické príklady: interný helpdesk nad IT a personálnymi smernicami, podpora, ktorá hľadá v produktovej dokumentácii, právne alebo compliance oddelenie, ktoré sa pýta naprieč zmluvami, či inžinieri, ktorí hľadajú rozhodnutia ukryté v návrhových dokumentoch.

## Kedy je RAG nesprávny nástroj?

Tu je namieste úprimnosť, pretože RAG sa často navrhuje automaticky.

- **Dokumentov je málo a nemenia sa.** Ak sa všetko zmestí do kontextového okna modelu a mení sa zriedka, niekedy stačí dokumenty modelu odovzdať priamo a vrstvu vyhľadávania vynechať.
- **Odpoveďou je číslo v databáze.** „Koľko objednávok sme minulý týždeň odoslali?“ je dopyt nad štruktúrovanými dátami, nie otázka na dokumenty. Lepšie poslúži prevod textu na SQL alebo jednoduchý report.
- **Dokumenty sú nesprávne alebo si protirečia.** RAG verne zopakuje, čo nájde. Ak sa tri verzie smernice navzájom líšia, systém tento rozpor ukáže, čo je užitočné, no nevyrieši ho za vás.
- **Nikto sa nepýta.** Ak je skutočným problémom, že znalosti nikto nezapisuje, prvým krokom je ich zachytiť, nie v nich hľadať.

## Čo robí RAG systém dobrým alebo zlým?

Väčšina kvality pochádza z nenápadných častí:

- **Delenie na pasáže.** Pasáže, ktoré rozdelia tabuľku na dve časti alebo oddelia nadpis od odseku, sa vyhľadávajú zle.
- **Kvalita vyhľadávania.** Hybridné vyhľadávanie (významové aj podľa kľúčových slov) s opätovným zoradením výsledkov (re-ranking) zvyčajne prekoná každý prístup samostatne.
- **Metadáta.** Dátumy, vlastníci dokumentov, verzie a oprávnenia umožňujú odfiltrovať to, čo je zastarané alebo neprístupné.
- **Pokyny na ukotvenie odpovede.** Model má odpovedať z nájdeného textu, citovať ho a povedať „toto som nenašiel“, keď pasáže odpoveď neobsahujú.
- **Vyhodnocovanie.** Testovacia sada skutočných otázok s očakávanými odpoveďami mení pocit „zdá sa to lepšie“ na niečo, čo sa dá po každej zmene overiť.

Na výbere jazykového modelu záleží menej, než ľudia čakajú. Silný model nad slabým vyhľadávaním stále odpovedá zle.

## Ako môže prototyp za jednu noc overiť, či RAG potrebujete?

Na to, aby ste zistili, či RAG rieši váš problém, sa nemusíte vopred rozhodnúť pre platformu. Prototyp nad reprezentatívnou vzorkou vašich dokumentov odpovie na otázku, na ktorej záleží najviac: obstoja odpovede na vašom vlastnom obsahu?

Užitočný test cez noc vyzerá takto:

- vzorka dokumentov, ktorá zodpovedá skutočnej skladbe formátov a kvality, podľa možnosti anonymizovaná,
- malá sada skutočných otázok, ktoré váš tím naozaj kladie, s odpoveďami, ktoré by ste čakali,
- funkčný chat, ktorý na tieto otázky odpovedá a ku každej odpovedi cituje zdrojovú pasáž,
- ráno krátky zoznam otvorených rozhodnutí: ktorý model, kde bude bežať, ako majú fungovať prístupové práva, ktoré zdroje pridať ďalej.

Ak sú odpovede dobré, máte podklad pre ďalší krok. Ak nie, testovacia sada zvyčajne ukáže prečo: či ide o vyhľadávanie, o samotné dokumenty, alebo o otázku, na ktorú by RAG vôbec nemal odpovedať. V oboch prípadoch sa rozhodujete nad niečím funkčným, nie nad prezentáciou.
