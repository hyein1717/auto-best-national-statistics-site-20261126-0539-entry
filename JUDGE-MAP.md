# Judge map — Nusantara in Numbers (best-national-statistics-site-20261126-0539)

## Requirement → evidence

| Judge criterion (in order) | What this entry does | Evidence in the site |
|---|---|---|
| 1. Working site shown in screenshots | Hash-routed SPA, 6 real pages, each reached by a nav link; charts render from data; every control works | `app/main.js` router + delegated handlers; `app/views.js` `renderView` / `ROUTES`; screenshots 1–4 are real renders of these pages |
| 1. Real figures, nothing placeholder | 40+ verified figures; every figure has source + year next to it | `app/data.js` (all figures with source/year); `.src` lines under every chart and fact block |
| 2. Content & usefulness | Answers what a visitor comes for: how many people, how the economy is doing, how life is changing, where people live; sources + method page | Overview KPI grid; Population / Economy / People / Regions pages; Sources page with 5 publishers + 6 method notes |
| 3. Ease of use | One nav, 6 sections; key figures at a glance on the overview; phone layout (single column, wrapping nav) | `app/index.html` nav; `app/style.css` `@media (max-width: 760px)`; screenshot 3 is the phone render |
| 4. Look & originality | Own identity (“Nusantara in Numbers”), teal/amber on warm paper, serif display type, hand-drawn SVG charts; no copied brand, text or images | `app/style.css`; `app/charts.js` (`lineChart`, `barChart`, `shareBars`, `donutChart`) |
| 5. Speed & structure | First load is 6 small files (~35 KB raw, no framework, no fonts, no network); source split by job with named files/functions | `app/index.html`, `app/style.css`, `app/data.js`, `app/charts.js`, `app/views.js`, `app/main.js`; dossier Totals line |

## Judge simulation (per criterion, vs a generic single-page entry)

1. **Working site** — strong. Six linked pages, three chart types, two working controls (range toggle, search + sort). A one-page entry with a single chart loses here.
2. **Content** — strong. Deepest plausible coverage for one country: demography, GDP, trade, poverty, health, HDI, labour, 10 provinces. Every figure sourced; computed values labelled as computed.
3. **Ease of use** — good. Clear hierarchy; phone layout verified by a real phone-size screenshot. The regions table on a narrow phone needs horizontal scroll — acceptable, standard for data tables.
4. **Look** — good. Coherent, original, restrained. Less flashy than an illustrated entry could be; the charts carry the visual weight instead.
5. **Speed/structure** — strong. No library at all; files split by one job each (`data` / `charts` / `views` / `main`); names say what they do.

## Internal estimate

**ESTIMASI INTERNAL: 68/100** — labelled as an internal estimate only; past
internal estimates (62–78) did not predict judge results, so this number is
not a reason to submit or a prediction of a rank. It reflects the map above:
criteria 1, 2 and 5 are the entry's strengths; criterion 4 is the softest.

## Self-audit (§F) — strongest weaknesses + mitigations

1. **One country, one vintage.** The site covers Indonesia 2024 only; a
   visitor looking for another country or a newer year finds nothing.
   Mitigation: depth is the trade — one country done completely (6 pages,
   40+ cited figures) beats many countries done thinly, and the Sources
   page states the vintage honestly instead of pretending to be current.
2. **Charts are static SVGs, not interactive beyond the two controls.**
   Hover tooltips / zoom would add delight but also weight and failure
   modes; the two controls that exist (range toggle, search + sort) are
   the ones a statistics visitor actually uses, and each is verified
   working in the screenshots.

## Provenance gate (pre-submit)

- All site code was written in this session with the write tool (no copy
  from the kit starter, no downloaded code). `vendor/makefun-frontend.ts`
  is the kit's copy, brought in with `cp` as the rules require; kit files
  are excluded from the transcript gate's counted lines.
- Screenshots are real renders of this site's own code (headless
  Chromium), never edited or borrowed.
- No figure was invented: every number traces to BPS, World Bank WDI,
  UN WPP 2024, UNDP or Destatis; computed values are labelled computed.
- §N competitive intelligence: winner data NOT AVAILABLE — blind rounds,
  board hidden, no past editions of this bounty accessible. Built from
  the judge criteria + the audit's winner patterns (fact density, cited
  sources, functional depth, small first load) instead; no competitor
  data was fabricated.
