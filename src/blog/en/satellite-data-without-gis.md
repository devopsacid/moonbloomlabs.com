---
title: 'How do you get answers from satellite data without GIS?'
description: 'Copernicus data is free, but analysing it has been a job for GIS specialists. What a farm, an insurer or a city can learn from it, and where its limits are.'
date: 2026-12-21
key: satellite-data-without-gis
service: chatbots_ai_assistants
draft: false
reviewed: false
---

Today you can get an answer from satellite data without GIS software or a remote-sensing team: you ask an assistant in plain language, and it picks suitable images, runs the analysis and shows the result on a map. Data from the European Copernicus programme is public and free. The obstacle was never a lack of data but the tools and skills needed to process it. That is what [Sentinel Assistant, built by the Moonbloom Labs team](/work/#sentinel), addresses.

## What data is actually available?

The European Union's [Copernicus](https://www.copernicus.eu/en) programme runs the Sentinel family of satellites and other data services. For everyday questions the most important are:

- **Sentinel-2** images the surface in the optical and infrared spectrum at up to 10-metre resolution and [passes over the same place roughly every five days](https://sentiwiki.copernicus.eu/web/s2-mission). It suits vegetation, water and built-up areas.
- **Sentinel-1** is a radar. It sees through clouds and at night, so it helps where optical images fail, for example in floods.
- **Sentinel-5P** measures the composition of the atmosphere and air quality.
- **ERA5** is a climate reanalysis with hourly weather and climate data [since 1940](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels).

## What can a farm, an insurer or a city learn from it?

These data feed indices that answer practical questions:

- **A farm:** How is the crop developing on my fields? The NDVI vegetation index shows differences between fields and within a single field.
- **An insurer or a lender:** What happened to the crops after a drought or a hailstorm? A comparison of images before and after the event.
- **A forest enterprise:** Where is forest being lost, or where has an area burned? The NBR index and changes in vegetation over time.
- **A city or a water manager:** How are built-up areas, surface temperature or reservoir surfaces changing? The NDBI and NDWI indices and thermal bands.

## Why has this needed a GIS specialist until now?

There are many steps between a question and an answer: find the right satellite and period, drop images covered by cloud, choose the bands, compute the index, clip it to the area and present the result so that someone outside the field understands it. Each step is easy for someone who does it daily and a wall for someone who needs an answer once a month.

## How does an assistant that asks for you work?

Sentinel Assistant turns a question in plain language into those steps. It picks suitable Sentinel-1, 2, 3 or 5P images or ERA5 data, runs the analysis and adds the result as a map layer, a chart or a PDF report you can pass on. It covers Czechia, Slovakia and the border regions.

## Where are the limits of satellite data?

Satellite data is not all-seeing, and a good tool should say so:

- **Clouds.** Optical images cannot see through cloud. In an overcast period, weeks may be missing, and radar only fills the gap for some questions.
- **Resolution.** At 10 metres per pixel you see a field, not a single tree or car.
- **Interpretation.** An index shows that the vegetation changed, but not always why. That often needs a check on the ground.

## When is this worth it for you?

If you repeatedly need to know what is happening across a larger area and have no GIS specialist of your own, satellite data is a cheap and regular source. Start with one concrete question, for example how vegetation on your fields changed over the last summer. It will show whether the answer is enough for your decision.
