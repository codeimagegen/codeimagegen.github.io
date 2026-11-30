async function render(stage){
  const S = 1024;
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.background = '#e8e1d3';

  const canvas = document.createElement('canvas');
  canvas.width = S; canvas.height = S;
  canvas.style.cssText = 'display:block;width:512px;height:512px;';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const cx = S / 2, cy = S / 2;
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* ------------------------------------------------------------------ */
  /* 1. NOTICE-BOARD SURFACE                                            */
  /* ------------------------------------------------------------------ */
  let g = ctx.createRadialGradient(S * 0.32, S * 0.24, S * 0.04, S * 0.5, S * 0.52, S * 0.92);
  g.addColorStop(0.00, '#f7f2e7');
  g.addColorStop(0.38, '#eee7d8');
  g.addColorStop(0.72, '#ded4c2');
  g.addColorStop(1.00, '#c9bda8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  // paper / card fibres
  ctx.save();
  for (let i = 0; i < 520; i++) {
    const x = Math.random() * S, y = Math.random() * S;
    const len = rnd(10, 80);
    const ang = rnd(-0.28, 0.28) + (Math.random() < 0.45 ? Math.PI / 2 : 0);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.strokeStyle = Math.random() < 0.5
      ? `rgba(255,255,255,${rnd(0.02, 0.075)})`
      : `rgba(146,130,104,${rnd(0.015, 0.055)})`;
    ctx.lineWidth = rnd(0.5, 2.4);
    ctx.stroke();
  }
  ctx.restore();

  // fine grain
  const noise = (() => {
    const n = document.createElement('canvas');
    n.width = n.height = 512;
    const ng = n.getContext('2d');
    const img = ng.createImageData(512, 512);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = 128 + (Math.random() * 2 - 1) * 74;
      d[i] = d[i + 1] = d[i + 2] = v;
      d[i + 3] = 255;
    }
    ng.putImageData(img, 0, 0);
    return n;
  })();
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.13;
  ctx.drawImage(noise, 0, 0, S, S);
  ctx.restore();

  // broad soft studio light from upper-left
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  const lg = ctx.createRadialGradient(S * 0.27, S * 0.18, 0, S * 0.27, S * 0.18, S * 0.95);
  lg.addColorStop(0.00, 'rgba(255,248,232,0.95)');
  lg.addColorStop(0.45, 'rgba(255,248,232,0.22)');
  lg.addColorStop(1.00, 'rgba(32,24,14,0.75)');
  ctx.fillStyle = lg;
  ctx.fillRect(0, 0, S, S);
  ctx.restore();

  /* ------------------------------------------------------------------ */
  /* 2. SPIRAL GEOMETRY — exactly 3 turns, 7 stops per turn = 21 pins   */
  /* ------------------------------------------------------------------ */
  const TURNS = 3;
  const PER_TURN = 7;
  const COUNT = TURNS * PER_TURN;          // = 21
  const tMax = TURNS * Math.PI * 2;
  const r0 = S * 0.057;
  const r1 = S * 0.405;
  const radiusAt = t => r0 + (r1 - r0) * (t / tMax);

  function strokeSpiral(offX, offY, style, w) {
    ctx.beginPath();
    let first = true;
    for (let t = 0; t <= tMax; t += 0.012) {
      const r = radiusAt(t);
      const x = cx + r * Math.cos(t) + offX;
      const y = cy + r * Math.sin(t) + offY;
      if (first) { ctx.moveTo(x, y); first = false; }
      else ctx.lineTo(x, y);
    }
    const r = radiusAt(tMax);
    ctx.lineTo(cx + r * Math.cos(tMax) + offX, cy + r * Math.sin(tMax) + offY);
    ctx.strokeStyle = style;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // printed / lightly embossed guide line
  strokeSpiral(0, 2.4, 'rgba(118,106,86,0.30)', 3.4);
  strokeSpiral(0, -1.8, 'rgba(255,255,252,0.60)', 2.4);
  strokeSpiral(0, 0, 'rgba(96,118,146,0.30)', 1.9);

  /* ------------------------------------------------------------------ */
  /* 3. PINS                                                            */
  /* ------------------------------------------------------------------ */
  const pins = [];
  for (let i = 0; i < COUNT; i++) {
    const t = (i / PER_TURN) * Math.PI * 2;   // 7 evenly spaced per revolution
    const r = radiusAt(t);
    pins.push({
      x: cx + r * Math.cos(t),
      y: cy + r * Math.sin(t),
      r: S * 0.0245,
      hue: 213 + rnd(-7, 7),
      sat: rnd(73, 88),
      lit: rnd(45, 55)
    });
  }

  function drawPin(p) {
    const { x, y, r, hue, sat, lit } = p;

    // --- soft contact shadow on the board ---
    ctx.save();
    ctx.shadowColor = 'rgba(48,38,26,0.42)';
    ctx.shadowBlur = r * 0.80;
    ctx.shadowOffsetX = r * 0.20;
    ctx.shadowOffsetY = r * 0.30;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.95, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(48,38,26,0.75)';
    ctx.fill();
    ctx.restore();

    // --- domed plastic head ---
    const bg = ctx.createRadialGradient(
      x - r * 0.40, y - r * 0.44, r * 0.05,
      x + r * 0.14, y + r * 0.18, r * 1.30
    );
    bg.addColorStop(0.00, `hsl(${hue}, ${sat}%, ${lit + 32}%)`);
    bg.addColorStop(0.26, `hsl(${hue}, ${sat}%, ${lit + 12}%)`);
    bg.addColorStop(0.58, `hsl(${hue}, ${sat}%, ${lit - 2}%)`);
    bg.addColorStop(0.85, `hsl(${hue}, ${sat}%, ${lit - 16}%)`);
    bg.addColorStop(1.00, `hsl(${hue}, ${sat}%, ${lit - 26}%)`);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = bg;
    ctx.fill();

    // --- dark rim / edge roll ---
    const rim = ctx.createRadialGradient(x, y, r * 0.52, x, y, r);
    rim.addColorStop(0.00, 'rgba(0,0,0,0)');
    rim.addColorStop(0.70, 'rgba(4,14,34,0.08)');
    rim.addColorStop(0.94, 'rgba(4,14,34,0.42)');
    rim.addColorStop(1.00, 'rgba(4,14,34,0.58)');
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = rim;
    ctx.fill();

    // --- broad specular ---
    const spec = ctx.createRadialGradient(
      x - r * 0.36, y - r * 0.40, 0,
      x - r * 0.36, y - r * 0.40, r * 0.66
    );
    spec.addColorStop(0.00, 'rgba(255,255,255,0.95)');
    spec.addColorStop(0.22, 'rgba(255,255,255,0.46)');
    spec.addColorStop(0.55, 'rgba(255,255,255,0.11)');
    spec.addColorStop(1.00, 'rgba(255,255,255,0)');
    ctx.beginPath();
    ctx.arc(x - r * 0.34, y - r * 0.38, r * 0.66, 0, Math.PI * 2);
    ctx.fillStyle = spec;
    ctx.fill();

    // --- bounce light, lower right ---
    const bounce = ctx.createRadialGradient(
      x + r * 0.42, y + r * 0.46, 0,
      x + r * 0.42, y + r * 0.46, r * 0.52
    );
    bounce.addColorStop(0.00, 'rgba(176,216,255,0.40)');
    bounce.addColorStop(1.00, 'rgba(176,216,255,0)');
    ctx.beginPath();
    ctx.arc(x + r * 0.42, y + r * 0.46, r * 0.52, 0, Math.PI * 2);
    ctx.fillStyle = bounce;
    ctx.fill();

    // --- tiny sharp glint ---
    const glint = ctx.createRadialGradient(
      x - r * 0.33, y - r * 0.37, 0,
      x - r * 0.33, y - r * 0.37, r * 0.20
    );
    glint.addColorStop(0.00, 'rgba(255,255,255,1)');
    glint.addColorStop(0.45, 'rgba(255,255,255,0.55)');
    glint.addColorStop(1.00, 'rgba(255,255,255,0)');
    ctx.beginPath();
    ctx.ellipse(x - r * 0.33, y - r * 0.37, r * 0.20, r * 0.15, -0.7, 0, Math.PI * 2);
    ctx.fillStyle = glint;
    ctx.fill();

    // --- crisp outer edge ---
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(10,26,58,0.32)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }

  for (const p of pins) drawPin(p);

  /* ------------------------------------------------------------------ */
  /* 4. PHOTOGRAPHIC FINISH                                             */
  /* ------------------------------------------------------------------ */
  const vg = ctx.createRadialGradient(cx, cy * 0.98, S * 0.30, cx, cy, S * 0.82);
  vg.addColorStop(0.00, 'rgba(0,0,0,0)');
  vg.addColorStop(0.68, 'rgba(26,19,11,0.10)');
  vg.addColorStop(1.00, 'rgba(26,19,11,0.44)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, S, S);

  // gentle warm highlight wash on top-left corner
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const wash = ctx.createRadialGradient(S * 0.18, S * 0.12, 0, S * 0.18, S * 0.12, S * 0.55);
  wash.addColorStop(0.00, 'rgba(255,244,222,0.30)');
  wash.addColorStop(1.00, 'rgba(255,244,222,0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, S, S);
  ctx.restore();
}

const stage = document.getElementById('stage');
render(stage);