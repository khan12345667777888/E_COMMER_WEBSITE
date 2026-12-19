/* ===== Gallery page ===== */
function galleryPage() {
  app.innerHTML = `<section class="page-heading"><span class="eyebrow">Visual Inspiration</span><h1>Our Gallery</h1></section><section class="section container">${grid(products.slice(0, 24))}</section>`;
}
