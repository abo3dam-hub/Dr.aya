# Dr. Aya Alsaiem — website handover

Bilingual (Arabic / English, RTL-aware) static website for **Dr. Aya Alsaiem / د. آية الصايم**, aesthetic doctor and general practitioner in Dubai.

- Public preview: `https://dr-aya-alsaiem-mrhhfc-preview.freebuff.site`
- Downloadable zip: `https://dr-aya-alsaiem-mrhhfc-preview.freebuff.site/dr-aya-alsaiem-website.zip`
- No frameworks, no external libraries, zero npm dependencies. Three files do all the work: `index.html`, `styles.css`, `app.js`, plus `config.js`.
- **For the developer agent taking over: read `HANDOVER.md` first.** It covers the npm scripts, build, Cloudflare Pages deploy, content rules and known gaps.

> **Read section 3 first.** All visible text must stay inside the facts the doctor approved. Do not add services, numbers, awards or claims that are not on that list.

---

## 1. Run it locally

Do not double-click `index.html` (the page loads `config.js`, and some browsers block scripts from `file://`). Instead, serve the folder over HTTP from the project root:

```bash
python3 -m http.server 3000
# then open http://localhost:3000/
```

The site is plain static files. Any static host can serve it.

---

## 2. Settings — `config.js`

| Setting | Current value | Notes |
|---|---|---|
| `WHATSAPP_NUMBER` | `971527850725` | Digits only. Used by every WhatsApp button, the floating button and the booking message. |
| `EMAIL` | empty | Empty hides the "Send by email" button on the confirmation screen. |
| `CONSULTATION_FEE` | placeholder text | Shown in FAQ item 5 (`[To be added]`). **The real fee is still missing.** |
| `SOCIALS.instagram` | `https://www.instagram.com/dr.ayaalsaiem` | Doctor's Instagram. Shown in the announcement bar, the mobile menu and the footer. |
| `SOCIALS.clinicInstagram` | `https://www.instagram.com/dclinicdubai` | Clinic Instagram. Shown next to the doctor's account in the announcement bar, the mobile menu and the footer. |
| `DEFAULT_LANGUAGE` | empty | Empty follows the visitor's browser language. The visitor's own choice (stored in `localStorage` as `aya-lang`) always wins. |

---

## 3. Approved facts — the only content allowed

Name: **Dr. Aya Alsaiem / د. آية الصايم**
Title: **Aesthetic Doctor, General Practitioner / طبيبة تجميل وطبيبة عامة**
Experience: **8 years in aesthetic medicine**
Credentials: **Syrian Board in Dermatology and non-surgical cosmetic dermatology**; **licensed by the Dubai Health Authority (DHA)**
Location: **Jumeirah, Dubai** (no street name, building name or map pin; do not add one)

Services (the complete list):

1. Skin, dermatology and cosmetic consultations
2. Hair loss and nail problems
3. Injectables: filler, Botox, collagen stimulators, plasma (PRP), skin glow injections
4. Skin rejuvenation devices — Fotona

Four photographed procedures (galleries), in tab order: Lip Filler, Botox, Full Face Filler, Collagen Stimulators.

Approved bio (used word for word in the About section and the hero):

> AR: د. آية الصايم طبيبة تجميل وطب جلد في دبي، لديها ثماني سنوات من الخبرة في مجال التجميل والعناية بالبشرة. حاصلة على البورد السوري في الأمراض الجلدية والتجميل غير الجراحي، ومرخصة من هيئة صحة دبي. تقدّم علاجات لمجموعة واسعة من مشاكل الجلد وإجراءات تجميلية تركّز فيها على نتائج طبيعية تحافظ على ملامح كل مريضة. تتابع أحدث التطورات في طب الجلد والتجميل، وتحرص على توعية مرضاها بالعناية ببشرتهم.
>
> EN: Dr. Aya Alsaiem is a dermatologist and aesthetic doctor in Dubai with eight years of experience in cosmetic and skin care. She holds the Syrian Board in Dermatology and non-surgical cosmetic dermatology, and is licensed by the Dubai Health Authority (DHA). She treats a wide range of skin conditions and offers cosmetic procedures with a focus on natural-looking results that preserve each patient's unique features. Dr. Aya stays up to date with the latest advances in dermatology and aesthetic medicine, and takes time to educate her patients on caring for their skin.

Removed on purpose (were in an earlier draft): acne, pigmentation, mesotherapy, "resurfacing", "medical-grade products", example text reviews, "sample review" labels, fake statistics, TikTok and X links. Do not bring them back.

Keep the "results vary from person to person" disclaimers.

---

## 4. Photos and real assets

All photos are the doctor's real photos and real patient results. No AI stand-in photos. Doctor photos are 1000 × 1250 (4:5), JPEG, taken from the Drive folder "صور شخصية" and cropped to the same 4:5 ratio as their frames.

| File | Shows | Used in |
|---|---|---|
| `assets/dr-aya-portrait.jpg` | Profile 1 — white coat, arms crossed, standing | Hero arch portrait (`index.html`, `.hero-portrait`) + `og:image` |
| `assets/dr-aya-profile.jpg` | Profile 2 — white coat over pink suit, seated | About section (`.about-portrait`) |
| `assets/dr-aya-injection.jpg` | Doctor injecting a reclining patient | Clinic moments band (`.moments-frame`) |

Photo fallbacks: each of the three photo slots keeps a styled CSS fallback (`.photo-fallback`: monogram, name, role). If an image fails to load, `__imgFallback(img)` adds `.is-missing` and `.no-img` to the frame and the fallback shows through. `object-position` is `center 50%` for all three slots (photos match their frames exactly). Crop rules live in `styles.css`: `.hero-portrait .photo-img` (base + section 23.4), `.about-portrait .photo-img`, `.moments-frame .photo-img`.

To change a photo, overwrite the file with a 4:5 JPEG at about 1000 px wide. Keep the same file name.

### Before / after galleries — `assets/gallery/`

Each image is one pre-made before/after composite (square, ~1100 px, WebP). **Do not crop them** — each is a single image and is shown whole inside a square frame.

| Folder | Procedure (EN / AR) | Images |
|---|---|---|
| `assets/gallery/lip/` | Lip Filler / فيلر الشفاه | 9 (`01`–`09`) |
| `assets/gallery/botox/` | Botox / بوتوكس | 3 (`01`–`03`) |
| `assets/gallery/fullface/` | Full Face Filler / فيلر الوجه الكامل | 13 (`01`–`13`) |
| `assets/gallery/collagen/` | Collagen Stimulators / محفزات الكولاجين | 3 (`01`–`03`) |

Order inside each folder follows the Drive folder: numbered original files first (`1`, `2`, `3` …), then the `Messenger_creation_*.jpeg` files in name order. The files are numbered `01.webp`, `02.webp` … to keep that order. Total: 28 gallery images.

### Patient reviews — `assets/reviews/`

11 unique review images (`review-01.webp` … `review-11.webp`, square, 1000 px, WebP). The Drive folder had 12 files; two were byte-identical duplicates, so only 11 are used. The images are complete review cards and are shown whole.

The gallery and review markup is written directly in `index.html` (no JS needed to show the first state). If you add or remove gallery/review images, update the matching `<figure>`/thumbnail `<button>` in `index.html`: the gallery panels are `[data-gallery-panel="botox|fullface|lip|collagen"]`, each with `.pg-slide` figures inside `[data-gallery-track]`, `.pg-thumb` buttons inside `[data-gallery-strip]`, and the count in `.pg-tab-count` and `.pg-count`. Reviews use `.rv-slide` figures and `.rv-dot` buttons; update `.rv-count` too. `app.js` reads the DOM, so no JS arrays need editing.

---

## 5. Before/After galleries, reviews and lightbox (section 24 of the CSS)

**No draggable comparison slider exists any more.** The old slider markup, CSS and JS were removed.

### Per-procedure gallery (`initGallery` in `app.js`)

- Four pill tabs (`role="tablist"`, `.pg-tab`) switch between four panels (`[data-gallery-panel]`). Arrow keys, Home and End move between tabs.
- Each panel has one square stage (`.pg-viewport`) with all images stacked (`.pg-slide`); the active one fades and slides in. Images keep their aspect ratio (square, `object-fit: cover` on a square image = no crop).
- Controls: prev / next arrows (`.pg-arrow`), counter (`[data-gallery-current]`, "01 / 03"), thumbnail strip (`.pg-thumb`) that highlights the active image and scrolls it into view.
- Looping: `(index + n) % n` in both directions.
- Auto-advance every 5.2 s; paused on hover, focus inside the gallery, hidden tab and while the lightbox is open. Disabled with `prefers-reduced-motion`.
- Swipe on touch (`touchstart`/`touchend`, 42 px threshold), keyboard `ArrowLeft` / `ArrowRight` when the stage has focus, `Enter` / `Space` opens the lightbox.
- Clicking the stage opens the lightbox at the current image.
- The Injectables card in Treatments links to a gallery tab with `[data-gallery-jump="botox|fullface|lip|collagen"]`.

### Reviews carousel (`initReviews`)

- Coverflow of the 11 real review cards on a dark plum stage: active card in the centre, previous and next cards peeking behind it (hidden on screens ≤ 760 px).
- Looping; arrows, dots (11), counter; swipe on touch; keyboard arrows when the viewport has focus.
- Auto-advance every 6 s, paused on hover / focus / hidden tab / lightbox / reduced motion.
- Clicking the centre card opens the lightbox. Clicking a side card brings it to the centre.
- No sample labels, no sample note — these are real reviews.

### Lightbox (`initLightbox`, `openLightbox`, `closeLightbox`)

One shared overlay (`#lightbox`) used by galleries and reviews. Big image in a gold frame, caption, close button, prev / next arrows (hidden for a single image), click on the backdrop closes. Keys: `Esc` closes, `ArrowLeft` / `ArrowRight` step. Focus returns to the element that opened it. On phones the arrows move to a bottom row so the image stays large.

The markup is in `index.html` at the end of `<body>`; the logic is in `app.js` (lightbox block, `initGallery`, `initReviews`). Styling is `styles.css` section 24 (`24.1`–`24.6`, including responsive and reduced-motion rules).

---

## 6. How the code works (for the next developer)

`index.html`
- All copy is bilingual through attributes: `data-en` / `data-ar` for text, `data-en-html` / `data-ar-html` for text with `<em>`, `data-en-alt` / `data-ar-alt`, `data-en-placeholder` / `data-ar-placeholder`, `data-en-aria-label` / `data-ar-aria-label`, `data-en-title` / `data-ar-title`. `applyLanguage(lang, persist)` in `app.js` swaps them and sets `lang` and `dir="rtl"` for Arabic.
- `<head>`: title, description, Open Graph, Twitter card, JSON-LD `Physician` (facts + WhatsApp + Instagram only, no street address). `app.js` also swaps the meta title and description per language (strings in the `T` object).
- Inline script: removes `no-js`, defines `__imgFallback`, and runs the first-load curtain (`page-ready` after `load` + 650 ms, or 2.8 s at most).
- Sections in order: preloader, announcement bar, header, mobile menu, hero (`#home`), service marquee, about (`#about`), treatments (`#treatments`), clinic moments, philosophy, before/after galleries (`#results`), trust, video consultation (`#consultation`), booking (`#booking`), patient reviews (`#testimonials`), FAQ (`#faq`), footer (`#contact`), floating WhatsApp button, lightbox, toast.

`styles.css`
- Section 1–22: base design (tokens, buttons, header, hero, sections, booking form, FAQ, footer, keyframes, responsive, reduced motion).
- Section 23 (`23.1`–`23.16`): the "luxury layer" — El Messiri Arabic headings, cinematic hero, curves, gold details, El Messiri + IBM Plex Sans Arabic / Cormorant Garamond + Manrope loaded from Google Fonts in `index.html`.
- Section 24: galleries, reviews coverflow, lightbox, injectables pills and links, `.treatment-grid--four`, responsive and reduced motion.
- Tokens: `--plum-950/900/800/700`, `--rose-600/500/300`, `--gold`, `--gold-light`, `--gold-ink`, `--gold-deep`, `--gold-bright`, `--cream`, `--ivory`, `--ink`, `--muted`, `--ease`.
- Treatments grid: `.treatment-grid.treatment-grid--four` is 2 × 2 on desktop, 1 column at ≤ 760 px. The Injectables card is `.treatment-card--featured` (dark plum); its pills are `.inject-pills` and gallery links `.inject-links`.

`app.js` (one IIFE, no dependencies)
- `T` — strings used by JS (meta, form errors, WhatsApp text, booking labels and treatment names).
- `CONFIG` — merged from `window.SITE_CONFIG` (`config.js`).
- `applyLanguage`, `initLanguageToggle`, `initMenu`, `initHeader`, `initReveal`, `initParallax`, `initScrollUi`, `initCursorGlow`, `initLightbox`, `initGallery`, `initFaq`, `initReviews`, `initBooking`, `initBookingLinks`, `updateWaLinks`, `initSocials`.
- Booking flow: no server. `validateForm` checks name (≥ 2 chars), phone (`+` and 8–15 digits), platform, date (today or later), time slot, treatment. `buildBookingMessage` composes the WhatsApp text; `renderConfirmation` shows the summary with a `wa.me/<number>` button. The "Send by email" button appears only when `EMAIL` is set in `config.js`. Treatment values: `consultation`, `hairloss`, `injectables`, `botox`, `fillers`, `collagen`, `fotona`, `unsure` — they must match the `<select id="treatment">` options and `T.treatments` in both languages.
- FAQ: `initFaq` accordion; the answer panels animate with `grid-template-rows`.
- Consultation fee: `.fee-value` is filled from `CONFIG.CONSULTATION_FEE[currentLang]`.

`config.js` — contact settings only (see section 2).

---

## 7. Deploy (Freebuff Sites) and your own domain

The preview is a Freebuff Site deployed from the `freebuff-preview/` folder (a copy of the site plus `worker.js` and `freebuff-site.json` with `"assetsDirectory": "."`).

To publish a change:

```bash
cp index.html styles.css app.js config.js README.md freebuff-preview/
rm -rf freebuff-preview/assets && cp -r assets freebuff-preview/
cp dr-aya-alsaiem-website.zip freebuff-preview/
```

Then deploy the **preview** environment with `sites` (`action: "deploy"`, siteId `a19eac6c-5fe5-4143-b2ec-10fe2b39b0c7`, environment `preview`, manifestPath `freebuff-preview/freebuff-site.json`, a new `requestId`). Check `sites inspect` shows `published: true`, then load `https://dr-aya-alsaiem-mrhhfc-preview.freebuff.site` and the zip URL. The production environment exists but has not been deployed (`https://dr-aya-alsaiem-mrhhfc.freebuff.site`).

**Zip:** `dr-aya-alsaiem-website.zip` holds the site with files at the top level (`index.html` at the root): `index.html`, `styles.css`, `app.js`, `config.js`, `README.md`, and all of `assets/` (doctor photos, favicon, `gallery/`, `reviews/`). It does not include `.git`, `freebuff-preview/`, this zip itself, `node_modules` or tooling. Rebuild it whenever the site changes (Python `zipfile`, `ZIP_DEFLATED`, files at root), copy it into `freebuff-preview/`, and redeploy.

**Your own domain:** point the domain at the Freebuff Sites production deployment, then set it in the Sites dashboard. When the final domain is known, add the full `https://` URL to `og:image` (currently relative `assets/dr-aya-portrait.jpg`) and, if wanted, `og:url`. No domain is connected yet.

---

## 8. Project structure

```
index.html                  page markup, bilingual attributes, galleries + reviews markup
styles.css                  all styling (base + section 23 luxury layer + section 24 galleries/reviews/lightbox)
app.js                      behaviour (language, menu, reveal, galleries, reviews, lightbox, FAQ, booking)
config.js                   contact settings
assets/
  favicon.svg
  dr-aya-portrait.jpg       hero photo (profile 1) + og:image
  dr-aya-profile.jpg        about photo (profile 2)
  dr-aya-injection.jpg      clinic moments photo (doctor injecting)
  gallery/botox/01–03.webp
  gallery/fullface/01–13.webp
  gallery/lip/01–09.webp
  gallery/collagen/01–03.webp
  reviews/review-01–11.webp
README.md                   this file
dr-aya-alsaiem-website.zip  handover zip (built from the files above)
freebuff-preview/           published copy + worker.js + freebuff-site.json + zip (deploy source only)
```

Files/dirs not in the zip: `freebuff-preview/`, `.git`, `dr-aya-alsaiem-website.zip` itself.

---

## 9. What is still missing

- **Consultation fee** — `CONSULTATION_FEE` in `config.js` still shows `[Consultation fee — to be added]` / `[قيمة الاستشارة — تُضاف لاحقاً]` in FAQ item 5.
- **Clinic address** — only the district is given: the site says Jumeirah, Dubai. Do not add a street, building or map pin.
- **Email** — `EMAIL` is empty, so the "Send by email" button is hidden.
- **Live domain** — only the preview URL exists; production is not deployed.
- **TikTok / X** — not provided; their links were removed (Instagram and WhatsApp only).
- Reviews are real images; the gallery note and footer disclaimer cover "results vary".

---

## 10. Fonts

Self-hosted subset fonts in `assets/fonts/` (13 WOFF2 files, `@font-face` at the top of `styles.css`): Cormorant Garamond (display, Latin), Manrope (body, Latin), El Messiri (Arabic headings), IBM Plex Sans Arabic (Arabic body) — only the weights/styles/subsets the site uses, no Google Fonts request. CSS fallbacks remain Georgia / system sans / Tahoma.

---

## 11. Checklist after any change

1. `node --check app.js` passes; no console errors in the browser.
2. Both languages: no horizontal overflow at 390 px, 768 px and 1440 px; Arabic is RTL.
3. Galleries: tabs switch, arrows and thumbnails work, counter updates, swipe works on a phone, click opens the lightbox (`Esc`, arrows, close button), auto-advance pauses on hover.
4. Reviews: arrows, dots, swipe, click-to-enlarge.
5. Booking: empty submit shows errors; a valid submit shows the summary and a `wa.me/971527850725` link with the right treatment.
6. FAQs open and close; menu opens and closes; WhatsApp and Instagram links point to the right places.
7. Sync `freebuff-preview/`, rebuild the zip, redeploy, and confirm the live site and zip URL return 200.

## 12. Copy round (2027-01-01)

Text-only revision from Dr. Aya's real data/Instagram bio (see HANDOVER §16): unified title Aesthetic Doctor · General Practitioner, her tagline «نتائج طبيعية… بدون ما تتغير ملامحك» as hero/philosophy, skin-quality positioning line, reduced credential repetition, separate PRP/glow booking options, absolute og:image. Fee placeholder, real-reviews wording and feminine Arabic address intentionally unchanged; in-person sessions in Jumeirah noted while site booking stays video-first.
