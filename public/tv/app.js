var _a, _b;
{
  let setZone2 = function() {
    const z = $("tz").value;
    real = zones[z]();
    $("when").textContent = said[z];
    try {
      localStorage.setItem("tz", z);
    } catch (e) {
    }
  }, put2 = function(el, v, n) {
    const t = String(v).padStart(n, "0");
    while (el.children.length < t.length) el.insertAdjacentHTML("beforeend", digit());
    while (el.children.length > t.length) el.lastChild.remove();
    for (let i = 0; i < t.length; i++) lit(el.children[i], t[i]);
  }, size2 = function() {
    const d = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 1.75);
    W = innerWidth;
    H = innerHeight;
    for (const k of [bg, fx]) {
      k.width = W * d;
      k.height = H * d;
    }
    b.setTransform(d, 0, 0, d, 0, 0);
    c.setTransform(d, 0, 0, d, 0, 0);
    let g = b.createLinearGradient(0, 0, 0, H * 0.8);
    g.addColorStop(0, "#021d26");
    g.addColorStop(1, "#0d6a69");
    b.fillStyle = g;
    b.fillRect(0, 0, W, H);
    let sd = 7;
    const r = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < W * H / 6e3; i++) {
      b.fillStyle = "rgba(255,244,220,".concat(0.2 + r() * 0.6, ")");
      b.beginPath();
      b.arc(r() * W, r() * H * 0.55, 0.5 + r() * 1.2, 0, TAU);
      b.fill();
    }
    const base = H * 0.84;
    b.fillStyle = "#0a5557";
    b.beginPath();
    b.moveTo(0, base);
    for (let x = 0; x <= W + 40; x += 40) b.lineTo(x, base - H * (0.13 + 0.05 * Math.sin(x / 170) + 0.025 * Math.sin(x / 61)));
    b.lineTo(W, base);
    b.fill();
    for (const [col, hi, win] of [["#073f45", 0.2, 0.25], ["#042a31", 0.13, 0.5]]) for (let x = -10; x < W; ) {
      const w = 26 + r() * 46, h = H * (hi * 0.4 + r() * hi * 0.8), y = base - h;
      b.fillStyle = col;
      b.fillRect(x, y, w, h + 2);
      if (r() > 0.7) {
        b.fillRect(x + w / 2 - 1, y - 16, 2, 16);
      }
      for (let a = x + 6; a < x + w - 7; a += 9) for (let e = y + 7; e < base - 8; e += 11) if (r() < win) {
        b.fillStyle = r() > 0.85 ? "#ff8fb2" : "#ffe3a0";
        b.globalAlpha = 0.35 + r() * 0.5;
        b.fillRect(a, e, 4, 5);
        b.globalAlpha = 1;
      }
      x += w + (r() > 0.6 ? r() * 14 : 0);
    }
    g = b.createLinearGradient(0, base, 0, H);
    g.addColorStop(0, "#0b5558");
    g.addColorStop(1, "#01161b");
    b.fillStyle = g;
    b.fillRect(0, base, W, H - base);
    for (let i = 0; i < W / 7; i++) {
      b.fillStyle = "rgba(255,227,160,".concat(0.08 + r() * 0.25, ")");
      b.fillRect(r() * W, base + 3 + r() * H * 0.07, 8 + r() * 26, 1.4);
    }
    crowd = [];
    const s = Math.max(22, Math.min(34, W / 26));
    for (let x = -5; x < W + s; x += s * 1.02) crowd.push({ x: x + rnd(-4, 4), r: s * rnd(0.26, 0.33), y: rnd(0, s * 0.6), f: rnd(4, 7), p: R() * 6, a: R() < 0.6, hat: R() < 0.35 ? pick(["#ff3b4e", "#ffd23f", "#35d0ba"]) : 0 });
    const o = document.createElement("canvas");
    o.width = 200;
    o.height = 70;
    const q = o.getContext("2d");
    q.font = "700 64px Arial,Helvetica,sans-serif";
    q.textAlign = "center";
    q.textBaseline = "middle";
    q.fillText("2027", 100, 37, 190);
    const px = q.getImageData(0, 0, 200, 70).data;
    pts2027 = [];
    for (let y = 0; y < 70; y += 5) for (let x = 0; x < 200; x += 5) if (px[(y * 200 + x) * 4 + 3] > 120) pts2027.push([(x - 100) / 100, (y - 35) / 100]);
    place2();
  }, place2 = function() {
    const f = $("fuse").getBoundingClientRect();
    fuse = { x: f.left + 40, y: f.top + 44, w: f.width - 60 };
  }, spark2 = function(x, y, vx, vy, col, life, o = {}) {
    var _a2, _b2, _c, _d;
    if (o.must || P.length < cap()) P.push({ x, y, vx, vy, col, life, t: 0, g: (_a2 = o.g) != null ? _a2 : 90, d: (_b2 = o.d) != null ? _b2 : 1.4, w: (_c = o.w) != null ? _c : 2, tw: o.tw, tr: (_d = o.tr) != null ? _d : 0.07 });
  }, burst2 = function(x, y, kind, k = 1) {
    const [a, z] = pick(cols), S = Math.min(W * 1.25, H) * 0.46 * k, n = calm ? 28 : W < 700 ? 64 : 110;
    glows.push({ x, y, r: S * 1.3, col: a, t: 0 });
    if (kind === "2027") {
      const q = Math.min(W * 0.42, H * 0.6);
      for (const [u, v] of pts2027) spark2(x, y, u * q * 1.55, v * q * 1.55, R() < 0.75 ? "#fff4dc" : "#ff3b4e", rnd(2.6, 3.2), { must: 1, g: 10, d: 1.55, w: 2.6, tr: 0.03 });
    } else if (kind === "heart") for (let i = 0; i < n; i++) {
      const t = i / n * TAU, hx = 16 * Math.sin(t) ** 3, hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      spark2(x, y, hx * S / 9, -hy * S / 9, "#ff3b4e", 2.3, { must: 1, g: 25, w: 2.6 });
    }
    else if (kind === "ring") for (let i = 0; i < n * 0.8; i++) {
      const t = i / (n * 0.8) * TAU;
      spark2(x, y, Math.cos(t) * S * 1.7, Math.sin(t) * S * 0.8, a, rnd(1.6, 2));
      if (i % 2) spark2(x, y, Math.cos(t) * S * 0.7, Math.sin(t) * S * 0.7, z, 1.7);
    }
    else if (kind === "willow") for (let i = 0; i < n; i++) {
      const t = R() * TAU, v = S * 1.6 * Math.sqrt(R());
      spark2(x, y, Math.cos(t) * v, Math.sin(t) * v - 40, "#ffd98a", rnd(2.4, 3.6), { g: 120, d: 1.7, tr: 0.17, w: 1.7 });
    }
    else for (let i = 0; i < n; i++) {
      const t = R() * TAU, v = S * 1.8 * Math.cbrt(R());
      spark2(x, y, Math.cos(t) * v, Math.sin(t) * v, R() < 0.7 ? a : z, rnd(1.3, 2.3), { tw: kind === "glitter" });
    }
    sfx.boom(x / W * 2 - 1, k, kind === "glitter" || kind === "willow");
  }, rocket2 = function(kind, x = rnd(0.08, 0.92) * W, ty = rnd(0.1, 0.45) * H, k = rnd(0.7, 1.15)) {
    rockets.push({ x, x0: x, y: H * 0.86, ty, t: 0, T: rnd(0.8, 1.2), dx: rnd(-40, 40), kind, k });
    if (R() < 0.5) sfx.whistle(x / W * 2 - 1);
  }, fountain2 = function(x, y, n, up) {
    for (let i = 0; i < n; i++) spark2(x, y, rnd(-0.28, 0.28) * up, -rnd(0.55, 1) * up, pick(["#ffd23f", "#fff4dc", "#ff7a2f"]), rnd(0.7, 1.5), { g: up * 0.9, d: 0.6, w: 1.8, tr: 0.045 });
  }, show2 = function(p, now) {
    const u = p % LOOP, grand = u < 13 || u > 107, power = grand ? 1 : u > 52 && u < 94 ? 0.6 : 0.4;
    if (now > nextR) {
      rocket2(pick(kinds));
      if (grand && !calm) rocket2(pick(kinds));
      nextR = now + (calm ? 1800 : grand ? 330 : rnd(500, 1100));
    }
    if (now > nextF && !calm) {
      for (const x of [0.04, 0.96]) fountain2(W * x, H * 0.86, grand ? 9 : 4, H * (grand ? 0.95 : 0.6));
      if (grand) for (const x of [0.27, 0.73]) fountain2(W * x, H * 0.86, 4, H * 0.6);
      nextF = now + 45;
    }
    if (now > nextBig) {
      rocket2(pick(["2027", "heart", "heart", "2027"]), W * rnd(0.35, 0.65), H * 0.24, 1);
      nextBig = now + rnd(7e3, 1e4);
    }
  }, setMode2 = function(m) {
    mode = m;
    $("wait").hidden = m === "party" || m === "ten";
    $("ten").hidden = m !== "ten";
    $("party").hidden = m !== "party";
    $("tz").hidden = m !== "wait";
    if (m === "wait") {
      requestAnimationFrame(place2);
      if (performance.now() > 500) labels2();
    }
    album.ui();
    if (m === "party") {
      nextBig = performance.now() + 2600;
      nextR = nextF = 0;
      labels2();
    }
  }, labels2 = function() {
    const s = sfx.isOn(), w = music.state();
    $("snd").textContent = !s ? "Activar música" : mode === "wait" && (w === "wait" || w === "load") ? "Cargando música…" : "Silenciar";
    $("snd").classList.toggle("main", !s);
    $("snd").setAttribute("aria-pressed", s);
    if (!busyTry) $("try").textContent = trial ? "Volver a la cuenta" : "Ver ensayo";
    $("try").hidden = !trial && Date.now() >= real;
  }, photosNote2 = function() {
    const s = album.state();
    note(s === "nokey" ? "Este enlace llegó incompleto y no trae las fotos. Ábrelo completo, con todo lo que va después del signo #." : s === "fail" ? "No se pudieron cargar las fotos. Recarga la página." : "");
  }, drawFuse2 = function(rem, t, dt) {
    const f = Math.max(0, Math.min(1, rem / 1728e5)), X = (u) => fuse.x + u * fuse.w, Y = (u) => fuse.y + Math.sin(u * 15) * 5 - 34 * Math.exp(-u * 38);
    const path = (a, z) => {
      c.beginPath();
      for (let i = 0; i <= 60; i++) {
        const u = a + (z - a) * i / 60;
        c.lineTo(X(u), Y(u));
      }
    };
    c.lineCap = "round";
    c.setLineDash([2, 8]);
    c.strokeStyle = "rgba(169,214,211,.45)";
    c.lineWidth = 2;
    path(f, 1);
    c.stroke();
    c.setLineDash([]);
    c.strokeStyle = "#01161b";
    c.lineWidth = 9;
    path(0, f);
    c.stroke();
    c.strokeStyle = "#e9c98f";
    c.lineWidth = 5;
    path(0, f);
    c.stroke();
    c.setLineDash([3, 7]);
    c.strokeStyle = "#8a5a3a";
    c.lineWidth = 5;
    c.lineCap = "butt";
    path(0, f);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = "#565d60";
    c.fillRect(fuse.x - 9, fuse.y - 32, 18, 13);
    c.fillStyle = "#22282a";
    c.fillRect(fuse.x - 9, fuse.y - 22, 18, 3);
    const sx = X(f), sy = Y(f);
    const g = c.createRadialGradient(sx, sy, 0, sx, sy, 26);
    g.addColorStop(0, "rgba(255,250,225,1)");
    g.addColorStop(0.25, "rgba(255,190,80,.7)");
    g.addColorStop(1, "rgba(255,90,60,0)");
    c.fillStyle = g;
    c.fillRect(sx - 26, sy - 26, 52, 52);
    for (let i = 0; i < (calm ? 0 : 3); i++) {
      const a = R() * TAU, v = rnd(60, 230);
      spark2(sx, sy, Math.cos(a) * v, Math.sin(a) * v - 40, pick(["#fff4dc", "#ffd23f", "#ff7a2f"]), rnd(0.25, 0.7), { g: 260, w: 1.6, tr: 0.05 });
    }
  }, drawCrowd2 = function(t, joy) {
    c.fillStyle = c.strokeStyle = "#010f13";
    c.lineCap = "round";
    for (const k of crowd) {
      const j = joy && !calm ? Math.abs(Math.sin(t * k.f + k.p)) * 13 : Math.sin(t * 1.2 + k.p) * 1.2, y = H - k.r * 3.3 + k.y - j, r = k.r;
      c.fillStyle = "#010f13";
      c.beginPath();
      c.arc(k.x, y, r, 0, TAU);
      c.fill();
      c.beginPath();
      c.ellipse(k.x, y + r * 3.4, r * 1.75, r * 2.4, 0, 0, TAU);
      c.fill();
      if (joy && k.a) {
        const s = Math.sin(t * k.f * 0.8 + k.p) * r * 0.7;
        c.lineWidth = r * 0.55;
        for (const q of [-1, 1]) {
          c.beginPath();
          c.moveTo(k.x + q * r * 1.3, y + r * 2);
          c.lineTo(k.x + q * r * 1.9 + s, y - r * 1.9);
          c.stroke();
        }
      }
      if (k.hat) {
        c.fillStyle = k.hat;
        c.beginPath();
        c.moveTo(k.x - r * 0.75, y - r * 0.65);
        c.lineTo(k.x + r * 0.1, y - r * 2.5);
        c.lineTo(k.x + r * 0.75, y - r * 0.65);
        c.fill();
      }
    }
  }, frame2 = function(now) {
    requestAnimationFrame(frame2);
    const dt = Math.min(0.05, (now - prev) / 1e3);
    prev = now;
    const wall = Date.now(), T = trial || real, rem = T - wall, t = now / 1e3;
    const m = rem <= 0 ? "party" : rem <= 1e4 ? "ten" : "wait";
    if (m !== mode) {
      const was = mode;
      setMode2(m);
      if (m === "party" && was === "ten") {
        if (!calm) for (let i = 0; i < 7; i++) burst2(W * (0.08 + i * 0.14), H * rnd(0.15, 0.45), pick(kinds), 1);
        fountain2(W / 2, H * 0.6, calm ? 20 : 140, H * 0.9);
      }
    }
    c.clearRect(0, 0, W, H);
    if (m === "wait") {
      const s = Math.floor(rem / 1e3);
      put2($("h"), Math.floor(s / 3600), 2);
      put2($("m"), Math.floor(s / 60) % 60, 2);
      put2($("s"), s % 60, 2);
      put2($("ms"), Math.floor(rem % 1e3), 3);
      $("lamp").classList.toggle("on", rem % 1e3 > 500);
      if (s !== lastSec) {
        lastSec = s;
        sfx.blip();
      }
      drawFuse2(rem, t, dt);
    } else if (m === "ten") {
      const n2 = Math.ceil(rem / 1e3);
      if (n2 !== lastSec) {
        lastSec = n2;
        put2($("ten").firstChild, n2, 1);
        fountain2(W / 2, H * 0.8, calm ? 6 : 50, H * 0.8);
      }
    } else {
      show2(-rem / 1e3, now);
      album.tick(now);
    }
    if (m === "party") lastSec = -1;
    c.globalCompositeOperation = "lighter";
    glows = glows.filter((g) => (g.t += dt) < 0.7);
    for (const g of glows) {
      const a = (1 - g.t / 0.7) * 0.28, q = c.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
      q.addColorStop(0, g.col);
      q.addColorStop(1, "rgba(0,0,0,0)");
      c.globalAlpha = a;
      c.fillStyle = q;
      c.fillRect(g.x - g.r, g.y - g.r, g.r * 2, g.r * 2);
    }
    c.lineCap = "round";
    rockets = rockets.filter((r) => {
      r.t += dt;
      const u = Math.min(1, r.t / r.T), e = 1 - (1 - u) ** 2;
      r.x = r.x0 + r.dx * e;
      r.y = H * 0.86 + (r.ty - H * 0.86) * e;
      spark2(r.x, r.y, rnd(-18, 18), rnd(20, 90), "#ffd98a", rnd(0.2, 0.5), { w: 1.6 });
      c.globalAlpha = 1;
      c.fillStyle = "#fff";
      c.beginPath();
      c.arc(r.x, r.y, 2.2, 0, TAU);
      c.fill();
      if (u >= 1) {
        burst2(r.x, r.y, r.kind, r.k);
        return false;
      }
      return true;
    });
    let n = 0;
    for (const p of P) {
      p.t += dt;
      if (p.t >= p.life) continue;
      const f = Math.exp(-p.d * dt);
      p.vx *= f;
      p.vy = p.vy * f + p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const l = 1 - p.t / p.life;
      c.globalAlpha = Math.min(1, l * 1.7) * (p.tw && l < 0.6 ? R() : 1);
      c.strokeStyle = p.col;
      c.lineWidth = p.w;
      c.beginPath();
      c.moveTo(p.x, p.y);
      c.lineTo(p.x - p.vx * p.tr - 0.1, p.y - p.vy * p.tr);
      c.stroke();
      P[n++] = p;
    }
    P.length = n;
    c.globalAlpha = 1;
    c.globalCompositeOperation = "source-over";
    drawCrowd2(t, m !== "wait");
  }, awake2 = function() {
    var _a2;
    try {
      (_a2 = navigator.wakeLock) == null ? void 0 : _a2.request("screen").catch(() => {
      });
    } catch (e) {
    }
  }, verGuia2 = function(k) {
    $("tvsteps").innerHTML = guia.html(k);
    document.querySelectorAll("#tvtabs button").forEach((b2) => b2.setAttribute("aria-pressed", b2.dataset.k === k));
    $("tvgo").hidden = !(k === "c" && dev === "c" && "PresentationRequest" in window);
    if ($("tvcode")) $("tvcode").textContent = codigo;
  };
  var setZone = setZone2, put = put2, size = size2, place = place2, spark = spark2, burst = burst2, rocket = rocket2, fountain = fountain2, show = show2, setMode = setMode2, labels = labels2, photosNote = photosNote2, drawFuse = drawFuse2, drawCrowd = drawCrowd2, frame = frame2, awake = awake2, verGuia = verGuia2;
  const $ = (i) => document.getElementById(i), R = Math.random, TAU = Math.PI * 2, rnd = (a, b2) => a + R() * (b2 - a), pick = (a) => a[R() * a.length | 0];
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, LOOP = 120;
  const zones = { local: () => +new Date(2027, 0, 1), mx: () => Date.UTC(2027, 0, 1, 6), co: () => Date.UTC(2027, 0, 1, 5) };
  const said = { local: "Llega a cero a las 12 de la noche del 31, hora de donde estás", mx: "Llega a cero a las 12 de la noche del 31, hora del centro de México", co: "Llega a cero a las 12 de la noche del 31, hora de Colombia" };
  let real = zones.local(), trial = 0;
  try {
    const z = localStorage.getItem("tz");
    if (zones[z]) $("tz").value = z;
  } catch (e) {
  }
  $("tz").onchange = setZone2;
  setZone2();
  $("stars").innerHTML = [[8, 30], [27, 12], [46, 44], [66, 10], [84, 34], [93, 62], [18, 72], [58, 80], [36, 60], [76, 68]].map(([x, y], i) => '<i class="star" style="left:'.concat(x, "%;top:").concat(y, "%;animation-delay:").concat(i * 0.53 % 2.6, 's"></i>')).join("");
  const SEG = ["M14 4H86L74 16H26Z", "M88 6V84L76 76V18Z", "M88 94V174L76 162V102Z", "M14 176H86L74 164H26Z", "M12 94V174L24 162V102Z", "M12 6V84L24 76V18Z", "M26 82H74L84 89L74 96H26L16 89Z"], ON = ["012345", "12", "01346", "01236", "1256", "02356", "023456", "012", "0123456", "012356"];
  const digit = () => '<svg viewBox="0 0 100 180" aria-hidden="true"><g transform="skewX(-5) translate(8)">'.concat(SEG.map((d) => '<path d="'.concat(d, '"/>')).join(""), "</g></svg>");
  const lit = (svg, ch) => {
    if (svg.v === ch) return;
    svg.v = ch;
    svg.querySelectorAll("path").forEach((p, i) => p.classList.toggle("on", ON[ch].includes(i)));
  };
  const bg = $("bg"), fx = $("fx"), b = bg.getContext("2d"), c = fx.getContext("2d");
  let W = 0, H = 0, crowd = [], fuse = { x: 0, y: 0, w: 0 }, pts2027 = [];
  addEventListener("resize", size2);
  (_a = document.fonts) == null ? void 0 : _a.ready.then(size2);
  size2();
  const cols = [["#ff3b4e", "#ffc0c4"], ["#ffd23f", "#fff1b8"], ["#35d0ba", "#c4fff5"], ["#ff7a2f", "#ffd9a8"], ["#6fb7ff", "#e2f1ff"], ["#fff4dc", "#ffffff"], ["#b6f24a", "#f0ffd0"]];
  let P = [], rockets = [], glows = [];
  const cap = () => calm ? 350 : W < 700 ? 1e3 : 2200;
  const sfx = /* @__PURE__ */ (() => {
    let A = null, out, noise, on = false, last = 0, cur = null, cd = null, woke = 0;
    const wait = {};
    const B = {}, names = ["fiesta", "polvora1", "polvora2", "polvora3", "polvora4", "polvora5", "cuenta"];
    const live = () => on && A && A.state === "running";
    const env = (p, t, a, v, d) => {
      p.setValueAtTime(1e-4, t);
      p.exponentialRampToValueAtTime(v, t + a);
      p.exponentialRampToValueAtTime(1e-4, t + a + d);
    };
    function chain(pan) {
      const g = A.createGain();
      if (A.createStereoPanner) {
        const n = A.createStereoPanner();
        n.pan.value = Math.max(-1, Math.min(1, pan)) * 0.75;
        g.connect(n);
        n.connect(out);
      } else g.connect(out);
      return g;
    }
    function init() {
      A = new (window.AudioContext || window.webkitAudioContext)();
      try {
        if (navigator.audioSession) navigator.audioSession.type = "playback";
      } catch (e) {
      }
      const lim = A.createDynamicsCompressor();
      lim.threshold.value = -8;
      lim.ratio.value = 8;
      lim.release.value = 0.2;
      out = A.createGain();
      out.gain.value = 0.9;
      out.connect(lim);
      lim.connect(A.destination);
      noise = A.createBuffer(1, A.sampleRate * 2, A.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1;
      names.forEach((n) => wait[n] = load(n));
    }
    async function load(n) {
      for (let k = 0; k < 4 && !B[n]; k++) try {
        const q = await fetch("audio/" + n + ".mp3");
        if (!q.ok) throw 0;
        const a = await q.arrayBuffer();
        B[n] = await new Promise((s, f) => A.decodeAudioData(a, s, f));
      } catch (e) {
        await new Promise((s) => setTimeout(s, 1500));
      }
    }
    function play(b2, v, pan = 0, rate = 1) {
      const s = A.createBufferSource(), g = chain(pan);
      s.buffer = b2;
      s.playbackRate.value = rate;
      g.gain.value = v;
      s.connect(g);
      s.start();
      return { s, g };
    }
    function tone(type, f, d, v, o = {}) {
      const t = A.currentTime + (o.at || 0), s = A.createOscillator(), g = chain(o.pan || 0);
      s.type = type;
      s.frequency.setValueAtTime(f, t);
      if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d);
      env(g.gain, t, o.a || 4e-3, v, d);
      s.connect(g);
      s.start(t);
      s.stop(t + d + 0.1);
    }
    function drop(k, s = 0.4) {
      if (!k) return;
      const t = A.currentTime;
      k.g.gain.cancelScheduledValues(t);
      k.g.gain.setValueAtTime(k.g.gain.value, t);
      k.g.gain.linearRampToValueAtTime(0, t + s);
      try {
        k.s.stop(t + s + 0.05);
      } catch (e) {
      }
    }
    const beep = (at, v, d = 0.09) => tone("square", 1975, d, v, { at });
    return {
      boom(pan, k, crack) {
        if (!live()) return;
        const t = A.currentTime;
        if (t - last < 0.08) return;
        last = t;
        const b2 = B[crack ? "polvora1" : "polvora" + (2 + R() * 4 | 0)];
        if (b2) play(b2, 0.35 + 0.3 * k, pan, rnd(0.72, 1.1));
        const s = A.createBufferSource(), f = A.createBiquadFilter(), g = chain(pan);
        s.buffer = noise;
        f.type = "lowpass";
        f.frequency.setValueAtTime(1500, t);
        f.frequency.exponentialRampToValueAtTime(70, t + 1);
        env(g.gain, t, 3e-3, 0.4 * k, 1.2);
        s.connect(f);
        f.connect(g);
        s.start(t);
        s.stop(t + 1.4);
        tone("sine", rnd(95, 130), 0.7, 0.6 * k, { to: 32, pan });
      },
      whistle(pan) {
        if (live()) tone("sine", rnd(500, 800), 0.9, 0.035, { to: rnd(1900, 2900), a: 0.2, pan });
      },
      blip() {
        if (live()) beep(0, 0.03, 0.05);
      },
      scene(m, p) {
        if (on && A && A.state !== "running") {
          const n = performance.now();
          if (n - woke > 700) {
            woke = n;
            A.resume().catch(() => {
            });
          }
          return;
        }
        if (!live()) return;
        const t = A.currentTime;
        if (m === "wait") {
          drop(cd, 0.2);
          cd = null;
        } else if (m === "ten") {
          const at = 10 + p;
          if ((!cd || Math.abs(t - cd.t0 - at) > 0.35) && B.cuenta) {
            drop(cd, 0.05);
            const s2 = A.createBufferSource(), g2 = A.createGain();
            s2.buffer = B.cuenta;
            s2.connect(g2);
            g2.connect(out);
            s2.start(t, Math.max(0, at) + 0.02);
            cd = { s: s2, g: g2, t0: t - at };
          }
        }
        const want = m === "party" ? "fiesta" : "", b2 = B[want];
        if (cur && cur.n === want && Math.abs(((t - cur.t0 - p) % LOOP + LOOP * 1.5) % LOOP - LOOP / 2) < 1.2) return;
        if (cur) {
          drop(cur, 0.15);
          cur = null;
        }
        if (!b2) return;
        const off = p % LOOP, s = A.createBufferSource(), g = A.createGain();
        s.buffer = b2;
        s.loop = true;
        s.loopStart = 0.05;
        s.loopEnd = 0.05 + LOOP;
        g.gain.value = 0.9;
        s.connect(g);
        g.connect(out);
        s.start(t, off);
        cur = { s, g, n: want, t0: t - off };
      },
      prep() {
        if (!A) init();
      },
      ready: () => Promise.all([wait.cuenta, wait.fiesta]),
      canStart: async () => {
        if (!A) return false;
        A.resume().catch(() => {
        });
        await new Promise((s) => setTimeout(s, 400));
        return A.state === "running";
      },
      async set(v) {
        on = v;
        if (v) {
          if (!A) init();
          try {
            await A.resume();
          } catch (e) {
          }
        } else A == null ? void 0 : A.suspend();
      },
      isOn: () => on,
      wake() {
        if (on && A && A.state !== "running") A.resume().catch(() => {
        });
      }
    };
  })();
  const music = (() => {
    const inClaude = /claude/.test(location.hostname);
    let p = null, ok = false, playing = false, want = null, vol = -1, asked = 0, dead = false;
    if (inClaude) {
      $("ytlink").hidden = false;
      return { scene() {
      }, tap() {
      }, state: () => "none" };
    }
    $("yt").hidden = false;
    window.onYouTubeIframeAPIReady = () => {
      p = new YT.Player("ytp", { videoId: "ofiePJYrj20", width: 356, height: 200, playerVars: { playsinline: 1, rel: 0, loop: 1, playlist: "ofiePJYrj20" }, events: {
        onReady() {
          ok = true;
          want = null;
        },
        onStateChange(e) {
          playing = e.data === 1;
          if (playing) $("ythint").hidden = true;
          labels2();
        },
        onError() {
          dead = true;
          $("yt").hidden = true;
          $("ytlink").hidden = false;
        }
      } });
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => {
      dead = true;
      $("yt").hidden = true;
      $("ytlink").hidden = false;
    };
    document.head.append(s);
    return {
      state: () => playing || dead || asked && Date.now() - asked > 7e3 ? "on" : ok ? "wait" : "load",
      tap() {
        if (ok && sfx.isOn()) {
          p.playVideo();
          asked = Date.now();
        }
      },
      scene(m, t) {
        if (!ok) return;
        const u = t % LOOP, go = sfx.isOn(), v = m === "wait" ? 70 : m === "ten" ? 40 : u < 12 ? 50 : 65;
        if (go !== want) {
          if (go) {
            p.playVideo();
            asked = Date.now();
          } else if (want !== null) p.pauseVideo();
          want = go;
        }
        if (go && v !== vol) {
          vol = v;
          p.setVolume(v);
        }
        if (go && !playing && !dead && m !== "wait" && Date.now() - asked > 1500) {
          p.playVideo();
          asked = Date.now();
        }
        if (go && !playing && Date.now() - asked > 4e3) {
          $("ythint").hidden = false;
          labels2();
        }
      }
    };
  })();
  const album = (() => {
    let state = "load";
    let list = [], next = 0, layers = [], cur = 0, halt = false, busy = false;
    const box = $("album");
    const done = (async () => {
      try {
        let k = (location.hash.match(/k=([\w-]+)/) || [])[1];
        try {
          if (k) localStorage.setItem("k", k);
          else k = localStorage.getItem("k");
        } catch (e) {
        }
        if (!k) {
          state = "nokey";
          return;
        }
        const raw = Uint8Array.from(atob(k.replace(/-/g, "+").replace(/_/g, "/")), (c2) => c2.charCodeAt(0));
        const q = await fetch("familia.bin");
        if (!q.ok) return;
        const b2 = new Uint8Array(await q.arrayBuffer());
        const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
        const d = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b2.slice(0, 12) }, key, b2.slice(12)));
        const n = new DataView(d.buffer).getUint32(0), L = JSON.parse(new TextDecoder().decode(d.slice(4, 4 + n)));
        let o = 4 + n;
        const all = L.map(([s, g, v]) => {
          const u = URL.createObjectURL(new Blob([d.slice(o, o + s)], { type: v ? "video/mp4" : "image/jpeg" }));
          o += s;
          return { u, g, v };
        });
        box.innerHTML = '<div><i></i><img alt=""></div>'.repeat(2);
        layers = [...box.children];
        list = all;
        state = "ok";
        ui();
        prep();
      } catch (e) {
        state = "fail";
      }
    })().then(() => {
      if (state === "load") state = "fail";
    });
    let bag = [], seen = [];
    function draw() {
      if (!bag.length) bag = [...list];
      const far = bag.filter((p2) => !seen.some((s) => s.g === p2.g)), p = pick(far.length ? far : bag);
      bag.splice(bag.indexOf(p), 1);
      seen = [...seen, p].slice(-3);
      return p;
    }
    function ui() {
      const v = mode === "party" && list.length > 0;
      box.hidden = !v || halt;
      document.body.classList.toggle("fotos", v && !halt);
      $("stop").hidden = !v;
      $("stop").textContent = halt ? "Seguir fotos" : "Detener fotos";
    }
    let set = false;
    async function prep() {
      if (busy || set || !list.length) return;
      busy = true;
      const n = layers[1 - cur], p = draw(), im = n.querySelector("img");
      im.src = p.u;
      n.querySelector("i").style.backgroundImage = "url(".concat(p.u, ")");
      try {
        await Promise.race([im.decode(), new Promise((s) => setTimeout(s, 1200))]);
      } catch (e) {
      }
      set = true;
      busy = false;
    }
    function step() {
      layers[cur].classList.remove("on");
      cur = 1 - cur;
      layers[cur].classList.add("on");
      set = false;
      setTimeout(prep, 150);
    }
    $("stop").onclick = () => {
      halt = !halt;
      ui();
    };
    return { ui, done, state: () => state, tick(now) {
      if (!list.length) return;
      if (!set) prep();
      else if (mode === "party" && !halt && now > next) {
        next = now + (calm ? 4e3 : 550);
        step();
      }
    } };
  })();
  let mode = "", lastN = 0, nextR = 0, nextF = 0, nextBig = 0, lastSec = -1;
  const kinds = ["peony", "peony", "glitter", "ring", "willow", "peony", "glitter"];
  const note = (t) => {
    $("note").textContent = t;
    $("note").hidden = !t;
  };
  let busyTry = false;
  let prev = performance.now();
  requestAnimationFrame(frame2);
  setInterval(() => {
    const T = trial || real, p = (Date.now() - T) / 1e3;
    sfx.scene(mode, p);
    music.scene(mode, p);
  }, 80);
  async function sound(v) {
    const w = sfx.set(v);
    if (v) music.tap();
    $("enter").hidden = true;
    await w;
    labels2();
    awake2();
  }
  $("snd").onclick = () => sound(!sfx.isOn());
  $("enter").onclick = () => sound(true);
  $("try").onclick = async () => {
    if (busyTry) return;
    if (trial) {
      trial = 0;
      P = [];
      rockets = [];
      note("");
      labels2();
      return;
    }
    busyTry = true;
    $("try").textContent = "Preparando ensayo…";
    if (!sfx.isOn()) sound(true);
    await Promise.race([Promise.all([sfx.ready(), album.done]), new Promise((s) => setTimeout(s, 25e3))]);
    busyTry = false;
    trial = Date.now() + 10900;
    photosNote2();
    labels2();
  };
  if (!document.fullscreenEnabled) $("full").hidden = true;
  $("full").onclick = () => {
    var _a2;
    (_a2 = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()) == null ? void 0 : _a2.catch(() => {
    });
    awake2();
  };
  document.addEventListener("fullscreenchange", () => {
    $("full").textContent = document.fullscreenElement ? "Salir de pantalla completa" : "Pantalla completa";
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      sfx.wake();
      if (sfx.isOn()) awake2();
    }
  });
  addEventListener("pointerdown", () => sfx.wake());
  let hush;
  const awakeUI = () => {
    document.body.classList.remove("quiet");
    clearTimeout(hush);
    hush = setTimeout(() => document.body.classList.add("quiet"), 4500);
  };
  for (const e of ["pointerdown", "pointermove", "keydown"]) addEventListener(e, awakeUI);
  awakeUI();
  const TV = /[?&]tv/.test(location.search) || !!((_b = navigator.presentation) == null ? void 0 : _b.receiver);
  if (TV) {
    document.body.classList.add("tv");
    sfx.prep();
    sfx.set(true).then(labels2);
  }
  const dev = /Android/i.test(navigator.userAgent) ? "a" : /iPhone|iPad|iPod/i.test(navigator.userAgent) || /Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1 ? "i" : "c";
  const guia = (() => {
    const B = "#0b2f39", P2 = "#1d4a57", K = "#3a7383", C = "#fff4dc", R2 = "#ff4038", G = "#f3cf68";
    const rr = (x, y, w, h, r, f, s = "") => '<rect x="'.concat(x, '" y="').concat(y, '" width="').concat(w, '" height="').concat(h, '" rx="').concat(r, '" fill="').concat(f, '" ').concat(s, "/>");
    const tx = (x, y, t, z = 13, f = C, a = "start", w = 600) => '<text x="'.concat(x, '" y="').concat(y, '" font-size="').concat(z, '" fill="').concat(f, '" text-anchor="').concat(a, '" font-weight="').concat(w, '">').concat(t, "</text>");
    const ring = (x, y, r) => '<circle cx="'.concat(x, '" cy="').concat(y, '" r="').concat(r, '" fill="none" stroke="').concat(R2, '" stroke-width="5"/>');
    const box = (x, y, w, h) => rr(x, y, w, h, 10, "none", 'stroke="'.concat(R2, '" stroke-width="5"'));
    const arrow = (x1, y1, x2, y2) => {
      const a = Math.atan2(y2 - y1, x2 - x1), q = (d, l) => "".concat(x2 - Math.cos(a + d) * l, ",").concat(y2 - Math.sin(a + d) * l);
      return '<path d="M'.concat(x1, " ").concat(y1, "L").concat(x2 - Math.cos(a) * 12, " ").concat(y2 - Math.sin(a) * 12, '" stroke="').concat(R2, '" stroke-width="7" stroke-linecap="round"/><polygon points="').concat(x2, ",").concat(y2, " ").concat(q(0.5, 22), " ").concat(q(-0.5, 22), '" fill="').concat(R2, '"/>');
    };
    const wifi = (x, y, s = 1, c2 = C) => '<g transform="translate('.concat(x, " ").concat(y, ") scale(").concat(s, ')" fill="none" stroke="').concat(c2, '" stroke-width="3" stroke-linecap="round"><path d="M-14-10Q0-23 14-10M-9-4Q0-12 9-4"/><circle cy="3" r="2" fill="').concat(c2, '"/></g>');
    const two = (x, y, s = 1) => '<g transform="translate('.concat(x, " ").concat(y, ") scale(").concat(s, ')" stroke="#fff" stroke-width="2.6">').concat(rr(-13, -11, 19, 14, 3, "none")).concat(rr(-6, -5, 20, 15, 3, K), "</g>");
    const cast = (x, y, s = 1) => '<g transform="translate('.concat(x, " ").concat(y, ") scale(").concat(s, ')" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M-13-4V-10H13V10H3M-13 2Q-5 2-5 10M-13-1"/><circle cx="-12" cy="9" r="1.5" fill="#fff"/></g>');
    const tv = (x, y, w, h, inn = "") => rr(x, y, w, h, 6, "#020b0e", 'stroke="'.concat(C, '" stroke-width="3"')) + '<path d="M'.concat(x + w * 0.3, " ").concat(y + h + 9, "H").concat(x + w * 0.7, '" stroke="').concat(C, '" stroke-width="4" stroke-linecap="round"/>') + inn;
    const reloj = (x, y, z) => tx(x, y, "12:34:56", z, R2, "middle") + tx(x, y - z * 1.15, "¡Ya viene el 2027!", z * 0.52, G, "middle");
    const S = (b2, l) => '<svg viewBox="0 0 300 190" role="img" aria-label="'.concat(l, '" font-family="Outfit,sans-serif">').concat(rr(0, 0, 300, 190, 12, B)).concat(b2, "</svg>");
    const cel = (b2) => '<path d="M60 190V30Q60 10 80 10H220Q240 10 240 30V190" fill="#06191f" stroke="'.concat(C, '" stroke-width="3"/>') + b2;
    const barra = tx(76, 31, "9:41", 11) + wifi(200, 30, 0.5) + rr(212, 22, 17, 9, 2.5, C);
    const apps = (y0 = 48) => [0, 1, 2].map((j) => [0, 1, 2, 3].map((i) => rr(76 + i * 39, y0 + j * 44, 30, 30, 8, ["#3a7383", "#b8862b", "#2f8f7e", "#8a4b57", "#54669c"][(i * 2 + j * 3) % 5])).join("")).join("");
    const laptop = (x, y) => rr(x, y, 86, 54, 5, "#020b0e", 'stroke="'.concat(C, '" stroke-width="3"')) + '<path d="M'.concat(x - 10, " ").concat(y + 62, "H").concat(x + 96, '" stroke="').concat(C, '" stroke-width="6" stroke-linecap="round"/>');
    const phone = (x, y) => rr(x, y, 38, 72, 8, "#020b0e", 'stroke="'.concat(C, '" stroke-width="3"'));
    const red = (q) => S(q + wifi(q.includes("L") ? 96 : 75, q.includes("86") ? 84 : 80, 1, G) + tv(168, 52, 104, 64) + wifi(220, 90, 1, G) + tx(150, 163, "El mismo wifi en los dos", 15, C, "middle"), "Los dos aparatos con el mismo wifi");
    const lista = (t, otra, tele = "Tu tele") => S(cel(barra + rr(74, 48, 152, 130, 14, P2) + tx(150, 70, t, 13, C, "middle") + rr(84, 82, 132, 34, 9, K) + tx(98, 104, tele, 14) + rr(84, 124, 132, 34, 9, "#16404c") + tx(98, 146, otra, 13, "#9fc0c6", void 0, 400) + box(80, 78, 140, 42)), "Lista de pantallas: toca el nombre de tu tele");
    const girar = S(rr(18, 66, 104, 56, 9, "#020b0e", 'stroke="'.concat(C, '" stroke-width="3"')) + reloj(70, 104, 19) + arrow(130, 94, 160, 94) + tv(168, 46, 116, 72, reloj(226, 92, 22)) + tx(150, 163, "Celular de lado", 15, C, "middle"), "El celular de lado y la cuenta regresiva en la tele");
    const paso = (t, s) => "<li><p>".concat(t, "</p>").concat(s, "</li>");
    const cc = cel(rr(74, 20, 72, 66, 14, P2) + [[92, 38], [127, 38], [92, 68]].map(([x, y]) => '<circle cx="'.concat(x, '" cy="').concat(y, '" r="13" fill="').concat(K, '"/>')).join("") + wifi(92, 72, 0.55) + rr(154, 20, 72, 66, 14, P2) + tx(190, 50, "Música", 11, C, "middle") + tx(190, 72, "▶", 15, C, "middle") + '<circle cx="91" cy="110" r="16" fill="'.concat(P2, '"/>') + rr(85, 108, 12, 9, 2, C) + '<path d="M87 108V104Q91 98 95 104V108" fill="none" stroke="'.concat(C, '" stroke-width="2"/><circle cx="129" cy="110" r="16" fill="#2a7fc0"/>') + two(129, 110, 0.85) + rr(154, 94, 32, 74, 14, P2) + tx(170, 158, "☀", 14, G, "middle") + rr(194, 94, 32, 74, 14, P2) + tx(210, 158, "♪", 14, C, "middle") + rr(74, 134, 72, 32, 14, P2));
    const ico = (y, q) => rr(74, y, 44, 38, 13, P2) + q, rap = (y, t) => rr(126, y, 100, 38, 13, "#2a7fc0") + cast(144, y + 19, 0.65) + tx(159, y + 24, t, 12);
    const venta = (b2) => rr(14, 14, 272, 190, 10, "#12272e", 'stroke="'.concat(C, '" stroke-width="3"')) + rr(26, 24, 90, 18, 6, P2) + tx(34, 37, "2027", 11) + rr(26, 48, 212, 20, 10, P2) + tx(38, 62, "feliz-ano-2027…", 11, "#cfe3e6", void 0, 400) + '<g fill="'.concat(C, '"><circle cx="264" cy="51" r="2.6"/><circle cx="264" cy="58" r="2.6"/><circle cx="264" cy="65" r="2.6"/></g>') + b2;
    const menu = (ls, k, l) => S(rr(30, 8, 240, 174, 10, "#12272e", 'stroke="'.concat(C, '" stroke-width="2"')) + ls.map((t, i) => tx(48, 38 + i * 31, t, 14, i === k ? "#fff" : "#9fc0c6", void 0, i === k ? 600 : 400)).join("") + box(36, 18 + k * 31, 228, 30), l);
    const G2 = {
      i: [
        "iPhone",
        [
          ["Conecta el iPhone y la tele al mismo wifi.", red(phone(56, 48))],
          ["En la pantalla de las apps, pon el dedo en la pila, arriba a la derecha, y jálalo hacia abajo.", S(cel(barra + apps() + ring(220, 27, 17) + arrow(220, 50, 214, 128)), "Desliza hacia abajo desde la pila")],
          ["Toca el botón de los dos cuadritos encimados. Está a la derecha del candado.", S(cc + ring(129, 110, 22) + arrow(34, 160, 108, 122), "Botón de duplicar pantalla, a la derecha del candado")],
          ["Toca el nombre de tu tele. Si ella muestra un código, escríbelo en el iPhone.", lista("Duplicar pantalla", "Otra pantalla")],
          ["Regresa a esta página y pon el teléfono de lado.", girar]
        ],
        "Entra otra vez a los dos cuadritos y toca <b>Dejar de duplicar</b>.",
        "Si no sale tu tele, no tiene AirPlay o lo tiene apagado. Usa <b>Computadora</b> o <b>En la tele</b>.",
        ["¿Te pide pagar? Es otra app. Ciérrala: lo del iPhone es gratis.", S(rr(70, 16, 160, 158, 14, P2) + tx(150, 48, "PREMIUM", 18, G, "middle") + rr(88, 64, 124, 38, 8, K) + tx(150, 89, "$ $ $", 18, C, "middle") + rr(88, 116, 124, 34, 17, "#2a7fc0") + tx(150, 138, "Suscribirme", 14, C, "middle") + '<path d="M62 20L238 170M238 20L62 170" stroke="'.concat(R2, '" stroke-width="9" stroke-linecap="round"/>'), "Pantalla de pago tachada")]
      ],
      a: [
        "Android",
        [
          ["Conecta el celular y la tele al mismo wifi.", red(phone(56, 48))],
          ["Pon dos dedos arriba de la pantalla y jálalos hacia abajo.", S(cel(barra + apps() + '<circle cx="130" cy="36" r="10" fill="'.concat(R2, '"/><circle cx="170" cy="36" r="10" fill="').concat(R2, '"/>') + arrow(130, 46, 130, 130) + arrow(170, 46, 170, 130)), "Desliza hacia abajo con dos dedos")],
          ["Toca <b>Smart View</b> si es Samsung. En otros dice <b>Transmitir</b> o <b>Enviar pantalla</b>. Si no lo ves, desliza los botones hacia un lado.", S(cel(barra + ico(44, wifi(96, 68, 0.6)) + ico(90, tx(96, 115, "☀", 16, C, "middle")) + ico(136, tx(96, 161, "✈", 16, C, "middle")) + rr(126, 44, 100, 38, 13, P2) + tx(176, 68, "Sonido", 12, C, "middle") + rap(90, "Smart View") + rap(136, "Transmitir") + box(121, 85, 110, 47) + box(121, 132, 110, 46)), "Botón Smart View o Transmitir")],
          ["Toca el nombre de tu tele y luego <b>Iniciar</b>.", lista("Elige tu pantalla", "Otra pantalla")],
          ["Regresa a esta página, pon el celular de lado y toca <b>Pantalla completa</b>.", girar]
        ],
        "Entra otra vez al mismo botón y toca <b>Desconectar</b> o <b>Detener</b>.",
        "Si no sale tu tele, usa <b>Computadora</b> o <b>En la tele</b>."
      ],
      c: [
        "Computadora",
        [
          ["Conecta la computadora y la tele al mismo wifi. Abre esta página en Google Chrome.", red(laptop(32, 54))],
          ["Haz clic en los tres puntitos, arriba a la derecha.", S(venta(reloj(140, 130, 30)) + ring(264, 58, 17) + arrow(218, 132, 252, 78), "Tres puntitos arriba a la derecha de Chrome")],
          ["Haz clic en <b>Enviar, guardar y compartir</b>. En otros Chrome dice <b>Transmitir, guardar y compartir</b>.", menu(["Traducir", "Buscar y editar", "Enviar, guardar y compartir", "Más herramientas", "Configuración"], 2, "Renglón Enviar, guardar y compartir")],
          ["Haz clic en <b>Enviar</b> o <b>Transmitir</b>.", menu(["Enviar…", "Guardar página como…", "Crear acceso directo…", "Copiar enlace"], 0, "Renglón Enviar")],
          ["Haz clic en el nombre de tu tele.", S(rr(40, 18, 220, 154, 12, P2) + tx(58, 46, "Enviar pestaña", 15) + rr(54, 62, 192, 40, 8, K) + cast(76, 82, 0.7) + tx(98, 87, "Tu tele", 15) + rr(54, 112, 192, 40, 8, "#16404c") + cast(76, 132, 0.7) + tx(98, 137, "Otra pantalla", 14, "#9fc0c6", void 0, 400) + box(49, 57, 202, 50), "Lista de pantallas: tu tele")],
          ["Regresa a la página y haz clic en <b>Pantalla completa</b>.", S(venta(reloj(150, 112, 26) + rr(82, 132, 136, 32, 16, "#020b0e", 'stroke="'.concat(G, '" stroke-width="2"')) + tx(150, 153, "Pantalla completa", 13, C, "middle") + box(76, 126, 148, 44)), "Botón Pantalla completa")]
        ],
        "Repite los pasos 2 a 4 y haz clic en tu tele o en <b>Detener</b>.",
        "Si no sale tu tele, usa un cable HDMI de la computadora a la tele."
      ],
      t: [
        "En la tele",
        [
          ["Con el control, abre el navegador de la tele. Se llama <b>Internet</b> o <b>Navegador web</b> y suele tener un mundo.", S(tv(20, 16, 260, 140, [0, 1, 2, 3].map((i) => rr(34 + i * 60, 70, 52, 52, 9, ["#8a2f35", "#3a7383", "#2a7fc0", "#b8862b"][i])).join("") + tx(36, 50, "Apps", 15) + '<g fill="none" stroke="#fff" stroke-width="2.4"><circle cx="180" cy="90" r="13"/><ellipse cx="180" cy="90" rx="5.5" ry="13"/><path d="M167 90H193"/></g>' + tx(180, 117, "Internet", 10, C, "middle") + box(149, 65, 62, 62)), "Icono de Internet en el menú de la tele")],
          ['Escribe esta dirección, sin espacios:<b class="big">feliz-ano-2027.onrender.com/tv</b>', S(tv(20, 16, 260, 140, rr(34, 34, 232, 34, 9, P2) + tx(150, 56, "feliz-ano-2027.onrender.com/tv", 13.5, C, "middle") + box(29, 29, 242, 44) + [0, 1, 2].map((j) => [...Array(10)].map((_, i) => rr(36 + i * 23, 86 + j * 20, 19, 16, 3, K)).join("")).join("")), "Dirección escrita en el navegador de la tele")],
          ['Escribe el código familiar:<b class="big" id="tvcode">…</b>', S(tv(20, 16, 260, 140, tx(150, 52, "Cuenta regresiva 2027", 16, G, "middle") + rr(80, 68, 140, 34, 8, C) + tx(150, 91, "código", 16, "#1a1200", "middle") + rr(105, 114, 90, 28, 14, G) + tx(150, 133, "Empezar", 13, "#2a1a00", "middle") + box(74, 62, 152, 46)), "Cuadro para escribir el código")],
          ["Elige <b>Empezar</b> y presiona OK en el control.", S(tv(20, 16, 260, 140, reloj(150, 104, 42)), "La cuenta regresiva en la tele")]
        ],
        "Presiona <b>Inicio</b> o <b>Regresar</b> en el control.",
        "Si tu tele no trae navegador o se ve lenta, usa <b>Computadora</b>."
      ]
    };
    const html = (k) => {
      const [, p, stop, no, extra] = G2[k];
      return '<ol class="pasos">'.concat(p.map((x) => paso(...x)).join(""), "</ol>").concat(extra ? '<div class="ojo"><p>'.concat(extra[0], "</p>").concat(extra[1], "</div>") : "", "<h3>Para quitarla de la tele</h3><p>").concat(stop, "</p><h3>Si no funciona</h3><p>").concat(no, '</p><p class="nota">Los dibujos son una guía. En tu aparato puede verse un poco distinto.</p>');
    };
    return { tabs: Object.keys(G2).map((k) => [k, G2[k][0]]), html };
  })();
  let codigo = "…";
  $("tvtabs").innerHTML = guia.tabs.map(([k, t]) => '<button data-k="'.concat(k, '">').concat(t, "</button>")).join("");
  $("tvtabs").onclick = (e) => {
    const b2 = e.target.closest("button");
    if (b2) verGuia2(b2.dataset.k);
  };
  verGuia2(dev);
  let show22;
  $("cast").onclick = async () => {
    $("tvbox").showModal();
    $("tvbox").scrollTop = 0;
    try {
      const by = (s) => Uint8Array.from(atob(s), (c2) => c2.charCodeAt(0)), k = localStorage.getItem("k"), j = await (await fetch("tv.json")).json(), key = await crypto.subtle.importKey("raw", by(k.replace(/-/g, "+").replace(/_/g, "/")), "AES-GCM", false, ["decrypt"]);
      codigo = new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: by(j.j) }, key, by(j.c)));
    } catch (e) {
      codigo = "abre el enlace familiar completo para verlo";
    }
    if ($("tvcode")) $("tvcode").textContent = codigo;
  };
  $("tvclose").onclick = () => $("tvbox").close();
  $("tvgo").onclick = async () => {
    try {
      const k = localStorage.getItem("k"), q = new PresentationRequest([location.origin + location.pathname + "?tv=1" + (k ? "#k=" + k : "")]);
      show22 = await q.start();
      $("tvbox").close();
      if (sfx.isOn()) sound(false);
      note("Ya se ve en la tele. Silencié esta pantalla para que no suene doble.");
    } catch (e) {
      if (e.name !== "AbortError" && e.name !== "NotAllowedError") $("tvgo").textContent = "No encontré la tele. Sigue los pasos";
    }
  };
  $("tvcopy").onclick = async () => {
    let k = "";
    try {
      k = localStorage.getItem("k") || "";
    } catch (e) {
    }
    const u = location.origin + location.pathname + (k ? "#k=" + k : "");
    try {
      await navigator.clipboard.writeText(u);
      $("tvcopy").textContent = "Enlace copiado";
    } catch (e) {
      $("tvcopy").textContent = u;
    }
  };
  sfx.prep();
  if (!TV) {
    $("enter").hidden = false;
    sfx.canStart().then((y) => {
      if (y && !sfx.isOn()) sound(true);
    });
  }
  photosNote2();
  album.done.then(photosNote2);
  const VER = "6";
  async function fresh() {
    try {
      if (trial || busyTry || mode && mode !== "wait" || real - Date.now() < 3e5) return;
      const v = (await (await fetch("/version.txt?" + Date.now(), { cache: "no-store" })).text()).trim();
      if (/^\d+$/.test(v) && v !== VER && sessionStorage.getItem("v") !== v) {
        sessionStorage.setItem("v", v);
        location.replace(location.pathname + "?v=" + v + location.hash);
      }
    } catch (e) {
    }
  }
  fresh();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) fresh();
  });
  labels2();
}
