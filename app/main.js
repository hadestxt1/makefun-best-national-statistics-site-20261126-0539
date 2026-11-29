// Nippon in Numbers — the router and the controls.
//
// One page, six hash routes. Rendering is a string swap into #app; the
// controls are wired fresh after each render, so every button, filter and
// selector on the page actually does what it says.

import { INDICATORS, YEARS } from "./data.js";
import { barChart, lineChart } from "./charts.js";
import { ROUTES, viewEconomy, viewIndicators, viewOverview, viewPeople, viewRegions, viewSources } from "./views.js";

const app = document.getElementById("app");
const nav = document.getElementById("nav");

nav.innerHTML = ROUTES.map((r) => `<a href="${r.path}" data-route="${r.path}">${r.label}</a>`).join("");

const VIEWS = {
  "#/": viewOverview,
  "#/people": viewPeople,
  "#/economy": viewEconomy,
  "#/regions": viewRegions,
  "#/indicators": viewIndicators,
  "#/sources": viewSources,
};

function route() {
  const hash = location.hash || "#/";
  return VIEWS[hash] ? hash : "#/";
}

function render() {
  const current = route();
  app.innerHTML = VIEWS[current]();
  for (const a of nav.querySelectorAll("a")) {
    a.classList.toggle("active", a.dataset.route === current);
    if (a.dataset.route === current) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  if (current === "#/regions") wireRegions();
  if (current === "#/indicators") wireIndicators();
  window.scrollTo(0, 0);
  document.title = `${ROUTES.find((r) => r.path === current).label} — Nippon in Numbers`;
}

// --- Regions: live filter + click-to-sort on the prefecture table. ---

function wireRegions() {
  const table = document.getElementById("pref-table");
  const input = document.getElementById("pref-filter");
  const count = document.getElementById("pref-count");
  const rows = [...table.tBodies[0].rows];
  const total = rows.length;

  function applyFilter() {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    for (const row of rows) {
      const hit = q === "" || row.dataset.name.includes(q);
      row.style.display = hit ? "" : "none";
      if (hit) shown++;
    }
    count.textContent = `Showing ${shown} of ${total} prefectures.`;
  }
  input.addEventListener("input", applyFilter);

  let sortKey = null, sortDir = 1;
  const getters = {
    rank: (r) => Number(r.cells[0].textContent),
    name: (r) => r.cells[1].textContent,
    region: (r) => r.cells[2].textContent,
    pop: (r) => parseFloat(r.cells[3].textContent),
    area: (r) => parseFloat(r.cells[4].textContent.replace(/,/g, "")),
    density: (r) => parseFloat(r.cells[5].textContent.replace(/,/g, "")),
    share: (r) => parseFloat(r.cells[6].textContent),
  };
  for (const th of table.querySelectorAll("th[data-sort]")) {
    th.addEventListener("click", () => {
      const key = th.dataset.sort;
      sortDir = key === sortKey ? -sortDir : 1;
      sortKey = key;
      const get = getters[key];
      rows.sort((a, b) => {
        const va = get(a), vb = get(b);
        return (va < vb ? -1 : va > vb ? 1 : 0) * sortDir;
      });
      for (const row of rows) table.tBodies[0].appendChild(row);
      for (const other of table.querySelectorAll("th[data-sort]")) {
        other.classList.remove("sorted-asc", "sorted-desc");
      }
      th.classList.add(sortDir === 1 ? "sorted-asc" : "sorted-desc");
      applyFilter();
    });
  }
}

// --- Indicators: pick an indicator and a year range; chart + table follow. ---

function wireIndicators() {
  const select = document.getElementById("ind-select");
  const title = document.getElementById("ind-title");
  const about = document.getElementById("ind-about");
  const chart = document.getElementById("ind-chart");
  const source = document.getElementById("ind-source");
  const tableWrap = document.getElementById("ind-table");
  const buttons = [...document.querySelectorAll(".range-btn")];
  let range = 10;

  function draw() {
    const ind = INDICATORS[select.value];
    const years = YEARS.slice(-range);
    const values = ind.values.slice(-range);
    title.textContent = `${ind.label}, ${years[0]}–${years[years.length - 1]}`;
    about.textContent = ind.about;
    const opts = { years, values, format: ind.format, label: `${ind.label} of Japan, ${years[0]} to ${years[years.length - 1]}` };
    chart.innerHTML = select.value === "gdpGrowth"
      ? barChart({ ...opts, color: "#1c4a6e" })
      : lineChart({ ...opts, color: "#b3402f" });
    source.textContent = `Source: ${ind.source}. Unit: ${ind.unit}.`;
    const rows = years.map((y, i) =>
      `<tr><td>${y}</td><td class="num">${ind.format(values[i])}</td></tr>`).join("");
    tableWrap.innerHTML = `<table class="data"><thead><tr><th>Year</th><th class="num">${ind.label} (${ind.unit})</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  select.addEventListener("change", draw);
  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      range = Number(btn.dataset.range);
      for (const b of buttons) {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      }
      draw();
    });
  }
  draw();
}

window.addEventListener("hashchange", render);
render();
