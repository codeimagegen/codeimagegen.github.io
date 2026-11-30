async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  // ---------- Sky gradient (reflected on water surface) ----------
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#8ec9e8');
  sky.addColorStop(0.5, '#4fa8d8');
  sky.addColorStop(1, '#2a7fb8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // ---------- Water depth / vibrancy ----------
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  const depth = ctx.createRadialGradient(W/2, H/2, 50, W/2, H/2, 380);
  depth.addColorStop(0, 'rgba(40,140,200,0.35)');
  depth.addColorStop(1, 'rgba(10,70,120,0.45)');
  ctx.fillStyle = depth;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // ---------- Gentle ripple field (subtle horizontal distortions) ----------
  function drawRippleField(t) {
    ctx.save();
    ctx.globalAlpha = 0.06;
    ctx.strokeStyle = '#eaffff';
    ctx.lineWidth = 1.2;
    for (let y = 0; y < H; y += 9) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 8) {
        const yy = y + Math.sin(x * 0.02 + y * 0.11 + t * 0.8) * 3
                     + Math.sin(x * 0.005 - t * 0.4) * 2;
        if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- Concentric ripples emanating from blossoms ----------
  function drawRingRipples(cx, cy, t, scale) {
    ctx.save();
    for (let i = 0; i < 4; i++) {
      const phase = ((t * 0.5 + i * 0.28) % 1);
      const r = 20 + phase * 90 * scale;
      const alpha = (1 - phase) * 0.22 * scale;
      if (alpha <= 0.01) continue;
      ctx.strokeStyle = `rgba(230,250,255,${alpha})`;
      ctx.lineWidth = 1.6 * (1 - phase * 0.6);
      ctx.beginPath();
      // slightly wobbly ellipse to look watery
      const pts = 60;
      for (let k = 0; k <= pts; k++) {
        const a = (k / pts) * Math.PI * 2;
        const rr = r * (1 + Math.sin(a * 5 + t * 2) * 0.03);
        const x = cx + Math.cos(a) * rr * 1.05;
        const y = cy + Math.sin(a) * rr * 0.55;
        if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- Lily pad ----------
  function drawPad(cx, cy, r, rot, tint) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    // shadow
    ctx.fillStyle = 'rgba(0,40,70,0.25)';
    ctx.beginPath();
    ctx.ellipse(3, 4, r, r * 0.82, 0, 0, Math.PI * 2);
    ctx.fill();
    // pad with notch
    const grad = ctx.createRadialGradient(-r*0.3, -r*0.3, r*0.1, 0, 0, r);
    grad.addColorStop(0, tint[0]);
    grad.addColorStop(1, tint[1]);
    ctx.fillStyle = grad;
    ctx.beginPath();
    const notch = 0.5;
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, r, notch, Math.PI * 2 - notch + 0.0001, false);
    ctx.closePath();
    ctx.fill();
    // veins
    ctx.strokeStyle = 'rgba(15,80,40,0.35)';
    ctx.lineWidth = 1;
    for (let k = 0; k < 14; k++) {
      const a = notch + (Math.PI * 2 - 2 * notch) * (k / 13);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.85);
      ctx.stroke();
    }
    // rim highlight
    ctx.strokeStyle = 'rgba(200,255,210,0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.96, notch + 0.05, Math.PI * 2 - notch - 0.05);
    ctx.stroke();
    ctx.restore();
  }

  // ---------- Waterlily blossom ----------
  function drawLily(cx, cy, scale, rot) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale * 0.92);
    ctx.rotate(rot);

    // reflection / shadow beneath
    ctx.fillStyle = 'rgba(10,60,90,0.28)';
    ctx.beginPath();
    ctx.ellipse(2, 5, 34, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // outer petals (radiating layer 1)
    const layers = [
      { n: 10, len: 34, wid: 9, tilt: 0.18, col: '#f4f6f8', shade: '#d8dde2' },
      { n: 9,  len: 27, wid: 8, tilt: 0.0,  col: '#fbfcfd', shade: '#e4e8ec', rotOff: 0.3 },
      { n: 7,  len: 19, wid: 7, tilt: -0.12, col: '#ffffff', shade: '#eef1f4', rotOff: 0.6 },
      { n: 6,  len: 12, wid: 5.5, tilt: -0.3, col: '#ffffff', shade: '#f4f7fa', rotOff: 0.2 }
    ];

    layers.forEach(L => {
      for (let i = 0; i < L.n; i++) {
        const a = (i / L.n) * Math.PI * 2 + (L.rotOff || 0);
        ctx.save();
        ctx.rotate(a);
        ctx.translate(0, -L.len * 0.45);
        ctx.rotate(L.tilt * 4);
        const g = ctx.createLinearGradient(0, -L.len * 0.5, 0, L.len * 0.5);
        g.addColorStop(0, L.col);
        g.addColorStop(1, L.shade);
        ctx.fillStyle = g;
        // petal shape (pointed tip)
        ctx.beginPath();
        ctx.moveTo(0, L.len * 0.55);
        ctx.bezierCurveTo(-L.wid, L.len * 0.2, -L.wid * 0.9, -L.len * 0.4, 0, -L.len * 0.55);
        ctx.bezierCurveTo(L.wid * 0.9, -L.len * 0.4, L.wid, L.len * 0.2, 0, L.len * 0.55);
        ctx.fill();
        // soft edge shadow for depth
        ctx.strokeStyle = 'rgba(190,200,210,0.5)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
        ctx.restore();
      }
    });

    // yellow center
    const yg = ctx.createRadialGradient(-1.5, -1.5, 1, 0, 0, 8);
    yg.addColorStop(0, '#ffe36b');
    yg.addColorStop(0.7, '#f2c22e');
    yg.addColorStop(1, '#d9a415');
    ctx.fillStyle = yg;
    ctx.beginPath();
    ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
    ctx.fill();
    // stamen dots
    ctx.fillStyle = 'rgba(120,80,10,0.7)';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 3.4, Math.sin(a) * 3.4, 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // ---------- Composition ----------
  const lilies = [
    { x: 160, y: 170, s: 1.15, rot: 0.3, pad: 46, padRot: 0.4 },
    { x: 355, y: 250, s: 1.0,  rot: -0.2, pad: 42, padRot: 2.2 },
    { x: 235, y: 375, s: 0.9,  rot: 0.9, pad: 40, padRot: 4.0 }
  ];

  // Extra background pads for realism
  const bgPads = [
    { x: 60, y: 90, r: 30, rot: 1.1, t: ['#5fae62', '#2f7a3c'] },
    { x: 440, y: 120, r: 34, rot: 3.4, t: ['#57a35c', '#2b7438'] },
    { x: 470, y: 380, r: 28, rot: 0.6, t: ['#5fae62', '#2f7a3c'] },
    { x: 90, y: 440, r: 32, rot: 5.1, t: ['#55a05a', '#2a7036'] },
    { x: 300, y: 60, r: 22, rot: 2.7, t: ['#5aa85f', '#2c7639'] },
    { x: 400, y: 320, r: 20, rot: 0.9, t: ['#4f9c56', '#28703a'] }
  ];

  // ---------- Animate ----------
  let t = 0;
  function frame() {
    // redraw water base
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.globalCompositeOperation = 'overlay';
    ctx.fillStyle = depth;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    drawRippleField(t);

    // background pads
    bgPads.forEach(p => drawPad(p.x, p.y, p.r, p.rot + Math.sin(t * 0.3 + p.x) * 0.02, p.t));

    // ripples from each blossom
    lilies.forEach(l => drawRingRipples(l.x, l.y + 4, t + l.x * 0.01, l.s));

    // foreground pads + lilies
    lilies.forEach(l => {
      drawPad(l.x + 14, l.y + 10, l.pad, l.padRot + t * 0.02, ['#63b468', '#2f7d3d']);
      drawPad(l.x - 20, l.y + 14, l.pad * 0.7, l.padRot + 1.5, ['#5aa85f', '#2b763a']);
      const bob = Math.sin(t * 0.9 + l.x) * 1.2;
      drawLily(l.x, l.y + bob, l.s, l.rot + Math.sin(t * 0.4 + l.y) * 0.02);
    });

    // soft light sheen across the water
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const sheen = ctx.createLinearGradient(0, 0, W, H);
    sheen.addColorStop(0, 'rgba(255,255,255,0.10)');
    sheen.addColorStop(0.4, 'rgba(255,255,255,0)');
    sheen.addColorStop(1, 'rgba(255,255,255,0.05)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    t += 0.016;
    requestAnimationFrame(frame);
  }
  frame();
}