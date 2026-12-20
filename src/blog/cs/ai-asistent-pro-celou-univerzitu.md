---
title: 'Co potřebuje AI asistent pro celou univerzitu?'
description: 'AI asistent pro tisíce studentů a zaměstnanců nestojí na modelu, ale na zdrojích, citacích a aktuálnosti. Co jsme se naučili u STU AI Platform.'
date: 2026-12-20
key: university-ai-assistant
service: rag_ai_search
draft: false
reviewed: false
---

AI asistent pro celou univerzitu potřebuje čtyři věci: jasně určené zdroje, ze kterých smí odpovídat, odpovědi s odkazem na tyto zdroje, způsob, jak zdroje udržet aktuální, a přihlášení, které ví, kdo se ptá. Samotný jazykový model je z tohoto seznamu ta nejmenší starost. Níže je to rozepsáno na příkladu [STU AI Platform, u které jsme mentorovali a vedli univerzitní tým](/cs/projekty/#stubarag) a kterou používá více než 15 000 studentů a zaměstnanců.

## Proč nestačí dát studentům běžný chatbot?

Univerzální chatbot nezná studijní řád vaší fakulty, termíny tohoto semestru ani to, který formulář se podává na studijní oddělení. Když se ho na ně zeptáte, buď přizná, že neví, nebo, což je horší, odpoví něco, co jen zní pravděpodobně. Na univerzitě, kde podle odpovědi někdo podá žádost nebo zmešká termín, je to skutečný problém.

Proto takový asistent stojí na RAG: nejprve vyhledá relevantní pasáže v univerzitních dokumentech a teprve potom z nich napíše odpověď. Jak RAG funguje, jsme popsali v článku [Co je RAG a kdy ho firma opravdu potřebuje?](/cs/blog/co-je-rag/). Tady se zaměříme na to, co je jiné, když se ptá celá univerzita.

## Odkud smí asistent odpovídat?

První rozhodnutí není technické. Je to seznam zdrojů, za kterými si univerzita stojí: studijní řád, směrnice, stránky fakult a ústavů, harmonogram akademického roku, informace o předmětech. Každý zdroj potřebuje vlastníka, který ví, zda je text platný.

Bez toho se do indexu dostanou staré verze, koncepty a duplicity a asistent je bude věrně citovat. RAG neumí rozlišit platnou směrnici od té, kterou před dvěma lety nahradila nová. To musí vědět ten, kdo zdroje vybírá.

## Proč je citace důležitější než pěkná odpověď?

Student, který dostane odpověď o termínu zápisu, si ji potřebuje umět ověřit. Odpověď s odkazem na konkrétní pasáž konkrétního dokumentu mu to umožní za pár sekund. Odpověď bez zdroje ho nechává jen věřit.

Citace pomáhají i těm, kdo systém provozují. Když je odpověď špatná, citace ukáže, zda chyba vznikla při vyhledání (našla se nesprávná pasáž), ve zdroji (pasáž je zastaralá) nebo při generování (model pasáž špatně pochopil). Každá z těchto chyb se opravuje jinak.

## Jak zvládnout různé uživatele?

Na univerzitě se ptá prvák, doktorand, pedagog i administrativa a každý potřebuje něco jiného. Pomáhá několik věcí:

- **Přihlášení univerzitním účtem.** Asistent ví, že se ptá člen univerzity, a přístup lze řídit tak, jak je univerzita zvyklá.
- **Více kanálů.** Někdo otevře webový chat, jiný se ptá tam, kde už je, například na Discordu. STU AI Platform podporuje obojí.
- **Metadata u zdrojů.** Fakulta, platnost a typ dokumentu umožňují odfiltrovat to, co se dané otázky netýká.
- **Upřímné „nevím“.** Když zdroje odpověď neobsahují, asistent to má říct a doporučit, kam se obrátit.

## Proč nestačí jen podobnost textu?

Univerzitní informace jsou plné vztahů: předmět patří ke studijnímu programu, program k fakultě, směrnice odkazuje na jinou směrnici. Čistě vektorové vyhledávání podle podobnosti tyto vztahy nevidí. Proto STU AI Platform kombinuje klasické vyhledávání s grafovým přístupem [LightRAG](https://arxiv.org/abs/2410.05779), který při vyhledávání využívá i vztahy mezi entitami v textech.

Grafové vyhledávání není povinná výbava každého RAG systému. Vyplatí se tam, kde odpověď závisí na tom, jak spolu věci souvisejí, a ne jen na tom, která pasáž zní nejpodobněji.

## Jak udržet odpovědi aktuální?

Univerzita se mění každý semestr. Termíny se posouvají, směrnice se novelizují, předměty přibývají a zanikají. Asistent, který odpovídá ze zdrojů starých rok, je horší než žádný.

V praxi to znamená pravidelný a automatický přenos zdrojů do indexu, odstraňování neplatných verzí a sadu skutečných otázek, na které se po každé změně ověří, že odpovědi stále sedí. Provoz takového systému je proto stejně důležitý jako jeho první verze.

## Co si z toho může vzít firma?

Firma s tisíci zaměstnanci řeší totéž co univerzita: hodně dokumentů, různé skupiny lidí, potřebu ověřit zdroj a obsah, který se neustále mění. Pokud uvažujete o interním AI asistentovi, začněte seznamem zdrojů a několika desítkami skutečných otázek. Prototyp nad nimi za jednu noc ukáže, zda odpovědi obstojí na vašem vlastním obsahu.
