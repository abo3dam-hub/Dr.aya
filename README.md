# Dr. Aya Alsaiem — website

Bilingual (Arabic RTL / English) one-page static website for **Dr. Aya Alsaiem /
د. آية الصايم**, aesthetic doctor and general practitioner in Jumeirah, Dubai.

- **Live site:** https://dr-ayaalsaiem.pages.dev
- **Repo:** `abo3dam-hub/Dr.aya` (public, `main`) — Cloudflare Pages is
  Git-linked to `main`: pushing to `main` auto-builds (`npm run build` →
  `dist/`) and deploys. No manual deploy step.
- **For the next developer/agent: read [`HANDOVER.md`](HANDOVER.md) first.** It
  is the single source of truth — full history from the project's beginning to
  its current state, content rules, build/deploy details and open items. This
  README is the short companion; if they disagree, HANDOVER wins.
- No frameworks, no external libraries, **zero npm dependencies**, no backend,
  no analytics, no secrets. Three files do the work — `index.html`,
  `styles.css`, `app.js` — plus `config.js` for contact settings.
- Booking is client-side only: the form composes a prefilled WhatsApp message
  the visitor sends from their own WhatsApp. Nothing is stored anywhere.

> **Standing rule (Ali, 2027-01-01, all projects):** every change updates the
> project's reports fully at execution time, in the same commit, so any new
> agent can understand the project from its start to that moment and continue.
> Reports never lag behind the code.

**Last updated: 2027-01-01** (footer developer credit live; reports brought
fully current). Latest code commit `ae69abe`.

---

## 1. Run it locally

Do not double-click `index.html` (`file://` breaks script loading). Serve over
HTTP from the project root (Node ≥18):

```bash
npm ci            # zero packages to download
npm run dev       # http://localhost:3000/  (serves the repo root)
npm run build     # builds dist/ — minified, content-hashed, immutable cache
npm run preview   # http://localhost:3001/  (serves dist/)
```

`dist/` is git-ignored; never commit it. Any static host can serve `dist/`.

## 2. Settings — `config.js`

| Setting | Current value | Notes |
|---|---|---|
| `WHATSAPP_NUMBER` | `971527850725` | Doctor's WhatsApp, digits only. Every WhatsApp button + booking message. Also in JSON-LD in `index.html` — update both if changed. |
| `EMAIL` | empty | Empty hides the "Send by email" button. Intended until an email is given. |
| `CONSULTATION_FEE` | placeholder text | Shown in FAQ item 5. **Real fee still missing; placeholder kept by Ali's decision.** Edit only these two strings when known. |
| `SOCIALS.instagram` | `https://www.instagram.com/dr.ayaalsaiem` | Announcement bar, mobile menu, footer. |
| `SOCIALS.clinicInstagram` | `https://www.instagram.com/dclinicdubai` | Shown labelled "Clinic". |
| `SOCIALS.tiktok` / `.x` | empty | Not provided; do not add. |
| `DEFAULT_LANGUAGE` | empty | Follows browser language; visitor's choice (`localStorage` key `aya-lang`) always wins. |

The footer credit "Developed & Designed by **Ali Joma**" links to Ali's own
WhatsApp (`https://wa.me/963993756441`, hard-coded in `index.html`). It
replaced the old footer disclaimer on 2027-01-01 — do not re-add one.

## 3. Approved facts — the only content allowed

All visible text must stay inside these facts. Do not add services, numbers,
awards or claims. (Full rules and approved bio: HANDOVER §6.)

- **Name:** Dr. Aya Alsaiem / د. آية الصايم
- **Licensed title:** Aesthetic Doctor, General Practitioner / دكتورة تجميل
  وطبيبة عامة (dermatology = board/specialty wording only, never her title)
- **Experience:** 8 years in aesthetic medicine
- **Credentials:** Syrian Board in Dermatology and non-surgical cosmetic
  dermatology; licensed by the Dubai Health Authority (DHA)
- **Location:** Jumeirah, Dubai — no street, building or map pin; do not add.
- **Services (complete):** skin/dermatology/cosmetic consultations; hair loss
  and nail problems; injectables (filler, Botox, collagen stimulators, plasma
  PRP, skin glow injections); Fotona skin rejuvenation.
- **Tagline:** hero «نتائج طبيعية مع الحفاظ على ملامحكِ.»; philosophy keeps her
  literal «نتائج طبيعية… بدون ما تتغير ملامحك». Positioning: «جودة ونضارة
  البشرة، وعناية بأسس علمية.» / "Skin quality & science-based aesthetics".
- Booking on the site is for **online/video consultations**; **in-person
  sessions in Jumeirah** are also stated. Both stay.
- Reviews are **real** patient review images; Arabic copy uses feminine
  address. Keep the "results vary from person to person" notes (treatments +
  gallery sections).
- Never bring back: acne, pigmentation, mesotherapy, "resurfacing",
  "medical-grade products", sample reviews, invented stats/awards, TikTok/X,
  street address, "dermatologist" as title, footer disclaimer.

## 4. Photos and real assets

All photos are real (doctor's photos, real patient before/after composites,
real review screenshots — no AI/stock stand-ins), supplied by the doctor and
used with permission. `assets/` = 93 files, ~2.8 MB, all local.

| File | Shows | Used in |
|---|---|---|
| `assets/dr-aya-portrait.jpg` (+ WebP 480/800/1000) | White coat, arms crossed | Hero portrait + `og:image` |
| `assets/dr-aya-profile.jpg` (+ WebP variants) | White coat over pink suit, seated | About |
| `assets/dr-aya-injection.jpg` (+ WebP variants) | Injecting a reclining patient | Clinic moments band |
| `assets/gallery/lip|botox|fullface|collagen/` | 9 + 3 + 13 + 3 = 28 before/after composites (+ 204px `thumb-*.webp`) | Results tabs, in that order; opens on Lip Filler |
| `assets/reviews/review-01…11.webp` | 11 real review cards | Reviews carousel |
| `assets/fonts/` | 13 self-hosted subset WOFF2 | Cormorant Garamond, Manrope, El Messiri, IBM Plex Sans Arabic (SIL OFL) |
| `assets/favicon.svg` | Gold-on-plum "A" monogram | Favicon |

Gallery files are pre-made square composites — **do not crop or regenerate**;
show whole. One review image has small missing-glyph boxes from the original
screenshot — not a bug, do not "fix" it. Fonts are self-hosted; there are **no
Google Fonts requests** — do not re-add them. Gallery/review markup lives in
`index.html`; adding/removing an image means updating markup and counters
(HANDOVER §4).

## 5. How it behaves (essentials)

- **Curtain preloader** lifts 1.4 s after load (3.6 s cap), every visit —
  Ali's choice; don't shorten without his word.
- **Hero seal** rotating text stays **English in the Arabic UI too** (isolated
  `lang="en" dir="ltr"`); don't remove the isolation.
- Galleries/reviews: autoplay (5.2 s / 6 s) only while in view, pauses on
  hover/focus/hidden/lightbox/reduced-motion, and must **never move page
  scroll** (see the `mark()` rule in HANDOVER §4). Swipe, keyboard, lightbox.
- Booking treatment options: consultation, hairloss, prp, glow, botox, fillers,
  collagen, fotona, unsure — must match `T.treatments` in `app.js`.
- Bilingual via `data-en`/`data-ar` attributes; Arabic = RTL + feminine address.

## 6. History in brief (full timeline: HANDOVER §3)

- 2026-12-31 — old repo/page zeroed on Ali's order (no backup); new
  zero-dependency code from another agent imported clean (`082274c`) and
  deployed via the existing Cloudflare Pages Git link. Hero-seal fix
  (`e45c8c2`). Performance pass items 1–6 (`c8e3d9f`): self-hosted fonts,
  WebP/srcset photos, gallery thumbs + lazy stage loading, off-screen autoplay
  pause, minified content-hashed build (98 files) + immutable cache.
- 2027-01-01 — copy round (`2868b79`, text only) + wording refinement
  (`a383c00`) + about-title/curtain (`5727936`) + footer developer credit
  replacing the disclaimer (`ae69abe`). Reports fully updated same day.

## 7. Still missing / pending

- Real consultation fee (placeholder in FAQ 5, kept by Ali's decision).
- Ali's on-device check of the latest rounds (his phone is final proof).
- No custom domain yet (`og:image` is absolute to the pages.dev domain).
- Email empty; TikTok/X not provided; performance item 7 not done.

## 8. Checklist after any change

1. `node --check app.js`; `npm run build` succeeds.
2. Both languages, phone + desktop widths: no console errors, no horizontal
   overflow, Arabic RTL, seal English/rotating, curtain intact,
   galleries/reviews/lightbox/booking/FAQ/menu work, links correct, autoplay
   doesn't move scroll.
3. Update `HANDOVER.md` (and this README if owner-facing facts changed) **in
   the same commit**.
4. Push to `main`, wait for Cloudflare deploy, live-verify the actual change
   at https://dr-ayaalsaiem.pages.dev before reporting done.
