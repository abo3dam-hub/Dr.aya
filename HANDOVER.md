# HANDOVER — Dr. Aya Alsaiem website (for the next developer agent)

This file is complete and standalone. Read it fully before you change anything.
The site is a finished, plain static website. Your job is to put it on GitHub and Cloudflare Pages.
Do not ask the owner questions: everything you need is in this file.

**Quick facts**

- Site: one-page bilingual (Arabic / English, RTL) static website for Dr. Aya Alsaiem, aesthetic doctor and general practitioner in Jumeirah, Dubai.
- Stack: plain HTML, CSS and vanilla JavaScript. No framework, no JS libraries, **zero npm dependencies**.
- Build: `npm ci` → `npm run build` → output folder `dist/`.
- Local run: `npm ci` → `npm run dev` → open `http://localhost:3000/`.
- Hosting target: Cloudflare Pages (Git connected), framework preset **None**, build command `npm run build`, output directory `dist`, **no environment variables**.
- No backend, no database, no API, no analytics, no cookies, **no secrets anywhere**.
- Content is fixed and approved. Do not add services, numbers, awards or claims. See section 10.

---

## 1. What the project is

A one-page marketing and booking website for **Dr. Aya Alsaiem / د. آية الصايم**, an aesthetic doctor and general practitioner (dermatologist) in Jumeirah, Dubai.

What the page contains, in scroll order:

- First-load preloader ("curtain") that lifts after `load` or after 2.8 s at most.
- Announcement bar with the doctor's Instagram and the clinic's Instagram, and a header with language toggle (EN / العربية) and a WhatsApp button.
- Hero section (`#home`), service marquee, About section (`#about`) with the doctor's photo and approved bio.
- Treatments section (`#treatments`): four cards — consultations, hair loss and nail problems, injectables (with pills and links to the matching gallery tab), and Fotona skin rejuvenation.
- Clinic moments band, philosophy section.
- Before / after results (`#results`): **real patient results as pre-made composite images**, grouped in four tabs in this order: **Lip Filler, Botox, Full Face Filler, Collagen Stimulators** (Arabic: فيلر الشفاه، بوتوكس، فيلر الوجه الكامل، محفزات الكولاجين). The gallery opens on **Lip Filler**. Autoplay, arrows, thumbnails, swipe, keyboard and a lightbox.
- Trust band, video consultation section (`#consultation`).
- Booking section (`#booking`) with the booking form (`#bookingForm`). It is **client-side only**: it validates the fields and composes a prefilled WhatsApp message (`https://wa.me/<digits>?text=...`) that the visitor sends from their own WhatsApp. No server, no database, no API, no analytics, no data stored.
- Patient reviews (`#testimonials`): a coverflow carousel of **11 real review images** (screenshots from the doctor's phone/Drive), with a lightbox.
- FAQ (`#faq`) accordion, footer (`#contact`), floating WhatsApp button, toast, lightbox.

Other behaviour:

- **Language toggle**: English and Arabic. The choice is stored in `localStorage` under the key **`aya-lang`**. Arabic switches `html[lang="ar"]` and `dir="rtl"`. Empty `DEFAULT_LANGUAGE` in `config.js` means "follow the browser language"; the visitor's own choice always wins.
- **RTL support**: full right-to-left layout for Arabic (CSS logical properties + `dir="rtl"`).
- **No backend.** Nothing runs on a server.

---

## 2. Tech stack, versions and why each piece exists

| Piece | Version / detail | Why it exists |
|---|---|---|
| HTML5 (`index.html`) | — | All page markup, bilingual `data-en` / `data-ar` attributes, gallery and review markup, JSON-LD. |
| CSS (`styles.css`) | — | All styling: design tokens, layout, animations, section 23 "luxury layer", section 24 galleries / reviews / lightbox, responsive and reduced-motion rules. |
| Vanilla JavaScript (`app.js`) | ES5-style IIFE, no imports | All behaviour: language, menu, scroll reveal, parallax, gallery, reviews, lightbox, FAQ, booking form, WhatsApp links. |
| Settings (`config.js`) | — | One global object `window.SITE_CONFIG` with public contact settings (section 8). |
| **No framework, no JS libraries** | — | The site is small and static. No React, Vue, jQuery, Tailwind, GSAP or any other library. Do not add one. |
| **Node.js** | `>=18` (tested on Node 24.22.1, npm 11.19.1) | Only for the helper scripts: `server.mjs` (local static server) and `scripts/build.mjs` (copy to `dist/`). The website itself does not need Node at runtime. |
| **npm dependencies** | **Zero** | `package.json` has no `dependencies` and no `devDependencies`. `package-lock.json` is lockfile v3 with an empty package list. Do not add packages. |
| Google Fonts | loaded at runtime from `fonts.googleapis.com` / `fonts.gstatic.com` | Four families: **Cormorant Garamond** (Latin display), **Manrope** (Latin body), **El Messiri** (Arabic headings), **IBM Plex Sans Arabic** (Arabic body). Licence: SIL Open Font License 1.1. Loaded by a `<link>` in `<head>` of `index.html`; the CSS has system fallbacks (Georgia / system sans / Tahoma) if the network blocks Google Fonts. |
| Cloudflare Pages | hosting target | Serves the static output of `dist/`. No Functions, no Workers, no bindings. |

---

## 3. Exact commands

Requirements: **Node.js 18 or newer** and npm. No other tools are needed.

```bash
# 1. Install (no packages to download; verifies the lockfile and creates an empty node_modules)
npm ci

# 2. Local development server  →  http://localhost:3000/
npm run dev

# 3. Build the deployable site into dist/
npm run build

# 4. Serve the built site from dist/  →  http://localhost:3001/ (or set PORT)
npm run preview
```

Notes:

- **Do not open `index.html` by double-clicking it (`file://`).** The page loads `config.js` and `app.js` with relative paths, and the browser blocks or breaks some things under `file://`. Always use a local HTTP server.
- `npm run dev` and `npm start` are the same command: `node server.mjs .` (serves the project root on port 3000).
- `npm run preview` runs `node server.mjs dist` (serves the built `dist/` folder).
- Change the port with the `PORT` environment variable: `PORT=8080 npm run dev`. The server binds `0.0.0.0` (set `HOST=127.0.0.1` to restrict it).
- `npm run build` first deletes `dist/`, then copies **only** `index.html`, `styles.css`, `app.js`, `config.js` and `assets/` into `dist/`, and prints the number of copied files (it should print **47**).
- Alternative local server without Node: `python3 -m http.server 3000` from the project root, then open `http://localhost:3000/`.
- `server.mjs` is a small static server that uses only Node built-ins (`http`, `fs`, `path`, `url`). It sets correct MIME types (including `.webp`, `.svg`, `.jpg`, `.js`, `.css`, `.html`, `.json`), serves `index.html` for folders, blocks path traversal, answers `HEAD`, and returns 404 for missing files.

---

## 4. Output folder and Cloudflare Pages settings

`npm run build` creates **`dist/`** with:

```
dist/
  index.html
  styles.css
  app.js
  config.js
  assets/            (doctor photos, favicon, gallery/, reviews/)
```

### Cloudflare Pages settings

| Setting | Value |
|---|---|
| Framework preset | **None** |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` (repository root) |
| Environment variables | **None** (do not add any) |
| Node version | default (18 or newer; the project has zero dependencies) |

### Routing: it is NOT a single-page app

- There is exactly **one** HTML page: `index.html`.
- All navigation uses **hash anchors only** (`#about`, `#results`, …). Nothing uses History API routes.
- **Do not add `_redirects`, `_routes.json`, a Worker, or any rewrite / SPA fallback rule.** Cloudflare Pages serves `dist/index.html` at `/` and every asset by its real path. A 404 for a missing file is the correct behaviour.

### Anchors and elements in `index.html`

| Anchor / id | What it is |
|---|---|
| `#top` | Page top (used by the logo and "back to top" links) |
| `#home` | Hero section |
| `#about` | About section |
| `#treatments` | Treatments cards |
| `#results` | Before / after galleries. Tabs: `#pg-tab-lip`, `#pg-tab-botox`, `#pg-tab-fullface`, `#pg-tab-collagen`; panels: `#pg-panel-lip`, `#pg-panel-botox`, `#pg-panel-fullface`, `#pg-panel-collagen` (`[data-gallery-tab]`, `[data-gallery-panel]`) |
| `#consultation` | Video consultation section |
| `#booking` | Booking section with the form `#bookingForm` |
| `#testimonials` | Patient reviews carousel |
| `#faq` | FAQ accordion (items `#faq-q1`–`#faq-q7` / `#faq-a1`–`#faq-a7`) |
| `#contact` | Footer with contact links |
| `#lightbox` | Shared image lightbox overlay (galleries + reviews) |
| `#preloader` | First-load curtain |
| `#toast` | Small toast message used for placeholders |

---

## 5. Folder structure and file descriptions

```
.
├── index.html            All page markup, bilingual attributes, galleries and reviews markup, JSON-LD
├── styles.css            All CSS (base, section 23 luxury layer, section 24 galleries/reviews/lightbox)
├── app.js                All behaviour (language, menu, reveal, gallery, reviews, lightbox, FAQ, booking, WhatsApp links)
├── config.js             Public contact settings (window.SITE_CONFIG)
├── package.json          Zero-dependency manifest, scripts dev/start/build/preview, engines node >=18
├── package-lock.json     npm lockfile (empty dependency tree)
├── server.mjs            Zero-dependency static server (Node built-ins only)
├── scripts/
│   └── build.mjs         Zero-dependency build: wipes dist/ and copies the site files into it
├── .env.example          States that no environment variables or secrets are needed
├── .gitignore            node_modules/, dist/, .env, .env.local, .DS_Store, *.log
├── README.md             Owner-facing notes (settings, approved facts, asset list, how the code works)
├── HANDOVER.md           This file
└── assets/
    ├── favicon.svg                 Handmade monogram favicon ("A" in gold on plum)
    ├── dr-aya-portrait.jpg         REAL doctor photo — profile 1, white coat, arms crossed (hero portrait + og:image)
    ├── dr-aya-profile.jpg          REAL doctor photo — profile 2, white coat over pink suit, seated (About section)
    ├── dr-aya-injection.jpg        REAL doctor photo — doctor injecting a reclining patient (clinic moments band)
    ├── gallery/
    │   ├── lip/01.webp … 09.webp          9 real before/after composites — Lip Filler (default tab)
    │   ├── botox/01.webp … 03.webp        3 real before/after composites — Botox
    │   ├── fullface/01.webp … 13.webp     13 real before/after composites — Full Face Filler
    │   └── collagen/01.webp … 03.webp     3 real before/after composites — Collagen Stimulators
    └── reviews/review-01.webp … review-11.webp   11 REAL patient review images
```

Totals: 28 gallery composites (9 + 3 + 13 + 3) and 11 review images, all local under `assets/`. Total `assets/` size is about **2.0 MB**.

**Real photos:** `dr-aya-portrait.jpg`, `dr-aya-profile.jpg`, `dr-aya-injection.jpg` are real photos of the doctor. All gallery files are real patient before/after composites. All review files are real review screenshots. No AI stand-in or stock photos exist in the project.

**Photo fallbacks:** each of the three photo slots has a styled CSS fallback (`.photo-fallback`). If an image fails to load, `__imgFallback(img)` in the inline script of `index.html` adds `.is-missing` and `.no-img` to the frame.

**Gallery image rule:** each gallery file is **one pre-made composite image** (square, about 1100 px). Do not crop, split or regenerate them. Show them whole in the square stage.

**Important — scroll rule (previously fixed bug):** the gallery `mark()` function in `app.js` must **never** call `scrollIntoView()`, `window.scrollTo()`, or `focus()` without `{ preventScroll: true }`. Autoplay advances every 5.2 s and must **not** move the page scroll position. This was a real bug: an earlier `thumb.scrollIntoView(...)` inside `mark()` made the whole page jump while the gallery auto-advanced. The current code has no scroll call in `mark()`; auto-advance calls `go(key, next, false)`, and keyboard tab focus uses `tab.focus({ preventScroll: true })`. If you rewrite the gallery or reviews code, keep this rule. The intentional scroll calls that remain (`#booking` jump, FAQ deep link, treatment-card gallery jump, booking error scroll) are user-initiated and fine.

**Gallery/review markup:** written directly in `index.html` (no JS arrays). Panels use `[data-gallery-panel="lip|botox|fullface|collagen"]`, slides `.pg-slide` inside `[data-gallery-track]`, thumbnails `.pg-thumb` inside `[data-gallery-strip]`. `initGallery()` reads the DOM and uses **`tabs[0]`** as the default active tab, so the tab order in the HTML decides which gallery opens first (currently Lip Filler). Reviews use `.rv-slide` and `.rv-dot`. If you add or remove an image, update the matching markup and the counters (`.pg-tab-count`, `.pg-count`, `.rv-count`).

---

## 6. External services and links — where they live in code

The site calls **no API** and loads **no third-party script, image or tracker**. The only external requests are Google Fonts (CSS + font files). Everything else is a plain link the visitor clicks.

| Item | Value | Where it lives in the code |
|---|---|---|
| WhatsApp / phone | `971527850725` (display: `+971527850725`) | `config.js` → `WHATSAPP_NUMBER: "971527850725"` (digits only). `app.js` → `whatsappLink(message)` builds `https://wa.me/<digits>?text=<encoded message>`; `updateWaLinks()` sets the `href` of every `[data-wa]` element at runtime from `WHATSAPP_NUMBER` (the HTML anchors carry `href="#booking"` as a placeholder). `buildBookingMessage()` in `app.js` builds the prefilled booking text. In `index.html`, the number appears hard-coded only in the JSON-LD `"telephone": "+971527850725"` (line ~63) — update it there too if the number ever changes. |
| Doctor Instagram | `https://www.instagram.com/dr.ayaalsaiem` | `config.js` → `SOCIALS.instagram`. Also hard-coded in `index.html`: announcement bar, mobile menu, footer social pill, and JSON-LD `sameAs`. `initSocials()` in `app.js` sets `[data-social="instagram"]` links from config. |
| Clinic Instagram | `https://www.instagram.com/dclinicdubai` | `config.js` → `SOCIALS.clinicInstagram`. Also hard-coded in `index.html`: announcement bar, mobile menu, footer social pill, and JSON-LD `sameAs`. Shown next to the doctor's account and clearly labelled "Clinic". |
| Email | `""` (empty) | `config.js` → `EMAIL`. Empty hides the "Send by email" button on the booking confirmation screen (`emailIsConfigured()` in `app.js`). |
| TikTok / X | `""` (empty) | `config.js` → `SOCIALS.tiktok`, `SOCIALS.x`. No links are shown on the page (the icons were removed). Empty values would show a "coming soon" toast if placeholders existed. |
| Google Fonts | stylesheet link in `<head>` of `index.html` | `<link href="https://fonts.googleapis.com/css2?...">` plus two `preconnect` hints. Families: Cormorant Garamond, Manrope, El Messiri, IBM Plex Sans Arabic. |
| JSON-LD `Physician` | in `<head>` of `index.html` | Structured data only: name, job title, specialty, description, address `Jumeirah / Dubai / AE`, area served Dubai, telephone `+971527850725`, `sameAs` both Instagrams, 5 `availableService` entries (4 services + online video consultations). No street address. |
| Booking form `#bookingForm` | `index.html` + `initBooking()` / `initBookingLinks()` / `buildBookingMessage()` / `renderConfirmation()` in `app.js` | Client-side only. Validates fields, composes the message, shows a summary with a `wa.me` link. Nothing is sent to any server. |
| Open Graph / Twitter card | `<head>` of `index.html` | `og:title`, `og:description`, `og:image` (relative `assets/dr-aya-portrait.jpg`), `twitter:card`, `twitter:image`. |

**These contacts are public by design.** The WhatsApp number and both Instagram accounts are meant to be visible to every visitor. **No secrets, API keys, tokens or passwords exist anywhere in this project.** Do not add any.

---

## 7. Environment variables

- **None are required.**
- No file in this project reads a `.env` file or `process.env`, except `server.mjs`, which reads optional `PORT` and `HOST` for the local server only.
- `.env.example` only documents that no variables are needed, with commented fake placeholder names.
- All site settings are public and live in `config.js`. `.env` and `.env.local` are in `.gitignore`.
- **Never put a secret in any client file** (`index.html`, `config.js`, `app.js`, `styles.css`): every file here is sent to the visitor's browser.

---

## 8. `config.js` settings (current values)

`config.js` defines `window.SITE_CONFIG`:

| Setting | Current value | Meaning |
|---|---|---|
| `WHATSAPP_NUMBER` | `"971527850725"` | Digits only (country code + number). Used by every WhatsApp button and the booking message. Must be 10–15 digits to be treated as configured. |
| `EMAIL` | `""` | Empty. When set to a valid email, the "Send by email" button appears on the booking confirmation screen. |
| `CONSULTATION_FEE` | `{ en: "[Consultation fee — to be added]", ar: "[قيمة الاستشارة — تُضاف لاحقاً]" }` | **Placeholder.** Shown in FAQ item 5 via `.fee-value` (`initFaq` / fee fill in `app.js`). The real fee has not been given by the owner. |
| `SOCIALS.instagram` | `"https://www.instagram.com/dr.ayaalsaiem"` | Doctor's Instagram. |
| `SOCIALS.clinicInstagram` | `"https://www.instagram.com/dclinicdubai"` | Clinic's Instagram. |
| `SOCIALS.tiktok` | `""` | Not provided. |
| `SOCIALS.x` | `""` | Not provided. |
| `DEFAULT_LANGUAGE` | `""` | Empty = follow the visitor's browser language. Set `"en"` or `"ar"` to force a default. The visitor's own choice (stored in `localStorage` key `aya-lang`) always wins. |

---

## 9. Fonts and images — origins and licensing

### Fonts

- Source: **Google Fonts** (`fonts.googleapis.com`, `fonts.gstatic.com`), loaded at runtime by the `<link>` in `<head>` of `index.html`. No font files are stored in this repo.
- Families: Cormorant Garamond, Manrope, El Messiri, IBM Plex Sans Arabic.
- Licence: **SIL Open Font License 1.1 (OFL)**. Free for personal and commercial use, including web embedding. No attribution is required on the page; keep this note.
- If Google Fonts is blocked or unavailable, CSS falls back to system fonts (Georgia / system sans / Tahoma). The site still works.
- **To self-host later** (optional, for privacy or speed): download the WOFF2 files for the four families from Google Fonts, put them in `assets/fonts/`, add `@font-face` rules at the top of `styles.css`, and remove the Google Fonts `<link>` and the two `preconnect` links from `index.html`. Keep the same fallback stack.

### Images

- **All images are local**, inside `assets/`. The page loads **no external images** at runtime.
- `dr-aya-portrait.jpg`, `dr-aya-profile.jpg`, `dr-aya-injection.jpg`: real photos of Dr. Aya Alsaiem, supplied by the doctor from her Google Drive folder ("صور شخصية") and used with her permission. Cropped to 4:5 JPEG (about 1000 × 1250).
- `assets/gallery/lip/`, `botox/`, `fullface/`, `collagen/`: 9 + 3 + 13 + 3 = **28** real before/after composites supplied by the doctor from her Drive folder, used with her permission. Converted to square WebP (about 1100 px).
- `assets/reviews/review-01.webp` … `review-11.webp`: **11** real patient review images supplied by the doctor (screenshots), used with her permission. Converted to square WebP (about 1000 px). The Drive folder had 12 files; two were byte-identical duplicates, so 11 are used.
- `assets/favicon.svg`: handmade vector monogram, created for this site.
- `assets/dr-aya-procedure.jpg` was **removed**: it was a byte-identical copy of `dr-aya-profile.jpg` and was not referenced anywhere on the page or in the code. Do not add it back.
- **Note on one review image:** one source review image contains small missing-glyph boxes where some Arabic characters did not render in the original screenshot. That is how the original file from the doctor's Drive folder looks. Do not "fix" or regenerate it.

---

## 10. Content rules — the only approved facts

All visible text must stay inside the facts the doctor approved. This list is complete.

- **Name:** Dr. Aya Alsaiem / د. آية الصايم
- **Title:** Aesthetic Doctor, General Practitioner / طبيبة تجميل وطبيبة عامة
- **Experience:** 8 years in aesthetic medicine / eight years of experience in cosmetic and skin care
- **Credentials:** Syrian Board in Dermatology and non-surgical cosmetic dermatology; licensed by the Dubai Health Authority (DHA)
- **Location:** Jumeirah, Dubai / جميرا، دبي. **No** street, building, map pin or map embed.
- **Services (complete list):**
  1. Skin, dermatology and cosmetic consultations
  2. Hair loss and nail problems
  3. Injectables: filler, Botox, collagen stimulators, plasma (PRP), skin glow injections
  4. Skin rejuvenation devices — Fotona
- **Approved bio:** used word for word in the About section and the hero (see `README.md` section 3 for both languages).
- **Reviews:** real review images only.
- **Disclaimers:** keep the "results vary from person to person" disclaimers (gallery note and footer).

**Do not bring back any of these** (they were in an earlier draft and were removed on purpose): acne, pigmentation, mesotherapy, "resurfacing", "medical-grade products", example or sample text reviews, "sample review" labels, invented statistics or numbers, invented awards, TikTok or X links, street address or map pin.

Do not change the visible content or behaviour while packaging, deploying or fixing build and host settings. The only correct changes are those the owner asks for directly.

---

## 11. Known gaps, placeholders and assumptions

1. **Consultation fee is a placeholder.** `config.js` → `CONSULTATION_FEE` shows `[Consultation fee — to be added]` / `[قيمة الاستشارة — تُضاف لاحقاً]` in FAQ item 5 (`#faq-q5` / `#faq-a5`). The owner has not given the real fee. Leave the placeholder until she gives the text, then edit only the two strings in `config.js`.
2. **Email is empty.** `EMAIL: ""` hides the "Send by email" button on the booking confirmation screen. That is intended until the owner gives an email address.
3. **`og:image` and `twitter:image` are relative paths** (`assets/dr-aya-portrait.jpg`). Social crawlers need absolute URLs. After the site has its final domain, change both to `https://<domain>/assets/dr-aya-portrait.jpg` in `index.html`, and optionally add `og:url`. Until then, sharing cards may show no image.
4. **Production is not deployed yet, and there is no custom domain.** The only live copy so far was a temporary Freebuff Sites static preview (section 12). The next agent publishes it on Cloudflare Pages.
5. **TikTok and X are not provided.** `SOCIALS.tiktok` and `SOCIALS.x` are empty and their icons were removed. Do not add them.
6. **Booking only opens WhatsApp.** There is no email sending, no server, no database, no calendar integration, and no booking record. "Send by email" appears only if `EMAIL` is set, and it uses a `mailto:` link.
7. **One review source image has missing-glyph boxes** in some Arabic characters (original file, not a site bug). See section 9.
8. **`assets/dr-aya-procedure.jpg` was removed** as an unused duplicate of `dr-aya-profile.jpg`. Any old external link to that path would now 404, but nothing on the site references it.
9. **Total `assets/` size is about 2 MB**, no image optimisation pipeline exists. Images are already WebP/JPEG and reasonably sized. No need to add a build step for images.
10. **No analytics, no cookie banner, no consent tool** — none are used, so none are needed.
11. The site has no `robots.txt`, `sitemap.xml` or web manifest. They are not required for the site to work; add them only if the owner asks.

---

## 12. Deployment history and Cloudflare Pages steps

### History

- Only a **temporary static preview** existed: a Freebuff Sites preview at `https://dr-aya-alsaiem-mrhhfc-preview.freebuff.site`. It was published as plain static files (copied into a `freebuff-preview/` folder with a tiny `worker.js` that just serves static assets). No build step was used there. It is not the final home.
- A Freebuff production environment was never deployed. **Nothing has been pushed to GitHub and nothing has been deployed to Cloudflare.**

### What the next agent must do on Cloudflare Pages

1. Create a Git repository in the project root (git is not included in the zip; init fresh) and push the contents of the zip to GitHub. Keep the files at the repository root (`index.html` at the top level, not in a subfolder). Do not commit `node_modules/`, `dist/`, `.env` or logs — `.gitignore` already covers them.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, pick the repository.
3. Build settings:
   - Framework preset: **None**
   - Build command: **`npm run build`**
   - Build output directory: **`dist`**
   - Root directory: leave empty / `/`
4. Environment variables: **add none.** Node version: default (18+). No Functions, no Workers, no D1/R2, no redirects file.
5. Deploy. Then open the `*.pages.dev` URL and check: page loads, galleries open on Lip Filler, both languages work, no console errors.
6. Optional, when the owner gives a domain: add the custom domain in Cloudflare Pages → Custom domains, then update `og:image` and `twitter:image` in `index.html` to the absolute `https://<domain>/assets/dr-aya-portrait.jpg` and redeploy.
7. Do **not** push to the owner's GitHub or create Cloudflare resources without the owner's account access; this handover describes the steps, not an already-done deployment.

---

## 13. Verification results

Verified on **2026-12-31** from the final `dr-aya-code.zip`, unpacked into an empty directory outside the project (Node v24.22.1, npm 11.19.1, Linux).

### Commands

| Step | Result |
|---|---|
| Unzip `dr-aya-code.zip` into an empty folder | 55 files, flat project root (`index.html` at the top level, no wrapper folder). No `node_modules/`, no `dist/`, no `.git/`, no `.env`, no logs, no old zip. Only `.env.example` exists and it contains no real values. |
| `npm ci` | Passed. `up to date, audited 1 package … found 0 vulnerabilities`. Zero packages downloaded. |
| `npm run build` | Passed. Printed `Build complete: 47 files copied to dist/`. `dist/` held exactly 47 files: `index.html`, `styles.css`, `app.js`, `config.js` and the 43 files of `assets/` — nothing else. |
| `npm run dev` (port 4174, test run) | Served the project root: `GET /` → `200 text/html; charset=utf-8`, 137,676 bytes. |
| `npm run preview` (port 3000) | Served `dist/`: `GET /` → `200 text/html; charset=utf-8`, 137,676 bytes. `GET /assets/gallery/lip/01.webp` → `200 image/webp`. `GET /assets/favicon.svg` → `200 image/svg+xml`. `HEAD` works. Missing file → `404`. A path-traversal request was refused (`404`, nothing outside the served folder). |
| Local references | Every local `src`/`href` in `index.html` (46 references) exists in the unpacked zip: 0 missing. |

### Headless Chromium checks (cloud browser) on the `npm run preview` server

Four combinations: **390×844** and **1440×900**, each in **English** and **Arabic** (language set through `localStorage` key `aya-lang`, page reloaded).

| Check | Result in all 4 combinations |
|---|---|
| Console errors and uncaught page errors | 0 and 0 |
| Failed network requests and responses with status ≥ 400 | 0 and 0 |
| `html` language and direction | EN: `lang=en`, `dir=ltr`; AR: `lang=ar`, `dir=rtl` |
| Gallery tab order | `lip`, `botox`, `fullface`, `collagen` (EN names: Lip Filler, Botox, Full Face Filler, Collagen Stimulators; AR names: فيلر الشفاه، بوتوكس، فيلر الوجه الكامل، محفزات الكولاجين) |
| Default open tab | `lip` is the only active tab (`aria-selected="true"`), only the `lip` panel is visible, 9 lip slides present |
| Autoplay does not move page scroll | Scroll position identical before and after 6 s of autoplay (`scrollY` unchanged in each combination), while the counter advanced (`01` → `02` in the first run; `03` → `04` in the second run) |
| Gallery images | Clicking each of the four tabs loads its slides: lip 9/9, botox 3/3, fullface 13/13, collagen 3/3 loaded with `naturalWidth` 1100 (slides are duplicate-markup pairs, 18/6/26/6 `<img>` in total; all slide images loaded). Lazy thumbnails in the horizontal strip load when scrolled into view (checked: they complete with `naturalWidth` 1100). |
| Doctor photos | `dr-aya-portrait.jpg`, `dr-aya-profile.jpg`, `dr-aya-injection.jpg` all loaded (`naturalWidth` 1000) |
| Review images | 11/11 review images loaded |
| All image URLs | All 42 unique `img[src]` URLs in the page returned `200` with an `image/*` content type when fetched |
| Lightbox | Clicking the lip stage opened `#lightbox`, `body` got class `lb-open`, `#lbImg` showed a lip image (loaded) |
| Horizontal overflow | None: at 390 px `scrollWidth` 380 ≤ 390; at 1440 px `scrollWidth` 1430 ≤ 1440 |
| Fonts | `document.fonts.status` = `loaded` (Google Fonts stylesheet and font files loaded in the test browser) |

Notes on the checks:

- The preview server and the temporary unpacked test folder were removed after verification.
- These are automated DOM, network and geometry checks. **No screenshots were viewed** in this packaging pass; the visual design was not re-reviewed.
- No earlier zip, temp file, cache or log is inside `dr-aya-code.zip`.

---

## 14. File list of this zip

The table below is generated from the real `dr-aya-code.zip` (55 files, sizes in bytes of the uncompressed file content). Paths are relative to the zip root.

<!-- ZIP_TABLE_START -->
| File | Size (bytes) |
|---|---:|
| `.env.example` | 396 |
| `.gitignore` | 52 |
| `HANDOVER.md` | 32411 |
| `README.md` | 17989 |
| `app.js` | 46441 |
| `assets/dr-aya-injection.jpg` | 101905 |
| `assets/dr-aya-portrait.jpg` | 67323 |
| `assets/dr-aya-profile.jpg` | 64740 |
| `assets/favicon.svg` | 699 |
| `assets/gallery/botox/01.webp` | 78942 |
| `assets/gallery/botox/02.webp` | 67902 |
| `assets/gallery/botox/03.webp` | 68780 |
| `assets/gallery/collagen/01.webp` | 43552 |
| `assets/gallery/collagen/02.webp` | 53458 |
| `assets/gallery/collagen/03.webp` | 46948 |
| `assets/gallery/fullface/01.webp` | 63140 |
| `assets/gallery/fullface/02.webp` | 36780 |
| `assets/gallery/fullface/03.webp` | 44504 |
| `assets/gallery/fullface/04.webp` | 41698 |
| `assets/gallery/fullface/05.webp` | 35428 |
| `assets/gallery/fullface/06.webp` | 39768 |
| `assets/gallery/fullface/07.webp` | 37150 |
| `assets/gallery/fullface/08.webp` | 46898 |
| `assets/gallery/fullface/09.webp` | 52594 |
| `assets/gallery/fullface/10.webp` | 46098 |
| `assets/gallery/fullface/11.webp` | 41948 |
| `assets/gallery/fullface/12.webp` | 38936 |
| `assets/gallery/fullface/13.webp` | 54180 |
| `assets/gallery/lip/01.webp` | 49914 |
| `assets/gallery/lip/02.webp` | 45830 |
| `assets/gallery/lip/03.webp` | 54586 |
| `assets/gallery/lip/04.webp` | 53620 |
| `assets/gallery/lip/05.webp` | 31788 |
| `assets/gallery/lip/06.webp` | 56166 |
| `assets/gallery/lip/07.webp` | 45648 |
| `assets/gallery/lip/08.webp` | 48500 |
| `assets/gallery/lip/09.webp` | 32154 |
| `assets/reviews/review-01.webp` | 20766 |
| `assets/reviews/review-02.webp` | 36862 |
| `assets/reviews/review-03.webp` | 19816 |
| `assets/reviews/review-04.webp` | 22446 |
| `assets/reviews/review-05.webp` | 26246 |
| `assets/reviews/review-06.webp` | 42884 |
| `assets/reviews/review-07.webp` | 53080 |
| `assets/reviews/review-08.webp` | 34180 |
| `assets/reviews/review-09.webp` | 58390 |
| `assets/reviews/review-10.webp` | 20840 |
| `assets/reviews/review-11.webp` | 16376 |
| `config.js` | 1416 |
| `index.html` | 137676 |
| `package-lock.json` | 289 |
| `package.json` | 486 |
| `scripts/build.mjs` | 1500 |
| `server.mjs` | 3733 |
| `styles.css` | 135900 |

**Total: 55 files, 2,321,752 bytes uncompressed.**
<!-- ZIP_TABLE_END -->

---

## 15. Performance pass (2026-12-31, owner-approved, no design/interaction change)

This section overrides the earlier Google Fonts and plain-copy build facts above.

- **Fonts self-hosted:** 13 subset WOFF2 files in `assets/fonts/` (Manrope 400–700 latin variable; Cormorant Garamond 400–600 + italic 400–500 latin variable; IBM Plex Sans Arabic 400/500/600/700 arabic+latin; El Messiri 500–600 arabic+latin variable), `@font-face` with `font-display: swap` and unicode-ranges at the top of `styles.css`. No Google Fonts links or preconnects remain. SIL OFL 1.1.
- **Doctor photos:** WebP variants (480/800/1000w) via `<picture>` + `srcset`/`sizes`, original JPGs kept as fallback and for `og:image`.
- **Gallery:** 204px `thumb-*.webp` variants for the thumbnail strip; stage slides load only the active slide and its neighbours (`data-src` + `ensureSlide()` in `app.js`; first slide of each panel keeps a real `src` for no-JS). Lightbox reads `data-src` when a slide has not loaded yet.
- **Autoplay:** gallery and reviews timers run only while their section is in view (IntersectionObserver, threshold 0.15); `will-change` is scoped to active/prev/next slides.
- **Build (`scripts/build.mjs`, still zero dependencies):** minifies HTML/CSS/JS conservatively (string-aware comment/whitespace removal only), copies every asset and the CSS/JS bundles under content-hashed names with references rewritten, and writes `_headers` giving hashed files `Cache-Control: public, max-age=31536000, immutable`. Source files in the repo root stay readable and unhashed; `npm run dev` still serves them directly. Build prints 98 files.
- **Hero seal:** the circular English seal text stays English and rotating in the Arabic UI (`lang="en" dir="ltr"` on the seal SVG plus scoped CSS `direction: ltr`); do not remove that isolation.

## 16. Copy round (2027-01-01, owner-approved, text only — no design/CSS/interaction change)

Based on Dr. Aya's real data and Instagram bio, supplied by Ali. Decisions: consultation fee placeholder stays; reviews are genuinely real, so «حقيقية» stays; feminine Arabic address stays; she does offer in-person sessions in Jumeirah, but this site supports online/video booking — copy now says booking here is for video consultations and in-person is available in Jumeirah.

- Unified licensed title everywhere: "Aesthetic Doctor · General Practitioner" / «دكتورة تجميل · طبيبة عامة»; dermatology appears only as board/specialty (Syrian Board in Dermatology and non-surgical cosmetic dermatology). No "dermatologist" title remains.
- Her tagline is now the hero headline and philosophy quote: «نتائج طبيعية… بدون ما تتغير ملامحك» / "Natural results — without changing your features." The philosophy `<em>ملامحك</em>` emphasis element is preserved exactly. "Skin quality & science-based aesthetics" / «جودة البشرة وتجميل مبني على العلم» is the positioning line (announcement bar, about title, why-choose card, footer).
- Repetition reduced by rewording only (same element counts): clinic chips, second why-choose marquee group, and about paragraphs now carry distinct benefits/bio text instead of repeating credentials.
- Booking: umbrella "Injectables" option replaced by separate Plasma (PRP) and Skin glow injections options (app.js treatment labels updated to match); step 2 is "Receive your confirmation" (call details by WhatsApp, works for WhatsApp/Zoom).
- `og:image`/`twitter:image` are absolute URLs; the build hashes the asset path inside them.
