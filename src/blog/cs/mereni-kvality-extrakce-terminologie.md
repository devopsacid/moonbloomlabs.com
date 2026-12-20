---
title: 'Jak měřit kvalitu automatické extrakce terminologie?'
description: 'Jazykový model umí z dokumentů vytáhnout termíny za pár minut. Jak zjistit, zda jsou správné, a proč k tomu stále potřebujete člověka a zlatý dataset.'
date: 2026-12-20
key: measuring-terminology-extraction
service: knowledge_management
draft: false
reviewed: false
---

Kvalitu automatické extrakce terminologie měříte tak, že výsledek porovnáte se zlatým datasetem, tedy se seznamem termínů, který pro stejné dokumenty schválili odborníci. Z porovnání vycházejí dvě základní čísla: přesnost (kolik z navržených termínů jsou skutečně termíny) a úplnost (kolik skutečných termínů systém našel). Bez zlatého datasetu se dá kvalita jen odhadovat. Na tomto principu stojí [language-analytics, který vznikl v Moonbloom Labs ve spolupráci s EUBA](/cs/projekty/#language-analytics).

## Proč je terminologie vůbec problém?

Každý obor má vlastní jazyk. Zákon, metodika nebo technická norma používají termíny, které mají přesný význam, a když je překladatel, analytik nebo nový kolega pochopí špatně, chyba se šíří dál. Firmy a instituce si proto vedou glosáře: seznam termínů s definicí, překladem a oblastí, do které patří.

Ručně sestavený glosář je spolehlivý, ale pomalý. U stovek dokumentů je to práce na měsíce a i potom zůstává otázka, zda něco nechybí.

## Co dnes zvládne jazykový model?

Jazykový model umí z odborného textu navrhnout seznam termínů velmi rychle a často překvapivě dobře. Má však tři slabiny, na kterých u terminologie záleží:

- **Navrhuje i běžná slovní spojení.** Ne každé víceslovné spojení je termín.
- **Výsledek se mění.** Stejný dokument a mírně jiná formulace pokynu mohou dát jiný seznam.
- **Neumí říct, odkud termín vzal.** Bez vazby na konkrétní místo v dokumentu se návrh těžko ověřuje.

Přehled metod automatické extrakce termínů, od statistických po neuronové, nabízí článek [The Recent Advances in Automatic Term Extraction: A survey](https://arxiv.org/abs/2301.06767). Společný závěr je, že bez důsledného vyhodnocení se metody nedají porovnat.

## Co je zlatý dataset a jak se s ním měří?

Zlatý dataset je sada dokumentů, ve které odborníci označili všechny termíny. Když ho jednou máte a „zmrazíte“, tedy dál ho neměníte, můžete na něm porovnat jakoukoli metodu nebo změnu:

- **Přesnost** říká, kolik procent navržených termínů je ve zlatém datasetu. Nízká přesnost znamená hodně šumu, který musí někdo ručně vyhodit.
- **Úplnost** říká, kolik procent termínů ze zlatého datasetu systém našel. Nízká úplnost znamená, že glosář bude mít díry.
- **F1** spojuje obě čísla do jednoho, aby se varianty daly snadno seřadit.

Důležité je, že zlatý dataset se nemění spolu se systémem. Jinak byste měřili pohyblivý cíl a každé zlepšení by mohlo být jen změnou pravidel.

## Proč hybridní postup s člověkem?

V praxi se nejlépe osvědčuje kombinace: stroj navrhne, člověk rozhodne. Model a další metody připraví kandidáty, každý kandidát má odkaz na dokument, stranu a přesný rozsah znaků a recenzent ho schválí, upraví, sloučí s jiným nebo zamítne.

Takový postup je rychlejší než ruční sestavování a spolehlivější než čistě automatický výstup. Každé rozhodnutí recenzenta se navíc zapisuje do auditního záznamu, takže je jasné, kdo co a kdy schválil.

## Jak to dělá language-analytics?

language-analytics čte slovenské odborné dokumenty ve formátech PDF, DOCX, DOC, XLSX a HTML a skeny zpracuje přes OCR. Navržené termíny doplňuje o definice, anglické ekvivalenty a subdomény. Každé vygenerované pole odkazuje na zdrojový úryvek, takže si ho recenzent vždy může ověřit. Kvalitu průběžně měří vůči zmrazeným zlatým datasetům. Repozitář projektu obsahuje 193 zdrojových souborů v šesti doménách.

## Co říká výzkum?

Porovnání dvou přístupů, extrakce s pomocí promptů a hybridního terminologického postupu, se věnuje náš vědecký článek _Measuring the Quality of Monolingual Automatic Terminology Extraction. A comparative case study of prompt assistance and a hybrid terminology workflow_ (Jozef Štefčík, Filip Kalaš, Michal Maxian, Boris Hnila). Článek je v recenzním řízení. Po publikování ho doplníme do sekce [Výzkum](/cs/projekty/#research).

## Kdy se vám to vyplatí?

Pokud máte stovky odborných dokumentů, glosář, který nikdo nestíhá udržovat, nebo překladatele, kteří potřebují konzistentní terminologii, začněte malým vzorkem. Na několika dokumentech se dá rychle ukázat, jaké termíny stroj navrhne, kolik z nich obstojí a kolik práce zůstane na recenzentovi.
