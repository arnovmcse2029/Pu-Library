# PU Library Page — Design Analysis

> **Source of Truth**
> Directly verified against the live Figma design file:
> `https://www.figma.com/design/xxnGRRgSGR03JXQdRdYfup/PU-Library-page?node-id=0-1&t=OcHWRK5VUT7adKSs-1`
> Top-level page: `0:1` (`Library Page`)
> Sections:
> - `32:235` (`Libary Web`) → Desktop main frame `32:236` (`LIBARY`, `1440 × 9674`) + separate screen frame `32:884` (`Explore E-Resources`, `1440 × 2236`)
> - `32:1042` (`Libary Mobile`) → Mobile frame `32:1043` (`LIBARY`, `402 × 9360`)

---

## 1. Exact Desktop Section Order (`32:236` — `1440 × 9674`)

| # | Figma Node | `y` Offset | Size | Section |
|---|---|---|---|---|
| 1 | `32:237` (`Group 69`) | `-2` | `1440 × 155` | Top announcement bar (`32:288`) + Main navbar (`32:238`) |
| 2 | `32:289` (`Frame 1707481019`) | `153` | `1440 × 864` | Hero section (concentric lavender rings + 5 fanned photos + pill + headline + subtitle) |
| 3 | `32:436` (`Key Figures`) | `1017` | `1440 × 183` | Stats bar (`#0F0445` with `11px solid #5641E0` top/bottom border) |
| 4 | `32:856` (`Frame 1707481251`) | `1214` | `1440 × 1071` | Library — **Vision & Mission** (`Our Vision`, `Mission`, `Library Objectives`) |
| 5 | `32:776` (`Frame 1707482202`) | `2285` | `1440 × 298` | Quick Search tabs (`Catalogue`, `E-Resources`, `Repository`, `Question Papers`) + Search box |
| 6 | `32:460` (`Frame 17`) | `2583` | `1440 × 671` | Start Here — **Quick access gateways** (4 cards) |
| 7 | `32:512` (`Frame 1707482198`) | `3254` | `1440 × 710` | About / Library network feature card (`A library network built for study and research`) |
| 8 | `32:532` (`Frame 1707482168`) | `3964` | `1440 × 894` | Digital learning — **Digital learning resources** (6 horizontal cards with 57px bottom black photo fade) |
| 9 | `32:696` (`Workshop Info`) | `4858` | `1440 × 670` | Research and Discovery — **Discover scholarly research** |
| 10 | `32:592` (`Frame 1707482109`) | `5528` | `1439 × 848` | Services — **Library services** (3 × 2 grid, 6 cards) |
| 11 | `32:676` (`Workshop Info`) | `6376` | `1439 × 715` | Help — **Student FAQs** (3 items) |
| 12 | `32:728` (`Frame 1707481176`) | `7091` | `1443 × 891` | Library Support — **Get personalised library help** + `Request a callback` card |
| 13 | `32:814` (`Frame 1707480677`) | `7982` | `1440 × 1070` | PU Mirror — **From the Parul University blog** (3 cards + progress track + arrows) |
| 14 | `32:884` (`Explore E-Resources`) | *(separate frame)* | `1440 × 2236` | E-Resources — **Databases and digital resources** (15 cards in 3 × 5 grid; mounted at `#e-resources`) |

> **Footer Confirmation:** Verified in live Figma metadata (`32:236`) that **no footer frame exists** in the design file. Section `32:814` ends at `y = 9052`, followed by `622px` of empty frame canvas. No footer has been invented.

---

## 2. Exact Design Tokens (from Live Figma MCP)

| Token | Value | Figma Source |
|---|---|---|
| Primary Font | **`Figtree`** (400, 500, 600, 700, 800) | `32:502`, `32:538`, `32:436` |
| Deep Navy | `#0F0445` | Top bar, Key Figures, Objectives card, dark sections, primary buttons |
| Stats Bar Border Accent | `#5641E0` (`11px solid`, top & bottom) | `32:436` (`Key Figures`) |
| Brand Gold | `#FFC800` | `Apply Now`, `Open →`, `Submit Now`, stat numbers, tag pills |
| Brand Gradient | `linear-gradient(90deg, #B53C72 0%, #5641E0 100%)` | Gradient headings & card borders (`32:502`, `32:538`, `32:565`) |
| Card Body Muted Text | `#5A6472` | `32:544`, `32:571`, `32:580`, `32:589` |
| Vision Card Lavender | `#D5D0E9` | `32:863` |
| FAQ / Vision Bg | `#F5F5F7` | Soft neutral section tint |
| Digital Card Photo Fade | `linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000000 100%)` (`57px` height) | `32:540`, `32:567`, `32:576`, `32:585` |

---

## 3. Complete Card Inventories Verified in Figma

### Quick Access Gateways (`32:465` — 4 cards)
1. **Search Library Catalogue** — `Find books and periodicals in the WEBOPAC across 19 Parul University libraries.`
2. **Explore E-Resources** — `IEEE, Scopus, Web of Science, EBSCO and open access journals, on and off campus.`
3. **Access Research Repository** — `Theses, dissertations and faculty publications in the DSpace repository.`
4. **Find Question Papers** (`32:502`) — `Previous-year question papers by course, subject and year.` *(Icon: `assets/pullo-file-question.svg`)*

### Digital Learning Resources (`32:537` — 6 cards)
1. **E-Books** (`32:538`) — `730 e-books across disciplines.` *(Image: `assets/ebooks-card.jpg`, downloaded from Figma & resized from 4096×2732 PNG → 774×516 JPEG)*
2. **E-Journals** (`32:547`) — `30,186 e-journals through subscribed platforms.`
3. **Academic Databases** (`32:556`) — `IEEE, Scopus, Web of Science, EBSCO and more.`
4. **Research Publications** (`32:565`) — `Theses and faculty work in the repository.`
5. **Open Access** (`32:574`) — `DOAJ, NPTEL, NDLI and the institutional repository.`
6. **Question Papers** (`32:583`) — `Previous-year papers by course and year.`

---

## 4. Source-Data Discrepancies Preserved from Figma (Flagged for Designer)

1. **Digital Learning Cards 5 & 6 (`Open Access`, `Question Papers`) image**: In Figma, both nodes (`32:575` and `32:584`) reference the same portrait headshot (`cfb6f69d835e5cd6.png`), likely a leftover placeholder. Downloaded into `assets/open-access-papers-card.png` and faithfully used as designed — swap once final library imagery is selected in Figma.
2. **E-Books & E-Journals counts**: Key Figures / Research banner show `3,215` E-Books and `30,121` E-Journals, while Digital Learning cards show `730 e-books` and `30,186 e-journals`.
3. **Desktop vs. Mobile `SOUL` version**: Support bullet says `SOUL 2.0` in desktop node `32:734` and `SOUL 3.0` in mobile node `32:1509` (implemented as `SOUL 3.0` for consistency with the rest of the page).
4. **E-Resources card tags/copy**: `Manupatra` shows `Engineering` tag, `PU iDiscover` shows IEEE copy, and open-access items (`Institutional Repository`, `NPTEL`, `DOAJ`, `SWAYAM`) show `Subscribed` tags — all preserved verbatim from `32:884`.
