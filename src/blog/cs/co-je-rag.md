---
title: 'Co je RAG a kdy ho firma opravdu potřebuje?'
description: 'RAG umožňuje jazykovému modelu odpovídat z vašich vlastních dokumentů a citovat je. Kdy je lepší než běžné vyhledávání nebo hotový chatbot a kdy ne.'
date: 2026-12-19
key: what-is-rag
service: rag_ai_search
draft: false
reviewed: true
---

RAG (retrieval-augmented generation, generování s vyhledáváním) je postup, při kterém jazykový model nejdřív vyhledá relevantní pasáže ve vašich vlastních dokumentech a teprve potom na jejich základě napíše odpověď, včetně odkazu na to, odkud která část pochází. Firma ho potřebuje tehdy, když se lidé ptají vlastními slovy, odpovědi jsou v interních dokumentech a někdo musí mít možnost zdroj ověřit. Pokud lidé většinou hledají konkrétní soubor nebo se ptají na veřejně dostupné znalosti, často stačí běžné vyhledávání nebo hotový chatbot.

## Co RAG vlastně dělá?

Jazykový model sám o sobě zná jen to, co bylo v jeho trénovacích datech. Nikdy neviděl vaše smlouvy, interní směrnice ani loňský návod k produktu. Když se ho na ně zeptáte, buď řekne, že neví, nebo, což je horší, sebejistě odpoví něco, co jen zní správně.

RAG tuto mezeru zavírá bez přetrénování modelu. Myšlenku popsali Lewis a kol. v článku [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) (2020) a základní podoba se od té doby nezměnila:

1. **Zpracování dokumentů.** Dokumenty se rozdělí na pasáže (angl. chunks) a každá pasáž se převede na vektor, číselnou reprezentaci jejího významu. Vektory se uloží do indexu, často vedle klasického indexu klíčových slov.
2. **Vyhledání.** Když někdo položí otázku, systém najde pasáže, které k ní mají nejblíž, obvykle kombinací sémantické podobnosti a shody klíčových slov.
3. **Generování.** Model dostane otázku spolu s těmito pasážemi a pokyn odpovídat jen z nich a uvést, která pasáž podporuje které tvrzení.

Úloha modelu se mění z „pamatuj si všechno“ na „přečti těchto pět stránek a pečlivě odpověz“. A to jazykové modely umějí dobře.

## Čím se RAG liší od běžného vyhledávání?

Vyhledávání vrací dokumenty. RAG vrací odpověď a dokumenty k ní přikládá jako důkaz.

Ten rozdíl je podstatný, když:

- otázka nemá s odpovědí společná slova („Můžu si vzít notebook ke klientovi do Švýcarska?“ oproti části cestovní směrnice s nadpisem „Vybavení mimo EU“),
- odpověď je rozložená ve dvou nebo třech dokumentech,
- tazatel neví, jaký dokument hledat.

Běžné vyhledávání je pořád lepší nástroj, když lidé vědí, co chtějí („rámcová smlouva s dodavatelem X z roku 2025“), nebo když potřebují celý dokument, ne jednu větu z něj. Dobré RAG systémy mají vyhledávání stejně pod sebou: vyhledání pasáží _je_ vyhledávání a slabý krok vyhledání je nejčastější důvod, proč RAG systém odpovídá špatně.

## Proč nepoužít hotového chatbota?

Univerzální asistenti jsou dnes velmi schopní a mnozí umožňují nahrát soubory nebo připojit disk. Pro jednoho člověka, který pracuje s pár dokumenty, to může stačit.

Obvykle to přestane stačit, když:

- **Dokumentů je hodně nebo se často mění.** Ruční nahrávání souborů se neškáluje na tisíce stránek, které se aktualizují každý týden.
- **Záleží na přístupových právech.** Finanční směrnici a personální spis by neměl vidět každý, kdo se může zeptat. Oprávnění se musí uplatnit už při vyhledávání, dřív než se cokoli dostane k modelu.
- **Odpovědi musí být dohledatelné.** Pokud se podle odpovědi bude jednat, někdo musí mít možnost prokliknout se na přesnou pasáž, ze které vzešla.
- **Potřebujete mít pod kontrolou, kam data putují.** Který model text zpracovává, kde běží, co se loguje a jak dlouho, jsou rozhodnutí, která možná chcete udělat sami, a ne převzít z výchozího nastavení produktu.
- **Chcete měřit kvalitu.** Vlastní systém lze po každé změně otestovat na pevné sadě skutečných otázek.

## Kdy firma RAG opravdu potřebuje?

Užitečné pravidlo: RAG má smysl, když platí všechny tři podmínky.

1. **Otázky se opakují a jsou formulované přirozeným jazykem.** Váš tým, zákazníci nebo noví kolegové se ptají na podobné věci pořád dokola.
2. **Odpovědi jsou ve vašem vlastním obsahu.** V návodech, smlouvách, směrnicích, ticketech, specifikacích, výzkumných poznámkách.
3. **Chybná odpověď něco stojí.** Odpovědi proto potřebují zdroj, který lze ověřit.

Typické příklady: interní helpdesk nad IT a personálními směrnicemi, pracovníci podpory, kteří hledají v produktové dokumentaci, právní nebo compliance tým, který se ptá napříč smlouvami, inženýři, kteří dohledávají rozhodnutí zahrabaná v návrhových dokumentech.

## Kdy je RAG špatný nástroj?

Tady je na místě upřímnost, protože RAG se často navrhuje automaticky.

- **Dokumentů je málo a nemění se.** Pokud se všechno vejde do kontextového okna modelu a mění se jen zřídka, lze dokumenty někdy předat přímo a vrstvu vyhledávání vynechat.
- **Odpovědí je číslo v databázi.** „Kolik objednávek jsme minulý týden odeslali?“ je dotaz nad strukturovanými daty, ne otázka nad dokumenty. Lépe poslouží převod textu na SQL nebo jednoduchý report.
- **Dokumenty jsou chybné nebo si odporují.** RAG věrně opakuje, co najde. Pokud se tři verze směrnice neshodují, systém ten rozpor ukáže, což je užitečné, ale nevyřeší ho za vás.
- **Nikdo se neptá.** Pokud je skutečným problémem to, že se znalosti nikdy nezapisují, prvním krokem je zachytit je, ne v nich vyhledávat.

## Co dělá RAG systém dobrým nebo špatným?

Většina kvality pochází z nenápadných částí:

- **Dělení na pasáže.** Pasáže, které rozdělí tabulku napůl nebo oddělí nadpis od odstavce, se vyhledávají špatně.
- **Kvalita vyhledávání.** Hybridní vyhledávání (sémantické a podle klíčových slov) s krokem přeřazení výsledků obvykle překoná každý z přístupů samostatně.
- **Metadata.** Data, vlastníci dokumentů, verze a oprávnění umožňují odfiltrovat, co je zastaralé nebo nepřístupné.
- **Pokyny k ukotvení odpovědí.** Model by měl odpovídat z vyhledaného textu, citovat ho a říct „tohle jsem nenašel“, když pasáže odpověď neobsahují.
- **Vyhodnocování.** Testovací sada skutečných otázek s očekávanými odpověďmi promění pocit „zdá se to lepší“ v něco, co lze po každé změně ověřit.

Volba jazykového modelu je méně důležitá, než lidé čekají. Silný model nad špatným vyhledáváním stále odpovídá špatně.

## Jak může prototyp za jednu noc ověřit, jestli RAG potřebujete?

Abyste zjistili, jestli RAG sedí na váš problém, nemusíte se rozhodovat pro platformu. Prototyp nad reprezentativním vzorkem vašich dokumentů odpoví na otázku, na které záleží nejdřív: obstojí odpovědi na vašem vlastním obsahu?

Užitečný test přes noc vypadá takto:

- vzorek dokumentů, který odráží skutečnou směs formátů a kvality, pokud možno anonymizovaný,
- malá sada skutečných otázek, které váš tým opravdu klade, s odpověďmi, které byste čekali,
- funkční chat, který na tyto otázky odpovídá a ke každé odpovědi cituje zdrojovou pasáž,
- krátký seznam otevřených rozhodnutí na ráno: který model, kde poběží, jak mají fungovat přístupová práva, které zdroje přidat jako další.

Pokud jsou odpovědi dobré, máte podklad pro další krok. Pokud nejsou, testovací sada obvykle ukáže proč, ať už je to vyhledávání, samotné dokumenty, nebo otázka, na kterou by RAG vůbec neměl odpovídat. Tak či tak se rozhodujete nad něčím funkčním, ne nad slajdem.
