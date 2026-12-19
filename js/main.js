/* ===== Start-up ===== */
document.getElementById("menuToggle").addEventListener("click", () => {
  const links = document.getElementById("navLinks"),
    open = links.classList.toggle("open");
  document
    .getElementById("menuToggle")
    .setAttribute("aria-expanded", String(open));
});
window.addEventListener("hashchange", () => render());
document.getElementById("year").textContent = new Date().getFullYear();

products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
if (!products.length) {
  app.innerHTML = `<section class="section container"><div class="empty-state"><h2>Products could not load</h2><p>data/products.js is missing or empty.</p></div></section>`;
} else {
  render();
}
