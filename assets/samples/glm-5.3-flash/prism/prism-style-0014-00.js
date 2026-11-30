<canvas width="512" height="512"></canvas>
<script>
async function render(stage) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 512;
  cv.style.imageRendering = 'auto';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#f7f5f0';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#1a1a1a';
  ctx.lineCap = 'round';

  // deterministic-ish jitter
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const j = (a) => (rnd() - 0.5) * a;

  // hand-drawn line: multiple slightly jittered passes
  function stroke(pts, width = 1.6, passes = 2) {
    for (let p = 0; p < passes; p++) {
      ctx.beginPath();
      ctx.lineWidth = width + j(0.6);
      ctx.globalAlpha = p === 0 ? 0.95 : 0.35;
      pts.forEach((pt, i) => {
        const x = pt[0] + j(1.5), y = pt[1] + j(1.5);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      });
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  function line(x1, y1, x2, y2, w, passes) {
    stroke([[x1, y1], [x2, y2]], w, passes);
  }
  function rect(x, y, w, h, lw = 1.4) {
    stroke([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], lw);
  }
  // hatching fill
  function hatch(x, y, w, h, gap = 6, ang = -0.9, alpha = 0.5, lw = 0.7) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.lineWidth = lw;
    ctx.beginPath();
    const len = Math.hypot(w, h);
    for (let d = -h; d < w + h; d += gap) {
      ctx.moveTo(x + d, y);
      ctx.lineTo(x + d + Math.tan(ang) * h, y + h);
    }
    ctx.clip();
    ctx.rect(x, y, w, h);
    ctx.stroke();
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  // ===== ground line =====
  line(30, 400, 482, 400, 2, 3);

  // ===== house body =====
  const hx = 116, hw = 280;          // house x, width
  const gY = 400;                     // base
  const eY = 245;                     // eave line (2nd story top)
  const mY = 165;                     // second floor top
  rect(hx, eY, hw, gY - eY, 2);       // main block
  rect(hx, mY, hw, eY - mY, 2);       // upper block
  line(hx, eY, hx + hw, eY, 2.2, 3);  // floor band
  line(hx - 6, mY, hx + hw + 6, mY, 2.4, 3); // top plate

  // ===== gabled roof =====
  const peakX = hx + hw / 2, peakY = 70;
  const ov = 26; // eave overhang
  stroke([[hx - ov, mY + 4], [peakX, peakY], [hx + hw + ov, mY + 4]], 2.4, 3);
  stroke([[hx - ov + 10, mY + 2], [peakX, peakY + 12], [hx + hw + ov - 10, mY + 2]], 1.1, 1);
  // shingle hatching on roof
  ctx.save();
  ctx.globalAlpha = 0.35; ctx.lineWidth = 0.7;
  ctx.beginPath();
  for (let i = 1; i < 16; i++) {
    const t = i / 16;
    ctx.moveTo(hx - ov + t * (peakX - hx + ov), mY + 4 + t * (peakY - mY - 4) - 6);
    ctx.lineTo(hx - ov + t * (peakX - hx + ov) + 4, mY + 4 + t * (peakY - mY - 4) + 2);
    ctx.moveTo(hx + hw + ov - t * (peakX - hx + ov), mY + 4 + t * (peakY - mY - 4) - 6);
    ctx.lineTo(hx + hw + ov - t * (peakX - hx + ov) - 4, mY + 4 + t * (peakY - mY - 4) + 2);
  }
  ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1;
  // chimney
  stroke([[318, 128], [318, 70], [344, 70], [344, 152]], 1.8, 2);
  line(314, 70, 348, 70, 2.2, 2);
  hatch(318, 74, 26, 10, 3, 0.3, 0.5);

  // ===== central entrance =====
  const dw = 46, dh = 84, dx = hx + hw / 2 - dw / 2, dy = gY - dh;
  rect(dx, dy, dw, dh, 2);
  rect(dx + 6, dy + 6, dw - 12, dh - 6, 1); // door panel
  ctx.beginPath(); ctx.arc(dx + dw - 11, dy + 46, 2.4, 0, 7); ctx.fillStyle = '#1a1a1a'; ctx.fill(); // knob
  // door swing arc (architectural)
  ctx.save(); ctx.globalAlpha = 0.45; ctx.lineWidth = 1; ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.arc(dx, dy + dh, dw, -Math.PI / 2, 0); ctx.stroke();
  ctx.restore();
  // steps
  stroke([[dx - 12, gY], [dx + dw + 12, gY]], 1.6, 2);
  stroke([[dx - 18, gY + 8], [dx + dw + 18, gY + 8]], 1.8, 2);
  stroke([[dx - 18, gY + 8], [dx - 24, 400]], 0.8, 1);
  stroke([[dx + dw + 18, gY + 8], [dx + dw + 24, 400]], 0.8, 1);
  // porch roof / pediment over door
  stroke([[dx - 12, dy - 6], [dx + dw / 2, dy - 34], [dx + dw + 12, dy - 6]], 1.8, 2);
  line(dx - 12, dy - 6, dx + dw + 12, dy - 6, 1.8, 2);
  line(dx - 8, dy - 6, dx - 8, dy, 1.2, 1);
  line(dx + dw + 8, dy - 6, dx + dw + 8, dy, 1.2, 1);

  // ===== windows =====
  function window2f(x, y, w, h) {
    rect(x, y, w, h, 1.6);
    line(x + w / 2, y, x + w / 2, y + h, 1, 2);
    line(x, y + h / 2, x + w, y + h / 2, 1, 2);
    hatch(x + 3, y + 3, w - 6, h - 6, 7, -0.7, 0.4);
    // sill
    line(x - 4, y + h + 3, x + w + 4, y + h + 3, 1.8, 2);
    line(x - 4, y + h + 3, x - 4, y + h - 1, 0.8, 1);
    line(x + w + 4, y + h + 3, x + w + 4, y + h - 1, 0.8, 1);
  }
  // first floor: two windows each side
  const f1y = 290, f1h = 76, f1w = 54;
  window2f(hx + 20, f1y, f1w, f1h);
  window2f(hx + hw - 20 - f1w, f1y, f1w, f1h);
  // second floor: three windows
  const f2y = 182, f2h = 48, f2w = 42;
  window2f(hx + 18, f2y, f2w, f2h);
  window2f(hx + hw / 2 - f2w / 2, f2y, f2w, f2h);
  window2f(hx + hw - 18 - f2w, f2y, f2w, f2h);
  // attic window
  rect(hx + hw / 2 - 13, 106, 26, 30, 1.4);
  line(hx + hw / 2 - 13, 121, hx + hw / 2 + 13, 121, 0.8, 1);
  hatch(hx + hw / 2 - 11, 108, 22, 26, 5, -0.7, 0.35);

  // siding hint lines on walls
  ctx.save(); ctx.globalAlpha = 0.18; ctx.lineWidth = 0.6;
  ctx.beginPath();
  for (let y = eY + 14; y < gY - 4; y += 12) {
    ctx.moveTo(hx + 2, y); ctx.lineTo(hx + hw - 2, y);
  }
  ctx.stroke(); ctx.restore();

  // ===== landscaping =====
  function bush(cx, cy, r) {
    ctx.save(); ctx.globalAlpha = 0.85; ctx.lineWidth = 1;
    for (let i = 0; i < 26; i++) {
      const a = rnd() * Math.PI * 2, rr = r * (0.5 + rnd() * 0.6);
      const x0 = cx + Math.cos(a) * rr * 0.4, y0 = cy + Math.sin(a) * rr * 0.4;
      const x1 = cx + Math.cos(a) * rr, y1 = cy + Math.sin(a) * rr - rr * 0.3;
      ctx.beginPath(); ctx.moveTo(x0, y0 + j(2)); ctx.quadraticCurveTo((x0 + x1) / 2 + j(3), (y0 + y1) / 2, x1, y1 + j(2)); ctx.stroke();
    }
    ctx.restore();
  }
  bush(70, 392, 34);
  bush(120, 396, 26);
  bush(438, 392, 34);
  bush(390, 396, 24);
  // small shrubs flanking steps
  bush(dx - 30, 392, 15);
  bush(dx + dw + 30, 392, 15);

  // tree right
  function tree(cx, baseY, h) {
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx + j(2), baseY);
    ctx.bezierCurveTo(cx - 4, baseY - h * 0.4, cx + 6, baseY - h * 0.6, cx + j(3), baseY - h);
    ctx.stroke();
    ctx.lineWidth = 1;
    for (let i = 0; i < 30; i++) {
      const a = rnd() * Math.PI * 2, rr = 34 + rnd() * 26;
      const px = cx + Math.cos(a) * rr * 0.9, py = baseY - h - 20 + Math.sin(a) * rr * 0.6;
      ctx.beginPath();
      ctx.moveTo(cx + j(4), baseY - h + j(4));
      ctx.quadraticCurveTo((cx + px) / 2 + j(6), (baseY - h - 10 + py) / 2, px, py);
      ctx.stroke();
    }
  }
  tree(472, 400, 90);
  // grass tufts
  ctx.lineWidth = 0.8; ctx.globalAlpha = 0.7;
  for (let i = 0; i < 60; i++) {
    const x = 20 + rnd() * 472, y = 404 + rnd() * 40;
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x - 2 + j(2), y - 5 - rnd() * 4);
    ctx.moveTo(x, y); ctx.lineTo(x + 2 + j(2), y - 4 - rnd() * 4);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // path from steps
  ctx.save(); ctx.globalAlpha = 0.6; ctx.lineWidth = 0.9;
  for (let i = 0; i < 6; i++) {
    const y = 414 + i * 14, w2 = 34 + i * 9;
    ctx.beginPath();
    ctx.moveTo(256 - w2, y + j(2)); ctx.lineTo(256 + w2, y + j(2));
    ctx.stroke();
  }
  ctx.restore();

  // clouds / sky strokes
  ctx.save(); ctx.globalAlpha = 0.25; ctx.lineWidth = 0.8;
  for (let i = 0; i < 14; i++) {
    const x = 30 + rnd() * 440, y = 25 + rnd() * 30;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 20 + j(10), y - 6 + j(4), x + 44 + j(10), y + j(2));
    ctx.stroke();
  }
  ctx.restore();

  // dimension-style annotation for sketch feel
  ctx.save();
  ctx.globalAlpha = 0.6;
  ctx.font = '11px Georgia, serif';
  ctx.fillStyle = '#333';
  ctx.fillText('FRONT ELEVATION — SCALE 1:100', 150, 470);
  line(150, 456, 362, 456, 0.8, 1);
  line(150, 452, 150, 460, 0.8, 1);
  line(362, 452, 362, 460, 0.8, 1);
  ctx.restore();
}
</script>