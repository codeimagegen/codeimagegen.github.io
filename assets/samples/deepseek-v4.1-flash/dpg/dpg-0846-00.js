<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  html, body { margin:0; padding:0; background:#111; height:100%; }
  #stage { width:512px; height:512px; margin:0 auto; display:block; }
</style>
</head>
<body>
<div id="stage"></div>
<script>
async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const canvas = document.createElement('canvas');
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  /* ================= VELVET CLOTH ================= */
  const bg = ctx.createRadialGradient(190, 130, 40, 256, 256, 470);
  bg.addColorStop(0, '#4a1a22');
  bg.addColorStop(0.30, '#341018');
  bg.addColorStop(0.62, '#1d080d');
  bg.addColorStop(1, '#070103');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const folds = [
    { x: 90,  a: -0.30, w: 130, c: 'rgba(155,60,72,0.30)' },
    { x: 200, a:  0.22, w: 110, c: 'rgba(12,0,4,0.45)'   },
    { x: 300, a: -0.10, w: 140, c: 'rgba(135,48,62,0.22)'},
    { x: 400, a:  0.26, w: 120, c: 'rgba(10,0,4,0.42)'   },
    { x: 470, a: -0.18, w: 90,  c: 'rgba(165,62,78,0.18)'},
    { x: 30,  a:  0.35, w: 80,  c: 'rgba(8,0,3,0.40)'    }
  ];
  for (const f of folds) {
    ctx.save();
    ctx.translate(f.x, 256);
    ctx.rotate(f.a);
    const lg = ctx.createLinearGradient(-f.w, 0, f.w, 0);
    lg.addColorStop(0, 'rgba(0,0,0,0)');
    lg.addColorStop(0.5, f.c);
    lg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(-f.w, -420, f.w * 2, 840);
    ctx.restore();
  }

  // velvet nap / fibre grain
  for (let i = 0; i < 2800; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    const len = 2 + Math.random() * 6;
    const a = Math.PI / 2 + (Math.random() - 0.5) * 0.85;
    const al = 0.012 + Math.random() * 0.03;
    ctx.strokeStyle = Math.random() < 0.45
      ? 'rgba(255,175,185,' + al.toFixed(3) + ')'
      : 'rgba(0,0,0,' + (al * 1.7).toFixed(3) + ')';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }

  /* ================= SPOON GEOMETRY ================= */
  // half-width profile along the spoon axis (local y: -166 top of bowl .. 169 tip of handle)
  const PROFILE = [
    [-166.5, 0.3], [-164, 6.6], [-161, 11.0], [-157, 14.0], [-152, 16.2],
    [-147, 17.3], [-142, 17.5], [-137, 17.1], [-132, 16.2], [-127, 14.6],
    [-122, 12.2], [-118, 9.9], [-114, 8.0], [-110, 6.9], [-105, 6.3],
    [-99, 6.2], [-92, 6.5], [-84, 7.0], [-72, 7.6], [-58, 8.1],
    [-40, 8.6], [-20, 9.1], [0, 9.6], [25, 10.2], [50, 10.9],
    [75, 11.6], [98, 12.4], [118, 13.2], [135, 14.1], [147, 15.0],
    [155, 15.6], [160, 15.7], [163, 15.2], [165.5, 13.8], [167.2, 11.2],
    [168.4, 7.8], [169.0, 4.0], [169.2, 0.5]
  ];

  function makeHw(pts) {
    const n = pts.length;
    const ys = pts.map(p => p[0]);
    const ws = pts.map(p => p[1]);
    const m = new Array(n);
    for (let i = 0; i < n; i++) {
      if (i === 0) m[i] = (ws[1] - ws[0]) / (ys[1] - ys[0]);
      else if (i === n - 1) m[i] = (ws[n - 1] - ws[n - 2]) / (ys[n - 1] - ys[n - 2]);
      else m[i] = (ws[i + 1] - ws[i - 1]) / (ys[i + 1] - ys[i - 1]);
    }
    return function (y) {
      if (y <= ys[0]) return ws[0];
      if (y >= ys[n - 1]) return ws[n - 1];
      let i = 0;
      while (i < n - 2 && y > ys[i + 1]) i++;
      const h = ys[i + 1] - ys[i];
      const t = (y - ys[i]) / h;
      const t2 = t * t, t3 = t2 * t;
      const h00 = 2 * t3 - 3 * t2 + 1;
      const h10 = t3 - 2 * t2 + t;
      const h01 = -2 * t3 + 3 * t2;
      const h11 = t3 - t2;
      return Math.max(0.2,
        h00 * ws[i] + h10 * h * m[i] + h01 * ws[i + 1] + h11 * h * m[i + 1]);
    };
  }

  const hw = makeHw(PROFILE);

  function buildOutline(fn) {
    const p = new Path2D();
    const y0 = -166.5, y1 = 169.2, step = 0.55;
    let first = true;
    for (let y = y0; y <= y1; y += step) {
      const w = Math.max(0.2, fn(y));
      if (first) { p.moveTo(w, y); first = false; } else p.lineTo(w, y);
    }
    for (let y = y1; y >= y0; y -= step) {
      p.lineTo(-Math.max(0.2, fn(y)), y);
    }
    p.closePath();
    return p;
  }

  const outline = buildOutline(hw);

  /* ================= ONE SPOON ================= */
  function drawSpoon(cx, cy, ang, off) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.translate(0, -142);      // pivot on the bowl so the bowls stay in a row
    ctx.rotate(ang);
    ctx.translate(0, 142);

    /* --- cast shadow on the velvet --- */
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.85)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 7;
    ctx.shadowOffsetY = 11;
    ctx.fillStyle = '#000';
    ctx.fill(outline);
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 5;
    ctx.fill(outline);
    ctx.restore();

    /* --- polished silver body --- */
    ctx.save();
    ctx.clip(outline);

    const mg = ctx.createLinearGradient(-20 + off, 0, 20 + off, 0);
    mg.addColorStop(0.00, '#2c1e21');
    mg.addColorStop(0.05, '#544a4c');
    mg.addColorStop(0.13, '#a9aeb6');
    mg.addColorStop(0.21, '#eef1f6');
    mg.addColorStop(0.28, '#ffffff');
    mg.addColorStop(0.37, '#c6ccd4');
    mg.addColorStop(0.47, '#8b9099');
    mg.addColorStop(0.55, '#b3b9c1');
    mg.addColorStop(0.65, '#f0f3f8');
    mg.addColorStop(0.73, '#ffffff');
    mg.addColorStop(0.82, '#a9aeb6');
    mg.addColorStop(0.91, '#5b5153');
    mg.addColorStop(1.00, '#291b1e');
    ctx.fillStyle = mg;
    ctx.fillRect(-34, -190, 68, 400);

    // length-wise tonal modulation
    const vg = ctx.createLinearGradient(0, -172, 0, 176);
    vg.addColorStop(0.00, 'rgba(255,255,255,0.08)');
    vg.addColorStop(0.19, 'rgba(0,0,0,0.18)');
    vg.addColorStop(0.42, 'rgba(255,255,255,0.07)');
    vg.addColorStop(0.66, 'rgba(0,0,0,0.06)');
    vg.addColorStop(0.86, 'rgba(255,255,255,0.08)');
    vg.addColorStop(1.00, 'rgba(255,255,255,0.14)');
    ctx.fillStyle = vg;
    ctx.fillRect(-34, -190, 68, 400);

    /* --- the bowl (concave cup) --- */
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -144, 17.6, 22.5, 0, 0, Math.PI * 2);
    ctx.clip();

    const bgd = ctx.createRadialGradient(-4, -152, 1, 4, -136, 27);
    bgd.addColorStop(0.00, 'rgba(255,255,255,0.42)');
    bgd.addColorStop(0.35, 'rgba(150,160,175,0.05)');
    bgd.addColorStop(0.72, 'rgba(20,18,26,0.30)');
    bgd.addColorStop(1.00, 'rgba(10,6,10,0.62)');
    ctx.fillStyle = bgd;
    ctx.fillRect(-22, -172, 44, 56);

    const cgd = ctx.createRadialGradient(0, -119, 3, 0, -119, 28);
    cgd.addColorStop(0.00, 'rgba(255,255,255,0.80)');
    cgd.addColorStop(0.55, 'rgba(255,255,255,0.18)');
    cgd.addColorStop(1.00, 'rgba(255,255,255,0)');
    ctx.fillStyle = cgd;
    ctx.fillRect(-22, -172, 44, 60);

    const ugd = ctx.createLinearGradient(0, -168, 0, -128);
    ugd.addColorStop(0, 'rgba(0,0,0,0.45)');
    ugd.addColorStop(0.45, 'rgba(0,0,0,0.05)');
    ugd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = ugd;
    ctx.fillRect(-22, -172, 44, 60);
    ctx.restore();

    /* --- engraving (Ambassador style flourishes) --- */
    const dkC = 'rgba(36,40,52,0.50)';
    const ltC = 'rgba(255,255,255,0.42)';

    function eng(build, lw) {
      ctx.lineWidth = lw || 1;
      ctx.save();
      ctx.translate(-0.75, -0.75);
      ctx.strokeStyle = ltC;
      ctx.beginPath(); build(); ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = dkC;
      ctx.beginPath(); build(); ctx.stroke();
    }

    // double running border down the handle
    eng(function () {
      for (let s = -1; s <= 1; s += 2) {
        let started = false;
        for (let y = -98; y <= 152; y += 2) {
          const w = (hw(y) - 3.0) * s;
          if (!started) { ctx.moveTo(w, y); started = true; }
          else ctx.lineTo(w, y);
        }
      }
    }, 1.1);

    // transverse closing arcs
    eng(function () {
      const a = hw(-98) - 3.0;
      ctx.moveTo(-a, -98);
      ctx.quadraticCurveTo(0, -103.5, a, -98);
      const b = hw(152) - 3.0;
      ctx.moveTo(-b, 152);
      ctx.quadraticCurveTo(0, 157.5, b, 152);
    }, 1.0);

    // palmette leaves just below the neck
    eng(function () {
      for (let k = -1; k <= 1; k++) {
        ctx.moveTo(0, -74);
        ctx.bezierCurveTo(k * 2.6, -82, k * 3.0, -90, k * 1.8, -96);
        ctx.bezierCurveTo(k * 0.9, -90, k * 0.6, -82, 0, -74);
      }
    }, 0.9);

    // central rosette / floral motif
    eng(function () {
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.translate(0, -56);
        ctx.rotate(i * Math.PI / 3);
        ctx.ellipse(0, -2.6, 1.25, 2.45, 0, 0, Math.PI * 2);
        ctx.restore();
      }
      ctx.save();
      ctx.translate(0, -56);
      ctx.arc(0, 0, 1.05, 0, Math.PI * 2);
      ctx.restore();
    }, 0.9);

    // mirrored scrollwork along the shaft
    eng(function () {
      for (let s = -1; s <= 1; s += 2) {
        ctx.moveTo(s * 1.2, -40);
        ctx.bezierCurveTo(s * 5.0, -38, s * 5.4, -26, s * 2.4, -22);
        ctx.bezierCurveTo(s * 0.4, -19, s * -0.6, -24, s * 1.0, -26);

        ctx.moveTo(s * 1.2, -6);
        ctx.bezierCurveTo(s * 5.6, -4, s * 6.4, 14, s * 2.8, 24);
        ctx.bezierCurveTo(s * 0.6, 30, s * -0.8, 21, s * 0.8, 17);
      }
    }, 1.0);

    // scalloped shell at the tip
    eng(function () {
      for (let i = -2; i <= 2; i++) {
        ctx.moveTo(0, 156);
        ctx.quadraticCurveTo(i * 3.4, 148, i * 6.4, 134);
      }
      ctx.moveTo(-8.5, 149);
      ctx.quadraticCurveTo(0, 141, 8.5, 149);
    }, 0.9);

    // beading along the border
    ctx.fillStyle = dkC;
    for (let y = -90; y < 145; y += 9) {
      const w = hw(y) - 5.4;
      if (w > 1.2) {
        ctx.beginPath(); ctx.arc(w, y, 0.65, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(-w, y, 0.65, 0, Math.PI * 2); ctx.fill();
      }
    }

    /* --- specular streaks --- */
    function streak(x, y, w, len, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, len / w);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, w);
      g.addColorStop(0, 'rgba(255,255,255,' + alpha + ')');
      g.addColorStop(0.5, 'rgba(255,255,255,' + (alpha * 0.42) + ')');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, w, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    streak(-8.5 + off, 12, 5.2, 250, 0.55);
    streak(9 + off, 62, 3.2, 175, 0.50);
    streak(-1.5, -104, 6.0, 16, 0.75);
    streak(0, 152, 8.0, 22, 0.45);

    ctx.restore(); // clip

    /* --- rim light on the metal edge --- */
    const eg = ctx.createLinearGradient(-18, -120, 18, 130);
    eg.addColorStop(0, 'rgba(255,255,255,0.85)');
    eg.addColorStop(0.42, 'rgba(255,255,255,0.22)');
    eg.addColorStop(1, 'rgba(20,12,14,0.55)');
    ctx.strokeStyle = eg;
    ctx.lineWidth = 1;
    ctx.stroke(outline);

    ctx.restore();
  }

  /* ================= LAYOUT ================= */
  const centers = [52, 133.6, 215.2, 296.8, 378.4, 460];
  const angles = [-4.2, -2.5, -0.9, 0.9, 2.5, 4.2];
  const offs = [-2, 1.5, -1, 2, -1.5, 1];
  const jitter = [1, -1.5, 0.5, -1, 1.5, 0];

  for (let i = 0; i < 6; i++) {
    drawSpoon(centers[i], 258 + jitter[i], angles[i] * Math.PI / 180, offs[i]);
  }

  /* ================= LIGHT & GRAIN ================= */
  const light = ctx.createRadialGradient(130, 70, 20, 130, 70, 540);
  light.addColorStop(0, 'rgba(255,225,205,0.10)');
  light.addColorStop(0.5, 'rgba(255,200,180,0.03)');
  light.addColorStop(1, 'rgba(0,0,0,0.38)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);

  const vig = ctx.createRadialGradient(256, 256, 170, 256, 256, 400);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  const nc = document.createElement('canvas');
  nc.width = nc.height = 256;
  const nx = nc.getContext('2d');
  const id = nx.createImageData(256, 256);
  for (let i = 0; i < 256 * 256; i++) {
    const v = 128 + (Math.random() - 0.5) * 120;
    id.data[i * 4] = v;
    id.data[i * 4 + 1] = v;
    id.data[i * 4 + 2] = v;
    id.data[i * 4 + 3] = 255;
  }
  nx.putImageData(id, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.055;
  ctx.drawImage(nc, 0, 0, W, H);
  ctx.restore();
}

render(document.getElementById('stage'));
</script>
</body>
</html>