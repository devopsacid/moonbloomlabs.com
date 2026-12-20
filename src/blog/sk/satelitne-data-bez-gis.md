---
title: 'Ako získať odpovede zo satelitných dát bez GIS?'
description: 'Dáta Copernicus sú zadarmo, no ich analýza býva doménou GIS špecialistov. Čo z nich vyčíta farma, poisťovňa či mesto a kde sú ich hranice.'
date: 2026-12-21
key: satellite-data-without-gis
service: chatbots_ai_assistants
draft: true
reviewed: false
---

Zo satelitných dát dnes viete získať odpoveď aj bez GIS softvéru a tímu pre diaľkový prieskum Zeme: stačí otázku položiť bežnou rečou asistentovi, ktorý vyberie vhodné snímky, spustí analýzu a výsledok ukáže na mape. Dáta európskeho programu Copernicus sú verejné a zadarmo. Prekážkou nebol ich nedostatok, ale nástroje a znalosti potrebné na ich spracovanie. Práve to rieši [Sentinel Assistant, za ktorým stojí tím Moonbloom Labs](/sk/projekty/#sentinel).

## Aké dáta sú vlastne k dispozícii?

Program [Copernicus](https://www.copernicus.eu/sk) Európskej únie prevádzkuje rodinu satelitov Sentinel a ďalšie dátové služby. Pre bežné otázky sú najdôležitejšie:

- **Sentinel-2** sníma povrch v optickom a infračervenom spektre s rozlíšením do 10 metrov a [nad tým istým miestom preletí približne každých päť dní](https://sentiwiki.copernicus.eu/web/s2-mission). Hodí sa na vegetáciu, vodu a zástavbu.
- **Sentinel-1** je radar. Vidí aj cez oblaky a v noci, takže pomôže tam, kde optika zlyhá, napríklad pri záplavách.
- **Sentinel-5P** meria zloženie atmosféry a kvalitu ovzdušia.
- **ERA5** je klimatická reanalýza s hodinovými údajmi o počasí a klíme [od roku 1940](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels).

## Čo z nich vyčíta farma, poisťovňa alebo mesto?

Z týchto dát sa počítajú indexy, ktoré odpovedajú na praktické otázky:

- **Farma:** Ako sa vyvíja porast na mojich parcelách? Index vegetácie NDVI ukáže rozdiely medzi poľami aj v rámci jedného poľa.
- **Poisťovňa alebo banka:** Čo sa stalo s plodinami po suchu alebo krupobití? Porovnanie snímok pred udalosťou a po nej.
- **Lesný podnik:** Kde ubúda lesa alebo kde vyhorela plocha? Na to slúžia indexy NBR a zmeny vegetácie v čase.
- **Mesto alebo vodohospodár:** Ako sa mení zástavba, teplota povrchu či plocha vodných nádrží? Indexy NDBI a NDWI a tepelné pásma.

## Prečo to doteraz vyžadovalo GIS špecialistu?

Medzi otázkou a odpoveďou je veľa krokov: nájsť správnu družicu a obdobie, vyradiť snímky zakryté oblakmi, vybrať pásma, vypočítať index, orezať ho na územie a výsledok zobraziť tak, aby mu rozumel aj človek mimo odboru. Každý krok je jednoduchý pre toho, kto ho robí denne, a neprekonateľný pre toho, kto potrebuje odpoveď raz za mesiac.

## Ako funguje asistent, ktorý sa pýta za vás?

Sentinel Assistant prevedie otázku položenú bežnou rečou na tieto kroky. Vyberie vhodné snímky Sentinel-1, 2, 3 alebo 5P či dáta ERA5, spustí analýzu a výsledok pridá ako vrstvu na mapu, do grafu alebo do PDF správy, ktorú môžete poslať ďalej. Pokrýva Česko, Slovensko a pohraničné oblasti.

## Kde sú hranice satelitných dát?

Satelitné dáta nie sú všemocné a dobrý nástroj to má povedať:

- **Oblaky.** Optické snímky cez oblaky nevidia. V zamračenom období môžu chýbať týždne a radar to nahradí len pri niektorých otázkach.
- **Rozlíšenie.** Pri 10 metroch na pixel uvidíte pole, nie jednotlivý strom alebo auto.
- **Interpretácia.** Index ukáže, že sa porast zmenil, ale nie vždy prečo. Na to často treba aj overenie priamo na mieste.

## Kedy sa vám to oplatí?

Ak opakovane potrebujete vedieť, čo sa deje na väčšom území, a nemáte vlastného GIS špecialistu, satelitné dáta sú lacný a pravidelný zdroj. Začnite jednou konkrétnou otázkou, napríklad ako sa za posledné leto zmenila vegetácia na vašich parcelách. Ukáže sa tak, či odpoveď stačí na vaše rozhodnutie.
