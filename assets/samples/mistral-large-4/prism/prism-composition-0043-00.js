async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.cssText = 'width:512px;height:512px;display:block;';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let seed = 0x9e3779b9;
  const rnd = () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const rr = (a, b) => a + rnd() * (b - a);

  function rrect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function tri(c, x1, y1, x2, y2, x3, y3) {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
  }
  function pine(c, x, baseY, h, w, color) {
    c.fillStyle = color;
    for (let i = 0; i < 3; i++) {
      const yB = baseY - (h / 3) * i;
      const yT = yB - (h / 3) * 1.2;
      const tw = w * (1 - (i / 3) * 0.62);
      tri(c, x, yT, x - tw / 2, yB, x + tw / 2, yB);
    }
    c.fillStyle = 'rgba(58,42,28,0.85)';
    c.fillRect(x - 1, baseY - 2, 2, 4);
  }
  function makeRidge(baseY, minH, maxH, sMin, sMax) {
    const pts = []; let x = -40;
    while (x < 580) {
      const h = minH + Math.pow(rnd(), 1.7) * (maxH - minH);
      pts.push({ x, y: baseY - h });
      x += rr(sMin, sMax);
    }
    return pts;
  }
  function fillRidge(c, pts, baseY, color) {
    c.beginPath();
    c.moveTo(-40, baseY + 60);
    for (const p of pts) c.lineTo(p.x, p.y);
    c.lineTo(580, baseY + 60);
    c.closePath();
    c.fillStyle = color; c.fill();
  }
  function snowCap(c, p, thr) {
    const w = (thr - p.y) * 0.55 + 5;
    c.fillStyle = 'rgba(247,250,253,0.95)';
    c.beginPath();
    c.moveTo(p.x - w, p.y + w * 0.8);
    c.lineTo(p.x - w * 0.3, p.y + w * 0.45);
    c.lineTo(p.x, p.y);
    c.lineTo(p.x + w * 0.35, p.y + w * 0.5);
    c.lineTo(p.x + w, p.y + w * 0.8);
    c.closePath(); c.fill();
  }

  // ---- sky ----
  const sky = document.createElement('canvas'); sky.width = W; sky.height = H;
  {
    const c = sky.getContext('2d');
    const g = c.createLinearGradient(0, 0, 0, 255);
    g.addColorStop(0, '#5b98d4');
    g.addColorStop(0.55, '#a5c9e7');
    g.addColorStop(1, '#eaf2f6');
    c.fillStyle = g; c.fillRect(0, 0, W, 258);
    const sg = c.createRadialGradient(392, 72, 3, 392, 72, 140);
    sg.addColorStop(0, 'rgba(255,253,242,0.95)');
    sg.addColorStop(0.25, 'rgba(255,250,228,0.35)');
    sg.addColorStop(1, 'rgba(255,250,228,0)');
    c.fillStyle = sg; c.fillRect(0, 0, W, 260);
  }

  // ---- mountains / forest / lake / shore ----
  const scene = document.createElement('canvas'); scene.width = W; scene.height = H;
  let farPts;
  {
    const c = scene.getContext('2d');
    farPts = makeRidge(245, 45, 140, 22, 55);
    const midPts = makeRidge(262, 28, 100, 26, 62);
    const nearPts = makeRidge(284, 12, 62, 30, 70);
    fillRidge(c, farPts, 245, '#a9bdd0');
    for (const p of farPts) if (p.y < 158) snowCap(c, p, 158);
    fillRidge(c, midPts, 262, '#8093a8');
    for (const p of midPts) if (p.y < 192) snowCap(c, p, 192);
    fillRidge(c, nearPts, 284, '#5d7257');
    let hz = c.createLinearGradient(0, 200, 0, 295);
    hz.addColorStop(0, 'rgba(222,235,243,0)');
    hz.addColorStop(1, 'rgba(222,235,243,0.38)');
    c.fillStyle = hz; c.fillRect(0, 200, W, 95);

    let g = c.createLinearGradient(0, 256, 0, 300);
    g.addColorStop(0, '#74906f'); g.addColorStop(1, '#527257');
    c.fillStyle = g; c.fillRect(0, 256, W, 48);
    for (let x = -8; x < W + 10; x += rr(5, 10)) {
      const h = rr(8, 17);
      pine(c, x, rr(288, 298), h, h * rr(0.55, 0.75), `hsl(${108 + rnd() * 25},${15 + rnd() * 10}%,${44 + rnd() * 10}