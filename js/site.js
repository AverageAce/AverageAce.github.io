// The site works without this file. It adds: picture placeholders and retries, render buckets,
// changing hats, the frame counter, named views, the final/clay divider, the full-size viewer, the clock and the contact form.
"use strict";
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const calm = matchMedia("(prefers-reduced-motion: reduce)");
document.documentElement.classList.add("js");

// Render buckets: a picture that arrives while the visitor is here fills in square by square, from the middle out,
// the way a renderer draws its buckets. Each square shows the finished picture. Under half a second, and once.
const bucket = (box, img) => {
  if (calm.matches) { img.classList.remove("wait"); return; } // the setting can change during a visit
  const { width: w, height: h } = box.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
  const c = make("canvas", { className: "buckets", width: Math.round(w * dpr), height: Math.round(h * dpr) });
  c.setAttribute("aria-hidden", "true");
  const g = c.getContext("2d"), size = Math.max(w, h) / 8, cols = Math.ceil(w / size), rows = Math.ceil(h / size), cells = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) cells.push([x * size, y * size, Math.abs(x + 0.5 - cols / 2) + Math.abs(y + 0.5 - rows / 2) + Math.random()]);
  cells.sort((a, b) => a[2] - b[2]);
  const fill = getComputedStyle(box).backgroundColor, t0 = performance.now();
  g.scale(dpr, dpr); g.lineWidth = 1.5; g.strokeStyle = "#e74c32";
  const draw = (t) => {
    const k = Math.min(1, (t - t0) / 420), left = cells.slice(Math.round(cells.length * k));
    g.clearRect(0, 0, w, h); g.fillStyle = fill;
    for (const [x, y] of left) g.fillRect(x, y, size + 0.5, size + 0.5);
    for (const [x, y] of left.slice(0, 6)) g.strokeRect(x + 0.75, y + 0.75, size - 1.5, size - 1.5);
    if (k < 1) requestAnimationFrame(draw); else c.remove();
  };
  box.append(c); draw(t0);
  img.style.transition = "none"; img.classList.remove("wait"); void img.offsetWidth; img.style.transition = "";
};
const seen = new WeakSet(), drawn = new WeakSet();
const reveal = (box, img) => { if (seen.has(box) && box.classList.contains("ready") && !drawn.has(box) && !img.dataset.failed) { drawn.add(box); bucket(box, img); } };
const watch = calm.matches || !window.IntersectionObserver ? null : new IntersectionObserver((list) => {
  for (const e of list) if (e.isIntersecting) { watch.unobserve(e.target); seen.add(e.target); reveal(e.target, $("img", e.target)); }
}, { threshold: 0.15 });

// Pictures: hide the placeholder when a picture arrives; say so when it does not, and offer another try.
const timer = window.IntersectionObserver ? new IntersectionObserver((list) => { for (const e of list) if (e.isIntersecting) { timer.unobserve(e.target); e.target.dispatchEvent(new Event("inview")); } }) : null;
const track = (img) => {
  const box = img.closest(".tile-art, .frame, .portrait, .wipe, .hero-art, .layer, .next-art, .work-pic");
  if (!box) return;
  const inWipe = box.classList.contains("wipe");
  // A picture already here when the page opens (a return visit) shows at once; only one that arrives gets buckets.
  const buckets = watch && !inWipe && !img.complete;
  if (buckets) watch.observe(box);
  // A failure note goes after a link, never inside it (a tile, the next project), and after any other picture.
  const linked = box.matches(".tile-art, .next-art, .work-pic"), home = linked ? (box.closest(".work-link")?.parentElement || box.closest("li, nav")) : box.matches(".layer") ? box.closest(".views") : box.parentElement;
  let late = 0;
  const done = () => {
    clearTimeout(late); delete img.dataset.failed; if (!$("img[data-failed]", box)) home.querySelector(":scope > .fail")?.remove();
    if (buckets && !drawn.has(box)) { box.classList.add("ready"); reveal(box, img); return; } // stays hidden until it is in view
    img.classList.remove("wait"); if (!inWipe || $$("img", box).every((i) => i.complete && i.naturalWidth)) box.classList.add("ready");
  };
  const failed = (slow) => {
    // If the sharper AVIF copy fails, removing its source makes the browser load the WebP copy first.
    if (slow !== true && !img.dataset.webp && $("source", img.parentElement)) { img.dataset.webp = "1"; for (const x of $$("source", img.parentElement)) x.remove(); return; }
    img.dataset.failed = "1"; box.classList.add("ready");
    if (home.querySelector(":scope > .fail")) return;
    const again = make("button", { type: "button", className: "btn", textContent: "Try again" });
    const note = make("p", { className: "fail", role: "status" }, slow === true ? "This picture is taking long to arrive." : "This picture did not load.", again);
    again.onclick = () => {
      note.remove(); box.classList.remove("ready");
      const fresh = (u) => u.replace(/\.(avif|webp)(\?\d+)?/g, `.$1?${Date.now()}`);
      for (const i of $$("img[data-failed]", box)) {
        i.removeAttribute("data-failed"); i.classList.add("wait");
        for (const x of $$("source", i.parentElement)) x.srcset = fresh(x.srcset);
        i.src = fresh(i.getAttribute("src"));
      }
      clearTimeout(late); late = setTimeout(() => img.complete || failed(true), 20000);
    };
    if (linked) home.append(note); else (box.closest(".stack") || box).after(note);
  };
  img.addEventListener("load", done); img.addEventListener("error", failed);
  if (img.complete) (img.naturalWidth ? done : failed)();
  else {
    img.classList.add("wait");
    // Every wait ends (LOD-04): 20 seconds after the picture comes into view, the visitor gets a retry.
    box.addEventListener("inview", () => { if (!img.complete) late = setTimeout(() => img.complete || failed(true), 20000); }, { once: true });
    timer?.observe(box);
  }
};
for (const img of $$("picture img")) if (!img.dataset.src) track(img); // a view not yet chosen loads when it is (named views, below)

// The bar can grow taller than planned when large text wraps its links. Sticky headings and scrolling use its real height.
const bar = $(".bar");
if (bar && window.ResizeObserver) new ResizeObserver(() => document.documentElement.style.setProperty("--bar-now", `${bar.offsetHeight}px`)).observe(bar);

// Home: the opening render stays put while the page slides over it. A keyboard visitor who reaches its link sees it again (ACC-05).
const heroLink = $(".hero-art");
heroLink?.addEventListener("focus", () => { if (scrollY > 0 && heroLink.matches(":focus-visible")) scrollTo({ top: 0, behavior: calm.matches ? "auto" : "smooth" }); });

// Changing hats: the signs of the logo light up in turn when the page opens, and again when the pointer rests on it.
const brand = $(".brand"), signs = $$(".mark .sign");
if (brand && signs.length > 1 && !calm.matches) {
  signs.forEach((s, i) => s.style.setProperty("--i", i)); // the page allows no inline style, so the order is set here
  const play = () => { brand.classList.remove("hats"); void brand.offsetWidth; brand.classList.add("hats"); };
  signs.at(-1).addEventListener("animationend", () => brand.classList.remove("hats"));
  let rest = 0;
  brand.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") rest = setTimeout(play, 250); });
  brand.addEventListener("pointerleave", () => clearTimeout(rest));
  let first = true;
  try { first = !sessionStorage.getItem("hats"); sessionStorage.setItem("hats", "1"); } catch {} // a visit is one browser tab
  if (first) play();
}

// Frame counter: on a project page, the picture in the middle of the window shows its number, such as "04 / 11".
const shots = $$(".frame");
if (shots.length > 2 && window.IntersectionObserver) {
  const tag = make("span", { className: "counter" }), two = (n) => String(n).padStart(2, "0"), near = new Set();
  tag.setAttribute("aria-hidden", "true"); // the viewer and the captions already say where a picture is
  const io = new IntersectionObserver((list) => {
    for (const e of list) e.isIntersecting ? near.add(e.target) : near.delete(e.target);
    const at = shots.flatMap((s, i) => (near.has(s) ? [i + 1] : []));
    if (!at.length) return;
    const text = `${two(at[0])}${at.length > 1 ? `–${two(at.at(-1))}` : ""} / ${two(shots.length)}`;
    if (text === tag.textContent) return;
    tag.textContent = text;
    tag.classList.add("new"); shots[at[0] - 1].append(tag); void tag.offsetWidth; tag.classList.remove("new");
  }, { rootMargin: "-40% 0px -40% 0px" });
  for (const s of shots) io.observe(s);
}

// Switches (round 7): radio buttons drawn as one row; the orange corners slide to the chosen one (MOT-08).
const switches = (sw, change) => {
  const mark = $(".switch-sel", sw);
  const place = () => { const on = $("input:checked + span", sw); if (!on) return; const l = on.parentElement; for (const [k, v] of [["--x", l.offsetLeft], ["--y", l.offsetTop], ["--w", on.offsetWidth], ["--h", on.offsetHeight]]) sw.style.setProperty(k, `${v}px`); };
  sw.hidden = false; place(); requestAnimationFrame(() => sw.classList.add("ready"));
  sw.addEventListener("change", (e) => { place(); change(e.target.value); });
  if (window.ResizeObserver) new ResizeObserver(place).observe(sw);
  return (value) => { const r = $(`input[value="${value}"]`, sw); if (r && !r.checked) { r.checked = true; place(); } };
};

// Named views: several renders from one camera in one frame. Each view has its own address, such as #view-gray.
for (const sec of $$(".views")) {
  const layers = $$(".layer", sec), name = $(".v-name", sec), num = $(".v-n", sec), word = name.textContent.split(" ").slice(1).join(" ");
  const show = (key, quiet) => {
    const i = layers.findIndex((l) => l.dataset.view === key); if (i < 0) return;
    const layer = layers[i], img = $("img", layer);
    if (img.dataset.src) { // first time this view is chosen: fetch it now; its placeholder shows until it arrives (LOD-02)
      for (const x of $$("source", layer)) { x.srcset = x.dataset.srcset; delete x.dataset.srcset; }
      img.src = img.dataset.src; delete img.dataset.src; track(img);
    }
    for (const l of layers) l.classList.toggle("on", l === layer);
    name.textContent = `${$("span", $(`input[value="${key}"]`, sec).parentElement).textContent} ${word}`; num.textContent = i + 1;
    if (!quiet) history.replaceState(history.state, "", `#view-${key}`);
  };
  const pick = switches($(".switch", sec), (v) => show(v));
  const fromHash = () => { const want = location.hash.slice(6); if (location.hash.startsWith("#view-") && layers.some((l) => l.dataset.view === want)) { pick(want); show(want, true); } };
  fromHash(); addEventListener("hashchange", fromHash);
}

// Final and clay: the divider follows the pointer or the arrow keys. A switch above it shows the final, the clay, or both.
for (const w of $$(".wipe")) {
  const range = $("input", w);
  const set = (v) => { w.style.setProperty("--cut", `${v}%`); range.setAttribute("aria-valuetext", `${Math.round(100 - v)}% clay`); };
  let sweep = 0, touched = false;
  const glide = (to) => { cancelAnimationFrame(sweep); const c = parseFloat(w.style.getPropertyValue("--cut")), from = Number.isNaN(c) ? 50 : c; if (calm.matches) { set(to); range.value = to; return; } const t0 = performance.now(); const step = (t) => { const k = Math.min(1, (t - t0) / 350), e = 1 - (1 - k) ** 3; set(from + (to - from) * e); if (k < 1) sweep = requestAnimationFrame(step); else range.value = to; }; sweep = requestAnimationFrame(step); };
  const cmp = w.parentElement.querySelector(".switch-cmp");
  const cuts = { compare: 50, final: 100, clay: 0 }, here = (mode) => history.replaceState(history.state, "", mode === "compare" ? `#${w.closest("section").id}` : `#view-${mode}`);
  const pick = cmp ? switches(cmp, (mode) => { touched = true; w.dataset.mode = mode; glide(cuts[mode]); here(mode); }) : () => {};
  range.addEventListener("input", () => { touched = true; cancelAnimationFrame(sweep); set(+range.value); if (w.dataset.mode && w.dataset.mode !== "compare") { w.dataset.mode = "compare"; pick("compare"); here("compare"); } });
  range.setAttribute("aria-label", "Divider between the final render on the left and the clay render on the right");
  set(50);
  // #view-final and #view-clay show one render by itself, so each has its own address.
  const fromHash = () => { const m = location.hash.slice(6); if (cmp && location.hash.startsWith("#view-") && (m === "final" || m === "clay")) { touched = true; cancelAnimationFrame(sweep); pick(m); w.dataset.mode = m; set(cuts[m]); range.value = cuts[m]; } };
  fromHash(); addEventListener("hashchange", fromHash);
  if (calm.matches) continue;
  // Once, when it first comes into view, it crosses from all final to half clay, to show that it moves.
  new IntersectionObserver((seen, io) => {
    if (!seen[0].isIntersecting) return;
    io.disconnect();
    if (calm.matches || touched) return;
    const t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / 900), v = 100 - 50 * (1 - (1 - k) ** 4); set(v); if (k < 1) sweep = requestAnimationFrame(step); else range.value = 50; };
    sweep = requestAnimationFrame(step);
  }, { threshold: 0.5 }).observe(w);
}

// Viewer: the picture as large as the window allows, or at its own pixels. Never larger than that.
const frames = $$(".frame");
if (frames.length) {
  const cap = make("p", { className: "v-cap", role: "status" }), stage = make("div", { className: "v-stage" });
  const btn = (t) => make("button", { type: "button", className: "btn", textContent: t });
  const prev = btn("Previous"), next = btn("Next"), size = btn("Actual pixels"), close = btn("Close");
  const box = make("dialog", { className: "viewer" }, make("div", { className: "v-bar" }, cap, size, ...(frames.length > 1 ? [prev, next] : []), close), stage);
  box.setAttribute("aria-label", "Picture viewer"); stage.setAttribute("aria-label", "Picture at actual pixels. The arrow keys move around it."); document.body.append(box);
  let at = 0, img, big = false, slow = 0;
  const own = () => { const f = frames[at], webp = img?.dataset.webp && img.naturalWidth; return [(webp ? img.naturalWidth : f.dataset.w) / devicePixelRatio, (webp ? img.naturalHeight : f.dataset.h) / devicePixelRatio]; };
  // The copy on screen, as a share of the original's width: a smaller copy is never drawn wider than its own pixels.
  const part = () => (img.dataset.webp ? 1 : (+img.dataset.cw || +frames[at].dataset.w) / +frames[at].dataset.w);
  const fit = () => {
    const [w, h] = own(), k = Math.min(1, stage.clientWidth / w, stage.clientHeight / h);
    const room = k < 0.98;
    if (!room) big = false;
    size.hidden = !room; size.textContent = big ? "Fit to window" : "Actual pixels"; stage.classList.toggle("big", big); stage.tabIndex = big ? 0 : -1;
    const z = big ? 1 : Math.min(k, part());
    img.width = Math.round(w * z); img.height = Math.round(h * z);
  };
  const show = (i) => {
    at = (i + frames.length) % frames.length; big = false; size.disabled = false;
    const f = frames[at], name = f.parentElement.querySelector("figcaption").textContent;
    cap.replaceChildren(name, make("span", { textContent: `${at + 1} of ${frames.length} · ${f.dataset.w} × ${f.dataset.h} pixels` }));
    const note = make("div", { className: "v-note", role: "status" }, make("span", { className: "sr", textContent: "Loading the picture" }));
    const mine = img = make("img", { alt: $("img", f).alt, decoding: "async" }), pic = make("span", { className: "v-pic" }, img);
    const stuck = (text) => { clearTimeout(slow); const again = btn("Try again"); again.onclick = () => show(at); note.replaceChildren(text, again); };
    clearTimeout(slow); slow = setTimeout(() => img.complete || stuck("The picture is taking long to arrive."), 20000);
    img.onload = () => { if (img !== mine) return; clearTimeout(slow); note.remove(); pic.classList.add("ready"); if (img.dataset.webp) fit(); };
    img.onerror = () => { if (img !== mine) return; if (!img.dataset.webp) { img.dataset.webp = "1"; img.src = $("img", f).getAttribute("src"); return; } stuck("The picture did not load."); };
    stage.replaceChildren(pic, note); fit(); [img.src, img.dataset.cw] = sharp(f); mark(f);
  };
  // Load a copy as sharp as the fitted picture needs; the original only for actual pixels (LOD-05).
  const sharp = (f) => {
    const need = img.width * devicePixelRatio, set = ($("source", f)?.srcset || "").split(",").map((x) => x.trim().split(" ")).filter((x) => x[1]).map(([u, w]) => [u, parseInt(w)]);
    return set.filter(([, w]) => w >= need && w < +f.dataset.w).sort((a, b) => a[1] - b[1])[0] || [f.href, +f.dataset.w];
  };
  // Swap in a sharper copy once it has arrived; until then the copy on screen stays at its own size.
  const swap = ([url, cw], then, fail) => { const mine = img, hi = new Image(); hi.src = url; hi.decode().then(() => { if (img !== mine) return; img.src = url; img.dataset.cw = cw; then(); }, () => img === mine && fail()); };
  const better = () => { if (big || img.dataset.webp || !img.complete) return; const [url, cw] = sharp(frames[at]); if (cw > +img.dataset.cw) swap([url, cw], fit, () => {}); };
  // Each picture has its own address, such as #picture-16, so one render can be sent to someone.
  // One viewing is one step in the browser's history: Back, or Close, returns to the page as it was.
  const key = (f) => `picture-${(f.getAttribute("href").match(/\/(\w[\w-]*)-\d+\.avif$/) || [, frames.indexOf(f) + 1])[1]}`;
  let entry = "none"; // "push": opened by a click, the first address adds the step; "own": the step exists; "none": opened from a shared link, no step
  const mark = (f) => { const h = `#${key(f)}`; if (location.hash === h) return; if (entry === "push") { history.pushState({ viewer: true }, "", h); entry = "own"; } else history.replaceState(history.state, "", h); };
  let opener;
  // A plain click opens the viewer. With a modifier key, the picture opens by itself, as any link does.
  const open = (f, i, how) => { opener = f; entry = how; box.showModal(); show(i); close.focus(); };
  frames.forEach((f, i) => f.addEventListener("click", (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(f, i, "push"); }));
  addEventListener("popstate", () => { if (box.open && !location.hash.startsWith("#picture-")) { entry = "none"; box.close(); } });
  const fromHash = (how) => { const k = frames.findIndex((f) => `#${key(f)}` === location.hash); if (k < 0) return; if (box.open) { if (k !== at) show(k); return; } open(frames[k], k, how); };
  fromHash("none"); addEventListener("hashchange", () => fromHash("own"));
  prev.onclick = () => show(at - 1); next.onclick = () => show(at + 1); close.onclick = () => box.close();
  const toggle = (x = 0.5, y = 0.5) => {
    if (size.hidden) return;
    const go = () => { big = !big; fit(); if (big) { stage.scrollLeft = x * img.width - stage.clientWidth / 2; stage.scrollTop = y * img.height - stage.clientHeight / 2; } };
    if (big || part() >= 1) return go();
    // Actual pixels need the original: it loads first, and the picture changes size only once it is here.
    const f = frames[at], note = make("div", { className: "v-note", role: "status" }, "Loading the picture at actual pixels…");
    stage.append(note); size.disabled = true;
    const end = () => { note.remove(); size.disabled = false; };
    swap([f.href, +f.dataset.w], () => { end(); go(); }, () => { size.disabled = false; const again = btn("Try again"); again.onclick = () => { note.remove(); toggle(x, y); }; note.replaceChildren("The picture at actual pixels did not load.", again); });
  };
  size.onclick = () => toggle();
  box.addEventListener("keydown", (e) => { if (big || frames.length < 2) return; if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
  box.addEventListener("close", () => { clearTimeout(slow); stage.replaceChildren(); size.disabled = false; opener.focus(); if (!location.hash.startsWith("#picture-")) return; if (entry === "own") { entry = "none"; history.back(); } else history.replaceState(history.state, "", location.pathname + location.search); });
  addEventListener("resize", () => { if (box.open) { fit(); better(); } });
  // With a mouse: click to switch the size, drag to look around. A finger scrolls the stage by itself.
  let from = null, moved = false;
  stage.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button) return; from = [e.clientX, e.clientY, stage.scrollLeft, stage.scrollTop]; moved = false; e.preventDefault(); });
  addEventListener("pointermove", (e) => { if (!from) return; const dx = e.clientX - from[0], dy = e.clientY - from[1]; if (Math.hypot(dx, dy) > 4) moved = true; if (big && moved) { stage.classList.add("drag"); stage.scrollLeft = from[2] - dx; stage.scrollTop = from[3] - dy; } });
  addEventListener("pointerup", () => { from = null; stage.classList.remove("drag"); });
  stage.addEventListener("click", (e) => { if (moved) { moved = false; return; } if (e.target === stage) { box.close(); return; } if (e.target !== img) return; const r = img.getBoundingClientRect(); toggle((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
}

// The owner's local time in the footer, so a visitor sees the time zone.
const clock = $(".clock");
if (clock && window.Intl) {
  const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
  const tick = () => { clock.textContent = ` · ${fmt.format(new Date())}`; };
  tick(); clock.hidden = false; setInterval(tick, 30000);
}

// Contact form. What the visitor typed stays in place until the service says that it arrived.
const form = $("#contact-form");
if (form) {
  form.noValidate = true;
  const state = $(".state", form), send = $("button", form), label = send.textContent;
  const fix = { name: "Write your name, so I know who to answer.", email: "Write an email address such as name@example.com.", message: "Write your message." };
  const check = (f) => { const bad = !f.checkValidity() || !f.value.trim(), e = $(`#${f.id}-err`); f.setAttribute("aria-invalid", bad); e.textContent = bad ? fix[f.name] : ""; return !bad; };
  const fields = $$(".field input, .field textarea", form);
  // Each field is checked when the visitor leaves it, then again as they type (FRM-05, FRM-06).
  for (const f of fields) { f.addEventListener("blur", () => check(f)); f.addEventListener("input", () => f.hasAttribute("aria-invalid") && check(f)); }
  form.addEventListener("input", () => { if (send.getAttribute("aria-busy") !== "true") send.textContent = label; });
  const say = (text, urgent) => { state.setAttribute("aria-live", urgent ? "assertive" : "polite"); state.textContent = text; };
  // Editing after an answer clears it, so an old message never stands next to new text (ERR-05).
  form.addEventListener("input", () => { if (send.getAttribute("aria-busy") === "true") return; if (state.textContent) state.textContent = ""; if (send.classList.contains("done")) { send.classList.remove("done"); send.textContent = label; } });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (send.getAttribute("aria-busy") === "true") return;
    const bad = fields.filter((f) => !check(f));
    if (bad.length) { state.textContent = ""; bad[0].focus(); return; }
    send.style.minWidth = `${send.offsetWidth}px`; // the button keeps its size through every state (BTN-08)
    send.setAttribute("aria-busy", "true"); send.classList.remove("done"); send.textContent = "Sending…"; state.textContent = ""; for (const f of fields) f.readOnly = true;
    let result;
    try {
      const r = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20000) });
      result = r.ok && (await r.json().catch(() => ({}))).success === true ? "sent" : "refused";
    } catch (err) { result = err.name === "TimeoutError" ? "late" : navigator.onLine === false ? "offline" : "unknown"; }
    send.setAttribute("aria-busy", "false"); send.textContent = result === "sent" ? "Sent" : label; send.classList.toggle("done", result === "sent"); for (const f of fields) f.readOnly = false;
    if (result === "sent") { form.reset(); for (const f of fields) f.removeAttribute("aria-invalid"); say("Your message is on its way. I will answer by email."); return; }
    say({
      refused: "The mail service turned your message down. Your text is still here. Try again, or write to me on LinkedIn.",
      late: "The mail service did not answer within 20 seconds, so your message may still arrive. Your text is still here. Wait a few minutes before you send it again, or write to me on LinkedIn.",
      offline: "You seem to be offline, so nothing was sent. Your text is still here. Send it again once you are back online.",
      unknown: "Your message could not be confirmed as sent, so it may still arrive. Your text is still here. Wait a few minutes before you send it again, or write to me on LinkedIn.",
    }[result], true);
  });
}

// A film that does not load says so and offers a retry, as a picture does (LOD-04).
for (const v of $$(".film video")) {
  const src = $("source", v);
  src?.addEventListener("error", () => {
    if (v.parentElement.querySelector(".fail")) return;
    const again = make("button", { type: "button", className: "btn", textContent: "Try again" });
    const note = make("p", { className: "fail", role: "status" }, "This film did not load.", again);
    again.onclick = () => { note.remove(); src.src = src.getAttribute("src").replace(/(\?\d+)?$/, `?${Date.now()}`); v.load(); };
    v.after(note);
  });
}
