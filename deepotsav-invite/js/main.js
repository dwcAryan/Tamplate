import { initOpening } from "./opening.js";
import {
  initScratchCards,
  initCalendarButtons,
  initCountdown,
  initDeepotsavDiyas,
  initMap,
  initSongCard,
  initRsvp,
  initControls
} from "./interactions.js";

document.addEventListener("DOMContentLoaded", () => {
  const { startMusic, pauseMusic } = initControls();

  initOpening(() => {
    startMusic();
  });

  initScratchCards();
  initCalendarButtons();
  initCountdown();
  initDeepotsavDiyas();
  initMap();
  initSongCard(() => {
    pauseMusic();
  });
  initRsvp();

  // Scroll reveal for sections (respecting #main scroll container on desktop)
  const mainEl = document.getElementById("main");
  const root = mainEl && getComputedStyle(mainEl).overflowY === "auto" ? mainEl : null;
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { root, rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
});
