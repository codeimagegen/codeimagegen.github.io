async function render(stage) {
  stage.innerHTML = '';
  const W = 512, H = 512;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  cv.style.width = '100%';
  cv.style.height = '100%';
  cv.style.display = 'block';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');

  const rand = (a, b) => a + Math.random() * (b - a);
  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function circle(x, y, r, fill) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
  }

  // Background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#4a453c');
  bg.addColorStop(0.5, '#35312a');
  bg.addColorStop(1, '#1d1a16');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Vignette
  const vg = ctx.createRadialGradient(W/2, H/2, 120, W/2, H/2, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  // Table
  ctx.fillStyle = '#2b2318';
  ctx.fillRect(0, 340, W, H - 340);
  const tg = ctx.createLinearGradient(0, 340, 0, H);
  tg.addColorStop(0, 'rgba(255,240,210,0.10)');
  tg.addColorStop(1, 'rgba(0,0,0,0.3)');
  ctx.fillStyle = tg;
  ctx.fillRect(0, 340, W, H - 340);

  // Soft top light pool
  const pl = ctx.createRadialGradient(W/2, 200, 30, W/2, 200, 320);
  pl.addColorStop(0, 'rgba(255,238,205,0.18)');
  pl.addColorStop(1, 'rgba(255,238,205,0)');
  ctx.fillStyle = pl;
  ctx.fillRect(0, 0, W, H);

  function shadow(x, y, rx, ry, a) {
    const g = ctx.createRadialGradient(x, y, 1, x, y, Math.max(rx, ry));
    g.addColorStop(0, `rgba(0,0,0,${a})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save();
    ctx.translate(x, y); ctx.scale(1, ry / rx);
    ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
  }

  function glass(cx, cy) {
    // shadow
    shadow(cx, cy + 4, 42, 10, 0.45);
    // bowl
    const bowl = ctx.createLinearGradient(cx - 38, cy, cx + 38, cy);
    bowl.addColorStop(0, 'rgba(180,200,210,0.10)');
    bowl.addColorStop(0.25, 'rgba(255,255,255,0.22)');
    bowl.addColorStop(0.5, 'rgba(200,215,225,0.10)');
    bowl.addColorStop(0.75, 'rgba(255,255,255,0.20)');
    bowl.addColorStop(1, 'rgba(150,170,180,0.10)');
    ctx.beginPath();
    ctx.moveTo(cx - 36, cy - 46);
    ctx.bezierCurveTo(cx - 44, cy, cx - 34, cy + 42, cx, cy + 44);
    ctx.bezierCurveTo(cx + 34, cy + 42, cx + 44, cy, cx + 36, cy - 46);
    ctx.closePath();
    ctx.fillStyle = bowl;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    // liquid
    const liq = ctx.createLinearGradient(0, cy - 40, 0, cy + 40);
    liq.addColorStop(0, 'rgba(205,130,40,0.7)');
    liq.addColorStop(1, 'rgba(150,80,20,0.85)');
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - 36, cy - 46);
    ctx.bezierCurveTo(cx - 44, cy, cx - 34, cy + 42, cx, cy + 44);
    ctx.bezierCurveTo(cx + 34, cy + 42, cx + 44, cy, cx + 36, cy - 46);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = liq;
    ctx.fillRect(cx - 44, cy - 30, 88, 80);
    ctx.fillStyle = 'rgba(255,190,90,0.55)';
    ctx.beginPath();
    ctx.ellipse(cx, cy - 30, 32, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 24, cy - 40);
    ctx.bezierCurveTo(cx - 30, cy, cx - 26, cy + 30, cx - 14, cy + 38);
    ctx.stroke();
    // rim
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy - 46, 36, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  function bottle(x) {
    const yBase = 398;
    const bw = 76, bh = 210;
    const bodyTop = yBase - bh;
    const neckW = 30;
    const neckH = 100;
    const neckTop = bodyTop - neckH;
    // shadow
    shadow(x, yBase + 4, 58, 14, 0.5);
    // body
    const bg2 = ctx.createLinearGradient(x - bw/2, 0, x + bw/2, 0);
    bg2.addColorStop(0, '#150c04');
    bg2.addColorStop(0.2, '#3a200c');
    bg2.addColorStop(0.42, '#7a4a20');
    bg2.addColorStop(0.5, '#9c6230');
    bg2.addColorStop(0.58, '#7a4a20');
    bg2.addColorStop(0.8, '#3a200c');
    bg2.addColorStop(1, '#150c04');
    const body = ctx.createLinearGradient(0, bodyTop, 0, yBase);
    body.addColorStop(0, 'rgba(255,210,150,0.05)');
    body.addColorStop(0.5, 'rgba(255,160,90,0.18)');
    body.addColorStop(1, 'rgba(0,0,0,0.25)');

    // combined silhouette
    ctx.beginPath();
    ctx.moveTo(x - bw/2, yBase);
    ctx.lineTo(x - bw/2, bodyTop + 4);
    ctx.bezierCurveTo(x - bw/2, bodyTop - 30, x - neckW/2, bodyTop - 40, x - neckW/2, neckTop + 20);
    ctx.lineTo(x - neckW/2, neckTop);
    ctx.lineTo(x + neckW/2, neckTop);
    ctx.lineTo(x + neckW/2, neckTop + 20);
    ctx.bezierCurveTo(x + neckW/2, bodyTop - 40, x + bw/2, bodyTop - 30, x + bw/2, bodyTop + 4);
    ctx.lineTo(x + bw/2, yBase);
    ctx.closePath();
    ctx.fillStyle = bg2;
    ctx.fill();
    ctx.fillStyle = body;
    ctx.fill();

    // left rim light
    ctx.strokeStyle = 'rgba(255,225,180,0.55)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x - bw/2 + 2, yBase - 4);
    ctx.lineTo(x - bw/2 + 2, bodyTop + 6);
    ctx.stroke();
    // neck highlight
    ctx.strokeStyle = 'rgba(255,225,180,0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - neckW/2 + 2, neckTop + 4);
    ctx.lineTo(x - neckW/2 + 2, bodyTop - 20);
    ctx.stroke();

    // cap
    ctx.fillStyle = '#1a1611';
    ctx.fillRect(x - neckW/2 - 2, neckTop - 22, neckW + 4, 24);
    const capg = ctx.createLinearGradient(x - neckW/2, 0, x + neckW/2, 0);
    capg.addColorStop(0, '#3a352c');
    capg.addColorStop(0.5, '#5a5448');
    capg.addColorStop(1, '#24201a');
    ctx.fillStyle = capg;
    ctx.fillRect(x - neckW/2 - 2, neckTop - 22, neckW + 4, 24);

    // Label
    const lw = 64, lh = 112;
    const lx = x - lw/2;
    const ly = bodyTop + 48;
    const lg = ctx.createLinearGradient(0, ly, 0, ly + lh);
    lg.addColorStop(0, '#f4e9d2');
    lg.addColorStop(1, '#e2d2ae');
    ctx.fillStyle = lg;
    ctx.fillRect(lx, ly, lw, lh);
    ctx.strokeStyle = '#8a6a3a';
    ctx.lineWidth = 2;
    ctx.strokeRect(lx + 2, ly + 2, lw - 4, lh - 4);
    ctx.strokeStyle = 'rgba(138,106,58,0.5)';
    ctx.lineWidth = 0.8;
    ctx.strokeRect(lx + 5, ly + 5, lw - 10, lh - 10);

    // small crest
    ctx.fillStyle = '#2a3a20';
    ctx.beginPath();
    ctx.ellipse(x, ly + 22, 9, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d9c089';
    ctx.beginPath();
    ctx.ellipse(x, ly + 22, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // brand
    ctx.fillStyle = '#2a2118';
    ctx.textAlign = 'center';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('WHISTLEPIG', x, ly + 48);
    // divider
    ctx.strokeStyle = '#8a6a3a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(lx + 8, ly + 56);
    ctx.lineTo(lx + lw - 8, ly + 56);
    ctx.stroke();
    // sub lines
    ctx.fillStyle = '#4a3a26';
    ctx.font = '7px Georgia, serif';
    ctx.fillText('SMOKED BARREL', x, ly + 72);
    ctx.fillText('AGED RYE', x, ly + 84);
    ctx.font = '6px Georgia, serif';
    ctx.fillStyle = '#6a5840';
    ctx.fillText('WHISKEY', x, ly + 98);

    // base sheen
    ctx.fillStyle = 'rgba(255,210,150,0.15)';
    ctx.fillRect(x - bw/2, yBase - 16, bw, 16);
  }

  // draw glasses (behind slightly to the right), then bottle, then front glass
  glass(330, 300);
  glass(400, 315);
  bottle(140);

  // subtle reflection under bottle
  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.scale(1, -0.4);
  ctx.translate(0, -(yBase * 1.4 + 2));
  bottle(140);
  ctx.restore();

  // light streaks / dust
  for (let i = 0; i < 40; i++) {
    const a = rand(0, Math.PI * 2);
    const r = rand(60, 300);
    const px = W/2 + Math.cos(a) * r;
    const py = 200 + Math.sin(a) * r * 0.6;
    ctx.fillStyle = `rgba(255,235,200,${rand(0.02, 0.06)})`;
    ctx.fillRect(px, py, 1, 1);
  }

  // gentle top highlight across scene
  const sheen = ctx.createLinearGradient(0, 120, 0, 360);
  sheen.addColorStop(0, 'rgba(255,240,210,0.0)');
  sheen.addColorStop(0.5, 'rgba(255,240,210,0.05)');
  sheen.addColorStop(1, 'rgba(255,240,210,0.0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 120, W, 240);
}