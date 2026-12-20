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

- Logo, stand-in for now: the owner's drawing `concepts/logo-concept-1.png`, unchanged, at every size. `tools/logo.mjs` makes the sizes.

## Look

| Part | Value |
| --- | --- |
| Page, bar | `#171616`, `#0d0c0c` |
| Surfaces | `#211f1f`, `#2d2a2a`: lighter means higher (COL-09) |
| Text tiers | `#e8e4e1`, `#b8b1ac`, `#9b948f` (TYP-01, COL-07) |
| Accent | `#e74c32` for the current page and the one main action. `#ff8266` for links in text (COL-03, COL-08) |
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
| Final and clay divider | The visitor wipes between the finished render and the clay render. It moves once by itself, to show that it can. It stands right under the hero picture, with both sides labeled |
| Pictures arriving | A small rise while scrolling, at full brightness |
| Tiles, buttons | A 4 px lift on hover, a small press on click (MOT-14, MOT-19) |

## UI rules

UI rules check: version 2 · SHA-256 1736b3943d4d1c9392322dbdd6e57224c28ad9121914cda0c29482e06dd89c17 · 20 December 2026

Checked by Claude, with one independent check and one follow-up by Codex (`gpt-6.3-astra`). The check is incomplete while the waiting checks below are open.

### Sections

| Verdict | Sections |
| --- | --- |
| Apply | JDG, LAY, HIE, TYP, ICO, COL, OPT, BTN, FRM, NAV, LOD, ERR, FBK, MOT, ACC, HON |
| Adapt | DEP (flat galleries, raised tiles), RAD (picture corners, no nested cards), LST (galleries, resume entries), DAT (date ranges), MNU (no menu: four visible links), DLG (the picture viewer is a full-window dialog), DSP (figures on the Resume page), EMP (a Contact page without a form), EFF (finding work, reaching the owner) |
| Do not apply: the site has none of these | SEL, TAB, FLT, SRC, UPL, ONB, SET, COM, CHT |

### Open list

| Rule | Place | State |
| --- | --- | --- |
| EFF-01 | Contact form | Built. Waits for the owner's key. Without it, the page shows links only |
| HON, text | KP9 and SRS99D | Title and text give different years. The owner decides |
| LST-01 | Ship Weapons, Environments | No introduction. The owner writes a few sentences |
| BTN-01 | THAAD videos | "Part 1" and "part 2" do not say what each shows |
| LOD-04 | Pictures | A slow picture has no time limit of its own. The browser ends the wait |
| ICO, logo | Bar and browser tab | The logo's thin lines fade on ordinary screens. A heavier small version is proposed |

### Waiting checks

- A real message from the contact form.
- VoiceOver, a real phone, Safari and Firefox.
- The site at its real address, after the push.

### Exceptions

None.
