async function render(stage) {
  const W = 512, H = 512;
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = W + "px";
  stage.style.height = H + "px";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");

  // Seeded random for repeatable composition
  let seed = 20240117;
  const rand = () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const HORIZON = 345;

  // ---------- Night sky ----------
  const sky = ctx.createLinearGradient(0, 0, 0, HORIZON + 10);
  sky.addColorStop(0, "#02040c");
  sky.addColorStop(0.5, "#071428");
  sky.addColorStop(1, "#0f2a40");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // ---------- Stars ----------
  for (let i = 0; i < 260; i++) {
    const x = rand() * W;
    const y = Math.pow(rand(), 1.4) * 260;
    const r = rand() * 1.1 + 0.2;
    const a = 0.3 + rand() * 0.7;
    ctx.fillStyle = `rgba(230,240,255,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------- Aurora borealis ----------
  function auroraBand(yBase, amp, freq, phase, colorTop, colorBottom, alpha, blur) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.filter = `blur(${blur}px)`;
    ctx.globalAlpha = alpha;

    const path = new Path2D();
    path.moveTo(0, yBase + 60);
    for (let x = 0; x <= W; x += 4) {
      const y =
        yBase +
        Math.sin(x * freq + phase) * amp +
        Math.sin(x * freq * 2.3 + phase * 1.7) * amp * 0.45 +
        Math.sin(x * freq * 0.4 + phase * 0.5) * amp * 0.6;
      path.lineTo(x, y);
    }
    path.lineTo(W, yBase + 80);
    path.lineTo(W, 0);
    path.lineTo(0, 0);
    path.closePath();

    const g = ctx.createLinearGradient(0, yBase - amp * 2, 0, yBase + amp * 1.6);
    g.addColorStop(0, colorTop);
    g.addColorStop(0.55, colorBottom);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fill(path);
    ctx.restore();
  }

  // Soft wide base glow
  auroraBand(150, 30, 0.012, 0.6, "rgba(60,255,160,0.5)", "rgba(40,200,180,0.25)", 0.8, 18);
  auroraBand(120, 28, 0.009, 2.1, "rgba(80,220,255,0.45)", "rgba(60,120,255,0.2)", 0.7, 14);
  auroraBand(100, 22, 0.015, 4.0, "rgba(160,90,255,0.45)", "rgba(90,60,200,0.2)", 0.6, 10);
  // Brighter curtain bands
  auroraBand(135, 14, 0.02, 1.2, "rgba(120,255,200,0.7)", "rgba(60,220,170,0.3)", 0.7, 4);
  auroraBand(115, 10, 0.027, 3.3, "rgba(190,140,255,0.55)", "rgba(120,80,255,0.2)", 0.5, 3);

  // Vertical aurora rays
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.filter = "blur(1.5px)";
  for (let i = 0; i < 70; i++) {
    const x = 40 + rand() * 440;
    const top = 40 + rand() * 60;
    const bottom = 150 + rand() * 40 + Math.sin(x * 0.02) * 10;
    const g = ctx.createLinearGradient(0, top, 0, bottom);
    const hue = rand() < 0.7 ? "120,255,190" : "150,120,255";
    g.addColorStop(0, `rgba(${hue},0)`);
    g.addColorStop(0.5, `rgba(${hue},${0.07 + rand() * 0.1})`);
    g.addColorStop(1, `rgba(${hue},0)`);
    ctx.strokeStyle = g;
    ctx.lineWidth = 1 + rand() * 2;
    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.lineTo(x + Math.sin(i) * 4, bottom);
    ctx.stroke();
  }
  ctx.restore();

  // Faint aurora reflection on the horizon haze
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const haze = ctx.createLinearGradient(0, HORIZON - 60, 0, HORIZON + 10);
  haze.addColorStop(0, "rgba(0,0,0,0)");
  haze.addColorStop(1, "rgba(80,200,200,0.12)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, HORIZON - 60, W, 70);
  ctx.restore();

  // ---------- Distant snowy hills ----------
  ctx.beginPath();
  ctx.moveTo(0, HORIZON + 4);
  for (let x = 0; x <= W; x += 4) {
    const y = HORIZON - 14 - Math.abs(Math.sin(x * 0.011 + 0.4)) * 18 - Math.sin(x * 0.04) * 2;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  const hillG = ctx.createLinearGradient(0, HORIZON - 35, 0, HORIZON + 10);
  hillG.addColorStop(0, "#5f7d9c");
  hillG.addColorStop(1, "#2d4661");
  ctx.fillStyle = hillG;
  ctx.fill();

  // ---------- Foreground snow ----------
  ctx.beginPath();
  ctx.moveTo(0, HORIZON + 6);
  for (let x = 0; x <= W; x += 4) {
    const y = HORIZON + 6 + Math.sin(x * 0.012) * 6 + Math.sin(x * 0.037 + 1) * 2.5;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  const snowG = ctx.createLinearGradient(0, HORIZON, 0, H);
  snowG.addColorStop(0, "#c9dcea");
  snowG.addColorStop(0.35, "#8aa8c4");
  snowG.addColorStop(1, "#243a54");
  ctx.fillStyle = snowG;
  ctx.fill();

  // Snow sparkle
  for (let i = 0; i < 220; i++) {
    const x = rand() * W;
    const y = HORIZON + 8 + Math.pow(rand(), 0.8) * (H - HORIZON - 8);
    ctx.fillStyle = `rgba(235,248,255,${0.15 + rand() * 0.5})`;
    ctx.fillRect(x, y, 1 + rand(), 1);
  }

  // ---------- Illuminated igloo ----------
  const cx = 330, by = 385, R = 110;

  // Ground glow from the igloo
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const spill = ctx.createRadialGradient(cx - 20, by + 10, 10, cx - 20, by + 10, 200);
  spill.addColorStop(0, "rgba(255,190,110,0.45)");
  spill.addColorStop(0.5, "rgba(255,150,80,0.12)");
  spill.addColorStop(1, "rgba(255,150,80,0)");
  ctx.fillStyle = spill;
  ctx.fillRect(0, HORIZON - 40, W, H);
  ctx.restore();

  // Dome shape
  const domePath = new Path2D();
  domePath.moveTo(cx - R, by + 6);
  domePath.arc(cx, by + 6, R, Math.PI, 0, false);
  domePath.lineTo(cx + R, by + 6);
  domePath.closePath();

  ctx.save();
  ctx.fillStyle = (() => {
    const g = ctx.createLinearGradient(cx - R, by - R, cx + R * 0.6, by);
    g.addColorStop(0, "#f2fbff");
    g.addColorStop(0.5, "#cfe6f5");
    g.addColorStop(1, "#7ea6c4");
    return g;
  })();
  ctx.fill(domePath);

  // Snow block seams
  ctx.clip(domePath);
  ctx.strokeStyle = "rgba(70,110,150,0.35)";
  ctx.lineWidth = 1.2;
  const rows = 6;
  for (let r = 1; r <= rows; r++) {
    const rr = R * (r / (rows + 0.3));
    ctx.beginPath();
    ctx.arc(cx, by + 6, rr, Math.PI, 0);
    ctx.stroke();
    const blocks = 6 + r * 2;
    const offset = (r % 2) * 0.5;
    for (let b = 0; b <= blocks; b++) {
      const ang = Math.PI + ((b + offset) / blocks) * Math.PI;
      const r0 = R * ((r - 1) / (rows + 0.3));
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * r0, by + 6 + Math.sin(ang) * r0);
      ctx.lineTo(cx + Math.cos(ang) * rr, by + 6 + Math.sin(ang) * rr);
      ctx.stroke();
    }
  }

  // Inner warm light bleeding through translucent snow
  ctx.globalCompositeOperation = "lighter";
  const innerG = ctx.createRadialGradient(cx - 20, by - 20, 10, cx - 10, by - 10, R * 1.2);
  innerG.addColorStop(0, "rgba(255,215,150,0.85)");
  innerG.addColorStop(0.45, "rgba(255,170,90,0.45)");
  innerG.addColorStop(1, "rgba(255,120,60,0.05)");
  ctx.fillStyle = innerG;
  ctx.fillRect(cx - R, by - R, R * 2, R + 10);

  // Top highlight from aurora
  const topG = ctx.createRadialGradient(cx - 30, by - R, 5, cx - 30, by - R, 90);
  topG.addColorStop(0, "rgba(140,255,220,0.25)");
  topG.addColorStop(1, "rgba(140,255,220,0)");
  ctx.fillStyle = topG;
  ctx.fillRect(cx - R, by - R, R * 2, R);
  ctx.restore();

  // Entrance tunnel facing the viewer's left
  const dx = cx - 52, dw = 46, dh = 56, dBase = by + 6;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(dx - dw / 2, dBase);
  ctx.lineTo(dx - dw / 2, dBase - dh + dw / 2);
  ctx.arc(dx, dBase - dh + dw / 2, dw / 2, Math.PI, 0);
  ctx.lineTo(dx + dw / 2, dBase);
  ctx.closePath();
  const tunnelG = ctx.createLinearGradient(dx, dBase - dh, dx, dBase);
  tunnelG.addColorStop(0, "#fff0c8");
  tunnelG.addColorStop(0.6, "#ffb860");
  tunnelG.addColorStop(1, "#6a3412");
  ctx.fillStyle = tunnelG;
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Tunnel glow onto snow
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const doorGlow = ctx.createRadialGradient(dx, dBase + 4, 2, dx, dBase + 4, 55);
  doorGlow.addColorStop(0, "rgba(255,200,120,0.7)");
  doorGlow.addColorStop(1, "rgba(255,160,80,0)");
  ctx.fillStyle = doorGlow;
  ctx.beginPath();
  ctx.ellipse(dx, dBase + 6, 60, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // ---------- Solitary figure ----------
  const fx = 178, feet = 432;

  // Long soft shadow cast across the snow
  ctx.save();
  ctx.fillStyle = "rgba(5,12,25,0.45)";
  ctx.beginPath();
  ctx.ellipse(fx - 30, feet + 4, 48, 6, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Figure body silhouette
  ctx.save();
  const bodyPath = new Path2D();
  // Legs & coat
  bodyPath.moveTo(fx - 9, feet);
  bodyPath.lineTo(fx - 8, 392);
  bodyPath.quadraticCurveTo(fx - 16, 362, fx - 14, 344);   // left side of coat
  bodyPath.quadraticCurveTo(fx - 13, 332, fx - 8, 328);    // shoulder
  bodyPath.lineTo(fx + 8, 328);
  bodyPath.quadraticCurveTo(fx + 14, 332, fx + 14, 344);   // right shoulder
  bodyPath.quadraticCurveTo(fx + 16, 362, fx + 9, 392);    // right side
  bodyPath.lineTo(fx + 10, feet);
  bodyPath.lineTo(fx + 2, feet);
  bodyPath.lineTo(fx, 400);
  bodyPath.lineTo(fx - 2, feet);
  bodyPath.closePath();

  const coatG = ctx.createLinearGradient(fx - 16, 0, fx + 16, 0);
  coatG.addColorStop(0, "#05080f");
  coatG.addColorStop(0.7, "#0c1422");
  coatG.addColorStop(1, "#1d2e44");
  ctx.fillStyle = coatG;
  ctx.fill(bodyPath);

  // Arms hanging slightly away from the body
  ctx.beginPath();
  ctx.moveTo(fx - 13, 344);
  ctx.quadraticCurveTo(fx - 22, 370, fx - 20, 398);
  ctx.lineTo(fx - 15, 398);
  ctx.quadraticCurveTo(fx - 16, 368, fx - 9, 348);
  ctx.closePath();
  ctx.fillStyle = "#070b14";
  ctx.fill();

  // Head with hood
  ctx.beginPath();
  ctx.arc(fx, 316, 12, 0, Math.PI * 2);
  ctx.fillStyle = "#060a12";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(fx + 1, 314, 14, Math.PI * 1.05, Math.PI * 1.95);
  ctx.quadraticCurveTo(fx + 14, 330, fx, 332);
  ctx.quadraticCurveTo(fx - 14, 330, fx - 14, 316);
  ctx.closePath();
  ctx.fillStyle = "#070b14";
  ctx.fill();

  // Rim light from the aurora and the igloo glow
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = "rgba(150,255,230,0.55)";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(fx + 14, 344);
  ctx.quadraticCurveTo(fx + 16, 362, fx + 9, 392);
  ctx.lineTo(fx + 10, feet);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,190,120,0.5)";
  ctx.beginPath();
  ctx.arc(fx + 2, 316, 12, -1.2, 0.2);
  ctx.stroke();
  ctx.restore();

  // Subtle footprints
  ctx.save();
  ctx.fillStyle = "rgba(40,60,85,0.35)";
  ctx.beginPath();
  ctx.ellipse(fx - 5, feet + 3, 6, 2, 0, 0, Math.PI * 2);
  ctx.ellipse(fx + 6, feet + 3, 6, 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // ---------- Falling snow ----------
  ctx.save();
  for (let i = 0; i < 140; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = rand() * 1.6 + 0.4;
    ctx.fillStyle = `rgba(240,250,255,${0.2 + rand() * 0.5})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // ---------- Vignette ----------
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.75);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(0,4,12,0.6)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  return canvas;
}