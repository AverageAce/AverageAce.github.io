// Makes the web copies of every picture, and measures each one against its original.
// Setup, once:  cd tools && npm install
// Usage, from the site folder:  node tools/images.mjs <folder with the originals>
// It writes img/<project>/<name>-<width>.avif, one .webp for old browsers, _data/images.json and css/caps.css.
// A picture is never enlarged: its largest copy has the original's own pixels.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = process.argv[2];
if (!SRC) { console.error("Say where the originals are: node tools/images.mjs <folder>"); process.exit(1); }
const FOLDERS = { // folder of originals -> project address
  "asset-1": "kusa-kp9", "asset-2": "srs99d-sniper-rifle", "asset-3": "ar15-safe-queen", "asset-4": "thaad-skills-trainer",
  "asset-5": "in-the-black", "asset-5/hyperion": "hyperion", "asset-5/pegasus": "pegasus-cockpit", "asset-5/weapons": "ship-weapons",
  "asset-5/environments": "environments", "asset-6": "mech-concept", "asset-7": "lone-wolf", "asset-8": "deep-siege", "about": "about",
  "../../../../work/site/history": "built", // pictures of the site itself, for "How I built this site", kept in _Resume/work/site/history
  // Interface and graphics work, exported from Figma with sample data (21 Dec 2026), kept in _Resume/work/site/design-site
  "../../../../work/site/design-site/ballast": "ballast",
  "../../../../work/site/design-site/training": "training",
  "../../../../work/site/design-site/widgets": "widgets",
  "../../../../work/site/design-site/radio": "radio",
  "../../../../work/site/design-site/motion": "motion",
  "../../../../work/site/design-site/target": "target",
};
// Pictures that no page ever showed. They stay in the archive.
const UNUSED = new Set(["about/profile-image.png", "asset-4/banner-1.PNG", "asset-4/banner-2.PNG", "asset-8/banner-image-1.jpg", "asset-8/banner-image-2.jpg"]);
const STEPS = [480, 800, 1280, 1920, 2880, 3840]; // 2880 and 3840: a full-width render on sharp screens, without the original (round 7)
const FULL = { quality: 88, effort: 6, chromaSubsampling: "4:4:4" };  // the copy with every pixel
const STEP = { quality: 80, effort: 6, chromaSubsampling: "4:4:4" };

// Structural similarity on brightness, in 8x8 windows. 1 means identical.
function ssim(a, b, w, h) {
  const L = (d, i) => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
  let sum = 0, n = 0;
  for (let y = 0; y + 8 <= h; y += 8) for (let x = 0; x + 8 <= w; x += 8) {
    let ma = 0, mb = 0, aa = 0, bb = 0, ab = 0;
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
      const k = ((y + j) * w + x + i) * 3, p = L(a, k), q = L(b, k);
      ma += p; mb += q; aa += p * p; bb += q * q; ab += p * q;
    }
    ma /= 64; mb /= 64;
    sum += ((2 * ma * mb + 6.5) * (2 * (ab / 64 - ma * mb) + 58.5)) / ((ma * ma + mb * mb + 6.5) * (aa / 64 - ma * ma + bb / 64 - mb * mb + 58.5));
    n++;
  }
  return sum / n;
}

const out = {}, report = [];
for (const [folder, project] of Object.entries(FOLDERS)) {
  const dir = path.join(SRC, folder);
  for (const file of fs.readdirSync(dir).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort((a, b) => parseInt(a) - parseInt(b))) {
    const name = path.parse(file).name, original = path.join(dir, file);
    if (UNUSED.has(`${folder}/${file}`)) continue;
    const { data, info } = await sharp(original, { limitInputPixels: false }).removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
    const raw = { raw: { width: info.width, height: info.height, channels: 3 } };
    const to = path.join("img", project); fs.mkdirSync(to, { recursive: true });
    const widths = [...STEPS.filter((s) => s < info.width * 0.9), info.width];
    let bytes = 0, score = 0;
    for (const w of widths) {
      const full = w === info.width;
      const buf = await sharp(data, raw).resize(full ? undefined : w).avif(full ? FULL : STEP).toBuffer();
      fs.writeFileSync(path.join(to, `${name}-${w}.avif`), buf); bytes += buf.length;
      if (full) score = ssim(data, await sharp(buf).removeAlpha().raw().toBuffer(), info.width, info.height);
    }
    const webp = await sharp(data, raw).resize(Math.min(1280, info.width)).webp({ quality: 88, smartSubsample: true }).toBuffer();
    fs.writeFileSync(path.join(to, `${name}.webp`), webp);
    out[`${project}/${name}`] = { w: info.width, h: info.height, widths };
    report.push({ id: `${project}/${name}`, before: fs.statSync(original).size, after: bytes + webp.length, score });
  }
}
fs.mkdirSync("_data", { recursive: true }); fs.mkdirSync("css", { recursive: true });
fs.writeFileSync("_data/images.json", JSON.stringify(out, null, 1) + "\n");
// One class for each picture width. It stops a browser from stretching a picture past its own pixels, on ordinary and on sharp screens.
const ws = [...new Set(Object.values(out).map((o) => o.w))].sort((a, b) => a - b);
const caps = (d) => ws.map((w) => `.cap-${w}{max-width:${Math.floor(w / d)}px}`).join("\n");
// Each density uses the next step up, so between two steps the picture is drawn a little smaller, never larger.
const steps = [[1, 1.25], [1.25, 1.5], [1.5, 1.75], [1.75, 2], [2, 2.5], [2.5, 3], [3, 4]];
fs.writeFileSync("css/caps.css", `/* Written by tools/images.mjs. */\n${caps(1)}\n` + steps.map(([above, d]) => `@media (resolution > ${above}dppx){\n${caps(d)}\n}\n`).join(""));
const mb = (k) => (report.reduce((s, r) => s + r[k], 0) / 1048576).toFixed(1), low = [...report].sort((a, b) => a.score - b.score);
console.log(`${report.length} pictures. Originals ${mb("before")} MB, web copies ${mb("after")} MB (all sizes).`);
console.log(`Similarity to the original at full size: lowest ${low[0].score.toFixed(4)} (${low[0].id}), middle ${low[low.length >> 1].score.toFixed(4)}.`);
for (const r of low.slice(0, 5)) console.log(`  ${r.score.toFixed(4)} ${r.id}`);
fs.writeFileSync(path.join("tools", "fidelity.json"), JSON.stringify(report) + "\n");
