# HANDOVER — Dr. Aya Alsaiem website (for the next developer agent)

**Last updated: 2027-01-01 (late evening, Asia/Damascus), at Ali's order.**
This file is the single source of truth for the project. It describes the project
from its beginning to its current state, so a new agent can understand it fully
and continue without asking Ali to re-explain anything. Read it fully before
changing anything. `README.md` is the shorter owner-facing companion; if the two
ever disagree, this file wins — and fix the other one in the same pass.

**Standing rule (Ali, 2027-01-01 — applies to every project, not just this one):**
every change is documented in the project's reports **fully, at execution time**,
in a way that lets any new agent understand the project from its start to that
moment and continue from there. Reports never lag behind the code. A change is
not done until its report update is committed and pushed with it.

---

## 0. Current state at a glance (2027-01-01)

- **Live site:** https://dr-ayaalsaiem.pages.dev — verified live 2027-01-01
  (HTTP 200, latest footer credit present, old footer disclaimer absent).
- **Repo:** `abo3dam-hub/Dr.aya` on GitHub (**public**), branch `main`.
  Local mirror: `~/workspace/dr-aya` (a git checkout of `main`).
- **Hosting:** Cloudflare Pages project `dr-ayaalsaiem`, **Git-linked to
  `Dr.aya/main`** — every push to `main` auto-builds (`npm run build` → `dist/`)
  and deploys to production. No manual deploy step, no environment variables,
  no Functions/Workers/bindings.
- **Latest code commit:** `ae69abe` (2027-01-01 22:31 +03) — footer disclaimer
  replaced with developer credit (see §3 timeline).
- **Work hub:** dedicated side chat «Dr.Aya» (`0c580233-7305-4a8d-b37b-8424a861d7b9`)
  in Ali's Muse. Surface Dr. Aya updates there, not in main chat.
- **What the site is:** one-page bilingual (Arabic RTL / English) static
  marketing + booking website for Dr. Aya Alsaiem, aesthetic doctor and general
  practitioner in Jumeirah, Dubai. Plain HTML/CSS/vanilla JS, **zero npm
  dependencies**, no backend, no database, no analytics, no cookies, no secrets.
- **Booking is client-side only:** the form validates and composes a prefilled
  WhatsApp message (`wa.me`) the visitor sends from their own WhatsApp.
- **Still open (see §9):** Ali's on-device check of the latest rounds; the real
  consultation fee (placeholder kept by Ali's decision); no custom domain yet.

---

## 1. Who is who, and the rules of engagement

- **Ali Talal Joma** owns and controls this project end-to-end (repo, Cloudflare
  page, content decisions). He is the person who gives orders here. Whether
  Dr. Aya is a paying client for the site is **not recorded — do not assume it**.
  Ali said (2026-10-19) he helps someone with her Instagram account rather than
  managing it himself; no direct contact between Ali and Dr. Aya is on record.
- **Dr. Aya Alsaiem / د. آية الصايم** is the doctor the site presents. All
  visible facts about her must stay inside the approved list in §6 — never
  invent services, numbers, awards or claims.
- **Ali's device is ground truth.** A fix is a hypothesis until it passes on his
  phone in his exact scenario. Browser verification is necessary, not sufficient.
- **Decision gates outrank autonomy.** If Ali says "discussion only / don't
  execute yet", record and reason, change no code, wait for his word.
- **No visible-content change without Ali's request.** Packaging, build or host
  fixes must not alter copy, design or behaviour.
- **Reports rule:** see the standing rule at the top of this file. Update this
  file (and `README.md` when owner-facing facts change) in the same commit as
  any code/content change, then push, then live-verify.

---

## 2. What the page contains (scroll order)

1. **Preloader "curtain"** (burgundy): lifts **1.4 s after `load`**, hard cap
   **3.6 s**, on **every visit** (Ali likes its luxury feel — lengthened
   2027-01-01 from 0.65 s / 2.8 s cap; do not shorten or make it first-visit-only
   without his word).
2. Announcement bar (doctor's Instagram + clinic Instagram) and header with
   language toggle (EN / العربية) and WhatsApp button.
3. **Hero (`#home`)** with her portrait and a circular rotating seal. Headline:
   «نتائج طبيعية / مع الحفاظ على ملامحكِ.» — "Natural results, / preserving
   your features." (final wording, Ali-approved 2027-01-01).
   **Seal rule (Ali, 2026-12-31):** the seal's circular text stays **English and
   rotating in the Arabic UI too**, identical in both languages. RTL inheritance
   once hid it; it is isolated with `lang="en" dir="ltr"` on the seal SVG plus
   scoped CSS `direction: ltr`. Do not remove that isolation.
4. Service marquee; **About (`#about`)** — photo + approved bio. About title:
   «جودة ونضارة البشرة، وعناية بأسس علمية.» / "Skin quality, science-based care."
5. **Treatments (`#treatments`)** — four cards: consultations; hair loss and
   nail problems; injectables (pills + links into the matching gallery tab);
   Fotona skin rejuvenation.
6. Clinic-moments band; **philosophy** section carrying her literal Instagram
   tagline: «نتائج طبيعية… بدون ما تتغير *ملامحك*.» / "Natural results — without
   changing *your features.*" (the styled `<em>ملامحك</em>` emphasis is
   intentional — preserve it exactly).
7. **Before/after results (`#results`)** — real patient results as pre-made
   composite images, four tabs in this order: **Lip Filler (9), Botox (3),
   Full Face Filler (13), Collagen Stimulators (3)** — 28 total. Opens on Lip
   Filler. Autoplay, arrows, thumbnails, swipe, keyboard, lightbox.
8. Trust band; **video consultation (`#consultation`)**. Copy states both:
   booking on this site is for **online/video consultations**, and **in-person
   sessions are available in Jumeirah** (both kept deliberately, 2027-01-01).
9. **Booking (`#booking`, form `#bookingForm`)** — client-side only (see §0).
   Treatment options: `consultation`, `hairloss`, `prp`, `glow`, `botox`,
   `fillers`, `collagen`, `fotona`, `unsure` (PRP and skin-glow are separate
   options since the 2027-01-01 copy round; the old umbrella "injectables"
   option is gone). Step 2 reads "Receive your confirmation" (details by
   WhatsApp; works for WhatsApp/Zoom).
10. **Patient reviews (`#testimonials`)** — coverflow carousel of **11 real
    review images** (screenshots supplied by the doctor), with lightbox. They
    are genuinely real (Ali confirmed); «حقيقية» wording stays.
11. **FAQ (`#faq`)** accordion (7 items; item 5 shows the consultation fee —
    still placeholder, §9).
12. **Footer (`#contact`)** — contact links, social pills, copyright, and the
    developer credit: **"Developed & Designed by Ali Joma"** with a WhatsApp
    icon linking to `https://wa.me/963993756441` (Ali's number, public by
    design, `dir="ltr"`). This **replaced the old footer disclaimer**
    (2027-01-01, `ae69abe`) — do not re-add a footer disclaimer without Ali's
    word. The "results vary" notes elsewhere (treatments section note and
    gallery note) remain and must stay.
13. Floating WhatsApp button, toast, shared lightbox.

**Language:** EN/AR toggle; choice stored in `localStorage` key **`aya-lang`**;
Arabic sets `html[lang="ar"]` + `dir="rtl"` (full RTL via logical properties).
Empty `DEFAULT_LANGUAGE` = follow browser language; visitor's choice wins.
Arabic copy addresses the reader in the **feminine** («تعرّفي», «ملامحكِ») —
intentional, keep it.

**Anchors/ids:** `#top #home #about #treatments #results #consultation #booking
#testimonials #faq #contact #lightbox #preloader #toast`; gallery tabs
`#pg-tab-lip|botox|fullface|collagen`, panels `#pg-panel-*`; FAQ `#faq-q1..7` /
`#faq-a1..7`. One HTML page, hash anchors only — **never add `_redirects`,
`_routes.json`, a Worker or SPA fallback**; a 404 for a missing file is correct.

---

## 3. Project history — from the beginning to now

- **2026-10-12** — Ali asked for an Instagram audit of `@dr.ayaalsaiem`
  (read-only). Headline finding: posting inconsistency. **2026-10-19** — a
  30-day content plan was delivered as a handover package; Ali clarified he
  helps someone with the account, not managing it himself.
- **2026-12-29** — GitHub repo `abo3dam-hub/Dr.aya` created (public).
- **2026-12-31 — reset + relaunch (Ali's order, NO backup):** the old repo/page
  were zeroed (orphan commit, redesign branch deleted, history gone; Cloudflare
  Pages project kept, old deployments deleted, blank page verified). Same day
  Ali supplied **new code built by another agent** (`dr-aya-code.zip`:
  zero-dependency bilingual static one-pager, real photos/galleries/reviews).
  It was verified clean (no secrets), pushed as one clean commit **`082274c`
  "Dr. Aya Alsaiem website — clean import"**, and the existing Cloudflare Git
  link deployed it; live page verified. The code's original packaging docs
  described a temporary Freebuff preview and a not-yet-deployed state — **that
  is history; Freebuff is superseded, never deploy there.**
- **2026-12-31 — hero seal fix (`e45c8c2`):** rotating English seal kept
  identical in Arabic UI (see §2.3), live-verified both languages.
- **2026-12-31 — performance pass (`c8e3d9f`), items 1–6 of Ted's diagnosis,
  Ali-approved, no design/interaction change:** self-hosted subset fonts
  (Google Fonts removed), WebP/srcset doctor photos, gallery thumbnails +
  neighbour-only stage loading, off-screen autoplay pause, build-time
  minification + content-hashed assets with immutable cache (see §5). Item 7
  (`content-visibility`) was **not** done. Preview-branch verified in browser
  both languages, then main, production live-verified with cache headers.
- **2027-01-01 — copy round (`2868b79`), text only, zero CSS/design/card
  change:** from Dr. Aya's real data + Instagram bio supplied by Ali. Title
  unified to the licensed **"Aesthetic Doctor · General Practitioner" /
  «دكتورة تجميل · طبيبة عامة»** everywhere (dermatology = board/specialty
  wording only; no "dermatologist" title remains); her tagline became hero +
  philosophy; skin-quality positioning line added; credential repetition
  reduced by rewording; separate PRP/glow booking options; `og:image` /
  `twitter:image` made absolute (`https://dr-ayaalsaiem.pages.dev/assets/…`,
  build hashes the path). Decisions locked then: **fee placeholder stays**,
  **real-reviews wording stays**, **feminine Arabic address stays**,
  **in-person Jumeirah + online booking both kept**.
- **2027-01-01 — wording refinement (`a383c00`, Ali-approved):** hero headline
  finalised to «نتائج طبيعية مع الحفاظ على ملامحكِ.» / "Natural results,
  preserving your features."; literal tagline kept in philosophy; identity
  line «جودة ونضارة البشرة، وتجميل بأسس علمية.» (Ali's جودة+نضارة combination).
- **2027-01-01 — about title + curtain (`5727936`):** about title corrected to
  «جودة ونضارة البشرة، **وعناية** بأسس علمية.»; burgundy curtain lengthened to
  1.4 s after load / 3.6 s cap, every visit.
- **2027-01-01 22:31 — footer credit (`ae69abe`):** footer disclaimer replaced
  with "Developed & Designed by **Ali Joma**" + WhatsApp icon link
  (`wa.me/963993756441`), styled in `styles.css` (`.footer-credit*`).
  Live-verified 2027-01-01 late evening.
- **2027-01-01 late — this report update** (Ali's order via Telegram): reports
  brought fully current; the reports-at-execution rule made general for all
  projects (top of this file).

---

## 4. Tech stack and how the code works

| Piece | Detail |
|---|---|
| `index.html` (~138 KB source) | All markup; bilingual via `data-en`/`data-ar` (+ `-html`, `-alt`, `-placeholder`, `-aria-label`, `-title` variants); gallery/review markup written directly in HTML; JSON-LD `Physician`; inline script (removes `no-js`, `__imgFallback`, curtain timing). |
| `styles.css` (~144 KB source) | All styling. Sections 1–22 base design; 23 "luxury layer"; 24 galleries/reviews/lightbox. `@font-face` at top. Tokens: `--plum-*`, `--rose-*`, `--gold*`, `--cream`, `--ivory`, `--ink`, `--muted`, `--ease`. Treatments grid 2×2 desktop / 1 column ≤760 px. |
| `app.js` (~47 KB source) | One ES5-style IIFE, no imports. `T` = JS strings (meta, errors, WhatsApp text, treatment labels); `CONFIG` merged from `window.SITE_CONFIG`. Functions: `applyLanguage`, `initLanguageToggle`, `initMenu`, `initHeader`, `initReveal`, `initParallax`, `initScrollUi`, `initCursorGlow`, `initLightbox`, `initGallery`, `initFaq`, `initReviews`, `initBooking`, `initBookingLinks`, `updateWaLinks`, `initSocials`. |
| `config.js` | Public contact settings only (§7). The only file to edit for contacts/links. |
| `server.mjs` | Zero-dependency local static server (Node built-ins; `PORT`/`HOST` env, default 3000). |
| `scripts/build.mjs` | Zero-dependency build (§5). |
| Node ≥18 | Only for helper scripts; the site itself needs no Node at runtime. Tested Node 24.22.1 / npm 11.19.1. |
| npm dependencies | **Zero.** No framework, no JS libraries — do not add any. |

**Critical gallery rule (previously fixed bug):** `mark()` in `app.js` must
**never** call `scrollIntoView()`, `window.scrollTo()`, or `focus()` without
`{ preventScroll: true }`. Autoplay (5.2 s) must not move page scroll. Reviews
autoplay 6 s. Both pause on hover/focus/hidden tab/lightbox/reduced-motion,
and run only while their section is in view (IntersectionObserver 0.15).

**Gallery/review markup:** panels `[data-gallery-panel="lip|botox|fullface|collagen"]`,
slides `.pg-slide` in `[data-gallery-track]`, thumbs `.pg-thumb` in
`[data-gallery-strip]`; `initGallery()` uses `tabs[0]` as default (tab order in
HTML decides the opening gallery — currently Lip). Reviews `.rv-slide` /
`.rv-dot`. Adding/removing an image = update markup **and** counters
(`.pg-tab-count`, `.pg-count`, `.rv-count`). Stage slides lazy-load via
`data-src` + `ensureSlide()` (active ± neighbours; first slide of each panel
keeps a real `src` for no-JS); lightbox reads `data-src` if not loaded yet.

**Booking validation:** name ≥2 chars, phone `+` + 8–15 digits, platform, date
(today or later), time slot, treatment. `buildBookingMessage()` composes the
WhatsApp text; `renderConfirmation()` shows summary + `wa.me` button. Treatment
values must match the `<select id="treatment">` options and `T.treatments` in
both languages. FAQ fee `.fee-value` is filled from `CONFIG.CONSULTATION_FEE`.

**Photo fallbacks:** each doctor-photo slot has a styled `.photo-fallback`; on
image error `__imgFallback(img)` adds `.is-missing` / `.no-img`.

---

## 5. Build, run, deploy

```bash
npm ci            # zero packages; verifies lockfile
npm run dev       # serve repo root → http://localhost:3000/
npm run build     # build dist/ (prints file count; currently 98)
npm run preview   # serve dist/ → http://localhost:3001/ (or PORT=…)
node --check app.js
```

- Never open `index.html` via `file://`; always serve over HTTP.
- **Build** (`scripts/build.mjs`, zero-dep): wipes `dist/`, minifies HTML/CSS/JS
  conservatively (string-aware comment/whitespace removal only — no renaming or
  semantic transforms), copies CSS/JS and every asset under **content-hashed
  names** with references rewritten (including the absolute `og:image` path),
  writes `_headers` giving hashed files
  `Cache-Control: public, max-age=31536000, immutable`. Source files in the
  repo root stay readable/unhashed; `npm run dev` serves them directly.
  `dist/` is git-ignored — never commit it.
- **Deploy = push to `main`.** Cloudflare Pages (Git-linked) builds and
  publishes automatically. Settings: framework **None**, build `npm run build`,
  output `dist`, root `/`, **no env vars**. After pushing, live-verify
  https://dr-ayaalsaiem.pages.dev (200 + the actual change visible) before
  reporting done.
- **Pushing from Ted's VM:** raw `git push` has no credentials here. Use the
  standing GitHub connector helper:
  `python3 ~/workspace/custom-connectors/custom.legacy-github/bin/git_push.py --repo-dir ~/workspace/dr-aya --owner abo3dam-hub --repo Dr.aya --ref main`
  (run `git config core.quotePath false` in the repo first). It recreates
  commits server-side (SHAs differ); afterwards `git fetch origin`, verify
  `git diff origin/main main` is empty, then `git reset --hard origin/main`.
  Push one commit at a time.
- **Environment variables: none required, none to add.** `.env.example` only
  documents that. Never put a secret in any client file — everything here is
  sent to the visitor's browser. No secrets exist in this project.

---

## 6. Approved facts — the only content allowed

- **Name:** Dr. Aya Alsaiem / د. آية الصايم
- **Licensed title:** Aesthetic Doctor, General Practitioner / دكتورة تجميل
  وطبيبة عامة. Dermatology appears **only** as board/specialty. (Her English
  bio says "dermatologist and cosmetologist" — GP is the licensed title; do
  not use "dermatologist" as her title.)
- **Experience:** 8 years in aesthetic medicine.
- **Credentials:** Syrian Board in Dermatology and non-surgical cosmetic
  dermatology; licensed by the Dubai Health Authority (DHA).
- **Location:** Jumeirah, Dubai (clinic Instagram `@dclinicdubai`). **No**
  street, building, map pin or map embed — do not add one.
- **Services (complete list):** (1) skin, dermatology and cosmetic
  consultations; (2) hair loss and nail problems; (3) injectables — filler,
  Botox, collagen stimulators, plasma (PRP), skin glow injections;
  (4) skin rejuvenation devices — Fotona.
- **Her tagline:** «نتائج طبيعية… بدون ما تتغير ملامحك» (philosophy, literal);
  hero variant «نتائج طبيعية مع الحفاظ على ملامحكِ.» Positioning:
  «جودة ونضارة البشرة، وعناية بأسس علمية.» / "Skin quality & science-based
  aesthetics".
- **Reviews:** real review images only; wording may say so.
- **Disclaimers:** keep the treatments-section note and gallery note
  ("Results vary from person to person."). Footer disclaimer was removed by
  Ali (2027-01-01) and replaced with his developer credit — see §2.12.
- **Approved bio** (About/hero source text; current page copy is the
  2027-01-01 reworded version of it — the page is authoritative):
  > AR: د. آية الصايم طبيبة تجميل وطب جلد في دبي، لديها ثماني سنوات من الخبرة في مجال التجميل والعناية بالبشرة. حاصلة على البورد السوري في الأمراض الجلدية والتجميل غير الجراحي، ومرخصة من هيئة صحة دبي. تقدّم علاجات لمجموعة واسعة من مشاكل الجلد وإجراءات تجميلية تركّز فيها على نتائج طبيعية تحافظ على ملامح كل مريضة. تتابع أحدث التطورات في طب الجلد والتجميل، وتحرص على توعية مرضاها بالعناية ببشرتهم.
  > EN: Dr. Aya Alsaiem is a dermatologist and aesthetic doctor in Dubai with eight years of experience in cosmetic and skin care. She holds the Syrian Board in Dermatology and non-surgical cosmetic dermatology, and is licensed by the Dubai Health Authority (DHA). She treats a wide range of skin conditions and offers cosmetic procedures with a focus on natural-looking results that preserve each patient's unique features. Dr. Aya stays up to date with the latest advances in dermatology and aesthetic medicine, and takes time to educate her patients on caring for their skin.

**Never bring back** (removed on purpose): acne, pigmentation, mesotherapy,
"resurfacing", "medical-grade products", sample/example text reviews, invented
statistics or awards, TikTok/X links, street address/map pin, "dermatologist"
as title, umbrella "injectables" booking option, footer disclaimer.

---

## 7. Contacts and `config.js` (current values)

| Setting | Value | Notes |
|---|---|---|
| `WHATSAPP_NUMBER` | `"971527850725"` | Doctor's WhatsApp, digits only. Every `[data-wa]` link + booking message built from it at runtime (`whatsappLink`, `updateWaLinks`). Also hard-coded in JSON-LD `"telephone": "+971527850725"` — update both if it ever changes. Display form `+971527850725`. |
| `EMAIL` | `""` | Empty hides "Send by email" on the confirmation screen. Intended until an email is given. |
| `CONSULTATION_FEE` | `{en:"[Consultation fee — to be added]", ar:"[قيمة الاستشارة — تُضاف لاحقاً]"}` | **Placeholder, kept by Ali's decision (2027-01-01)** until the real fee is given; then edit only these two strings. |
| `SOCIALS.instagram` | `https://www.instagram.com/dr.ayaalsaiem` | Also hard-coded in announcement bar, mobile menu, footer pill, JSON-LD `sameAs`. |
| `SOCIALS.clinicInstagram` | `https://www.instagram.com/dclinicdubai` | Labelled "Clinic" wherever shown. |
| `SOCIALS.tiktok` / `.x` | `""` | Not provided; icons removed. Do not add. |
| `DEFAULT_LANGUAGE` | `""` | Follow browser; visitor choice (`aya-lang`) wins. |

Footer developer credit links to Ali's own WhatsApp `https://wa.me/963993756441`
(hard-coded in `index.html`, not in `config.js` — it is Ali's credit, not the
clinic's contact). All contacts above are public by design. The site calls no
API and loads no third-party script/image/tracker; since the performance pass
it makes **zero external requests** (fonts self-hosted).

---

## 8. Assets, fonts, images

`assets/` = 93 files, ~2.8 MB. All images local; no external images at runtime.

- **Doctor photos (real, supplied by the doctor, used with permission):**
  `dr-aya-portrait.jpg` (white coat, arms crossed — hero + `og:image`),
  `dr-aya-profile.jpg` (white coat over pink suit, seated — About),
  `dr-aya-injection.jpg` (injecting a reclining patient — moments band).
  Each also has WebP variants `-480.webp`, `-800.webp`, `.webp` (1000w) served
  via `<picture>` + `srcset`/`sizes`; JPGs kept as fallback and for `og:image`.
  To replace a photo: overwrite with a 4:5 JPEG ~1000 px wide, same name, and
  regenerate its WebP variants.
- **Galleries:** `assets/gallery/lip|botox|fullface|collagen/` — 9+3+13+3 = 28
  real before/after composites (square ~1100 px WebP) **plus** 204 px
  `thumb-*.webp` for the thumbnail strip. Each file is one pre-made composite:
  **do not crop, split or regenerate**; show whole in the square stage. Order
  follows the doctor's Drive folder (numbered originals, then
  `Messenger_creation_*` in name order).
- **Reviews:** `assets/reviews/review-01.webp … review-11.webp` (square
  ~1000 px). Source folder had 12 files; two were byte-identical duplicates,
  so 11 are used. One review image contains small missing-glyph/tofu boxes
  where Arabic/emoji glyphs didn't render in the original screenshot — that is
  the original file, **not a site bug; do not "fix" or regenerate it**.
- **Fonts (self-hosted since 2026-12-31):** 13 subset WOFF2 in `assets/fonts/`
  — Cormorant Garamond (Latin display), Manrope (Latin body), El Messiri
  (Arabic headings), IBM Plex Sans Arabic (Arabic body) — `@font-face` with
  `font-display: swap` + unicode-ranges at the top of `styles.css`. SIL OFL
  1.1. **No Google Fonts links/preconnects remain; do not re-add them.**
  Fallbacks: Georgia / system sans / Tahoma.
- `assets/favicon.svg` — handmade gold-on-plum "A" monogram.
- `assets/dr-aya-procedure.jpg` was removed long ago (unused duplicate) — do
  not add it back.

Repo root also holds: `package.json` / `package-lock.json` (zero deps),
`.env.example`, `.gitignore` (`node_modules/ dist/ .env* .DS_Store *.log`),
`README.md`, this `HANDOVER.md`. Total tracked files: 105.

---

## 9. Known gaps, placeholders, pending proofs

1. **Consultation fee placeholder** (§7) — waiting on the real figure; Ali
   decided to keep the placeholder meanwhile. Not a bug.
2. **Ali's device check pending** for the performance pass, copy round,
   curtain length and footer credit — his phone is the final proof (§1).
3. **No custom domain.** Site lives on `dr-ayaalsaiem.pages.dev`;
   `og:image`/`twitter:image` are absolute to that domain. If a domain is
   added (Cloudflare Pages → Custom domains), update both meta URLs (and
   optionally add `og:url`) in `index.html`, push, live-verify.
4. **Email empty** — "Send by email" hidden by design (§7).
5. **TikTok/X not provided** — do not add.
6. **Performance item 7 (`content-visibility`) not done** — only on Ali's word.
7. **No analytics / cookie banner / `robots.txt` / sitemap / manifest** — none
   used, none needed; add only if Ali asks.
8. **Booking records nothing** — WhatsApp only; no server, calendar or email
   sending (mailto only if `EMAIL` is set).
9. One review image's tofu boxes are in the source asset (§8).

---

## 10. Verification record

- **2026-12-31 (import):** clean unpack verified — `npm ci` 0 vulns, build 47
  files (pre-performance-pass), dev/preview 200s, all 46 local references
  present; headless Chromium 390×844 + 1440×900 × EN/AR: 0 console/page
  errors, 0 failed requests, correct lang/dir, gallery tab order + Lip default,
  autoplay scroll-stable, all gallery/photo/review images loaded, lightbox
  opens, no horizontal overflow. (Automated DOM/network/geometry checks; no
  screenshots reviewed in that pass.)
- **2026-12-31 (seal + performance):** seal live-verified rotating English in
  both languages, Arabic layout still RTL. Performance pass preview-verified
  in browser both languages, production live-verified with immutable cache
  headers; build prints **98 files**.
- **2027-01-01 (copy round):** browser-verified EN+AR live; zero design change.
- **2027-01-01 late (this update):** `node --check app.js` pass; `npm run
  build` → 98 files; live `GET /` → 200 (131,329 bytes), footer credit
  present, footer disclaimer absent, Arabic hero present.

---

## 11. Checklist for any future change

1. Read this file; check for an Ali decision gate before executing.
2. Make the change; keep visible content inside §6 unless Ali ordered otherwise.
3. `node --check app.js`; `npm run build` succeeds (note the file count).
4. Browser-check both languages (390 px and desktop): no console errors, no
   horizontal overflow, Arabic RTL, seal still English/rotating, curtain
   timing intact, galleries/reviews/lightbox/booking/FAQ/menu work, WhatsApp
   and Instagram links correct, autoplay does not move scroll.
5. **Update this HANDOVER (and README if owner-facing facts changed) in the
   same commit** — current state, history timeline entry, any new rule/gap.
6. Commit, push to `main` (§5 push route), wait for Cloudflare deploy,
   live-verify the actual change on https://dr-ayaalsaiem.pages.dev.
7. Report to Ali (Dr.Aya side chat; Telegram if he wrote from there): done X,
   remaining Y — naming any device proof still owed. Never claim live without
   the live check.
