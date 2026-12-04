export function initOpening(onOpened) {
  const gate = document.getElementById("gate");
  const stage = document.getElementById("stage");
  const opFrame = document.getElementById("opFrame");
  const opVideo = document.getElementById("opVideo");
  const opStill = document.getElementById("opStill");
  const opEnd = document.getElementById("opEnd");
  const gateWords = document.getElementById("gateWords");
  const ksBox = document.getElementById("ksBox");
  const ksHero = document.getElementById("ksHero");
  const ksGlints = document.getElementById("ksGlints");
  const skip = document.getElementById("skip");

  let opened = false;
  let playing = false;

  function fitBox(container, box) {
    if (!container || !box) return;
    const cw = container.clientWidth || Math.min(window.innerWidth, 430);
    const ch = container.clientHeight || window.innerHeight;
    const ratio = 9 / 16;
    let w = cw;
    let h = w / ratio;
    if (h < ch) {
      h = ch;
      w = h * ratio;
    }
    box.style.left = `${Math.round((cw - w) / 2)}px`;
    box.style.top = `${Math.round((ch - h) / 2)}px`;
    box.style.width = `${Math.round(w)}px`;
    box.style.height = `${Math.round(h)}px`;
  }

  function scaleShell() {
    const shell = document.getElementById("phoneShell");
    if (!shell) return;
    if (window.innerWidth >= 560) {
      const scale = Math.min((window.innerHeight * 0.95) / 732, (window.innerWidth - 32) / 412);
      shell.style.setProperty("--shell-scale", scale.toFixed(4));
    } else {
      shell.style.removeProperty("--shell-scale");
    }
  }

  function layout() {
    scaleShell();
    fitBox(gate, opFrame);
    fitBox(ksHero, ksBox);
  }

  layout();
  window.addEventListener("resize", layout, { passive: true });

  function finishOpen() {
    if (opened) return;
    opened = true;
    document.body.classList.remove("sealed");
    document.body.classList.add("body-open");
    gate.classList.add("gone");
    setTimeout(() => {
      gate.hidden = true;
    }, 920);
    if (typeof onOpened === "function") onOpened();
  }

  function revealWordsOnGate() {
    gateWords.classList.remove("ks-later");
    gateWords.classList.add("ks-write");
    opEnd.classList.add("on");
  }

  function startOpening() {
    if (playing || opened) return;
    playing = true;
    gate.classList.add("opening");
    if (typeof onOpened === "function") onOpened(true); // trigger music on user gesture

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion || !opVideo) {
      revealWordsOnGate();
      setTimeout(finishOpen, 900);
      return;
    }

    opStill.classList.add("gone");
    opVideo.currentTime = 0;

    let wordsShown = false;
    const checkProgress = () => {
      if (
        !wordsShown &&
        opVideo.duration &&
        opVideo.currentTime >= opVideo.duration - 1.2
      ) {
        wordsShown = true;
        revealWordsOnGate();
      }
    };
    opVideo.addEventListener("timeupdate", checkProgress);
    opVideo.addEventListener(
      "ended",
      () => {
        if (!wordsShown) revealWordsOnGate();
        setTimeout(finishOpen, 900);
      },
      { once: true },
    );

    const playPromise = opVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        revealWordsOnGate();
        setTimeout(finishOpen, 700);
      });
    }
  }

  stage.addEventListener("click", startOpening);
  stage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      startOpening();
    }
  });

  if (skip) {
    skip.addEventListener("click", (e) => {
      e.preventDefault();
      finishOpen();
      const target = document.getElementById("invitation");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Ambient sparkles on the hero artwork
  if (
    ksGlints &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    setInterval(() => {
      if (opened && document.visibilityState === "visible") {
        const g = document.createElement("i");
        g.className = "ks-glint";
        const size = 9 + Math.random() * 8;
        g.style.left = `${18 + Math.random() * 64}%`;
        g.style.top = `${28 + Math.random() * 58}%`;
        g.style.width = `${size}px`;
        g.style.height = `${size}px`;
        ksGlints.appendChild(g);
        setTimeout(() => g.remove(), 1150);
      }
    }, 1800);
  }
}
