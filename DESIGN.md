# Design

The one design source for this site. "Approved" marks a decision by the owner. Everything else describes the draft on the branch `site-2026` and can still change.

## What the site is for

The renders are the reason the site exists. Everything else gives them room, says who made them, and stays quiet. (Approved, 20 December 2026.)

## Approved (20 December 2026)

- Direction "Gallery first": the dark page, the square grid and the red-orange mark stay. One line says who the owner is. Each tile shows title, role and year. Project pages are short case pages. The display font stays in the name only.
- A picture never appears below its own quality. It is never shown larger than its own pixels.
- Placeholders stand in for anything that loads.
- Tasteful, modern motion across the site.
- The contact form must really reach the owner.
- GitHub Pages builds the pages with Jekyll. Project addresses name the project, and the old addresses forward.
- Public pages use general wording for military service: no state, no unit.

## Look

| Part | Value |
| --- | --- |
| Page, bar | `#171616`, `#0d0c0c` |
| Surfaces | `#211f1f`, `#2d2a2a`: lighter means higher (COL-09) |
| Text tiers | `#e8e4e1`, `#b8b1ac`, `#9b948f` (TYP-01, COL-07) |
| Accent | `#e74c32` for the mark, the current page and the one main action. `#ff8266` for links in text (COL-03, COL-08) |
| Type | Afacad Flux for everything. Monoton, in small capitals, for the name in the bar |
| Running text | 18 px or more, left-aligned, at most 65 characters to a line (TYP-06) |
| Targets | At least 44 px, buttons 48 px, form fields 56 px (BTN-03, FRM-04) |
| Corners | Tiles 14 px, pictures and controls 10 px |

## Pictures

- `tools/images.mjs` makes every web copy from the originals, which are archived outside this repository. It compares each full-size copy with its original.
- AVIF at 480, 800, 1280 and 1920 px, plus one copy with every original pixel. One WebP for old browsers.
- `css/caps.css` holds each picture's largest size, for ordinary and for sharp screens.
- The viewer shows a picture fitted to the window or at its own pixels, never larger.
- Renders keep their true brightness (COL-10).

## Motion

Each motion has one purpose, uses `transform` and `opacity`, and goes away under the reduced-motion setting (MOT-05, MOT-18).

| Motion | Purpose |
| --- | --- |
| Tile to project page | The picture travels from the tile to its place on the page, so that the visitor keeps their bearings |
| Key light on a tile | A warm light follows the pointer, as a light does in a 3D scene, and shows which tile will open |
| Final and clay divider | The visitor wipes between the finished render and the clay render. It moves once by itself, to show that it can |
| Pictures arriving | A small rise while scrolling. The picture stays visible throughout |
| Tiles, buttons | A 4 px lift on hover, a small press on click (MOT-14, MOT-19) |

## UI rules

Rules: `ui-rules.md`, version 2.

### Sections

| Verdict | Sections |
| --- | --- |
| Apply | JDG, LAY, HIE, TYP, ICO, COL, OPT, BTN, FRM, NAV, LOD, ERR, FBK, MOT, ACC, HON |
| Adapt | DEP (flat galleries, raised tiles), RAD (picture corners, no nested cards), LST (galleries, resume entries), DAT (date ranges), MNU (no menu: four visible links), DLG (the picture viewer is a full-window dialog), DSP (figures on the Resume page), EMP (a Contact page without a form), EFF (finding work, reaching the owner) |
| Do not apply: the site has none of these | SEL, TAB, FLT, SRC, UPL, ONB, SET, COM, CHT |

