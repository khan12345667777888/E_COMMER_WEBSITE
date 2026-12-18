/* ===== Global state ===== */
const app = document.getElementById("app");
let products = [],
  cart = read("luxora_cart"),
  wishlist = read("luxora_wishlist"),
  currentPage = 1,
  searchTerm = "",
  selectedCategory = "all",
  selectedSort = "featured",
  maxPrice = Infinity;
const categories = [
  "Watches",
  "Fashion",
  "Shoes",
  "Accessories",
  "Bags",
  "Electronics",
];
function save() {
  localStorage.setItem("luxora_cart", JSON.stringify(cart));
  localStorage.setItem("luxora_wishlist", JSON.stringify(wishlist));
  counts();
}
function counts() {
  document.getElementById("cartCount").textContent = cart.reduce(
    (n, x) => n + x.quantity,
    0,
  );
  document.getElementById("wishCount").textContent = wishlist.length;
}
