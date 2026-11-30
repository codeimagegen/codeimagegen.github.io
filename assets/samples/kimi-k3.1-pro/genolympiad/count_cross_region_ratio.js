async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#f4f4f2";

  const canvas = document.createElement("canvas");
  const scale = 3;
  canvas.width = 512 * scale;
  canvas.height = 512 * scale;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.setTransform(scale, 0, 0, scale, 0, 0);

  let seed = 417263;
  function random() {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function neutralGrain(x, y, w, h, count, opacity) {
    ctx.save();
    for (let i = 0; i < count; i++) {
      const v = random() > 0.5 ? 255 : 40;
      ctx.fillStyle = `rgba(${v},${v},${v},${opacity * (0.3 + random() * 0.7)})`;
      const s = 0.25 + random() * 0.55;
      ctx.fillRect(x + random() * w, y + random() * h, s, s);
    }
    ctx.restore();
  }

  const wall = ctx.createLinearGradient(0, 0, 0, 326);
  wall.addColorStop(0, "#f7f7f5");
  wall.addColorStop(0.72, "#f3f3f1");
  wall.addColorStop(1, "#eeeeec");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 512, 327);
  neutralGrain(0, 0, 512, 326, 6500, 0.018);

  const bench = ctx.createLinearGradient(0, 326, 0, 512);
  bench.addColorStop(0, "#d3d4d2");
  bench.addColorStop(0.25, "#ced0ce");
  bench.addColorStop(1, "#c5c7c5");
  ctx.fillStyle = bench;
  ctx.fillRect(0, 326, 512, 186);

  const rearShadow = ctx.createLinearGradient(0, 316, 0, 332);
  rearShadow.addColorStop(0, "rgba(0,0,0,0)");
  rearShadow.addColorStop(0.68, "rgba(0,0,0,0.055)");
  rearShadow.addColorStop(0.72, "rgba(255,255,255,0.28)");
  rearShadow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = rearShadow;
  ctx.fillRect(0, 316, 512, 17);
  neutralGrain(0, 328, 512, 184, 5000, 0.022);

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.17)";
  ctx.shadowBlur = 9;
  ctx.shadowOffsetX = 1;
  ctx.shadowOffsetY = 5;
  roundedRect(27, 23, 458, 228, 3);
  ctx.fillStyle = "#d4d6d3";
  ctx.fill();
  ctx.restore();

  roundedRect(29, 25, 454, 224, 2);
  ctx.fillStyle = "#e5e6e3";
  ctx.fill();

  ctx.fillStyle = "#fcfcfa";
  ctx.fillRect(32, 28, 448, 218);
  ctx.strokeStyle = "rgba(120,125,120,0.12)";
  ctx.lineWidth = 0.65;
  ctx.strokeRect(32.3, 28.3, 447.4, 217.4);
  neutralGrain(33, 29, 446, 216, 1700, 0.009);

  function scatter(count, left, top, right, bottom, minimumGap) {
    const points = [];
    const minSq = minimumGap * minimumGap;

    for (let i = 0; i < count; i++) {
      let best = null;
      let bestDistance = -1;
      let bestValid = null;
      let bestValidDistance = -1;

      for (let attempt = 0; attempt < 900; attempt++) {
        const p = {
          x: left + random() * (right - left),
          y: top + random() * (bottom - top)
        };

        let nearest = Infinity;
        for (const q of points) {
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          nearest = Math.min(nearest, dx * dx + dy * dy);
        }

        const variedScore = nearest * (0.94 + random() * 0.12);
        if (variedScore > bestDistance) {
          bestDistance = variedScore;
          best = p;
        }
        if (nearest >= minSq && variedScore > bestValidDistance) {
          bestValidDistance = variedScore;
          bestValid = p;
        }
      }
      points.push(bestValid || best);
    }
    return points;
  }

  const greenPoints = scatter(48, 48, 45, 464, 230, 29);
  for (const p of greenPoints) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.22)";
    ctx.shadowBlur = 1.35;
    ctx.shadowOffsetX = 0.45;
    ctx.shadowOffsetY = 0.9;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 6.7, 0, Math.PI * 2);
    ctx.fillStyle = "#288649";
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.28)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetX = 1;
  ctx.shadowOffsetY = 5;
  roundedRect(65, 353, 382, 126, 10);
  ctx.fillStyle = "#858886";
  ctx.fill();
  ctx.restore();

  roundedRect(65, 351, 382, 125, 10);
  ctx.fillStyle = "#949795";
  ctx.fill();

  roundedRect(68, 354, 376, 118, 8);
  ctx.strokeStyle = "rgba(238,240,237,0.55)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  const trayFloor = ctx.createLinearGradient(0, 361, 0, 469);
  trayFloor.addColorStop(0, "#aeb1ae");
  trayFloor.addColorStop(0.18, "#b9bbb8");
  trayFloor.addColorStop(1, "#b2b5b2");
  roundedRect(75, 361, 362, 105, 6);
  ctx.fillStyle = trayFloor;
  ctx.fill();

  ctx.save();
  roundedRect(75, 361, 362, 105, 6);
  ctx.clip();
  neutralGrain(75, 361, 362, 105, 1700, 0.025);
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(82, 362);
  ctx.lineTo(430, 362);
  ctx.strokeStyle = "rgba(65,69,66,0.22)";
  ctx.lineWidth = 1;
  ctx.stroke();

  const redPoints = scatter(12, 94, 379, 418, 450, 38);
  for (const p of redPoints) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.27)";
    ctx.shadowBlur = 1.7;
    ctx.shadowOffsetX = 0.55;
    ctx.shadowOffsetY = 1.15;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 10.5, 0, Math.PI * 2);
    ctx.fillStyle = "#c62d32";
    ctx.fill();
    ctx.restore();
  }
}