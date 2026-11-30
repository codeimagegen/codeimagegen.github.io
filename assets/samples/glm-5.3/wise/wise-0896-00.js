async function render(stage) {
  const W = 512, H = 512;
  stage.style.cssText = `width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#eef1f4;font:0/0 a;`;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.cssText = `position:absolute;inset:0;`;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- Background (subtle lab wall + bench) ----------
  let g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#dfe5ea');
  g.addColorStop(0.68, '#cdd6dd');
  g.addColorStop(0.68, '#9aa4ab'); // bench line
  g.addColorStop(1, '#7d868d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // soft radial light behind beaker
  g = ctx.createRadialGradient(256, 250, 20, 256, 250, 300);
  g.addColorStop(0, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // ---------- Beaker geometry ----------
  const bx = 156, bw = 200;         // beaker left / width
  const btop = 90, bbot = 430;      // rim / bottom y
  const wall = 7;                   // glass wall thickness
  const r = 14;                     // corner radius at bottom
  const liq = 210;                  // liquid surface y
  const cx = bx + bw / 2;

  function roundedBottomPath(x, y, w, h, rad) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + h - rad);
    ctx.quadraticCurveTo(x, y + h, x + rad, y + h);
    ctx.lineTo(x + w - rad, y + h);
    ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - rad);
    ctx.lineTo(x + w, y);
    ctx.closePath();
  }

  // ---------- Shadow on bench ----------
  ctx.save();
  ctx.filter = 'blur(10px)';
  ctx.fillStyle = 'rgba(40,50,60,0.35)';
  ctx.beginPath();
  ctx.ellipse(cx + 14, bbot + 12, 130, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // ---------- Liquid body (brine, slightly tinted) ----------
  ctx.save();
  roundedBottomPath(bx + wall, liq, bw - wall * 2, bbot - liq - wall * 0.6, r * 0.8);
  ctx.clip();
  g = ctx.createLinearGradient(bx, liq, bx, bbot);
  g.addColorStop(0, 'rgba(214,232,238,0.85)');
  g.addColorStop(0.5, 'rgba(186,214,224,0.88)');
  g.addColorStop(1, 'rgba(158,190,204,0.92)');
  ctx.fillStyle = g;
  ctx.fillRect(bx, liq, bw, bbot - liq);

  // refraction hint: darker at edges
  g = ctx.createLinearGradient(bx, 0, bx + bw, 0);
  g.addColorStop(0, 'rgba(70,100,115,0.35)');
  g.addColorStop(0.15, 'rgba(70,100,115,0)');
  g.addColorStop(0.85, 'rgba(70,100,115,0)');
  g.addColorStop(1, 'rgba(70,100,115,0.4)');
  ctx.fillStyle = g;
  ctx.fillRect(bx, liq, bw, bbot - liq);

  // ----- suspended micro-crystals (supersaturation haze) -----
  for (let i = 0; i < 90; i++) {
    const px = bx + wall + Math.random() * (bw - wall * 2);
    const py = liq + 8 + Math.random() * (bbot - liq - 30);
    const s = 0.6 + Math.random() * 1.8;
    ctx.fillStyle = `rgba(255,255,255,${0.25 + Math.random() * 0.45})`;
    ctx.fillRect(px, py, s, s);
  }

  // ----- growing cubic crystals mid-liquid (rhomboid faces) -----
  function drawCrystal(x, y, size, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    // body
    ctx.fillStyle = `rgba(248,250,252,${alpha})`;
    ctx.strokeStyle = `rgba(150,175,190,${alpha * 0.8})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-size, -size * 0.6);
    ctx.lineTo(0, -size);
    ctx.lineTo(size, -size * 0.6);
    ctx.lineTo(size, size * 0.5);
    ctx.lineTo(0, size);
    ctx.lineTo(-size, size * 0.5);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // facet lines
    ctx.beginPath();
    ctx.moveTo(-size, -size * 0.6); ctx.lineTo(0, size);
    ctx.moveTo(0, -size); ctx.lineTo(0, size);
    ctx.moveTo(size, -size * 0.6); ctx.lineTo(0, size);
    ctx.stroke();
    // glint
    ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    ctx.beginPath();
    ctx.moveTo(-size * 0.5, -size * 0.7);
    ctx.lineTo(0, -size * 0.45);
    ctx.lineTo(-size * 0.4, -size * 0.1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  const crystals = [
    [cx - 40, 260, 9, 0.35, 0.95],
    [cx + 55, 300, 7, -0.5, 0.9],
    [cx - 10, 345, 11, 0.15, 0.95],
    [cx + 70, 380, 6, 0.7, 0.9],
    [cx - 65, 400, 8, -0.3, 0.95],
    [cx + 25, 235, 5, 0.9, 0.85],
    [cx - 25, 300, 6, 0.55, 0.9],
  ];
  crystals.forEach(c => drawCrystal(c[0], c[1], c[2], c[3], c[4]));

  // ----- pile of salt at the bottom (undissolved + precipitate) -----
  ctx.beginPath();
  ctx.moveTo(bx + wall + 6, bbot - wall);
  for (let x = 0; x <= bw - wall * 2 - 12; x += 4) {
    const t = x / (bw - wall * 2 - 12);
    const hump = Math.sin(t * Math.PI) * 34 + Math.sin(t * 9) * 5 + Math.sin(t * 23) * 3;
    ctx.lineTo(bx + wall + 6 + x, bbot - wall - hump);
  }
  ctx.lineTo(bx + bw - wall - 6, bbot - wall);
  ctx.closePath();
  g = ctx.createLinearGradient(0, bbot - 50, 0, bbot);
  g.addColorStop(0, '#f7fafc');
  g.addColorStop(1, '#c9d5dd');
  ctx.fillStyle = g;
  ctx.fill();
  // sparkle grains on pile
  for (let i = 0; i < 160; i++) {
    const t = Math.random();
    const px = bx + wall + 8 + t * (bw - wall * 2 - 16);
    const hump = Math.sin(t * Math.PI) * 34 + Math.sin(t * 9) * 5;
    const py = bbot - wall - Math.random() * hump;
    ctx.fillStyle = Math.random() < 0.5 ? 'rgba(255,255,255,0.9)' : 'rgba(120,140,155,0.5)';
    ctx.fillRect(px, py, 1.4, 1.4);
  }
  ctx.restore();

  // ---------- Liquid surface (meniscus + highlight) ----------
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(bx + wall + 2, liq);
  ctx.quadraticCurveTo(cx, liq - 3, bx + bw - wall - 2, liq);
  ctx.stroke();
  g = ctx.createLinearGradient(bx, liq, bx, liq + 18);
  g.addColorStop(0, 'rgba(255,255,255,0.5)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(bx + wall, liq, bw - wall * 2, 18);
  ctx.restore();

  // ---------- Glass walls ----------
  ctx.save();
  // outer glass tint
  roundedBottomPath(bx, btop, bw, bbot - btop, r);
  g = ctx.createLinearGradient(bx, 0, bx + bw, 0);
  g.addColorStop(0, 'rgba(190,215,228,0.35)');
  g.addColorStop(0.08, 'rgba(210,230,240,0.12)');
  g.addColorStop(0.3, 'rgba(255,255,255,0.05)');
  g.addColorStop(0.7, 'rgba(255,255,255,0.05)');
  g.addColorStop(0.92, 'rgba(210,230,240,0.12)');
  g.addColorStop(1, 'rgba(190,215,228,0.35)');
  ctx.fillStyle = g;
  ctx.fill();

  // wall strokes (left & right inner lines)
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(bx + wall, btop + 4); ctx.lineTo(bx + wall, bbot - r);
  ctx.moveTo(bx + bw - wall, btop + 4); ctx.lineTo(bx + bw - wall, bbot - r);
  ctx.stroke();

  // crisp outer edge
  ctx.strokeStyle = 'rgba(120,145,160,0.7)';
  ctx.lineWidth = 1.6;
  roundedBottomPath(bx, btop, bw, bbot - btop, r);
  ctx.stroke();
  // inner edge
  roundedBottomPath(bx + wall, btop + 2, bw - wall * 2, bbot - btop - wall, r * 0.7);
  ctx.strokeStyle = 'rgba(140,165,180,0.45)';
  ctx.stroke();

  // rim (slightly flared, drawn as ellipse-ish lip)
  ctx.strokeStyle = 'rgba(230,240,246,0.95)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(bx - 3, btop);
  ctx.quadraticCurveTo(cx, btop - 7, bx + bw + 3, btop);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(130,155,170,0.7)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(bx - 3, btop - 2.5);
  ctx.quadraticCurveTo(cx, btop - 9.5, bx + bw + 3, btop - 2.5);
  ctx.stroke();

  // pouring spout on the rim
  ctx.strokeStyle = 'rgba(230,240,246,0.9)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(bx + 4, btop + 1);
  ctx.quadraticCurveTo(bx + 12, btop - 10, bx + 26, btop - 8);
  ctx.stroke();

  // vertical specular highlight on glass
  g = ctx.createLinearGradient(0, btop, 0, bbot);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.2, 'rgba(255,255,255,0.5)');
  g.addColorStop(0.85, 'rgba(255,255,255,0.28)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(bx + 30, btop + 10);
  ctx.quadraticCurveTo(bx + 22, (btop + bbot) / 2, bx + 34, bbot - 8);
  ctx.lineTo(bx + 48, bbot - 8);
  ctx.quadraticCurveTo(bx + 40, (btop + bbot) / 2, bx + 52, btop + 10);
  ctx.closePath();
  ctx.fill();

  // right edge thin highlight
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.moveTo(bx + bw - 22, btop + 14);
  ctx.quadraticCurveTo(bx + bw - 16, (btop + bbot) / 2, bx + bw - 20, bbot - 12);
  ctx.lineTo(bx + bw - 14, bbot - 12);
  ctx.quadraticCurveTo(bx + bw - 10, (btop + bbot) / 2, bx + bw - 14, btop + 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // ---------- Graduation marks etched on glass ----------
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 1.5;
  for (let i = 1; i <= 4; i++) {
    const y = bbot - 20 - i * 70;
    if (y < btop + 30) break;
    ctx.beginPath();
    ctx.moveTo(bx + bw - 24, y);
    ctx.lineTo(bx + bw - 10, y);
    ctx.stroke();
  }
  ctx.restore();

  // ---------- Caustic light through liquid on bench ----------
  ctx.save();
  ctx.filter = 'blur(6px)';
  g = ctx.createRadialGradient(cx, bbot + 8, 5, cx, bbot + 8, 110);
  g.addColorStop(0, 'rgba(255,255,255,0.5)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(cx, bbot + 10, 100, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // ---------- Label ----------
  const label = document.createElement('div');
  label.textContent = 'NaCl (supersaturated)';
  label.style.cssText = `position:absolute;left:${bx}px;top:${bbot + 26}px;width:${bw}px;
    text-align:center;color:#2b3a44;font:italic 15px Georgia,serif;
    letter-spacing:.5px;text-shadow:0 1px 0 rgba(255,255,255,.6);`;
  stage.appendChild(label);
}