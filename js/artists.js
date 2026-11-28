// Artist Spotlight screen ("Top artists"): one artist at a time on a big silver CD.
// Content: ARTIST_SPOTLIGHTS in js/data.js. Uses esc() from js/home.js.
// Navigation: prev/next buttons, left/right arrow keys, horizontal trackpad gestures, touch swipes.
// Transition: a wipe. The incoming artist is revealed from one side and the outgoing artist is hidden by the SAME moving edge,
// so the two artists never overlap. The CD, dividers and buttons never move.
function renderArtists(s) {
  const N = ARTIST_SPOTLIGHTS.length, DURATION = 520;   // wipe length in milliseconds
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad2 = n => String(n).padStart(2, "0");
  const CHEV = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  let idx = 0, busy = false;

  const root = document.createElement("section");
  root.className = "screen screen--artists";
  root.setAttribute("aria-label", "Artist spotlight");
  root.innerHTML = `
    <div class="sp-disc"></div><div class="sp-hole"></div><div class="sp-div sp-div--l"></div><div class="sp-div sp-div--r"></div>
    <div class="sp-slides"></div>
    <button class="sp-arrow sp-prev" type="button" aria-label="Previous artist">${CHEV("M15 3L6 12l9 9")}</button>
    <button class="sp-arrow sp-next" type="button" aria-label="Next artist">${CHEV("M9 3l9 9-9 9")}</button>
    <p class="sr-only" aria-live="polite"></p>`;
  const q = sel => root.querySelector(sel), slides = q(".sp-slides"), prev = q(".sp-prev"), next = q(".sp-next"), live = q("[aria-live]");

  function slideHTML(i) {
    const a = ARTIST_SPOTLIGHTS[i], name = esc(a.name);
    const rel = a.releases.slice(0, 3).map(r => {
      const inner = `<span class="sp-cover"><img src="${esc(r.cover || "")}" alt="" onerror="this.style.opacity=0"></span><span class="sp-rel__text"><strong>${esc(r.title)}</strong><span>${esc(r.meta)}</span></span>`;
      return `<li>${r.url ? `<a class="sp-rel__item" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>` : `<div class="sp-rel__item">${inner}</div>`}</li>`;
    }).join("");
    return `
      <h1 class="sp-name"><span>${name}</span>${`<span aria-hidden="true">${name}</span>`.repeat(5)}</h1>
      <div class="sp-meta"><p title="${esc(a.era)}">${esc(a.era)}</p><p title="${esc(a.years)}">${esc(a.years)}</p><p title="${esc(a.hometown)}">${esc(a.hometown)}</p></div>
      <p class="sp-count" aria-hidden="true">${pad2(i + 1)} / ${pad2(N)}</p>
      <div class="sp-portrait"><img src="${esc(a.portrait || "")}" alt="" onerror="this.style.opacity=0"></div>
      <section class="sp-releases"><h2 class="sp-h">top releases</h2><ol class="sp-rel">${rel}</ol></section>
      <section class="sp-impact"><h2 class="sp-h">their impact</h2>
        <div class="sp-impact__text" tabindex="0" role="region" aria-label="Their impact: ${name}">${String(a.impact).split(/\n+/).map(t => `<p>${esc(t)}</p>`).join("")}</div></section>`;
  }
  function makeSlide(i) {
    const el = document.createElement("article");
    el.className = "sp-slide"; el.innerHTML = slideHTML(i);
    return el;
  }
  function updateUI() {
    const lastFocus = document.activeElement;
    prev.disabled = idx === 0; next.disabled = idx === N - 1;
    if (lastFocus === prev && prev.disabled) next.focus(); else if (lastFocus === next && next.disabled) prev.focus();   // never strand keyboard focus
    live.textContent = `Artist ${idx + 1} of ${N}: ${ARTIST_SPOTLIGHTS[idx].name}`;
  }

  // ---------- The wipe ----------
  function go(dir) {
    const to = idx + dir;
    if (busy || to < 0 || to >= N) return;
    const out = slides.lastElementChild, inn = makeSlide(to);
    idx = to; updateUI();
    out.inert = true; out.setAttribute("aria-hidden", "true");
    if (reduced()) { out.remove(); slides.append(inn); return; }          // reduced motion: instant swap
    busy = true; inn.inert = true;
    // dir > 0 (next): incoming appears from the RIGHT and the edge moves left. dir < 0: the reverse.
    const hidden = dir > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)", gone = dir > 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)", shown = "inset(0 0 0 0)";
    inn.style.clipPath = hidden; slides.append(inn);
    const opts = { duration: DURATION, easing: "cubic-bezier(.65,0,.35,1)", fill: "both" };   // same timing for both = one shared edge
    const a1 = inn.animate([{ clipPath: hidden }, { clipPath: shown }], opts);
    out.animate([{ clipPath: shown }, { clipPath: gone }], opts);
    a1.onfinish = () => { out.remove(); inn.getAnimations().forEach(a => a.cancel()); inn.style.clipPath = ""; inn.inert = false; busy = false; };
  }
  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));

  // ---------- Keyboard: arrows, unless focus is in another interactive control ----------
  const onKey = e => {
    if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.target.closest?.('a[href], input, select, textarea, [contenteditable="true"], [role="slider"], .nav, button:not(.sp-arrow)')) return;
    e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1);
  };

  // ---------- Trackpad: one artist per gesture (momentum is ignored until the wheel goes quiet) ----------
  let acc = 0, locked = false, quiet = 0;
  root.addEventListener("wheel", e => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;     // vertical scrolling is left alone
    e.preventDefault();                                       // also stops the browser's swipe-back gesture
    clearTimeout(quiet); quiet = setTimeout(() => { locked = false; acc = 0; }, 180);
    if (locked) return;
    acc += e.deltaX * (e.deltaMode === 1 ? 16 : 1);
    if (Math.abs(acc) >= 40) { locked = true; go(acc > 0 ? 1 : -1); acc = 0; }
  }, { passive: false });

  // ---------- Touch swipe ----------
  let sw = null;
  root.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" || e.target.closest("a, button")) return; sw = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
  root.addEventListener("pointerup", e => {
    if (!sw || e.pointerId !== sw.id) return;
    const dx = e.clientX - sw.x, dy = e.clientY - sw.y; sw = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(dx < 0 ? 1 : -1);
  });
  root.addEventListener("pointercancel", () => { sw = null; });

  // ---------- Geometry: the CD is a circle centered on the bottom edge; everything else scales from its radius (--R) ----------
  function layout() {
    const W = root.clientWidth, H = window.innerHeight, narrow = W < 760 || H < 520;
    root.classList.toggle("is-narrow", narrow);
    const fs = narrow ? Math.max(44, Math.min(W * .15, 84)) : Math.max(44, Math.min(H * .125, 118));
    const R = narrow ? 0 : Math.min(H - (fs * .9 + 4), W * .6);
    root.style.setProperty("--fs", fs + "px"); root.style.setProperty("--R", R + "px");
  }
  const ro = new ResizeObserver(layout);

  return {
    el: root,
    start() { slides.append(makeSlide(0)); updateUI(); layout(); ro.observe(root); document.addEventListener("keydown", onKey); },
    destroy() { ro.disconnect(); document.removeEventListener("keydown", onKey); clearTimeout(quiet); },
  };
}