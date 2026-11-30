async function render(stage) {
  const W = 512, H = 512;
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  // Seeded random for repeatable results
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const HORIZON = 250;

  // ---------- SKY ----------
  const sky = ctx.createLinearGradient(0, 0, 0, HORIZON);
  sky.addColorStop(0, "#5f93c9");
  sky.addColorStop(0.6, "#9cc3e3");
  sky.addColorStop(1, "#e4eef4");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, HORIZON + 20);

  // Soft clouds
  function cloud(cx, cy, scale, alpha) {
    for (let i = 0; i < 14; i++) {
      const ox = (rnd() - 0.5) * 120 * scale;
      const oy = (rnd() - 0.5) * 20 * scale;
      const r = (14 + rnd() * 22) * scale;
      const g = ctx.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, r);
      g.addColorStop(0, `rgba(255,255,255,${alpha})`);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx + ox, cy + oy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  cloud(90, 60, 1.1, 0.85);
  cloud(330, 40, 1.4, 0.8);
  cloud(440, 110, 0.9, 0.7);
  cloud(190, 120, 0.8, 0.55);
  cloud(20, 150, 0.7, 0.45);

  // ---------- DISTANT MOUNTAINS ----------
  function ridge(baseY, amp, color, snow, roughness) {
    const pts = [];
    let y = baseY;
    for (let x = 0; x <= W + 10; x += 8) {
      const n = Math.sin(x * 0.018 + baseY) * amp + Math.sin(x * 0.05 + baseY * 2) * amp * 0.35;
      pts.push([x, baseY - Math.max(0, n) - rnd() * roughness]);
    }
    ctx.beginPath();
    ctx.moveTo(0, HORIZON + 20);
    pts.forEach(([x, py]) => ctx.lineTo(x, py));
    ctx.lineTo(W, HORIZON + 20);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();

    if (snow) {
      for (const [x, py] of pts) {
        if (py < baseY - amp * 0.9) {
          ctx.fillStyle = "rgba(245,250,255,0.85)";
          ctx.beginPath();
          ctx.moveTo(x - 9, py + 14);
          ctx.lineTo(x, py);
          ctx.lineTo(x + 9, py + 14);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
  }
  ridge(200, 60, "#8aa3bb", true, 10);
  ridge(225, 40, "#5f7a8f", true, 6);
  ridge(240, 22, "#4a6470", false, 4);

  // ---------- FOREST VALLEY ----------
  const treeBase = 245;
  for (let layer = 0; layer < 3; layer++) {
    const baseY = treeBase + layer * 10;
    const col = ["#2f4f45", "#263f38", "#1d3229"][layer];
    for (let x = -10; x < W + 10; x += 5 + rnd() * 6) {
      const h = 14 + rnd() * 18 + layer * 6;
      const w = h * (0.35 + rnd() * 0.15);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(x, baseY - h);
      ctx.lineTo(x + w / 2, baseY);
      ctx.lineTo(x - w / 2, baseY);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = col;
    ctx.fillRect(0, baseY - 2, W, 30);
  }

  // ---------- LAKE ----------
  const lakeTop = 290;
  const lakeGrad = ctx.createLinearGradient(0, lakeTop, 0, 345);
  lakeGrad.addColorStop(0, "#5d8ea6");
  lakeGrad.addColorStop(1, "#2c5b72");
  ctx.fillStyle = lakeGrad;
  ctx.fillRect(0, lakeTop, W, 55);

  // Faint reflections of far treeline and sky
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = "#1d3229";
  ctx.beginPath();
  ctx.moveTo(0, lakeTop);
  for (let x = 0; x <= W; x += 12) {
    ctx.lineTo(x, lakeTop + 4 + Math.sin(x * 0.07) * 1.5);
  }
  ctx.lineTo(W, lakeTop);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Water ripples
  ctx.strokeStyle = "rgba(230,245,255,0.35)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 40; i++) {
    const y = lakeTop + 6 + rnd() * 48;
    const x = rnd() * W;
    const len = 10 + rnd() * 30;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }

  // ---------- DECK ----------
  const deckTop = 340;
  const deckGrad = ctx.createLinearGradient(0, deckTop, 0, H);
  deckGrad.addColorStop(0, "#9a6a40");
  deckGrad.addColorStop(1, "#7a4f2c");
  ctx.fillStyle = deckGrad;
  ctx.fillRect(0, deckTop, W, H - deckTop);

  // Deck boards with perspective-like spacing
  for (let i = 0; i < 12; i++) {
    const y = deckTop + Math.pow(i / 12, 1.6) * (H - deckTop);
    ctx.fillStyle = "rgba(40,22,10,0.45)";
    ctx.fillRect(0, y, W, 1.5);
    // grain
    for (let g = 0; g < 4; g++) {
      ctx.strokeStyle = `rgba(60,35,15,${0.15 + rnd() * 0.15})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      const gy = y + 4 + rnd() * 8;
      ctx.moveTo(0, gy);
      for (let x = 0; x <= W; x += 20) {
        ctx.lineTo(x, gy + Math.sin(x * 0.03 + g) * 1.2);
      }
      ctx.stroke();
    }
  }
  // Board seams
  ctx.strokeStyle = "rgba(50,28,12,0.35)";
  ctx.lineWidth = 1;
  for (let x = -40; x < W + 60; x += 58) {
    ctx.beginPath();
    ctx.moveTo(x, deckTop);
    ctx.lineTo(x + 30, H);
    ctx.stroke();
  }

  // Deck edge board / rail
  ctx.fillStyle = "#b07d4c";
  ctx.fillRect(0, deckTop - 6, W, 6);
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(0, deckTop, W, 2);

  // ---------- HOT TUB ----------
  const cx = 262;
  const bodyTop = 372;
  const bodyBottom = 452;
  const halfW = 132;

  // Ground shadow
  ctx.save();
  ctx.filter = "blur(6px)";
  ctx.fillStyle = "rgba(20,10,5,0.5)";
  ctx.beginPath();
  ctx.ellipse(cx + 6, bodyBottom + 4, halfW + 12, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Cabinet body with rounded bottom
  const bodyGrad = ctx.createLinearGradient(cx - halfW, 0, cx + halfW, 0);
  bodyGrad.addColorStop(0, "#4a2f1c");
  bodyGrad.addColorStop(0.5, "#6e4a2e");
  bodyGrad.addColorStop(1, "#3e2615");
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(cx - halfW, bodyTop);
  ctx.lineTo(cx - halfW, bodyBottom - 14);
  ctx.quadraticCurveTo(cx - halfW, bodyBottom, cx - halfW + 14, bodyBottom);
  ctx.lineTo(cx + halfW - 14, bodyBottom);
  ctx.quadraticCurveTo(cx + halfW, bodyBottom, cx + halfW, bodyBottom - 14);
  ctx.lineTo(cx + halfW, bodyTop);
  ctx.closePath();
  ctx.fill();

  // Vertical cedar slats
  ctx.strokeStyle = "rgba(25,14,6,0.6)";
  ctx.lineWidth = 1.2;
  for (let x = cx - halfW + 12; x < cx + halfW - 6; x += 12) {
    ctx.beginPath();
    ctx.moveTo(x, bodyTop + 4);
    ctx.lineTo(x, bodyBottom - 4);
    ctx.stroke();
  }
  // Slat highlights
  ctx.strokeStyle = "rgba(200,150,100,0.18)";
  for (let x = cx - halfW + 13; x < cx + halfW - 6; x += 12) {
    ctx.beginPath();
    ctx.moveTo(x, bodyTop + 4);
    ctx.lineTo(x, bodyBottom - 4);
    ctx.stroke();
  }

  // Panel shading on sides
  const sideShade = ctx.createLinearGradient(cx - halfW, 0, cx - halfW + 30, 0);
  sideShade.addColorStop(0, "rgba(0,0,0,0.35)");
  sideShade.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = sideShade;
  ctx.fillRect(cx - halfW, bodyTop, 30, bodyBottom - bodyTop);

  // Lower skirt trim
  ctx.fillStyle = "rgba(20,10,5,0.5)";
  ctx.fillRect(cx - halfW, bodyBottom - 8, halfW * 2, 3);

  // Cabinet top edge
  ctx.fillStyle = "#2a1a0e";
  ctx.beginPath();
  ctx.ellipse(cx, bodyTop, halfW, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  // Acrylic shell rim
  const rimGrad = ctx.createLinearGradient(0, bodyTop - 26, 0, bodyTop + 26);
  rimGrad.addColorStop(0, "#e8eef0");
  rimGrad.addColorStop(1, "#b9c6cc");
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.ellipse(cx, bodyTop - 4, halfW + 2, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Inner shell wall
  ctx.fillStyle = "#c9d6dc";
  ctx.beginPath();
  ctx.ellipse(cx, bodyTop - 4, halfW - 8, 19, 0, 0, Math.PI * 2);
  ctx.fill();

  // Water
  const waterGrad = ctx.createLinearGradient(cx - 120, bodyTop - 24, cx + 120, bodyTop + 16);
  waterGrad.addColorStop(0, "#5ec7d6");
  waterGrad.addColorStop(0.5, "#3aa6bd");
  waterGrad.addColorStop(1, "#2a7f9a");
  ctx.fillStyle = waterGrad;
  ctx.beginPath();
  ctx.ellipse(cx, bodyTop - 4, halfW - 12, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Water reflections/highlights
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, bodyTop - 4, halfW - 12, 16, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.beginPath();
  ctx.ellipse(cx - 40, bodyTop - 10, 40, 4, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.beginPath();
  ctx.ellipse(cx + 50, bodyTop + 2, 30, 3, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Jets / seat hint in the water
  ctx.fillStyle = "rgba(20,70,90,0.25)";
  ctx.beginPath();
  ctx.ellipse(cx - 60, bodyTop + 2, 14, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 60, bodyTop + 2, 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Steam rising from water
  ctx.save();
  ctx.filter = "blur(4px)";
  for (let i = 0; i < 14; i++) {
    const sx = cx - 90 + rnd() * 180;
    const sy = bodyTop - 18 - rnd() * 60;
    const sr = 8 + rnd() * 14;
    ctx.fillStyle = `rgba(255,255,255,${0.12 + rnd() * 0.12})`;
    ctx.beginPath();
    ctx.ellipse(sx, sy, sr * 1.6, sr, rnd() - 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Cover lid shadow along far rim
  ctx.strokeStyle = "rgba(60,80,90,0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx, bodyTop - 4, halfW + 2, 24, 0, Math.PI * 1.02, Math.PI * 1.98);
  ctx.stroke();

  // Contact shadow inside rim near deck
  ctx.fillStyle = "rgba(0,0,0,0.15)";
  ctx.beginPath();
  ctx.ellipse(cx, bodyBottom - 2, halfW - 4, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // ---------- Foreground warm light and vignette ----------
  const vign = ctx.createRadialGradient(W / 2, H / 2, W * 0.35, W / 2, H / 2, W * 0.75);
  vign.addColorStop(0, "rgba(0,0,0,0)");
  vign.addColorStop(1, "rgba(0,0,0,0.25)");
  ctx.fillStyle = vign;
  ctx.fillRect(0, 0, W, H);

  // Subtle film grain
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - 0.5) * 8;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}