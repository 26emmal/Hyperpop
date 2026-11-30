// Visual effects: (1) homepage LED dot-matrix background, (2) heading glitch on hover.
// Both are disabled or simplified for reduced-motion and touch devices. Tune them with the settings objects below.

/* ===== 1. HOMEPAGE LED DOT MATRIX ===== */
const DOT_MATRIX = {
  spacing: 24,            // px between dots
  baseAlpha: 0.07,        // brightness of an idle dot (0-1)
  maxAlpha: 0.7,          // brightness of the brightest dot (keeps text readable)
  baseRadius: 1.2,        // idle dot radius, px
  maxRadius: 3.0,         // radius at full brightness, px
  waveRadius: 140,        // how far the pointer's glow reaches, px
  waveGain: 0.75,         // strength of the pointer glow
  decay: 0.9,             // trail fade per frame (lower = shorter trail)
  rippleSpeed: 520,       // click ripple speed, px per second
  rippleLife: 900,        // click ripple duration, ms
  accentChance: 0.07,     // share of dots that glow magenta instead of cyan
  cyan: [102, 232, 253], magenta: [208, 42, 240],
};

function startDotMatrix(host) {
  const C = DOT_MATRIX, LEVELS = 16;
  const animated = !matchMedia("(pointer: coarse)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  canvas.className = "dotfield"; canvas.setAttribute("aria-hidden", "true");   // CSS: fixed, behind content, pointer-events: none
  host.prepend(canvas);
  const ctx = canvas.getContext("2d");
  const style = rgb => Array.from({ length: LEVELS }, (_, l) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${C.baseAlpha + (C.maxAlpha - C.baseAlpha) * l / (LEVELS - 1)})`);
  const CY = style(C.cyan), MG = style(C.magenta), RAD = Array.from({ length: LEVELS }, (_, l) => C.baseRadius + (C.maxRadius - C.baseRadius) * l / (LEVELS - 1));
  let W = 0, H = 0, cols = 0, rows = 0, field, accent, raf = 0, ptr = null, lastMove = 0, ripples = [];

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(W / C.spacing) + 1; rows = Math.ceil(H / C.spacing) + 1;
    field = new Float32Array(cols * rows);
    accent = new Uint8Array(cols * rows).map((_, k) => (Math.abs(Math.sin(k * 12.9898) * 43758.5453) % 1) < C.accentChance ? 1 : 0);
    draw(performance.now());
  }
  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    ripples = ripples.filter(r => now - r.t0 < C.rippleLife);
    let busy = ripples.length > 0, idle = new Path2D();
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = j * cols + i, x = i * C.spacing + C.spacing / 2, y = j * C.spacing + C.spacing / 2;
      let v = field[k] *= C.decay;
      for (const r of ripples) {                                       // click ripple: a soft expanding ring
        const age = now - r.t0, d = Math.hypot(x - r.x, y - r.y) - age / 1000 * C.rippleSpeed;
        v += Math.exp(-(d * d) / 1800) * (1 - age / C.rippleLife) * 0.9;
      }
      if (v > 0.01) busy = true;
      const lvl = Math.min(LEVELS - 1, Math.round(Math.min(1, v) * (LEVELS - 1)));
      if (lvl === 0) { idle.moveTo(x + C.baseRadius, y); idle.arc(x, y, C.baseRadius, 0, 6.2832); continue; }
      ctx.fillStyle = accent[k] && lvl > 5 ? MG[lvl] : CY[lvl];
      ctx.beginPath(); ctx.arc(x, y, RAD[lvl], 0, 6.2832); ctx.fill();
    }
    ctx.fillStyle = CY[0]; ctx.fill(idle);                              // all idle dots in one draw call
    return busy;
  }
  function stamp(now) {                                                // pointer glow: a ripple-shaped halo that fades as a trail
    if (!ptr) return;
    const r = C.waveRadius, i0 = Math.max(0, Math.floor((ptr.x - r) / C.spacing)), i1 = Math.min(cols - 1, Math.ceil((ptr.x + r) / C.spacing));
    const j0 = Math.max(0, Math.floor((ptr.y - r) / C.spacing)), j1 = Math.min(rows - 1, Math.ceil((ptr.y + r) / C.spacing));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const d = Math.hypot(i * C.spacing + C.spacing / 2 - ptr.x, j * C.spacing + C.spacing / 2 - ptr.y);
      if (d > r) continue;
      const g = Math.exp(-(d * d) / (2 * (r * 0.45) ** 2)) * (0.65 + 0.35 * Math.sin(d * 0.11 - now * 0.008)) * C.waveGain;
      const k = j * cols + i; if (g > field[k]) field[k] = g;
    }
  }
  function tick(now) {
    raf = 0;
    if (ptr && now - lastMove < 120) stamp(now);
    if (draw(now) || (ptr && now - lastMove < 1500)) raf = requestAnimationFrame(tick);   // stops completely when nothing is moving
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const onMove = e => { if (e.pointerType === "touch") return; ptr = { x: e.clientX, y: e.clientY }; lastMove = performance.now(); wake(); };
  const onDown = e => {
    if (e.pointerType === "touch" || e.target.closest("button, a, input, select, textarea, label, [tabindex], .entry, .player")) return;   // background clicks only
    ripples.push({ x: e.clientX, y: e.clientY, t0: performance.now() }); if (ripples.length > 4) ripples.shift(); wake();
  };
  const onLeave = () => { ptr = null; };
  resize(); window.addEventListener("resize", resize);
  if (animated) { window.addEventListener("pointermove", onMove); window.addEventListener("pointerdown", onDown); document.addEventListener("mouseleave", onLeave); }
  return () => {
    cancelAnimationFrame(raf); canvas.remove(); window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerdown", onDown); document.removeEventListener("mouseleave", onLeave);
  };
}

/* ===== 2. HEADING GLITCH ON HOVER =====
   Add data-glitch to any MAJOR heading. A hidden copy of the heading (absolutely positioned, so nothing moves or resizes)
   briefly cycles through the fonts below with a small cyan/magenta split, then disappears. */
const GLITCH = {
  fonts: [                                   // contrasting looks; `size` keeps each close to the original width
    { family: '"Courier New", Courier, monospace', size: 0.78, weight: 700 },
    { family: 'Georgia, "Times New Roman", serif', size: 0.92, weight: 700 },
    { family: 'Impact, "Arial Black", sans-serif', size: 1.0, weight: 400 },
    { family: '"Brush Script MT", "Segoe Script", cursive', size: 1.0, weight: 400 },
  ],
  steps: 5, stepMs: 75, cooldownMs: 1000,   // about 0.4 seconds in total, never repeats faster than the cooldown
};
function attachGlitch(h) {
  if (h.dataset.glitchReady || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  h.dataset.glitchReady = "1";
  const ghost = document.createElement("span");
  ghost.className = "glitch__ghost"; ghost.setAttribute("aria-hidden", "true"); ghost.textContent = h.textContent;
  h.append(ghost);
  let busy = false;
  function run() {
    if (busy) return; busy = true; h.classList.add("is-glitching");
    let n = 0;
    const step = () => {
      if (n >= GLITCH.steps) { h.classList.remove("is-glitching"); setTimeout(() => { busy = false; }, GLITCH.cooldownMs); return; }
      const f = GLITCH.fonts[(n + Math.floor(Math.random() * GLITCH.fonts.length)) % GLITCH.fonts.length];
      Object.assign(ghost.style, { fontFamily: f.family, fontSize: f.size + "em", fontWeight: f.weight, transform: n % 2 ? `translate(${(Math.random() * 4 - 2).toFixed(1)}px,0)` : "none" });
      n++; setTimeout(step, GLITCH.stepMs);
    };
    step();
  }
  h.addEventListener("pointerenter", e => { if (e.pointerType !== "touch") run(); });
  h.addEventListener("focus", run);          // equivalent treatment if a heading is ever made focusable (tabindex)
}
function applyGlitch(container) { container.querySelectorAll("[data-glitch]").forEach(attachGlitch); }