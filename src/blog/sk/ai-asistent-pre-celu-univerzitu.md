---
title: 'Čo treba na AI asistenta pre celú univerzitu?'
description: 'AI asistent pre tisíce študentov a zamestnancov nestojí na modeli, ale na zdrojoch, citáciách a aktuálnosti. Čo sme sa naučili pri STU AI Platform.'
date: 2026-12-20
key: university-ai-assistant
service: rag_ai_search
draft: false
reviewed: true
---

AI asistent pre celú univerzitu potrebuje štyri veci: jasne určené zdroje, z ktorých smie odpovedať, odpovede s odkazom na tieto zdroje, spôsob, ako zdroje udržať aktuálne, a prihlásenie, ktoré vie, kto sa pýta. Samotný jazykový model je z tohto zoznamu tá najmenšia starosť. Nižšie je to rozpísané na príklade [STU AI Platform, pri ktorej sme mentorovali a viedli univerzitný tím](/sk/projekty/#stubarag) a ktorú používa viac ako 15 000 študentov a zamestnancov.

## Prečo nestačí dať študentom bežný chatbot?

Univerzálny chatbot nepozná študijný poriadok vašej fakulty, termíny tohto semestra ani to, ktorý formulár sa podáva na študijné oddelenie. Keď sa ho na ne opýtate, buď prizná, že nevie, alebo, čo je horšie, odpovie niečo, čo len znie pravdepodobne. Na univerzite, kde podľa odpovede niekto podá žiadosť alebo zmešká termín, je to skutočný problém.

Preto takýto asistent stojí na RAG: najprv vyhľadá relevantné pasáže v univerzitných dokumentoch a až potom z nich napíše odpoveď. Ako RAG funguje, sme opísali v článku [Čo je RAG a kedy ho firma naozaj potrebuje?](/sk/blog/co-je-rag/). Tu sa zameriame na to, čo je iné, keď sa pýta celá univerzita.

## Odkiaľ smie asistent odpovedať?

Prvé rozhodnutie nie je technické. Je to zoznam zdrojov, za ktorými si univerzita stojí: študijný poriadok, smernice, stránky fakúlt a ústavov, harmonogram akademického roka, informácie o predmetoch. Každý zdroj potrebuje vlastníka, ktorý vie, či je text platný.

Bez toho sa do indexu dostanú staré verzie, koncepty a duplicity a asistent ich bude verne citovať. RAG nevie rozlíšiť platnú smernicu od tej, ktorú pred dvoma rokmi nahradila nová. To musí vedieť ten, kto zdroje vyberá.

## Prečo je citácia dôležitejšia než pekná odpoveď?

Študent, ktorý dostane odpoveď o termíne zápisu, si ju potrebuje vedieť overiť. Odpoveď s odkazom na konkrétnu pasáž konkrétneho dokumentu mu to umožní za pár sekúnd. Odpoveď bez zdroja ho necháva len veriť.

Citácie pomáhajú aj tým, ktorí systém prevádzkujú. Keď je odpoveď zlá, citácia ukáže, či chyba vznikla vo vyhľadaní (našla sa nesprávna pasáž), v zdroji (pasáž je zastaraná) alebo v generovaní (model pasáž zle pochopil). Každá z týchto chýb sa opravuje inak.

## Ako zvládnuť rôznych používateľov?

Na univerzite sa pýta prvák, doktorand, pedagóg aj administratíva a každý potrebuje niečo iné. Pomáha niekoľko vecí:

- **Prihlásenie univerzitným účtom.** Asistent vie, že sa pýta člen univerzity, a prístup sa dá riadiť tak, ako je univerzita zvyknutá.
- **Viac kanálov.** Niekto otvorí webový chat, iný sa pýta tam, kde už je, napríklad na Discorde. STU AI Platform podporuje oba.
- **Metadáta pri zdrojoch.** Fakulta, platnosť a typ dokumentu umožňujú odfiltrovať to, čo sa danej otázky netýka.
- **Úprimné „neviem“.** Keď zdroje odpoveď neobsahujú, asistent to má povedať a odporučiť, kam sa obrátiť.

## Prečo nestačí len podobnosť textu?

Univerzitné informácie sú plné vzťahov: predmet patrí k študijnému programu, program k fakulte, smernica odkazuje na inú smernicu. Čisto vektorové vyhľadávanie podľa podobnosti tieto vzťahy nevidí. Preto STU AI Platform kombinuje klasické vyhľadávanie s grafovým prístupom [LightRAG](https://arxiv.org/abs/2410.05779), ktorý pri vyhľadávaní využíva aj vzťahy medzi entitami v textoch.

Grafové vyhľadávanie nie je povinná výbava každého RAG systému. Oplatí sa tam, kde odpoveď závisí od toho, ako spolu veci súvisia, a nielen od toho, ktorá pasáž znie najpodobnejšie.

## Ako udržať odpovede aktuálne?

Univerzita sa mení každý semester. Termíny sa posúvajú, smernice sa novelizujú, predmety pribúdajú a zanikajú. Asistent, ktorý odpovedá zo zdrojov spred roka, je horší než žiadny.

V praxi to znamená pravidelný a automatický prenos zdrojov do indexu, odstraňovanie neplatných verzií a sadu skutočných otázok, na ktorej sa po každej zmene overí, že odpovede stále sedia. Prevádzka takého systému je preto rovnako dôležitá ako jeho prvá verzia.

## Čo si z toho môže vziať firma?

Firma s tisíckami zamestnancov rieši to isté ako univerzita: veľa dokumentov, rôzne skupiny ľudí, potrebu overiť zdroj a obsah, ktorý sa stále mení. Ak uvažujete o internom AI asistentovi, začnite zoznamom zdrojov a niekoľkými desiatkami skutočných otázok. Prototyp nad nimi za jednu noc ukáže, či odpovede obstoja na vašom vlastnom obsahu.
