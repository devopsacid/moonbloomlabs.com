---
title: 'GDPR a AI nad interními dokumenty: co vyřešit jako první'
description: 'Než AI prototyp začne číst vaše interní dokumenty: minimalizace údajů, anonymizované vzorky, zpracovatelé, hosting v EU, zpracovatelské smlouvy a doba uložení.'
date: 2026-12-19
key: gdpr-ai-internal-documents
service: knowledge_management
draft: false
reviewed: true
---

AI prototyp nad interními dokumenty lze postavit v souladu s GDPR, ale několik otázek se vyřeší mnohem snáz před sdílením prvního souboru než potom. Ve zkratce: používejte jen údaje, které prototyp potřebuje, dávejte přednost anonymizovaným nebo vzorovým datům, vězte, kteří zpracovatelé text uvidí a kde, mějte uzavřenou zpracovatelskou smlouvu a dohodněte, jak dlouho se co uchovává. Tento článek je praktický kontrolní seznam, ne právní rada; poslední slovo má váš pověřenec pro ochranu osobních údajů nebo právník.

## Proč interní dokumenty vůbec vyžadují pozornost?

Interní dokumenty na první pohled málokdy vypadají jako osobní údaje. Návod pro podporu, projektová wiki, sdílený disk se smlouvami. Přesto jich téměř všechny nějaké obsahují: jména a e-mailové adresy kolegů, údaje o zákaznících v ticketech, podpisy ve smlouvách, v personálních spisech někdy i informace o zdraví nebo platu.

Jakmile AI systém tyto dokumenty čte, zpracovává i tyto osobní údaje. [Obecné nařízení o ochraně osobních údajů](https://eur-lex.europa.eu/eli/reg/2016/679/oj) se na takové zpracování vztahuje stejně jako na jakýkoli jiný systém. Část s AI z toho nedělá výjimku, ale přidává místa, kam se data můžou dostat: indexy, logy, poskytovatele modelů a testovací sady.

## Jaký je účel a jaký právní základ?

Začněte tím, že jednou nebo dvěma větami zapíšete, k čemu prototyp slouží. „Ověřit, jestli zaměstnanci najdou odpovědi v našich IT směrnicích rychleji“ je účel. „Prozkoumat, co AI dokáže s našimi daty“ účel není.

Jasný účel dělá tři věci:

- určuje, které dokumenty jsou skutečně potřeba,
- dává vašemu pověřenci pro ochranu osobních údajů něco konkrétního, podle čeho posoudí právní základ (článek 6 GDPR),
- později drží rozsah pod kontrolou.

O právním základu rozhoduje vaše organizace jako správce. Prototyp na tom nic nemění.

## S jak malým množstvím údajů si prototyp vystačí?

Minimalizace údajů (článek 5 odst. 1 písm. c)) je zásada, která tu prakticky pomůže nejvíc. U prototypu obvykle nejde o otázku „smíme tato data použít?“, ale spíš „potřebujeme je vůbec?“

V pořadí podle preference:

1. **Dokumenty bez osobních údajů.** Směrnice, návody, produktová dokumentace a technické specifikace často samy odpoví na hlavní otázku.
2. **Anonymizované dokumenty.** Jména, kontaktní údaje a identifikátory odstraněné tak, že je nelze rozumně obnovit. Skutečně anonymizovaná data nespadají pod GDPR (bod odůvodnění 26).
3. **Pseudonymizované dokumenty.** Identifikátory nahrazené zástupnými značkami, přičemž někde existuje klíč. Riziko to snižuje, ale pseudonymizovaná data jsou stále osobní údaje a platí pro ně všechna pravidla.
4. **Skutečné dokumenty s osobními údaji**, jen když se na otázku nedá odpovědět jinak a zbytek tohoto seznamu je vyřešený.

Obvykle stačí reprezentativní vzorek. Smyslem prototypu je zjistit, jestli přístup funguje na vašem typu obsahu, ne nahrát všechno, co máte.

## Kdo údaje zpracovává a kde?

AI systém nad dokumenty obvykle zahrnuje několik stran a každá z nich patří na váš seznam:

- **Poskytovatel modelu**, který dostává otázku a vyhledané pasáže.
- **Poskytovatel embeddingů**, pokud je jiný, který převádí pasáže na vektory.
- **Poskytovatel hostingu** pro index, aplikaci a logy.
- **Ten, kdo prototyp staví**, pokud s dokumenty pracuje.

U každého z nich ověřte:

- **Jeho roli.** Většina bude jednat jako zpracovatel vaším jménem, což vyžaduje smlouvu podle článku 28 GDPR, obvykle nazývanou zpracovatelská smlouva (DPA).
- **Jeho další zpracovatele.** Ze zpracovatelské smlouvy byste měli vědět, komu data předává dál.
- **Místo.** Hosting v EU nebo EHP věci zjednodušuje. Předání mimo ně je možné, ale potřebuje základ podle kapitoly V, například rozhodnutí o odpovídající ochraně nebo standardní smluvní doložky.
- **Použití vašich dat k trénování.** Mnoho firemních nabídek poskytovatelů modelů uvádí, že vstupy zákazníků se k trénování nepoužívají. Místo předpokladů si přečtěte podmínky konkrétní služby a tarifu, který budete používat.

Modely s otevřenými vahami provozované ve vašem vlastním prostředí vyřadí externího poskytovatele modelu z tohoto seznamu. Přinášejí ale vlastní kompromisy v kvalitě, nákladech a provozu, a právě takové rozhodnutí dokáže prototyp zviditelnit.

## Co se s údaji stane po prototypu?

Omezení uložení (článek 5 odst. 1 písm. e)) platí pro prototyp stejně jako pro produkční provoz. Předem se dohodněte:

- jak dlouho se uchovávají vzorové dokumenty, index a vektory,
- co se loguje: otázky, vyhledané pasáže, odpovědi, a jak dlouho,
- co si na své straně uchovává poskytovatel modelu a jak dlouho,
- jak se na konci všechno smaže a kdo to potvrdí.

Jeden detail se snadno přehlédne. Pasáže a vektory odvozené z dokumentů s osobními údaji je potřeba považovat za osobní údaje také. Pokud se dokument musí smazat, například po žádosti o výmaz, musí z indexu zmizet i jeho pasáže. U řešení postaveného na RAG je to operace mazání. U modelu natrénovaného na těchto datech ne.

## Potřebujete posouzení vlivu (DPIA)?

Posouzení vlivu na ochranu osobních údajů (článek 35) je povinné, když zpracování pravděpodobně představuje vysoké riziko pro lidi. Prototyp nad anonymizovanými směrnicemi na tuto hranici pravděpodobně nedosáhne. Systém nad personálními spisy, komunikací se zákazníky nebo zvláštními kategoriemi údajů ji klidně překročit může.

Národní dozorové úřady zveřejňují seznamy druhů zpracování, které posouzení vlivu vyžadují, a [Evropský sbor pro ochranu osobních údajů](https://www.edpb.europa.eu/) vydává vodítka, která stojí za přečtení. Ptejte se včas: posouzení vlivu se mnohem snáz píše pro jasně vymezený prototyp, než se dodatečně doplňuje k produkčnímu systému.

## A co přístupová práva uvnitř firmy?

GDPR také očekává přiměřené zabezpečení (článek 32) a ochranu osobních údajů již od návrhu (článek 25). U AI nad dokumenty je nejčastější mezerou oprávnění: chat, který umí odpovídat ze všech dokumentů, ochotně komukoli řekne, co je ve složce personálního oddělení.

Pro prototyp je jednoduché řešení zahrnout jen dokumenty, které už teď smí vidět každý v testovací skupině. Pro produkční provoz se oprávnění musí uplatnit při vyhledávání pasáží, aby se odpovědi skládaly jen z dokumentů, které tazatel smí číst.

## Krátký kontrolní seznam před sdílením prvního dokumentu

- Účel je zapsaný v jedné nebo dvou větách.
- Vzorek obsahuje jen to, co účel potřebuje, pokud možno anonymizovaně.
- Každá strana, která text uvidí, je na seznamu s rolí, místem a zpracovatelskou smlouvou.
- Trénování na vašich datech je vyloučené v podmínkách služby, kterou používáte.
- Doba uložení a mazání je dohodnutá pro dokumenty, index, vektory i logy.
- Váš pověřenec pro ochranu osobních údajů plán viděl a rozhodl, jestli je potřeba posouzení vlivu.
- Pokud je obsah citlivý, je podepsaná dohoda o mlčenlivosti (NDA).

## Jak to může prototyp za jednu noc bezpečně otestovat?

Prototyp je dobrá chvíle tyto otázky vyřešit, protože rozsah je malý a rozhodnutí se dají ještě levně změnit.

Stavba přes noc by tu obvykle začala večer dohodou o tom, které dokumenty do ní půjdou, v jaké podobě a které AI služby je smějí zpracovat. Ráno byste vedle funkčního prototypu dostali krátký seznam otevřených rozhodnutí: možnosti modelu a hostingu s místem uložení dat, co se loguje a jak dlouho a co se změní, pokud systém přejde na skutečná data. Váš pověřenec pro ochranu osobních údajů tak dostane něco konkrétního k posouzení, dřív než se postaví cokoli většího.
