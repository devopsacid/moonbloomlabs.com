---
title: 'Ako merať kvalitu automatickej extrakcie terminológie?'
description: 'Jazykový model vie z dokumentov vytiahnuť termíny za pár minút. Ako zistiť, či sú správne, a prečo pri tom stále potrebujete človeka a zlatý dataset.'
date: 2026-12-20
key: measuring-terminology-extraction
service: knowledge_management
draft: false
reviewed: true
---

Kvalitu automatickej extrakcie terminológie meriate tak, že výsledok porovnáte so zlatým datasetom, teda so zoznamom termínov, ktorý pre rovnaké dokumenty schválili odborníci. Z porovnania vychádzajú dve základné čísla: presnosť (koľko z navrhnutých termínov je naozaj termínmi) a úplnosť (koľko skutočných termínov systém našiel). Bez zlatého datasetu sa dá kvalita len odhadovať. Na tomto princípe stojí [language-analytics, ktorý vznikol v Moonbloom Labs v spolupráci s EUBA](/sk/projekty/#language-analytics).

## Prečo je terminológia vôbec problém?

Každý odbor má vlastný jazyk. Zákon, metodika alebo technická norma používajú termíny, ktoré majú presný význam, a keď ich prekladateľ, analytik alebo nový kolega pochopí zle, chyba sa šíri ďalej. Firmy a inštitúcie si preto vedú glosáre: zoznam termínov s definíciou, prekladom a oblasťou, do ktorej patria.

Ručne zostavený glosár je spoľahlivý, ale pomalý. Pri stovkách dokumentov je to práca na mesiace a aj potom zostáva otázka, či niečo nechýba.

## Čo dnes zvládne jazykový model?

Jazykový model vie z odborného textu navrhnúť zoznam termínov veľmi rýchlo a často prekvapivo dobre. Má však tri slabiny, na ktorých pri terminológii záleží:

- **Navrhuje aj bežné slovné spojenia.** Nie každé viacslovné spojenie je termín.
- **Výsledok sa mení.** Rovnaký dokument a mierne iná formulácia pokynu môžu dať iný zoznam.
- **Nevie povedať, odkiaľ termín vzal.** Bez väzby na konkrétne miesto v dokumente sa návrh ťažko overuje.

Prehľad metód automatickej extrakcie termínov, od štatistických po neurónové, ponúka článok [The Recent Advances in Automatic Term Extraction: A survey](https://arxiv.org/abs/2301.06767). Spoločný záver je, že bez dôsledného vyhodnotenia sa metódy nedajú porovnať.

## Čo je zlatý dataset a ako sa s ním meria?

Zlatý dataset je sada dokumentov, v ktorej odborníci označili všetky termíny. Keď ho raz máte a „zmrazíte“, teda ďalej ho nemeníte, môžete na ňom porovnať akúkoľvek metódu alebo zmenu:

- **Presnosť** hovorí, koľko percent navrhnutých termínov je v zlatom datasete. Nízka presnosť znamená veľa šumu, ktorý musí niekto ručne vyhodiť.
- **Úplnosť** hovorí, koľko percent termínov zo zlatého datasetu systém našiel. Nízka úplnosť znamená, že glosár bude mať diery.
- **F1** spája obe čísla do jedného, aby sa varianty dali ľahko zoradiť.

Dôležité je, že zlatý dataset sa nemení spolu so systémom. Inak by ste merali pohyblivý cieľ a každé zlepšenie by mohlo byť len zmenou pravidiel.

## Prečo hybridný postup s človekom?

V praxi sa najlepšie osvedčuje kombinácia: stroj navrhne, človek rozhodne. Model a ďalšie metódy pripravia kandidátov, každý kandidát má odkaz na dokument, stranu a presný rozsah znakov a recenzent ho schváli, upraví, zlúči s iným alebo zamietne.

Takýto postup je rýchlejší než ručné zostavovanie a spoľahlivejší než čisto automatický výstup. Každé rozhodnutie recenzenta sa navyše zapisuje do auditného záznamu, takže je jasné, kto čo a kedy schválil.

## Ako to robí language-analytics?

language-analytics číta slovenské odborné dokumenty vo formátoch PDF, DOCX, DOC, XLSX a HTML a skeny spracuje cez OCR. Navrhnuté termíny dopĺňa o definície, anglické ekvivalenty a poddomény. Každé vygenerované pole odkazuje na zdrojový úryvok, takže recenzent si ho vždy môže overiť. Kvalitu priebežne meria voči zmrazeným zlatým datasetom. Repozitár projektu obsahuje 193 zdrojových súborov v šiestich doménach.

## Čo hovorí výskum?

Porovnaniu dvoch prístupov, extrakcie s pomocou promptov a hybridného terminologického postupu, sa venuje náš vedecký článok _Measuring the Quality of Monolingual Automatic Terminology Extraction. A comparative case study of prompt assistance and a hybrid terminology workflow_ (Jozef Štefčík, Filip Kalaš, Michal Maxian, Boris Hnila). Článok je v recenznom konaní. Po publikovaní ho doplníme do sekcie [Výskum](/sk/projekty/#research).

## Kedy sa vám to oplatí?

Ak máte stovky odborných dokumentov, glosár, ktorý nikto nestíha udržiavať, alebo prekladateľov, ktorí potrebujú konzistentnú terminológiu, začnite malou vzorkou. Na niekoľkých dokumentoch sa dá rýchlo ukázať, aké termíny stroj navrhne, koľko z nich obstojí a koľko práce zostane na recenzentovi.
