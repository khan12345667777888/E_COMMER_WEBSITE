/* ===== Images: one place for sizing, speed and fallbacks ===== */
const UNSPLASH = "https://images.unsplash.com/photo-";
const SITE_IMAGES = {
  hero: "1490114538077-0a7f8cb49891",
  store: "1441986300917-64674bd600d8",
  about: "1556742049-0cfed4f6a45d",
  cat: {
    Watches: "1495856458515-0637185db551",
    Fashion: "1441984904996-e0b6ba687e04",
    Shoes: "1543163521-1bf539c55dd2",
    Accessories: "1491336477066-31156b5e4f35",
    Bags: "1548036328-c9fa89d128fa",
    Electronics: "1498049794561-7780e7231661",
  },
};

/* Fallback shown if a photo cannot load: a LUXORA-styled placeholder, never a broken icon */
const fallbackImage =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2418"/><stop offset="1" stop-color="#14120e"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><text x="200" y="212" text-anchor="middle" font-family="Georgia,serif" font-size="38" letter-spacing="8" fill="#d6ad60">LUXORA</text></svg>',
  );

/* Add size + modern format to an Unsplash URL: small files = fast pages */
const sized = (url, width) =>
  url && url.startsWith("https://images.unsplash.com/")
    ? url.split("?")[0] + "?w=" + width + "&q=70&auto=format&fit=crop"
    : url;
const img = (url, width = 600) => esc(sized(url, width) || fallbackImage);
const siteImg = (id, width) => img(UNSPLASH + id, width);

/* Two sizes so phones download the small one */
const imgSrcset = (url, small = 480, large = 800) =>
  `${img(url, small)} ${small}w, ${img(url, large)} ${large}w`;

document.addEventListener(
  "error",
  (e) => {
    const el = e.target;
    if (el.tagName !== "IMG" || el.dataset.failed) return;
    el.dataset.failed = "1";
    el.removeAttribute("srcset");
    el.src = fallbackImage;
  },
  true,
);

/* The detail page uses these exact sizes, so an image warmed on hover is reused, not downloaded again */
const DETAIL_SIZES = "(max-width: 900px) 92vw, 560px";
const detailSrcset = (url) => imgSrcset(url, 800, 1200);

/* Mark images as loaded: removes the placeholder shimmer and fades the photo in */
document.addEventListener(
  "load",
  (e) => {
    if (e.target.tagName === "IMG") e.target.classList.add("is-loaded");
  },
  true,
);

/* Hover / focus / touch on a product card: start fetching its detail image early (once per product).
   Hovering waits ~150ms ("hover intent") so just moving the mouse across the grid does not flood the network. */
const warmedProducts = new Set();
let warmTimer;
function warmProduct(card) {
  if (!card || warmedProducts.has(card.dataset.product)) return;
  warmedProducts.add(card.dataset.product);
  const url = products.find((p) => p.slug === card.dataset.product)
    ?.images?.[0];
  if (!url) return;
  const link = document.createElement("link");
  link.rel = "preload";
  link.setAttribute("as", "image");
  link.href = sized(url, 800);
  link.setAttribute("imagesrcset", detailSrcset(url));
  link.setAttribute("imagesizes", DETAIL_SIZES);
  document.head.appendChild(link);
}
const cardOf = (e) => e.target.closest?.(".product-card[data-product]");
document.addEventListener(
  "mouseover",
  (e) => {
    const card = cardOf(e);
    clearTimeout(warmTimer);
    if (card) warmTimer = setTimeout(() => warmProduct(card), 150);
  },
  { passive: true },
);
document.addEventListener("mouseout", () => clearTimeout(warmTimer), {
  passive: true,
});
document.addEventListener("focusin", (e) => warmProduct(cardOf(e)), {
  passive: true,
});
document.addEventListener("touchstart", (e) => warmProduct(cardOf(e)), {
  passive: true,
});

/* Instant detail page: remember the photo the card already shows, so the detail page can
   display it immediately and swap in the sharper version when it arrives. */
const cardImageCache = {};
document.addEventListener(
  "click",
  (e) => {
    const card = cardOf(e);
    const photo = card?.querySelector("img");
    if (photo && photo.complete && photo.currentSrc && !photo.dataset.failed) {
      cardImageCache[card.dataset.product] = photo.currentSrc;
    }
  },
  true,
);

function upgradeDetailImage(url) {
  const main = document.getElementById("detailImage");
  const sharp = new Image();
  sharp.sizes = DETAIL_SIZES;
  sharp.srcset = detailSrcset(url);
  sharp.onload = () => {
    if (!main || !main.isConnected) return;
    main.sizes = DETAIL_SIZES;
    main.srcset = sharp.srcset;
  };
  sharp.src = sized(url, 800);
}
