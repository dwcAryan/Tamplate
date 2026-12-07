import { WEDDING_DATA } from "./data.js";

/* ───────── Scratch-to-Reveal Foil Cards ───────── */
export function initScratchCards() {
  const buttons = Array.from(document.querySelectorAll("#date .foil"));
  const whenWrap = document.getElementById("whenLine");
  if (!buttons.length) return;

  let revealedCount = 0;

  buttons.forEach((btn) => {
    const canvas = btn.querySelector("canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    const paintFoil = () => {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#b89046");
      grad.addColorStop(0.28, "#ecd3a3");
      grad.addColorStop(0.55, "#d4ae64");
      grad.addColorStop(0.8, "#f5e3ba");
      grad.addColorStop(1, "#a77f38");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle foil grain & center sparkle
      ctx.fillStyle = "rgba(255, 252, 240, 0.22)";
      for (let i = 0; i < 45; i++) {
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
      }
      ctx.fillStyle = "rgba(255, 250, 230, 0.72)";
      const cx = w / 2;
      const cy = h / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 10);
      ctx.quadraticCurveTo(cx + 2, cy - 2, cx + 10, cy);
      ctx.quadraticCurveTo(cx + 2, cy + 2, cx, cy + 10);
      ctx.quadraticCurveTo(cx - 2, cy + 2, cx - 10, cy);
      ctx.quadraticCurveTo(cx - 2, cy - 2, cx, cy - 10);
      ctx.fill();
    };
    paintFoil();

    let drawing = false;
    let done = false;

    const scratchAt = (clientX, clientY) => {
      if (done) return;
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * w;
      const y = ((clientY - rect.top) / rect.height) * h;
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
    };

    const checkCleared = () => {
      if (done) return;
      const data = ctx.getImageData(0, 0, w, h).data;
      let clear = 0;
      const total = data.length / 16;
      for (let i = 3; i < data.length; i += 16) {
        if (data[i] < 128) clear++;
      }
      if (clear / total > 0.38) {
        done = true;
        btn.classList.add("done");
        revealedCount++;
        if (revealedCount >= buttons.length && whenWrap) {
          whenWrap.classList.remove("hide");
        }
      }
    };

    btn.addEventListener("pointerdown", (e) => {
      if (done) return;
      drawing = true;
      btn.setPointerCapture(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });
    btn.addEventListener("pointermove", (e) => {
      if (!drawing || done) return;
      scratchAt(e.clientX, e.clientY);
    });
    btn.addEventListener("pointerup", () => {
      if (!drawing) return;
      drawing = false;
      checkCleared();
    });
    btn.addEventListener("click", () => {
      if (!done && matchMedia("(prefers-reduced-motion: reduce)").matches) {
        done = true;
        btn.classList.add("done");
        revealedCount++;
        if (revealedCount >= buttons.length && whenWrap) whenWrap.classList.remove("hide");
      }
    });
  });
}

/* ───────── Calendar (.ics) Downloads ───────── */
export function initCalendarButtons() {
  const toIcsDate = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cal]");
    if (!btn) return;
    const idx = Number(btn.dataset.cal);
    const ev = WEDDING_DATA.events[idx];
    if (!ev) return;

    const title = `Tanya & Vikram — ${ev.name.en}`;
    const desc = `${ev.place.en}. ${WEDDING_DATA.venue.name.en}, ${WEDDING_DATA.venue.address.en}`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Ayodhya Invite//EN",
      "BEGIN:VEVENT",
      `DTSTART:${toIcsDate(ev.start)}`,
      `DTEND:${toIcsDate(ev.end)}`,
      `SUMMARY:${title}`,
      `LOCATION:${WEDDING_DATA.venue.name.en}, Ayodhya`,
      `DESCRIPTION:${desc}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tanya-vikram-${ev.id}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });
}

/* ───────── Live Countdown ───────── */
export function initCountdown() {
  const target = new Date(WEDDING_DATA.events[0].start).getTime();
  const dEl = document.getElementById("cdDays");
  const hEl = document.getElementById("cdHours");
  const mEl = document.getElementById("cdMins");
  const sEl = document.getElementById("cdSecs");
  if (!dEl || !hEl || !mEl || !sEl) return;

  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");
  const update = () => {
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    dEl.textContent = pad(days);
    hEl.textContent = pad(hours);
    mEl.textContent = pad(mins);
    sEl.textContent = pad(secs);
  };
  update();
  setInterval(update, 1000);
}

/* ───────── Deepotsav 13-Diya Row ───────── */
export function initDeepotsavDiyas() {
  const row = document.getElementById("dpRow");
  if (!row) return;
  const N = 13;
  const DIYA = `<svg viewBox="0 0 24 34" aria-hidden="true">
    <circle class="dp-glow" cx="12" cy="13" r="11" fill="url(#dpGlow)"/>
    <path class="dp-flame" d="M12 3.5C14.6 8 15.4 11.4 12 16C8.6 11.4 9.4 8 12 3.5Z" fill="url(#dpFlame)"/>
    <path d="M2.5 19.5Q12 33 21.5 19.5Z" fill="url(#dpClay)"/>
    <path d="M2.5 19.5H21.5" stroke="#E9B48F" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`;

  const defs = `<svg class="dp-defs" width="0" height="0"><defs>
    <radialGradient id="dpGlow"><stop offset="0" stop-color="#FFD98A" stop-opacity=".75"/><stop offset=".45" stop-color="#F0A53C" stop-opacity=".28"/><stop offset="1" stop-color="#F0A53C" stop-opacity="0"/></radialGradient>
    <linearGradient id="dpFlame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFF6DC"/><stop offset=".45" stop-color="#FFC94D"/><stop offset="1" stop-color="#E8781C"/></linearGradient>
    <linearGradient id="dpClay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C8683A"/><stop offset="1" stop-color="#7A3418"/></linearGradient>
  </defs></svg>`;

  row.innerHTML = defs + Array.from({ length: N }, (_, i) => {
    const u = (i - (N - 1) / 2) / ((N - 1) / 2);
    return `<span class="dp" style="--y:${(-10 * u * u).toFixed(1)}px;--d:${(-(i * 0.37) % 1.6).toFixed(2)}s">${DIYA}</span>`;
  }).join("");

  const diyas = Array.from(row.querySelectorAll(".dp"));
  const order = diyas.map((d, i) => [d, Math.abs(i - (N - 1) / 2)]).sort((a, b) => a[1] - b[1]);

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    diyas.forEach((d) => d.classList.add("lit"));
    return;
  }

  const mainEl = document.getElementById("main");
  const root = mainEl && getComputedStyle(mainEl).overflowY === "auto" ? mainEl : null;
  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    order.forEach(([d], j) => {
      setTimeout(() => d.classList.add("lit"), 250 + Math.ceil(j / 2) * 170);
    });
  }, { root, threshold: 0.6 });
  io.observe(row);
}

/* ───────── Map Lazy Load ───────── */
export function initMap() {
  const box = document.getElementById("mapBox");
  const btn = document.getElementById("mapLoad");
  if (!box || !btn) return;
  btn.addEventListener("click", () => {
    box.classList.add("loaded");
    box.innerHTML = `<iframe title="Venue map: ${WEDDING_DATA.venue.name.en}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${WEDDING_DATA.venue.embedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed"></iframe>`;
  });
}

/* ───────── Song Card (Spotify Embed) ───────── */
export function initSongCard(onPlaySong) {
  const btn = document.getElementById("songLoad");
  const player = document.getElementById("songPlayer");
  if (!btn || !player) return;

  btn.addEventListener("click", () => {
    if (onPlaySong) onPlaySong();
    player.innerHTML = `<iframe class="song-frame spotify" src="https://open.spotify.com/embed/track/${WEDDING_DATA.song.spotifyId}?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Spotify player for ${WEDDING_DATA.song.title.en}"></iframe>`;
  });
}

/* ───────── RSVP Steppers & WhatsApp ───────── */
export function initRsvp() {
  const form = document.getElementById("rsvpForm");
  const nameInput = document.getElementById("rsvpFamily");
  const needMsg = document.getElementById("rsvpNeed");
  if (!form || !nameInput) return;

  const counts = [1, 1, 1];
  form.addEventListener("click", (e) => {
    const btn = e.target.closest(".step");
    if (!btn) return;
    const row = Number(btn.dataset.row);
    const delta = Number(btn.dataset.step);
    counts[row] = Math.max(0, Math.min(20, counts[row] + delta));
    const out = document.getElementById(`cnt${row}`);
    if (out) out.textContent = String(counts[row]);
  });

  nameInput.addEventListener("input", () => {
    if (nameInput.value.trim()) {
      nameInput.removeAttribute("aria-invalid");
      if (needMsg) needMsg.hidden = true;
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const guestName = nameInput.value.trim();
    if (!guestName) {
      nameInput.setAttribute("aria-invalid", "true");
      if (needMsg) needMsg.hidden = false;
      nameInput.focus();
      return;
    }

    const lines = [
      `Namaste! This is ${guestName}.`,
      `Here is our RSVP for Tanya & Vikram's wedding in Ayodhya:`,
      `• Mehendi (Fri, 12 Feb): ${counts[0]}`,
      `• Sangeet (Sat, 13 Feb): ${counts[1]}`,
      `• Wedding (Sun, 14 Feb): ${counts[2]}`
    ].join("\n");

    window.open(`https://wa.me/?text=${encodeURIComponent(lines)}`, "_blank", "noopener");
  });
}

/* ───────── Audio Control ───────── */
export function initControls() {
  const audio = document.getElementById("music");
  const soundBtn = document.getElementById("soundBtn");

  let playing = false;
  const syncSoundUI = () => {
    if (!soundBtn) return;
    soundBtn.setAttribute("aria-pressed", String(playing));
    soundBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  };

  const startMusic = () => {
    if (!audio || playing) return;
    audio.play().then(() => {
      playing = true;
      syncSoundUI();
    }).catch(() => {
      playing = false;
      syncSoundUI();
    });
  };

  const pauseMusic = () => {
    if (!audio) return;
    audio.pause();
    playing = false;
    syncSoundUI();
  };

  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      if (playing) pauseMusic();
      else startMusic();
    });
  }

  return { startMusic, pauseMusic };
}
