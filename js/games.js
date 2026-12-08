/* =========================================================
   SADAR LINGKUNGAN — mini games & tantangan
   ========================================================= */
(() => {
  "use strict";
  const { $, $$, store, icon, shuffle, toast, confetti, Points, reduceMotion } = window.SL;

  /* =========================================================
     GAME: PILAH SAMPAH
     ========================================================= */
  const G = {
    stage: $("#gameStage"), start: $("#gStart"), arena: $("#gArena"), end: $("#gEnd"),
    item: $("#gItem"), bins: $$(".g-bin"), fb: $("#gFeedback"),
    mode: "timed", queue: [], cur: null, idx: 0, score: 0, correct: 0, answered: 0, combo: 0,
    time: 60, timer: null, lock: false, mistakes: new Map(), total: 16
  };
  G.best = store.get("gBest", 0);
  $("#gBest").textContent = G.best;

  function gShow(screen) {
    [G.start, G.arena, G.end].forEach(s => { s.hidden = s !== screen; });
  }

  function gStart() {
    G.mode = $("input[name=gmode]:checked").value;
    G.queue = shuffle(DATA.sortItems);
    G.idx = 0; G.score = 0; G.correct = 0; G.answered = 0; G.combo = 0; G.mistakes.clear();
    G.time = 60;
    $("#gScore").textContent = 0;
    $("#gTime").textContent = G.mode === "timed" ? 60 : "∞";
    $("#gTime").classList.remove("low");
    G.fb.textContent = ""; G.fb.className = "g-feedback";
    $("#gCombo").textContent = "";
    gShow(G.arena);
    gNext(true);
    clearInterval(G.timer);
    if (G.mode === "timed") {
      G.timer = setInterval(() => {
        G.time--;
        const t = $("#gTime"); t.textContent = G.time; t.classList.toggle("low", G.time <= 10);
        if (G.time <= 0) gEnd();
      }, 1000);
    }
    G.item.focus({ preventScroll: true });
    G.stage.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  }

  function gNext(first) {
    if (G.mode === "relax" && G.idx >= G.total) return gEnd();
    if (G.idx >= G.queue.length) { G.queue = G.queue.concat(shuffle(DATA.sortItems)); }
    G.cur = G.queue[G.idx];
    G.idx++;
    $("#gEmoji").textContent = G.cur.emoji;
    $("#gName").textContent = G.cur.name;
    G.item.setAttribute("aria-label", `Sampah: ${G.cur.name}. Pilih tempat sampah yang benar.`);
    $("#gCount").textContent = G.mode === "relax" ? `${G.idx} / ${G.total}` : `Sampah ke-${G.idx}`;
    G.item.className = "g-item";
    G.item.style.transform = "";
    void G.item.offsetWidth;
    G.item.classList.add("enter");
    G.lock = false;
    if (!first) G.item.focus({ preventScroll: true });
  }

  function gChoose(bin, binEl) {
    if (G.lock || G.arena.hidden) return;
    G.lock = true;
    G.answered++;
    const ok = bin === G.cur.bin;
    binEl = binEl || $(`.g-bin[data-bin="${bin}"]`);
    binEl.classList.remove("ok", "no"); void binEl.offsetWidth;

    if (ok) {
      G.correct++; G.combo++;
      const gain = 10 + (G.combo >= 3 ? 5 : 0);
      G.score += gain;
      $("#gScore").textContent = G.score;
      binEl.classList.add("ok");
      G.fb.className = "g-feedback ok";
      G.fb.textContent = `Benar! ${G.cur.why}`;
      if (G.combo >= 3) { const c = $("#gCombo"); c.textContent = `Kombo ×${G.combo} · +5`; c.classList.remove("show"); void c.offsetWidth; c.classList.add("show"); }
      flyPoints("+" + gain, binEl);
      // animasi masuk ke tong
      const a = G.item.getBoundingClientRect(), b = binEl.getBoundingClientRect();
      const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + 10 - (a.top + a.height / 2);
      G.item.classList.remove("dragging", "enter");
      G.item.classList.add("gone");
      G.item.style.transform = `translate(${dx}px, ${dy}px) scale(.2) rotate(20deg)`;
      setTimeout(() => gNext(), reduceMotion ? 200 : 650);
    } else {
      G.combo = 0;
      $("#gCombo").textContent = "";
      binEl.classList.add("no");
      G.mistakes.set(G.cur.name, G.cur.bin);
      G.fb.className = "g-feedback no";
      G.fb.innerHTML = `Belum tepat. <b>${G.cur.name}</b> masuk ke <b>${DATA.binNames[G.cur.bin]}</b>. ${G.cur.why}`;
      G.item.classList.remove("dragging", "enter");
      G.item.style.transform = "";
      G.item.classList.add("shake");
      setTimeout(() => gNext(), reduceMotion ? 900 : 1900);
    }
  }

  function gEnd() {
    clearInterval(G.timer);
    G.lock = true;
    const acc = G.answered ? Math.round(G.correct / G.answered * 100) : 0;
    const isBest = G.score > G.best;
    if (isBest) { G.best = G.score; store.set("gBest", G.best); $("#gBest").textContent = G.best; }
    $("#gEndTitle").textContent = acc >= 90 ? "Jago memilah!" : acc >= 60 ? "Hebat, hampir sempurna!" : "Terus berlatih, ya!";
    $("#gEndText").innerHTML = `Skor <b>${G.score}</b> · ${G.correct} dari ${G.answered} benar (${acc}%)${isBest && G.score ? " · <b>Rekor baru!</b>" : ""}`;
    const rev = $("#gReview");
    rev.innerHTML = G.mistakes.size
      ? [...G.mistakes].map(([n, b]) => `<li>${n} → <b>${DATA.binNames[b]}</b></li>`).join("")
      : "";
    gShow(G.end);
    if (G.correct) Points.add(Math.min(G.correct, 20), "Main Pilah Sampah");
    if (acc >= 80 && G.answered >= 5) confetti(110);
  }

  function flyPoints(txt, el) {
    if (reduceMotion) return;
    const r = el.getBoundingClientRect();
    const s = document.createElement("span");
    s.className = "fly-pts"; s.textContent = txt;
    s.style.left = (r.left + r.width / 2 - 16) + "px"; s.style.top = (r.top - 10) + "px";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }

  $("#gStartBtn").addEventListener("click", gStart);
  $("#gAgain").addEventListener("click", gStart);
  $("#gStop").addEventListener("click", gEnd);
  G.bins.forEach(b => b.addEventListener("click", () => gChoose(b.dataset.bin, b)));

  // keyboard: 1–4
  document.addEventListener("keydown", (e) => {
    if (G.arena.hidden || G.lock || /input|textarea|select/i.test(e.target.tagName)) return;
    const map = { "1": "organik", "2": "anorganik", "3": "b3", "4": "residu" };
    if (map[e.key]) gChoose(map[e.key]);
  });

  // seret (mouse & sentuh)
  let drag = null;
  G.item.addEventListener("pointerdown", (e) => {
    if (G.lock) return;
    e.preventDefault(); // cegah seleksi teks saat menyeret dengan mouse
    drag = { x: e.clientX, y: e.clientY, moved: false, over: null };
    G.item.setPointerCapture(e.pointerId);
    G.item.classList.remove("enter", "back", "shake");
  });
  G.item.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    drag.moved = true;
    G.item.classList.add("dragging");
    G.item.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx / 20}deg) scale(1.05)`;
    const hit = G.bins.find(b => { const r = b.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top - 20 && e.clientY < r.bottom; });
    if (hit !== drag.over) { drag.over?.classList.remove("hot"); hit?.classList.add("hot"); drag.over = hit; }
  });
  function endDrag() {
    if (!drag) return;
    const d = drag; drag = null;
    G.bins.forEach(b => b.classList.remove("hot"));
    if (d.over) { gChoose(d.over.dataset.bin, d.over); return; }
    G.item.classList.remove("dragging");
    G.item.classList.add("back");
    G.item.style.transform = "";
    if (!d.moved && !G.lock) { G.fb.className = "g-feedback"; G.fb.textContent = "Seret sampah ke tempat yang benar, atau ketuk salah satu tempat sampah di bawah."; }
  }
  G.item.addEventListener("pointerup", endDrag);
  G.item.addEventListener("pointercancel", endDrag);

  // jeda saat tab disembunyikan
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && G.timer && !G.arena.hidden) { clearInterval(G.timer); G.timer = null; G.paused = true; }
    else if (!document.hidden && G.paused && !G.arena.hidden) {
      G.paused = false;
      G.timer = setInterval(() => { G.time--; const t = $("#gTime"); t.textContent = G.time; t.classList.toggle("low", G.time <= 10); if (G.time <= 0) gEnd(); }, 1000);
    }
  });

  /* =========================================================
     TANTANGAN
     ========================================================= */
  const done = new Set(store.get("ch", []));
  const chList = $("#chList");
  $("#chTotal").textContent = DATA.challenges.length;
  chList.innerHTML = DATA.challenges.map(c => `
    <li><button class="ch-item" type="button" data-id="${c.id}" aria-pressed="${done.has(c.id)}">
      <span class="ch-box">${icon("i-check")}</span>
      <span class="ch-text">${c.text}</span>
      <span class="ch-pts">+${c.pts}</span>
    </button></li>`).join("");

  const badgesEl = $("#badges");
  badgesEl.innerHTML = DATA.badges.map((b, i) => `
    <div class="badge" data-i="${i}">
      <div class="badge-medal">${icon(b.icon)}</div>
      <b>${b.name}</b><small>${b.desc}</small>
    </div>`).join("");

  function renderCh(fromUser) {
    const n = done.size, total = DATA.challenges.length, pct = Math.round(n / total * 100);
    $("#chDone").textContent = n;
    $("#chPct").textContent = pct + "%";
    $("#chRing").style.setProperty("--p", pct);
    $$(".badge", badgesEl).forEach((el, i) => {
      const on = n >= DATA.badges[i].need, was = el.classList.contains("on");
      el.classList.toggle("on", on);
      if (on && !was && fromUser) {
        el.classList.remove("just"); void el.offsetWidth; el.classList.add("just");
        setTimeout(() => toast(`Lencana baru: <b>${DATA.badges[i].name}</b>`, "i-trophy"), 400);
      }
    });
    if (fromUser && n === total) setTimeout(() => confetti(180), 300);
  }
  renderCh(false);

  function toggleChallenge(id, force) {
    const btn = $(`.ch-item[data-id="${id}"]`);
    const on = force ?? !done.has(id);
    if (on) done.add(id); else done.delete(id);
    btn.setAttribute("aria-pressed", on);
    store.set("ch", [...done]);
    if (on) {
      const c = DATA.challenges.find(x => x.id === id);
      Points.add(c.pts, "Tantangan selesai", "ch-" + id);
      if (!reduceMotion) { const r = btn.getBoundingClientRect(); confetti(30, (r.left + 30) / innerWidth, r.top / innerHeight); }
    }
    renderCh(true);
  }
  chList.addEventListener("click", (e) => { const b = e.target.closest(".ch-item"); if (b) toggleChallenge(b.dataset.id); });
  $("#chReset").addEventListener("click", () => {
    if (!done.size) return;
    if (!confirm("Ulangi semua tantangan dari awal? (Poin yang sudah didapat tetap tersimpan.)")) return;
    done.clear(); store.set("ch", []);
    $$(".ch-item").forEach(b => b.setAttribute("aria-pressed", "false"));
    renderCh(false);
  });

  // 7 hari
  const week = store.get("week", Array(7).fill(false));
  const weekEl = $("#week");
  const leafSVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20C4 11 10 5 20 4c1 10-5 16-15 16Z" fill="#7DB07F"/><path d="M20 4 6 19" stroke="#4E7A4F" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  weekEl.innerHTML = DATA.weekDays.map((d, i) => `<button class="day" type="button" data-i="${i}" aria-pressed="${week[i]}" aria-label="Hari ${i + 1}, ${d}"><span class="day-leaf">${leafSVG}</span>${d}</button>`).join("");
  function renderWeek(fromUser) {
    const n = week.filter(Boolean).length;
    const msgs = ["Ayo mulai hari ini!", "Langkah pertama sudah diambil!", "Dua hari, mantap!", "Sudah 3 hari, pertahankan!", "Lebih dari setengah jalan!", "5 hari! Sedikit lagi.", "Satu hari lagi, kamu pasti bisa!", "7 hari tanpa kresek. Luar biasa!"];
    $("#weekMsg").textContent = msgs[n];
    if (fromUser && n === 7) {
      confetti(140);
      if (!done.has("c1")) setTimeout(() => toggleChallenge("c1", true), 600);
    }
  }
  weekEl.addEventListener("click", (e) => {
    const b = e.target.closest(".day"); if (!b) return;
    const i = +b.dataset.i;
    week[i] = !week[i];
    b.setAttribute("aria-pressed", week[i]);
    store.set("week", week);
    renderWeek(true);
  });
  renderWeek(false);

  /* ---------- Kartu komitmen (canvas) ---------- */
  const pForm = $("#pledgeForm"), cv = $("#pledgeCanvas");
  pForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameEl = $("#pledgeName");
    const name = nameEl.value.trim();
    if (!name) { nameEl.closest(".field").classList.add("invalid"); nameEl.focus(); setTimeout(() => nameEl.closest(".field").classList.remove("invalid"), 500); return; }
    try { await Promise.all(["700 80px Fredoka", "600 40px Fredoka", "italic 500 60px Lora", "500 30px 'Plus Jakarta Sans'"].map(f => document.fonts.load(f))); } catch { /* lanjut dengan font cadangan */ }
    drawPledge(name, $("#pledgeText").value);
    const url = cv.toDataURL("image/png");
    const dl = $("#pledgeDownload");
    dl.href = url;
    dl.download = `kartu-komitmen-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    $("#pledgeOut").hidden = false;
    Points.add(10, "Membuat kartu komitmen", "pledge");
    // tombol bagikan (jika didukung)
    const shareBtn = $("#pledgeShare");
    cv.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], "kartu-komitmen.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        shareBtn.hidden = false;
        shareBtn.onclick = () => navigator.share({ files: [file], title: "Kartu Komitmen Sadar Lingkungan", text: "Aku ikut mengurangi sampah plastik! #SadarLingkungan" }).catch(() => {});
      }
    });
    $("#pledgeOut").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  });

  function drawPledge(name, text) {
    const c = cv.getContext("2d"), W = 1080, H = 1080;
    c.clearRect(0, 0, W, H);
    c.fillStyle = "#F6EBD9"; c.fillRect(0, 0, W, H);
    // daun sudut
    c.fillStyle = "rgba(169,201,175,.55)";
    c.beginPath(); c.moveTo(0, 0); c.lineTo(420, 0); c.bezierCurveTo(300, 80, 260, 200, 150, 280); c.bezierCurveTo(90, 320, 40, 400, 0, 430); c.fill();
    c.beginPath(); c.moveTo(W, H); c.lineTo(W - 420, H); c.bezierCurveTo(W - 300, H - 80, W - 260, H - 200, W - 150, H - 280); c.bezierCurveTo(W - 90, H - 320, W - 40, H - 400, W, H - 430); c.fill();
    c.fillStyle = "rgba(145,183,154,.4)";
    c.beginPath(); c.moveTo(0, 0); c.lineTo(240, 0); c.bezierCurveTo(180, 90, 110, 140, 0, 240); c.fill();
    c.beginPath(); c.moveTo(W, H); c.lineTo(W - 240, H); c.bezierCurveTo(W - 180, H - 90, W - 110, H - 140, W, H - 240); c.fill();
    // kartu
    round(c, 110, 150, W - 220, H - 300, 48); c.fillStyle = "#FFFCF6"; c.fill();
    // ikon daun
    c.save(); c.translate(W / 2 - 40, 210);
    c.fillStyle = "#A8C9AE"; c.beginPath(); c.moveTo(10, 78); c.bezierCurveTo(6, 40, 26, 12, 80, 6); c.bezierCurveTo(84, 54, 60, 80, 10, 78); c.fill();
    c.strokeStyle = "#67836C"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(80, 6); c.lineTo(14, 80); c.stroke();
    c.restore();
    c.textAlign = "center";
    c.fillStyle = "#67836C"; c.font = "600 30px 'Plus Jakarta Sans', sans-serif";
    spaced(c, "KARTU KOMITMEN", W / 2, 350, 6);
    c.fillStyle = "#26332A"; c.font = "700 76px Fredoka, sans-serif";
    c.fillText(`Saya, ${name},`, W / 2, 465);
    c.fillStyle = "#4D5D51"; c.font = "500 36px 'Plus Jakarta Sans', sans-serif";
    c.fillText("berjanji untuk", W / 2, 530);
    c.fillStyle = "#3D5343"; c.font = "italic 500 58px Lora, Georgia, serif";
    wrap(c, text.charAt(0).toLowerCase() + text.slice(1) + ".", W / 2, 625, W - 340, 74);
    // garis tanda tangan sederhana
    c.strokeStyle = "#D9967A"; c.lineWidth = 7; c.lineCap = "round";
    c.beginPath(); c.moveTo(W / 2 - 160, 800); c.bezierCurveTo(W / 2 - 60, 788, W / 2 + 60, 788, W / 2 + 160, 796); c.stroke();
    const date = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    c.fillStyle = "#6F7D72"; c.font = "500 28px 'Plus Jakarta Sans', sans-serif";
    c.fillText(date, W / 2, 850);
    c.fillStyle = "#67836C"; c.font = "600 34px Fredoka, sans-serif";
    c.fillText("Sadar Lingkungan", W / 2, 985);
    c.fillStyle = "#4D5D51"; c.font = "500 24px 'Plus Jakarta Sans', sans-serif";
    c.fillText("Kurangi Plastik, Selamatkan Bumi.", W / 2, 1025);
  }
  function round(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function spaced(c, t, x, y, sp) { const w = c.measureText(t).width + sp * (t.length - 1); let cx = x - w / 2; c.textAlign = "left"; for (const ch of t) { c.fillText(ch, cx, y); cx += c.measureText(ch).width + sp; } c.textAlign = "center"; }
  function wrap(c, t, x, y, max, lh) {
    const words = t.split(" "); let line = "", lines = [];
    words.forEach(w => { const test = line ? line + " " + w : w; if (c.measureText(test).width > max && line) { lines.push(line); line = w; } else line = test; });
    lines.push(line);
    const startY = y - (lines.length - 1) * lh / 2;
    lines.forEach((l, i) => c.fillText(l, x, startY + i * lh));
  }

  /* =========================================================
     KUIS
     ========================================================= */
  const Q = { list: [], i: 0, score: 0, answered: false };
  const qBest = () => { const b = store.get("qBest", null); $("#qBestLine").textContent = b !== null ? `Skor terbaikmu: ${b}%` : ""; };
  qBest();
  const KEYS = ["A", "B", "C", "D"];

  function qStart() {
    Q.list = shuffle(DATA.quiz.map((q, idx) => ({ ...q, idx }))).slice(0, 10).map(q => {
      const order = shuffle(q.options.map((o, i) => i));
      return { ...q, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer) };
    });
    Q.i = 0; Q.score = 0;
    $("#qStart").hidden = true; $("#qEnd").hidden = true; $("#qPlay").hidden = false;
    qRender();
  }
  function qRender() {
    const q = Q.list[Q.i];
    Q.answered = false;
    $("#qCount").textContent = `Soal ${Q.i + 1} dari ${Q.list.length}`;
    $("#qScore").textContent = Q.score;
    $("#qBar").style.width = (Q.i / Q.list.length * 100) + "%";
    const t = $("#qText"); t.textContent = q.q; t.classList.remove("swap-in"); void t.offsetWidth; t.classList.add("swap-in");
    $("#qOptions").innerHTML = q.options.map((o, i) => `<button class="q-opt" type="button" data-i="${i}"><span class="q-key">${KEYS[i]}</span><span>${o}</span></button>`).join("");
    $("#qExplain").hidden = true;
    $("#qNext").hidden = true;
  }
  function qAnswer(i) {
    if (Q.answered) return;
    Q.answered = true;
    const q = Q.list[Q.i], ok = i === q.answer;
    $$(".q-opt").forEach((b, j) => {
      b.disabled = true;
      if (j === q.answer) b.classList.add("correct");
      else if (j === i) b.classList.add("wrong");
      else b.classList.add("dim");
    });
    if (ok) { Q.score++; $("#qScore").textContent = Q.score; Points.add(5, "", "quiz-" + q.idx); }
    const ex = $("#qExplain");
    ex.className = "q-explain" + (ok ? "" : " bad");
    ex.innerHTML = `<b>${ok ? "Tepat sekali!" : "Kurang tepat."}</b>${q.explain}`;
    ex.hidden = false;
    const next = $("#qNext");
    next.innerHTML = Q.i === Q.list.length - 1 ? `Lihat Hasil ${icon("i-arrow")}` : `Lanjut ${icon("i-arrow")}`;
    next.hidden = false;
    next.focus({ preventScroll: true });
  }
  function qNext() {
    Q.i++;
    if (Q.i < Q.list.length) return qRender();
    $("#qBar").style.width = "100%";
    const pct = Math.round(Q.score / Q.list.length * 100);
    $("#qPlay").hidden = true; $("#qEnd").hidden = false;
    $("#qPct").textContent = pct + "%";
    const ring = $("#qResultRing"); ring.style.setProperty("--p", 0);
    requestAnimationFrame(() => requestAnimationFrame(() => ring.style.setProperty("--p", pct)));
    const [title, text] =
      pct === 100 ? ["Sempurna! Kamu Pahlawan Lingkungan", "Semua jawaban benar. Saatnya membagikan ilmumu ke keluarga dan teman."] :
      pct >= 70 ? ["Hebat, wawasanmu luas!", `Kamu menjawab ${Q.score} dari ${Q.list.length} soal dengan benar. Sedikit lagi menuju sempurna.`] :
      pct >= 40 ? ["Lumayan, terus belajar!", `Benar ${Q.score} dari ${Q.list.length}. Coba baca lagi bagian Edukasi, lalu ulangi kuisnya.`] :
                  ["Ayo coba lagi!", `Benar ${Q.score} dari ${Q.list.length}. Tidak apa-apa, setiap jawaban sudah memberi ilmu baru.`];
    $("#qEndTitle").textContent = title;
    $("#qEndText").textContent = text;
    const best = store.get("qBest", 0);
    if (pct > best) store.set("qBest", pct);
    qBest();
    toast(`Kuis selesai · skor ${pct}%`, "i-help");
    if (pct >= 70) setTimeout(() => confetti(pct === 100 ? 200 : 110), 500);
  }
  $("#qStartBtn").addEventListener("click", qStart);
  $("#qRetry").addEventListener("click", qStart);
  $("#qNext").addEventListener("click", qNext);
  $("#qOptions").addEventListener("click", (e) => { const b = e.target.closest(".q-opt"); if (b) qAnswer(+b.dataset.i); });
  document.addEventListener("keydown", (e) => {
    if ($("#qPlay").hidden || /input|textarea|select/i.test(e.target.tagName)) return;
    const k = e.key.toUpperCase();
    const map = { "1": 0, "2": 1, "3": 2, "4": 3, A: 0, B: 1, C: 2, D: 3 };
    if (k in map && !Q.answered && isInView($("#quiz"))) qAnswer(map[k]);
  });
  function isInView(el) { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }

  /* =========================================================
     MITOS ATAU FAKTA
     ========================================================= */
  const M = { i: 0, right: 0, busy: false };
  const mCard = $("#mythCard"), mExplain = $("#mythExplain"), mBtns = $("#mythBtns"), mNext = $("#mythNext");
  function mRender() {
    const m = DATA.myths[M.i];
    mCard.innerHTML = `<span class="myth-n">${M.i + 1}/${DATA.myths.length}</span><p>${m.text}</p>`;
    mCard.className = "myth-card"; void mCard.offsetWidth; mCard.classList.add("in");
    mExplain.textContent = "";
    mBtns.hidden = false; mNext.hidden = true;
    M.busy = false;
  }
  function mAnswer(ans) {
    if (M.busy) return; M.busy = true;
    const m = DATA.myths[M.i], ok = ans === m.ans;
    if (ok) { M.right++; Points.add(5, "", "myth-" + M.i); }
    mCard.insertAdjacentHTML("beforeend", `<span class="stamp ${m.ans}">${m.ans}</span>`);
    mExplain.innerHTML = `<b>${ok ? "Benar!" : "Ups, kurang tepat."}</b> ${m.explain}`;
    mBtns.hidden = true;
    mNext.hidden = false;
    mNext.innerHTML = M.i === DATA.myths.length - 1 ? `Lihat hasil ${icon("i-arrow")}` : `Berikutnya ${icon("i-arrow")}`;
    mNext.focus({ preventScroll: true });
  }
  function mGoNext() {
    const dir = DATA.myths[M.i].ans === "fakta" ? "out-r" : "out-l";
    mCard.classList.add(dir);
    setTimeout(() => {
      M.i++;
      if (M.i < DATA.myths.length) return mRender();
      mCard.className = "myth-card in";
      mCard.innerHTML = `<div class="myth-done"><b>${M.right}/${DATA.myths.length}</b><p>jawaban benar</p></div>`;
      mExplain.textContent = M.right >= 6 ? "Keren! Kamu jago membedakan mitos dan fakta." : "Bagus! Sekarang kamu tahu lebih banyak fakta.";
      mNext.hidden = false;
      mNext.innerHTML = `${icon("i-refresh")} Main lagi`;
      M.done = true;
      if (M.right >= 6) confetti(90);
    }, reduceMotion ? 0 : 380);
  }
  mBtns.addEventListener("click", (e) => { const b = e.target.closest("[data-ans]"); if (b) mAnswer(b.dataset.ans); });
  mNext.addEventListener("click", () => {
    if (M.done) { M.i = 0; M.right = 0; M.done = false; return mRender(); }
    mGoNext();
  });
  mRender();
})();
