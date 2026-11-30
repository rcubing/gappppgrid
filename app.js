/* =========================================================
   GAPPPPGRID — interactive layer (vanilla JavaScript, no build)
   ========================================================= */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------------------------------------------------------
     DATA — straight from the presentation
     --------------------------------------------------------- */
  const ICONS = {
    god: '<path d="M12 2.5v19M7 8h10"/><circle cx="12" cy="8" r="9.5" stroke-opacity=".25"/>',
    attendance: '<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M8.5 15l2.5 2.5 4.5-5"/>',
    demeanor: '<circle cx="12" cy="7.5" r="4"/><path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5"/><path d="M12 13.5l-1.5 3 1.5 4 1.5-4z"/>',
    punctual: '<circle cx="12" cy="13" r="8.5"/><path d="M12 8.5V13l3 2M9.5 2.5h5"/>',
    proactive: '<path d="M13 2.5L4.5 13.5H11l-1 8 8.5-11H12z"/>',
    presentable: '<path d="M8 3l4 3 4-3 5 3-2 5-2-1v11H7V10l-2 1-2-5z"/>',
    graceful: '<path d="M20 4C9 4 4 10 4 20c3-6 7-9 12-10"/><path d="M20 4c0 9-5 14-13 13"/>',
    result: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
    innovative: '<path d="M9 18h6M10 21.5h4"/><path d="M12 2.5a6.5 6.5 0 0 0-4 11.6c.7.6 1 1.4 1 2.2V18h6v-1.7c0-.8.4-1.6 1-2.2A6.5 6.5 0 0 0 12 2.5z"/>',
    detail: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l6 6M8 10.5h5M10.5 8v5"/>'
  };

  const PILLARS = [
    { key: "god", name: "God Oriented", tag: "Core Value",
      def: "Upholds spiritual values and moral guidance in behavior; may reflect prayerfulness, humility, and integrity in daily workplace interactions.",
      subs: [
        { t: "Humility", d: "Demonstrates openness to feedback and continuous learning." },
        { t: "Integrity", d: "Maintains uncompromising ethical standards in decision-making." }
      ] },
    { key: "attendance", name: "Attendance", tag: "Reliability Metric",
      def: "Regularly shows up to work as scheduled with minimal absences or tardiness.",
      standard: "Consistency in presence builds trust across teams, ensures smooth daily workflows, and demonstrates commitment to organizational goals." },
    { key: "demeanor", name: "Professional Demeanor", tag: "Ethical Conduct",
      def: "Exhibits courteous, calm, and respectful behavior at all times; embodies workplace ethics.",
      ex: "Handles criticism professionally by communicating clearly, showing unwavering respect to peers and supervisors, and never letting personal emotions override professionalism." },
    { key: "punctual", name: "Punctual", tag: "Time Respect",
      def: "Being consistently on time for work, meetings, and deadlines. Reflects personal discipline and genuine respect for others' time.",
      ex: "Always on time for Monday management meetings. Adheres strictly to scheduled timetables during classroom and team training sessions." },
    { key: "proactive", name: "Proactive", tag: "Initiative",
      def: "Initiates tasks and solutions without waiting to be told; anticipates operational needs and acts independently.",
      ex: "Anticipates upcoming office activities and prepares solutions or resources well before being asked by leadership.",
      by: "Management" },
    { key: "presentable", name: "Presentable", tag: "Professional Image",
      def: "Maintains a neat, clean, and professional appearance suitable for the workplace environment.",
      ex: "Wears appropriate attire, maintains well-groomed hair, keeps a tidy outfit, maintains good eye contact, and projects confident posture.",
      by: "HR" },
    { key: "graceful", name: "Graceful", tag: "Poise & Resilience",
      def: "Handles challenges with composure, tact, and poise especially when under high pressure.",
      ex: "Responds constructively to negative feedback by seeking clarification rather than becoming defensive; demonstrates emotional resilience.",
      by: "Management" },
    { key: "result", name: "Result Driven", tag: "Performance",
      def: "Focuses on achieving tangible outcomes; works with urgency and an unyielding performance mindset.",
      ex: "Prioritizes outcomes over pure process. Dedicated to delivering high-quality results while actively seeking solutions to progress obstacles.",
      by: "Management" },
    { key: "innovative", name: "Innovative", tag: "Growth Mindset",
      def: "Generates fresh ideas, suggests process improvements, and embraces change proactively.",
      ex: "Provides fresh ideas that boost productivity. Employs visionary thinking — not just solving immediate problems, but imagining future positive outcomes.",
      by: "HR & Management" },
    { key: "detail", name: "Detail Oriented", tag: "Precision",
      def: "Pays meticulous attention to details while staying focused on long-term goals; balances precision with strategic direction.",
      ex: "Tracks weekly and daily team progress with thorough reporting, including End-Of-Day (EOD) logs and team evaluations.",
      by: "Management" }
  ];

  const SCALE = [
    { v: 1, w: "Very Poor" }, { v: 2, w: "Poor" }, { v: 3, w: "Fair" }, { v: 4, w: "Good" }, { v: 5, w: "Excellent" }
  ];

  const TIERS = [
    { level: "Junior Level", name: "Acting / TLs", score: 3.5, desc: "Junior Management Team standard target score." },
    { level: "Senior Level", name: "Senior Management", score: 4.0, desc: "Target benchmark for Senior Managers (e.g., Bev & Reggie).", featured: true },
    { level: "Executive Level", name: "Head of Operations", score: 4.5, desc: "Executive target score for Head of Ops (e.g., Eloisa)." }
  ];

  const icon = (key, extra = "") =>
    `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONS[key]}</svg>`;
  const pad = (n) => String(n).padStart(2, "0");
  const wordFor = (v) => SCALE[Math.min(4, Math.max(0, Math.round(v) - 1))].w;

  /* ---------------------------------------------------------
     INTRO SPLASH
     --------------------------------------------------------- */
  const intro = $("#intro");
  let introDone = false;
  function endIntro() {
    if (introDone) return;
    introDone = true;
    intro.classList.add("out");
    document.body.classList.remove("is-loading");
    setTimeout(() => { intro.classList.add("gone"); startHero(); }, reduceMotion ? 0 : 900);
  }
  $(".intro-skip").addEventListener("click", endIntro);
  intro.addEventListener("click", endIntro);
  window.addEventListener("keydown", (e) => { if (!introDone && (e.key === "Enter" || e.key === " " || e.key === "Escape")) endIntro(); });
  let seen = false;
  try { seen = sessionStorage.getItem("gpg-intro") === "1"; sessionStorage.setItem("gpg-intro", "1"); } catch (_) {}
  setTimeout(endIntro, reduceMotion || seen ? 0 : 2600);

  /* ---------------------------------------------------------
     HERO — split title + particle grid
     --------------------------------------------------------- */
  const heroTitle = $("#heroTitle");
  heroTitle.innerHTML = [..."GAPPPPGRID"]
    .map((c, i) => `<span class="ch${i >= 2 && i <= 5 ? " p" : ""}" aria-hidden="true" style="transition-delay:${i * 70}ms">${c}</span>`)
    .join("");

  function startHero() {
    heroTitle.classList.add("go");
    $$(".hero .reveal").forEach((el, i) => setTimeout(() => el.classList.add("in"), 500 + i * 140));
  }

  // Particle field: gold motes that settle into a grid, drift, link up and shy away from the cursor.
  const canvas = $("#particles");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, DPR = 1, motes = [];
  const mouse = { x: -9999, y: -9999 };

  function sizeCanvas() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const step = W < 700 ? 70 : 90;
    motes = [];
    for (let x = step / 2; x < W; x += step) {
      for (let y = step / 2; y < H; y += step) {
        motes.push({
          hx: x, hy: y,
          x: Math.random() * W, y: Math.random() * H,
          vx: 0, vy: 0,
          r: Math.random() * 1.6 + 0.8,
          ph: Math.random() * Math.PI * 2,
          gold: Math.random() < 0.35
        });
      }
    }
  }

  let heroVisible = true;
  function drawParticles(t) {
    if (heroVisible) {
      ctx.clearRect(0, 0, W, H);
      const time = t * 0.001;
      for (const m of motes) {
        const tx = m.hx + Math.sin(time * 0.6 + m.ph) * 8;
        const ty = m.hy + Math.cos(time * 0.5 + m.ph) * 8;
        m.vx += (tx - m.x) * 0.012;
        m.vy += (ty - m.y) * 0.012;
        const dx = m.x - mouse.x, dy = m.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 22000) { const f = (22000 - d2) / 22000; m.vx += dx * f * 0.05; m.vy += dy * f * 0.05; }
        m.vx *= 0.88; m.vy *= 0.88;
        m.x += m.vx; m.y += m.vy;
      }
      // links
      ctx.lineWidth = 1;
      for (let i = 0; i < motes.length; i++) {
        const a = motes[i];
        for (let j = i + 1; j < motes.length; j++) {
          const b = motes[j];
          const dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
          if (d < 11000) {
            ctx.strokeStyle = `rgba(242,182,50,${(1 - d / 11000) * 0.16})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const m of motes) {
        const tw = 0.55 + Math.sin(time * 2 + m.ph) * 0.45;
        ctx.fillStyle = m.gold ? `rgba(255,214,120,${0.5 + tw * 0.5})` : `rgba(170,200,240,${0.25 + tw * 0.35})`;
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r * (m.gold ? 1.3 : 1), 0, Math.PI * 2); ctx.fill();
      }
    }
    requestAnimationFrame(drawParticles);
  }
  sizeCanvas();
  if (!reduceMotion) requestAnimationFrame(drawParticles);
  else { motes.forEach((m) => { m.x = m.hx; m.y = m.hy; }); drawParticles(0); }

  $("#hero").addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  $("#hero").addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
  let rsz; window.addEventListener("resize", () => { clearTimeout(rsz); rsz = setTimeout(sizeCanvas, 150); });

  /* ---------------------------------------------------------
     CURSOR GLOW · SCROLL PROGRESS · TOPBAR · PARALLAX
     --------------------------------------------------------- */
  const glow = $("#cursor-glow");
  window.addEventListener("pointermove", (e) => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, { passive: true });

  const progress = $("#progress"), topbar = $(".topbar"), arcBg = $("#arcBg"), arc = $("#arc");
  function onScroll() {
    const st = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (st / max) * 100 : 0) + "%";
    topbar.classList.toggle("scrolled", st > 40);
    if (!reduceMotion) {
      const r = arc.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) {
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        arcBg.style.transform = `translateY(${p * 90}px) scale(${1.15 + Math.abs(p) * 0.05})`;
      }
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     SECTION DOTS + ACTIVE NAV
     --------------------------------------------------------- */
  const sections = $$("main > section[data-label]");
  const dots = $("#dots");
  sections.forEach((s) => {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.label = s.dataset.label; b.setAttribute("aria-label", s.dataset.label);
    b.addEventListener("click", () => s.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }));
    dots.appendChild(b);
  });
  const navLinks = $$(".topnav a");
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const i = sections.indexOf(en.target);
      $$("button", dots).forEach((b, j) => b.classList.toggle("active", i === j));
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      heroVisible = en.target.id === "hero";
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => secObs.observe(s));

  /* ---------------------------------------------------------
     GENERIC REVEAL
     --------------------------------------------------------- */
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revObs.unobserve(en.target); } });
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el) => { if (!el.closest(".hero")) revObs.observe(el); });

  /* ---------------------------------------------------------
     FOUNDATION — "grace fills the grid"
     --------------------------------------------------------- */
  const gg = $("#graceGrid"), caption = $("#gridCaption");
  const CELLS = 36, GAP_INDEX = 21;
  for (let i = 0; i < CELLS; i++) { const c = document.createElement("div"); c.className = "cell"; gg.appendChild(c); }
  let gridTimers = [];
  function playGrid() {
    gridTimers.forEach(clearTimeout); gridTimers = [];
    const cells = $$(".cell", gg);
    cells.forEach((c) => (c.className = "cell"));
    gg.classList.remove("glow");
    caption.textContent = "A gap in the grid…";
    const order = cells.map((_, i) => i).filter((i) => i !== GAP_INDEX).sort(() => Math.random() - 0.5);
    const speed = reduceMotion ? 0 : 45;
    order.forEach((idx, k) => gridTimers.push(setTimeout(() => cells[idx].classList.add("on"), k * speed)));
    const t1 = order.length * speed + 200;
    gridTimers.push(setTimeout(() => cells[GAP_INDEX].classList.add("gap"), t1));
    gridTimers.push(setTimeout(() => { caption.style.opacity = 0; }, t1 + 1500));
    gridTimers.push(setTimeout(() => {
      cells[GAP_INDEX].classList.add("filled"); gg.classList.add("glow");
      caption.textContent = "…and grace fills it."; caption.style.opacity = 1;
    }, t1 + 1900));
  }
  let gridPlayed = false;
  new IntersectionObserver((en) => {
    if (en[0].isIntersecting && !gridPlayed) { gridPlayed = true; playGrid(); }
  }, { threshold: 0.4 }).observe(gg);
  gg.addEventListener("click", playGrid);
  gg.style.cursor = "pointer"; gg.title = "Click to replay";

  /* ---------------------------------------------------------
     PILLAR TILES (3D tilt)
     --------------------------------------------------------- */
  const pg = $("#pillarGrid");
  PILLARS.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "pillar-tile";
    b.innerHTML = `<div class="num">${i + 1}</div>${icon(p.key)}<span class="name">${p.name}</span><span class="tag">${p.tag}</span>`;
    b.addEventListener("click", () => { setPillar(i); $("#explorer").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); });
    if (!reduceMotion) {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        b.style.transform = `rotateY(${(x - 0.5) * 18}deg) rotateX(${(0.5 - y) * 18}deg) translateZ(6px)`;
        b.style.setProperty("--mx", x * 100 + "%"); b.style.setProperty("--my", y * 100 + "%");
      });
      b.addEventListener("pointerleave", () => (b.style.transform = ""));
    }
    pg.appendChild(b);
  });
  new IntersectionObserver((en, obs) => {
    if (en[0].isIntersecting) { $$(".pillar-tile", pg).forEach((t, i) => setTimeout(() => t.classList.add("in"), i * 70)); obs.disconnect(); }
  }, { threshold: 0.2 }).observe(pg);

  /* ---------------------------------------------------------
     PILLAR EXPLORER
     --------------------------------------------------------- */
  const nav = $("#explorerNav"), stage = $("#stageInner"), stageNum = $("#stageNum"), stageBar = $("#stageBar");
  PILLARS.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", "false");
    b.innerHTML = `<span class="n">${i + 1}</span>${p.name}`;
    b.addEventListener("click", () => setPillar(i));
    nav.appendChild(b);
  });

  function pillarHTML(p, i) {
    let body = `<div class="s-card def${p.ex ? "" : " full"}"><h4>${p.subs || p.standard ? "Definition &amp; Expectation" : "Definition"}</h4><p>${p.def}</p>`;
    if (p.subs) body += `<div class="sub-cards">${p.subs.map((s) => `<div class="sub-card"><strong>${s.t}</strong><span>${s.d}</span></div>`).join("")}</div>`;
    if (p.standard) body += `<div class="sub-cards" style="grid-template-columns:1fr"><div class="sub-card"><strong>Key Operational Standard</strong><span>${p.standard}</span></div></div>`;
    body += `</div>`;
    if (p.ex) body += `<div class="s-card ex"><h4>Practical Example</h4><p>${p.ex}</p></div>`;
    return `
      <div class="stage-head">
        <div class="stage-icon">${icon(p.key)}</div>
        <div><div class="stage-pill">Pillar ${i + 1} · ${p.tag}</div><h3 class="stage-title">${p.name}</h3></div>
      </div>
      <div class="stage-cards">${body}</div>
      ${p.by ? `<div class="handled">Handled by: <b>${p.by}</b></div>` : ""}`;
  }

  let current = -1, swapping = false;
  function setPillar(i, instant) {
    i = (i + PILLARS.length) % PILLARS.length;
    if (i === current || swapping) return;
    current = i;
    $$("button", nav).forEach((b, j) => b.setAttribute("aria-selected", String(i === j)));
    const active = $$("button", nav)[i];
    if (active && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: active.offsetLeft - 20, behavior: "smooth" });
    stageNum.textContent = pad(i + 1);
    stageBar.style.width = ((i + 1) / PILLARS.length) * 100 + "%";
    if (instant || reduceMotion) { stage.innerHTML = pillarHTML(PILLARS[i], i); return; }
    swapping = true;
    stage.classList.remove("swap-in"); stage.classList.add("swap-out");
    setTimeout(() => {
      stage.innerHTML = pillarHTML(PILLARS[i], i);
      stage.classList.remove("swap-out"); void stage.offsetWidth; stage.classList.add("swap-in");
      swapping = false;
    }, 280);
  }
  setPillar(0, true);
  $("#prevPillar").addEventListener("click", () => setPillar(current - 1));
  $("#nextPillar").addEventListener("click", () => setPillar(current + 1));

  const explorerEl = $("#explorer");
  window.addEventListener("keydown", (e) => {
    if (!introDone || e.target.matches("input, textarea")) return;
    const r = explorerEl.getBoundingClientRect();
    if (r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4) {
      if (e.key === "ArrowRight") { setPillar(current + 1); e.preventDefault(); }
      if (e.key === "ArrowLeft") { setPillar(current - 1); e.preventDefault(); }
    }
  });
  let sx = null;
  $("#explorerStage").addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  $("#explorerStage").addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) setPillar(current + (dx < 0 ? 1 : -1));
    sx = null;
  });

  /* ---------------------------------------------------------
     RATING SCALE
     --------------------------------------------------------- */
  const scaleRow = $("#scaleRow"), scaleFill = $("#scaleFill");
  SCALE.forEach((s, i) => {
    const d = document.createElement("div");
    d.className = "scale-tile reveal" + (s.v >= 4 ? " warm" : "");
    d.style.transitionDelay = i * 90 + "ms";
    d.innerHTML = `<div class="v">${s.v}</div><div class="w">${s.w}</div>`;
    const light = () => { $$(".scale-tile", scaleRow).forEach((t, j) => t.classList.toggle("active", j === i)); scaleFill.style.width = (s.v / 5) * 100 + "%"; };
    d.addEventListener("mouseenter", light); d.addEventListener("click", light);
    scaleRow.appendChild(d); revObs.observe(d);
  });
  new IntersectionObserver((en, obs) => {
    if (!en[0].isIntersecting) return; obs.disconnect();
    if (reduceMotion) { scaleFill.style.width = "100%"; return; }
    SCALE.forEach((s, i) => setTimeout(() => {
      $$(".scale-tile", scaleRow).forEach((t, j) => t.classList.toggle("active", j === i));
      scaleFill.style.width = (s.v / 5) * 100 + "%";
    }, 700 + i * 380));
    setTimeout(() => $$(".scale-tile", scaleRow).forEach((t) => t.classList.remove("active")), 700 + 5 * 380 + 600);
  }, { threshold: 0.5 }).observe(scaleRow);

  /* ---------------------------------------------------------
     TIERS — animated rings + count-up
     --------------------------------------------------------- */
  const tierRow = $("#tierRow");
  const C = 2 * Math.PI * 66;
  tierRow.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2b632"/><stop offset="1" stop-color="#e07b1a"/></linearGradient></defs></svg>`;
  TIERS.forEach((t, i) => {
    const d = document.createElement("div");
    d.className = "tier-card reveal" + (t.featured ? " featured" : "");
    d.style.transitionDelay = i * 140 + "ms";
    d.innerHTML = `
      <span class="tier-level">${t.level}</span>
      <div class="tier-name">${t.name}</div>
      <div class="ring">
        <svg viewBox="0 0 160 160"><circle class="track" cx="80" cy="80" r="66" fill="none" stroke-width="12"/>
        <circle class="bar" cx="80" cy="80" r="66" fill="none" stroke-width="12" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg>
        <div class="val"><div><span class="count" data-to="${t.score}">0.0</span><small>of 5.0</small></div></div>
      </div>
      <p class="tier-desc">${t.desc}</p>`;
    tierRow.appendChild(d); revObs.observe(d);
  });
  new IntersectionObserver((en, obs) => {
    if (!en[0].isIntersecting) return; obs.disconnect();
    $$(".tier-card", tierRow).forEach((card, i) => {
      const t = TIERS[i];
      setTimeout(() => {
        $(".bar", card).style.strokeDashoffset = C * (1 - t.score / 5);
        countUp($(".count", card), t.score, 1800);
      }, 300 + i * 220);
    });
  }, { threshold: 0.35 }).observe(tierRow);

  function countUp(el, to, dur) {
    if (reduceMotion) { el.textContent = to.toFixed(1); return; }
    const t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * e).toFixed(1);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------------------------------------------------------
     SELF-ASSESSMENT + RADAR
     --------------------------------------------------------- */
  const STORE = "gpg-assessment-v1";
  const PARTICIPANT_STORE = "gpg-assessment-participants-v1";
  let ratings = PILLARS.map(() => 3);
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || "null");
    if (Array.isArray(saved) && saved.length === PILLARS.length) ratings = saved.map((v) => Math.min(5, Math.max(1, Number(v) || 3)));
  } catch (_) {}
  let participants = { evaluatee: "", evaluator: "", comments: "" };
  try {
    const saved = JSON.parse(localStorage.getItem(PARTICIPANT_STORE) || "null");
    if (saved && typeof saved === "object" && !Array.isArray(saved)) {
      participants.evaluatee = typeof saved.evaluatee === "string" ? saved.evaluatee : "";
      participants.evaluator = typeof saved.evaluator === "string" ? saved.evaluator : "";
      participants.comments = typeof saved.comments === "string" ? saved.comments.slice(0, 1000) : "";
    }
  } catch (_) {}

  const evaluateeName = $("#evaluateeName"), evaluatorName = $("#evaluatorName");
  const evaluatorComments = $("#evaluatorComments"), commentCount = $("#commentCount");
  const printEvaluateeName = $("#printEvaluateeName"), printEvaluatorName = $("#printEvaluatorName");
  const printEvaluatorComments = $("#printEvaluatorComments");
  evaluateeName.value = participants.evaluatee;
  evaluatorName.value = participants.evaluator;
  evaluatorComments.value = participants.comments;
  function updateParticipantNames() {
    participants.evaluatee = evaluateeName.value.trim();
    participants.evaluator = evaluatorName.value.trim();
    participants.comments = evaluatorComments.value;
    printEvaluateeName.textContent = participants.evaluatee || "Not provided";
    printEvaluatorName.textContent = participants.evaluator || "Not provided";
    printEvaluatorComments.textContent = participants.comments || "Not provided";
    commentCount.textContent = `${evaluatorComments.value.length} / 1000 characters`;
    try { localStorage.setItem(PARTICIPANT_STORE, JSON.stringify(participants)); } catch (_) {}
  }
  evaluateeName.addEventListener("input", updateParticipantNames);
  evaluatorName.addEventListener("input", updateParticipantNames);
  evaluatorComments.addEventListener("input", updateParticipantNames);
  updateParticipantNames();

  const sliders = $("#assessSliders");
  PILLARS.forEach((p, i) => {
    const row = document.createElement("div");
    row.className = "slider-row";
    row.innerHTML = `
      <div class="slider-top">
        <label for="r${i}"><span class="n">${pad(i + 1)}</span>${p.name}</label>
        <output id="o${i}" for="r${i}"></output>
      </div>
      <input type="range" id="r${i}" min="1" max="5" step="0.5" value="${ratings[i]}" />`;
    sliders.appendChild(row);
    $("input", row).addEventListener("input", (e) => { ratings[i] = Number(e.target.value); updateAssessment(); });
  });

  const radar = $("#radar"), rctx = radar.getContext("2d");
  let drawn = ratings.slice();
  function drawRadar(vals) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2), S = 520;
    if (radar.width !== S * dpr) { radar.width = S * dpr; radar.height = S * dpr; }
    rctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rctx.clearRect(0, 0, S, S);
    const cx = S / 2, cy = S / 2, R = 150, n = vals.length;
    const pt = (i, v) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; return [cx + Math.cos(a) * R * (v / 5), cy + Math.sin(a) * R * (v / 5)]; };

    // rings
    for (let k = 1; k <= 5; k++) {
      rctx.beginPath();
      for (let i = 0; i <= n; i++) { const [x, y] = pt(i % n, k); i ? rctx.lineTo(x, y) : rctx.moveTo(x, y); }
      rctx.strokeStyle = "rgba(255,255,255,0.09)"; rctx.lineWidth = 1; rctx.stroke();
    }
    // tier thresholds
    [3.5, 4.0, 4.5].forEach((th, k) => {
      rctx.beginPath();
      for (let i = 0; i <= n; i++) { const [x, y] = pt(i % n, th); i ? rctx.lineTo(x, y) : rctx.moveTo(x, y); }
      rctx.setLineDash([4, 5]); rctx.strokeStyle = `rgba(242,182,50,${0.18 + k * 0.1})`; rctx.stroke(); rctx.setLineDash([]);
    });
    // spokes + labels
    rctx.font = "500 13px Outfit, sans-serif"; rctx.textBaseline = "middle";
    const minV = Math.min(...ratings);
    for (let i = 0; i < n; i++) {
      const [x, y] = pt(i, 5);
      rctx.beginPath(); rctx.moveTo(cx, cy); rctx.lineTo(x, y); rctx.strokeStyle = "rgba(255,255,255,0.07)"; rctx.stroke();
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
      const lx = cx + Math.cos(a) * (R + 16), ly = cy + Math.sin(a) * (R + 18);
      rctx.textAlign = Math.abs(Math.cos(a)) < 0.2 ? "center" : Math.cos(a) > 0 ? "left" : "right";
      rctx.fillStyle = ratings[i] === minV && minV < 5 ? "#ffd97a" : "#a9b7cc";
      rctx.fillText(PILLARS[i].name.replace("Professional ", ""), lx, ly);
    }
    // shape
    const grad = rctx.createRadialGradient(cx, cy, 0, cx, cy, R);
    grad.addColorStop(0, "rgba(242,182,50,0.15)"); grad.addColorStop(1, "rgba(224,123,26,0.45)");
    rctx.beginPath();
    vals.forEach((v, i) => { const [x, y] = pt(i, v); i ? rctx.lineTo(x, y) : rctx.moveTo(x, y); });
    rctx.closePath(); rctx.fillStyle = grad; rctx.fill();
    rctx.strokeStyle = "#f2b632"; rctx.lineWidth = 2.2; rctx.shadowColor = "rgba(242,182,50,0.7)"; rctx.shadowBlur = 14; rctx.stroke(); rctx.shadowBlur = 0;
    vals.forEach((v, i) => { const [x, y] = pt(i, v); rctx.beginPath(); rctx.arc(x, y, 4.5, 0, Math.PI * 2); rctx.fillStyle = "#fff"; rctx.fill(); rctx.strokeStyle = "#e07b1a"; rctx.lineWidth = 2; rctx.stroke(); });
  }

  let animId = null;
  function animateRadar() {
    cancelAnimationFrame(animId);
    const step = () => {
      let moving = false;
      drawn = drawn.map((d, i) => { const diff = ratings[i] - d; if (Math.abs(diff) > 0.005) { moving = true; return d + diff * 0.18; } return ratings[i]; });
      drawRadar(drawn);
      if (moving) animId = requestAnimationFrame(step);
    };
    reduceMotion ? (drawn = ratings.slice(), drawRadar(drawn)) : step();
  }

  const avgEl = $("#avgScore"), avgWord = $("#avgWord"), tierChecks = $("#tierChecks"), gapCallout = $("#gapCallout");
  function updateAssessment() {
    const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
    avgEl.textContent = avg.toFixed(2);
    avgWord.textContent = wordFor(avg);
    ratings.forEach((v, i) => ($("#o" + i).textContent = `${v.toFixed(1)} · ${wordFor(v)}`));

    tierChecks.innerHTML = TIERS.map((t) => {
      const pass = avg >= t.score;
      return `<li class="${pass ? "pass" : "fail"}"><b>${pass ? "✓" : "–"} ${t.score.toFixed(1)}</b>${t.name}</li>`;
    }).join("");

    const minV = Math.min(...ratings);
    const gaps = PILLARS.filter((_, i) => ratings[i] === minV);
    $$(".slider-row", sliders).forEach((r, i) => r.classList.toggle("is-gap", ratings[i] === minV && minV < 5));
    if (minV >= 5) {
      gapCallout.innerHTML = "<b>Excellent across every pillar.</b> Keep the standard, and help others fill their grid.";
    } else {
      const next = TIERS.find((t) => avg < t.score);
      const names = gaps.map((g) => g.name).join(", ");
      gapCallout.innerHTML = `Your current gap: <b>${names}</b> (${minV.toFixed(1)}). ` +
        (next ? `You need <b>+${(next.score - avg).toFixed(2)}</b> on your average to reach the <b>${next.name}</b> standard of ${next.score.toFixed(1)}.`
              : `You meet every tier's standard. Grow this pillar next.`);
    }
    try { localStorage.setItem(STORE, JSON.stringify(ratings)); } catch (_) {}
    animateRadar();
  }
  updateAssessment();

  $("#resetAssess").addEventListener("click", () => {
    ratings = PILLARS.map(() => 3);
    $$("input[type=range]", sliders).forEach((s) => (s.value = 3));
    updateAssessment();
  });
  $("#printAssess").addEventListener("click", () => { drawRadar(ratings); window.print(); });

  /* ---------------------------------------------------------
     ARC — embers
     --------------------------------------------------------- */
  if (!reduceMotion) {
    const embers = $("#embers");
    const count = innerWidth < 700 ? 22 : 45;
    for (let i = 0; i < count; i++) {
      const e = document.createElement("span");
      e.className = "ember";
      const s = Math.random() * 3 + 2;
      e.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${6 + Math.random() * 8}s;animation-delay:${-Math.random() * 12}s;--dx:${(Math.random() - 0.5) * 160}px;opacity:${0.4 + Math.random() * 0.6}`;
      embers.appendChild(e);
    }
  }

  // poster tilt + light sweep
  const poster = $("#arcPoster");
  if (!reduceMotion) {
    poster.addEventListener("pointermove", (e) => {
      const r = poster.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      poster.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg)`;
      poster.style.setProperty("--shine", 120 - x * 140 + "%");
    });
    poster.addEventListener("pointerleave", () => { poster.style.transform = ""; poster.style.setProperty("--shine", "120%"); });
  }

  /* ---------------------------------------------------------
     MISSION & VISION — typewriter
     --------------------------------------------------------- */
  const typeTargets = $$(".mv-text[data-type]");
  typeTargets.forEach((el) => (el.innerHTML = '<span class="caret"></span>'));
  const typeObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      typeObs.unobserve(en.target);
      typeWrite(en.target, en.target.dataset.type, en.target.classList.contains("big") ? 1200 : 300);
    });
  }, { threshold: 0.5 });
  typeTargets.forEach((el) => typeObs.observe(el));

  function typeWrite(el, text, delay) {
    const fmt = (s) => s.replace("GRACE", '<span class="grace">GRACE</span>');
    if (reduceMotion) { el.innerHTML = fmt(text); return; }
    let i = 0;
    setTimeout(function tick() {
      i++;
      const shown = text.slice(0, i);
      // only style GRACE once the whole word has been typed
      el.innerHTML = (shown.includes("GRACE") ? fmt(shown) : shown) + '<span class="caret"></span>';
      if (i < text.length) setTimeout(tick, text[i - 1] === "," || text[i - 1] === "." ? 220 : 28);
      else setTimeout(() => { const c = $(".caret", el); if (c) c.remove(); }, 2500);
    }, delay);
  }
})();
