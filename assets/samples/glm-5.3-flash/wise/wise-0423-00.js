<script>
async function render(stage) {
  stage.innerHTML = '';
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  c.style.width = c.style.height = '512px';
  stage.appendChild(c);
  const x = c.getContext('2d');

  // ---------- scene ----------
  const sky = x.createLinearGradient(0, 0, 0, 400);
  sky.addColorStop(0, '#aee3f7');
  sky.addColorStop(0.6, '#dff3e6');
  sky.addColorStop(1, '#f6f2d8');
  x.fillStyle = sky;
  x.fillRect(0, 0, 512, 512);

  // sun glow
  const sun = x.createRadialGradient(420, 80, 10, 420, 80, 130);
  sun.addColorStop(0, 'rgba(255,250,200,0.95)');
  sun.addColorStop(1, 'rgba(255,250,200,0)');
  x.fillStyle = sun;
  x.fillRect(0, 0, 512, 300);

  // distant bushes
  function bush(cx, cy, r, col) {
    const g = x.createRadialGradient(cx, cy - r / 2, r / 4, cx, cy, r);
    g.addColorStop(0, col[0]);
    g.addColorStop(1, col[1]);
    x.fillStyle = g;
    x.beginPath();
    for (let i = 0; i < 7; i++) {
      x.ellipse(cx + Math.cos(i * 1.6) * r * 0.4, cy + Math.sin(i * 2.1) * r * 0.18, r * 0.5, r * 0.4, 0, 0, 7);
    }
    x.fill();
  }
  bush(90, 330, 60, ['#7fae5e', '#4f7d38']);
  bush(430, 340, 70, ['#88b866', '#557f3e']);
  bush(260, 320, 50, ['#7fae5e', '#4c7a36']);

  // grass ground
  const gr = x.createLinearGradient(0, 300, 0, 512);
  gr.addColorStop(0, '#9ecf6e');
  gr.addColorStop(0.4, '#6cae4a');
  gr.addColorStop(1, '#3e7d2e');
  x.fillStyle = gr;
  x.fillRect(0, 300, 512, 212);

  // grass blades
  function grassBlades(yBase, hMin, hMax, col, n) {
    x.strokeStyle = col;
    x.lineWidth = 1.4;
    for (let i = 0; i < n; i++) {
      const gx = Math.random() * 512;
      const h = hMin + Math.random() * (hMax - hMin);
      const sway = (Math.random() - 0.5) * h * 0.4;
      x.beginPath();
      x.moveTo(gx, yBase);
      x.quadraticCurveTo(gx + sway * 0.4, yBase - h * 0.6, gx + sway, yBase - h);
      x.stroke();
    }
  }
  grassBlades(340, 14, 26, 'rgba(70,130,50,0.7)', 140);
  grassBlades(400, 20, 38, 'rgba(60,120,45,0.75)', 160);
  grassBlades(470, 26, 50, 'rgba(50,105,40,0.85)', 160);

  // path
  x.fillStyle = '#c9b28a';
  x.beginPath();
  x.moveTo(210, 512);
  x.bezierCurveTo(230, 430, 270, 390, 268, 330);
  x.lineTo(296, 330);
  x.bezierCurveTo(300, 395, 300, 440, 322, 512);
  x.closePath();
  x.fill();
  x.fillStyle = 'rgba(120,95,60,0.25)';
  for (let i = 0; i < 40; i++) {
    const t = Math.random();
    const px = 235 + t * 40 + (Math.random() - 0.5) * 30;
    const py = 512 - t * 170;
    x.beginPath();
    x.ellipse(px, py, 4 + Math.random() * 3, 2.5 + Math.random() * 2, Math.random() * 3, 0, 7);
    x.fill();
  }

  // ---------- flowers ----------
  const flowers = [
    { x: 70, y: 380, s: 1.25, col: '#e0447c', cen: '#ffd54a', petals: 8 },
    { x: 140, y: 330, s: 0.85, col: '#ff8fb0', cen: '#fff3b0', petals: 6 },
    { x: 200, y: 420, s: 1.35, col: '#c94fd6', cen: '#ffe28a', petals: 10 },
    { x: 340, y: 345, s: 0.95, col: '#ff6a3d', cen: '#ffd54a', petals: 7 },
    { x: 415, y: 405, s: 1.3, col: '#7a5fd6', cen: '#ffe9a8', petals: 9 },
    { x: 465, y: 335, s: 0.8, col: '#f5d33a', cen: '#c98a1a', petals: 6 },
    { x: 40, y: 450, s: 1.4, col: '#ff5f6d', cen: '#ffd54a', petals: 9 },
    { x: 380, y: 470, s: 1.5, col: '#e0447c', cen: '#fff0a0', petals: 10 },
    { x: 120, y: 480, s: 1.2, col: '#9b6ee0', cen: '#ffe28a', petals: 8 },
  ];
  for (const f of flowers) {
    // stem
    x.strokeStyle = '#3c7a2c';
    x.lineWidth = 3 * f.s;
    x.beginPath();
    x.moveTo(f.x, f.y);
    x.quadraticCurveTo(f.x - 6 * f.s, f.y + 30 * f.s, f.x + 2 * f.s, f.y + 60 * f.s);
    x.stroke();
    // leaves
    x.fillStyle = '#4e9440';
    for (const side of [-1, 1]) {
      x.save();
      x.translate(f.x + side * 4 * f.s, f.y + 28 * f.s);
      x.rotate(side * 0.9);
      x.beginPath();
      x.ellipse(9 * f.s, 0, 13 * f.s, 4.5 * f.s, 0, 0, 7);
      x.fill();
      x.restore();
    }
    // petals
    for (let i = 0; i < f.petals; i++) {
      const a = (i / f.petals) * Math.PI * 2 + 0.2;
      const px = f.x + Math.cos(a) * 12 * f.s;
      const py = f.y + Math.sin(a) * 9 * f.s;
      x.save();
      x.translate(px, py);
      x.rotate(a + Math.PI / 2);
      const pg = x.createLinearGradient(0, -8 * f.s, 0, 8 * f.s);
      pg.addColorStop(0, f.col);
      pg.addColorStop(1, shade(f.col, -30));
      x.fillStyle = pg;
      x.beginPath();
      x.ellipse(0, 0, 4.5 * f.s, 9 * f.s, 0, 0, 7);
      x.fill();
      x.restore();
    }
    // center
    const cg = x.createRadialGradient(f.x - 2, f.y - 2, 1, f.x, f.y, 7 * f.s);
    cg.addColorStop(0, '#fffbe0');
    cg.addColorStop(0.5, f.cen);
    cg.addColorStop(1, shade(f.cen, -45));
    x.fillStyle = cg;
    x.beginPath();
    x.arc(f.x, f.y, 6.5 * f.s, 0, 7);
    x.fill();
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
    r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
    return `rgb(${r},${g},${b})`;
  }

  // ---------- butterflies ----------
  const butterflies = [];
  const wingSets = [
    { a: '#ff8a3d', b: '#e05a1a' },
    { a: '#ffd23d', b: '#e8a010' },
    { a: '#6ea8ff', b: '#3a63c8' },
    { a: '#e86ec8', b: '#a63d90' },
    { a: '#fff3c0', b: '#e0b840' },
  ];
  for (let i = 0; i < 7; i++) {
    const w = wingSets[i % wingSets.length];
    butterflies.push({
      x: 60 + Math.random() * 400,
      y: 120 + Math.random() * 260,
      cx: 0, cy: 0,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.4,
      flap: Math.random() * Math.PI * 2,
      flapSpeed: 0.25 + Math.random() * 0.2,
      size: 0.7 + Math.random() * 0.7,
      dir: 1,
      hueA: w.a, hueB: w.b,
      targetX: Math.random() * 512,
      targetY: 80 + Math.random() * 350,
    });
  }

  function drawButterfly(b) {
    const s = b.size;
    x.save();
    x.translate(b.x, b.y);
    x.scale(b.dir * s, s);
    // shadow on ground
    x.restore();
    x.fillStyle = 'rgba(0,0,0,0.08)';
    x.beginPath();
    x.ellipse(b.x, b.y + 260, 8 * s, 2.5 * s, 0, 0, 7);
    x.fill();
    x.save();
    x.translate(b.x, b.y);
    x.scale(b.dir * s, s);
    const spread = Math.abs(Math.sin(b.flap));
    // upper wings
    x.fillStyle = b.hueA;
    x.beginPath();
    x.ellipse(-5 - spread * 2, -4, 8 * (0.35 + 0.65 * spread), 6, -0.5, 0, 7);
    x.fill();
    x.beginPath();
    x.ellipse(5 + spread * 2, -4, 8 * (0.35 + 0.65 * spread), 6, 0.5, 0, 7);
    x.fill();
    // lower wings
    x.fillStyle = b.hueB;
    x.beginPath();
    x.ellipse(-4 - spread * 1.5, 4, 6 * (0.3 + 0.7 * spread), 5, 0.5, 0, 7);
    x.fill();
    x.beginPath();
    x.ellipse(4 + spread * 1.5, 4, 6 * (0.3 + 0.7 * spread), 5, -0.5, 0, 7);
    x.fill();
    // wing spots
    x.fillStyle = 'rgba(255,255,255,0.55)';
    x.beginPath();
    x.arc(-7 - spread * 2, -5, 1.8, 0, 7);
    x.arc(7 + spread * 2, -5, 1.8, 0, 7);
    x.fill();
    // body
    x.fillStyle = '#3a2a1a';
    x.beginPath();
    x.ellipse(0, 1, 1.6, 7, 0, 0, 7);
    x.fill();
    // antennae
    x.strokeStyle = '#3a2a1a';
    x.lineWidth = 0.7;
    x.beginPath();
    x.moveTo(-1, -5);
    x.quadraticCurveTo(-4, -11, -6, -12);
    x.moveTo(1, -5);
    x.quadraticCurveTo(4, -11, 6, -12);
    x.stroke();
    x.restore();
  }

  function tick(t) {
    // redraw full scene each frame
    x.clearRect(0, 0, 512, 512);
    // background re-draw
    const sky2 = x.createLinearGradient(0, 0, 0, 400);
    sky2.addColorStop(0, '#aee3f7');
    sky2.addColorStop(0.6, '#dff3e6');
    sky2.addColorStop(1, '#f6f2d8');
    x.fillStyle = sky2;
    x.fillRect(0, 0, 512, 512);
    const sun2 = x.createRadialGradient(420, 80, 10, 420, 80, 130);
    sun2.addColorStop(0, 'rgba(255,250,200,0.95)');
    sun2.addColorStop(1, 'rgba(255,250,200,0)');
    x.fillStyle = sun2;
    x.fillRect(0, 0, 512, 300);
    bush(90, 330, 60, ['#7fae5e', '#4f7d38']);
    bush(430, 340, 70, ['#88b866', '#557f3e']);
    bush(260, 320, 50, ['#7fae5e', '#4c7a36']);
    const gr2 = x.createLinearGradient(0, 300, 0, 512);
    gr2.addColorStop(0, '#9ecf6e');
    gr2.addColorStop(0.4, '#6cae4a');
    gr2.addColorStop(1, '#3e7d2e');
    x.fillStyle = gr2;
    x.fillRect(0, 300, 512, 212);
    grassBlades(340, 14, 26, 'rgba(70,130,50,0.7)', 120);
    grassBlades(400, 20, 38, 'rgba(60,120,45,0.75)', 140);
    grassBlades(470, 26, 50, 'rgba(50,105,40,0.85)', 140);
    // path
    x.fillStyle = '#c9b28a';
    x.beginPath();
    x.moveTo(210, 512);
    x.bezierCurveTo(230, 430, 270, 390, 268, 330);
    x.lineTo(296, 330);
    x.bezierCurveTo(300, 395, 300, 440, 322, 512);
    x.closePath();
    x.fill();
    x.fillStyle = 'rgba(120,95,60,0.25)';
    for (let i = 0; i < 40; i++) {
      const tt = (i * 7919 % 100) / 100;
      const px = 235 + tt * 40 + ((i * 31 % 100) / 100 - 0.5) * 30;
      const py = 512 - tt * 170;
      x.beginPath();
      x.ellipse(px, py, 4 + (i % 3), 2.5 + (i % 2), (i % 6), 0, 7);
      x.fill();
    }
    drawFlowersFrame();
    for (const b of butterflies) {
      // wander toward a target
      b.vx += (b.targetX - b.x) * 0.0006;
      b.vy += (b.targetY - b.y) * 0.0006;
      b.vx *= 0.985; b.vy *= 0.985;
      b.x += b.vx; b.y += b.vy + Math.sin(t / 200 + b.flap) * 0.4;
      if (b.dir === 1 && b.vx < -0.05) b.dir = -1;
      if (b.dir === -1 && b.vx > 0.05) b.dir = 1;
      b.flap += b.flapSpeed;
      if (Math.hypot(b.x - b.targetX, b.y - b.targetY) < 20 ||
          b.x < 0 || b.x > 512 || b.y < 0 || b.y > 480) {
        b.targetX = 30 + Math.random() * 450;
        b.targetY = 70 + Math.random() * 360;
      }
      drawButterfly(b);
    }
    requestAnimationFrame(tick);
  }

  function drawFlowersFrame() {
    for (const f of flowers) {
      x.strokeStyle = '#3c7a2c';
      x.lineWidth = 3 * f.s;
      x.beginPath();
      x.moveTo(f.x, f.y);
      x.quadraticCurveTo(f.x - 6 * f.s, f.y + 30 * f.s, f.x + 2 * f.s, f.y + 60 * f.s);
      x.stroke();
      x.fillStyle = '#4e9440';
      for (const side of [-1, 1]) {
        x.save();
        x.translate(f.x + side * 4 * f.s, f.y + 28 * f.s);
        x.rotate(side * 0.9);
        x.beginPath();
        x.ellipse(9 * f.s, 0, 13 * f.s, 4.5 * f.s, 0, 0, 7);
        x.fill();
        x.restore();
      }
      for (let i = 0; i < f.petals; i++) {
        const a = (i / f.petals) * Math.PI * 2 + 0.2;
        const px = f.x + Math.cos(a) * 12 * f.s;
        const py = f.y + Math.sin(a) * 9 * f.s;
        x.save();
        x.translate(px, py);
        x.rotate(a + Math.PI / 2);
        const pg = x.createLinearGradient(0, -8 * f.s, 0, 8 * f.s);
        pg.addColorStop(0, f.col);
        pg.addColorStop(1, shade(f.col, -30));
        x.fillStyle = pg;
        x.beginPath();
        x.ellipse(0, 0, 4.5 * f.s, 9 * f.s, 0, 0, 7);
        x.fill();
        x.restore();
      }
      const cg = x.createRadialGradient(f.x - 2, f.y - 2, 1, f.x, f.y, 7 * f.s);
      cg.addColorStop(0, '#fffbe0');
      cg.addColorStop(0.5, f.cen);
      cg.addColorStop(1, shade(f.cen, -45));
      x.fillStyle = cg;
      x.beginPath();
      x.arc(f.x, f.y, 6.5 * f.s, 0, 7);
      x.fill();
    }
  }

  requestAnimationFrame(tick);
  await Promise.resolve();
}
</script>