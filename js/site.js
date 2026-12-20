// The site works without this file. It adds: picture placeholders and retries, the moving key light on tiles,
// the final/clay divider, the full-size viewer and the contact form.
"use strict";
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const calm = matchMedia("(prefers-reduced-motion: reduce)");
document.documentElement.classList.add("js");

// Pictures: hide the placeholder when a picture arrives; say so when it does not, and offer another try.
for (const img of $$("picture img")) {
  const box = img.closest(".tile-art, .frame, .portrait, .wipe");
  if (!box) continue;
  const inWipe = box.classList.contains("wipe");
  const done = () => { img.classList.remove("wait"); if (!inWipe || $$("img", box).every((i) => i.complete && i.naturalWidth)) box.classList.add("ready"); };
  const failed = () => {
    img.dataset.failed = "1"; box.classList.add("ready");
    if (box.matches(".tile-art")) { if (!$(".miss", box)) box.append(make("span", { className: "miss", textContent: "This picture did not load." })); return; } // its title and link still work
    if (box.parentElement.querySelector(":scope > .fail")) return;
    const again = make("button", { type: "button", className: "btn", textContent: "Try again" });
    const note = make("p", { className: "fail", role: "status" }, "This picture did not load.", again);
    again.onclick = () => {
      note.remove(); box.classList.remove("ready");
      const fresh = (u) => u.replace(/\.(avif|webp)(\?\d+)?/g, `.$1?${Date.now()}`);
      for (const i of $$("img[data-failed]", box)) {
        i.removeAttribute("data-failed"); i.classList.add("wait");
        for (const s of $$("source", i.parentElement)) s.srcset = fresh(s.srcset);
        i.src = fresh(i.getAttribute("src"));
      }
    };
    box.after(note);
  };
  img.addEventListener("load", done); img.addEventListener("error", failed);
  if (img.complete) (img.naturalWidth ? done : failed)(); else img.classList.add("wait");
}

// Key light: a warm light follows the pointer across a tile and lifts only what is already bright.
if (matchMedia("(hover: hover)").matches && !calm.matches) for (const art of $$(".tile-art")) {
  art.closest("a").addEventListener("pointermove", (e) => {
    const r = art.getBoundingClientRect();
    art.style.setProperty("--x", `${e.clientX - r.left}px`); art.style.setProperty("--y", `${e.clientY - r.top}px`);
  }, { passive: true });
}

// Final and clay: the divider follows the pointer or the arrow keys.
for (const w of $$(".wipe")) {
  const range = $("input", w);
  const set = (v) => { w.style.setProperty("--cut", `${v}%`); range.setAttribute("aria-valuetext", `${Math.round(100 - v)}% clay`); };
  let sweep = 0;
  range.addEventListener("input", () => { cancelAnimationFrame(sweep); set(+range.value); });
  range.setAttribute("aria-label", "Divider between the final render on the left and the clay render on the right");
  set(50);
  if (calm.matches) continue;
  // Once, when it first comes into view, it crosses from all final to half clay, to show that it moves.
  new IntersectionObserver((seen, io) => {
    if (!seen[0].isIntersecting) return;
    io.disconnect();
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
  box.setAttribute("aria-label", "Picture viewer"); document.body.append(box);
  let at = 0, img, big = false;
  const own = () => { const f = frames[at]; return [f.dataset.w / devicePixelRatio, f.dataset.h / devicePixelRatio]; };
  const fit = () => {
    const [w, h] = own(), k = Math.min(1, stage.clientWidth / w, stage.clientHeight / h);
    const room = k < 0.98;
    if (!room) big = false;
    size.hidden = !room; size.textContent = big ? "Fit to window" : "Actual pixels"; stage.classList.toggle("big", big);
    img.width = Math.round(w * (big ? 1 : k)); img.height = Math.round(h * (big ? 1 : k));
  };
  const show = (i) => {
    at = (i + frames.length) % frames.length; big = false;
    const f = frames[at], name = f.parentElement.querySelector("figcaption").textContent;
    cap.replaceChildren(name, make("span", { textContent: `${at + 1} of ${frames.length} · ${f.dataset.w} × ${f.dataset.h} pixels` }));
    const note = make("div", { className: "v-note", role: "status" }, "Loading the full picture…");
    img = make("img", { alt: $("img", f).alt, decoding: "async" });
    img.onload = () => note.remove();
    img.onerror = () => { const again = btn("Try again"); again.onclick = () => show(at); note.replaceChildren("The full picture did not load.", again); };
    stage.replaceChildren(img, note); fit(); img.src = f.href;
  };
  let opener;
  // A plain click opens the viewer. With a modifier key, the picture opens by itself, as any link does.
  frames.forEach((f, i) => f.addEventListener("click", (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); opener = f; box.showModal(); show(i); close.focus(); }));
  prev.onclick = () => show(at - 1); next.onclick = () => show(at + 1); close.onclick = () => box.close();
  const toggle = (x = 0.5, y = 0.5) => { if (size.hidden) return; big = !big; fit(); if (big) { stage.scrollLeft = x * img.width - stage.clientWidth / 2; stage.scrollTop = y * img.height - stage.clientHeight / 2; } };
  size.onclick = () => toggle();
  box.addEventListener("keydown", (e) => { if (big || frames.length < 2) return; if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
  box.addEventListener("close", () => { stage.replaceChildren(); opener.focus(); });
  addEventListener("resize", () => box.open && fit());
  // With a mouse: click to switch the size, drag to look around. A finger scrolls the stage by itself.
  let from = null, moved = false;
  stage.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button) return; from = [e.clientX, e.clientY, stage.scrollLeft, stage.scrollTop]; moved = false; e.preventDefault(); });
  addEventListener("pointermove", (e) => { if (!from) return; const dx = e.clientX - from[0], dy = e.clientY - from[1]; if (Math.hypot(dx, dy) > 4) moved = true; if (big && moved) { stage.classList.add("drag"); stage.scrollLeft = from[2] - dx; stage.scrollTop = from[3] - dy; } });
  addEventListener("pointerup", () => { from = null; stage.classList.remove("drag"); });
  stage.addEventListener("click", (e) => { if (moved) { moved = false; return; } if (e.target === stage) { box.close(); return; } if (e.target !== img) return; const r = img.getBoundingClientRect(); toggle((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
}

// Contact form. What the visitor typed stays in place until the service says that it arrived.
const form = $("#contact-form");
if (form) {
  form.noValidate = true;
  const state = $(".state", form), send = $("button", form), label = send.textContent;
  const fix = { name: "Write your name, so I know who to answer.", email: "Write an email address such as name@example.com.", message: "Write your message." };
  const check = (f) => { const bad = !f.checkValidity() || !f.value.trim(), e = $(`#${f.id}-err`); f.setAttribute("aria-invalid", bad); e.textContent = bad ? fix[f.name] : ""; return !bad; };
  const fields = $$(".field input, .field textarea", form);
  for (const f of fields) { f.addEventListener("blur", () => f.value && check(f)); f.addEventListener("input", () => f.getAttribute("aria-invalid") === "true" && check(f)); }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (send.getAttribute("aria-busy") === "true") return;
    const bad = fields.filter((f) => !check(f));
    if (bad.length) { state.textContent = ""; bad[0].focus(); return; }
    send.setAttribute("aria-busy", "true"); send.textContent = "Sending…"; state.textContent = ""; for (const f of fields) f.readOnly = true;
    let ok = false;
    try {
      const r = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20000) });
      ok = r.ok && (await r.json()).success === true;
    } catch { ok = false; }
    send.setAttribute("aria-busy", "false"); send.textContent = label; for (const f of fields) f.readOnly = false;
    if (ok) { form.reset(); state.textContent = "Your message is on its way. I will answer by email."; }
    else state.textContent = "Your message could not be confirmed as sent. Your text is still here. Try again, or write to me on LinkedIn.";
  });
}
