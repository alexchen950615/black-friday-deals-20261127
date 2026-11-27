// The deal finder: a list page with working search and filters, and a page
// for each deal, on hash routes. The deals live in data.js, so the site needs
// no network to show them; each deal links out to its store.
//
//   #/              the list, with search, category, store, discount and sort
//   #/deal/<id>     one deal, with its verdict and its source
//
// Filters can also start from the page's own query string, so a filtered view
// has an address of its own, for example ?category=TVs#/ or ?q=OLED#/.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, categories, stores, CHECKED_AT } from "./data.js";
import { listPage, dealPage, missingPage, rows } from "./views.js";

const app = document.getElementById("app");
const params = new URLSearchParams(location.search);

function readState() {
  const minoff = Number(params.get("minoff") || 0);
  return {
    q: params.get("q") || "",
    category: params.get("category") || "",
    store: params.get("store") || "",
    minoff: [0, 25, 40, 50].includes(minoff) ? minoff : 0,
    sort: ["off", "save", "price-asc", "price-desc"].includes(params.get("sort") || "")
      ? params.get("sort")
      : "off",
    all: deals,
    categories,
    stores,
    checkedAt: CHECKED_AT,
  };
}

const state = readState();

function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (percentOff(d) < state.minoff) return false;
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    off: (a, b) => percentOff(b) - percentOff(a),
    save: (a, b) => b.was - b.price - (a.was - a.price),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
  };
  return shown.sort(by[state.sort]);
}

function syncUrl() {
  const next = new URLSearchParams();
  if (state.q) next.set("q", state.q);
  if (state.category) next.set("category", state.category);
  if (state.store) next.set("store", state.store);
  if (state.minoff) next.set("minoff", String(state.minoff));
  if (state.sort !== "off") next.set("sort", state.sort);
  const query = next.toString();
  history.replaceState(null, "", query ? `?${query}#/` : "#/");
}

function renderList() {
  const shown = applyFilters();
  document.title = "Black Friday 2026 Deal Finder";
  app.innerHTML = listPage(state, shown);
  const list = app.querySelector(".deals");
  const stats = app.querySelector(".stats");
  const refresh = () => {
    const fresh = applyFilters();
    list.innerHTML = rows(fresh);
    stats.innerHTML = `<strong>${fresh.length}</strong> of ${deals.length} deals shown · biggest cut ${Math.max(
      ...deals.map((d) => percentOff(d)),
    )}% off · checked ${new Date(CHECKED_AT).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "UTC",
    })} UTC`;
    syncUrl();
  };
  app.querySelector("#q").addEventListener("input", (e) => {
    state.q = e.target.value;
    refresh();
  });
  app.querySelector("#category").addEventListener("change", (e) => {
    state.category = e.target.value;
    refresh();
  });
  app.querySelector("#store").addEventListener("change", (e) => {
    state.store = e.target.value;
    refresh();
  });
  app.querySelector("#minoff").addEventListener("change", (e) => {
    state.minoff = Number(e.target.value);
    refresh();
  });
  app.querySelector("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    refresh();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Black Friday 2026 Deal Finder`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
