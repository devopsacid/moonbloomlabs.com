---
title: 'RAG alebo fine-tuning: čo zvoliť pre firemné znalosti?'
description: 'Fine-tuning mení, ako sa model správa, RAG mení, čo môže čítať. Prečo firemné znalosti zvyčajne potrebujú najprv RAG a kde fine-tuning stále pomáha.'
date: 2026-12-19
key: rag-vs-fine-tuning
service: rag_ai_search
draft: false
reviewed: true
---

Na odpovede z firemných znalostí je zvyčajne správnym začiatkom RAG: fakty zostávajú vo vašich dokumentoch, model ich vie citovať, rešpektuje prístupové práva a zmenu dokumentu zachytí hneď po jeho aktualizácii. Fine-tuning (doladenie modelu na vlastných dátach) je lepší na zmenu toho, ako sa model správa, teda jeho formátu, tónu či zručnosti v úzkej úlohe, než na to, aby ho naučil fakty, ktoré potrebujete spoľahlivo dohľadať. Mnohé vyspelé systémy používajú oboje, no len málokto by mal začínať fine-tuningom.

## Aký je medzi nimi rozdiel, jednou vetou?

- **RAG (retrieval-augmented generation)** model nemení a v momente otázky mu dodá relevantné pasáže z vašich dokumentov.
- **Fine-tuning** znamená ďalšie trénovanie existujúceho modelu na vašich vlastných príkladoch, takže zmeny sa uložia priamo do váh modelu.

Zjednodušene: RAG mení, čo model môže _čítať_. Fine-tuning mení, ako sa model _správa_.

## Prečo fine-tuning zápasí s firemnými faktami?

Láka predstava, že keď model natrénujete na svojich dokumentoch, bude ich „poznať“. V praxi tomu bráni niekoľko vecí.

1. **Fakty sa menia, váhy nie.** Keď sa zmení smernica, RAG index sa dá obnoviť za pár minút. Doladený model si drží starú verziu, kým ho znova nenatrénujete.
2. **Chýbajú spoľahlivé citácie.** Doladený model nevie ukázať pasáž, z ktorej odpoveď pochádza, pretože znalosť je rozptýlená v miliónoch parametrov. Pri všetkom, podľa čoho sa bude konať, je to skutočný problém.
3. **Model si fakty nevybavuje spoľahlivo.** Model, ktorý fakt videl pri trénovaní niekoľkokrát, ho môže zopakovať, mierne nesprávne parafrázovať alebo zmiešať s niečím podobným. Vo všetkých troch prípadoch pritom znie rovnako sebaisto.
4. **Riadenie prístupu sa nedá zabezpečiť.** Každý, kto sa môže modelu pýtať, z neho v princípe dokáže vytiahnuť čokoľvek, na čom bol natrénovaný. Pri RAG sa oprávnenia uplatňujú pri vyhľadaní, takže človek dostane odpoveď len z dokumentov, ktoré smie vidieť.
5. **Odstrániť dáta je ťažké.** Ak treba dokument odstrániť, napríklad preto, že obsahoval osobné údaje, z indexu ho jednoducho zmažete. Z váh modelu ho v praxi odstránite len opätovným trénovaním.

Nič z toho neznamená, že fine-tuning je zlý. Iba to, že na túto konkrétnu úlohu je to nesprávny nástroj.

## Na čo je teda fine-tuning dobrý?

Fine-tuning vyniká, keď problémom je správanie, nie znalosti:

- **Jednotný formát výstupu.** Extrakcia údajov z faktúr do pevnej JSON schémy alebo písanie reportov v štruktúre, ktorú používate.
- **Úzka, opakovaná úloha.** Triedenie tiketov podpory do vašich kategórií alebo smerovanie požiadaviek na správny tím.
- **Tón a terminológia.** Písanie v určitom štýle alebo dôsledné používanie vašej internej slovnej zásoby.
- **Menšie a lacnejšie modely.** Malý model doladený na jednu úlohu sa v nej niekedy vyrovná oveľa väčšiemu univerzálnemu modelu, čo môže znížiť náklady a odozvu, prípadne umožniť jeho prevádzku na vlastnom hardvéri.

Úsporné metódy, napríklad LoRA, ktoré upravujú len malú časť parametrov, fine-tuning oproti minulosti výrazne zlacnili. Stále však potrebuje kvalitnú sadu trénovacích príkladov, testovaciu sadu, ktorá preukáže, že pomohol, a plán pretrénovania, keď sa zmení základný model alebo úloha.

## Ako sa obe možnosti porovnávajú pri firemných znalostiach?

| Otázka                                      | RAG                                               | Fine-tuning                               |
| ------------------------------------------- | ------------------------------------------------- | ----------------------------------------- |
| Vedia odpovede citovať zdroj?               | Áno, už z princípu                                | Nie spoľahlivo                            |
| Ako rýchlo sa prejavia zmeny?               | Po obnovení indexu                                | Po ďalšom trénovaní                       |
| Môžu rôzni používatelia vidieť rôzny obsah? | Áno, filtrom pri vyhľadaní                        | Nie spoľahlivo                            |
| Dá sa dokument odstrániť?                   | Zmazaním z indexu                                 | Opätovným trénovaním                      |
| Čo najviac potrebuje?                       | Čisté dokumenty a dobré vyhľadávanie              | Veľa kvalitných trénovacích príkladov     |
| Kde zvyčajne zlyháva?                       | Slabé vyhľadávanie alebo neporiadok v dokumentoch | Zastarané, zmiešané alebo vymyslené fakty |

## A čo dlhé kontextové okná?

Moderné modely prijmú veľmi dlhé vstupy, takže treťou možnosťou je vynechať oboje a vložiť dokumenty priamo do promptu. Pri malej a stabilnej sade dokumentov to môže byť najjednoduchšie riešenie, ktoré funguje.

Prestáva to fungovať, keď je dokumentov viac, než sa zmestí do kontextového okna, keď za ten istý dlhý vstup platíte pri každej otázke, alebo keď má model nájsť jednu vetu vo veľmi dlhom texte. Vyhľadávanie navyše ponúka prirodzené miesto, kde uplatniť oprávnenia a zaznamenať, ktoré zdroje sa použili. V praxi sa dlhý kontext a RAG dopĺňajú: vyhľadávanie vyberie správny materiál a veľký kontext umožní modelu prečítať ho viac.

## Kedy má zmysel ich kombinovať?

Kombinácia je vo vyspelých systémoch bežná a deľba práce je jasná:

- **RAG dodáva fakty**, aktuálne a so zdrojmi.
- **Doladený model sa stará o správanie**: dodržiava formát odpovede, správnym spôsobom odmieta otázky mimo rozsahu alebo používa vašu terminológiu.

Na poradí záleží. Začnite s RAG a silným univerzálnym modelom. Pripravte si testovaciu sadu skutočných otázok. Fine-tuning sa oplatí až vtedy, keď testovacia sada ukáže problém so správaním, ktorý lepšie pokyny nevyriešia. Riešiť fine-tuningom problém, ktorý je v skutočnosti vo vyhľadávaní, je drahý spôsob, ako zostať na mieste.

## Ako sa rozhodnúť vo vašom prípade?

Väčšinu prípadov rozhodne niekoľko otázok:

- Musia odpovede citovať zdroj, ktorý si niekto vie overiť? **RAG.**
- Mení sa obsah každý mesiac alebo častejšie? **RAG.**
- Majú rôzni ľudia rôzne prístupové práva? **RAG.**
- Je problém v tom, že výstup modelu má nesprávnu formu alebo štýl, hoci informácie má správne? **Zvážte fine-tuning**, ale až po vyskúšaní lepších pokynov a príkladov priamo v prompte.
- Ide o jednu úzku úlohu, ku ktorej už máte tisíce označených príkladov? **Fine-tuning sa môže oplatiť.**

Ak si nie ste istí, je to v poriadku. Na tieto otázky sa najlepšie odpovedá na vlastných dátach, nie v teórii.

## Ako to môže rozhodnúť prototyp za jednu noc?

Najrýchlejšie sa rozhodnete, keď uvidíte, kam sa RAG dostane na vašich dokumentoch, skôr než investujete do trénovacích dát.

Prototyp cez noc pre túto otázku by zvyčajne obsahoval:

- RAG chat nad reprezentatívnou vzorkou vašich dokumentov s citovanými odpoveďami,
- malú testovaciu sadu skutočných otázok a očakávaných odpovedí, spustenú proti prototypu,
- poznámky o tom, kde odpovede zlyhávajú a prečo: vyhľadávanie, kvalita dokumentov alebo správanie modelu,
- ráno otvorené rozhodnutia vrátane toho, či zostávajúca medzera vôbec vyzerá ako úloha pre fine-tuning.

Ak citované odpovede obstoja už teraz, ušetrili ste si trénovací projekt. Ak zaostávajú konkrétnym, opakovateľným spôsobom, viete presne, čo by mal doladený model opraviť, a máte testovaciu sadu, ktorá ukáže, či sa to podarilo.
