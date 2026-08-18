# Marrouf Furniture — website (demo)

A static marketing site for **Marrouf Furniture** (معروف للأثاث — @marrouf_furniture on
Instagram, 45k+ followers), a wood furniture business with roots in wood since 1992.

This is a **demo built from the business's public Instagram profile**, adapted from an
existing vanilla HTML/CSS/JS template. No build step, no framework, no dependencies.

---

## Run it locally

```bash
node serve.js
```

Then open <http://localhost:5173>.

If port 5173 is taken:

```powershell
$env:PORT=5174; node serve.js     # PowerShell
```
```bash
PORT=5174 node serve.js           # bash / zsh
```

## Deploy it

Nothing to compile, so it goes live as-is — drag the folder onto
[Netlify Drop](https://app.netlify.com/drop) or run `vercel` in this directory.

---

## What's real vs. placeholder

**Real, pulled from the public Instagram profile:**
- Business name, Arabic name, tagline ("Furniture for life"), and "since 1992" story
- Logo (profile picture) — navy badge, used as `assets/img/logo-mark.png` + favicons
- Color palette — deep navy + gold, sampled from the logo
- 7 real product/lifestyle photos from recent posts, placed across the category tiles,
  Instagram strip and 5 product cards (wardrobe, dining table, bookcase, TV unit,
  accessory cabinet)
- Product categories, taken from the Instagram highlight reels: Wardrobes, Doors, Shoe
  Cabinets, Bookcases, TV Units, Accessory Cabinets, Beds, Coffee Tables, Kitchens
- Follower count (45k+)

**Still a stock photo:**
- **Hero background** — the real Instagram photos are all phone snapshots (visible
  watermark, showroom clutter, inconsistent lighting), which read as cluttered at
  full-bleed hero size. It currently uses the same tasteful Unsplash craftsmanship
  photo the original template shipped with (`assets/js/main.js` → `hero.jpg` 404s,
  falling through to the stock layer coded in `index.html`). Swap in a proper
  wide/landscape lifestyle shot of Marrouf's own work here once one exists.

**Placeholders that need the client's sign-off before this goes live:**
- **WhatsApp number** — `SITE.whatsapp` in `assets/js/main.js` is a dummy number.
  Every "Message on WhatsApp" button on the site depends on this.
- **Email address** — `hello@marrouffurniture.com` is invented.
- **Exact location / showroom address** — the Instagram bio doesn't list one, so the
  site says "message us for your nearest showroom" throughout.
- **Opening hours** — currently "Monday – Saturday, 10:00am – 8:00pm," carried over
  from the template and not confirmed with the client.
- **Prices** — every product is `price: null` ("On request"), since real prices
  weren't available. If Marrouf wants listed prices, add them to `PRODUCTS` in
  `assets/js/main.js`.
- **Testimonials** — the three homepage reviews are placeholder copy, clearly labelled
  "pending client sign-off." Replace with real reviews (the Instagram highlights
  suggest there's a "client homes" collection that could source these).
- **7 more product photos** — `wardrobe-single.jpg`, `shoe-cabinet.jpg`,
  `panel-door.jpg`, `bed-frame.jpg`, `coffee-table.jpg`, `kitchen.jpg` don't exist yet,
  so those product cards render a navy "photo coming soon" placeholder. Drop real JPEGs
  into `assets/img/` with those filenames to fill them in.

---

## The two files you'll actually edit

### `assets/js/main.js`
- **`SITE`** — WhatsApp number, email, Instagram/Facebook URLs. Change once, updates
  every button site-wide.
- **`PRODUCTS`** — the catalogue. `price: null` renders "On request."
- **`CATEGORIES`** — the filter buttons on the collections page.

### `assets/css/styles.css`
Palette and fonts are CSS variables in the `:root` block at the top.

---

## How the forms work

No backend — submitting a form composes a WhatsApp message and opens `wa.me` with it
pre-filled. Swap the `submit` handler in `wireForms()` (`assets/js/main.js`) for a real
endpoint (Formspree, Netlify Forms, your own API) when ready.
