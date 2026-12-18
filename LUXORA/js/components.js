/* ===== Reusable components ===== */
const discountPercent = (p) =>
  p.salePrice && p.salePrice < p.price
    ? Math.round((1 - p.salePrice / p.price) * 100)
    : 0;
const productUrl = (p) => "#product/" + encodeURIComponent(p.slug);
function card(p) {
  const sale = discountPercent(p) > 0;
  const active = wishlist.includes(p.id);
  const href = productUrl(p);
  return `<article class="product-card" data-product="${esc(p.slug)}">
    <div class="product-image">
      <a href="${href}" class="product-image-link" aria-label="View ${esc(p.name)}"><img src="${img(p.images?.[0], 480)}" srcset="${imgSrcset(p.images?.[0])}" sizes="(max-width:700px) 46vw, 260px" width="480" height="480" alt="${esc(p.name)}" loading="lazy" decoding="async"></a>
      ${sale ? `<span class="badge">-${discountPercent(p)}%</span>` : ""}
      <button class="wish-btn ${active ? "active" : ""}" data-wish="${p.id}" aria-label="Toggle wishlist">${active ? "♥" : "♡"}</button>
      <span class="quick-view">View Details →</span>
    </div>
    <div class="product-info">
      <span class="product-category">${esc(p.category)}</span>
      <h3><a href="${href}">${esc(p.name)}</a></h3>
      <div class="rating">★ ${Number(p.rating).toFixed(1)} <span class="muted">(${p.reviews} reviews)</span></div>
      <p class="product-price">${money(p.salePrice || p.price)} ${sale ? `<span class="old-price">${money(p.price)}</span>` : ""}</p>
      <div class="card-actions">
        <button class="btn btn-small" data-cart="${p.id}">Add to Cart</button>
        <button class="btn btn-outline btn-small" data-buy="${p.id}">Buy Now</button>
      </div>
    </div>
  </article>`;
}
function grid(items) {
  return items.length
    ? `<div class="product-grid">${items.map(card).join("")}</div>`
    : `<div class="empty-state"><h2>No products found</h2><p>Try changing your search or filters.</p><button class="btn" onclick="navigate('shop')">View All Products</button></div>`;
}
const categoryData = categories.map((name) => [
  name,
  UNSPLASH + SITE_IMAGES.cat[name],
]);
function categoryCards() {
  return `<div class="category-grid">${categoryData.map(([name, url]) => `<a class="category-card" href="#shop?category=${encodeURIComponent(name)}" data-category-link="${name}"><img src="${img(url, 500)}" width="500" height="320" alt="${name}" loading="lazy" decoding="async"><div><h3>${name}</h3><p>Explore Collection →</p></div></a>`).join("")}</div>`;
}
