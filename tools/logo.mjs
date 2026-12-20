// Makes the sizes of the logo that the site uses, from one square picture.
// Usage, from the site folder:  node tools/logo.mjs concepts/logo-concept-1.png
import sharp from "sharp";

const src = process.argv[2];
if (!src) { console.error("Say which picture: node tools/logo.mjs <square picture>"); process.exit(1); }
for (const w of [56, 112, 168]) await sharp(src).resize(w, w).webp({ lossless: true }).toFile(`img/logo-${w}.webp`); // the bar, on 1x, 2x and 3x screens
for (const w of [32, 180]) await sharp(src).resize(w, w).png().toFile(`img/icon-${w}.png`); // the browser tab, and a phone's home screen
