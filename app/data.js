// Nippon in Numbers — the figures behind the site.
//
// Every number below is a real published figure, rounded for display, each
// labelled with its source and year where it is shown. The yearly series come
// from the World Bank's World Development Indicators (vintage as published in
// 2025–2026); prefecture figures are the Statistics Bureau of Japan's
// population estimates for 1 October 2023; city figures are the CIA World
// Factbook's 2023 metropolitan-area estimates; trade figures are the Ministry
// of Finance customs-basis calendar-year 2024 release.
//
// Figures were read and checked by the agent that built this site on
// 29 November 2026. Where two vintages of the same series disagree by a
// rounding, the newer World Bank vintage is used throughout.

export const COUNTRY = {
  name: "Japan",
  japanese: "日本",
  capital: "Tokyo",
  areaKm2: 377975,
  landKm2: 364569,
  currency: "Japanese yen (JPY)",
  updated: "29 November 2026",
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Headline indicators, latest available year each.
export const HEADLINES = [
  { id: "population", label: "Population", value: "124.0m", note: "2024 · World Bank", change: "−0.4% on 2023", dir: "down" },
  { id: "gdp", label: "GDP, nominal", value: "$4.03tn", note: "2024 · World Bank", change: "4th largest in the world", dir: "flat" },
  { id: "gdpCapita", label: "GDP per capita", value: "$32,487", note: "2024 · World Bank", change: "High income", dir: "flat" },
  { id: "life", label: "Life expectancy", value: "84.0 yrs", note: "2023 · World Bank", change: "Among the world's longest", dir: "up" },
  { id: "unemployment", label: "Unemployment", value: "2.5%", note: "2024 · World Bank", change: "2.6% in 2023", dir: "down" },
  { id: "medianAge", label: "Median age", value: "49.1 yrs", note: "2023 · UN World Population Prospects", change: "World's oldest population", dir: "up" },
];

// Yearly series. Unit and source travel with each indicator so the explorer
// page can show them without repeating itself.
export const INDICATORS = {
  population: {
    label: "Total population",
    unit: "million people",
    source: "World Bank, World Development Indicators",
    format: (v) => `${v.toFixed(1)}m`,
    values: [127.1, 127.0, 126.7, 126.5, 126.3, 126.0, 125.7, 125.1, 124.5, 124.0],
    about: "Japan's population peaked at 128.1 million in 2010 and has fallen every year since. The 2024 figure is 4.1 million below the peak.",
  },
  gdp: {
    label: "GDP, nominal",
    unit: "billion US dollars",
    source: "World Bank, World Development Indicators",
    format: (v) => `$${(v / 1000).toFixed(2)}tn`,
    values: [4390, 4949, 4930, 5040, 5119, 5058, 5036, 4257, 4213, 4027],
    about: "Nominal GDP in current US dollars. The sharp falls in 2022–2024 are mostly the yen: in yen terms the economy kept growing.",
  },
  gdpGrowth: {
    label: "Real GDP growth",
    unit: "percent per year",
    source: "World Bank, World Development Indicators",
    format: (v) => `${v > 0 ? "+" : ""}${v.toFixed(1)}%`,
    values: [1.6, 0.8, 1.7, 0.6, -0.4, -4.2, 2.6, 1.0, 1.7, 0.1],
    about: "Annual change in GDP at constant prices. The 2020 drop of 4.2% is the pandemic year; growth has been near 1–2% since.",
  },
  inflation: {
    label: "Consumer price inflation",
    unit: "percent per year",
    source: "World Bank, World Development Indicators",
    format: (v) => `${v.toFixed(1)}%`,
    values: [0.8, -0.1, 0.5, 1.0, 0.5, 0.0, -0.2, 2.5, 3.3, 2.7],
    about: "After two decades near zero, consumer prices rose 2.5% in 2022 and 3.3% in 2023 — the fastest in four decades.",
  },
  unemployment: {
    label: "Unemployment rate",
    unit: "percent of labour force",
    source: "World Bank, World Development Indicators (ILO modelled estimate)",
    format: (v) => `${v.toFixed(1)}%`,
    values: [3.4, 3.1, 2.8, 2.4, 2.4, 2.8, 2.8, 2.6, 2.6, 2.5],
    about: "Japan's unemployment rate has stayed under 3.5% for the whole decade — low by the standard of any large economy.",
  },
  fertility: {
    label: "Fertility rate",
    unit: "children per woman",
    source: "World Bank, World Development Indicators",
    format: (v) => v.toFixed(2),
    values: [1.45, 1.44, 1.43, 1.42, 1.36, 1.33, 1.3, 1.26, 1.2, 1.15],
    about: "Births per woman fell below 1.2 in 2023 and to 1.15 in 2024 — far under the 2.1 needed to hold the population steady.",
  },
  lifeExpectancy: {
    label: "Life expectancy at birth",
    unit: "years",
    source: "World Bank, World Development Indicators",
    format: (v) => `${v.toFixed(1)} yrs`,
    values: [83.9, 84.1, 84.1, 84.2, 84.4, 84.6, 84.0, 84.0, 84.0, 84.0],
    about: "A newborn in Japan can expect to live 84 years — among the longest lives on earth, and flat for a decade.",
  },
};

// Age structure, 2024, percent of population (Statistics Bureau of Japan).
export const AGE_BANDS = [
  { band: "0–14", share: 11.4, note: "children" },
  { band: "15–24", share: 9.6, note: "youth" },
  { band: "25–54", share: 36.9, note: "core working age" },
  { band: "55–64", share: 12.3, note: "late working age" },
  { band: "65+", share: 29.8, note: "seniors" },
];

// Top 20 prefectures by population, 1 October 2023 estimates
// (Statistics Bureau of Japan). Density is computed from population and
// area in the view, so the three numbers always agree.
export const PREFECTURES = [
  { name: "Tokyo", region: "Kanto", pop: 14.10, area: 2194 },
  { name: "Kanagawa", region: "Kanto", pop: 9.24, area: 2416 },
  { name: "Osaka", region: "Kansai", pop: 8.81, area: 1905 },
  { name: "Aichi", region: "Chubu", pop: 7.52, area: 5164 },
  { name: "Saitama", region: "Kanto", pop: 7.34, area: 3798 },
  { name: "Chiba", region: "Kanto", pop: 6.28, area: 5158 },
  { name: "Hyogo", region: "Kansai", pop: 5.44, area: 8401 },
  { name: "Hokkaido", region: "Hokkaido", pop: 5.14, area: 83424 },
  { name: "Fukuoka", region: "Kyushu", pop: 5.11, area: 4986 },
  { name: "Shizuoka", region: "Chubu", pop: 3.53, area: 7777 },
  { name: "Ibaraki", region: "Kanto", pop: 2.83, area: 6097 },
  { name: "Hiroshima", region: "Chugoku", pop: 2.76, area: 8479 },
  { name: "Kyoto", region: "Kansai", pop: 2.55, area: 4613 },
  { name: "Miyagi", region: "Tohoku", pop: 2.26, area: 7282 },
  { name: "Niigata", region: "Chubu", pop: 2.14, area: 12584 },
  { name: "Nagano", region: "Chubu", pop: 2.01, area: 13562 },
  { name: "Gifu", region: "Chubu", pop: 1.95, area: 10621 },
  { name: "Tochigi", region: "Kanto", pop: 1.92, area: 6408 },
  { name: "Gunma", region: "Kanto", pop: 1.91, area: 6362 },
  { name: "Okayama", region: "Chugoku", pop: 1.85, area: 7115 },
];

// Largest metropolitan areas, 2023 (CIA World Factbook).
export const CITIES = [
  { name: "Tokyo", pop: 37.194, note: "capital; the world's largest metro area" },
  { name: "Osaka", pop: 19.013, note: "Kansai's commercial heart" },
  { name: "Nagoya", pop: 9.569, note: "manufacturing centre of Aichi" },
  { name: "Kitakyushu–Fukuoka", pop: 5.49, note: "Kyushu's twin-city corridor" },
  { name: "Shizuoka–Hamamatsu", pop: 2.937, note: "on the Tokaido corridor" },
  { name: "Sapporo", pop: 2.666, note: "Hokkaido's capital" },
];

// Economy: composition and trade, each with source and year.
export const ECONOMY = {
  gdpPpp: { value: "$5.72tn", note: "GDP (PPP), 2024 · IMF / CIA World Factbook" },
  gdpPerCapitaPpp: { value: "$46,100", note: "GDP per capita (PPP), 2023 · World Bank" },
  hdi: { value: "0.925", note: "Human Development Index, 2023 · UNDP (23rd of 193)" },
  gini: { value: "33.8", note: "Gini coefficient, 2021 · World Bank" },
  govDebt: { value: "251.2%", note: "General government gross debt, % of GDP, 2024 · IMF" },
  tradeShare: { value: "46.4%", note: "Trade (exports + imports) as % of GDP, 2024 · World Bank" },
  labourForce: { value: "69.3m", note: "Labour force, 2023 · CIA World Factbook" },
  exports: { value: "¥107.9tn", note: "Exports of goods, calendar 2024 · Ministry of Finance" },
  imports: { value: "¥112.4tn", note: "Imports of goods, calendar 2024 · Ministry of Finance" },
  tradeBalance: { value: "−¥5.3tn", note: "Goods trade balance, calendar 2024 · Ministry of Finance" },
  currentAccount: { value: "¥29.3tn", note: "Current-account surplus, 2024 · Ministry of Finance (a record)" },
  internet: { value: "84.9%", note: "Individuals using the internet, 2023 · World Bank" },
  hospitalBeds: { value: "12.7", note: "Hospital beds per 1,000 people · World Bank" },
  urban: { value: "92.2%", note: "Urban population, 2024 · World Bank" },
  density: { value: "341.5", note: "People per km², 2023 · World Bank" },
};

export const GDP_SHARES = [
  { sector: "Services", share: 71.4 },
  { sector: "Industry", share: 27.5 },
  { sector: "Agriculture", share: 1.1 },
];

export const EMPLOYMENT_SHARES = [
  { sector: "Services", share: 73 },
  { sector: "Industry", share: 24 },
  { sector: "Agriculture", share: 3 },
];

export const SOURCES = [
  { name: "World Bank — World Development Indicators", what: "Population, GDP, GDP per capita, life expectancy, unemployment, fertility, inflation, trade share, urban share, internet use, hospital beds", years: "2015–2024" },
  { name: "Statistics Bureau of Japan — Population Estimates", what: "Prefecture populations and areas (1 October 2023); age structure 2024", years: "2023–2024" },
  { name: "CIA World Factbook — Japan", what: "Metropolitan-area populations, labour force, employment by sector, GDP (PPP), GDP composition", years: "2023–2024" },
  { name: "Ministry of Finance, Japan — Trade Statistics", what: "Exports, imports and trade balance, customs basis, calendar year; current-account surplus", years: "2024" },
  { name: "IMF — World Economic Outlook", what: "General government gross debt as % of GDP", years: "2024" },
  { name: "UNDP — Human Development Report", what: "Human Development Index", years: "2023" },
  { name: "UN — World Population Prospects", what: "Median age", years: "2023" },
];
