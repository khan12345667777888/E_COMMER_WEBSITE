/* Open the product page when a product card is clicked (buttons/links inside keep their own action) */
document.addEventListener("click", (e) => {
  const cardEl = e.target.closest(".product-card[data-product]");
  if (!cardEl || e.target.closest("button,a,input,select")) return;
  navigate("product/" + encodeURIComponent(cardEl.dataset.product));
});
/* Detail page: quantity stepper, thumbnails, back */
document.addEventListener("click", (e) => {
  const step = e.target.closest("[data-qty-step]");
  if (step) {
    const f = document.getElementById("detailQuantity");
    const max = Number(f.max) || 1;
    f.value = Math.min(
      max,
      Math.max(1, (Number(f.value) || 1) + Number(step.dataset.qtyStep)),
    );
  }
  const th = e.target.closest("[data-thumb]");
  if (th) {
    const main = document.getElementById("detailImage");
    main.removeAttribute("srcset");
    main.src = th.dataset.thumb;
    document
      .querySelectorAll("[data-thumb]")
      .forEach((b) => b.classList.toggle("active", b === th));
  }
});
document.addEventListener("click", (e) => {
  const c = e.target.closest("[data-cart]"),
    b = e.target.closest("[data-buy]"),
    w = e.target.closest("[data-wish]"),
    r = e.target.closest("[data-remove]"),
    q = e.target.closest("[data-quantity]"),
    pg = e.target.closest("[data-page]"),
    cat = e.target.closest("[data-category-link]");
  if (c || b) {
    const id = Number((c || b).dataset[c ? "cart" : "buy"]);
    const field = (c || b).closest(".detail-actions")
      ? document.getElementById("detailQuantity")
      : null;
    const qty = field ? Math.max(1, Number(field.value) || 1) : 1;
    addCart(id, qty, !!b);
  }
  if (w) toggleWish(Number(w.dataset.wish));
  if (r) {
    cart = cart.filter((x) => x.id !== Number(r.dataset.remove));
    save();
    cartPage();
    toast("Product removed.");
  }
  if (q) {
    const item = cart.find((x) => x.id === Number(q.dataset.quantity));
    const p = products.find((x) => x.id === item?.id);
    const next = item.quantity + Number(q.dataset.change);
    if (next < 1) return;
    if (next > p.stock) return toast("Maximum stock reached.");
    item.quantity = next;
    save();
    cartPage();
  }
  if (pg) {
    currentPage = Number(pg.dataset.page);
    renderShopResults();
    document
      .getElementById("shopToolbar")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (cat) {
    selectedCategory = cat.dataset.categoryLink;
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "searchInput") {
    searchTerm = e.target.value;
    currentPage = 1;
    renderShopResults();
  }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "categoryFilter") {
    selectedCategory = e.target.value;
    currentPage = 1;
    renderShopResults();
  }
  if (e.target.id === "priceFilter") {
    maxPrice = e.target.value === "all" ? Infinity : Number(e.target.value);
    currentPage = 1;
    renderShopResults();
  }
  if (e.target.id === "sortFilter") {
    selectedSort = e.target.value;
    renderShopResults();
  }
});
document.addEventListener("submit", (e) => {
  if (e.target.id === "checkoutForm") {
    e.preventDefault();
    if (!e.target.reportValidity()) return;
    const items = cart
      .map((x) => {
        const p = products.find((y) => y.id === x.id);
        return p
          ? {
              name: p.name,
              quantity: x.quantity,
              price: p.salePrice || p.price,
            }
          : null;
      })
      .filter(Boolean);
    if (!items.length) return toast("Your cart is empty.");
    const f = new FormData(e.target);
    const order = {
      id: "LX-" + Date.now().toString().slice(-8),
      customer: f.get("firstName") + " " + f.get("lastName"),
      email: f.get("email"),
      items,
      total: items.reduce((s, x) => s + x.price * x.quantity, 0),
      date: new Date().toISOString(),
    };
    localStorage.setItem("luxora_last_order", JSON.stringify(order));
    cart = [];
    save();
    navigate("confirmation");
  }
  if (e.target.id === "contactForm") {
    e.preventDefault();
    if (!e.target.reportValidity()) return;
    e.target.reset();
    toast("Demo message submitted.");
  }
  if (e.target.id === "newsletterForm") {
    e.preventDefault();
    e.target.reset();
    toast("Thank you for subscribing!");
  }
  if (e.target.id === "authForm") {
    e.preventDefault();
    if (!e.target.reportValidity()) return;
    const email = document
        .getElementById("authEmail")
        .value.trim()
        .toLowerCase(),
      password = document.getElementById("authPassword").value,
      users = read("luxora_demo_users"),
      register = route().page === "register";
    if (register) {
      if (users.some((u) => u.email === email))
        return toast("Email already registered.");
      users.push({
        name: document.getElementById("authName").value.trim(),
        email,
        password,
      });
      localStorage.setItem("luxora_demo_users", JSON.stringify(users));
      toast("Demo account created.");
      navigate("login");
    } else {
      const user = users.find(
        (u) => u.email === email && u.password === password,
      );
      if (!user) return toast("Incorrect demo email or password.");
      localStorage.setItem(
        "luxora_demo_session",
        JSON.stringify({ name: user.name, email: user.email }),
      );
      toast("Demo login successful.");
      navigate("home");
    }
  }
});

/* Back button on detail page: go back inside the app if possible, otherwise to the shop */
let inAppNavs = 0;
window.addEventListener("hashchange", () => inAppNavs++);
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-back]")) {
    e.preventDefault();
    inAppNavs > 0 ? history.back() : navigate("shop");
  }
});
