// views.js — one render function per page. Each page shows real figures
// with their source and year next to them, and every control on it works:
// the population range toggle, the regions search box and the table sort.
import { lineChart, barChart, shareBars, donutChart } from "./charts.js";
import {
  POPULATION_SERIES,
  POPULATION_SOURCE,
  POPULATION_BPS_NOTE,
  DEMOGRAPHY,
  ECONOMY,
  GDP_GROWTH_SERIES,
  GVA_SHARES,
  POVERTY_SERIES,
  POVERTY_2024,
  PEOPLE,
  LABOUR_SHARES,
  PROVINCES,
  PROVINCES_SOURCE,
  PROVINCES_DENOMINATOR,
  JAVA_POPULATION,
  JAVA_SHARE,
  SMALLEST_PROVINCE,
  COUNTRY,
  SOURCES,
} from "./data.js";

function sourceLine(text) {
  return `<p class="src">Source: ${text}</p>`;
}

function kpi(label, value, sub, src) {
  return `<article class="kpi"><p class="kpi-label">${label}</p><p class="kpi-value">${value}</p><p class="kpi-sub">${sub}</p><p class="kpi-src">${src}</p></article>`;
}

function pageHead(eyebrow, title, intro) {
  return `<header class="page-head"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lede">${intro}</p></header>`;
}

export function renderOverview() {
  const pop2024 = POPULATION_SERIES.find((p) => p.year === 2024).value;
  const top5 = PROVINCES.slice(0, 5);
  return `
  ${pageHead("Indonesia · Statistics 2024", "Nusantara in Numbers", "The essential numbers of Indonesia — how many people, how the economy is doing, and how life is changing — each figure with the source that published it and the year it covers.")}
  <section class="kpi-grid" aria-label="Key figures">
    ${kpi("Population", pop2024.toFixed(1) + " million", "Mid-year 2024 · 4th largest in the world", POPULATION_SOURCE)}
    ${kpi("GDP", "$" + ECONOMY.gdpNominalUsdB.value.toLocaleString("en-US") + " billion", "Nominal, 2024 · $" + ECONOMY.gdpPerCapitaUsd.value.toLocaleString("en-US") + " per person", ECONOMY.gdpNominalUsdB.source + " 2024")}
    ${kpi("Economic growth", "+" + ECONOMY.growth2024.value.toFixed(2) + "%", "Real GDP growth, 2024", ECONOMY.growth2024.source + " 2024")}
    ${kpi("Poverty rate", POVERTY_2024.rate.toFixed(2) + "%", POVERTY_2024.people.toFixed(2) + " million people, March 2024", POVERTY_2024.source + " 2024")}
    ${kpi("Life expectancy", PEOPLE.lifeExpectancy.value.toFixed(1) + " years", "Women " + PEOPLE.lifeExpectancyFemale.value.toFixed(1) + " · Men " + PEOPLE.lifeExpectancyMale.value.toFixed(1), PEOPLE.lifeExpectancy.source + " 2024")}
    ${kpi("Human Development Index", PEOPLE.hdi.value.toFixed(3), "Rank " + PEOPLE.hdiRank.value + " of 193 countries", PEOPLE.hdi.source + " 2023")}
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Population, 2010–2025</h2>
      <p class="card-sub">Mid-year population, millions. Indonesia passed 280 million in 2023.</p>
      ${lineChart(POPULATION_SERIES, { unit: "", decimals: 1 })}
      ${sourceLine(POPULATION_SOURCE + ". " + POPULATION_BPS_NOTE + ".")}
      <p><a class="btn" href="#/population">Explore population →</a></p>
    </section>
    <section class="card">
      <h2>Real GDP growth, 2020–2024</h2>
      <p class="card-sub">Annual change in real GDP, %. The 2020 contraction was the pandemic year; growth has held above 5% since 2022.</p>
      ${barChart(GDP_GROWTH_SERIES, { unit: "%", decimals: 2 })}
      ${sourceLine("BPS — Statistics Indonesia, 2020–2024.")}
      <p><a class="btn" href="#/economy">Explore the economy →</a></p>
    </section>
  </div>
  <section class="card">
    <h2>Largest provinces</h2>
    <p class="card-sub">Three provinces on Java hold more people than most countries. Java as a whole holds ${JAVA_POPULATION.toFixed(2)} million people — ${JAVA_SHARE.toFixed(1)}% of the nation.</p>
    <ol class="rank-list">
      ${top5.map((p, i) => `<li><span class="rank">${i + 1}</span><span class="rank-name">${p.name}</span><span class="rank-val">${p.population.toFixed(2)} million</span></li>`).join("")}
    </ol>
    ${sourceLine(PROVINCES_SOURCE + ".")}
    <p><a class="btn" href="#/regions">See all regions →</a></p>
  </section>`;
}

export function populationChart(range) {
  const from = range === "2015" ? 2015 : range === "2020" ? 2020 : 2010;
  const series = POPULATION_SERIES.filter((p) => p.year >= from);
  return lineChart(series, { unit: "", decimals: 1 });
}

export function renderPopulation() {
  return `
  ${pageHead("Population", "283.5 million people, and still growing", "Indonesia is the world's fourth most populous country. Growth has slowed — from about 1.5% a year in the early 2010s to under 1% now — but the population still adds roughly two million people a year.")}
  <section class="card">
    <h2>Population by year</h2>
    <p class="card-sub">Mid-year population, millions. Use the buttons to change the range.</p>
    <div class="toggle" role="group" aria-label="Chart range">
      <button type="button" data-range="all" class="toggle-btn active">2010–2025</button>
      <button type="button" data-range="2015" class="toggle-btn">2015–2025</button>
      <button type="button" data-range="2020" class="toggle-btn">2020–2025</button>
    </div>
    <div id="pop-chart">${populationChart("all")}</div>
    ${sourceLine(POPULATION_SOURCE + ". " + POPULATION_BPS_NOTE + ".")}
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Who lives here</h2>
      <dl class="facts">
        <div><dt>Median age</dt><dd>${DEMOGRAPHY.medianAge.value.toFixed(1)} years</dd></div>
        <div><dt>Fertility</dt><dd>${DEMOGRAPHY.fertility.value.toFixed(2)} children per woman</dd></div>
        <div><dt>Urban population</dt><dd>${DEMOGRAPHY.urbanShare.value.toFixed(1)}% of all people</dd></div>
        <div><dt>Population density</dt><dd>${DEMOGRAPHY.density.value} people per km²</dd></div>
        <div><dt>Land area</dt><dd>${COUNTRY.landAreaKm2.toLocaleString("en-US")} km²</dd></div>
      </dl>
      ${sourceLine("Median age, fertility and urban share: " + DEMOGRAPHY.medianAge.source + " 2024. Density: " + DEMOGRAPHY.density.source + " 2023. Land area: " + COUNTRY.landAreaSource + " 2024.")}
    </section>
    <section class="card">
      <h2>Age structure, 2024</h2>
      <p class="card-sub">Share of the population by age group. Two in three Indonesians are of working age.</p>
      ${shareBars([
        { label: "Ages 15–64", value: DEMOGRAPHY.age15to64.value },
        { label: "Ages 0–14", value: DEMOGRAPHY.age0to14.value },
        { label: "Ages 65+", value: DEMOGRAPHY.age65plus.value },
      ])}
      ${sourceLine("UN World Population Prospects 2024. The 15–64 share is derived: 100 − 24.6 − 7.3.")}
    </section>
  </div>`;
}

export function renderEconomy() {
  const tradeBalance = (ECONOMY.exportsUsdB.value - ECONOMY.importsUsdB.value).toFixed(1);
  return `
  ${pageHead("Economy", "A $1.4 trillion economy growing past 5%", "Indonesia is Southeast Asia's largest economy and the world's 16th largest by nominal GDP. Growth has been steady above 5% since 2022, driven by domestic consumption, manufacturing and commodity exports.")}
  <section class="kpi-grid" aria-label="Key economic figures">
    ${kpi("GDP, nominal", "$" + ECONOMY.gdpNominalUsdB.value.toLocaleString("en-US") + " bn", "2024", ECONOMY.gdpNominalUsdB.source + " 2024")}
    ${kpi("GDP per person", "$" + ECONOMY.gdpPerCapitaUsd.value.toLocaleString("en-US"), "Nominal, 2024", ECONOMY.gdpPerCapitaUsd.source + " 2024")}
    ${kpi("GDP, PPP", "$" + (ECONOMY.gdpPppUsdB.value / 1000).toFixed(2) + " trillion", "$" + ECONOMY.gdpPppPerCapitaUsd.value.toLocaleString("en-US") + " per person, PPP", ECONOMY.gdpPppUsdB.source + " 2024")}
    ${kpi("Trade balance", "+$" + tradeBalance + " bn", "Exports $" + ECONOMY.exportsUsdB.value.toFixed(1) + " bn · Imports $" + ECONOMY.importsUsdB.value.toFixed(1) + " bn", ECONOMY.exportsUsdB.source + " 2024")}
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Real GDP growth, 2020–2024</h2>
      <p class="card-sub">Annual change in real GDP, %. 2020 is the only contraction in the series.</p>
      ${barChart(GDP_GROWTH_SERIES, { unit: "%", decimals: 2 })}
      ${sourceLine("BPS — Statistics Indonesia, 2020–2024.")}
    </section>
    <section class="card">
      <h2>What the economy makes</h2>
      <p class="card-sub">Shares of gross value added, 2024. Services are the largest sector; industry — led by manufacturing — is close behind.</p>
      ${donutChart(GVA_SHARES)}
      ${sourceLine("Destatis country profile / World Bank, 2024. Net taxes on products is the balancing item to GDP.")}
    </section>
  </div>
  <section class="card">
    <h2>Trade in 2024</h2>
    <p class="card-sub">Exports were ${ECONOMY.exportsShareGdp.value.toFixed(1)}% of GDP. Indonesia sells coal, palm oil, nickel products, electronics and textiles abroad, and buys machinery, fuel and food.</p>
    <dl class="facts">
      <div><dt>Exports</dt><dd>$${ECONOMY.exportsUsdB.value.toFixed(1)} billion</dd></div>
      <div><dt>Imports</dt><dd>$${ECONOMY.importsUsdB.value.toFixed(1)} billion</dd></div>
      <div><dt>Exports as share of GDP</dt><dd>${ECONOMY.exportsShareGdp.value.toFixed(1)}%</dd></div>
    </dl>
    ${sourceLine("Destatis country profile, 2024.")}
  </section>`;
}

export function renderPeople() {
  return `
  ${pageHead("People", "Poverty is falling; lives are getting longer", "The poverty rate fell to 9.03% in March 2024 — the lowest in the series — while life expectancy reached 71.3 years. The gaps that remain are mostly between city and countryside.")}
  <section class="kpi-grid" aria-label="Key figures about people">
    ${kpi("Poverty rate", POVERTY_2024.rate.toFixed(2) + "%", POVERTY_2024.people.toFixed(2) + " million people below the line", POVERTY_2024.source + ", March 2024")}
    ${kpi("Extreme poverty", POVERTY_2024.extremeRate.toFixed(2) + "%", "Below the extreme poverty line, March 2024", POVERTY_2024.source + " 2024")}
    ${kpi("Unemployment", PEOPLE.unemployment.value.toFixed(1) + "%", "February 2024", PEOPLE.unemployment.source + " 2024")}
    ${kpi("Gini coefficient", POVERTY_2024.gini.toFixed(3), "Income inequality, March 2024 (0 = equal)", POVERTY_2024.source + " 2024")}
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Poverty rate, 2020–2024</h2>
      <p class="card-sub">Share of people below the national poverty line, March each year, %. The pandemic pushed it above 10% in 2021; it has fallen every year since.</p>
      ${lineChart(POVERTY_SERIES.map((p) => ({ year: p.year, value: p.rate })), { unit: "%", decimals: 2, color: "#b45309" })}
      ${sourceLine("BPS — Statistics Indonesia, March 2020–2024.")}
    </section>
    <section class="card">
      <h2>Where people work, 2020</h2>
      <p class="card-sub">Share of the labour force by sector. Services employ about half of all workers; agriculture still employs more than one in four.</p>
      ${shareBars(LABOUR_SHARES, { color: "#0369a1" })}
      ${sourceLine("World Bank WDI, 2020. Shares are rounded and sum to 99.9%.")}
    </section>
  </div>
  <section class="card">
    <h2>Health and development</h2>
    <dl class="facts">
      <div><dt>Life expectancy</dt><dd>${PEOPLE.lifeExpectancy.value.toFixed(1)} years</dd></div>
      <div><dt>Life expectancy, women</dt><dd>${PEOPLE.lifeExpectancyFemale.value.toFixed(1)} years</dd></div>
      <div><dt>Life expectancy, men</dt><dd>${PEOPLE.lifeExpectancyMale.value.toFixed(1)} years</dd></div>
      <div><dt>Human Development Index</dt><dd>${PEOPLE.hdi.value.toFixed(3)} (rank ${PEOPLE.hdiRank.value} of 193)</dd></div>
      <div><dt>Poverty, urban</dt><dd>${POVERTY_2024.urbanRate.toFixed(2)}%</dd></div>
      <div><dt>Poverty, rural</dt><dd>${POVERTY_2024.ruralRate.toFixed(2)}%</dd></div>
    </dl>
    ${sourceLine("Life expectancy: World Bank WDI 2024; by sex: Destatis 2024. HDI: UNDP Human Development Report 2023. Poverty split: BPS, March 2024.")}
  </section>`;
}

export function provinceShare(population) {
  return (population / PROVINCES_DENOMINATOR) * 100;
}

export function regionsTableRows(query, sortKey, dir) {
  const q = (query || "").trim().toLowerCase();
  let rows = PROVINCES.map((p, i) => ({
    rank: i + 1,
    name: p.name,
    population: p.population,
    share: provinceShare(p.population),
  }));
  if (q) rows = rows.filter((r) => r.name.toLowerCase().includes(q));
  const key = sortKey || "population";
  rows.sort((a, b) => {
    const d = key === "name" ? a.name.localeCompare(b.name) : a[key] - b[key];
    return dir === "asc" ? d : -d;
  });
  if (!rows.length) {
    return `<tr><td colspan="4" class="empty">No province matches “${query}”. Try clearing the search.</td></tr>`;
  }
  return rows
    .map(
      (r) => `<tr><td>${r.rank}</td><td>${r.name}</td><td>${r.population.toFixed(2)}</td><td>${r.share.toFixed(2)}%</td></tr>`,
    )
    .join("");
}

export function renderRegions() {
  return `
  ${pageHead("Regions", "Java holds more than half the country", `Indonesia has ${COUNTRY.provinces} provinces and ${COUNTRY.regenciesCities} regencies and cities. Java — ${JAVA_POPULATION.toFixed(2)} million people, ${JAVA_SHARE.toFixed(1)}% of the nation — dominates, while the smallest province, ${SMALLEST_PROVINCE.name}, holds ${SMALLEST_PROVINCE.population.toFixed(4)} million.`)}
  <section class="card">
    <h2>Ten largest provinces, mid-2024</h2>
    <p class="card-sub">Population in millions. Shares are computed by this site against the BPS December 2024 national total of ${PROVINCES_DENOMINATOR.toFixed(1)} million. Type to filter the table; click a column heading to sort it.</p>
    <div class="table-tools">
      <label class="search-label" for="region-search">Search provinces</label>
      <input id="region-search" type="search" placeholder="e.g. Java, Sumatra…" autocomplete="off">
    </div>
    <div class="table-wrap">
      <table id="regions-table">
        <thead><tr>
          <th><button type="button" data-sort="rank">Rank</button></th>
          <th><button type="button" data-sort="name">Province</button></th>
          <th><button type="button" data-sort="population">Population (millions)</button></th>
          <th><button type="button" data-sort="share">Share of Indonesia</button></th>
        </tr></thead>
        <tbody id="regions-body">${regionsTableRows("", "population", "desc")}</tbody>
      </table>
    </div>
    ${sourceLine(PROVINCES_SOURCE + ". Shares computed by this site; see the Sources page for the method.")}
  </section>
  <section class="card">
    <h2>The shape of the country</h2>
    <dl class="facts">
      <div><dt>Provinces</dt><dd>${COUNTRY.provinces}</dd></div>
      <div><dt>Regencies and cities</dt><dd>${COUNTRY.regenciesCities}</dd></div>
      <div><dt>Java's population</dt><dd>${JAVA_POPULATION.toFixed(2)} million (${JAVA_SHARE.toFixed(1)}%)</dd></div>
      <div><dt>Smallest province</dt><dd>${SMALLEST_PROVINCE.name}, ${SMALLEST_PROVINCE.population.toFixed(4)} million</dd></div>
      <div><dt>Capital</dt><dd>${COUNTRY.capital} (${PROVINCES.find((p) => p.name === "Jakarta").population.toFixed(2)} million)</dd></div>
    </dl>
    ${sourceLine("BPS — Statistics Indonesia, mid-2024.")}
  </section>`;
}

export function renderSources() {
  return `
  ${pageHead("Sources & method", "Where every number comes from", "Nothing on this site is estimated by its maker. Each figure is published by the body named beside it; where this site computes something — a share, a difference, a residual — the page says so.")}
  <section class="card">
    <h2>Sources</h2>
    <ul class="source-list">
      ${SOURCES.map((s) => `<li><strong>${s.publisher}</strong> — ${s.dataset} (${s.years}). ${s.note}</li>`).join("")}
    </ul>
  </section>
  <section class="card">
    <h2>Method notes</h2>
    <ul class="source-list">
      <li><strong>Two population totals.</strong> The UN mid-year 2024 total is 283.5 million; BPS counted 281.6 million at year-end December 2024. The difference is method — mid-year estimate versus year-end count — not an error, and each page names which one it uses.</li>
      <li><strong>Provincial shares.</strong> Shares in the regions table are computed by this site as province population divided by the BPS December 2024 national total of 281.6 million.</li>
      <li><strong>Working-age share.</strong> The 15–64 share (68.1%) is derived as 100 − 24.6 (ages 0–14) − 7.3 (ages 65+).</li>
      <li><strong>Value-added residual.</strong> Agriculture, industry and services sum to 95.7% of value added; the remaining 4.3% is net taxes on products, the standard balancing item between value added and GDP.</li>
      <li><strong>Rounding.</strong> Labour shares sum to 99.9% because each is rounded to one decimal. Figures are shown as published; totals may differ by rounding.</li>
      <li><strong>Vintage.</strong> This site's figures are the 2024 vintage, published in 2024–2025. Figures are not updated after publication; check the publisher for newer releases.</li>
    </ul>
  </section>`;
}

export const ROUTES = {
  "/": { title: "Overview", render: renderOverview },
  "/population": { title: "Population", render: renderPopulation },
  "/economy": { title: "Economy", render: renderEconomy },
  "/people": { title: "People", render: renderPeople },
  "/regions": { title: "Regions", render: renderRegions },
  "/sources": { title: "Sources & method", render: renderSources },
};

export function renderView(route) {
  const page = ROUTES[route] || ROUTES["/"];
  return page.render();
}
