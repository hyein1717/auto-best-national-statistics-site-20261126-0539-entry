// main.js — hash router and the wiring for the working controls.
// The site is a static single page: each route is a hash (#/population …)
// and every page is rendered from data.js by views.js.
import { renderView, ROUTES, populationChart, regionsTableRows } from "./views.js";

const app = document.getElementById("app");
const navLinks = Array.from(document.querySelectorAll(".nav-link"));

// Regions table state: what the search box and the sort buttons last asked for.
let regionQuery = "";
let regionSort = "population";
let regionDir = "desc";

function routeFromHash() {
  const hash = window.location.hash || "#/";
  const route = hash.slice(1) || "/";
  return ROUTES[route] ? route : "/";
}

function render() {
  const route = routeFromHash();
  app.innerHTML = renderView(route);
  document.title = `${ROUTES[route].title} — Nusantara in Numbers`;
  navLinks.forEach((a) => {
    const active = a.getAttribute("href") === `#${route}`;
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
}

// One delegated click handler for every control that re-renders in place.
app.addEventListener("click", (event) => {
  const rangeBtn = event.target.closest("[data-range]");
  if (rangeBtn) {
    document.querySelectorAll("[data-range]").forEach((b) => b.classList.remove("active"));
    rangeBtn.classList.add("active");
    const chart = document.getElementById("pop-chart");
    if (chart) chart.innerHTML = populationChart(rangeBtn.dataset.range);
    return;
  }
  const sortBtn = event.target.closest("[data-sort]");
  if (sortBtn) {
    const key = sortBtn.dataset.sort;
    if (regionSort === key) regionDir = regionDir === "asc" ? "desc" : "asc";
    else {
      regionSort = key;
      regionDir = key === "name" ? "asc" : "desc";
    }
    const body = document.getElementById("regions-body");
    if (body) body.innerHTML = regionsTableRows(regionQuery, regionSort, regionDir);
  }
});

// The regions search box filters the table as you type.
app.addEventListener("input", (event) => {
  if (event.target.id !== "region-search") return;
  regionQuery = event.target.value;
  const body = document.getElementById("regions-body");
  if (body) body.innerHTML = regionsTableRows(regionQuery, regionSort, regionDir);
});

window.addEventListener("hashchange", render);
render();
