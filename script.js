/* ===== All personal content lives here. Edit this, save, re-upload. ===== */
const CONTENT = {
  name: "Zahidul Islam Bhuiyan",
  role: "General Manager",
  strap: "GENERAL MANAGER • ZAHIDUL ISLAM BHUIYAN • ",
  tagline: "I lead teams and build online businesses that grow.",
  tools: ["Photoshop", "Illustrator", "Canva", "Excel", "Word", "PowerPoint"],
  skills: ["Team leadership", "E-commerce", "Marketing", "Customer service", "Sourcing", "Branding"],
  jobs: [
    { when: "2024 – Present", role: "Manager", org: "E-commerce · Online Burmese Market", points: ["Manage overall e-commerce operations and lead the team.", "Oversee customer service, order processing and delivery.", "Handle product sourcing, marketing and sales strategy.", "Run social media marketing and online campaigns.", "Analyse the market and put growth strategies in place."] },
    { when: "2023 – 2024", role: "Graphic Designer", org: "Ababhil Sports", points: ["Designed brand identity and promotional material.", "Created logos, banners, social posts and print designs.", "Developed product packaging and sports branding."] },
    { when: "2018 – 2022", role: "Pharmacy Sales Assistant", org: "Pharmacy", points: ["Helped customers with prescriptions and over-the-counter medicines.", "Managed stock levels and kept the inventory in order.", "Handled the cash register and met monthly sales targets."] }
  ],
  steps: [
    ["Research", "Study customers, competitors and demand."],
    ["Plan & team", "Set goals, give people clear roles, build the team."],
    ["Execute", "Run sales, service, delivery and campaigns."],
    ["Grow & improve", "Track results, fix what slows us down, scale what works."]
  ],
  bio: ["I’m Zahidul Islam Bhuiyan, a general manager running an online business from Feni, Bangladesh. I oversee operations, customer service, sourcing and marketing, and I lead the team that keeps orders moving.", "With a background in graphic design and sales, I care about brand, customers and steady growth."],
  strengths: ["Team leadership", "E-commerce operations", "Growth strategy"],
  email: "zahidbhuiyan072@gmail.com",
  whatsapp: "8801725684507", whatsappShown: "+880 1725 684507",
  socials: [
    ["Facebook", "https://www.facebook.com/share/1CMsegabiD/", "M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.8v8z"],
    ["Instagram", "https://www.instagram.com/mr_zahid_25", "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm0 2a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2H7zm5 3a4 4 0 110 8 4 4 0 010-8zm0 2a2 2 0 100 4 2 2 0 000-4zm4.8-3.3a1 1 0 110 2 1 1 0 010-2z"]
  ]
};

(() => {
  const $ = (s) => document.querySelector(s), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; };
  const C = CONTENT, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  $("#tagline").textContent = C.tagline;
  $("#tools").innerHTML = C.tools.map((t) => `<li>${t}</li>`).join("");
  $("#strip").innerHTML = [...C.skills, ...C.skills, ...C.skills, ...C.skills].map((s) => `<span>${s}</span>`).join("");
  $("#rail").innerHTML = C.jobs.map((j) => `<article class="job"><time>${j.when}</time><h3>${esc(j.role)}</h3><h4>${esc(j.org)}</h4><ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></article>`).join("");
  $("#bio").innerHTML = C.bio.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#pills").innerHTML = C.strengths.map((s) => `<li>${s}</li>`).join("");
  $("#steps").innerHTML = C.steps.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("");
  $("#emailLink").textContent = C.email; $("#emailLink").href = "mailto:" + C.email;
  $("#waLink").textContent = C.whatsappShown; $("#waLink").href = $("#waGo").href = "https://wa.me/" + C.whatsapp;
  $("#socials").innerHTML = C.socials.map(([n, u, d]) => `<a href="${u}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>${n}</a>`).join("");
  $("#yr").textContent = new Date().getFullYear();
  $("#copy").onclick = async (e) => { try { await navigator.clipboard.writeText(C.email); e.target.textContent = "Copied"; } catch { e.target.textContent = "Select it"; } setTimeout(() => (e.target.textContent = "Copy"), 1800); };
  $("#prev").onclick = () => $("#rail").scrollBy({ left: -440, behavior: "smooth" });
  $("#next").onclick = () => $("#rail").scrollBy({ left: 440, behavior: "smooth" });

  // process timeline: 4 tracks of clips, a playhead and 4 steps that light up while you scroll
  const rows = $("#tlRows"), clips = [];
  ["Team", "Ops", "Ads", "Sales"].forEach((l, t) => { const r = el("div", "trk"); r.dataset.l = l; for (let q = 0; q < 4; q++) { const c = el("i"); c.style.left = q * 25 + 1 + "%"; c.style.width = 22 - ((t + q) % 3) * 4 + "%"; c.q = q; r.append(c); clips.push(c); } rows.append(r); });
  const steps = [...document.querySelectorAll("#steps li")], proc = $("#proc"), tl = $("#tl"), head = $("#playhead");
  function procScroll() {
    const r = proc.getBoundingClientRect(), p = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35), 0, 1), s = Math.min(3, Math.floor(p * 4));
    head.style.left = `calc(54px + (100% - 76px) * ${p})`;
    tl.style.setProperty("--tilt", reduce ? "0deg" : 22 * (1 - clamp(p * 2.6, 0, 1)) + "deg");
    clips.forEach((c) => c.classList.toggle("on", c.q <= s)); steps.forEach((li, i) => li.classList.toggle("on", i === s));
  }

  // nav hides on scroll down, progress line, process
  let lastY = 0; const nav = $("#nav"), bar = $("#progress");
  addEventListener("scroll", () => {
    const y = scrollY; nav.classList.toggle("hide", y > lastY && y > 160); lastY = y;
    bar.style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; procScroll();
  }, { passive: true }); procScroll();

  // cursor follower: dot, ring (lerp .2) and halo (lerp .12), only with a mouse
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) {
    const cur = $("#cur"), [halo, ring, dot] = cur.children; let mx = -100, my = -100, rx = mx, ry = my, hx = mx, hy = my;
    addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; cur.classList.add("on"); const t = e.target.closest ? e.target : document.body; cur.classList.toggle("hot", !!t.closest("a,button,.card,.rail,video")); cur.style.opacity = t.closest("#frame") ? 0 : 1; }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => cur.classList.remove("on"));
    (function loop() { rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2; hx += (mx - hx) * 0.12; hy += (my - hy) * 0.12;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`; ring.style.transform = `translate3d(${rx}px,${ry}px,0)`; halo.style.transform = `translate3d(${hx}px,${hy}px,0)`; requestAnimationFrame(loop); })();
  }

  // loader: a short timecode, then the card drops in
  const tc = $("#tc"), t0 = performance.now(), pad = (n) => String(n).padStart(2, "0");
  (function tick() { const t = performance.now() - t0, f = Math.floor(t / 40) % 25; tc.textContent = `00:00:${pad(Math.floor(t / 1000))}:${pad(f)}`; if (t < 800) requestAnimationFrame(tick); else { $("#loader").classList.add("done"); dispatchEvent(new Event("site-ready")); } })();
})();


/* ---- ID card ---- */
(() => {
  /* ===== Change your details here ===== */
  const CONFIG = {
    name: CONTENT.name,
    role: CONTENT.role,
    code: "ID · 2026 · ZB-01",
    photo: "assets/me-card.webp",                       // your face photo, any size
    strapText: CONTENT.strap, // repeated along the strap
    anchorX: innerWidth < 860 ? 0.5 : 0.76,                              // where the strap hangs from: 0 = left edge, 1 = right edge
  };

  /* ===== Physics: a rope made of points (Verlet integration) =====
     The strap is 12 points joined by "sticks". Every frame each point keeps its speed, gravity pulls it down,
     then the sticks are fixed back to their length. The card is 4 more points held in a rigid rectangle. */
  const SEGMENTS = 12;    // points in the strap
  const GRAVITY = 0.55;   // higher = heavier, faster drop
  const DAMPING = 0.982;  // lower = stops swinging sooner
  const MAX_SPEED = 16;   // speed limit so a hard throw can't fling the card off screen
  const CLIP_GAP = 16;

  const $ = (s) => document.querySelector(s);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // fill in the card
  $("#cardName").textContent = CONFIG.name;
  $("#cardRole").textContent = CONFIG.role;
  $("#cardCode").textContent = CONFIG.code;
  $("#cardPhoto").src = CONFIG.photo;
  $("#strapText").textContent = CONFIG.strapText.repeat(8);

  const stage = $("#stage"), card = $("#card"), inner = $(".card__inner"), holo = $(".card__holo"), strap = $("#strapPath"), hint = $("#hint");
  let W, H, anchor, segLen, pts = [], cons = [], drag = null, hasDragged = false, settled = 0;

  function build() {
    W = card.offsetWidth; H = card.offsetHeight;
    const sh = stage.clientHeight;
    const restTop = Math.max(110, (sh - H) / 2 - 20);      // where the card ends up
    const ropeLen = Math.max(60, restTop - CLIP_GAP + 20);
    anchor = { x: stage.clientWidth * CONFIG.anchorX, y: -20 };
    segLen = ropeLen / SEGMENTS;
    pts = []; cons = [];
    // start high above the screen so it drops in
    const lift = reduceMotion ? 0 : ropeLen + H + 60, sway = reduceMotion ? 0 : 90;
    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS, x = anchor.x + sway * t, y = anchor.y + i * segLen - lift * t;
      pts.push({ x, y, px: x, py: y, w: i === 0 ? 0 : 1 }); // w = 0 means pinned (the anchor)
    }
    const clip = pts[SEGMENTS], top = clip.y + CLIP_GAP, cx = clip.x + (reduceMotion ? 0 : 30);
    [[cx - W / 2, top], [cx + W / 2, top], [cx + W / 2, top + H], [cx - W / 2, top + H]]
      .forEach(([x, y]) => pts.push({ x, y, px: x, py: y, w: 0.35 }));
    const [TL, TR, BR, BL] = [SEGMENTS + 1, SEGMENTS + 2, SEGMENTS + 3, SEGMENTS + 4];
    // strap: may go slack but never stretches (the jerk when it goes tight makes the bounce)
    for (let i = 0; i < SEGMENTS; i++) cons.push({ a: i, b: i + 1, len: segLen, stretchOnly: true });
    // clip to the two top corners, then a rigid card
    const d = Math.hypot(W / 2, CLIP_GAP), diag = Math.hypot(W, H);
    cons.push({ a: SEGMENTS, b: TL, len: d }, { a: SEGMENTS, b: TR, len: d },
      { a: TL, b: TR, len: W }, { a: TR, b: BR, len: H }, { a: BR, b: BL, len: W }, { a: BL, b: TL, len: H },
      { a: TL, b: BR, len: diag }, { a: TR, b: BL, len: diag });
    card.classList.add("ready");
  }

  const corners = () => pts.slice(SEGMENTS + 1, SEGMENTS + 5);

  function solve() {
    for (const c of cons) {
      const A = pts[c.a], B = pts[c.b];
      const dx = B.x - A.x, dy = B.y - A.y, dist = Math.hypot(dx, dy) || 0.0001;
      if (c.stretchOnly && dist <= c.len) continue;
      const diff = (dist - c.len) / dist, wsum = A.w + B.w;
      if (!wsum) continue;
      A.x += dx * diff * (A.w / wsum); A.y += dy * diff * (A.w / wsum);
      B.x -= dx * diff * (B.w / wsum); B.y -= dy * diff * (B.w / wsum);
    }
  }

  // a point on the card from (u, v) = (0..1 across, 0..1 down)
  function bilinear(u, v) {
    const [a, b, c, d] = corners();
    return {
      x: (1-u)*(1-v)*a.x + u*(1-v)*b.x + u*v*c.x + (1-u)*v*d.x,
      y: (1-u)*(1-v)*a.y + u*(1-v)*b.y + u*v*c.y + (1-u)*v*d.y,
      w: [(1-u)*(1-v), u*(1-v), u*v, (1-u)*v],
    };
  }

  function step() {
    for (const p of pts) {
      if (!p.w) continue;
      const vx = clamp((p.x - p.px) * DAMPING, -MAX_SPEED, MAX_SPEED);
      const vy = clamp((p.y - p.py) * DAMPING, -MAX_SPEED, MAX_SPEED);
      p.px = p.x; p.py = p.y;
      p.x += vx; p.y += vy + GRAVITY;
    }
    if (drag) { // pull the grabbed spot of the card toward the pointer
      const g = bilinear(drag.u, drag.v), dx = drag.x - g.x, dy = drag.y - g.y;
      corners().forEach((p, i) => { const k = g.w[i] * 1.6; p.x += dx * k; p.y += dy * k; p.px = lerp(p.px, p.x, 0.25); p.py = lerp(p.py, p.y, 0.25); });
    }
    for (let i = 0; i < 14; i++) solve();
  }

  function render() {
    const [TL, TR, , BL] = corners();
    const ax = (TR.x - TL.x) / W, ay = (TR.y - TL.y) / W, bx = (BL.x - TL.x) / H, by = (BL.y - TL.y) / H;
    card.style.transform = `matrix(${ax},${ay},${bx},${by},${TL.x},${TL.y})`;
    // small 3D tilt from how fast the card moves
    const cxv = (TL.x - TL.px + TR.x - TR.px) / 2, cyv = (TL.y - TL.py + BL.y - BL.py) / 2;
    const ry = clamp(cxv * 2.2, -40, 40), rx = clamp(-cyv * 1.2, -25, 25);
    inner.style.transform = `perspective(900px) rotateY(${ry}deg) rotateX(${rx}deg)`;
    holo.style.setProperty("--gx", `${50 + ry * 1.5 + Math.atan2(ay, ax) * 60}%`);
    holo.style.setProperty("--gy", `${50 + rx * 1.5}%`);
    // strap: a smooth curve through the rope points
    let d = `M ${pts[0].x} ${pts[0].y - 40} L ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < SEGMENTS; i++) d += ` Q ${pts[i].x} ${pts[i].y} ${(pts[i].x + pts[i+1].x) / 2} ${(pts[i].y + pts[i+1].y) / 2}`;
    d += ` L ${pts[SEGMENTS].x} ${pts[SEGMENTS].y + 6}`;
    strap.setAttribute("d", d);
    if (!hasDragged) {
      const [, , BR, BL2] = corners();
      hint.style.left = `${(BR.x + BL2.x) / 2}px`; hint.style.top = `${Math.max(BR.y, BL2.y) + 22}px`;
      settled = Math.abs(cxv) + Math.abs(cyv) < 0.6 ? settled + 1 : 0;
      hint.classList.toggle("show", settled > 30);
    }
  }

  const loop = () => { step(); render(); requestAnimationFrame(loop); };

  // drag with mouse or finger
  const local = (e) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  card.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    const p = local(e), [TL, TR, , BL] = corners();
    const ux = TR.x - TL.x, uy = TR.y - TL.y, vx = BL.x - TL.x, vy = BL.y - TL.y, rx = p.x - TL.x, ry = p.y - TL.y;
    drag = { u: clamp((rx * ux + ry * uy) / (W * W), 0, 1), v: clamp((rx * vx + ry * vy) / (H * H), 0, 1), ...p };
    card.classList.add("dragging"); card.setPointerCapture(e.pointerId);
    if (!hasDragged) { hasDragged = true; hint.classList.remove("show"); }
  });
  card.addEventListener("pointermove", (e) => { if (drag) Object.assign(drag, local(e)); });
  const release = () => { drag = null; card.classList.remove("dragging"); pts.forEach((p) => { p.px = lerp(p.px, p.x, 0.6); p.py = lerp(p.py, p.y, 0.6); }); };
  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);

  // keep the strap attached when the window size changes
  addEventListener("resize", () => {
    if (!anchor) return;
    const nx = stage.clientWidth * CONFIG.anchorX, dx = nx - anchor.x;
    pts.forEach((p) => { p.x += dx; p.px += dx; }); anchor.x = nx; pts[0].x = pts[0].px = nx;
  });
  

  addEventListener("site-ready", () => { build(); render(); requestAnimationFrame(loop); });
  })();
/* ---- Mask reveal ---- */
(() => {
  /* ===== Change your photos here =====
     Both photos must be the same size, with the person in the same place.
     Make the hero version with an AI image editor (Gemini, ChatGPT) using your normal photo, e.g.:
     "Edit this photo. Keep everything exactly the same: same person, same pose, same framing, same crop,
      same background, same lighting. Only change the person into Batman: full mask and suit. Photorealistic." */
  const CONFIG = {
    normal: "assets/me-normal.webp",
    hero: "assets/me-mask.webp",
    size: 0.2,        // lens radius on hover, as a share of the photo width
    pressSize: 0.32,  // lens radius while the mouse is held down
    smooth: 0.18,     // how fast the lens follows (1 = instantly)
  };

  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("#normal").src = CONFIG.normal;
  $("#hero").src = CONFIG.hero;

  const wrap = $("#reveal"), frame = $("#frame"), layer = $("#heroLayer"), ring = $("#ring");
  // target (tx, ty, tr) and current (x, y, r): the current values ease toward the target every frame
  let tx = 0.5, ty = 0.5, x = 0.5, y = 0.5, r = 0, tr = 0, raf = null;

  const tick = () => {
    const k = reduceMotion ? 1 : CONFIG.smooth;
    x = lerp(x, tx, k); y = lerp(y, ty, k); r = lerp(r, tr, reduceMotion ? 1 : 0.12);
    const w = frame.clientWidth, h = frame.clientHeight;
    layer.style.setProperty("--mx", `${x * w}px`);
    layer.style.setProperty("--my", `${y * h}px`);
    layer.style.setProperty("--r", `${r}px`);
    ring.style.left = `${x * w}px`; ring.style.top = `${y * h}px`;
    ring.style.width = ring.style.height = `${r * 2}px`;
    // keep animating only while something is still moving
    raf = Math.abs(r - tr) > 0.3 || Math.abs(x - tx) > 0.001 || Math.abs(y - ty) > 0.001 ? requestAnimationFrame(tick) : null;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const setPos = (e) => { const b = frame.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height; };

  frame.addEventListener("pointerenter", (e) => { setPos(e); if (r < 1) { x = tx; y = ty; } tr = frame.clientWidth * CONFIG.size; wrap.classList.add("active"); kick(); });
  frame.addEventListener("pointermove", (e) => { setPos(e); if (tr < frame.clientWidth * CONFIG.size) tr = frame.clientWidth * CONFIG.size; kick(); });
  frame.addEventListener("pointerleave", () => { tr = 0; wrap.classList.remove("active"); kick(); });
  frame.addEventListener("pointerdown", (e) => { setPos(e); if (r < 1) { x = tx; y = ty; } tr = frame.clientWidth * CONFIG.pressSize; wrap.classList.add("active"); frame.setPointerCapture(e.pointerId); kick(); });
  frame.addEventListener("pointerup", (e) => { tr = e.pointerType === "mouse" ? frame.clientWidth * CONFIG.size : 0; if (tr === 0) wrap.classList.remove("active"); kick(); });
  frame.addEventListener("pointercancel", () => { tr = 0; wrap.classList.remove("active"); kick(); });
  })();
/* ---- Goo button (Venom Button by exteestudio, MIT) ---- */
(() => {
  /* ===== Change here ===== */
  const CONFIG = {
    label: "let’s collab",                 // text on the pill
    link: "https://wa.me/8801725684507",   // where a click goes (WhatsApp, email, #contact, a form...)
    // On a real site, turn this on: slow graphics chips then get the light CSS pill instead, so the page never lags.
    // It's off in this demo so you always see the 3D on a computer.
    speedTest: true,
  };

  const $ = (s) => document.querySelector(s);
  const frame = $("#venomFrame"), hit = $("#venomHit"), status = $("#status");
  hit.textContent = CONFIG.label;
  hit.href = CONFIG.link;
  if (/^https?:/.test(CONFIG.link)) { hit.target = "_blank"; hit.rel = "noopener"; }
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let geo = null, ready = false, rect = null;

  // Time a few real goo frames. Smooth needs ~16 ms per frame for everything; the goo gets 10 ms at most.
  function gpuFastEnough() {
    try {
      const w = frame.contentWindow, v = w.VenomButton, cv = w.document.getElementById("stage");
      const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      const sync = () => { probe.drawImage(cv, 0, 0, 1, 1); probe.getImageData(0, 0, 1, 1); }; // waits for the GPU
      v._debug.paused = true; sync();
      const t = [];
      for (let i = 0; i < 5; i++) { const s = performance.now(); v._debug.advance(1 / 240); sync(); t.push(performance.now() - s); }
      v._debug.paused = false;
      t.sort((a, b) => a - b);
      status.textContent = `goo frame: ${t[2].toFixed(1)} ms`;
      return t[2] < 10;
    } catch { return false; }
  }

  // put the invisible link exactly over the 3D pill
  const measure = () => { rect = frame.getBoundingClientRect(); };
  const place = () => {
    if (!geo || !ready) return;
    measure();
    Object.assign(hit.style, { left: `${rect.left + geo.cx - geo.hw}px`, top: `${rect.top + geo.cy - geo.hh}px`, width: `${geo.hw * 2}px`, height: `${geo.hh * 2}px` });
  };
  // forward the mouse to the frame (it can't see the mouse itself)
  const send = (t, e) => {
    if (!ready || !rect) return;
    frame.contentWindow.postMessage({ venom: "ptr", t, x: e ? e.clientX - rect.left : 0, y: e ? e.clientY - rect.top : 0, pt: e ? e.pointerType : "mouse" }, "*");
  };
  addEventListener("pointermove", (e) => send("move", e), { passive: true });
  addEventListener("pointerdown", (e) => send("down", e), { passive: true });
  addEventListener("pointerup", (e) => send("up", e), { passive: true });
  document.documentElement.addEventListener("pointerleave", () => send("leave"));
  addEventListener("blur", () => send("leave"));
  addEventListener("resize", () => { measure(); send("layout"); place(); });

  // messages from the frame: "ready", "layout" (where the pill is), "engaged" (goo is holding the cursor)
  addEventListener("message", (m) => {
    if (m.source !== frame.contentWindow || !m.data) return;
    const d = m.data;
    if (d.venom === "layout") { geo = d; place(); }
    if (d.venom === "ready") setTimeout(() => {
      if (CONFIG.speedTest && !gpuFastEnough()) { frame.remove(); status.textContent += " · too slow, using the simple pill"; return; }
      ready = true; measure(); document.documentElement.classList.add("goo-ready"); place();
    }, 400);
    if (d.venom === "engaged") document.documentElement.classList.toggle("venom-engaged", !!d.on);
  });

  // load the heavy 3D last, only on computers, once the page is idle
  if (finePointer && !reduceMotion) {
    const go = () => { frame.src = `collab/venom.html?label=${encodeURIComponent(CONFIG.label)}`; };
    setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 3000 }) : go()), 800);
  } else {
    frame.remove();
    status.textContent = "Phone or reduced motion: showing the simple pill.";
  }
  })();
