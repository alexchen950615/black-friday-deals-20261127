// HTML for each page, built from the deal data. Every value is escaped
// before it goes into the page, so a product name can never break the markup.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

// The verdict: is this really a deal? An all-time low the source named is
// the strongest signal; otherwise the size of the cut decides the wording.
export function verdict(d) {
  if (d.low) return { label: "All-time low", cls: "verdict-low", why: "The source that checked this price calls it the lowest it has ever tracked." };
  const pct = percentOff(d);
  if (pct >= 50) return { label: "Huge discount", cls: "verdict-huge", why: `${pct}% off the usual price — more than half off.` };
  if (pct >= 25) return { label: "Strong deal", cls: "verdict-strong", why: `${pct}% off the usual price, a real cut, not a token one.` };
  return { label: "Modest deal", cls: "verdict-modest", why: `Only ${pct}% off — worth it if you wanted this exact model anyway.` };
}

export function card(d) {
  const v = verdict(d);
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="pct">−${percentOff(d)}%</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p><span class="verdict ${v.cls}">${v.label}</span></p>
  <p class="meta">Checked ${day(d.checked)}</p>
  <p><a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function rows(list) {
  if (list.length === 0) {
    return `<li class="empty">No deal matches those filters. Clear the search or pick another category.</li>`;
  }
  return list.map((d) => `<li>${card(d)}</li>`).join("");
}

export function filters(state) {
  const opt = (values, current, allLabel) =>
    `<option value="">${allLabel}</option>` +
    values.map((v) => `<option value="${escape(v)}"${v === current ? " selected" : ""}>${escape(v)}</option>`).join("");
  return `<form class="filters" id="filters">
  <label>Search <input type="search" id="q" value="${escape(state.q)}" placeholder="TV, AirPods, Dyson…" autocomplete="off"></label>
  <label>Category <select id="category">${opt(state.categories, state.category, "All categories")}</select></label>
  <label>Store <select id="store">${opt(state.stores, state.store, "All stores")}</select></label>
  <label>Discount <select id="minoff">
    <option value="0"${state.minoff === 0 ? " selected" : ""}>Any discount</option>
    <option value="25"${state.minoff === 25 ? " selected" : ""}>25% off or more</option>
    <option value="40"${state.minoff === 40 ? " selected" : ""}>40% off or more</option>
    <option value="50"${state.minoff === 50 ? " selected" : ""}>50% off or more</option>
  </select></label>
  <label>Sort <select id="sort">
    <option value="off"${state.sort === "off" ? " selected" : ""}>Biggest discount</option>
    <option value="save"${state.sort === "save" ? " selected" : ""}>Most dollars saved</option>
    <option value="price-asc"${state.sort === "price-asc" ? " selected" : ""}>Price: low to high</option>
    <option value="price-desc"${state.sort === "price-desc" ? " selected" : ""}>Price: high to low</option>
  </select></label>
</form>`;
}

export function listPage(state, shown) {
  const total = state.all.length;
  const best = Math.max(...state.all.map((d) => percentOff(d)));
  return `<h1>Black Friday 2026 deal finder</h1>
<p class="lede">Real Black Friday and Cyber Monday deals, each checked at its store on
Black Friday itself — sale price, usual price, discount, store link and the time it was checked.</p>
<p class="stats"><strong>${shown.length}</strong> of ${total} deals shown · biggest cut ${best}% off ·
checked ${day(state.checkedAt)}</p>
${filters(state)}
<ul class="deals">${rows(shown)}</ul>
<p class="note">Prices move on Black Friday. Check the price at the store before you buy;
every deal here names where its price was read.</p>`;
}

export function dealPage(d) {
  const v = verdict(d);
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p><span class="verdict ${v.cls}">${v.label}</span></p>
<dl class="facts">
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Sale price</dt><dd><strong>${usd(d.price)}</strong></dd>
  <dt>Usual price</dt><dd><s>${usd(d.was)}</s></dd>
  <dt>Discount</dt><dd>${percentOff(d)}% off — you save ${usd(saved(d))}</dd>
  <dt>Checked</dt><dd>${day(d.checked)}</dd>
  <dt>Price read in</dt><dd>${escape(d.source)}</dd>
</dl>
<h2>Is it really a deal?</h2>
<p>${v.why} The usual price is the store's own list price, and the sale price is the
one the source above saw live on Black Friday, November 27, 2026.</p>
<p><a class="buy big" href="${escape(d.url)}" target="_blank" rel="noopener">View it at ${escape(d.store)} ↗</a></p>`;
}

export function missingPage() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
