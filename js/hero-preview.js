// Preview only (development build): switch the home page's opening render between the owner's four candidates (round 7),
// and, for a render narrower than the window, how the rest of the width is filled.
"use strict";
(() => {
  const art = document.querySelector(".hero-art"), hero = document.querySelector(".home-hero"); if (!art) return;
  const opts = [
    { key: "hangar", label: "Hyperion in its hangar", id: "hyperion/1", w: 4986, h: 2804, widths: [480, 800, 1280, 1920, 4986], url: "/work/in-the-black", title: "In the Black", cap: "Hyperion Heavy Fighter in its hangar" },
    { key: "srs-gray", label: "SRS99D, gray", id: "srs99d-sniper-rifle/10", w: 2048, h: 1152, widths: [480, 800, 1280, 2048], url: "/work/srs99d-sniper-rifle", title: "SRS99D Sniper Rifle", cap: "Gray finish, both sides" },
    { key: "srs-tan", label: "SRS99D, tan", id: "srs99d-sniper-rifle/2", w: 2048, h: 1152, widths: [480, 800, 1280, 2048], url: "/work/srs99d-sniper-rifle", title: "SRS99D Sniper Rifle", cap: "Tan finish, both sides" },
    { key: "kp9", label: "KUSA KP9", id: "kusa-kp9/1", w: 2048, h: 1152, widths: [480, 800, 1280, 2048], url: "/work/kusa-kp9", title: "KUSA KP9", cap: "The finished weapon" },
  ];
  const fills = [
    { key: "page", label: "Page around it (sharp)" },
    { key: "extend", label: "Its own background extended (sharp)" },
    { key: "stretch", label: "Stretched to full width (softer)" },
  ];
  const store = (k, v) => { try { sessionStorage.setItem(k, v); } catch {} }, read = (k) => { try { return sessionStorage.getItem(k); } catch { return null; } };
  let pick = opts[0], fill = "page";
  // The colour along the render's left and right edges, so the band beside it continues the render's own backdrop.
  const edge = (img) => new Promise((done) => {
    const go = () => { try { const c = document.createElement("canvas"); c.width = 64; c.height = 36; const g = c.getContext("2d"); g.drawImage(img, 0, 0, 64, 36); const d = g.getImageData(0, 0, 64, 36).data; let r = 0, gg = 0, b = 0, n = 0; for (let y = 0; y < 36; y++) for (const x of [0, 1, 62, 63]) { const i = (y * 64 + x) * 4; r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; } done(`rgb(${Math.round(r / n)} ${Math.round(gg / n)} ${Math.round(b / n)})`); } catch { done(""); } };
    img.complete && img.naturalWidth ? go() : img.addEventListener("load", go, { once: true });
  });
  const paint = async () => {
    const img = art.querySelector("img");
    art.className = art.className.replace(/\s?cap-\d+/, "") + (fill === "stretch" ? "" : ` cap-${pick.w}`);
    hero.style.backgroundColor = fill === "extend" ? await edge(img) : "";
  };
  const apply = (o) => {
    pick = o;
    const img = art.querySelector("img"), src = art.querySelector("source");
    src.srcset = o.widths.map((w) => `/img/${o.id}-${w}.avif ${w}w`).join(", ");
    img.src = `/img/${o.id}.webp`; img.width = o.w; img.height = o.h; img.alt = `${o.title}: ${o.cap}`;
    art.href = o.url; art.querySelector(".hero-tag").innerHTML = `${o.title} <span class="nowrap">· ${o.cap}</span>`;
    store("hero-preview", o.key); paint();
  };
  const box = document.createElement("details"); box.className = "hp"; box.open = true; // folds away, so it never hides the page for good
  const group = (name, list, on) => list.map((o) => `<label><input type="radio" name="${name}" value="${o.key}"${o.key === on ? " checked" : ""}> ${o.label}</label>`).join("");
  box.innerHTML = `<summary class="hp-h">Preview only: opening render</summary><form aria-label="Preview only: opening render">${group("hp", opts, "hangar")}<p class="hp-h hp-h2">If it is narrower than the window</p>${group("fill", fills, "page")}<p class="hp-note"></p></form>`;
  document.body.append(box);
  // The three 2048-pixel renders (also the largest copies on ArtStation) against this window's device pixels.
  const note = () => { const need = Math.round(innerWidth * devicePixelRatio), k = (need / 2048).toFixed(1); box.querySelector(".hp-note").textContent = need > 2048 ? `This window is ${need} device pixels wide. Stretched, the 2048-pixel renders show at ${k} times their own pixels.` : "This window is no wider than the 2048-pixel renders: all four fill it sharply."; };
  note(); addEventListener("resize", note);
  box.addEventListener("change", (e) => { if (e.target.name === "hp") apply(opts.find((o) => o.key === e.target.value)); else { fill = e.target.value; store("hero-fill", fill); paint(); } });
  const f = read("hero-fill"); if (fills.some((x) => x.key === f)) { fill = f; box.querySelector(`[name=fill][value="${f}"]`).checked = true; }
  const o = opts.find((x) => x.key === read("hero-preview"));
  if (o) { box.querySelector(`[name=hp][value="${o.key}"]`).checked = true; apply(o); } else paint();
})();
