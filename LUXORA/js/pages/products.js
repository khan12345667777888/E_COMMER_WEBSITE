/* ===== Products page: browse every product, grouped by category ===== */
const PER_SECTION = Infinity; // show every product in each category section

const inCategory = (name) => products.filter((p) => p.category === name);
const productsLink = (name) =>
  name === "all"
    ? "#products"
    : "#products?category=" + encodeURIComponent(name);

function categoryChips(active) {
  const chip = (label, value, count) => `
    <a class="chip ${active === value ? "active" : ""}" href="${productsLink(value)}"
       ${active === value ? 'aria-current="page"' : ""}>${label} <span>${count}</span></a>`;
  return `<nav class="chip-bar" aria-label="Product categories">
    ${chip("All", "all", products.length)}
    ${categories.map((c) => chip(c, c, inCategory(c).length)).join("")}
  </nav>`;
}

function categorySection(name) {
  const items = inCategory(name);
  if (!items.length) return "";
  return `<section class="category-section">
    <div class="category-head">
      <h2>${esc(name)} <span class="muted">${items.length} items</span></h2>
      <a class="view-all" href="${productsLink(name)}">View all →</a>
    </div>
    ${grid(items.slice(0, PER_SECTION))}
  </section>`;
}

function productsPage(selected = "all") {
  const active =
    categories.find((c) => c.toLowerCase() === selected.toLowerCase()) || "all";
  const body =
    active === "all"
      ? categories.map(categorySection).join("")
      : `<p class="muted result-count">${inCategory(active).length} products in ${esc(active)}</p>
         ${grid(inCategory(active))}
         <div class="center-row"><a href="#shop?category=${encodeURIComponent(active)}" class="btn btn-outline">Filter &amp; sort in Shop</a></div>`;

  app.innerHTML = `
    <section class="page-heading">
      <span class="eyebrow">Browse By Category</span>
      <h1>${active === "all" ? "Our Products" : esc(active)}</h1>
      <p>${active === "all" ? "Everything LUXORA has to offer, organised for you." : "Handpicked pieces from this collection."}</p>
    </section>
    <section class="section container products-page">
      ${categoryChips(active)}
      ${body}
    </section>`;
}
