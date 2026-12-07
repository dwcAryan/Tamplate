import { WEDDING_DATA } from "./data.js";

const rnd = (a, b) => a + Math.random() * (b - a);
const pct = (v) => `${(v * 100).toFixed(3)}%`;

// Mostly gold, as Diwali's are, with saffron, rose and pale silver
const FW_INK = [
  ["255,196,96", "255,238,196"],
  ["255,196,96", "255,238,196"],
  ["255,148,58", "255,216,150"],
  ["255,128,146", "255,214,222"],
  ["255,232,196", "255,255,246"]
];

function fitBox(W, H, aspectStr, focus) {
  const [aw, ah] = aspectStr.split("/").map(Number);
  const [fx0, fy0, fx1, fy1] = focus;
  const cover = Math.max(W / aw, H / ah);
  const whole = Math.min(W / aw, H / ah);
  const s = Math.max(whole, Math.min(H / (ah * cover) >= 0.88 ? cover : whole, W / ((fx1 - fx0) * aw)));
  const w = Math.round(aw * s);
  const h = Math.round(ah * s);
  const place = (len, view, f0, f1) => {
    if (len <= view + 1) return Math.round((view - len) / 2);
    const at = Math.max(-f0 * len, Math.min((view - len) / 2, view - f1 * len));
    return Math.round(Math.min(0, Math.max(view - len, at)));
  };
  const x = place(w, W, fx0, fx1);
  const y = place(h, H, fy0, fy1);
  const framed = w < W - 1 || h < H - 1;
  return { x, y, w, h, framed, mirrored: framed && w >= W - 1 && H - h <= 0.5 * h };
}

function layoutBox(container, boxEl, wordsEl, mirrorTop, mirrorBot, W, H) {
  const b = fitBox(W, H, WEDDING_DATA.opening.aspect, WEDDING_DATA.opening.focus);
  container.classList.toggle("framed", b.framed);
  container.classList.toggle("mirrored", b.mirrored);

  boxEl.style.left = `${b.x}px`;
  boxEl.style.top = `${b.y}px`;
  boxEl.style.width = `${b.w}px`;
  boxEl.style.height = `${b.h}px`;

  if (b.mirrored && mirrorTop && mirrorBot) {
    const topH = Math.max(0, b.y);
    const botH = Math.max(0, H - (b.y + b.h));
    mirrorTop.style.cssText = `left:${b.x}px;top:0;width:${b.w}px;height:${topH}px;background-size:${b.w}px ${b.h}px;background-position:0 0;background-image:${mirrorTop.dataset.bg}`;
    mirrorBot.style.cssText = `left:${b.x}px;bottom:0;width:${b.w}px;height:${botH}px;background-size:${b.w}px ${b.h}px;background-position:0 100%;background-image:${mirrorBot.dataset.bg}`;
  }

  if (wordsEl) {
    const n = WEDDING_DATA.opening.namesBox;
    wordsEl.style.left = `${n.left * 100}%`;
    wordsEl.style.top = `${n.top * 100}%`;
    wordsEl.style.width = `${(n.right - n.left) * 100}%`;
    wordsEl.style.height = `${(n.bottom - n.top) * 100}%`;
    wordsEl.style.setProperty("--k", Math.min(1, (0.72 * b.w) / (b.w * (n.right - n.left))).toFixed(3));
  }
}

// Exact fireworks physics, rockets, trails, flashes, and choreographed sky/low bursts
function createFireworks(canvas, fw) {
  const g = canvas?.getContext("2d");
  if (!g || matchMedia("(prefers-reduced-motion: reduce)").matches) return null;

  const sparks = [];
  const rockets = [];
  let W = 0;
  let H = 0;
  let raf = 0;
  let then = 0;

  const size = () => {
    const r = canvas.getBoundingClientRect();
    const d = Math.min(2, window.devicePixelRatio || 1);
    if (!r.width || (r.width === W && r.height === H)) return;
    W = r.width;
    H = r.height;
    canvas.width = Math.round(W * d);
    canvas.height = Math.round(H * d);
    g.setTransform(d, 0, 0, d, 0, 0);
  };

  const tall = () => (W ? H / W : 16 / 9);

  function burst(x, y, r) {
    const [deep, bright] = FW_INK[Math.floor(Math.random() * FW_INK.length)];
    const n = Math.round(34 + r * 300);
    const drag = 2.2;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const z = rnd(-1, 1);
      const v = r * drag * Math.sqrt(1 - z * z) * rnd(0.9, 1.08);
      sparks.push({
        x,
        y,
        hx: x,
        hy: y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        drag,
        age: 0,
        life: rnd(1.2, 2),
        deep,
        bright
      });
    }
    sparks.push({ flash: true, x, y, r, age: 0, life: 0.4, bright });
  }

  function frame() {
    raf = 0;
    if (!canvas.isConnected) {
      sparks.length = 0;
      rockets.length = 0;
      return;
    }
    size();
    const now = performance.now();
    const dt = then ? Math.min(0.05, (now - then) / 1000) : 1 / 60;
    then = now;

    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = "lighter";
    g.lineCap = "round";
    const lw = Math.max(1.2, W / 290);

    for (let i = rockets.length - 1; i >= 0; i--) {
      const k = rockets[i];
      k.age += dt;
      const t = Math.min(1, k.age / k.life);
      const e = 1 - (1 - t) ** 2;
      const x = k.x0 + (k.x - k.x0) * e;
      const y = k.y0 + (k.y - k.y0) * e;
      g.strokeStyle = `rgba(255,226,170,${(0.75 - t * 0.35).toFixed(3)})`;
      g.lineWidth = lw;
      g.beginPath();
      g.moveTo(x * W, (y + 0.04 * (1 - t)) * W);
      g.lineTo(x * W, y * W);
      g.stroke();
      g.fillStyle = `rgba(255,244,220,${(0.95 - t * 0.3).toFixed(3)})`;
      g.beginPath();
      g.arc(x * W, y * W, lw * 0.9, 0, Math.PI * 2);
      g.fill();
      if (t >= 1) {
        rockets.splice(i, 1);
        burst(k.x, k.y, k.r);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.age += dt;
      if (s.age >= s.life) {
        sparks.splice(i, 1);
        continue;
      }
      const f = s.age / s.life;
      if (s.flash) {
        const rr = s.r * W * (0.6 + f);
        const glow = g.createRadialGradient(s.x * W, s.y * W, 0, s.x * W, s.y * W, rr);
        glow.addColorStop(0, `rgba(${s.bright},${(0.12 * (1 - f)).toFixed(3)})`);
        glow.addColorStop(1, `rgba(${s.bright},0)`);
        g.fillStyle = glow;
        g.beginPath();
        g.arc(s.x * W, s.y * W, rr, 0, Math.PI * 2);
        g.fill();
        continue;
      }
      const slow = Math.exp(-s.drag * dt);
      s.vx *= slow;
      s.vy = s.vy * slow + 0.085 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;

      const lag = Math.min(1, dt * 6);
      s.hx += (s.x - s.hx) * lag;
      s.hy += (s.y - s.hy) * lag;

      let a = 1 - f * f;
      if (f > 0.55 && Math.random() < 0.35) a *= 0.25;
      const ink = f < 0.15 ? s.bright : s.deep;
      g.lineWidth = lw * 2.8;
      g.strokeStyle = `rgba(${ink},${(a * 0.16).toFixed(3)})`;
      g.beginPath();
      g.moveTo(s.hx * W, s.hy * W);
      g.lineTo(s.x * W + 0.01, s.y * W);
      g.stroke();
      g.lineWidth = lw;
      g.strokeStyle = `rgba(${ink},${(a * 0.9).toFixed(3)})`;
      g.stroke();
    }

    if (sparks.length || rockets.length) {
      raf = requestAnimationFrame(frame);
    } else {
      then = 0;
      g.clearRect(0, 0, W, H);
    }
  }

  const launch = (x, y, r) => {
    size();
    const k = tall();
    rockets.push({
      x0: x + rnd(-0.02, 0.02),
      y0: (fw.launch ?? 0.4) * k,
      x,
      y: y * k,
      r,
      age: 0,
      life: rnd(0.55, 0.75)
    });
    if (!raf) raf = requestAnimationFrame(frame);
  };

  let t = 0;
  const low = (go, gap) => {
    clearTimeout(t);
    const zones = fw.low || [];
    if (!zones.length) return () => {};
    const next = () => {
      if (!canvas.isConnected) return;
      if (go()) {
        const [l, tp, r, b] = zones[Math.floor(Math.random() * zones.length)];
        launch(rnd(l, r), rnd(tp, b), rnd(0.045, 0.07));
      }
      t = setTimeout(next, gap() * 1000);
    };
    t = setTimeout(next, 200);
    return () => clearTimeout(t);
  };

  const plan = [];
  if (fw.sky) {
    const [l, tp, r, b] = fw.sky;
    [0.3, 0.72, 0.5, 0.2, 0.8].forEach((u, i) => {
      plan.push({
        at: (fw.from ?? 0) + i * 0.42,
        x: l + u * (r - l),
        y: rnd(tp, b),
        r: rnd(0.1, 0.14)
      });
    });
  }

  return {
    at(time, until) {
      while (plan.length && plan[0].at <= time) {
        const p = plan.shift();
        if (p.at <= until) launch(p.x, p.y, p.r);
      }
    },
    low
  };
}

function startGlints(host, zones, { every = 900, size = [10, 22] } = {}) {
  if (!host || !zones?.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  let on = true;
  let t = 0;
  const one = () => {
    if (!on || document.hidden) return;
    const z = zones[Math.floor(Math.random() * zones.length)];
    const g = document.createElement("i");
    g.className = "ks-glint";
    const s = size[0] + Math.random() * (size[1] - size[0]);
    g.style.left = pct(z.left + Math.random() * (z.right - z.left));
    g.style.top = pct(z.top + Math.random() * (z.bottom - z.top));
    g.style.width = `${s}px`;
    g.style.height = `${s}px`;
    host.appendChild(g);
    g.addEventListener("animationend", () => g.remove(), { once: true });
  };
  const tick = () => {
    one();
    if (Math.random() < 0.4) setTimeout(one, 160);
    t = setTimeout(tick, every * (0.6 + Math.random() * 0.8));
  };
  t = setTimeout(tick, 400);
  return () => {
    on = false;
    clearTimeout(t);
  };
}

export function initOpening(onOpened) {
  const gate = document.getElementById("gate");
  const gateFrame = document.getElementById("gateFrame");
  const gateWords = document.getElementById("gateWords");
  const gateVideo = document.getElementById("gateVideo");
  const gateFirst = document.getElementById("gateFirst");
  const gateLast = document.getElementById("gateLast");
  const gateFw = document.getElementById("gateFw");
  const gateMTop = document.getElementById("gateMirrorTop");
  const gateMBot = document.getElementById("gateMirrorBot");

  const ksHero = document.getElementById("ksHero");
  const ksBox = document.getElementById("ksBox");
  const ksWords = document.getElementById("ksWords");
  const ksFw = document.getElementById("ksFw");
  const ksGlints = document.getElementById("ksGlints");
  const ksMTop = document.getElementById("ksMirrorTop");
  const ksMBot = document.getElementById("ksMirrorBot");

  const controls = document.getElementById("controls");
  const skipBtn = document.getElementById("skip");

  const layoutAll = () => {
    const gw = gate.clientWidth || window.innerWidth;
    const gh = gate.clientHeight || window.innerHeight;
    layoutBox(gate, gateFrame, gateWords, gateMTop, gateMBot, gw, gh);
    layoutBox(ksHero, ksBox, ksWords, ksMTop, ksMBot, ksHero.clientWidth || gw, ksHero.clientHeight || gh);
  };
  layoutAll();
  window.addEventListener("resize", layoutAll);

  const gateSky = createFireworks(gateFw, WEDDING_DATA.opening.fireworks);
  const heroSky = createFireworks(ksFw, WEDDING_DATA.opening.fireworks);

  let opened = false;
  let stopGateLow = () => {};

  const finishOpen = () => {
    if (opened) return;
    opened = true;
    stopGateLow();
    document.body.classList.remove("sealed");
    document.body.classList.add("body-open");
    gate.classList.add("gone");
    setTimeout(() => { gate.hidden = true; }, 950);
    controls.classList.remove("away");

    // Hero keeps low fireworks going while hero is in view
    let seen = true;
    const openedAt = performance.now();
    if (heroSky) {
      heroSky.low(
        () => seen && !document.hidden,
        () => (performance.now() - openedAt < 9000 ? rnd(0.8, 1.5) : rnd(2.6, 5))
      );
      if ("IntersectionObserver" in window) {
        const mainEl = document.getElementById("main");
        const root = mainEl && getComputedStyle(mainEl).overflowY === "auto" ? mainEl : null;
        new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { root }).observe(ksHero);
      }
    }
    startGlints(ksGlints, WEDDING_DATA.opening.glints);
  };

  const playOpening = () => {
    if (gate.classList.contains("opening")) return;
    gate.classList.add("opening");
    if (onOpened) onOpened();

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gateLast.classList.add("on");
      gateFirst.classList.add("gone");
      gateWords.classList.remove("ks-later");
      gateWords.classList.add("ks-write");
      finishOpen();
      return;
    }

    gateFirst.classList.add("gone");
    gateVideo.currentTime = WEDDING_DATA.opening.from;
    gateVideo.playbackRate = WEDDING_DATA.opening.rate;
    gateVideo.play().catch(() => {
      gateLast.classList.add("on");
      finishOpen();
    });

    const writeAt = WEDDING_DATA.opening.writeAt;
    let lowOn = false;
    let wrote = false;
    let rafWatch = 0;

    const tick = () => {
      if (opened) return;
      const t = gateVideo.currentTime;
      if (gateSky) {
        gateSky.at(t, writeAt);
        if (!lowOn && t >= writeAt) {
          lowOn = true;
          stopGateLow = gateSky.low(() => !opened && !document.hidden, () => rnd(0.8, 1.5));
        }
      }
      if (!wrote && t >= writeAt) {
        wrote = true;
        gateWords.classList.remove("ks-later");
        gateWords.classList.add("ks-write");
      }
      if (!gateVideo.paused && !gateVideo.ended) {
        rafWatch = requestAnimationFrame(tick);
      }
    };
    rafWatch = requestAnimationFrame(tick);

    gateVideo.addEventListener("ended", () => {
      cancelAnimationFrame(rafWatch);
      gateLast.classList.add("on");
      if (!wrote) {
        wrote = true;
        gateWords.classList.remove("ks-later");
        gateWords.classList.add("ks-write");
      }
      setTimeout(finishOpen, 900);
    }, { once: true });

    // Safety fallback if video stalls
    setTimeout(() => {
      if (!opened) {
        cancelAnimationFrame(rafWatch);
        gateLast.classList.add("on");
        gateWords.classList.remove("ks-later");
        gateWords.classList.add("ks-write");
        finishOpen();
      }
    }, 9500);
  };

  gateFrame.addEventListener("click", playOpening);
  skipBtn.addEventListener("click", () => {
    if (onOpened) onOpened();
    finishOpen();
  });
}
