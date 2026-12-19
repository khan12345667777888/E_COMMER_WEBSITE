/* ===== Router ===== */
const PAGE_TITLES = {
  home: "Home",
  shop: "Shop",
  products: "Products",
  gallery: "Gallery",
  about: "About Us",
  contact: "Contact Us",
  cart: "Shopping Cart",
  checkout: "Checkout",
  wishlist: "Wishlist",
  login: "Login",
  register: "Register",
  confirmation: "Order Confirmation",
};

function notFound() {
  app.innerHTML = `<section class="section container"><div class="empty-state"><h2>Page Not Found</h2><a href="#home" class="btn">Back Home</a></div></section>`;
}

function highlightNav(page) {
  const map = { product: "shop" };
  const current = map[page] || page;
  document
    .querySelectorAll("#navLinks a")
    .forEach((a) =>
      a.classList.toggle("active", a.getAttribute("href") === "#" + current),
    );
}

/* keepScroll=true re-draws the current page without jumping to the top (wishlist toggles etc.) */
let lastPage = "",
  shopHash = "",
  shopScroll = 0;
function render(keepScroll = false) {
  const { page, slug, query } = route();
  const y = window.scrollY;
  const hash = location.hash || "#home";
  if (lastPage === "shop") shopScroll = y;
  const backToShop =
    page === "shop" &&
    lastPage === "product" &&
    hash === shopHash &&
    !keepScroll;
  document.getElementById("navLinks").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");

  const product =
    page === "product" ? products.find((x) => x.slug === slug) : null;
  document.title =
    (page === "product"
      ? product
        ? product.name
        : "Product Not Found"
      : PAGE_TITLES[page] || "Page Not Found") + " | LUXORA";

  switch (page) {
    case "home":
      home();
      break;
    case "shop":
      if (!keepScroll && !backToShop) {
        selectedCategory = query.get("category") || "all";
        currentPage = 1;
        searchTerm = "";
        maxPrice = Infinity;
        selectedSort = "featured";
      }
      shop();
      break;
    case "product":
      productPage(slug);
      break;
    case "cart":
      cartPage();
      break;
    case "wishlist":
      wishlistPage();
      break;
    case "checkout":
      checkout();
      break;
    case "confirmation":
      confirmation();
      break;
    case "about":
      about();
      break;
    case "contact":
      contact();
      break;
    case "login":
    case "register":
      authPage(page);
      break;
    case "products":
      productsPage(query.get("category") || "all");
      break;
    case "gallery":
      galleryPage();
      break;
    default:
      notFound();
  }
  highlightNav(page);
  counts();
  window.scrollTo(0, keepScroll ? y : backToShop ? shopScroll : 0);
  lastPage = page;
  if (page === "shop") shopHash = hash;
}
