---
title: 'RAG, nebo fine-tuning: co zvolit pro firemní znalosti?'
description: 'Fine-tuning mění, jak se model chová; RAG mění, co může číst. Proč firemní znalosti obvykle potřebují nejdřív RAG a kde fine-tuning pořád pomáhá.'
date: 2026-12-19
key: rag-vs-fine-tuning
service: rag_ai_search
draft: false
reviewed: true
---

Pro odpovídání na otázky z firemních znalostí je RAG obvykle správný začátek: fakta nechává ve vašich dokumentech, umí je citovat, respektuje přístupová práva a změny převezme, jakmile se dokument aktualizuje. Fine-tuning je lepší ve změně toho, jak se model chová (formát, tón nebo dovednost v úzce vymezené úloze), než v tom, aby ho naučil fakta, která potřebujete spolehlivě dohledat. Mnoho vyspělých systémů používá obojí, ale jen málokterý by měl začít fine-tuningem.

## Jaký je mezi nimi rozdíl, každý jednou větou?

- **RAG (retrieval-augmented generation)** nechává model beze změny a ve chvíli, kdy padne otázka, mu předá relevantní pasáže z vašich dokumentů.
- **Fine-tuning** pokračuje v trénování existujícího modelu na vašich vlastních příkladech, takže změny jsou uložené ve vahách modelu.

Zjednodušeně: RAG mění, co model může _číst_. Fine-tuning mění, jak se model _chová_.

## Proč si fine-tuning neporadí s firemními fakty?

Láká představa, že když model natrénujete na svých dokumentech, bude je „znát“. V praxi tomu brání několik věcí.

1. **Fakta se mění, váhy ne.** Když se směrnice aktualizuje, index RAG se dá obnovit za pár minut. Model po fine-tuningu si drží starou verzi, dokud ho znovu nenatrénujete.
2. **Žádné spolehlivé citace.** Model po fine-tuningu neumí ukázat na pasáž, ze které odpověď vzešla, protože znalost je rozptýlená v milionech parametrů. U všeho, podle čeho bude někdo jednat, je to skutečný problém.
3. **Vybavování je nevyrovnané.** Model, který fakt viděl při trénování několikrát, ho může zopakovat, mírně chybně přeformulovat, nebo smíchat s něčím podobným. Ve všech třech případech přitom zní stejně sebejistě.
4. **Řízení přístupu nesedí.** Každý, kdo se může modelu ptát, z něj může v principu vytáhnout cokoli, na čem byl trénovaný. U RAG se oprávnění uplatňují při vyhledávání, takže člověk dostane jen odpovědi sestavené z dokumentů, které smí vidět.
5. **Smazat data je těžké.** Pokud se dokument musí odstranit, například proto, že obsahoval osobní údaje, z indexu ho prostě smažete. Odstranit ho z vah modelu v praxi znamená trénovat znovu.

Nic z toho neznamená, že je fine-tuning špatný. Jen je to nesprávný nástroj právě na tuto práci.

## K čemu je tedy fine-tuning dobrý?

Fine-tuning vyniká, když je problémem chování, ne znalosti:

- **Jednotný formát výstupu.** Vytahování polí z faktur do pevně daného JSON schématu nebo psaní reportů ve firemní struktuře.
- **Úzká, opakovaná úloha.** Třídění požadavků podpory do vašich kategorií nebo směrování žádostí na správný tým.
- **Tón a terminologie.** Psaní v určitém stylu nebo důsledné používání vaší interní terminologie.
- **Menší a levnější modely.** Malý model po fine-tuningu na jednu úlohu se v ní někdy vyrovná mnohem většímu univerzálnímu modelu, což může snížit náklady a latenci nebo umožnit provoz na vlastním hardwaru.

Úsporné metody jako LoRA udělaly fine-tuning mnohem levnějším, než býval. Pořád ale potřebuje kvalitní sadu trénovacích příkladů, testovací sadu, která prokáže, že pomohl, a plán na nové trénování, když se změní základní model nebo úloha.

## Jak si stojí pro firemní znalosti?

| Otázka                                   | RAG                                            | Fine-tuning                              |
| ---------------------------------------- | ---------------------------------------------- | ---------------------------------------- |
| Můžou odpovědi citovat zdroj?            | Ano, už z principu                             | Ne spolehlivě                            |
| Jak rychle se projeví aktualizace?       | Po obnovení indexu                             | Po dalším trénování                      |
| Můžou různí uživatelé vidět různý obsah? | Ano, filtruje se při vyhledávání               | Ne spolehlivě                            |
| Dá se dokument odstranit?                | Smažete ho z indexu                            | Model se musí přetrénovat                |
| Co hlavně potřebuje?                     | Čisté dokumenty a dobré vyhledávání            | Mnoho kvalitních trénovacích příkladů    |
| Kde obvykle selhává?                     | Slabé vyhledávání nebo nepořádek v dokumentech | Zastaralá, smíchaná nebo vymyšlená fakta |

## A co dlouhá kontextová okna?

Moderní modely přijímají velmi dlouhé vstupy, takže třetí možností je obojí vynechat a dokumenty vložit přímo do promptu. Pro malou a stabilní sadu dokumentů to může být nejjednodušší funkční řešení.

Přestává to dobře fungovat, když je dokumentů víc, než se vejde do kontextového okna, když za stejný dlouhý vstup platíte u každé otázky, nebo když model musí najít jednu větu ve velmi dlouhém textu. Vyhledávání vám navíc dává přirozené místo, kde uplatnit oprávnění a zaznamenat, které zdroje byly použity. V praxi se dlouhý kontext a RAG doplňují: vyhledávání vybere správný materiál a velký kontext dovolí modelu přečíst ho víc.

## Kdy dává smysl je kombinovat?

Ve vyspělých systémech je kombinace běžná a rozdělení práce je jasné:

- **RAG dodává fakta**, aktuální a se zdroji.
- **Model po fine-tuningu řeší chování**: drží formát odpovědí, správným způsobem odmítá otázky mimo rozsah nebo používá vaši terminologii.

Na pořadí záleží. Začněte s RAG a silným univerzálním modelem. Sestavte testovací sadu skutečných otázek. Fine-tuning stojí za námahu teprve tehdy, když testovací sada ukáže problém v chování, který lepší pokyny nevyřeší. Fine-tuning na opravu něčeho, co je ve skutečnosti problém vyhledávání, je drahý způsob, jak zůstat na místě.

## Jak se rozhodnout ve vašem případě?

Většinu případů rozhodne několik otázek:

- Musí odpovědi citovat zdroj, který někdo může ověřit? **RAG.**
- Mění se obsah jednou za měsíc nebo častěji? **RAG.**
- Mají různí lidé různá přístupová práva? **RAG.**
- Je problém v tom, že výstup modelu má špatnou podobu nebo styl, i když obsahuje správné informace? **Zvažte fine-tuning**, ale až poté, co vyzkoušíte lepší pokyny a příklady v promptu.
- Jde o jednu úzkou úlohu, pro kterou už máte tisíce označených příkladů? **Fine-tuning se může vyplatit.**

Pokud si nejste jistí, je to normální. Na tyto otázky se nejlépe odpovídá na vašich vlastních datech, ne v obecné rovině.

## Jak to může rozhodnout prototyp za jednu noc?

Nejrychlejší cesta k rozhodnutí je zjistit, jak daleko se RAG dostane na vašich dokumentech, dřív než budete investovat do trénovacích dat.

Prototyp přes noc pro tuto otázku obvykle obsahuje:

- RAG chat nad reprezentativním vzorkem vašich dokumentů s citovanými odpověďmi,
- malou testovací sadu skutečných otázek a očekávaných odpovědí, spuštěnou proti prototypu,
- poznámky o tom, kde odpovědi selhávají a proč: vyhledávání, kvalita dokumentů, nebo chování modelu,
- otevřená rozhodnutí na ráno, včetně toho, jestli zbývající mezera vůbec vypadá jako problém pro fine-tuning.

Pokud citované odpovědi obstojí, ušetřili jste si projekt trénování. Pokud zaostávají konkrétním a opakovatelným způsobem, víte přesně, co by model po fine-tuningu musel opravit, a máte testovací sadu, která ukáže, jestli se to povedlo.
