/* ===== Shop: full catalogue with search, filters, sort, pagination =====
   shop() draws the page once. After that, only the product list changes
   (renderShopResults), so typing, filtering or paging never redraws the whole page. */
const SHOP_PAGE_SIZE = 12;
const PRICE_LIMITS = [5000, 15000, 30000, 50000];
const SORTS = [
  ["featured", "Featured"],
  ["low", "Price: Low to High"],
  ["high", "Price: High to Low"],
  ["rating", "Top Rated"],
  ["name", "Name A-Z"],
];

const unitPrice = (p) => p.salePrice || p.price;

function filteredProducts() {
  const term = searchTerm.toLowerCase();
  const items = products.filter(
    (p) =>
      `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(term) &&
      (selectedCategory === "all" ||
        p.category.toLowerCase() === selectedCategory.toLowerCase()) &&
      unitPrice(p) <= maxPrice,
  );
  const sorters = {
    low: (a, b) => unitPrice(a) - unitPrice(b),
    high: (a, b) => unitPrice(b) - unitPrice(a),
    rating: (a, b) => b.rating - a.rating,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  return sorters[selectedSort] ? items.sort(sorters[selectedSort]) : items;
}

function shop() {
  const option = (value, label, selected) =>
    `<option value="${value}" ${selected ? "selected" : ""}>${label}</option>`;

  app.innerHTML = `
    <section class="page-heading">
      <span class="eyebrow">Our Collection</span>
      <h1>Discover Luxury</h1>
      <p>Explore our complete premium collection.</p>
    </section>
    <section class="section container">
      <div class="toolbar" id="shopToolbar">
        <input id="searchInput" type="search" placeholder="Search products..."
               value="${esc(searchTerm)}" aria-label="Search products">
        <select id="categoryFilter" aria-label="Category">
          ${option("all", "All Categories", selectedCategory === "all")}
          ${categories.map((c) => option(c, c, selectedCategory === c)).join("")}
        </select>
        <select id="priceFilter" aria-label="Maximum price">
          ${option("all", "Any Price", !Number.isFinite(maxPrice))}
          ${PRICE_LIMITS.map((v) => option(v, "Under " + money(v), maxPrice === v)).join("")}
        </select>
        <select id="sortFilter" aria-label="Sort">
          ${SORTS.map(([v, label]) => option(v, label, selectedSort === v)).join("")}
        </select>
      </div>
      <p class="muted" id="shopCount" style="margin-bottom:18px"></p>
      <div id="shopGrid"></div>
      <div class="pagination" id="shopPages"></div>
    </section>`;
  renderShopResults();
}

function renderShopResults() {
  const gridEl = document.getElementById("shopGrid");
  if (!gridEl) return; // not on the shop page

  const items = filteredProducts();
  const pages = Math.max(1, Math.ceil(items.length / SHOP_PAGE_SIZE));
  currentPage = Math.min(currentPage, pages);
  const start = (currentPage - 1) * SHOP_PAGE_SIZE;

  document.getElementById("shopCount").textContent =
    `${items.length} products found`;
  gridEl.innerHTML = grid(items.slice(start, start + SHOP_PAGE_SIZE));
  document.getElementById("shopPages").innerHTML =
    pages > 1
      ? Array.from(
          { length: pages },
          (_, i) =>
            `<button data-page="${i + 1}" class="${currentPage === i + 1 ? "active" : ""}">${i + 1}</button>`,
        ).join("")
      : "";
}
