/* ==========================================================================
   Marrouf Furniture — site script
   No dependencies, no build step. Edit SITE + PRODUCTS below to update
   contact details and the catalogue.
   ========================================================================== */

const SITE = {
  name: "Marrouf Furniture",
  nameArabic: "معروف للأثاث",
  // PLACEHOLDER — replace with the real WhatsApp business number before going live.
  whatsapp: "10000000000",
  phoneDisplay: "Message us on WhatsApp",
  phoneAlt: "Message us on WhatsApp",
  // PLACEHOLDER — replace with the real business email before going live.
  email: "hello@marrouffurniture.com",
  instagram: "https://www.instagram.com/marrouf_furniture",
  facebook: "https://www.facebook.com/Marrouffurniture",
  city: "Message us for your nearest showroom",
};

/* --- WhatsApp helpers ---------------------------------------------------- */

function waLink(message) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

function wireWhatsappLinks() {
  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.href = waLink(el.dataset.wa || "Hi Marrouf Furniture! I'd like to ask about your furniture.");
    el.target = "_blank";
    el.rel = "noopener";
  });
  document.querySelectorAll("[data-ig]").forEach((el) => {
    el.href = SITE.instagram;
    el.target = "_blank";
    el.rel = "noopener";
  });
  document.querySelectorAll("[data-fb]").forEach((el) => {
    el.href = SITE.facebook;
    el.target = "_blank";
    el.rel = "noopener";
  });
}

/* --- Image placeholders --------------------------------------------------
   Every product image points at a real file in assets/img/. Until those
   photos are dropped in, we render a navy-toned placeholder so the
   layout never shows a broken image.
   ------------------------------------------------------------------------ */

const WOOD_TONES = [
  ["#0C2E52", "#17395E"],
  ["#0A2440", "#1F4A7A"],
  ["#123A63", "#2A5C8F"],
  ["#081F38", "#12314F"],
];

function placeholderSrc(label, index = 0) {
  const [a, b] = WOOD_TONES[index % WOOD_TONES.length];
  const text = String(label || "Marrouf Furniture").slice(0, 28);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/>
      </linearGradient>
      <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.012" numOctaves="3"/>
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .16 0"/></filter>
    </defs>
    <rect width="800" height="1000" fill="url(#g)"/>
    <rect width="800" height="1000" filter="url(#n)"/>
    <text x="400" y="500" text-anchor="middle" fill="rgba(248,245,240,.72)"
      font-family="Georgia,serif" font-size="34" font-style="italic">${text}</text>
    <text x="400" y="540" text-anchor="middle" fill="rgba(248,245,240,.4)"
      font-family="Helvetica,Arial,sans-serif" font-size="15" letter-spacing="4">PHOTO COMING SOON</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace(/\s+/g, " "));
}

function guardImages(scope = document) {
  scope.querySelectorAll("img[data-fallback]").forEach((img, i) => {
    img.addEventListener("error", () => {
      if (img.dataset.swapped) return;
      img.dataset.swapped = "1";
      img.src = placeholderSrc(img.dataset.fallback, i);
    }, { once: true });
    if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event("error"));
  });
}

/* --- Catalogue -----------------------------------------------------------
   price: null renders as "Price on request" — good for made-to-order work.
   ------------------------------------------------------------------------ */

const PRODUCTS = [
  { id: "wardrobe-lattice",   name: "Lattice-Door Wardrobe",       cat: "wardrobes",  tag: "Bestseller", price: null, meta: "Solid wood · carved lattice doors · fitted shelving", img: "wardrobe-lattice.jpg" },
  { id: "wardrobe-single",    name: "1-Door Wardrobe",             cat: "wardrobes",  tag: null,         price: null, meta: "Compact footprint · full-height hanging space",       img: "wardrobe-single.jpg" },
  { id: "dining-6",           name: "Six-Seater Dining Table",     cat: "tables",     tag: "Bestseller", price: null, meta: "Solid wood frame · cross-back chairs · glass top",     img: "dining-table.jpg" },
  { id: "coffee-table",       name: "Solid Wood Coffee Table",     cat: "tables",     tag: null,         price: null, meta: "Straight or live-edge profile · made to size",         img: "coffee-table.jpg" },
  { id: "display-bookcase",   name: "Glass-Door Display Cabinet",  cat: "bookcases",  tag: null,         price: null, meta: "Adjustable shelves · glazed upper · cabinet base",     img: "bookcase.jpg" },
  { id: "accessory-cabinet",  name: "Accessory & Jewellery Cabinet", cat: "accessories", tag: "New",      price: null, meta: "Lined drawers · mirrored door · soft-close hinges",    img: "accessory-cabinet.jpg" },
  { id: "tv-unit",            name: "Wall-Set TV Unit",            cat: "tv-units",   tag: null,         price: null, meta: "Floating shelf · glazed side cabinet · cable-ready",   img: "tv-unit.jpg" },
  { id: "shoe-cabinet",       name: "Hallway Shoe Cabinet",        cat: "doors",      tag: null,         price: null, meta: "Ventilated shelving · soft-close doors",               img: "shoe-cabinet.jpg" },
  { id: "panel-door",         name: "Fitted Panel Door",           cat: "doors",      tag: null,         price: null, meta: "Solid wood · your finish, your hardware",              img: "panel-door.jpg" },
  { id: "bed-frame",          name: "Upholstered Bed Frame",       cat: "beds",       tag: null,         price: null, meta: "King / Queen · padded headboard",                      img: "bed-frame.jpg" },
  { id: "kitchen-cabinets",   name: "Fitted Kitchen Cabinets",     cat: "kitchens",   tag: null,         price: null, meta: "Full kitchen fit-out · your layout, your finish",      img: "kitchen.jpg" },
];

const CATEGORIES = [
  { key: "all",         label: "All pieces" },
  { key: "wardrobes",   label: "Wardrobes" },
  { key: "doors",       label: "Doors & Shoe Cabinets" },
  { key: "bookcases",   label: "Bookcases" },
  { key: "tv-units",    label: "TV Units" },
  { key: "accessories", label: "Accessory Cabinets" },
  { key: "beds",        label: "Beds" },
  { key: "tables",      label: "Tables" },
  { key: "kitchens",    label: "Kitchens" },
];

function productCard(p) {
  const price = p.price
    ? `<div class="card__price">${p.price}<small>starting from</small></div>`
    : `<div class="card__price">On request<small>made to order</small></div>`;

  const ask = waLink(
    `Hi Marrouf Furniture! I'm interested in the ${p.name}. Could you share the price, finish options and lead time?`
  );

  return `
    <article class="card" data-cat="${p.cat}" data-reveal>
      <div class="card__media">
        ${p.tag ? `<span class="card__tag">${p.tag}</span>` : ""}
        <img src="assets/img/${p.img}" alt="${p.name}" loading="lazy" data-fallback="${p.name}">
      </div>
      <h3>${p.name}</h3>
      <p class="card__meta">${p.meta}</p>
      <div class="card__foot">
        ${price}
        <a class="card__ask" href="${ask}" target="_blank" rel="noopener">Ask on WhatsApp</a>
      </div>
    </article>`;
}

function renderCatalogue() {
  const grid = document.querySelector("[data-product-grid]");
  if (!grid) return;

  const limit = parseInt(grid.dataset.limit || "0", 10);
  const only = grid.dataset.only ? grid.dataset.only.split(",") : null;

  let items = PRODUCTS;
  if (only) items = items.filter((p) => only.includes(p.id));
  if (limit) items = items.slice(0, limit);

  grid.innerHTML = items.map(productCard).join("");
  guardImages(grid);

  const bar = document.querySelector("[data-filters]");
  if (!bar) return;

  bar.innerHTML = CATEGORIES.map(
    (c) => `<button type="button" data-key="${c.key}"${c.key === "all" ? ' class="is-active"' : ""}>${c.label}</button>`
  ).join("");

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-key]");
    if (!btn) return;
    bar.querySelectorAll("button").forEach((b) => b.classList.toggle("is-active", b === btn));

    const key = btn.dataset.key;
    let shown = 0;
    grid.querySelectorAll(".card").forEach((card) => {
      const match = key === "all" || card.dataset.cat === key;
      card.style.display = match ? "" : "none";
      if (match) shown++;
    });

    const note = document.querySelector("[data-empty]");
    if (note) note.hidden = shown > 0;
  });

  // Deep-link support: collections.html#sofas opens that filter.
  const hash = location.hash.replace("#", "");
  if (hash && CATEGORIES.some((c) => c.key === hash)) {
    bar.querySelector(`button[data-key="${hash}"]`)?.click();
  }
}

/* --- Quote / contact forms -----------------------------------------------
   No backend needed for the pitch: the form composes a tidy WhatsApp
   message and hands off. Swap the submit handler for a real endpoint
   (Formspree, Netlify Forms, your own API) whenever you're ready.
   ------------------------------------------------------------------------ */

function wireForms() {
  document.querySelectorAll("form[data-wa-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const lines = [`*New enquiry via marroufurniture site*`, ""];
      for (const [key, value] of data.entries()) {
        if (!String(value).trim()) continue;
        const label = form.querySelector(`[name="${key}"]`)?.closest(".field")?.querySelector("label")?.textContent || key;
        lines.push(`*${label.trim().replace(/[?:]+$/, "")}:* ${value}`);
      }
      window.open(waLink(lines.join("\n")), "_blank", "noopener");

      const done = form.querySelector("[data-form-done]");
      if (done) done.hidden = false;
    });
  });
}

/* --- Navigation, header, reveal ------------------------------------------ */

function wireNav() {
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Mark the current page in the nav.
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav__links a[href]").forEach((a) => {
    if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
  });
}

function wireReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;
        setTimeout(() => entry.target.classList.add("is-in"), i * 70);
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  items.forEach((el) => io.observe(el));
}

function fillYear() {
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
}

/* --- Boot ---------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  renderCatalogue();
  wireWhatsappLinks();
  wireForms();
  wireNav();
  guardImages();
  wireReveal();
  fillYear();
});
