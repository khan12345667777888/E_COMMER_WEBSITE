/* ===== Product detail page ===== */
function stars(r) {
  const full = Math.round(r);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function productPage(slug) {
  const p = products.find((x) => x.slug === slug);
  if (!p) {
    app.innerHTML = `<section class="section container"><div class="empty-state"><h2>Product Not Found</h2><p>This product does not exist or was removed.</p><a href="#shop" class="btn">Back to Shop</a></div></section>`;
    return;
  }
  const related = products
    .filter((x) => x.category === p.category && x.id !== p.id)
    .slice(0, 4);
  const price = p.salePrice && p.salePrice < p.price ? p.salePrice : p.price;
  const off = discountPercent(p);
  const inStock = p.stock > 0;
  const first = cardImageCache[p.slug]; // photo already on screen in the card
  const stockLabel = !inStock
    ? `<span class="stock out">Out of stock</span>`
    : p.stock <= 5
      ? `<span class="stock low">Only ${p.stock} left</span>`
      : `<span class="stock in">In stock (${p.stock} available)</span>`;
  const images = p.images && p.images.length ? p.images : [fallbackImage];
  const idx = products.indexOf(p);
  const prev = products[(idx - 1 + products.length) % products.length];
  const next = products[(idx + 1) % products.length];

  app.innerHTML = `
  <section class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="#home">Home</a><span>/</span><a href="#shop">Shop</a><span>/</span><a href="#shop?category=${encodeURIComponent(p.category)}">${esc(p.category)}</a><span>/</span><strong>${esc(p.name)}</strong>
    </nav>
    <div class="product-detail">
      <div class="gallery">
        <div class="gallery-main">
          <img class="detail-image" id="detailImage" src="${first ? esc(first) : img(images[0], 800)}" ${first ? "" : `srcset="${detailSrcset(images[0])}" sizes="${DETAIL_SIZES}"`} width="900" height="900" fetchpriority="high" decoding="async" alt="${esc(p.name)}">
          ${off ? `<span class="badge">-${off}%</span>` : ""}
        </div>
        ${images.length > 1 ? `<div class="gallery-thumbs">${images.map((u, i) => `<button type="button" class="${i === 0 ? "active" : ""}" data-thumb="${img(u, 900)}" aria-label="Image ${i + 1}"><img src="${img(u, 120)}" width="120" height="120" alt=""></button>`).join("")}</div>` : ""}
      </div>
      <div class="detail-info">
        <span class="eyebrow">${esc(p.category)}</span>
        <h1>${esc(p.name)}</h1>
        <div class="rating"><span class="stars">${stars(p.rating)}</span> ${Number(p.rating).toFixed(1)} / 5 <span class="muted">(${p.reviews} reviews)</span></div>
        <div class="product-price">${money(price)} ${off ? `<span class="old-price">${money(p.price)}</span><span class="save-tag">Save ${money(p.price - price)}</span>` : ""}</div>
        <p class="detail-desc">${esc(p.description)}</p>
        <p>${stockLabel}</p>
        <div class="qty-row">
          <label for="detailQuantity">Quantity</label>
          <div class="qty-stepper">
            <button type="button" data-qty-step="-1" aria-label="Decrease quantity" ${inStock ? "" : "disabled"}>−</button>
            <input id="detailQuantity" type="number" value="1" min="1" max="${p.stock}" ${inStock ? "" : "disabled"}>
            <button type="button" data-qty-step="1" aria-label="Increase quantity" ${inStock ? "" : "disabled"}>+</button>
          </div>
        </div>
        <div class="detail-actions">
          <button class="btn" data-cart="${p.id}" ${inStock ? "" : "disabled"}>Add to Cart</button>
          <button class="btn btn-outline" data-buy="${p.id}" ${inStock ? "" : "disabled"}>Buy Now</button>
          <button class="btn btn-outline" data-wish="${p.id}">${wishlist.includes(p.id) ? "♥ Wishlisted" : "♡ Wishlist"}</button>
        </div>
        <div class="perks"><span>✓ Premium quality</span><span>✓ Easy returns</span><span>✓ Secure checkout (demo)</span></div>
        <h2 class="spec-title">Specifications</h2>
        <ul class="spec-list">${Object.entries(p.specifications || {})
          .map(
            ([k, v]) =>
              `<li><span>${esc(k)}</span><strong>${esc(v)}</strong></li>`,
          )
          .join(
            "",
          )}<li><span>Category</span><strong>${esc(p.category)}</strong></li></ul>
        <div class="detail-nav">
          <a href="#shop" class="back-link" data-back>← Back</a>
          <span><a href="${productUrl(prev)}">‹ Previous</a><a href="${productUrl(next)}">Next ›</a></span>
        </div>
      </div>
    </div>
  </section>
  ${related.length ? `<section class="section container"><div class="section-heading"><span class="eyebrow">You May Also Like</span><h2>Related Products</h2></div>${grid(related)}</section>` : ""}`;
  if (first) upgradeDetailImage(images[0]);
}
