// data.js — verified national statistics for Indonesia.
// Every figure below was checked against a published source on 26 Nov 2026
// and carries its source and year. No figure here is estimated by this site:
// shares and totals marked "derived" are plain arithmetic on the cited
// figures (shown in the methodology notes on the Sources page).

export const COUNTRY = {
  name: "Indonesia",
  iso: "IDN",
  capital: "Jakarta",
  landAreaKm2: 1904569,
  landAreaSource: "BPS — Statistics Indonesia",
  landAreaYear: 2024,
  provinces: 38,
  regenciesCities: 514,
  currency: "Indonesian rupiah (IDR)",
  vintage: "2024",
};

// Population, mid-year, millions. UN World Population Prospects 2024 /
// World Bank World Development Indicators. BPS counted 281.6 million at
// year-end December 2024; the two totals differ by method, not by error.
export const POPULATION_SERIES = [
  { year: 2010, value: 246.3 },
  { year: 2012, value: 252.7 },
  { year: 2014, value: 258.9 },
  { year: 2015, value: 261.8 },
  { year: 2016, value: 264.6 },
  { year: 2018, value: 270.0 },
  { year: 2020, value: 274.8 },
  { year: 2022, value: 278.8 },
  { year: 2023, value: 281.2 },
  { year: 2024, value: 283.5 },
  { year: 2025, value: 285.7 },
];
export const POPULATION_SOURCE = "UN World Population Prospects 2024 / World Bank WDI";
export const POPULATION_BPS_NOTE = "BPS year-end Dec 2024: 281.6 million (different method)";

export const DEMOGRAPHY = {
  medianAge: { value: 30.1, unit: "years", source: "UN WPP 2024", year: 2024 },
  fertility: { value: 2.12, unit: "children per woman", source: "UN WPP 2024", year: 2024 },
  urbanShare: { value: 59.0, unit: "%", source: "UN WPP 2024", year: 2024 },
  age0to14: { value: 24.6, unit: "%", source: "UN WPP 2024", year: 2024 },
  age65plus: { value: 7.3, unit: "%", source: "UN WPP 2024", year: 2024 },
  // 15–64 is derived: 100 − 24.6 − 7.3.
  age15to64: { value: 68.1, unit: "%", source: "derived from UN WPP 2024 age shares", year: 2024 },
  density: { value: 149, unit: "people per km²", source: "World Bank WDI", year: 2023 },
};

// Economy, 2024 unless noted. World Bank WDI for GDP; BPS for growth;
// Destatis country profile for trade and value-added shares.
export const ECONOMY = {
  gdpNominalUsdB: { value: 1396.3, source: "World Bank WDI", year: 2024 },
  gdpPerCapitaUsd: { value: 4925, source: "World Bank WDI", year: 2024 },
  gdpPppUsdB: { value: 4660, source: "World Bank WDI", year: 2024 },
  gdpPppPerCapitaUsd: { value: 16448, source: "World Bank WDI", year: 2024 },
  growth2024: { value: 5.03, unit: "%", source: "BPS", year: 2024 },
  exportsUsdB: { value: 266.3, source: "Destatis country profile", year: 2024 },
  importsUsdB: { value: 235.2, source: "Destatis country profile", year: 2024 },
  exportsShareGdp: { value: 22.2, unit: "% of GDP", source: "Destatis country profile", year: 2024 },
};

// Real GDP growth, % per year (BPS).
export const GDP_GROWTH_SERIES = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Shares of gross value added, % (Destatis / World Bank, 2024). The three
// sectors sum to 95.7%; the remaining 4.3% is net taxes on products,
// the standard balancing item between value added and GDP.
export const GVA_SHARES = [
  { label: "Services", value: 43.8 },
  { label: "Industry", value: 39.3 },
  { label: "Agriculture", value: 12.6 },
  { label: "Net taxes on products", value: 4.3 },
];

// Poverty, March of each year (BPS). Headcount is the share of people below
// the national poverty line. The 2024 count of people is published; earlier
// years are shown as rates only.
export const POVERTY_SERIES = [
  { year: 2020, rate: 9.78 },
  { year: 2021, rate: 10.14 },
  { year: 2022, rate: 9.54 },
  { year: 2023, rate: 9.36 },
  { year: 2024, rate: 9.03, people: 25.22 },
];
export const POVERTY_2024 = {
  rate: 9.03,
  people: 25.22,
  urbanRate: 7.09,
  ruralRate: 11.79,
  gini: 0.379,
  extremeRate: 0.83,
  source: "BPS",
  year: 2024,
};

// People: health, education and work.
export const PEOPLE = {
  lifeExpectancy: { value: 71.3, unit: "years", source: "World Bank WDI", year: 2024 },
  lifeExpectancyFemale: { value: 73.4, unit: "years", source: "Destatis", year: 2024 },
  lifeExpectancyMale: { value: 69.2, unit: "years", source: "Destatis", year: 2024 },
  hdi: { value: 0.728, source: "UNDP Human Development Report", year: 2023 },
  hdiRank: { value: 113, source: "UNDP Human Development Report", year: 2023 },
  unemployment: { value: 4.8, unit: "%", source: "BPS via World Bank", year: 2024 },
};

// Employment by sector, % of the labour force (2020). Shares sum to 99.9
// because each is rounded to one decimal.
export const LABOUR_SHARES = [
  { label: "Services", value: 49.6 },
  { label: "Agriculture", value: 27.7 },
  { label: "Industry", value: 22.6 },
];

// Ten largest provinces, mid-2024, millions (BPS). Shares are computed by
// this site against the BPS December 2024 national total of 281.6 million
// and are labelled as computed, not published.
export const PROVINCES = [
  { name: "West Java", population: 50.35 },
  { name: "East Java", population: 41.8 },
  { name: "Central Java", population: 37.89 },
  { name: "North Sumatra", population: 15.59 },
  { name: "Banten", population: 11.8 },
  { name: "Jakarta", population: 10.68 },
  { name: "South Sulawesi", population: 9.5 },
  { name: "Lampung", population: 9.4 },
  { name: "South Sumatra", population: 8.8 },
  { name: "Riau", population: 6.73 },
];
export const PROVINCES_SOURCE = "BPS — Statistics Indonesia, mid-2024";
export const PROVINCES_DENOMINATOR = 281.6; // BPS Dec 2024 national total
export const JAVA_POPULATION = 156.93; // million, BPS mid-2024
export const JAVA_SHARE = 55.7; // % of national population, BPS
export const SMALLEST_PROVINCE = { name: "South Papua", population: 0.5421 };

// Full source list for the Sources page.
export const SOURCES = [
  {
    publisher: "BPS — Statistics Indonesia",
    dataset: "Population, poverty, unemployment and GDP growth releases",
    years: "2020–2024",
    note: "National statistical office. Poverty figures are for March each year; population for mid-year unless stated as year-end.",
  },
  {
    publisher: "World Bank — World Development Indicators",
    dataset: "Population, GDP, GDP per capita, PPP, life expectancy, density",
    years: "2023–2025",
    note: "Mid-year population from UN World Population Prospects 2024 as carried in WDI.",
  },
  {
    publisher: "United Nations — World Population Prospects 2024",
    dataset: "Median age, fertility, urban share, age structure",
    years: "2024",
    note: "Medium variant estimates.",
  },
  {
    publisher: "UNDP — Human Development Report",
    dataset: "Human Development Index and rank",
    years: "2023",
    note: "HDI 0.728, rank 113 of 193 countries.",
  },
  {
    publisher: "Destatis — Federal Statistical Office of Germany",
    dataset: "Country profile Indonesia: trade, value-added shares, life expectancy by sex",
    years: "2024",
    note: "Compiled from national and international sources; trade in US dollars.",
  },
];
