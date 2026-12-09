/* =========================================================
   SADAR LINGKUNGAN — interaksi umum
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Penyimpanan aman ---------- */
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem("sl_" + key); return v === null ? fallback : JSON.parse(v); }
      catch { return fallback; }
    },
    set(key, val) { try { localStorage.setItem("sl_" + key, JSON.stringify(val)); } catch { /* mode privat */ } }
  };

  const icon = (id, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = (n) => n.toLocaleString("id-ID");

  /* ---------- Toast ---------- */
  function toast(html, iconId = "i-leaf") {
    const box = $("#toasts");
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = icon(iconId) + `<span>${html}</span>`;
    box.appendChild(t);
    setTimeout(() => t.remove(), 3100);
  }

  /* ---------- Confetti daun ---------- */
  const confetti = (() => {
    const cv = $("#confetti");
    const ctx = cv.getContext("2d");
    let parts = [], raf = null;
    const colors = ["#91AE8F", "#67836C", "#A8C9AE", "#D9967A", "#90C8D5", "#E5B25A", "#F3E6CC"];
    function resize() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; }
    function leaf(p) {
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(p.s, p.s * Math.abs(Math.cos(p.flip)));
      ctx.fillStyle = p.c;
      ctx.beginPath();
      if (p.shape === 0) { ctx.moveTo(0, -10); ctx.quadraticCurveTo(9, 0, 0, 10); ctx.quadraticCurveTo(-9, 0, 0, -10); }
      else { ctx.rect(-5, -3, 10, 6); }
      ctx.fill(); ctx.restore();
    }
    function tick() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      parts.forEach(p => { p.vy += .12 * devicePixelRatio; p.vx *= .99; p.x += p.vx + Math.sin(p.t) * .6; p.y += p.vy; p.r += p.vr; p.flip += .08; p.t += .05; leaf(p); });
      parts = parts.filter(p => p.y < cv.height + 40);
      if (parts.length) raf = requestAnimationFrame(tick); else { ctx.clearRect(0, 0, cv.width, cv.height); raf = null; }
    }
    return function fire(count = 120, originX = .5, originY = .45) {
      if (reduceMotion) return;
      resize();
      const d = devicePixelRatio;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2, sp = (4 + Math.random() * 9) * d;
        parts.push({ x: innerWidth * originX * d, y: innerHeight * originY * d, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 6 * d,
          r: Math.random() * 6, vr: (Math.random() - .5) * .3, s: (.8 + Math.random() * .9) * d, c: colors[i % colors.length],
          flip: Math.random() * 6, t: Math.random() * 6, shape: Math.random() < .7 ? 0 : 1 });
      }
      if (!raf) tick();
    };
  })();

  /* ---------- Poin Hijau & tanaman ---------- */
  const STAGES = [
    { min: 0, name: "Masih Biji" },
    { min: 30, name: "Mulai Bertunas" },
    { min: 100, name: "Tanaman Muda" },
    { min: 220, name: "Pohon Kecil" },
    { min: 400, name: "Pohon Berbunga" }
  ];
  const stageOf = (pts) => STAGES.reduce((acc, s, i) => (pts >= s.min ? i : acc), 0);

  function plantSVG(stage) {
    const pot = `<path d="M31 74h38l-5 20H36z" fill="#D9967A"/><rect x="28" y="68" width="44" height="9" rx="3" fill="#C27F63"/><ellipse cx="50" cy="69" rx="19" ry="2.6" fill="#7A5A43"/>`;
    let g = "";
    if (stage === 0) g = `<ellipse cx="50" cy="66" rx="5" ry="3.4" fill="#A0764F"/><path d="M48 64c1-1.5 3-1.5 4 0" stroke="#7A5A43" stroke-width="1" fill="none"/>`;
    if (stage === 1) g = `<path d="M50 68V54" stroke="#5E8C64" stroke-width="3" stroke-linecap="round"/><path d="M50 57c-8 0-12-5-12-10 7 0 12 4 12 10z" fill="#91BE8F"/><path d="M50 55c0-7 5-11 12-11 0 7-5 11-12 11z" fill="#7DB07F"/>`;
    if (stage === 2) g = `<path d="M50 68V36" stroke="#5E8C64" stroke-width="3.2" stroke-linecap="round"/><path d="M50 60c-9 0-14-5-14-11 8 0 14 4 14 11z" fill="#91BE8F"/><path d="M50 52c0-8 6-12 14-12 0 8-6 12-14 12z" fill="#7DB07F"/><path d="M50 44c-8 0-12-5-12-10 7 0 12 4 12 10z" fill="#A8C9AE"/><path d="M50 38c0-6 4-10 10-10 0 6-4 10-10 10z" fill="#91BE8F"/>`;
    if (stage >= 3) {
      g = `<path d="M50 68V44M50 54l-8-7M50 50l9-8" stroke="#8B6446" stroke-width="4" stroke-linecap="round" fill="none"/>
      <circle cx="50" cy="32" r="17" fill="#7DB07F"/><circle cx="36" cy="40" r="11" fill="#91BE8F"/><circle cx="64" cy="40" r="11" fill="#91BE8F"/><circle cx="44" cy="24" r="10" fill="#A8C9AE"/><circle cx="58" cy="25" r="9" fill="#8DBB8B"/>`;
      if (stage === 4) g += `<g fill="#F2B8A2"><circle cx="40" cy="30" r="3"/><circle cx="58" cy="36" r="3"/><circle cx="50" cy="22" r="3"/><circle cx="66" cy="30" r="2.6"/><circle cx="34" cy="42" r="2.6"/></g><g fill="#E5B25A"><circle cx="40" cy="30" r="1.1"/><circle cx="58" cy="36" r="1.1"/><circle cx="50" cy="22" r="1.1"/></g>`;
    }
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${pot}<g class="pl-sway"><g class="pl-grow">${g}</g></g></svg>`;
  }

  const Points = {
    value: store.get("points", 0),
    awarded: new Set(store.get("awarded", [])),
    render(animate) {
      const v = this.value, st = stageOf(v);
      $("#pointsNav").textContent = fmt(v);
      $("#pointsPanel").textContent = fmt(v);
      $("#plantMini").innerHTML = plantSVG(st);
      $("#plantBig").innerHTML = plantSVG(st);
      $("#plantStageName").textContent = STAGES[st].name;
      const next = STAGES[st + 1];
      if (next) {
        const span = next.min - STAGES[st].min;
        $("#plantMeter").style.width = Math.min(100, ((v - STAGES[st].min) / span) * 100) + "%";
        $("#plantNext").textContent = `Kumpulkan ${next.min - v} poin lagi untuk menjadi "${next.name}".`;
      } else {
        $("#plantMeter").style.width = "100%";
        $("#plantNext").textContent = "Luar biasa! Tanamanmu sudah tumbuh penuh dan berbunga.";
      }
      if (animate) { const c = $("#plantBtn"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
    },
    /** tambah poin; key opsional = hanya sekali seumur perangkat */
    add(n, reason, key) {
      if (key) { if (this.awarded.has(key)) return false; this.awarded.add(key); store.set("awarded", [...this.awarded]); }
      const before = stageOf(this.value);
      this.value = Math.max(0, this.value + n);
      store.set("points", this.value);
      this.render(true);
      if (reason) toast(`<span class="pts">+${n}</span> Poin Hijau · ${reason}`);
      const after = stageOf(this.value);
      if (after > before) setTimeout(() => { toast(`Tanamanmu tumbuh: <b>${STAGES[after].name}</b>!`, "i-sprout"); confetti(90, .85, .12); }, 700);
      return true;
    },
    reset() { this.value = 0; this.awarded.clear(); store.set("points", 0); store.set("awarded", []); this.render(true); }
  };
  Points.render(false);

  // ekspos untuk games.js
  window.SL = { $, $$, store, icon, shuffle, toast, confetti, Points, fmt, reduceMotion };

  /* ---------- Panel tanaman ---------- */
  const plantBtn = $("#plantBtn"), plantPanel = $("#plantPanel");
  function togglePlant(open) {
    const show = open ?? plantPanel.hidden;
    plantPanel.hidden = !show;
    plantBtn.setAttribute("aria-expanded", show);
  }
  plantBtn.addEventListener("click", (e) => { e.stopPropagation(); togglePlant(); });
  $("[data-close-plant]").addEventListener("click", () => togglePlant(false));
  document.addEventListener("click", (e) => { if (!plantPanel.hidden && !plantPanel.contains(e.target)) togglePlant(false); });
  $("#resetPoints").addEventListener("click", () => {
    if (confirm("Mulai ulang tanaman dari biji? Poin kamu akan kembali ke 0.")) Points.reset();
  });

  /* ---------- Navigasi ---------- */
  const nav = $("#nav"), menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
  const progress = $(".scroll-progress span");
  function onScroll() {
    const y = scrollY;
    nav.classList.toggle("scrolled", y > 10);
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    menuBtn.querySelector("use").setAttribute("href", open ? "#i-x" : "#i-menu");
  }
  menuBtn.addEventListener("click", (e) => { e.stopPropagation(); setMenu(!navLinks.classList.contains("open")); });
  navLinks.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("click", (e) => { if (navLinks.classList.contains("open") && !navLinks.contains(e.target)) setMenu(false); });

  // tautan aktif
  const linkMap = new Map($$("a", navLinks).map(a => [a.getAttribute("href").slice(1), a]));
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        linkMap.forEach(a => a.classList.remove("active"));
        const a = linkMap.get(en.target.id); if (a) a.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => secObs.observe(s));

  /* ---------- Ukuran teks ---------- */
  const SCALES = [1, 1.125, 1.25];
  let scaleIdx = store.get("scale", 0);
  function applyScale() {
    document.documentElement.style.setProperty("--scale", SCALES[scaleIdx]);
    $("#textSizeLabel").textContent = Math.round(SCALES[scaleIdx] * 100) + "%";
    $("#textSizeBtn").setAttribute("aria-label", scaleIdx < SCALES.length - 1 ? "Perbesar ukuran teks" : "Kembalikan ukuran teks");
  }
  applyScale();
  $("#textSizeBtn").addEventListener("click", () => {
    scaleIdx = (scaleIdx + 1) % SCALES.length; store.set("scale", scaleIdx); applyScale();
    toast(`Ukuran teks ${Math.round(SCALES[scaleIdx] * 100)}%`, "i-type");
  });

  /* ---------- Animasi masuk & penghitung ---------- */
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      $$("[data-count]", en.target).forEach(countUp);
      revObs.unobserve(en.target);
    });
  }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  // tunggu layar loading selesai agar animasi masuk terlihat oleh pengunjung
  function whenReady(fn) {
    if (window.__slReady || !document.documentElement.classList.contains("is-loading")) fn();
    else document.addEventListener("sl:ready", fn, { once: true });
  }
  whenReady(() => setTimeout(() => $$(".reveal, .cta").forEach(el => revObs.observe(el)), 250));

  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const end = +el.dataset.count, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = pre + fmt(end) + suf; return; }
    const t0 = performance.now(), dur = 1400;
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + fmt(Math.round(end * e)) + suf;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* =========================================================
     EDUKASI
     ========================================================= */
  // Kode resin
  const resinWrap = $(".resin"), resinDetail = $("#resinDetail");
  const triSVG = (n) => `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="resin-tri" d="M44 16a7 7 0 0 1 12 0l32 56a7 7 0 0 1-6 10.5H18A7 7 0 0 1 12 72Z"/><path class="resin-tri" d="M62 22l-6-6 -1 8" /><text class="resin-num" x="50" y="72" text-anchor="middle">${n}</text></svg>`;
  DATA.resin.forEach((r, i) => {
    const b = document.createElement("button");
    b.className = "resin-btn"; b.type = "button";
    b.setAttribute("role", "tab"); b.setAttribute("aria-selected", i === 0); b.tabIndex = i === 0 ? 0 : -1;
    b.innerHTML = triSVG(r.code) + `<small>${r.name.split(" ")[0]}</small>`;
    b.addEventListener("click", () => selectResin(i));
    b.addEventListener("keydown", (e) => arrowNav(e, $$(".resin-btn"), selectResin));
    resinWrap.appendChild(b);
  });
  function selectResin(i) {
    const r = DATA.resin[i];
    $$(".resin-btn").forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
    const lvl = r.recycle;
    resinDetail.innerHTML = `
      <div class="rd-code">${r.code}</div>
      <div class="rd-main"><h4>${r.name}</h4><p class="full">${r.full}</p><p><b>Contoh:</b> ${r.examples}</p></div>
      <div class="rd-side">
        <h5>Bisa didaur ulang?</h5>
        <div class="rd-dots l${lvl}"><i class="${lvl >= 1 ? "on" : ""}"></i><i class="${lvl >= 2 ? "on" : ""}"></i><i class="${lvl >= 3 ? "on" : ""}"></i></div>
        <p class="rd-recycle">${r.recycleText}</p>
        <h5>Tips</h5><p>${r.tip}</p>
      </div>`;
    resinDetail.classList.remove("anim-in"); void resinDetail.offsetWidth; resinDetail.classList.add("anim-in");
  }
  selectResin(0);

  function arrowNav(e, list, cb) {
    const i = list.indexOf(e.currentTarget);
    let n = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % list.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + list.length) % list.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = list.length - 1;
    if (n !== null) { e.preventDefault(); cb(n); list[n].focus(); }
  }

  // Tab dampak
  const tabs = $$("#dampak [role=tab]");
  function selectTab(i) {
    tabs.forEach((t, j) => {
      t.setAttribute("aria-selected", j === i); t.tabIndex = j === i ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = j !== i;
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(i));
    t.addEventListener("keydown", (e) => arrowNav(e, tabs, selectTab));
  });

  // Mesin waktu
  const range = $("#timeRange"), baseYear = new Date().getFullYear();
  $("#yearNow").textContent = baseYear;
  $("#yearFoot").textContent = baseYear;
  const timeList = $("#timeItems");
  timeList.innerHTML = DATA.decay.map(d => `<li data-y="${d.years}"><span class="t-emoji" aria-hidden="true">${d.emoji}</span><div><b>${d.name}</b><small>${d.label}</small></div></li>`).join("");
  function updateTime() {
    const v = +range.value;
    range.style.setProperty("--fill", (v / range.max * 100) + "%");
    $("#yearLabel").textContent = baseYear + v;
    $("#yearsPassed").textContent = v === 0 ? "baru saja dibuang" : `${v} tahun berlalu`;
    let doneCount = 0;
    $$("li", timeList).forEach(li => { const done = v > 0 && v >= +li.dataset.y; li.classList.toggle("done", done); if (done) doneCount++; });
    range.setAttribute("aria-valuetext", `${v} tahun, ${doneCount} dari ${DATA.decay.length} sampah sudah terurai`);
    if (v >= 600) Points.add(5, "Menjelajah mesin waktu", "time");
  }
  range.addEventListener("input", updateTime);
  updateTime();

  /* =========================================================
     TIPS
     ========================================================= */
  const calcState = Object.fromEntries(DATA.calc.map(c => [c.id, store.get("calc", {})[c.id] ?? c.start]));
  const calcColors = ["#F3E0B5", "#A9D2DD", "#E8B49C", "#C9DEC5", "#F2C6B3", "#FFFCF6"];
  const steppers = $("#steppers");
  steppers.innerHTML = DATA.calc.map(c => `
    <div class="stepper">
      <span class="st-emoji" aria-hidden="true">${c.emoji}</span>
      <span class="st-name" id="lbl-${c.id}">${c.name}</span>
      <div class="st-ctrl">
        <button type="button" data-id="${c.id}" data-d="-1" aria-label="Kurangi ${c.name}">${icon("i-minus")}</button>
        <output id="out-${c.id}" aria-labelledby="lbl-${c.id}" aria-live="polite">${calcState[c.id]}</output>
        <button type="button" data-id="${c.id}" data-d="1" aria-label="Tambah ${c.name}">${icon("i-plus")}</button>
      </div>
    </div>`).join("");
  $("#calcBar").innerHTML = DATA.calc.map((c, i) => `<i style="background:${calcColors[i]}" title="${c.name}"></i>`).join("");

  let calcTouched = false;
  steppers.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-id]"); if (!b) return;
    const id = b.dataset.id;
    calcState[id] = Math.max(0, Math.min(99, calcState[id] + +b.dataset.d));
    $("#out-" + id).textContent = calcState[id];
    store.set("calc", calcState);
    renderCalc();
    if (!calcTouched) { calcTouched = true; Points.add(5, "Menghitung jejak plastik", "calc"); }
  });

  function renderCalc() {
    let pieces = 0, grams = 0, top = null, topW = -1;
    const weights = DATA.calc.map(c => {
      const n = calcState[c.id] * 52, w = n * c.grams;
      pieces += n; grams += w;
      if (calcState[c.id] > 0 && n > topW) { topW = n; top = c; }
      return w;
    });
    $("#calcYear").textContent = fmt(pieces);
    const kg = grams / 1000;
    $("#calcKg").textContent = kg.toLocaleString("id-ID", { maximumFractionDigits: 1 });
    $$("#calcBar i").forEach((el, i) => { el.style.flexGrow = grams ? weights[i] / grams : 0; });
    if (!pieces) {
      $("#calcCompare").textContent = "Wah, hebat! Kamu tidak memakai plastik sekali pakai sama sekali.";
      $("#calcTip").innerHTML = "";
      return;
    }
    const hundred = kg * 100;
    $("#calcCompare").innerHTML = `Kalau 100 orang di lingkunganmu punya kebiasaan yang sama, totalnya <b>${hundred.toLocaleString("id-ID", { maximumFractionDigits: 0 })} kg</b> plastik setahun. Itu kira-kira seberat <b>${Math.max(1, Math.round(hundred / 100))} sepeda motor</b>.`;
    $("#calcTip").innerHTML = top ? `<b>Mulai dari sini:</b> ${top.name.toLowerCase()} paling banyak kamu pakai. ${top.swap}` : "";
  }
  renderCalc();

  // Kartu tukar
  const swaps = $("#swaps");
  swaps.innerHTML = DATA.swaps.map((s, i) => `
    <button class="swap" type="button" aria-pressed="false" aria-label="${s.from}. Ketuk untuk melihat pengganti">
      <span class="swap-inner">
        <span class="swap-face swap-front">
          <span class="swap-emoji" aria-hidden="true">${s.fromEmoji}</span>
          <span class="swap-label">Kurangi</span>
          <span class="swap-name">${s.from}</span>
          <span class="swap-hint">${icon("i-refresh")} Ketuk untuk tukar</span>
        </span>
        <span class="swap-face swap-back">
          <span class="swap-emoji" aria-hidden="true">${s.toEmoji}</span>
          <span class="swap-label">Ganti dengan</span>
          <span class="swap-name">${s.to}</span>
          <span class="swap-why">${s.why}</span>
        </span>
      </span>
    </button>`).join("");
  swaps.addEventListener("click", (e) => {
    const card = e.target.closest(".swap"); if (!card) return;
    const on = card.classList.toggle("flipped");
    card.setAttribute("aria-pressed", on);
    const i = $$(".swap", swaps).indexOf(card);
    card.setAttribute("aria-label", on ? `${DATA.swaps[i].to}. ${DATA.swaps[i].why}` : `${DATA.swaps[i].from}. Ketuk untuk melihat pengganti`);
    if ($$(".swap.flipped", swaps).length === DATA.swaps.length) Points.add(10, "Semua kebiasaan sudah ditukar", "swaps");
  });

  // Tip harian
  const dayOfYear = Math.floor((Date.now() - new Date(baseYear, 0, 0)) / 864e5);
  let tipIdx = dayOfYear % DATA.tips.length;
  const tipEl = $("#dailyTip");
  function showTip() { tipEl.textContent = DATA.tips[tipIdx]; tipEl.classList.remove("swap-in"); void tipEl.offsetWidth; tipEl.classList.add("swap-in"); }
  showTip();
  $("#nextTip").addEventListener("click", () => { tipIdx = (tipIdx + 1) % DATA.tips.length; showTip(); });

  /* =========================================================
     DAUR ULANG — siklus
     ========================================================= */
  const cycle = $("#cycle"), cycleInfo = $("#cycleInfo"), nodes = $$(".cnode", cycle);
  let cycIdx = 0, cycTimer = null, cycUser = false;
  function setCycle(i) {
    cycIdx = i;
    nodes.forEach((n, j) => { n.classList.toggle("is-on", j === i); n.setAttribute("aria-pressed", j === i); });
    const c = DATA.cycle[i];
    cycleInfo.innerHTML = `<span class="ci-tag ci-${c.color}">${c.tag}</span><h3>${c.title}</h3><p>${c.text}</p><a href="${c.link}">${c.linkText} ${icon("i-arrow")}</a><div class="ci-dots">${DATA.cycle.map((_, j) => `<i class="${j === i ? "on" : ""}"></i>`).join("")}</div>`;
    cycleInfo.classList.remove("anim-in"); void cycleInfo.offsetWidth; cycleInfo.classList.add("anim-in");
  }
  nodes.forEach((n, i) => n.addEventListener("click", () => { cycUser = true; clearInterval(cycTimer); setCycle(i); }));
  setCycle(0);
  new IntersectionObserver(([en]) => {
    clearInterval(cycTimer);
    if (en.isIntersecting && !cycUser && !reduceMotion) cycTimer = setInterval(() => setCycle((cycIdx + 1) % 3), 4500);
  }, { threshold: .4 }).observe(cycle);

  /* =========================================================
     GALERI + LIGHTBOX
     ========================================================= */
  const catName = { pantai: "Bersih Pantai", gotong: "Gotong Royong", sekolah: "Sekolah & Kampus" };
  const gallery = $("#gallery");
  gallery.innerHTML = DATA.gallery.map((g, i) => `
    <button class="g-card reveal" style="--d:${(i % 3) * .08}s" type="button" data-i="${i}" data-cat="${g.cat}" aria-label="Perbesar: ${g.title}">
      <span class="g-tag">${catName[g.cat]}</span>
      <img src="${g.src}" alt="" loading="lazy" width="400" height="300">
      <figcaption><b>${g.title}</b><small>${g.desc}</small></figcaption>
    </button>`).join("");
  $$(".g-card", gallery).forEach(el => revObs.observe(el));

  $("#galFilter").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    $$("#galFilter .chip").forEach(c => c.classList.toggle("is-on", c === b));
    const f = b.dataset.f;
    $$(".g-card", gallery).forEach(c => {
      const show = f === "semua" || c.dataset.cat === f;
      c.classList.toggle("hide", !show);
      if (show) { c.classList.add("in"); c.classList.remove("show"); void c.offsetWidth; c.classList.add("show"); }
    });
  });

  const lb = $("#lightbox"); let lbIdx = 0, lastFocus = null;
  function visibleGal() { return $$(".g-card:not(.hide)", gallery).map(c => +c.dataset.i); }
  function openLB(i) { lbIdx = i; renderLB(); openModal(lb); }
  function renderLB() {
    const g = DATA.gallery[lbIdx];
    $("#lbImg").src = g.src; $("#lbImg").alt = g.title;
    $("#lbCap").innerHTML = `<b>${g.title}</b><span class="muted">${g.desc}</span>`;
  }
  function stepLB(d) { const v = visibleGal(); const p = v.indexOf(lbIdx); lbIdx = v[(p + d + v.length) % v.length]; renderLB(); }
  gallery.addEventListener("click", (e) => { const c = e.target.closest(".g-card"); if (c) openLB(+c.dataset.i); });
  $("#lbPrev").addEventListener("click", () => stepLB(-1));
  $("#lbNext").addEventListener("click", () => stepLB(1));

  /* ---------- Modal umum ---------- */
  function openModal(m) {
    lastFocus = document.activeElement;
    m.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => $(".icon-close", m)?.focus(), 50);
  }
  function closeModal(m) {
    m.hidden = true;
    document.body.style.overflow = "";
    lastFocus?.focus?.();
  }
  $$(".modal").forEach(m => m.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(m); }));
  document.addEventListener("keydown", (e) => {
    const open = $(".modal:not([hidden])");
    if (e.key === "Escape") {
      if (open) closeModal(open);
      else if (!plantPanel.hidden) togglePlant(false);
      else if (navLinks.classList.contains("open")) setMenu(false);
    }
    if (open === lb && e.key === "ArrowRight") stepLB(1);
    if (open === lb && e.key === "ArrowLeft") stepLB(-1);
    // jebakan fokus sederhana dalam modal
    if (open && e.key === "Tab") {
      const f = $$("button, a[href], input, [tabindex]:not([tabindex='-1'])", open).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* =========================================================
     ARTIKEL
     ========================================================= */
  const readSet = new Set(store.get("read", []));
  const artWrap = $("#articles");
  artWrap.innerHTML = DATA.articles.map((a, i) => `
    <button class="a-card reveal ${i === 0 ? "featured" : ""} ${readSet.has(a.id) ? "read-done" : ""}" style="--d:${(i % 3) * .08}s" type="button" data-id="${a.id}" data-cat="${a.cat}">
      <span class="a-cover cv-${a.color}">${a.img ? `<img src="${a.img}" alt="" loading="lazy">` : icon(a.icon)}</span>
      <span class="a-body">
        <span class="a-meta"><span class="cat">${a.cat}</span><span class="read">${icon("i-clock")} ${a.min} menit</span></span>
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
        <span class="a-more">Baca selengkapnya ${icon("i-arrow")}</span>
      </span>
    </button>`).join("");
  $$(".a-card", artWrap).forEach(el => revObs.observe(el));

  $("#artFilter").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    $$("#artFilter .chip").forEach(c => c.classList.toggle("is-on", c === b));
    const f = b.dataset.f;
    $$(".a-card", artWrap).forEach(c => {
      const show = f === "semua" || c.dataset.cat === f;
      c.classList.toggle("hide", !show);
      if (show) { c.classList.add("in"); c.classList.remove("show"); void c.offsetWidth; c.classList.add("show"); }
    });
  });

  const artModal = $("#artModal"), artScroll = $("#artScroll");
  let curArt = null;
  artWrap.addEventListener("click", (e) => {
    const c = e.target.closest(".a-card"); if (!c) return;
    curArt = DATA.articles.find(a => a.id === c.dataset.id);
    $("#artCover").className = "art-cover cv-" + curArt.color;
    $("#artCover").innerHTML = icon(curArt.icon);
    $("#artMeta").textContent = `${curArt.cat} · ${curArt.min} menit baca`;
    $("#artTitle").textContent = curArt.title;
    $("#artContent").innerHTML = curArt.body;
    $("#artDone").hidden = true;
    $("#readBar").style.width = "0";
    openModal(artModal);
    artScroll.scrollTop = 0;
    requestAnimationFrame(checkRead);
  });
  function checkRead() {
    if (!curArt) return;
    const max = artScroll.scrollHeight - artScroll.clientHeight;
    const k = max <= 4 ? 1 : artScroll.scrollTop / max;
    $("#readBar").style.width = (k * 100) + "%";
    if (k > .96 && $("#artDone").hidden) {
      const first = !readSet.has(curArt.id);
      readSet.add(curArt.id); store.set("read", [...readSet]);
      $(`.a-card[data-id="${curArt.id}"]`)?.classList.add("read-done");
      if (first) { Points.add(5, "Artikel selesai dibaca", "read-" + curArt.id); $("#artDone").hidden = false; }
    }
  }
  artScroll.addEventListener("scroll", checkRead, { passive: true });

  /* =========================================================
     KONTAK
     ========================================================= */
  const form = $("#contactForm");
  const pesan = $("#cPesan");
  pesan.addEventListener("input", () => { $("#cCount").textContent = `${pesan.value.length} / 600`; });
  function setInvalid(id, bad) { $("#" + id).closest(".field").classList.toggle("invalid", bad); }
  ["cNama", "cEmail", "cPesan"].forEach(id => $("#" + id).addEventListener("input", () => setInvalid(id, false)));

  const btn = $(".btn-send", form), btnLabel = $("span", btn);
  const errBox = $("#sendErr"), errText = $("#sendErrText"), mailtoBtn = $("#sendMailto");
  const wait = ms => new Promise(r => setTimeout(r, ms));

  // Kirim ke email lewat FormSubmit (tanpa server). Melempar error jika gagal.
  async function sendEmail(d) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(DATA.contactEmail)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `[Sadar Lingkungan] ${d.jenis} dari ${d.nama}`,
          _template: "table",
          Nama: d.nama,
          email: d.email || "(tidak diisi)",
          "Jenis pesan": d.jenis,
          Pesan: d.pesan,
          Waktu: new Date().toLocaleString("id-ID")
        }),
        signal: ctrl.signal
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== "true") throw new Error(json.message || `HTTP ${res.status}`);
    } finally { clearTimeout(timer); }
  }

  function showSent(nama, text) {
    $("#sentName").textContent = nama.split(" ")[0];
    $("#sentText").textContent = text;
    $("#sent").hidden = false;
    Points.add(5, "Mengirim saran", "contact");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (btn.disabled) return;
    const nama = $("#cNama").value.trim(), email = $("#cEmail").value.trim(), msg = pesan.value.trim();
    const badNama = !nama, badEmail = email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), badMsg = msg.length < 10;
    setInvalid("cNama", badNama); setInvalid("cEmail", !!badEmail); setInvalid("cPesan", badMsg);
    if (badNama || badEmail || badMsg) { form.querySelector(".invalid input, .invalid textarea")?.focus(); return; }
    if (form.elements._honey.value) return; // diisi bot

    const jenis = form.querySelector("input[name=jenis]:checked").value;
    const data = { nama, email, jenis, pesan: msg };
    // cadangan di perangkat
    const list = store.get("messages", []);
    list.push({ ...data, waktu: new Date().toISOString() });
    store.set("messages", list);

    errBox.hidden = true;
    if (!DATA.contactEmail) {
      showSent(nama, "Pesanmu sudah tercatat. Satu langkah kecil darimu sangat berarti.");
      return;
    }

    btn.disabled = true; btn.classList.add("sending"); btnLabel.textContent = "Mengirim…";
    try {
      await Promise.all([sendEmail(data), wait(reduceMotion ? 0 : 600)]);
      btn.classList.add("flying");
      await wait(reduceMotion ? 0 : 850);
      showSent(nama, "Pesanmu sudah terkirim ke email tim Sadar Lingkungan. Terima kasih atas masukannya!");
    } catch (err) {
      const subject = encodeURIComponent(`[Sadar Lingkungan] ${jenis} dari ${nama}`);
      const body = encodeURIComponent(`${msg}\n\n— ${nama}${email ? " (" + email + ")" : ""}`);
      mailtoBtn.href = `mailto:${DATA.contactEmail}?subject=${subject}&body=${body}`;
      errText.textContent = location.protocol === "file:"
        ? "Pengiriman otomatis hanya berfungsi saat website dibuka dari hosting, bukan dari file di komputer. Kamu tetap bisa mengirim lewat aplikasi email."
        : "Pesan belum berhasil terkirim. Periksa koneksi internet lalu coba lagi, atau kirim lewat aplikasi email.";
      errBox.hidden = false;
      console.warn("Gagal mengirim pesan:", err);
    } finally {
      btn.disabled = false; btn.classList.remove("sending", "flying"); btnLabel.textContent = "Kirim";
    }
  });
  $("#sendAgain").addEventListener("click", () => {
    form.reset(); $("#cCount").textContent = "0 / 600"; $("#sent").hidden = true; errBox.hidden = true; $("#cNama").focus();
  });
})();
