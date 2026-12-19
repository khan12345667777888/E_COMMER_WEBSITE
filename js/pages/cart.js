function cartPage() {
  const rows = cart
    .map((x) => ({ ...x, p: products.find((p) => p.id === x.id) }))
    .filter((x) => x.p);
  const total = rows.reduce(
    (s, x) => s + (x.p.salePrice || x.p.price) * x.quantity,
    0,
  );
  app.innerHTML = `<section class="page-heading"><span class="eyebrow">Your Selection</span><h1>Shopping Cart</h1></section><section class="section container">${rows.length ? `<div class="cart-layout"><div class="content-card">${rows.map((x) => `<div class="cart-item"><img src="${img(x.p.images?.[0], 160)}" alt="${esc(x.p.name)}"><div><h3>${esc(x.p.name)}</h3><p>${money(x.p.salePrice || x.p.price)}</p><div class="quantity"><button data-quantity="${x.id}" data-change="-1" aria-label="Decrease">−</button><span>${x.quantity}</span><button data-quantity="${x.id}" data-change="1" aria-label="Increase">+</button></div><button class="remove-btn" data-remove="${x.id}">Remove</button></div><strong class="gold">${money((x.p.salePrice || x.p.price) * x.quantity)}</strong></div>`).join("")}</div><aside class="content-card"><h2>Order Summary</h2><div class="summary-line"><span>Subtotal</span><span>${money(total)}</span></div><div class="summary-line"><span>Shipping</span><span>At checkout</span></div><div class="summary-line summary-total"><span>Total</span><span>${money(total)}</span></div><p class="muted" style="font-size:12px;margin-top:12px">Frontend demo. No real payment is processed.</p><a href="#checkout" class="btn" style="width:100%;margin-top:18px">Proceed to Checkout</a></aside></div>` : `<div class="empty-state"><h2>Your Cart is Empty</h2><p>Discover something extraordinary.</p><a href="#shop" class="btn">Start Shopping</a></div>`}</section>`;
}
function addCart(id, qty = 1, go = false) {
  const p = products.find((x) => x.id === id);
  if (!p || p.stock < 1) return toast("Product unavailable.");
  const old = cart.find((x) => x.id === id);
  if ((old?.quantity || 0) + qty > p.stock)
    return toast("Maximum stock is " + p.stock);
  if (old) old.quantity += qty;
  else cart.push({ id, quantity: qty });
  save();
  toast(p.name + " added to cart.");
  if (go) navigate("checkout");
}
function toggleWish(id) {
  wishlist = wishlist.includes(id)
    ? wishlist.filter((x) => x !== id)
    : [...wishlist, id];
  save();
  toast(
    wishlist.includes(id) ? "Added to wishlist." : "Removed from wishlist.",
  );
  // Update the heart(s) in place: no page redraw, so no flicker
  const on = wishlist.includes(id);
  document.querySelectorAll(`[data-wish="${id}"]`).forEach((btn) => {
    btn.classList.toggle("active", on);
    btn.textContent = btn.closest(".detail-actions")
      ? on
        ? "♥ Wishlisted"
        : "♡ Wishlist"
      : on
        ? "♥"
        : "♡";
  });
  if (route().page === "wishlist") wishlistPage(); // the removed item should disappear
}
function wishlistPage() {
  app.innerHTML = `<section class="page-heading"><span class="eyebrow">Your Favourites</span><h1>Wishlist</h1></section><section class="section container">${grid(products.filter((p) => wishlist.includes(p.id)))}</section>`;
}
function checkout() {
  const rows = cart
    .map((x) => ({ ...x, p: products.find((p) => p.id === x.id) }))
    .filter((x) => x.p);
  if (!rows.length) {
    app.innerHTML = `<section class="section container"><div class="empty-state"><h2>Your Cart is Empty</h2><a href="#shop" class="btn">Shop Now</a></div></section>`;
    return;
  }
  const total = rows.reduce(
    (s, x) => s + (x.p.salePrice || x.p.price) * x.quantity,
    0,
  );
  app.innerHTML = `<section class="page-heading"><span class="eyebrow">Almost There</span><h1>Checkout</h1><p>Complete your order details.</p></section><section class="section container cart-layout"><form class="content-card" id="checkoutForm"><h2>Shipping Information</h2><div class="form-grid"><div class="form-group"><label for="firstName">First Name *</label><input class="form-control" id="firstName" name="firstName" required maxlength="60"></div><div class="form-group"><label for="lastName">Last Name *</label><input class="form-control" id="lastName" name="lastName" required maxlength="60"></div><div class="form-group"><label for="email">Email *</label><input class="form-control" id="email" name="email" type="email" required></div><div class="form-group"><label for="phone">Phone *</label><input class="form-control" id="phone" name="phone" type="tel" required></div><div class="form-group full"><label for="address">Street Address *</label><input class="form-control" id="address" name="address" required></div><div class="form-group"><label for="city">City *</label><input class="form-control" id="city" name="city" required></div><div class="form-group"><label for="postal">Postal Code</label><input class="form-control" id="postal" name="postal"></div><div class="form-group full"><label for="notes">Order Notes</label><textarea class="form-control" id="notes" name="notes"></textarea></div><div class="form-group full"><label for="payment">Payment Method</label><select class="form-control" id="payment" name="payment"><option>Cash on Delivery (Demo)</option><option>Bank Transfer (Demo)</option></select></div></div><button class="btn form-submit" type="submit">Place Demo Order</button><p class="muted" style="font-size:12px;margin-top:12px">Demo only. No payment is collected and no order is sent to a server.</p></form><aside class="content-card"><h2>Your Order</h2>${rows.map((x) => `<div class="summary-line"><span>${esc(x.p.name)} × ${x.quantity}</span><strong>${money((x.p.salePrice || x.p.price) * x.quantity)}</strong></div>`).join("")}<div class="summary-line summary-total"><span>Total</span><span>${money(total)}</span></div></aside></section>`;
}
function confirmation() {
  const order = read("luxora_last_order", {});
  app.innerHTML = `<section class="section container"><div class="empty-state"><div class="feature-icon">✓</div><span class="eyebrow">Thank You</span><h2>Your Demo Order is Confirmed</h2><p>Order reference: <strong class="gold">${esc(order.id || "Unavailable")}</strong></p><p>Saved in this browser only. This is not a real server order.</p><a href="#shop" class="btn">Continue Shopping</a></div></section>`;
}
