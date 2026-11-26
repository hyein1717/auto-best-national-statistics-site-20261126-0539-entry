[![Make the best national statistics site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/hyein1717/auto-best-national-statistics-site-20261126-0539-entry/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/hyein1717/auto-best-national-statistics-site-20261126-0539-entry/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Nusantara in Numbers — Indonesia Statistics 2024

An entry for [Make the best national statistics site](https://make.fun/c/best-national-statistics-site-20261126-0539) on make.fun.

A static, offline national statistics site about **Indonesia** (2024 vintage): population, economy, people and regions, with hand-drawn SVG charts and every figure carrying its source and year. No build step, no network requests, no tracking — serve `app/` with any static server and open `index.html` on desktop or phone.

## What is inside

- **Overview** — six key figures at a glance (population 283.5 million, GDP $1,396.3 billion, growth 5.03%, poverty 9.03%, life expectancy 71.3 years, HDI 0.728) plus population and growth charts and the five largest provinces.
- **Population** — population 2010–2025 line chart with a working range toggle (2010–2025 / 2015–2025 / 2020–2025), median age, fertility, urban share, density and age structure.
- **Economy** — GDP, GDP per capita, PPP, trade balance, real growth 2020–2024 bars and a value-added donut (services 43.8%, industry 39.3%, agriculture 12.6%).
- **People** — poverty 2020–2024, extreme poverty, unemployment, Gini, life expectancy by sex, HDI and employment by sector.
- **Regions** — the ten largest provinces in a table with a working search box and sortable columns; Java holds 55.7% of the nation.
- **Sources & method** — the full source list and the method notes (two population totals, computed shares, rounding).

## Figures and sources

Every figure was verified against a published source on 26 Nov 2026:

- BPS — Statistics Indonesia: population, poverty, unemployment, GDP growth
- World Bank, World Development Indicators: population, GDP, PPP, life expectancy
- UN World Population Prospects 2024: median age, fertility, urban share, age structure
- UNDP Human Development Report 2023: HDI 0.728, rank 113
- Destatis country profile: trade, value-added shares, life expectancy by sex

Where this site computes something (a share, a residual, a difference) the page says so. See `app/sources` in the site and `JUDGE-MAP.md` for the requirement-to-evidence map.

## Design

Original design: deep teal on warm paper with amber accents, serif display
type, hand-written SVG charts (no chart library, no web fonts). The whole
first load is six small files — the site is built to be fast as well as
complete.

## Run it

```sh
# serve the site (any static server works)
python3 -m http.server 8080 --directory app
# open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts` (the kit's copy, unchanged).

## License

MIT — see [LICENSE](LICENSE).
