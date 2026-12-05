import { COPY, EVENTS } from "./data.js";
import { initOpening } from "./openings.js";
import { initScratchCards } from "./scratch.js";

// 1. Scroll Reveal
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
  );
  els.forEach((el) => io.observe(el));
}

// 2. Live Countdown to Celebrations (2027-02-11T12:00:00+05:30)
function initCountdown() {
  const target = new Date("2027-02-11T12:00:00+05:30").getTime();
  const dEl = document.getElementById("cdDays");
  const hEl = document.getElementById("cdHours");
  const mEl = document.getElementById("cdMins");
  const sEl = document.getElementById("cdSecs");
  if (!dEl || !hEl || !mEl || !sEl) return;

  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  function tick() {
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    dEl.textContent = pad(days);
    hEl.textContent = pad(hours);
    mEl.textContent = pad(mins);
    sEl.textContent = pad(secs);
  }

  tick();
  setInterval(tick, 1000);
}

// 3. Calendar (.ics) Export
function initCalendarButtons(getLang) {
  const toICSDate = (iso) =>
    new Date(iso)
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z");

  document.querySelectorAll("[data-cal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-cal"));
      const ev = EVENTS[idx];
      if (!ev) return;
      const lang = getLang();
      const summary = `${ev.name[lang]} — Disha & Aatur`;
      const location = ev.place[lang];
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Disha & Aatur//Wedding Invite//EN",
        "BEGIN:VEVENT",
        `UID:${ev.id}-2027@weddinginvite`,
        `DTSTAMP:${toICSDate(new Date().toISOString())}`,
        `DTSTART:${toICSDate(ev.start)}`,
        `DTEND:${toICSDate(ev.end)}`,
        `SUMMARY:${summary}`,
        `LOCATION:${location}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${ev.id}-wedding.ics`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  });
}

// 4. Map & Spotify Lazy Embeds
function initEmbeds(pauseMusic) {
  const mapBox = document.getElementById("mapBox");
  const mapBtn = document.getElementById("mapLoadBtn");
  if (mapBox && mapBtn) {
    mapBtn.addEventListener("click", () => {
      mapBox.classList.add("loaded");
      mapBox.innerHTML =
        '<iframe title="Leuva Patel Samajwadi, Dwarka" src="https://maps.google.com/maps?q=Leuva+Patel+Samajwadi,+Dwarka,+Gujarat&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
    });
  }

  const songBox = document.getElementById("songBox");
  const songLoad = document.getElementById("songLoad");
  if (songBox && songLoad) {
    songLoad.addEventListener("click", () => {
      pauseMusic();
      const player = document.getElementById("songPlayer");
      if (!player) return;
      player.innerHTML =
        '<iframe class="song-frame spotify" src="https://open.spotify.com/embed/track/08kTa3SL9sV6Iy8KLKtGql?theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Kasoor — Prateek Kuhad on Spotify"></iframe>';
    });
  }
}

// 5. RSVP Steppers & WhatsApp Submit
function initRSVP(getLang) {
  const form = document.getElementById("rsvpForm");
  const input = document.getElementById("rsvpFamily");
  const need = document.getElementById("rsvpNeed");
  const done = document.getElementById("rsvpDone");
  if (!form || !input) return;

  const counts = [1, 1, 1];
  const outputs = [0, 1, 2].map((i) => document.getElementById(`cnt${i}`));

  document.querySelectorAll(".step").forEach((btn) => {
    btn.addEventListener("click", () => {
      const row = Number(btn.getAttribute("data-row"));
      const delta = Number(btn.getAttribute("data-step"));
      counts[row] = Math.min(20, Math.max(0, counts[row] + delta));
      if (outputs[row]) outputs[row].textContent = String(counts[row]);
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) {
      need.hidden = false;
      input.focus();
      return;
    }
    need.hidden = true;
    const lang = getLang();
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const res = await fetch("./submit-rsvp.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          mehendi: counts[0],
          sangeet: counts[1],
          wedding: counts[2],
          lang,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to save RSVP");
      }

      const lines = EVENTS.map(
        (ev, i) => `• ${ev.name[lang]}: ${counts[i]}`,
      ).join("\n");
      const msg =
        lang === "hi"
          ? `नमस्ते! ${name} की ओर से विवाह के लिए RSVP:\n${lines}`
          : `Namaste! RSVP from ${name} for the wedding:\n${lines}`;
      const waUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;

      if (done) {
        done.innerHTML = `<p class="rd-title">${COPY[lang].rsvpDoneTitle}</p>
          <p class="rd-links" style="margin-top:8px;font-size:15px;">
            <a href="./details.php" style="color:var(--gold);text-decoration:underline;">View RSVP Details</a>
            &nbsp;·&nbsp;
            <a href="${waUrl}" target="_blank" rel="noopener" style="color:var(--gold);text-decoration:underline;">Share on WhatsApp</a>
          </p>`;
      }
      input.value = "";
    } catch (err) {
      if (done) {
        done.innerHTML = `<p class="rd-title" style="color:#ffd2cc;">Could not save RSVP. Please try again.</p>`;
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

// 6. Bilingual EN / HI Toggle
function initLanguage() {
  let lang = "en";
  const langBtn = document.getElementById("langBtn");
  const nameInput = document.getElementById("rsvpFamily");

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    const dict = COPY[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    if (nameInput && dict.rsvpPlaceholder) {
      nameInput.placeholder = dict.rsvpPlaceholder;
    }
    if (langBtn) {
      langBtn.textContent = dict.langToggle;
      langBtn.setAttribute("lang", lang === "en" ? "hi" : "en");
    }
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLang(lang === "en" ? "hi" : "en");
    });
  }

  return () => lang;
}

// 7. Audio Controller
function initAudio() {
  const audio = document.getElementById("music");
  const soundBtn = document.getElementById("soundBtn");
  let userPaused = false;

  function syncBtn(playing) {
    if (!soundBtn) return;
    soundBtn.setAttribute("aria-pressed", playing ? "true" : "false");
    soundBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }

  function playMusic() {
    if (!audio || userPaused) return;
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => syncBtn(true)).catch(() => syncBtn(false));
    }
  }

  function pauseMusic() {
    if (!audio) return;
    audio.pause();
    syncBtn(false);
  }

  if (soundBtn && audio) {
    soundBtn.addEventListener("click", () => {
      if (audio.paused) {
        userPaused = false;
        playMusic();
      } else {
        userPaused = true;
        pauseMusic();
      }
    });
  }

  return { playMusic, pauseMusic };
}

// Bootstrap
const { playMusic, pauseMusic } = initAudio();
const getLang = initLanguage();
initOpening((fromUserTap) => {
  if (fromUserTap) playMusic();
});
initScratchCards();
initReveal();
initCountdown();
initCalendarButtons(getLang);
initEmbeds(pauseMusic);
initRSVP(getLang);
