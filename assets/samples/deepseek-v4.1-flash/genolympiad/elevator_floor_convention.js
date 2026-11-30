async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // ----- deterministic pseudo-random -----
  let _s = 20240607;
  const rnd = () => {
    _s = (_s * 1664525 + 1013904223) >>> 0;
    return _s / 4294967296;
  };

  // ----- helpers -----
  const rr = (x, y, w, h, r) => {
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
  };

  // =====================================================================
  // 1. BACKGROUND WALL (brushed metal cab interior)
  // =====================================================================
  const bg = ctx.createLinearGradient(0, 0, 100, H);
  bg.addColorStop(0, '#474c50');
  bg.addColorStop(0.42, '#2f3438');
  bg.addColorStop(1, '#171b1e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 1600; i++) {
    const x = rnd() * W;
    const a = 0.010 + rnd() * 0.032;
    ctx.strokeStyle = rnd() > 0.5
      ? `rgba(255,255,255,${a})`
      : `rgba(0,0,0,${a * 1.6})`;
    ctx.lineWidth = 0.4 + rnd() * 1.3;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + (rnd() - 0.5) * 9, H);
    ctx.stroke();
  }

  // ambient light bloom from upper-left
  const bloom = ctx.createRadialGradient(200, 80, 20, 230, 170, 440);
  bloom.addColorStop(0, 'rgba(255,252,240,0.14)');
  bloom.addColorStop(0.5, 'rgba(255,250,235,0.05)');
  bloom.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, W, H);

  // =====================================================================
  // 2. THE PANEL PLATE
  // =====================================================================
  const P = { x: 146, y: 8, w: 220, h: 484, r: 22 };

  // cast shadow onto wall
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.62)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  ctx.shadowOffsetX = 3;
  rr(P.x, P.y, P.w, P.h, P.r);
  ctx.fillStyle = '#8f979d';
  ctx.fill();
  ctx.restore();

  // brushed stainless body
  ctx.save();
  rr(P.x, P.y, P.w, P.h, P.r);
  ctx.clip();

  const pg = ctx.createLinearGradient(P.x, 0, P.x + P.w, 0);
  pg.addColorStop(0.00, '#8e969c');
  pg.addColorStop(0.08, '#c3cacf');
  pg.addColorStop(0.26, '#e7ebee');
  pg.addColorStop(0.44, '#d3d9dd');
  pg.addColorStop(0.58, '#e9edef');
  pg.addColorStop(0.78, '#bfc6cb');
  pg.addColorStop(0.93, '#a2aab0');
  pg.addColorStop(1.00, '#828a90');
  ctx.fillStyle = pg;
  ctx.fillRect(P.x, P.y, P.w, P.h);

  // vertical brush grain
  for (let i = 0; i < 1100; i++) {
    const x = P.x + rnd() * P.w;
    const a = 0.015 + rnd() * 0.05;
    ctx.strokeStyle = rnd() > 0.5
      ? `rgba(255,255,255,${a})`
      : `rgba(80,90,98,${a})`;
    ctx.lineWidth = 0.4 + rnd() * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, P.y);
    ctx.lineTo(x + (rnd() - 0.5) * 4, P.y + P.h);
    ctx.stroke();
  }

  // specular banding across the plate
  const band = ctx.createLinearGradient(P.x, 0, P.x + P.w, 0);
  band.addColorStop(0.00, 'rgba(0,0,0,0.30)');
  band.addColorStop(0.10, 'rgba(255,255,255,0.26)');
  band.addColorStop(0.30, 'rgba(255,255,255,0.02)');
  band.addColorStop(0.62, 'rgba(255,255,255,0.20)');
  band.addColorStop(0.86, 'rgba(0,0,0,0.10)');
  band.addColorStop(1.00, 'rgba(0,0,0,0.34)');
  ctx.fillStyle = band;
  ctx.fillRect(P.x, P.y, P.w, P.h);

  // top gloss
  const gloss = ctx.createLinearGradient(0, P.y, 0, P.y + 120);
  gloss.addColorStop(0, 'rgba(255,255,255,0.20)');
  gloss.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gloss;
  ctx.fillRect(P.x, P.y, P.w, 120);

  // soft top-down shading so the plate feels solid
  const vert = ctx.createLinearGradient(0, P.y, 0, P.y + P.h);
  vert.addColorStop(0, 'rgba(255,255,255,0.06)');
  vert.addColorStop(0.55, 'rgba(0,0,0,0)');
  vert.addColorStop(1, 'rgba(0,0,0,0.18)');
  ctx.fillStyle = vert;
  ctx.fillRect(P.x, P.y, P.w, P.h);

  ctx.restore();

  // crisp bevelled edge
  rr(P.x, P.y, P.w, P.h, P.r);
  const edge = ctx.createLinearGradient(0, P.y, 0, P.y + P.h);
  edge.addColorStop(0, 'rgba(255,255,255,0.85)');
  edge.addColorStop(0.4, 'rgba(255,255,255,0.30)');
  edge.addColorStop(0.7, 'rgba(0,0,0,0.18)');
  edge.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.strokeStyle = edge;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  rr(P.x + 1.4, P.y + 1.4, P.w - 2.8, P.h - 2.8, P.r - 1.4);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // =====================================================================
  // 3. ROUND BUTTONS  (lowest floor at the bottom)
  // =====================================================================
  const floors = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16]; // US: 13 omitted
  const cxb = P.x + P.w / 2;
  const yBottom = 416;
  const stepY = 26;
  const R_OUT = 11.5;
  const R_FACE = 8.8;

  const drawButton = (cx, cy, label) => {
    // drop shadow / seat
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.50)';
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, R_OUT, 0, Math.PI * 2);
    ctx.fillStyle = '#9aa1a7';
    ctx.fill();
    ctx.restore();

    // chrome bezel ring
    const bez = ctx.createLinearGradient(
      cx - R_OUT * 0.8, cy - R_OUT * 0.9,
      cx + R_OUT * 0.8, cy + R_OUT * 0.9
    );
    bez.addColorStop(0.00, '#ffffff');
    bez.addColorStop(0.28, '#e2e7ea');
    bez.addColorStop(0.50, '#b0b8be');
    bez.addColorStop(0.66, '#8d959b');
    bez.addColorStop(0.84, '#d5dbdf');
    bez.addColorStop(1.00, '#7f878d');
    ctx.beginPath();
    ctx.arc(cx, cy, R_OUT, 0, Math.PI * 2);
    ctx.fillStyle = bez;
    ctx.fill();
    ctx.strokeStyle = 'rgba(55,62,68,0.65)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // tiny inner ring shadow
    ctx.beginPath();
    ctx.arc(cx, cy, R_FACE + 0.9, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(30,35,40,0.55)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // dark glass face
    const face = ctx.createRadialGradient(
      cx - R_FACE * 0.35, cy - R_FACE * 0.45, 1,
      cx, cy, R_FACE * 1.15
    );
    face.addColorStop(0.00, '#414850');
    face.addColorStop(0.45, '#252b30');
    face.addColorStop(0.80, '#15191d');
    face.addColorStop(1.00, '#0b0e10');
    ctx.beginPath();
    ctx.arc(cx, cy, R_FACE, 0, Math.PI * 2);
    ctx.fillStyle = face;
    ctx.fill();

    // top rim highlight on the glass
    ctx.beginPath();
    ctx.arc(cx, cy, R_FACE - 0.6, Math.PI * 1.08, Math.PI * 1.92);
    ctx.strokeStyle = 'rgba(255,255,255,0.20)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // number
    let fs = label.length > 1 ? 10 : 11.5;
    let font = `700 ${fs}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
    ctx.font = font;
    while (ctx.measureText(label).width > 13 && fs > 7) {
      fs -= 0.5;
      font = `700 ${fs}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
      ctx.font = font;
    }

    ctx.save();
    ctx.shadowColor = 'rgba(255,238,200,0.65)';
    ctx.shadowBlur = 5;
    ctx.fillStyle = '#f7f8f3';
    ctx.fillText(label, cx, cy + 0.5);
    ctx.restore();

    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillText(label, cx, cy + 0.5);
  };

  for (let i = 0; i < floors.length; i++) {
    drawButton(cxb, yBottom - i * stepY, String(floors[i]));
  }

  // =====================================================================
  // 4. CAPTION — engraved country name on the plate
  // =====================================================================
  // engraved rule
  ctx.beginPath();
  ctx.moveTo(200, 442.5);
  ctx.lineTo(312, 442.5);
  ctx.strokeStyle = 'rgba(40,46,52,0.35)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(200, 443.6);
  ctx.lineTo(312, 443.6);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  const drawSpaced = (text, cxp, y, spacing, font, style) => {
    ctx.font = font;
    const widths = [];
    for (const ch of text) widths.push(ctx.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + spacing * (text.length - 1);
    let x = cxp - total / 2;
    ctx.textAlign = 'left';
    for (let i = 0; i < text.length; i++) {
      ctx.fillStyle = style;
      ctx.fillText(text[i], x, y);
      x += widths[i] + spacing;
    }
    ctx.textAlign = 'center';
    return total;
  };

  const captionFont = '700 11px "Helvetica Neue", Helvetica, Arial, sans-serif';

  // engraved: light lip below, dark groove on top
  drawSpaced('UNITED STATES', cxb, 467.6, 2.6, captionFont, 'rgba(255,255,255,0.80)');
  drawSpaced('UNITED STATES', cxb, 466.2, 2.6, captionFont, 'rgba(42,48,54,0.88)');

  // =====================================================================
  // 5. SCREWS ON THE PLATE CORNERS
  // =====================================================================
  const screw = (x, y) => {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 1;
    const g = ctx.createRadialGradient(x - 1.6, y - 1.6, 0.4, x, y, 5);
    g.addColorStop(0.00, '#f4f7f9');
    g.addColorStop(0.55, '#c0c7cc');
    g.addColorStop(1.00, '#7b838a');
    ctx.beginPath();
    ctx.arc(x, y, 4.6, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(x, y, 4.6, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(45,51,57,0.60)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // slot
    ctx.beginPath();
    ctx.moveTo(x - 3.1, y - 1.3);
    ctx.lineTo(x + 3.1, y + 1.3);
    ctx.strokeStyle = 'rgba(40,45,50,0.80)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x - 3.1, y - 2.0);
    ctx.lineTo(x + 3.1, y + 0.6);
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  };

  screw(168, 32);
  screw(344, 32);
  screw(168, 468);
  screw(344, 468);

  // =====================================================================
  // 6. PHOTOGRAPHIC FINISH — vignette + grain
  // =====================================================================
  const vig = ctx.createRadialGradient(256, 236, 110, 256, 256, 372);
  vig.addColorStop(0.00, 'rgba(0,0,0,0)');
  vig.addColorStop(0.62, 'rgba(0,0,0,0.16)');
  vig.addColorStop(1.00, 'rgba(0,0,0,0.58)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // fine grain
  const nc = document.createElement('canvas');
  nc.width = 256;
  nc.height = 256;
  const nctx = nc.getContext('2d');
  const img = nctx.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * 92;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  nctx.putImageData(img, 0, 0);

  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.globalCompositeOperation = 'overlay';
  ctx.drawImage(nc, 0, 0, W, H);
  ctx.restore();

  // faint warm highlight sweep
  const warm = ctx.createLinearGradient(0, 0, W, H);
  warm.addColorStop(0, 'rgba(255,236,200,0.05)');
  warm.addColorStop(0.5, 'rgba(255,255,255,0)');
  warm.addColorStop(1, 'rgba(120,170,220,0.05)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, W, H);
}

// ---- run ----
const stage = document.getElementById('stage');
render(stage);