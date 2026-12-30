# Parul University Libraries — Figma to HTML/CSS/JS

Exact reproduction of the Parul University Libraries Figma design (`PU-Library-page`) using pure **HTML5**, **CSS3**, and **Vanilla JavaScript** (zero frameworks).

## Project Structure

```text
.
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   └── script.js
├── LOGOS/                # Original untouched assets
├── LOOKS/                # Original untouched Figma screenshots
├── assets/               # Missing assets downloaded from live Figma MCP
├── docs/
│   ├── design-analysis.md
│   └── asset-mapping.md
└── README.md
```

## Live Figma Sync Details

- Verified against Figma file `xxnGRRgSGR03JXQdRdYfup` (`Library Page`, node `0:1`).
- Uses exact Figma font (`Figtree`), brand gradient (`#B53C72` → `#5641E0`), Key Figures `11px solid #5641E0` top/bottom border, exact desktop section order (`Vision & Mission` directly below `Key Figures`), all **4** Quick Access Gateway cards, and all **6** Digital Learning Resources cards with the `57px` bottom black photo fade.
- Confirmed directly in Figma metadata that no footer frame exists below `PU Mirror`.
- Original `LOGOS/` and `LOOKS/` files remain completely untouched; `LOGOS/Vector (3).png` opacity is restored via inline SVG `<feComponentTransfer>`.
- See [docs/design-analysis.md](docs/design-analysis.md) and [docs/asset-mapping.md](docs/asset-mapping.md) for full details and flagged Figma discrepancies.

## Running Locally

Open `index.html` directly in a browser, or serve locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
