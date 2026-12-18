/* ===== Helpers ===== */
const money = (value) => "Rs. " + Number(value).toLocaleString("en-PK");
const read = (key, fallback = []) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
let toastTimer;
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}
const PAGE_ALIASES = { categories: "products" };
function route() {
  const raw = location.hash.replace(/^#/, "");
  const [path, qs = ""] = raw.split("?");
  const p = path.split("/");
  return {
    page: PAGE_ALIASES[p[0]] || p[0] || "home",
    slug: decodeURIComponent(p[1] || ""),
    query: new URLSearchParams(qs),
  };
}
function navigate(path) {
  location.hash = path;
}
