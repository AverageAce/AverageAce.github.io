# Design

The one design source for this site. "Approved" marks a decision by the owner. Everything else describes the draft on the branch `site-2026` and can still change.

## What the site is for

The renders are the reason the site exists. Everything else gives them room, says who made them, and stays quiet. (Approved, 20 December 2026.)

## Approved (20 December 2026)

- Direction "Gallery first": the dark page, the square grid and the red-orange mark stay. One line says who the owner is. Each tile shows title, role and year. Project pages are short case pages.
- A picture never appears below its own quality. It is never shown larger than its own pixels.
- Placeholders stand in for anything that loads.
- Tasteful, modern motion across the site.
- The contact form must really reach the owner.
- GitHub Pages builds the pages with Jekyll. Project addresses name the project, and the old addresses forward.
- Public pages use general wording for military service: no state, no unit.

- The logo and the lettering of the name both change: an improved version of the old ones, or new ones.

## Approved (20 December 2026, draft answers)

- The draft replaces the 2024 site, and keeps being refined: the owner found it still basic.
- The logo starts from the owner's four signs (cube, headset, code, helmet), redrawn. Which redrawing is open in round 2.
- More motion, from creative options. The pointer light on tiles is removed: it distracted and covered the pictures.
- The contact form uses Web3Forms with the owner's key.
- KP9 is from 2022–2023 and the SRS99D rifle from 2022. Ship Weapons is from 2016–2017 (the owner's text).
- The owner wrote the introductions to Ship Weapons and Environments.
- The words on the pages get an edit pass, in the voice of the new headline.
- New typefaces: professional, clean and uncommon, with a distinct face allowed for the name and page titles. The site follows the UI rules.
- The history cleanup also removes the old About and KP9 texts.

## Approved (20 December 2026, round 2)

- Type "Engineered": Hubot Sans for the name and titles, Mona Sans for reading, Martian Mono for labels. All three are served from the site. Replaced on 21 December 2026 by IBM Plex (fonts round, below).
- The logo is redesigned in a separate conversation. The half-render cube stays until that logo is chosen.
- All five motions: render buckets, selection corners, changing hats, frame counter, depth on scroll.
- Headline: "Worlds, machines, and the interfaces that run them. I change hats often, and effort never."
- Codex checks the built result against the UI rules, once.
- The contact form works: the owner's first real message arrived.

## Approved (21 December 2026, logo)

- Mark "C2": four red-orange keys (#e74c32) in a 2 × 2 grid with a cube, a headset, code brackets in an outlined key, and a high-cut helmet. Files and rules: `_Resume/work/site/logo/final/` and its `DECISION.md`.
- Browser tab: the four keys without symbols (`img/icon.svg`, `img/favicon-32.png`). Home-screen icon: the full mark (`img/icon-180.png`).
- The changing-hats motion flashes each key near-white in turn. This approved look animates `color`, not transform or opacity (MOT-06): it is four small shapes and never changes layout.
- The cube, code and cap symbols come from Phosphor Icons, the headset from Tabler Icons, both MIT. Their license texts are in `licenses/`.

## Approved (21 December 2026, round 3)

- New About text (with the owner's own hobbies line), new first lines on Contact and the missing page, two dated details fixed in the THAAD and KP9 texts.
- The headline's two sentences stand as two statements, one under the other.
- The line about the owner sits right on top of the resume button. The button is as wide as that line, with the tiles' selection corners and a moving arrow.
- On phones, a project's first picture comes before its facts.
- No zoom on tile pictures; the corners mark the tile.
- A picture that takes over 20 seconds says so and offers a retry; one whose AVIF copy fails loads its WebP copy.
- The hats play on the first page of a visit, and when the pointer rests on the logo.
- The name in the bar is set in Saira Bold (width 87.5), as in the logo files, served as a font (99 KB; since 21 December cut to the letters A–Z at that weight and width, 4 KB, same look).
- Home, About, Resume, Contact and the missing page share the logo card as their link picture. Project pages keep their own first picture.
- No visible credit for the logo's symbols; the license texts stay in `licenses/`.

## Approved (21 December 2026, Figma round)

The owner offered five Figma files. Claude and Codex (`gpt-6.3-astra`) assessed them separately; the owner chose on the Figma work page.

- Chosen: Ballast, Training, a selection of widgets, the radio displays, the Special Forces logo animation (with the motion graphics in `_Resume/work/motion-graphics`) and the zeroing target. Both models advised against the radio displays and the insignia animation; the owner chose them anyway. Left out: the drone-team shirt art and the pin-up art.
- Where: a second shelf on Home, "Interfaces and graphics", under the renders, two rows of three at 1000 px and up; Ballast first. A quiet "See interface work" button next to the resume button jumps to it. The menu is unchanged. Each piece is a project page with `part_of: "interfaces"`, so the render shelf still counts 8 and each shelf numbers and cycles its own projects.
- Pictures: exported from Figma at 3x (radio at 4x, title cards and the target at 1x), one phone screen tall, in rows of three; no device frames. Lead pictures compose three screens on the site's dark ground at 4:3. Sample data: Ballast's and Training's figures are invented in the files; on copies on a "Portfolio · sample data" page in Scratchpad, Claude also replaced the widget agenda entries, the fitness-test date and record score. The originals are untouched.
- Films: the three clips play from the site (`/film/`, metadata stripped, faststart), with controls, no autoplay and a poster; `media-src 'self'` added to the content security policy.
- Words: drafts by Claude from the owner's facts and case studies, within the owner's "must not say" lists; the owner accepted them as drafted and gave the remaining facts (interface pages, 22 December 2026). Codex reviewed the built pages; its clear fixes are in (no "my unit" beside the insignia, no full dates above the Training countdown, invented-data captions, films three-up from 1000 px with a retry, a breadcrumb to the shelf).
- Still to come: the forecast widgets, once the owner changes their "Fort Washington" label in Figma (SF Mono, which the Figma connection cannot load).
- Fixed with the owner's yes (22 December 2026): picture frames get their hairline back; `all:unset` on `.frame` had cleared the round 6 edge.

## Approved (22 December 2026): Resume page layout

The owner found the Resume page too plain beside the other pages and offered five print resume examples. Claude and Codex (`gpt-6.3-astra`) assessed them separately; three layouts were drawn on the real page and the owner chose the sidebar.

- Header: the project pages' facts brief (Role, Based, Now) with corner brackets and a readout (roles, first year, linked projects), then the PDF and LinkedIn buttons.
- A sidebar panel (skills as grouped tags, no ratings; education and certifications) on the left from 1100 px; below that it follows the jobs. It does not stay in view: it is taller than a laptop screen, so a sticky panel would hide its end.
- Jobs on a rail, dates in Plex Mono on the left, role and employer on separate lines. Each job's marker is the logo hat it wore: headset (Palantir), cube (Torch, Impeller), code (CFD, Agile Defense), helmet (Army National Guard). The current jobs' dates are in the accent.
- Jobs with work on the site link to it with a small picture: Torch to the THAAD Skills Trainer, Impeller to In the Black, SCAD to Deep Siege.
- A few results in bold, on the site only (the owner's yes); each phrase is the resume's own words, listed in `resume-page.py`. The PDF keeps even text.
- The text column stays at 66ch (TYP-06).

## Approved (21 December 2026): Resume page

- The text column is limited to 66ch (full lines of about 75 to 83 letters, TYP-06), and the label and text columns sit centred under the section dividers, with equal room left and right (136 px each at 1440 px). Asked for by the owner, who named the Resume page as the hardest to read. Long job titles wrap normally, not balanced.
- The page and its PDF are rebuilt from the public resume of 21 December (`resume-page.py`), with the lead designer line.

## Approved (21 December 2026, fonts round)

The owner found the Engineered fonts hard to read and out of keeping with the site. Claude and Codex (`gpt-6.3-astra`) each studied the type on their own, then the real pages were set in five options; the owner chose option 3.

- IBM Plex Sans for titles, reading text, menu and labels; IBM Plex Mono for numbers and readouts (tile numbers, readout lines, the frame counter, the viewer's picture line). The name stays Saira Bold at 87.5% width, as in the logo files.
- Titles 600, tracking −.02em, normal width. Tile titles and the resume button 600. Menu 500, current page 600. Labels 500 at 13 px, tracking .005em. Readouts in Plex Mono 400 at 13 px, tracking .01em.
- Letter heights evened out with `font-size-adjust`: reading text .525 (today's Mona Sans, so sizes read as before), labels .54, readouts .56.
- Fonts: 64 KB in all (Plex Sans variable 46 KB, Plex Mono 15 KB, the name 4 KB), down from 160 KB. The old font files are in the git history.
- The owner also named the reading text, and the whole Resume page, as what read worst.

## Requested (21 December 2026): How I built this site

- Its own page, `/how-i-built-this`, linked from the end of About and from the footer. It tells the story with pictures: the 2024 site written by hand for CS50x (Bootstrap, 16 pages, live 20 November 2024), then the 2026 rebuild with AI agents (Claude Code building, Codex as a second opinion), round by round. The words are a draft for the owner to edit.
- Pictures: screenshots of the 2024 site and of Home at five commits of the rebuild, 1280 × 800 on a 2x screen. Originals in `_Resume/work/site/history`; web copies in `img/built/`, made the way `tools/images.mjs` makes every picture.
- A then-and-now table measured on the real pages: Home downloads 5.00 MB on opening in 2024 and 1.13 MB now (1440 × 900, 2x screen, nothing cached; measured again 22 December 2026).

## Approved (21 December 2026, round 7)

From the Awwwards portfolio study (notes in `_Resume/work/site/research/`), with Codex's own study.

- First screen: one render across the full width, at true brightness, with a small chip naming its project; it links to the project. The headline, the line about the owner and the resume button follow under it. Lead render: the Hyperion hangar (In the Black). The owner compared the SRS99D and KP9 renders there (2048 px wide, so narrower than a sharp-screen window; shown with the page around them, their background extended, or stretched) and kept the hangar (21 December 2026). The preview switch is removed; it is in commit `4d38a93`.
- Sliding sheet: the rest of the home page is a sheet with a lit top edge and rounded top corners that slides over the pinned render, which steps back to 94% (MOT-21). Under reduced motion the render scrolls away like the rest of the page.
- Words (the owner's own line, 21 December 2026): "I’m Casey, thanks for visiting. I’m a multi-disciplinary technical artist currently building mixed reality interfaces in Unity and C# near Washington, DC." The gallery: "Selected renders, 2014 to 2023 · 8 projects".
- Signature, named views: renders from one camera share one frame, switched with labelled buttons; the orange selection corners slide to the chosen one (MOT-08). KUSA KP9 and the SRS99D: Compare, Final, Clay over the approved divider. SRS99D: Tan, Gray, Silver. Each view has its own address (`#view-gray`, and `#view-final` and `#view-clay` for the divider); a view not yet chosen loads only when chosen, over its own placeholder, with the same retry and WebP fallback as every picture. The divider stays directly under the first picture; the named views follow it.
- Interface details: a project's facts sit inside faint corner brackets, with one readout line under them (project number, picture count, views). Orange corners stay for what is selected.
- The grid stays (round 4). No live 3D viewer: the owner's source models may be lost.
- Project pages: chapter links when a project has three or more groups, each group with its own address; the next project shows its picture, role and years, and its picture travels into the next page; film links name the film and its length.
- Fixes: one-column phone tiles (under 560 px) show the whole render, uncropped; from 560 px the round 4 crop (4:3) stays. The viewer loads a size that fits first, over a picture-shaped placeholder, and never draws a copy wider than its own pixels; "Actual pixels" loads the original first and changes size only once it is here.
- Details: each picture in the viewer has its own address (`#picture-16`, also an id on the page without JavaScript); one viewing is one step in the browser's history, so Back or Close returns to the page as it was; "How I built this site", folded, at the end of About (its words are a draft for the owner); the owner's local time in the footer; counts in headings.


- Drop shadows: a tile in reach (pointer or keyboard) lifts 3 px with its corners, on a small shadow that fades in inside the gap and never falls on the next render or a caption. The one main button of each page has a lit top and a soft glow in its own red-orange (COL-11).
- Inner shadows: a light hairline just outside every picture, brightest on top, which never covers a pixel of a render (COL-10). Form fields are recessed: a little darker than the page and shaded from the top; a field waiting while a message is sent keeps its own look.
- The resume sits on one panel, the next surface up (#211f1f), with a hairline and a lit top, and no shadow (COL-09).
- Checked by Codex (`gpt-6.3-astra`) before the fixes: it would have used no shadows at all. Its findings on the first versions (a shadow over captions under the contrast floor, shadows on neighbouring renders, an animated shadow, corners left behind, a rim over render pixels) were fixed before the owner chose.

## Approved (21 December 2026, round 5)

- Background: a faint grid over the whole page (lines every 32 px, slightly stronger every 160 px), one dot in the middle of every square, and a soft red-orange glow from the top left. Made fainter the same day at the owner's word, because the grid began to clash with the dividers: lines at 1% white (1.2% every 160 px), dots at 4.5%, against 13% for dividers. Dots never touch a line; the faintest text keeps 5.2:1 where the patterns are brightest (COL-01). Sticky section headings are frosted, like the bar.
- Running text fills its column on wide screens, up to the dividers. The owner chose this over 75- and 90-letter widths after seeing all of them on the real pages. Lines run past TYP-06's 75 letters (about 126 on Resume and 144 in a project story at 1440 px): an exception the owner accepted (see Exceptions).

## Approved (21 December 2026, round 4)

- The typeset, layout and polish pass below stays. Its text width changed in round 5.
- Tiles are 4:3, in place of the square grid approved on 20 December: more of each wide render shows. Mech Concept's tile keeps its top in view (`thumb_pos`).
- Phones show the "Read my resume" button.
- Years: Hyperion 2015–2016, Pegasus Cockpit 2016, Environments 2016–2017.
- Background: the glow, a grid over the whole page, and fine dots, together. How they meet was settled in round 5.

## Round 4 pass (21 December 2026)

Impeccable's typeset, layout and polish passes, asked for by the owner, checked by Claude and by Codex (`gpt-6.3-astra`) on its own.

- Type roles: 20 px lead text (intro, page heads, About, project stories), 18 px body and tile titles, 16 px captions and hints, 13 px labels. Lines at most 65 characters (TYP-06). `text-wrap: pretty` on running text, `balance` on titles and tile details.
- Fonts: Saira cut to the name, 4 KB; Saira and Martian Mono preloaded with Hubot and Mona. 160 KB in all. (Since the fonts round: IBM Plex, 64 KB, all preloaded.)
- The bar, the content and the footer share one left edge (LAY-03). Home's ninth cell links to ArtStation, with the tiles' corners. Half and third pictures on project pages sit in rows that share one height, each as wide as its shape (`--ar`, from `css/work.css`); nothing is cropped. Contact has two columns from 1000 px. Resume titles wrap at their text's edge.
- Drawn icons (Phosphor, bold) replace the → and ✓ glyphs. Selection and the text cursor use the accent. Links' underlines thicken on hover. The menu's hover mark is gray; only the current page has the accent bar (NAV-02). Chips on pictures use a 4 px corner (RAD-04).
- Fixes from the Codex check: the viewer's focus ring has a dark edge (ACC-05); phones move the first picture 14 px, clear of the facts; picture retries and the viewer's time limit no longer cancel each other (LOD-04, ERR-05); the viewer falls back to WebP; the form clears old answers on edit, marks fields while sending, and asks the visitor to wait after an unconfirmed send (ERR-05, FRM-10).

## Look

| Part | Value |
| --- | --- |
| Page, bar | `#171616`, `#0d0c0c` |
| Surfaces | `#211f1f`, `#2d2a2a`: lighter means higher (COL-09) |
| Text tiers | `#e8e4e1`, `#b8b1ac`, `#9b948f` (TYP-01, COL-07) |
| Accent | `#e74c32` for the current page and the one main action. `#ff8266` for links in text (COL-03, COL-08) |
| Type | Name: Saira Bold at 87.5% width, capitals, as in the logo files. Titles, text, menu and labels: IBM Plex Sans (titles 600, −.02em). Numbers and readouts: IBM Plex Mono, at least 13 px (TYP-03). Letter heights evened with font-size-adjust. 64 KB of fonts in all (fonts round, 21 December 2026) |
| Mark | C2, inline SVG (7 KB), 44 px in the bar, 40 px on phones. Sinks slightly when pressed (MOT-14) |
| Running text | 18 px or more, left-aligned, filling its column (owner's choice, round 5; TYP-06 exception) |
| Targets | At least 44 px, buttons 48 px, form fields 56 px (BTN-03, FRM-04) |
| Corners | 6 px for pictures, buttons, fields and the resume panel; 4 px for chips on pictures. Tiles have no card: the picture, then its title and details on the page |
| Depth | One light from above. Pictures: a light outer hairline. Tiles in reach: 3 px lift on `--lift`. Main button: `--glow`. Fields: `--well`. Resume: one `--s1` panel (round 6) |

## Pictures

- `tools/images.mjs` makes every web copy from the originals, which are archived outside this repository. It compares each full-size copy with its original.
- AVIF at 480, 800, 1280, 1920, 2880 and 3840 px (each only where the original is wider), plus one copy with every original pixel. One WebP for old browsers. The 2880 and 3840 copies (round 7) keep a full-width render on a sharp screen, and the viewer, from loading the original.
- `css/caps.css` holds each picture's largest size, for ordinary and for sharp screens.
- The viewer shows a picture fitted to the window or at its own pixels, never larger.
- Renders keep their true brightness (COL-10).

## Motion

Each motion has one purpose, uses `transform` and `opacity`, and goes away under the reduced-motion setting (MOT-05, MOT-18).

| Motion | Purpose |
| --- | --- |
| Tile to project page | The picture travels from the tile to its place on the page, so that the visitor keeps their bearings |
| Final and clay divider | The visitor wipes between the finished render and the clay render. It moves once by itself, to show that it can. It stands right under the hero picture, with both sides labeled |
| Pictures arriving | A small rise while scrolling, at full brightness |
| Render buckets | A picture that arrives while the visitor is on the page fills in square by square from the middle, as a renderer draws buckets. 420 ms, each square at full quality. Not on return visits |
| Selection corners | Orange corners around a tile's picture on hover and on keyboard focus, as on a selected object in a 3D editor. The white focus ring stays (ACC-05) |
| Changing hats | The logo's four keys flash near-white in turn on the first page of a visit and when the pointer rests on the logo. About 1 second |
| Frame counter | On project pages, the picture in the middle of the window shows its number, "04 / 10". Hidden from screen readers: the viewer already says it |
| Depth on scroll | On project pages, the first picture trails the page by up to 32 px (14 px on phones, clear of the facts) over the first 400 px of scroll. Moved whole, never enlarged |
| Lift | A tile in reach rises 3 px with its corners; its shadow fades in as a separate layer (MOT-06). No movement under reduced motion; the shadow stays |
| Sliding sheet | Home: the page slides over the pinned first render, which steps back to 94% over the first screen of scroll. Off under reduced motion (round 7) |
| View switch | The chosen view crossfades in over 250 ms (MOT-07) and the orange corners slide to its button in 200 ms (MOT-08). The divider glides to all final, all clay or half in 350 ms. Instant under reduced motion |
| Buttons | A small press on click (MOT-14, MOT-19) |

## UI rules

UI rules check: version 2 · SHA-256 1736b3943d4d1c9392322dbdd6e57224c28ad9121914cda0c29482e06dd89c17 · 20 December 2026

Checked by Claude, with one independent check and one follow-up by Codex (`gpt-6.3-astra`). The check is incomplete while the waiting checks below are open.

### Sections

| Verdict | Sections |
| --- | --- |
| Apply | JDG, LAY, HIE, TYP, ICO, COL, OPT, BTN, FRM, NAV, LOD, ERR, FBK, MOT, ACC, HON, SEL (the final and clay divider; Codex found it wrongly listed as not applying, 21 December) |
| Adapt | DEP (flat galleries, raised tiles), RAD (picture corners, no nested cards), LST (galleries, resume entries), DAT (date ranges), MNU (no menu: four visible links), DLG (the picture viewer is a full-window dialog), DSP (figures on the Resume page), EMP (a Contact page without a form), EFF (finding work, reaching the owner) |
| Do not apply: the site has none of these | TAB, FLT, SRC, UPL, ONB, SET, COM, CHT |

### Open list

| Rule | Place | State |
| --- | --- | --- |
| ACC-01 | Project pages on phones | A screen reader hears the facts before the first picture; the eye sees the picture first (round 3 choice). Left: neither depends on the other. Codex flags it |
| LAY-07 | Fonts | Measured 22 December 2026: Arial now stands in for Plex while it loads (1.3% narrower at the same letter height, against 2.5% for system-ui). `size-adjust` cannot close the rest: `font-size-adjust` cancels it. Plex is preloaded, so the shift shows only on a slow first load. Measured shift, page height with Arial against Plex: 0 to 61 px on most pages (was up to 141 px with system-ui); the Resume page at 1440 px moves 115 px, because its 66ch column is measured in the stand-in font. Left open as the smallest remaining gap |

### Final check (22 December 2026)

Claude and Codex (`gpt-6.3-astra`) checked the site before launch. Fixed:

- The 2024 KP9 screenshot on How I built this site showed the old KP9 text; its paragraph is now blurred (original archived in `_Resume/work/site/history/archive/`), and `clean-history.sh` also drops the readable copies from the history. Found by Codex.
- Reflow at 320 px (ACC, LAY): the then-and-now table and the next-project title ("Environments") no longer scroll sideways.
- Resume: facts before buttons on phones (ACC-01), `role="list"` on the rail and tag lists, the job pictures get the placeholder, reveal and retry, the readout says "3 projects linked below". Found by Codex.
- How I built this site: the JavaScript sentence now says the final-and-clay comparisons stay at half and half without it. Found by Codex.

Left open, for the owner: the rail line runs past the last hat (LAY-05, Codex); the `font` shorthand clears `font-size-adjust` on the menu and resume button, and every page preloads Plex Mono and Saira (LAY-07, Codex; changing either changes the look or speed slightly); four claims on How I built this site for the owner's word edit.

### Waiting checks

- VoiceOver, a real phone, Safari and Firefox.
- The site at its real address, after the push.

### Exceptions

| Rule | Place | Reason | Date |
| --- | --- | --- | --- |
| TYP-06 | Running text on wide screens (About, project stories, Home's intro line; no longer Resume, see below) | The owner wants text to use the width as the dividers and pictures do, and chose the full column after seeing 65, 75 and 90 letters on the real pages | 21 December 2026 |
