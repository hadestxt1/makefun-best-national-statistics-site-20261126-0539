// Nippon in Numbers — the pages. Each route renders its own HTML into
// #app; the router in main.js only swaps the route and re-runs the controls.

import {
  AGE_BANDS, CITIES, COUNTRY, ECONOMY, EMPLOYMENT_SHARES, GDP_SHARES,
  HEADLINES, INDICATORS, PREFECTURES, SOURCES, YEARS,
} from "./data.js";
import { barChart, donut, hbars, lineChart } from "./charts.js";

export const ROUTES = [
  { path: "#/", label: "Overview" },
  { path: "#/people", label: "People" },
  { path: "#/economy", label: "Economy" },
  { path: "#/regions", label: "Regions" },
  { path: "#/indicators", label: "Indicators" },
  { path: "#/sources", label: "Sources" },
];

function kpiCard(h) {
  const arrow = h.dir === "up" ? "▲" : h.dir === "down" ? "▼" : "—";
  return `<article class="kpi">
    <p class="kpi-label">${h.label}</p>
    <p class="kpi-value">${h.value}</p>
    <p class="kpi-note">${h.note}</p>
    <p class="kpi-change"><span aria-hidden="true">${arrow}</span> ${h.change}</p>
  </article>`;
}

function sourceLine(text) {
  return `<p class="src">Source: ${text}</p>`;
}

function yearTable(indicator, fromYear) {
  const years = YEARS.filter((y) => y >= fromYear);
  const start = YEARS.indexOf(fromYear);
  const cells = years.map((y, i) =>
    `<tr><td>${y}</td><td class="num">${indicator.format(indicator.values[start + i])}</td></tr>`).join("");
  return `<table class="data"><thead><tr><th>Year</th><th class="num">${indicator.label} (${indicator.unit})</th></tr></thead><tbody>${cells}</tbody></table>`;
}

export function viewOverview() {
  const pop = INDICATORS.population;
  const gdp = INDICATORS.gdp;
  const latestPop = pop.values[pop.values.length - 1];
  const peak = Math.max(...pop.values);
  return `
  <section class="hero">
    <p class="eyebrow">Japan ${COUNTRY.japanese} · National statistics, plainly told</p>
    <h1>Japan in numbers.</h1>
    <p class="lede">One country, ten years of figures: how many people live here, what the
    economy makes, how long people live — and where the numbers are heading.
    Every figure on this site carries its source and its year.</p>
    <p class="hero-facts"><strong>${latestPop.toFixed(1)} million people</strong> in 2024 ·
    <strong>$4.03 trillion</strong> of GDP · <strong>84.0 years</strong> of life expectancy ·
    <strong>29.8%</strong> aged 65 or older</p>
    <p class="hero-cta"><a class="btn" href="#/people">Meet the people →</a>
    <a class="btn ghost" href="#/indicators">Explore every indicator →</a></p>
  </section>

  <section aria-label="Headline indicators">
    <h2>At a glance</h2>
    <div class="kpi-grid">${HEADLINES.map(kpiCard).join("")}</div>
  </section>

  <section class="chart-block">
    <h2>Population: down every year since 2010</h2>
    <p class="standfirst">From a peak of ${peak.toFixed(1)} million in 2015 to ${latestPop.toFixed(1)} million
    in 2024 — a fall of ${(peak - latestPop).toFixed(1)} million in a decade, with no year of growth in between.</p>
    ${lineChart({ years: YEARS, values: pop.values, format: pop.format, label: "Population of Japan, 2015 to 2024" })}
    ${sourceLine("World Bank, World Development Indicators. Figures rounded to one decimal.")}
  </section>

  <section class="chart-block">
    <h2>GDP: the world's fourth-largest economy</h2>
    <p class="standfirst">Nominal GDP in current US dollars. The 2022–2024 drop is mostly the yen
    weakening against the dollar — in yen, output kept growing.</p>
    ${barChart({ years: YEARS, values: gdp.values, format: gdp.format, label: "Nominal GDP of Japan, 2015 to 2024" })}
    ${sourceLine("World Bank, World Development Indicators.")}
  </section>

  <section class="two-col">
    <div>
      <h2>Who lives where</h2>
      <p>More than a quarter of Japan lives in the Tokyo area. The ten largest
      prefectures hold 71% of the country — and Hokkaido, the largest by land,
      holds barely 4% of its people.</p>
      <p><a class="btn ghost" href="#/regions">See all 20 largest prefectures →</a></p>
    </div>
    <div>
      <h2>How the economy earns</h2>
      <p>Services make ${GDP_SHARES[0].share}% of GDP and ${EMPLOYMENT_SHARES[0].share}% of jobs.
      Industry is a quarter of output; agriculture, about one percent.</p>
      <p><a class="btn ghost" href="#/economy">Open the economy pages →</a></p>
    </div>
  </section>

  <section>
    <h2>Latest figures, one table</h2>
    ${yearTable(INDICATORS.gdp, 2020)}
    ${sourceLine("World Bank, World Development Indicators. GDP in current US dollars.")}
  </section>`;
}

export function viewPeople() {
  const total65 = AGE_BANDS.find((b) => b.band === "65+").share;
  const kids = AGE_BANDS.find((b) => b.band === "0–14").share;
  const bars = hbars({
    rows: AGE_BANDS.map((b) => ({ name: `${b.band} yrs`, value: b.share })),
    format: (v) => `${v.toFixed(1)}%`,
    label: "Age structure of Japan, 2024",
  });
  const cities = CITIES.map((c) =>
    `<tr><td>${c.name}</td><td class="num">${c.pop.toFixed(3)}m</td><td>${c.note}</td></tr>`).join("");
  return `
  <section>
    <p class="eyebrow">People</p>
    <h1>An old country, getting older.</h1>
    <p class="lede">Japan has the world's oldest population: a median age of 49.1 years,
    ${total65}% of people aged 65 or older, and only ${kids}% under 15. Births fell
    below 720,000 in 2024 — the lowest since records began in 1899.</p>
  </section>

  <section class="chart-block">
    <h2>Age structure, 2024</h2>
    <p class="standfirst">Share of the population in each age band. Nearly three in ten
    Japanese are past retirement age; barely one in nine is a child.</p>
    ${bars}
    ${sourceLine("Statistics Bureau of Japan, population estimates 2024. Shares rounded; they sum to 100%.")}
  </section>

  <section class="chart-block">
    <h2>Fertility: 1.15 children per woman</h2>
    <p class="standfirst">The fertility rate has fallen every year of the decade and sits far
    below the 2.1 children per woman that would hold the population steady.</p>
    ${lineChart({ years: YEARS, values: INDICATORS.fertility.values, format: INDICATORS.fertility.format, color: "#1c4a6e", label: "Fertility rate of Japan, 2015 to 2024" })}
    ${sourceLine("World Bank, World Development Indicators.")}
  </section>

  <section>
    <h2>Life expectancy: 84.0 years</h2>
    <p>Japanese women live 87.1 years on average and men 81.1 (2023, Statistics
    Bureau of Japan) — the longest female life expectancy in the world. The
    national figure has held at 84.0 years since 2021.</p>
    ${lineChart({ years: YEARS, values: INDICATORS.lifeExpectancy.values, format: INDICATORS.lifeExpectancy.format, color: "#5d7a4a", height: 220, label: "Life expectancy in Japan, 2015 to 2024" })}
    ${sourceLine("World Bank, World Development Indicators.")}
  </section>

  <section>
    <h2>Largest metropolitan areas, 2023</h2>
    <table class="data"><thead><tr><th>Metro area</th><th class="num">Population</th><th>Note</th></tr></thead>
    <tbody>${cities}</tbody></table>
    ${sourceLine("CIA World Factbook, 2023 estimates.")}
  </section>`;
}

export function viewEconomy() {
  const e = ECONOMY;
  const cards = [
    ["GDP (PPP)", e.gdpPpp], ["GDP per capita (PPP)", e.gdpPerCapitaPpp],
    ["Government debt", e.govDebt], ["Trade share of GDP", e.tradeShare],
    ["Labour force", e.labourForce], ["Human Development Index", e.hdi],
  ].map(([label, item]) =>
    `<article class="kpi"><p class="kpi-label">${label}</p><p class="kpi-value">${item.value}</p><p class="kpi-note">${item.note}</p></article>`).join("");
  return `
  <section>
    <p class="eyebrow">Economy</p>
    <h1>A $4 trillion economy, still growing slowly.</h1>
    <p class="lede">Japan is the world's fourth-largest economy by nominal GDP and fifth by
    purchasing power. Growth has averaged barely 1% a year for a decade, prices
    finally rose after twenty flat years, and the government owes more than
    two and a half times annual output.</p>
  </section>

  <section aria-label="Economy indicators"><div class="kpi-grid">${cards}</div></section>

  <section class="chart-block">
    <h2>Real GDP growth: the lost decades, in one line</h2>
    <p class="standfirst">Annual change in GDP at constant prices. The −4.2% of 2020 is the
    pandemic; the recovery since has stayed under 2% a year.</p>
    ${barChart({ years: YEARS, values: INDICATORS.gdpGrowth.values, format: INDICATORS.gdpGrowth.format, label: "Real GDP growth of Japan, 2015 to 2024" })}
    ${sourceLine("World Bank, World Development Indicators.")}
  </section>

  <section class="two-col">
    <div class="chart-block">
      <h2>What the economy makes</h2>
      ${donut({ parts: GDP_SHARES, label: "GDP by sector, 2023" })}
      <ul class="legend">${GDP_SHARES.map((s, i) =>
        `<li><span class="swatch" style="background:${["#b3402f", "#1c4a6e", "#c99a2e"][i]}"></span>${s.sector} — ${s.share}% of GDP</li>`).join("")}</ul>
      ${sourceLine("CIA World Factbook, 2023 estimates.")}
    </div>
    <div class="chart-block">
      <h2>Who does the work</h2>
      ${donut({ parts: EMPLOYMENT_SHARES, label: "Employment by sector, 2023" })}
      <ul class="legend">${EMPLOYMENT_SHARES.map((s, i) =>
        `<li><span class="swatch" style="background:${["#b3402f", "#1c4a6e", "#c99a2e"][i]}"></span>${s.sector} — ${s.share}% of jobs</li>`).join("")}</ul>
      ${sourceLine("CIA World Factbook, 2023 estimates.")}
    </div>
  </section>

  <section>
    <h2>Trade in 2024: record exports, still a deficit</h2>
    <table class="data"><thead><tr><th>Flow</th><th class="num">Value</th><th>Note</th></tr></thead><tbody>
      <tr><td>Exports of goods</td><td class="num">${e.exports.value}</td><td>${e.exports.note}</td></tr>
      <tr><td>Imports of goods</td><td class="num">${e.imports.value}</td><td>${e.imports.note}</td></tr>
      <tr><td>Goods trade balance</td><td class="num">${e.tradeBalance.value}</td><td>${e.tradeBalance.note}</td></tr>
      <tr><td>Current-account surplus</td><td class="num">${e.currentAccount.value}</td><td>${e.currentAccount.note}</td></tr>
    </tbody></table>
    <p>Exports beat ¥100 trillion for a second straight year, driven by cars and
    chip-making equipment. The current-account surplus — trade plus the earnings
    of Japan's vast overseas investments — hit a record ¥29.3 trillion.</p>
  </section>

  <section>
    <h2>Prices and jobs</h2>
    <p class="standfirst">Inflation finally arrived in 2022 after twenty years near zero, while
    unemployment never left the 2–3% band.</p>
    ${lineChart({ years: YEARS, values: INDICATORS.inflation.values, format: INDICATORS.inflation.format, label: "Consumer price inflation in Japan, 2015 to 2024" })}
    ${sourceLine("World Bank, World Development Indicators.")}
  </section>`;
}

export function viewRegions() {
  const rows = PREFECTURES.map((p) => {
    const density = Math.round((p.pop * 1e6) / p.area);
    return { ...p, density, share: (p.pop / 123.98) * 100 };
  });
  const body = rows.map((p, i) =>
    `<tr data-name="${p.name.toLowerCase()} ${p.region.toLowerCase()}">
      <td class="num">${i + 1}</td><td>${p.name}</td><td>${p.region}</td>
      <td class="num">${p.pop.toFixed(2)}</td><td class="num">${p.area.toLocaleString("en-US")}</td>
      <td class="num">${densityCell(p.density)}</td><td class="num">${p.share.toFixed(1)}%</td>
    </tr>`).join("");
  function densityCell(d) { return d.toLocaleString("en-US"); }
  const top5 = [...rows].sort((a, b) => b.density - a.density).slice(0, 5);
  return `
  <section>
    <p class="eyebrow">Regions</p>
    <h1>47 prefectures, one crowded coast.</h1>
    <p class="lede">Japan's 124 million people live on a mountainous archipelago: most of the
    land is uninhabitable, so the population packs into the coastal plains.
    Tokyo holds 14.1 million people on 2,194 km²; Hokkaido holds 5.1 million
    on 83,424 km² — 38 times the land.</p>
  </section>

  <section class="chart-block">
    <h2>Density: Tokyo is 100 times Hokkaido</h2>
    <p class="standfirst">People per square kilometre in the five densest prefectures. The
    national average is 341.5 (World Bank, 2023).</p>
    ${hbars({ rows: top5.map((p) => ({ name: p.name, value: p.density })), format: (v) => v.toLocaleString("en-US"), label: "Population density of the five densest prefectures" })}
    ${sourceLine("Computed from Statistics Bureau of Japan population estimates and areas, 2023.")}
  </section>

  <section>
    <h2>The 20 largest prefectures</h2>
    <p class="standfirst">Type to filter by name or region. Click a column heading to sort.</p>
    <p><label class="filter-label">Filter prefectures
      <input id="pref-filter" type="search" placeholder="e.g. Kansai or Osaka" autocomplete="off"></label></p>
    <table class="data sortable" id="pref-table"><thead><tr>
      <th data-sort="rank">#</th><th data-sort="name">Prefecture</th><th data-sort="region">Region</th>
      <th data-sort="pop" class="num">Population (m)</th><th data-sort="area" class="num">Area (km²)</th>
      <th data-sort="density" class="num">Density (/km²)</th><th data-sort="share" class="num">Share of Japan</th>
    </tr></thead><tbody>${body}</tbody></table>
    <p id="pref-count" class="src" role="status">Showing 20 of 20 prefectures.</p>
    ${sourceLine("Statistics Bureau of Japan, population estimates, 1 October 2023. Density computed from population and area; share computed against the 2024 national population of 123.98 million.")}
  </section>`;
}

export function viewIndicators() {
  const options = Object.entries(INDICATORS).map(([id, ind]) =>
    `<option value="${id}">${ind.label}</option>`).join("");
  return `
  <section>
    <p class="eyebrow">Indicators</p>
    <h1>Every indicator, 2015–2024.</h1>
    <p class="lede">Pick an indicator and a range. The chart and the table update together,
    and every value carries its source below it.</p>
  </section>

  <section class="explorer">
    <div class="controls">
      <label>Indicator
        <select id="ind-select">${options}</select>
      </label>
      <fieldset class="range"><legend>Years shown</legend>
        <button type="button" data-range="10" class="range-btn active" aria-pressed="true">10 years</button>
        <button type="button" data-range="5" class="range-btn" aria-pressed="false">5 years</button>
      </fieldset>
    </div>
    <h2 id="ind-title"></h2>
    <p id="ind-about" class="standfirst"></p>
    <div id="ind-chart"></div>
    <p id="ind-source" class="src"></p>
    <div id="ind-table"></div>
  </section>`;
}

export function viewSources() {
  const rows = SOURCES.map((s) =>
    `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.years}</td></tr>`).join("");
  return `
  <section>
    <p class="eyebrow">Sources</p>
    <h1>Where every number comes from.</h1>
    <p class="lede">No figure on this site is invented. Each page names its source and year
    under its charts and tables; this page gathers them in one place.</p>
  </section>

  <section>
    <table class="data"><thead><tr><th>Source</th><th>Used for</th><th>Years</th></tr></thead>
    <tbody>${rows}</tbody></table>
  </section>

  <section>
    <h2>How to read the figures</h2>
    <ul class="notes">
      <li><strong>Rounding:</strong> figures are rounded for display — population to one decimal in millions, GDP to whole billions. Shares may not sum to exactly 100%.</li>
      <li><strong>Vintages:</strong> where two releases of the same series differ, the newer World Bank vintage is used throughout, so the series agree with each other.</li>
      <li><strong>Nominal vs real:</strong> GDP in dollars moves with the yen exchange rate; the growth chart is in constant prices and is the one to use for "did the economy grow?".</li>
      <li><strong>Calendar vs fiscal year:</strong> trade figures are calendar 2024 on the customs basis; the current-account surplus is the balance-of-payments figure for the same year.</li>
      <li><strong>Density:</strong> prefecture density is computed here from the population and area shown, so the three numbers always agree.</li>
    </ul>
    <p>Figures were checked on 29 November 2026. Statistics move — the next release may revise them.</p>
  </section>`;
}
