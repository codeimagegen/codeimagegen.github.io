<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  html,body{margin:0;height:100%;background:#3a2b22;display:flex;align-items:center;justify-content:center;}
  #stage{width:512px;height:512px;}
</style>
</head>
<body>
<div id="stage"></div>
<script>
async function render(stage){
  const W = 512, H = 512;

  // ---------------------------------------------------------------
  // boilerplate
  // ---------------------------------------------------------------
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.style.overflow = 'hidden';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[(Math.random() * a.length) | 0];

  function rr(x, y, w, h, r){
    r = Math.min(r, w / 2, h / 2);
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

  function archPath(cx, half, springY, bottom, inset){
    const h = half - inset;
    const x0 = cx - h, x1 = cx + h;
    const b  = bottom - inset;
    ctx.beginPath();
    ctx.moveTo(x0, b);
    ctx.lineTo(x0, springY);
    ctx.arc(cx, springY, h, Math.PI, 0, false);
    ctx.lineTo(x1, b);
    ctx.closePath();
  }

  // ---------------------------------------------------------------
  // WALL
  // ---------------------------------------------------------------
  function drawWall(){
    // mortar base
    const mg = ctx.createLinearGradient(0, 0, W, H);
    mg.addColorStop(0,    '#6f5c4b');
    mg.addColorStop(0.45, '#7d6853');
    mg.addColorStop(1,    '#574434');
    ctx.fillStyle = mg;
    ctx.fillRect(0, 0, W, H);

    const rowH = 30, bh = 25, bw = 63, gap = 5;
    const palette = [
      [14,45,42],[18,50,50],[10,40,35],[22,42,55],[16,35,38],
      [24,38,58],[12,48,32],[20,55,45],[26,30,50],[8,44,33],
      [19,47,40],[28,35,52]
    ];

    for (let r = -1; r * rowH < H + rowH; r++){
      const y   = r * rowH;
      const off = (r % 2 === 0) ? 0 : -bw / 2;

      for (let c = -1; c * bw < W + bw; c++){
        const x = c * bw + off;
        const p = pick(palette);
        const hh = p[0] + rnd(-4, 4);
        const ss = p[1] + rnd(-7, 7);
        const ll = p[2] + rnd(-7, 7);
        const bx = x + gap / 2, by = y + gap / 2;
        const bwi = bw - gap, bhi = bh - gap;

        rr(bx, by, bwi, bhi, 2.5);
        ctx.fillStyle = `hsl(${hh},${ss}%,${ll}%)`;
        ctx.fill();

        // per-brick shading (top lit, bottom shaded)
        const sh = ctx.createLinearGradient(0, by, 0, by + bhi);
        sh.addColorStop(0,    'rgba(255,236,210,0.20)');
        sh.addColorStop(0.45, 'rgba(255,255,255,0.00)');
        sh.addColorStop(1,    'rgba(35,12,4,0.30)');
        ctx.fillStyle = sh;
        ctx.fill();

        // fine speckle / grain
        for (let i = 0; i < 14; i++){
          ctx.fillStyle = Math.random() < 0.5
            ? 'rgba(0,0,0,0.07)'
            : 'rgba(255,222,182,0.07)';
          ctx.fillRect(
            bx + Math.random() * bwi,
            by + Math.random() * bhi,
            rnd(1, 3), rnd(1, 2)
          );
        }

        // occasional chipped / darker brick edge
        if (Math.random() < 0.13){
          ctx.fillStyle = 'rgba(30,12,5,0.10)';
          rr(bx, by, bwi, bhi, 2.5);
          ctx.fill();
        }
      }
    }

    // a few weathered patches
    for (let i = 0; i < 5; i++){
      const px = rnd(0, W), py = rnd(0, H), pr = rnd(50, 130);
      const g = ctx.createRadialGradient(px, py, 0, px, py, pr);
      g.addColorStop(0, 'rgba(60,32,18,0.10)');
      g.addColorStop(1, 'rgba(60,32,18,0)');
      ctx.fillStyle = g;
      ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
    }
  }

  // ---------------------------------------------------------------
  // WINDOW
  // ---------------------------------------------------------------
  function drawWindow(){
    const cx = 396, half = 74, springY = 206, bottom = 402;
    const x0 = cx - half, x1 = cx + half;

    // cast shadow onto wall
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 26; ctx.shadowOffsetX = 7; ctx.shadowOffsetY = 11;
    archPath(cx, half, springY, bottom, 0);
    ctx.fillStyle = '#4a382a';
    ctx.fill();
    ctx.restore();

    // stone surround
    archPath(cx, half, springY, bottom, 0);
    const sg = ctx.createLinearGradient(x0, springY - half, x1, bottom);
    sg.addColorStop(0,    '#d8c7a7');
    sg.addColorStop(0.30, '#c1ac8c');
    sg.addColorStop(0.65, '#a28c6d');
    sg.addColorStop(1,    '#836e53');
    ctx.fillStyle = sg;
    ctx.fill();

    // stone grain
    ctx.save();
    archPath(cx, half, springY, bottom, 0);
    ctx.clip();
    for (let i = 0; i < 500; i++){
      ctx.fillStyle = Math.random() < 0.5
        ? 'rgba(0,0,0,0.045)'
        : 'rgba(255,252,240,0.05)';
      ctx.fillRect(
        x0 + Math.random() * (x1 - x0),
        springY - half + Math.random() * (bottom - springY + half),
        rnd(1, 3.5), rnd(1, 3)
      );
    }
    ctx.restore();

    // bevel highlight on the stone
    archPath(cx, half, springY, bottom, 2.5);
    ctx.strokeStyle = 'rgba(255,247,228,0.38)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // dark recess
    archPath(cx, half, springY, bottom, 14);
    ctx.fillStyle = '#211a14';
    ctx.fill();

    // glass
    archPath(cx, half, springY, bottom, 15);
    const gg = ctx.createLinearGradient(x0, springY - half, x1, bottom);
    gg.addColorStop(0,    '#73848b');
    gg.addColorStop(0.35, '#414d53');
    gg.addColorStop(0.75, '#252d31');
    gg.addColorStop(1,    '#161c1f');
    ctx.fillStyle = gg;
    ctx.fill();

    // interior warmth + lattice, all clipped to the glass
    ctx.save();
    archPath(cx, half, springY, bottom, 15);
    ctx.clip();

    const wg = ctx.createRadialGradient(cx, bottom - 80, 8, cx, bottom - 80, 160);
    wg.addColorStop(0, 'rgba(222,172,102,0.38)');
    wg.addColorStop(1, 'rgba(222,172,102,0)');
    ctx.fillStyle = wg;
    ctx.fillRect(x0, springY - half, x1 - x0, bottom - springY + half);

    // diamond lattice
    const step = 24;
    ctx.strokeStyle = 'rgba(34,27,20,0.95)';
    ctx.lineWidth = 3.2;
    for (let k = -14; k <= 14; k++){
      const o = k * step;
      ctx.beginPath();
      ctx.moveTo(cx - 420 + o, bottom + 120);
      ctx.lineTo(cx + 420 + o, bottom - 720);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + 420 + o, bottom + 120);
      ctx.lineTo(cx - 420 + o, bottom - 720);
      ctx.stroke();
    }
    // lattice highlight
    ctx.strokeStyle = 'rgba(230,215,185,0.10)';
    ctx.lineWidth = 1.1;
    for (let k = -14; k <= 14; k++){
      const o = k * step;
      ctx.beginPath();
      ctx.moveTo(cx - 419 + o, bottom + 118);
      ctx.lineTo(cx + 421 + o, bottom - 722);
      ctx.stroke();
    }

    // mullions
    const metal = ctx.createLinearGradient(cx - 6, 0, cx + 6, 0);
    metal.addColorStop(0,   '#181310');
    metal.addColorStop(0.45,'#463829');
    metal.addColorStop(1,   '#120f0c');

    ctx.fillStyle = metal;
    ctx.fillRect(cx - 5, springY - half, 10, bottom - springY + half);

    const metalH = ctx.createLinearGradient(0, springY - 5, 0, springY + 5);
    metalH.addColorStop(0,   '#181310');
    metalH.addColorStop(0.45,'#463829');
    metalH.addColorStop(1,   '#120f0c');
    ctx.fillStyle = metalH;
    ctx.fillRect(x0, springY - 5, x1 - x0, 10);
    ctx.fillRect(x0, (springY + bottom) / 2 - 4, x1 - x0, 8);

    // coner posts
    ctx.fillStyle = metal;
    ctx.fillRect(x0, springY - half, 7, bottom - springY + half);
    ctx.fillRect(x1 - 7, springY - half, 7, bottom - springY + half);

    // glass reflection
    const ref = ctx.createLinearGradient(x0, springY - half, x1, bottom);
    ref.addColorStop(0,    'rgba(255,255,255,0.20)');
    ref.addColorStop(0.22, 'rgba(255,255,255,0.06)');
    ref.addColorStop(0.42, 'rgba(255,255,255,0.00)');
    ref.addColorStop(1,    'rgba(255,255,255,0.00)');
    ctx.fillStyle = ref;
    ctx.fillRect(x0, springY - half, x1 - x0, bottom - springY + half);

    // thin diagonal shine
    ctx.save();
    ctx.globalAlpha = 0.09;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(x0 + 10, bottom);
    ctx.lineTo(x0 + 120, springY - half - 10);
    ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x0 + 46, bottom);
    ctx.lineTo(x0 + 140, springY - half - 10);
    ctx.stroke();
    ctx.restore();

    ctx.restore(); // end glass clip

    // sill
    const sillG = ctx.createLinearGradient(0, bottom - 4, 0, bottom + 16);
    sillG.addColorStop(0,    '#cfbd9c');
    sillG.addColorStop(0.5,  '#a89372');
    sillG.addColorStop(1,    '#6d5a41');
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 12; ctx.shadowOffsetX = 3; ctx.shadowOffsetY = 6;
    ctx.fillStyle = sillG;
    ctx.beginPath();
    ctx.moveTo(x0 - 12, bottom - 4);
    ctx.lineTo(x1 + 12, bottom - 4);
    ctx.lineTo(x1 + 8,  bottom + 14);
    ctx.lineTo(x0 - 8,  bottom + 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // ---------------------------------------------------------------
  // CLOCK
  // ---------------------------------------------------------------
  function drawClock(){
    const cx = 168, cy = 242, R = 124;

    // shadow on wall
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 32; ctx.shadowOffsetX = 10; ctx.shadowOffsetY = 14;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = '#6b4d18';
    ctx.fill();
    ctx.restore();

    // ---- gold bezel
    const gold = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    gold.addColorStop(0,    '#fdf3c4');
    gold.addColorStop(0.12, '#e6c877');
    gold.addColorStop(0.30, '#b48e39');
    gold.addColorStop(0.46, '#8a6521');
    gold.addColorStop(0.58, '#d8b25c');
    gold.addColorStop(0.74, '#f6e2a0');
    gold.addColorStop(0.88, '#b7903a');
    gold.addColorStop(1,    '#8d6924');
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = gold;
    ctx.fill();

    // bezel outer definition
    ctx.beginPath();
    ctx.arc(cx, cy, R - 0.8, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(70,45,10,0.55)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // bezel cool specular arc (top-left)
    ctx.beginPath();
    ctx.arc(cx, cy, R - 4, Math.PI * 1.02, Math.PI * 1.62);
    ctx.strokeStyle = 'rgba(255,252,225,0.65)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // inner bezel groove
    ctx.beginPath();
    ctx.arc(cx, cy, R - 11, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(88,58,14,0.65)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, R - 14, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,240,190,0.30)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // ---- green face
    const faceR = R - 18;
    const face = ctx.createRadialGradient(
      cx - faceR * 0.35, cy - faceR * 0.4, faceR * 0.08,
      cx, cy, faceR * 1.05
    );
    face.addColorStop(0,    '#55a375');
    face.addColorStop(0.35, '#3a8459');
    face.addColorStop(0.7,  '#236445');
    face.addColorStop(1,    '#123c28');
    ctx.beginPath();
    ctx.arc(cx, cy, faceR, 0, Math.PI * 2);
    ctx.fillStyle = face;
    ctx.fill();

    // face texture (subtle painted grain)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, faceR, 0, Math.PI * 2);
    ctx.clip();
    for (let i = 0; i < 900; i++){
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * faceR;
      ctx.fillStyle = Math.random() < 0.5
        ? 'rgba(0,0,0,0.05)'
        : 'rgba(210,255,225,0.045)';
      ctx.fillRect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.6, 1.6);
    }
    // inner shadow at the rim of the face
    const inner = ctx.createRadialGradient(cx, cy, faceR * 0.66, cx, cy, faceR);
    inner.addColorStop(0, 'rgba(0,0,0,0)');
    inner.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = inner;
    ctx.fillRect(cx - faceR, cy - faceR, faceR * 2, faceR * 2);
    ctx.restore();

    // fine gold ring inside the face
    ctx.beginPath();
    ctx.arc(cx, cy, faceR - 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(226,196,120,0.65)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, faceR - 7.5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(20,45,30,0.50)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // ---- numerals
    const numerals = ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
    const rn = faceR * 0.735;

    for (let i = 0; i < 12; i++){
      const a = -Math.PI / 2 + i * Math.PI / 6;
      const x = cx + Math.cos(a) * rn;
      const y = cy + Math.sin(a) * rn;

      ctx.save();
      ctx.font = '600 18px Georgia, "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.60)';
      ctx.shadowBlur = 3;
      ctx.shadowOffsetY = 1.2;
      ctx.fillStyle = '#efe2b4';
      ctx.fillText(numerals[i], x, y);
      ctx.restore();

      // gold embellishment stud
      const sr = faceR * 0.925;
      const sx = cx + Math.cos(a) * sr;
      const sy = cy + Math.sin(a) * sr;

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(Math.PI / 4);
      const sg = ctx.createLinearGradient(-2.6, -2.6, 2.6, 2.6);
      sg.addColorStop(0,   '#fff4c9');
      sg.addColorStop(0.5, '#dcb862');
      sg.addColorStop(1,   '#8f6a22');
      ctx.fillStyle = sg;
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = 2;
      ctx.fillRect(-2.4, -2.4, 4.8, 4.8);
      ctx.shadowColor = 'transparent';
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.fillRect(-1.6, -1.6, 1.4, 1.4);
      ctx.restore();
    }

    // ---- hands (10:10)
    function hand(angle, len, baseW, tipW, c0, c1, c2, edge){
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = 7;
      ctx.shadowOffsetX = 2.5;
      ctx.shadowOffsetY = 3.5;

      ctx.beginPath();
      ctx.moveTo(-baseW / 2, len * 0.14);
      ctx.lineTo( baseW / 2, len * 0.14);
      ctx.lineTo( tipW / 2, -len * 0.68);
      ctx.lineTo( 0,        -len);
      ctx.lineTo(-tipW / 2, -len * 0.68);
      ctx.closePath();

      const g = ctx.createLinearGradient(-baseW / 2, 0, baseW / 2, 0);
      g.addColorStop(0,   c0);
      g.addColorStop(0.45,c1);
      g.addColorStop(1,   c2);
      ctx.fillStyle = g;
      ctx.fill();

      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = edge;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    const hourAngle   = ((10 + 10 / 60) / 12) * Math.PI * 2;
    const minuteAngle = (10 / 60) * Math.PI * 2;

    hand(hourAngle,   faceR * 0.52, 13, 6.5, '#2a2a30', '#4a4a54', '#1b1b20', 'rgba(215,180,96,0.55)');
    hand(minuteAngle, faceR * 0.80,  9, 4.5, '#2c2c33', '#4e4e59', '#1a1a1f', 'rgba(215,180,96,0.55)');

    // centre hub
    const hub = ctx.createRadialGradient(cx - 3, cy - 3, 1, cx, cy, 10);
    hub.addColorStop(0,   '#fff5cd');
    hub.addColorStop(0.5, '#d9b25d');
    hub.addColorStop(1,   '#7f5c1c');
    ctx.beginPath();
    ctx.arc(cx, cy, 9.5, 0, Math.PI * 2);
    ctx.fillStyle = hub;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#3b2a10';
    ctx.fill();

    // ---- glass dome highlight over the whole face
    const gloss = ctx.createRadialGradient(
      cx - R * 0.42, cy - R * 0.48, R * 0.06,
      cx - R * 0.42, cy - R * 0.48, R * 1.35
    );
    gloss.addColorStop(0,    'rgba(255,255,255,0.16)');
    gloss.addColorStop(0.35, 'rgba(255,255,255,0.045)');
    gloss.addColorStop(1,    'rgba(255,255,255,0)');
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R - 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = gloss;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
  }

  // ---------------------------------------------------------------
  // LIGHTING / GRAIN
  // ---------------------------------------------------------------
  function applyLight(){
    const l = ctx.createRadialGradient(120, 70, 10, 120, 70, 620);
    l.addColorStop(0,    'rgba(255,240,214,0.17)');
    l.addColorStop(0.45, 'rgba(255,234,202,0.05)');
    l.addColorStop(1,    'rgba(0,0,0,0)');
    ctx.fillStyle = l;
    ctx.fillRect(0, 0, W, H);
  }

  function addGrain(){
    const n = document.createElement('canvas');
    n.width = 256; n.height = 256;
    const nc = n.getContext('2d');
    const id = nc.createImageData(256, 256);
    for (let i = 0; i < id.data.length; i += 4){
      const v = (Math.random() * 255) | 0;
      id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
      id.data[i + 3] = 255;
    }
    nc.putImageData(id, 0, 0);

    ctx.save();
    ctx.globalAlpha = 0.07;
    ctx.globalCompositeOperation = 'overlay';
    ctx.drawImage(n, 0, 0, W, H);
    ctx.restore();
  }

  function vignette(){
    const v = ctx.createRadialGradient(256, 246, 170, 256, 246, 380);
    v.addColorStop(0,   'rgba(0,0,0,0)');
    v.addColorStop(0.7, 'rgba(0,0,0,0.16)');
    v.addColorStop(1,   'rgba(0,0,0,0.46)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);
  }

  // ---------------------------------------------------------------
  // COMPOSE
  // ---------------------------------------------------------------
  drawWall();
  drawWindow();
  drawClock();
  applyLight();
  addGrain();
  vignette();
}
</script>
</body>
</html>