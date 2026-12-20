---
title: 'Jak získat odpovědi ze satelitních dat bez GIS?'
description: 'Data Copernicus jsou zdarma, ale jejich analýza bývá doménou GIS specialistů. Co z nich vyčte farma, pojišťovna či město a kde jsou jejich hranice.'
date: 2026-12-21
key: satellite-data-without-gis
service: chatbots_ai_assistants
draft: false
reviewed: false
---

Ze satelitních dat dnes získáte odpověď i bez GIS softwaru a týmu pro dálkový průzkum Země: stačí položit otázku běžnou řečí asistentovi, který vybere vhodné snímky, spustí analýzu a výsledek ukáže na mapě. Data evropského programu Copernicus jsou veřejná a zdarma. Překážkou nebyl jejich nedostatek, ale nástroje a znalosti potřebné k jejich zpracování. Právě to řeší [Sentinel Assistant, za kterým stojí tým Moonbloom Labs](/cs/projekty/#sentinel).

## Jaká data jsou vlastně k dispozici?

Program [Copernicus](https://www.copernicus.eu/cs) Evropské unie provozuje rodinu satelitů Sentinel a další datové služby. Pro běžné otázky jsou nejdůležitější:

- **Sentinel-2** snímá povrch v optickém a infračerveném spektru s rozlišením až 10 metrů a [nad stejným místem přeletí přibližně každých pět dní](https://sentiwiki.copernicus.eu/web/s2-mission). Hodí se na vegetaci, vodu a zástavbu.
- **Sentinel-1** je radar. Vidí i přes oblaka a v noci, takže pomůže tam, kde optika selže, například při záplavách.
- **Sentinel-5P** měří složení atmosféry a kvalitu ovzduší.
- **ERA5** je klimatická reanalýza s hodinovými údaji o počasí a klimatu [od roku 1940](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels).

## Co z nich vyčte farma, pojišťovna nebo město?

Z těchto dat se počítají indexy, které odpovídají na praktické otázky:

- **Farma:** Jak se vyvíjí porost na mých parcelách? Index vegetace NDVI ukáže rozdíly mezi poli i v rámci jednoho pole.
- **Pojišťovna nebo banka:** Co se stalo s plodinami po suchu nebo krupobití? Porovnání snímků před událostí a po ní.
- **Lesní podnik:** Kde ubývá lesa nebo kde vyhořela plocha? K tomu slouží index NBR a změny vegetace v čase.
- **Město nebo vodohospodář:** Jak se mění zástavba, teplota povrchu či plocha vodních nádrží? Indexy NDBI a NDWI a tepelná pásma.

## Proč to dosud vyžadovalo GIS specialistu?

Mezi otázkou a odpovědí je mnoho kroků: najít správnou družici a období, vyřadit snímky zakryté oblaky, vybrat pásma, vypočítat index, oříznout ho na území a výsledek zobrazit tak, aby mu rozuměl i člověk mimo obor. Každý krok je jednoduchý pro toho, kdo ho dělá denně, a nepřekonatelný pro toho, kdo potřebuje odpověď jednou za měsíc.

## Jak funguje asistent, který se ptá za vás?

Sentinel Assistant převede otázku položenou běžnou řečí na tyto kroky. Vybere vhodné snímky Sentinel-1, 2, 3 nebo 5P či data ERA5, spustí analýzu a výsledek přidá jako vrstvu na mapu, do grafu nebo do PDF zprávy, kterou můžete poslat dál. Pokrývá Česko, Slovensko a příhraniční oblasti.

## Kde jsou hranice satelitních dat?

Satelitní data nejsou všemocná a dobrý nástroj to má říct:

- **Oblaka.** Optické snímky přes oblaka nevidí. V zataženém období mohou chybět týdny a radar to nahradí jen u některých otázek.
- **Rozlišení.** Při 10 metrech na pixel uvidíte pole, ne jednotlivý strom nebo auto.
- **Interpretace.** Index ukáže, že se porost změnil, ale ne vždy proč. K tomu je často potřeba i ověření přímo na místě.

## Kdy se vám to vyplatí?

Pokud opakovaně potřebujete vědět, co se děje na větším území, a nemáte vlastního GIS specialistu, satelitní data jsou levný a pravidelný zdroj. Začněte jednou konkrétní otázkou, například jak se za poslední léto změnila vegetace na vašich parcelách. Ukáže se tak, zda odpověď stačí pro vaše rozhodnutí.
