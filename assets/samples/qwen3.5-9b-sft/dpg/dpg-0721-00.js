async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = canvas.height = 512 * dpr;
  canvas.style.width = canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const sky = ctx.createLinearGradient(0, 0, 0, 292);
  sky.addColorStop(0, "#79c8f2");
  sky.addColorStop(0.48, "#bce8f7");
  sky.addColorStop(1, "#d8f1ed");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 294);

  const glow = ctx.createRadialGradient(390, 83, 4, 390, 83, 150);
  glow.addColorStop(0, "rgba(255,255,238,.42)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(220, 0, 292, 250);

  for (let i = 0; i < 12; i++) {
    const x = 25 + rand() * 460;
    const y = 27 + rand() * 115;
    const w = 38 + rand() * 100;
    ctx.beginPath();
    ctx.ellipse(x, y, w, 4 + rand() * 3, 0, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${0.04 + rand() * 0.07})`;
    ctx.fill();
  }

  const water = ctx.createLinearGradient(0, 266, 0, H);
  water.addColorStop(0, "#86d7ed");
  water.addColorStop(0.18, "#49bddd");
  water.addColorStop(0.5, "#199bc9");
  water.addColorStop(1, "#0876a6");
  ctx.fillStyle = water;
  ctx.fillRect(0, 266, W, H);

  ctx.fillStyle = "rgba(231,252,252,.72)";
  ctx.fillRect(0, 266, W, 3);

  for (let i = 0; i < 420; i++) {
    const y = 275 + rand() * 237;
    const x = rand() * W;
    const length = 3 + rand() * (18 + (y - 266) * 0.12);
    const alpha = 0.025 + rand() * 0.09;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + length * 0.45, y + rand() * 2 - 1, x + length, y);
    ctx.strokeStyle = `rgba(${145 + rand() * 75},${225 + rand() * 25},${244 + rand() * 16},${alpha})`;
    ctx.lineWidth = 0.35 + rand() * 0.8;
    ctx.stroke();
  }

  function ripple(cx, cy, scale = 1) {
    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    for (let j = 0; j < 6; j++) {
      const rx = 25 * (1.5 + j * 1.38) * scale;
      const ry = (4.7 + j * 0.72) * scale;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 1.3, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(191,247,255,${0.30 - j * 0.035})`;
      ctx.lineWidth = 1.15;
      ctx.stroke();
    }
    ctx.restore();
  }

  ripple(168, 365, 1.03);
  ripple(286, 398, 1.08);
  ripple(412, 354, 0.92);

  function petal(angle, length, width, hue) {
    ctx.save();
    ctx.translate(0, -length);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.bezierCurveTo(-width * 0.82, -5, -width * 0.52, -length * 0.52, 0, -length);
    ctx.bezierCurveTo(width * 0.52, -length * 0.52, width * 0.82, -5, 0, 12);
    const g = ctx.createLinearGradient(0, 0, 0, -length);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.35, "#fbffff");
    g.addColorStop(0.82, "#d9f4f6");
    g.addColorStop(1, "#ffffff");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.quadraticCurveTo(-width * 0.1, -length * 0.42, 0, -length * 0.88);
    ctx.strokeStyle = "rgba(112,177,190,.27)";
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.restore();
  }

  function flower(cx, cy, s, rot = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);

    for (let i = 0; i < 23; i++) {
      const a = i * Math.PI * 2 / 23 + 0.13;
      const len = 34 * s + rand() * 12 * s;
      const wid = 14 * s + rand() * 7 * s;
      petal(a, len, wid, i);
    }

    for (let i = 0; i < 14; i++) {
      const a = i * Math.PI * 2 / 14;
      petal(a, 23 * s, 9 * s, i + 2);
    }

    const center = ctx.createRadialGradient(-2 * s, -3 * s, 1, 0, 0, 12 * s);
    center.addColorStop(0, "#fff79a");
    center.addColorStop(0.45, "#f8d735");
    center.addColorStop(1, "#e69a13");
    ctx.beginPath();
    ctx.arc(0, 0, 10.5 * s, 0, Math.PI * 2);
    ctx.fillStyle = center;
    ctx.shadowColor = "rgba(255,220,65,.38)";
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.shadowBlur = 0;

    for (let i = 0; i < 16; i++) {
      const a = rand() * Math.PI * 2;
      const r = 3 * s + rand() * 7 * s;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 1.2 * s + rand() * 0.8 * s, 0, Math.PI * 2);
      ctx.fillStyle = rand() > 0.4 ? "#ffe55b" : "#c87d0d";
      ctx.fill();
    }
    ctx.restore();
  }

  flower(168, 365, 0.86, -0.12);
  flower(286, 398, 1.02, 0.08);
  flower(412, 354, 0.78, -0.18);

  ctx.fillStyle = "rgba(222,250,249,.17)";
  ctx.fillRect(0, 268, 512, 2);
}