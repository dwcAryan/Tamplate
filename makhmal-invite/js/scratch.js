export function initScratchCards() {
  const buttons = Array.from(document.querySelectorAll("#date .foil"));
  const whenLine = document.getElementById("whenLine");
  if (!buttons.length) return;

  const revealed = new Set();

  function checkAllRevealed() {
    if (revealed.size === buttons.length && whenLine) {
      whenLine.classList.remove("hide");
    }
  }

  buttons.forEach((btn, index) => {
    const canvas = btn.querySelector("canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const w = canvas.width;
    const h = canvas.height;

    function paintFoil() {
      ctx.globalCompositeOperation = "source-over";
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#a97f35");
      grad.addColorStop(0.22, "#e5c174");
      grad.addColorStop(0.42, "#fff2ce");
      grad.addColorStop(0.58, "#d4aa57");
      grad.addColorStop(0.78, "#f5dfa6");
      grad.addColorStop(1, "#9f762d");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Fine horizontal foil grain
      for (let y = 0; y < h; y += 4) {
        ctx.fillStyle = `rgba(255, 248, 225, ${0.03 + Math.random() * 0.05})`;
        ctx.fillRect(0, y, w, 2);
      }

      // Inner hairline border + center star
      ctx.strokeStyle = "rgba(255, 246, 215, 0.65)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(10, 10, w - 20, h - 20, 14);
      ctx.stroke();

      ctx.fillStyle = "rgba(255, 248, 226, 0.8)";
      ctx.font = `${Math.round(Math.min(w, h) * 0.22)}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✦", w / 2, h / 2);
    }

    paintFoil();

    let isDown = false;
    let moved = false;
    let lastPt = null;

    function getPoint(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * w,
        y: ((e.clientY - rect.top) / rect.height) * h,
      };
    }

    function markDone() {
      if (revealed.has(index)) return;
      revealed.add(index);
      btn.classList.add("done");
      checkAllRevealed();
    }

    function measureCleared() {
      const data = ctx.getImageData(0, 0, w, h).data;
      let clear = 0;
      const step = 16;
      let total = 0;
      for (let i = 3; i < data.length; i += 4 * step) {
        total++;
        if (data[i] < 40) clear++;
      }
      // 15% cleared (~1–2 quick swipes) reveals the full card smoothly
      if (total > 0 && clear / total >= 0.15) {
        markDone();
      }
    }

    function scratchLine(a, b) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 72;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x + 0.01, b.y);
      ctx.stroke();
    }

    btn.addEventListener("pointerdown", (e) => {
      if (revealed.has(index)) return;
      isDown = true;
      moved = false;
      try {
        btn.setPointerCapture(e.pointerId);
      } catch {}
      const pt = getPoint(e);
      lastPt = pt;
      scratchLine(pt, pt);
    });

    btn.addEventListener("pointermove", (e) => {
      if (!isDown || revealed.has(index)) return;
      moved = true;
      const pt = getPoint(e);
      if (lastPt) scratchLine(lastPt, pt);
      lastPt = pt;
      measureCleared();
    });

    const endPointer = () => {
      if (!isDown) return;
      isDown = false;
      lastPt = null;
      if (!moved) {
        markDone();
      } else {
        measureCleared();
      }
    };

    btn.addEventListener("pointerup", endPointer);
    btn.addEventListener("pointercancel", endPointer);
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        markDone();
      }
    });
  });
}
