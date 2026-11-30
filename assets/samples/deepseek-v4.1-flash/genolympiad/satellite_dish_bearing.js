async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // deterministic pseudo random
  const rnd = (function (a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  })(20240517);

  /* ============================================================
     SKY
  ============================================================ */
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0.00, '#12558f');
  sky.addColorStop(0.35, '#3b82bc');
  sky.addColorStop(0.70, '#8dbcd9');
  sky.addColorStop(1.00, '#d6e7ef');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 300);

  // soft clouds
  function cloud(cx, cy, rx, ry, a) {
    const r = Math.max(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, 'rgba(255,255,255,' + a + ')');
    g.addColorStop(0.5, 'rgba(255,255,255,' + a * 0.55 + ')');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(rx / r, ry / r);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  cloud(96, 60, 92, 34, 0.55);
  cloud(148, 72, 70, 26, 0.42);
  cloud(330, 46, 122, 40, 0.50);
  cloud(392, 60, 82, 28, 0.40);
  cloud(474, 122, 84, 30, 0.30);
  cloud(58, 152, 100, 26, 0.26);

  /* ============================================================
     DISTANT BERLIN SKYLINE
  ============================================================ */
  const skylineBase = 300;
  const bld = [
    [-12, 38, 46], [28, 26, 62], [56, 42, 38], [100, 22, 70], [124, 32, 50],
    [158, 26, 76], [186, 36, 42], [224, 26, 58], [252, 32, 68], [286, 22, 40],
    [310, 30, 54], [342, 24, 46], [368, 28, 64], [398, 34, 40], [434, 24, 58],
    [460, 30, 70], [492, 38, 44]
  ];
  ctx.fillStyle = 'rgba(128,155,178,0.55)';
  for (const [x, w, h] of bld) ctx.fillRect(x, skylineBase - h, w, h);

  // Fernsehturm silhouette
  ctx.fillStyle = 'rgba(116,144,168,0.62)';
  ctx.beginPath();
  ctx.moveTo(344, 300); ctx.lineTo(348, 216);
  ctx.lineTo(356, 216); ctx.lineTo(360, 300);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath(); ctx.arc(352, 207, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(351, 148, 3, 52);

  /* ============================================================
     PARAPET WALL + COPING
  ============================================================ */
  const wallGrad = ctx.createLinearGradient(0, 258, 0, 292);
  wallGrad.addColorStop(0, '#cfc5b2');
  wallGrad.addColorStop(0.55, '#bcb1a0');
  wallGrad.addColorStop(1, '#978c7a');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 258, W, 34);

  // faint horizontal joints
  ctx.strokeStyle = 'rgba(90,80,64,0.14)';
  ctx.lineWidth = 1;
  for (const y of [272, 284]) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // coping
  const copeG = ctx.createLinearGradient(0, 246, 0, 258);
  copeG.addColorStop(0, '#f2ecdf');
  copeG.addColorStop(0.55, '#ded6c5');
  copeG.addColorStop(1, '#b9af9c');
  ctx.fillStyle = copeG;
  ctx.fillRect(0, 246, W, 12);
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fillRect(0, 246, W, 1.6);

  // shadow under coping onto wall
  const copeSh = ctx.createLinearGradient(0, 258, 0, 278);
  copeSh.addColorStop(0, 'rgba(40,34,24,0.38)');
  copeSh.addColorStop(1, 'rgba(40,34,24,0)');
  ctx.fillStyle = copeSh;
  ctx.fillRect(0, 258, W, 20);

  /* ============================================================
     ROOF DECK
  ============================================================ */
  const roofG = ctx.createLinearGradient(0, 292, 0, 512);
  roofG.addColorStop(0.00, '#8a8373');
  roofG.addColorStop(0.30, '#9d9583');
  roofG.addColorStop(0.70, '#b0a893');
  roofG.addColorStop(1.00, '#c2b9a3');
  ctx.fillStyle = roofG;
  ctx.fillRect(0, 292, W, 220);

  // lighting wash across the deck
  const wash = ctx.createLinearGradient(0, 0, W, 0);
  wash.addColorStop(0, 'rgba(255,250,235,0.12)');
  wash.addColorStop(0.5, 'rgba(255,250,235,0.00)');
  wash.addColorStop(1, 'rgba(30,26,18,0.12)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 292, W, 220);

  // perspective seams
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 292, W, 220);
  ctx.clip();
  ctx.strokeStyle = 'rgba(60,54,42,0.10)';
  ctx.lineWidth = 1.6;
  for (let x = -280; x <= 800; x += 104) {
    ctx.beginPath();
    ctx.moveTo(256, 250);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  // gravel speckle
  for (let i = 0; i < 1500; i++) {
    const x = rnd() * W;
    const y = 292 + rnd() * 220;
    const t = (y - 292) / 220;
    const s = 0.6 + t * 1.7;
    if (rnd() < 0.5) {
      ctx.fillStyle = 'rgba(66,60,48,' + (0.05 + rnd() * 0.07) + ')';
    } else {
      ctx.fillStyle = 'rgba(255,250,235,' + (0.04 + rnd() * 0.08) + ')';
    }
    ctx.beginPath();
    ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // ambient occlusion at wall base
  const ao = ctx.createLinearGradient(0, 292, 0, 314);
  ao.addColorStop(0, 'rgba(28,24,18,0.38)');
  ao.addColorStop(1, 'rgba(28,24,18,0)');
  ctx.fillStyle = ao;
  ctx.fillRect(0, 292, W, 22);

  /* ============================================================
     VENT PIPE (background detail)
  ============================================================ */
  (function vent() {
    const vx = 352, top = 284, bot = 340, hw = 11;

    // cast shadow (sun from south-west -> shadow to north-east)
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(vx + 26, bot - 4, 30, 7, -0.22, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(35,30,22,0.16)';
    ctx.fill();
    ctx.restore();

    const vg = ctx.createLinearGradient(vx - hw, 0, vx + hw, 0);
    vg.addColorStop(0, '#596066');
    vg.addColorStop(0.30, '#c8d0d6');
    vg.addColorStop(0.62, '#8f979d');
    vg.addColorStop(1, '#454b50');
    ctx.fillStyle = vg;
    ctx.fillRect(vx - hw, top, hw * 2, bot - top);

    ctx.beginPath();
    ctx.ellipse(vx, top, hw + 2.5, 4.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#b4bcc2';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(vx, top, hw - 1, 2.6, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#7d858b';
    ctx.fill();
  })();

  /* ============================================================
     AIM ARROW  (points SOUTH = toward bottom of frame)
  ============================================================ */
  (function aimArrow() {
    const ax = 186;
    ctx.save();
    ctx.beginPath();
    // shaft
    ctx.moveTo(ax - 5, 388);
    ctx.lineTo(ax + 5, 388);
    ctx.lineTo(ax + 13, 452);
    ctx.lineTo(ax - 13, 452);
    ctx.closePath();
    // head
    ctx.moveTo(ax - 28, 452);
    ctx.lineTo(ax + 28, 452);
    ctx.lineTo(ax, 494);
    ctx.closePath();

    ctx.fillStyle = 'rgba(255,163,52,0.93)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(112,64,8,0.5)';
    ctx.stroke();

    // inner highlight
    ctx.beginPath();
    ctx.moveTo(ax - 1.5, 392);
    ctx.lineTo(ax + 1.5, 392);
    ctx.lineTo(ax + 5, 449);
    ctx.lineTo(ax - 5, 449);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,225,170,0.55)';
    ctx.fill();
    ctx.restore();
  })();

  /* ============================================================
     SATELLITE DISH ASSEMBLY
     Face aimed SOUTH (out of the screen, toward the equator),
     elevation ~30deg, so the dish front is visible to us.
  ============================================================ */
  const dx = 186, dy = 236, drx = 66, dry = 56;

  // ---- pole shadow on deck ----
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(dx - 6, 382);
  ctx.lineTo(dx + 6, 382);
  ctx.lineTo(dx + 62, 346);
  ctx.lineTo(dx + 42, 337);
  ctx.closePath();
  ctx.fillStyle = 'rgba(34,29,21,0.18)';
  ctx.fill();
  ctx.restore();

  // ---- mast ----
  (function mast() {
    const top = 228, bot = 384, hw = 6;
    const pg = ctx.createLinearGradient(dx - hw, 0, dx + hw, 0);
    pg.addColorStop(0, '#464d53');
    pg.addColorStop(0.28, '#bcc5cc');
    pg.addColorStop(0.58, '#8b939a');
    pg.addColorStop(1, '#3d4449');
    ctx.fillStyle = pg;
    ctx.fillRect(dx - hw, top, hw * 2, bot - top);

    // base flange
    ctx.beginPath();
    ctx.ellipse(dx, bot, hw + 5, 4, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#5b6268';
    ctx.fill();
  })();

  // ---- dish bowl ----
  // outer rim ring
  ctx.beginPath();
  ctx.ellipse(dx, dy, drx + 4, dry + 4, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#7d858c';
  ctx.fill();

  // bowl interior
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(dx, dy, drx, dry, 0, 0, Math.PI * 2);
  ctx.clip();

  const bowlG = ctx.createRadialGradient(dx - 20, dy + 20, 6, dx - 4, dy + 4, drx * 1.12);
  bowlG.addColorStop(0.00, '#ffffff');
  bowlG.addColorStop(0.35, '#e9eef1');
  bowlG.addColorStop(0.70, '#c3cbd1');
  bowlG.addColorStop(1.00, '#949da4');
  ctx.fillStyle = bowlG;
  ctx.fillRect(dx - drx - 2, dy - dry - 2, drx * 2 + 4, dry * 2 + 4);

  // depth shading inside the bowl
  const depthG = ctx.createLinearGradient(0, dy - dry, 0, dy + dry);
  depthG.addColorStop(0.00, 'rgba(54,66,78,0.32)');
  depthG.addColorStop(0.45, 'rgba(54,66,78,0.02)');
  depthG.addColorStop(1.00, 'rgba(255,255,255,0.20)');
  ctx.fillStyle = depthG;
  ctx.fillRect(dx - drx - 2, dy - dry - 2, drx * 2 + 4, dry * 2 + 4);

  // faint concentric rings (pressed metal)
  ctx.strokeStyle = 'rgba(120,132,142,0.20)';
  ctx.lineWidth = 1;
  for (let k = 1; k <= 3; k++) {
    ctx.beginPath();
    ctx.ellipse(dx, dy, drx * (k / 3.6), dry * (k / 3.6), 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // rim edge + highlight
  ctx.beginPath();
  ctx.ellipse(dx, dy, drx, dry, 0, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#aeb7be';
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(dx, dy, drx - 1.5, dry - 1.5, 0, Math.PI * 1.02, Math.PI * 1.62);
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.stroke();

  // ---- feed support struts ----
  const lnbX = dx, lnbY = dy - 12;
  ctx.lineCap = 'round';
  const struts = [[dx - 54, dy + 22], [dx + 54, dy + 22], [dx, dy + 52]];
  for (const [sx, sy] of struts) {
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(lnbX, lnbY + 6);
    ctx.strokeStyle = 'rgba(40,46,52,0.55)';
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(lnbX, lnbY + 6);
    ctx.strokeStyle = '#7d868e';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // ---- LNB ----
  ctx.save();
  ctx.translate(lnbX, lnbY);
  ctx.beginPath();
  ctx.moveTo(-9, -4);
  ctx.lineTo(-7, -11);
  ctx.lineTo(7, -11);
  ctx.lineTo(9, -4);
  ctx.lineTo(7, 8);
  ctx.lineTo(-7, 8);
  ctx.closePath();
  ctx.fillStyle = '#414a50';
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(18,22,26,0.85)';
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(0, 8, 7, 3, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#2b3237';
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(-3, -6.5, 3, 2, -0.3, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fill();
  ctx.restore();

  // ---- coax cable ----
  ctx.beginPath();
  ctx.moveTo(lnbX + 7, lnbY + 2);
  ctx.bezierCurveTo(dx + 28, dy + 54, dx + 18, 330, dx + 13, 380);
  ctx.strokeStyle = 'rgba(30,34,38,0.72)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  /* ============================================================
     GRADING / VIGNETTE
  ============================================================ */
  const vig = ctx.createRadialGradient(W * 0.45, H * 0.45, 180, W * 0.5, H * 0.5, 400);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(10,18,28,0.30)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  /* ============================================================
     COMPASS ROSE  (N up, S down -> matches the aim arrow)
  ============================================================ */
  (function compass() {
    const cx = 404, cy = 396, R = 60;

    ctx.save();

    // plate
    const plateG = ctx.createRadialGradient(cx, cy - 12, 6, cx, cy, R);
    plateG.addColorStop(0, 'rgba(22,33,46,0.76)');
    plateG.addColorStop(1, 'rgba(12,20,30,0.62)');
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = plateG;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, R - 8, 0, Math.PI * 2);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.stroke();

    // ticks
    for (let i = 0; i < 16; i++) {
      const a = -Math.PI / 2 + i * (Math.PI / 8);
      const major = i % 2 === 0;
      const r1 = R - 8;
      const r2 = R - (major ? 18 : 13);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      ctx.lineWidth = major ? 2 : 1;
      ctx.strokeStyle = major ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.5)';
      ctx.stroke();
    }

    // cardinal needle marks
    ctx.beginPath();
    ctx.arc(cx, cy, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fill();

    // labels
    const labels = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 2 + i * (Math.PI / 4);
      const cardinal = (i % 2 === 0);
      const lr = cardinal ? 32 : 36;
      const x = cx + Math.cos(a) * lr;
      const y = cy + Math.sin(a) * lr;
      ctx.font = (cardinal ? 'bold 14px ' : 'bold 10px ') +
        'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      if (labels[i] === 'N') {
        ctx.fillStyle = '#ff6a45';
      } else if (cardinal) {
        ctx.fillStyle = '#ffffff';
      } else {
        ctx.fillStyle = 'rgba(226,238,248,0.85)';
      }
      ctx.fillText(labels[i], x, y);
    }

    ctx.restore();
  })();
}
render(document.getElementById('stage'));