# Complete UI & Frontend Audit Report — PU Library Website

**Project:** Parul University Libraries (`index.html`, `css/style.css`, `css/responsive.css`, `js/script.js`)  
**Audit Mode:** Read-Only Inspection (No project files modified)  
**Date:** 2026-12-31  

> [!IMPORTANT]
> **Live Browser & Viewport Testing Status — NOT TESTED**  
> Automated Chrome DevTools testing across the 10 target viewports (`1920×1080` down to `320×640`), live DOM overflow measurements (`scrollWidth > innerWidth`), screenshot capture, and live click/console verification could **not** be executed because Chrome remote debugging is not enabled on this machine (`Could not find DevToolsActivePort for chrome at C:\Users\asus\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`).  
> All findings below are derived from a line-by-line static inspection of `index.html`, `css/style.css`, `css/responsive.css`, `js/script.js`, `docs/design-analysis.md`, and the asset directories (`LOGOS/`, `assets/`).

---

## Executive Summary

- **Overall Frontend Quality Assessment:** Visually faithful to the Figma layout with clean semantic HTML, explicit image dimensions, and solid mobile/tablet breakpoint structure. However, the site is currently a **static prototype**: 18 primary action buttons/links do nothing when clicked, the callback form has no backend endpoint, Quick Search only filters E-Resources cards locally, several header links point to unrelated page anchors, and `.hero__card--4` has a fixed-height CSS override that clips on tablet/mobile.
- **Total Issues Found:** **17**
  - **Critical:** 3
  - **High Priority:** 5
  - **Medium Priority:** 5
  - **Low Priority:** 4

---

## 1. Critical Issues

### 1.1 18 Primary Action Buttons & Links Do Nothing When Clicked
- **Severity:** Critical
- **Section / Component:** About Network (`#about-network`), Research & Discovery (`#research`), PU Mirror Blog (`#blog`), E-Resources Directory (`#e-resources`)
- **Files & Lines:**
  - `index.html` L381: `<a href="#vision-mission" class="feature-card__link">Read the official library page ↗</a>`
  - `index.html` L504: `<button type="button" class="btn-outline">Launch DSpace</button>`
  - `index.html` L723, L735, L747: `<a href="#blog" class="blog-card__link">Read on the blog →</a>` (3 cards)
  - `index.html` L788, L798, L808, L818, L828, L837, L847, L857, L867, L877, L887, L897, L907, L917, L927: All 15 `<button type="button" class="btn-navy-pill">Access resource →</button>` buttons
- **Steps to Reproduce:** Click any "Access resource →" button in `#e-resources`, "Launch DSpace" in `#research`, "Read on the blog →" in `#blog`, or "Read the official library page ↗" in `#about-network`.
- **Expected Behavior:** Each button/link should open the corresponding database, DSpace repository, blog article, or official Parul University library URL.
- **Actual Behavior:** The `<button>` elements have no `onclick` or JS event listeners and do nothing; the `<a>` elements jump back to `#blog` or `#vision-mission`.
- **Recommended Solution:** Replace placeholder buttons with `<a href="..." target="_blank" rel="noopener noreferrer">` pointing to the verified Parul University library, DSpace, blog, and database URLs.

### 1.2 Callback Form Has No Backend Submission Endpoint
- **Severity:** Critical
- **Section / Component:** Library Support (`#support` → `#callbackForm`)
- **Files & Lines:** `index.html` L663–700, `js/script.js` L237–293
- **Steps to Reproduce:** Fill in valid Name, Phone, and Email in `#callbackForm` and click "Submit Now".
- **Expected Behavior:** The callback request should be transmitted to a backend API/email service and persist the user's inquiry.
- **Actual Behavior:** `js/script.js` prevents default submission, displays `"Your callback request has been validated locally (no backend endpoint is connected)."`, and resets the form without sending any data.
- **Recommended Solution:** Connect `#callbackForm` to a backend endpoint or form-handling service (with loading/error states).

### 1.3 Quick Search Cannot Query Catalogue, Repository, or Question Papers
- **Severity:** Critical
- **Section / Component:** Quick Search (`#quick-search`)
- **Files & Lines:** `index.html` L276–306, `js/script.js` L155–196
- **Steps to Reproduce:** Select the `Catalogue`, `Repository`, or `Question Papers` tab, type a book title or subject (e.g., `"Thermodynamics"`), and click "Search".
- **Expected Behavior:** Searching on `Catalogue` should query WEBOPAC/SOUL 3.0; `Repository` should query DSpace; `Question Papers` should query the papers archive.
- **Actual Behavior:** `js/script.js` only runs `filterEresources(query)` against the 15 DOM cards in `#e-resources`. Non-matching queries show `"External <tab> destination URL was not provided in Figma exports."`
- **Recommended Solution:** Wire each tab's search submit handler to its actual external search URL or query endpoint.

---

## 2. High Priority Issues

### 2.1 Topbar & Header Navigation Links Point to Unrelated Library Anchors
- **Severity:** High
- **Section / Component:** Top Announcement Bar & Main Header (`<header class="site-header">`)
- **Files & Lines:** `index.html` L70–75 (`Alumni` → `#blog`, `Careers` → `#services`, `Contact Us` → `#support`, `Apply Now` → `#support`), L113–117 (`Internationalization` → `#research`, `Placements` → `#services`, `About Us` → `#vision-mission`).
- **Steps to Reproduce:** Click "Apply Now", "Placements", "Internationalization", or "Careers" in the header.
- **Expected Behavior:** Links should navigate to their corresponding Parul University portal pages.
- **Actual Behavior:** They scroll to unrelated sections within the library page.
- **Recommended Solution:** Update `href` values to the official Parul University URLs for admissions, alumni, careers, internationalization, and placements.

### 2.2 Hero Card 4 (`LOGOS/Vector.jpg`) Fixed Height Clips on Tablet & Mobile
- **Severity:** High
- **Section / Component:** Hero Gallery (`.hero__card--4`)
- **Affected Screen Sizes:** `1024×768`, `768×1024`, `430×932`, `390×844`, `375×812`, `320×640`
- **Files & Lines:** `css/style.css` L739–760 (`height: 345px`), `css/responsive.css` L11–13 (`height: 315px`), L36–38 (`height: 280px`), L257–262 (`width: 43%`).
- **Steps to Reproduce:** Resize viewport to `<= 640px` (where `.hero__fan` is `180px` tall, or `150px` at `<= 375px`).
- **Expected Behavior:** Card 4 should scale proportionally with `.hero__fan` alongside Card 2 and Card 3.
- **Actual Behavior:** `.hero__card--4` retains `height: 280px` from the `1120px` media query, exceeding `.hero__fan`'s `180px`/`150px` height and causing `.hero__gallery` (`overflow: hidden`) to clip the top of Card 4.
- **Recommended Solution:** Replace fixed `height` on `.hero__card--4` with `aspect-ratio: 364 / 373` (or explicit responsive heights at `1024px`, `820px`, `640px`, and `375px`).

### 2.3 Hero Card 3 Top Rounded Corners Clip at `1024px` and `768px`
- **Severity:** High
- **Section / Component:** Hero Gallery (`.hero__fan` / `.hero__card--3`)
- **Affected Screen Sizes:** `1024×768`, `768×1024`
- **Files & Lines:** `css/responsive.css` L81–83 (`.hero__fan { height: 255px }`), L149–151 (`.hero__fan { height: 215px }`).
- **Steps to Reproduce:** View the hero section at `1024px` or `768px` width.
- **Expected Behavior:** Card 3 (`LOGOS/Vector.png`, `332×429`) should fit inside `.hero__fan` with its rounded top corners visible.
- **Actual Behavior:** At `1024px` width, `27.5%` = `281px` wide (`363px` tall), which exceeds `255px` and clips the top of Card 3 inside `.hero__gallery`.
- **Recommended Solution:** Increase `.hero__fan` height at `1024px` (`~360px`) and `820px` (`~280px`) or adjust `.hero__card--3` width/bottom offset.

### 2.4 No Site Footer Below `#e-resources`
- **Severity:** High
- **Section / Component:** Page Bottom (`index.html` after L931)
- **Files & Lines:** `index.html` L928–936, `docs/design-analysis.md` L27.
- **Expected Behavior:** Standard institutional footer with library hours, copyright, social links, and a back-to-top link.
- **Actual Behavior:** The page ends abruptly after the last E-Resources card (`SWAYAM`) because no footer frame existed in the source Figma file.
- **Recommended Solution:** Design and add a Parul University Libraries footer below `#e-resources` (pending user approval).

### 2.5 Source-Data Copy, Tagging, and Placeholder Image Discrepancies from Figma
- **Severity:** High
- **Section / Component:** Key Figures, Digital Learning, Research Banner, E-Resources
- **Files & Lines:**
  - `index.html` L845–846: `Manupatra` (Indian legal database) is tagged `Engineering`.
  - `index.html` L875: `PU iDiscover` description duplicates `IEEE (IEL)` copy (`"Full-text IEEE journals, transactions and conference papers..."`).
  - `index.html` L884, L894, L914, L924: Open-access platforms (`Institutional Repository`, `NPTEL`, `DOAJ`, `SWAYAM`) are tagged `Subscribed`.
  - `index.html` L223–227 vs. L411 & L421: `E-Books` shows `3,215` in Key Figures/Research vs. `730` in Digital Learning; `E-Journals` shows `30,121` vs. `30,186`.
  - `index.html` L449 & L459: Digital Learning cards 5 & 6 (`Open Access` and `Question Papers`) both use `assets/open-access-papers-card.png` (a portrait headshot placeholder).
- **Recommended Solution:** Confirm corrected copy, tags, counts, and imagery with the content/design team.

---

## 3. Medium Priority Issues

### 3.1 Empty `.search-tab:hover {}` CSS Ruleset
- **Severity:** Medium
- **Section / Component:** Quick Search Tabs
- **File & Line:** `css/style.css` L870–871
- **Actual Behavior:** Empty CSS rule left behind after animation removal; provides no hover feedback on inactive tabs.
- **Recommended Solution:** Remove the empty rule or add a subtle background tint on `:hover`.

### 3.2 Missing `:focus-visible` Styles on Buttons, Tabs, and Accordions
- **Severity:** Medium
- **Section / Component:** Global Interactive Controls
- **Files & Lines:** `css/style.css` (global)
- **Actual Behavior:** Inputs define `:focus` styles (`outline: none` + border color), but buttons (`.btn-gold`, `.btn-navy-pill`, `.search-tab`, `.faq-item__trigger`, `.blog-arrow`, `.hamburger`) rely on browser defaults without a consistent high-contrast `:focus-visible` ring.
- **Recommended Solution:** Add a `:focus-visible` outline rule (`2px solid #5641E0; outline-offset: 2px;`) for keyboard accessibility.

### 3.3 Blog Carousel Arrows Do Not Visually Slide on Desktop
- **Severity:** Medium
- **Section / Component:** PU Mirror Blog (`#blog`)
- **Files & Lines:** `index.html` L711–763, `css/style.css` L1630–1635, `js/script.js` L298–320
- **Actual Behavior:** On desktop (`> 1024px`), `.blog-grid` displays all 3 cards in a static 3-column grid (`scrollWidth <= clientWidth`), so clicking `#blogPrev`/`#blogNext` only moves the progress bar and active shadow without sliding cards.
- **Recommended Solution:** Either hide `.blog-controls` when all 3 cards are visible (`> 1024px`) or add more blog cards / horizontal scroll behavior on desktop.

### 3.4 Unoptimized Large PNG Assets & Unused Duplicate Files
- **Severity:** Medium
- **Section / Component:** `LOGOS/` directory
- **Files:** `LOGOS/Rectangle 571.png` (545 KB), `LOGOS/Vector.png` (261 KB), `LOGOS/Rectangle 308.png` (253 KB), `LOGOS/Frame 1707481261 (1).png` (250 KB), plus unused duplicates `LOGOS/Rectangle 571 (1).png` (545 KB) and `LOGOS/Vector (1).jpg` (159 KB).
- **Recommended Solution:** Compress large hero/card PNGs to WebP/optimized JPEG and remove unused duplicate files once approved.

### 3.5 Dropdown Menus Lack Arrow-Key & Focus-Out Keyboard Handling
- **Severity:** Medium
- **Section / Component:** Topbar & Header Dropdowns
- **File & Lines:** `js/script.js` L9–46
- **Actual Behavior:** Dropdowns use `role="menu"` / `role="menuitem"` but only handle click and `Escape`, not `ArrowDown`/`ArrowUp` navigation or closing when focus tabs past the last menu item.
- **Recommended Solution:** Add `ArrowDown`/`ArrowUp` and `focusout` keyboard handlers or use standard disclosure buttons without `role="menu"`.

---

## 4. Low Priority Issues

### 4.1 Redundant `@media (prefers-reduced-motion: reduce)` Block
- **Severity:** Low
- **File & Line:** `css/style.css` L1844–1855
- **Actual Behavior:** Since all animations and transitions were removed, this media query is now redundant.

### 4.2 Residual 350ms `setTimeout` on Gateway Tab Links
- **Severity:** Low
- **File & Line:** `js/script.js` L124–126
- **Actual Behavior:** Clicking `[data-select-tab]` waits 350ms before focusing `#quickSearchInput` even though smooth scrolling was removed.

### 4.3 Missing Favicon and Open Graph Metadata
- **Severity:** Low
- **File & Line:** `index.html` L1–12
- **Actual Behavior:** No `<link rel="icon">` or `<meta property="og:*">` tags are present in `<head>`.

### 4.4 Stats Bar Label Wrapping on Tablet/Mobile
- **Severity:** Low
- **File & Lines:** `index.html` L201, `css/responsive.css` L86–94
- **Actual Behavior:** `Print Journals (National & International)` wraps onto extra lines in narrower 2-column/3-column grids compared to single-line labels (`Books`, `E-Journals`, `E-Books`).

---

## 5. Passed Checks & Unverified Live Checks

### Passed (Verified via Static Code & Asset Inspection)
- **Asset Path Integrity:** All 21 `<img>` `src` paths in `index.html` exist on disk in `LOGOS/` and `assets/`.
- **Image Accessibility & CLS Prevention:** Every `<img>` has an `alt` attribute (descriptive for content images, `alt=""` for decorative icons) and explicit `width`/`height` attributes.
- **Form Labeling & Live Regions:** All inputs (`#quickSearchInput`, `#cbName`, `#cbPhone`, `#cbEmail`, `#cbTopic`, `#cbMessage`, `#cbConsent`) have paired `<label>` elements, and status/error containers use `aria-live="polite"`.
- **Semantic Landmarks & ARIA Wiring:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` landmarks and `aria-expanded` / `aria-controls` / `aria-selected` attributes are properly structured and updated in `js/script.js`.
- **Animation Removal:** Confirmed zero active CSS `transition`, `@keyframes`, or `behavior: "smooth"` calls remain.

### NOT TESTED (Requires Live Chrome Remote Debugging)
- **Viewport Overflow & Visual Rendering** at `1920×1080`, `1440×900`, `1366×768`, `1280×720`, `1024×768`, `768×1024`, `430×932`, `390×844`, `375×812`, `320×640` — **NOT TESTED** (`DevToolsActivePort` unavailable).
- **Live Browser Console Errors, Network 404s, & Reload Behavior** — **NOT TESTED** (`DevToolsActivePort` unavailable).
- **Live Interactive Click/Focus Testing** (dropdowns, mobile drawer, search filtering, FAQ accordions, callback validation, blog carousel) — **NOT TESTED** (`DevToolsActivePort` unavailable).
