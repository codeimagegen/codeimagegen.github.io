async function render(stage) {
  stage.innerHTML = '';
  const W = 512, H = 512;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');

  // ---------- velvet background ----------
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#231217');
  bg.addColorStop(0.5, '#160a0f');
  bg.addColorStop(1, '#0d0609');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // velvet texture (subtle noise + soft streaks)
  const tex = document.createElement('canvas');
  tex.width = W; tex.height = H;
  const tc = tex.getContext('2d');
  const id = tc.createImageData(W, H);
  for (let i = 0; i < id.data.length; i += 4) {
    const n = Math.random() * 26 - 13;
    id.data[i] = n; id.data[i+1] = n * 0.6; id.data[i+2] = n * 0.7;
    id.data[i+3] = 30;
  }
  tc.putImageData(id, 0, 0);
  ctx.globalAlpha = 0.6;
  ctx.drawImage(tex, 0, 0);
  ctx.globalAlpha = 1;

  // soft light pool in center
  const pool = ctx.createRadialGradient(W/2, H/2, 30, W/2, H/2, 360);
  pool.addColorStop(0, 'rgba(90,45,55,0.55)');
  pool.addColorStop(0.6, 'rgba(50,25,32,0.2)');
  pool.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = pool;
  ctx.fillRect(0, 0, W, H);

  // gentle velvet folds
  ctx.globalAlpha = 0.12;
  for (let f = 0; f < 7; f++) {
    const y = (H/7) * f + 20 + Math.sin(f) * 8;
    ctx.strokeStyle = (f % 2 ? 'rgba(120,70,80,0.4)' : 'rgba(0,0,0,0.5)');
    ctx.lineWidth = 2 + Math.random() * 3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= W; x += 20) {
      ctx.lineTo(x, y + Math.sin(x * 0.03 + f) * 6);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // ---------- silver gradients ----------
  function silverGrad(x0, y0, x1, y1, bright) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    const b = bright ? 1 : 0.92;
    g.addColorStop(0, `rgba(${150*b|0},${150*b|0},${155*b|0},1)`);
    g.addColorStop(0.25, `rgba(${225*b|0},${226*b|0},${232*b|0},1)`);
    g.addColorStop(0.42, `rgba(${255*b|0},${255*b|0},${255*b|0},1)`);
    g.addColorStop(0.58, `rgba(${235*b|0},${236*b|0},${242*b|0},1)`);
    g.addColorStop(0.75, `rgba(${175*b|0},${176*b|0},${182*b|0},1)`);
    g.addColorStop(1, `rgba(${120*b|0},${122*b|0},${128*b|0},1)`);
    return g;
  }

  // ---------- shape helpers ----------
  function spoonPath(c, cx, cy, len, bowlW, bowlH, shW, shL) {
    c.beginPath();
    // bowl (elliptical, slightly wider top)
    c.moveTo(cx, cy);
    c.bezierCurveTo(cx + bowlW, cy, cx + bowlW, cy + bowlH * 0.55, cx, cy + bowlH);
    c.bezierCurveTo(cx - bowlW, cy + bowlH * 0.55, cx - bowlW, cy, cx, cy);
    c.closePath();
  }

  // ---------- draw one spoon ----------
  function drawSpoon(cx, topY, tilt) {
    ctx.save();
    ctx.translate(cx, topY);
    ctx.rotate(tilt);

    const bowlW = 22, bowlH = 40, neckL = 14, shW = 11, shL = 250;
    const neckY = bowlH;

    // soft shadow under spoon
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetX = 7;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = '#000';
    // silhouette
    ctx.beginPath();
    ctx.ellipse(0, bowlH/2, bowlW+1, bowlH/2+1, 0, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();

    // ---- handle (elongated) ----
    // base handle shape: tapering with flourishes at end
    ctx.beginPath();
    const hy = neckY + neckL;
    ctx.moveTo(-shW/2 + 2, hy);
    ctx.bezierCurveTo(-shW/2 - 1, hy + shL*0.3, -shW/2 - 3, hy + shL*0.6, -shW/2 + 1, hy + shL*0.8);
    // tip flourish (rounded, slightly flared)
    ctx.bezierCurveTo(-shW/2 + 1, hy + shL, -shW/2 + 4, hy + shL + 6, 0, hy + shL + 6);
    ctx.bezierCurveTo(shW/2 - 4, hy + shL + 6, shW/2 - 1, hy + shL, shW/2 - 1, hy + shL*0.8);
    ctx.bezierCurveTo(shW/2 + 3, hy + shL*0.6, shW/2 + 1, hy + shL*0.3, shW/2 - 2, hy);
    ctx.closePath();
    const hg = silverGrad(-shW, 0, shW, shL);
    ctx.fillStyle = hg;
    ctx.fill();
    // handle edge bevel
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // handle inner ridge lines
    ctx.strokeStyle = 'rgba(120,122,130,0.5)';
    ctx.lineWidth = 1.2;
    for (const off of [-2.5, 2.5]) {
      ctx.beginPath();
      ctx.moveTo(off, hy + 4);
      ctx.bezierCurveTo(off, hy + shL*0.4, off, hy + shL*0.7, off, hy + shL*0.9);
      ctx.stroke();
    }

    // ---- handle engravings: floral motif + scroll flourishes ----
    ctx.strokeStyle = 'rgba(110,112,120,0.75)';
    ctx.fillStyle = 'rgba(110,112,120,0.7)';
    ctx.lineWidth = 0.8;

    // top scroll near neck
    ctx.beginPath();
    ctx.moveTo(-7, hy + 10);
    ctx.bezierCurveTo(-12, hy + 18, -12, hy + 26, -4, hy + 30);
    ctx.bezierCurveTo(-1, hy + 31, 0, hy + 27, 0, hy + 24);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(7, hy + 10);
    ctx.bezierCurveTo(12, hy + 18, 12, hy + 26, 4, hy + 30);
    ctx.bezierCurveTo(1, hy + 31, 0, hy + 27, 0, hy + 24);
    ctx.stroke();
    // little center flower
    petalFlower(0, hy + 24, 4);

    // mid floral sprig
    ctx.beginPath();
    ctx.moveTo(0, hy + 45);
    ctx.lineTo(0, hy + 95);
    ctx.stroke();
    leaf(0, hy + 55, -1);
    leaf(0, hy + 65, 1);
    leaf(0, hy + 75, -1);
    leaf(0, hy + 85, 1);
    petalFlower(0, hy + 45, 3);

    // lower flourish scrolls
    ctx.beginPath();
    ctx.moveTo(-6, hy + shL*0.62);
    ctx.bezierCurveTo(-14, hy + shL*0.68, -14, hy + shL*0.76, -5, hy + shL*0.8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, hy + shL*0.62);
    ctx.bezierCurveTo(14, hy + shL*0.68, 14, hy + shL*0.76, 5, hy + shL*0.8);
    ctx.stroke();
    petalFlower(0, hy + shL*0.7, 3.5);

    // bottom rosette
    petalFlower(0, hy + shL*0.9, 5);
    ctx.beginPath();
    ctx.moveTo(-9, hy + shL*0.94);
    ctx.lineTo(9, hy + shL*0.94);
    ctx.stroke();

    // ---- neck (connects bowl to handle) ----
    ctx.beginPath();
    ctx.moveTo(-3, neckY);
    ctx.bezierCurveTo(-4, neckY + neckL/2, -shW/2 + 2, hy - 2, -shW/2 + 2, hy);
    ctx.lineTo(shW/2 - 2, hy);
    ctx.bezierCurveTo(shW/2 - 2, hy - 2, 4, neckY + neckL/2, 3, neckY);
    ctx.closePath();
    ctx.fillStyle = silverGrad(-4, 0, 4, hy);
    ctx.fill();
    // neck bead
    ctx.beginPath();
    ctx.ellipse(0, neckY + neckL/2, 4.5, 3, 0, 0, Math.PI*2);
    ctx.fillStyle = silverGrad(-4, 0, 4, hy);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // ---- bowl ----
    // outer bowl
    ctx.beginPath();
    ctx.ellipse(0, bowlH/2, bowlW, bowlH/2, 0, 0, Math.PI*2);
    const bowlG = ctx.createRadialGradient(-6, bowlH/2 - 4, 2, 0, bowlH/2, bowlW);
    bowlG.addColorStop(0, '#ffffff');
    bowlG.addColorStop(0.35, '#e9ebf1');
    bowlG.addColorStop(0.7, '#c2c5cd');
    bowlG.addColorStop(1, '#8d909a');
    ctx.fillStyle = bowlG;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // inner concave shading
    const inner = ctx.createRadialGradient(-5, bowlH/2 - 3, 1, 0, bowlH/2 + 2, bowlW * 0.95);
    inner.addColorStop(0, 'rgba(255,255,255,0.25)');
    inner.addColorStop(0.5, 'rgba(150,153,162,0.15)');
    inner.addColorStop(1, 'rgba(90,93,102,0.55)');
    ctx.beginPath();
    ctx.ellipse(0, bowlH/2 + 1, bowlW * 0.82, bowlH/2 * 0.8, 0, 0, Math.PI*2);
    ctx.fillStyle = inner;
    ctx.fill();

    // central ridge line on bowl
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.lineTo(0, bowlH - 3);
    ctx.strokeStyle = 'rgba(120,123,132,0.5)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    // secondary ridges
    for (const rx of [-bowlW*0.45, bowlW*0.45]) {
      ctx.beginPath();
      ctx.ellipse(0, bowlH/2, bowlW, bowlH/2, 0, 0, Math.PI*2);
      ctx.save();
      ctx.clip();
      ctx.beginPath();
      ctx.moveTo(rx, 4); ctx.lineTo(rx, bowlH - 4);
      ctx.strokeStyle = 'rgba(120,123,132,0.35)';
      ctx.stroke();
      ctx.restore();
    }

    // bowl rim highlight
    ctx.beginPath();
    ctx.ellipse(0, bowlH/2, bowlW - 1, bowlH/2 - 1, 0, Math.PI*1.05, Math.PI*1.95);
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // specular hot spot on bowl
    const spec = ctx.createRadialGradient(-7, bowlH/2 - 5, 0, -7, bowlH/2 - 5, 10);
    spec.addColorStop(0, 'rgba(255,255,255,0.9)');
    spec.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spec;
    ctx.fillRect(-25, -25, 50, 50);

    // handle highlight streak
    const hspec = ctx.createLinearGradient(-shW, 0, shW, 0);
    hspec.addColorStop(0, 'rgba(255,255,255,0)');
    hspec.addColorStop(0.35, 'rgba(255,255,255,0.45)');
    hspec.addColorStop(0.45, 'rgba(255,255,255,0.7)');
    hspec.addColorStop(0.55, 'rgba(255,255,255,0.45)');
    hspec.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hspec;
    ctx.fillRect(-shW, hy, shW*2, shL);

    ctx.restore();
  }

  function petalFlower(x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r;
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + Math.cos(a - 0.5) * r * 1.3, y + Math.sin(a - 0.5) * r * 1.3, px, py);
    }
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, r * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  function leaf(x, y, dir) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + dir * 5, y - 3, x + dir * 7, y);
    ctx.quadraticCurveTo(x + dir * 5, y + 3, x, y);
    ctx.stroke();
  }

  // ---------- place six spoons fanned, aligned gracefully ----------
  const centerX = W / 2;
  const topY = 18;
  const positions = [];
  const count = 6;
  const spread = 70; // horizontal spread
  const tilts = [-0.12, -0.07, -0.03, 0.03, 0.07, 0.12];

  // back-to-front order for nice overlap: draw middle last
  const order = [0, 5, 1, 4, 2, 3];
  for (const i of order) {
    const x = centerX + (i - (count - 1) / 2) * spread;
    drawSpoon(x, topY, tilts[i]);
  }

  // subtle global vignette
  const vg = ctx.createRadialGradient(W/2, H/2, 150, W/2, H/2, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  // faint dust / sparkle highlights on velvet
  ctx.globalAlpha = 0.5;
  for (let s = 0; s < 60; s++) {
    const sx = Math.random() * W, sy = Math.random() * H;
    ctx.fillStyle = 'rgba(255,235,240,' + (0.03 + Math.random()*0.05) + ')';
    ctx.fillRect(sx, sy, 1, 1);
  }
  ctx.globalAlpha = 1;
}