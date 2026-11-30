async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 512;
  canvas.style.cssText = 'width:100%;height:100%;display:block;border-radius:8px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  // Sky gradient (partly cloudy, arctic evening tinge)
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#6b8fb5');
  sky.addColorStop(0.5, '#9db8d4');
  sky.addColorStop(1, '#d9e4ec');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 300);

  // Sun glow
  const sun = ctx.createRadialGradient(400, 80, 5, 400, 80, 120);
  sun.addColorStop(0, 'rgba(255,250,230,0.9)');
  sun.addColorStop(1, 'rgba(255,250,230,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(260, 0, 260, 220);

  // Clouds
  function cloud(x, y, s, a) {
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 45*s, 16*s, 0, 0, Math.PI*2);
    ctx.ellipse(x+35*s, y-8*s, 35*s, 14*s, 0, 0, Math.PI*2);
    ctx.ellipse(x-35*s, y-5*s, 30*s, 12*s, 0, 0, Math.PI*2);
    ctx.fill();
  }
  cloud(90, 60, 1.2, 0.9);
  cloud(320, 45, 1.0, 0.85);
  cloud(450, 100, 0.7, 0.7);
  cloud(200, 120, 0.6, 0.6);
  cloud(60, 150, 0.5, 0.5);

  // Distant mountains
  ctx.fillStyle = '#7d8fa3';
  ctx.beginPath();
  ctx.moveTo(0, 300); ctx.lineTo(60, 170); ctx.lineTo(110, 220);
  ctx.lineTo(170, 140); ctx.lineTo(240, 300);
  ctx.lineTo(300, 180); ctx.lineTo(370, 130); ctx.lineTo(430, 220);
  ctx.lineTo(512, 160); ctx.lineTo(512, 300);
  ctx.closePath(); ctx.fill();
  // Snow caps
  ctx.fillStyle = '#f2f6fa';
  ctx.beginPath();
  ctx.moveTo(50, 190); ctx.lineTo(60, 170); ctx.lineTo(72, 190);
  ctx.lineTo(63, 183); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(155, 165); ctx.lineTo(170, 140); ctx.lineTo(187, 168);
  ctx.lineTo(176, 160); ctx.lineTo(164, 170); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(355, 158); ctx.lineTo(370, 130); ctx.lineTo(388, 162);
  ctx.lineTo(375, 152); ctx.lineTo(362, 166); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(498, 190); ctx.lineTo(512, 172); ctx.lineTo(512, 205);
  ctx.closePath(); ctx.fill();
  // Haze
  const haze = ctx.createLinearGradient(0, 240, 0, 310);
  haze.addColorStop(0, 'rgba(217,228,236,0)');
  haze.addColorStop(1, 'rgba(217,228,236,0.8)');
  ctx.fillStyle = haze; ctx.fillRect(0, 240, W, 70);

  // Lake
  const lake = ctx.createLinearGradient(0, 300, 0, 400);
  lake.addColorStop(0, '#8ba7bf');
  lake.addColorStop(0.6, '#5d7f9c');
  lake.addColorStop(1, '#46637e');
  ctx.fillStyle = lake;
  ctx.fillRect(0, 300, W, 100);
  // Reflection shimmer
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  for (let i = 0; i < 20; i++) {
    const y = 305 + i * 4.5;
    ctx.beginPath();
    const len = 20 + Math.random() * 80;
    const x = Math.random() * (W - len);
    ctx.moveTo(x, y); ctx.lineTo(x + len, y);
    ctx.lineWidth = 1; ctx.stroke();
  }
  // Sun reflection on lake
  const refl = ctx.createRadialGradient(400, 330, 5, 400, 330, 90);
  refl.addColorStop(0, 'rgba(255,250,235,0.55)');
  refl.addColorStop(1, 'rgba(255,250,235,0)');
  ctx.fillStyle = refl; ctx.fillRect(0, 300, W, 100);

  // Far forest band across lake
  ctx.fillStyle = '#3d5a55';
  ctx.beginPath(); ctx.moveTo(0, 400);
  for (let x = 0; x <= W; x += 12) {
    const h = 18 + Math.sin(x * 0.15) * 6 + Math.random() * 8;
    ctx.lineTo(x, 400 - h);
  }
  ctx.lineTo(W, 400); ctx.closePath(); ctx.fill();

  // Near forested valley sides
  function forestSide(pts, base) {
    ctx.fillStyle = '#2f4a40';
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    pts.forEach(p => ctx.lineTo(p[0], p[1]));
    ctx.lineTo(pts[pts.length-1][0], H); ctx.lineTo(pts[0][0], H);
    ctx.closePath(); ctx.fill();
    // tree texture
    ctx.fillStyle = '#24382f';
    for (let i = 0; i < 90; i++) {
      const x = pts[0][0] + Math.random() * (pts[pts.length-1][0] - pts[0][0]);
      const y = base + Math.random() * (H - base - 10);
      ctx.beginPath();
      ctx.moveTo(x, y - 10); ctx.lineTo(x - 5, y + 6); ctx.lineTo(x + 5, y + 6);
      ctx.closePath(); ctx.fill();
    }
  }
  forestSide([[0, 390], [140, 415], [100, 512], [0, 512]], 400);
  forestSide([[512, 380], [370, 410], [430, 512], [512, 512]], 395);

  // Ground / deck support area
  const ground = ctx.createLinearGradient(0, 400, 0, H);
  ground.addColorStop(0, '#4a5a48');
  ground.addColorStop(1, '#3a4a3a');
  ctx.fillStyle = ground; ctx.fillRect(0, 440, W, H - 440);

  // Wooden deck
  const deckTop = 448;
  const deckGrad = ctx.createLinearGradient(0, deckTop, 0, deckTop + 40);
  deckGrad.addColorStop(0, '#b08a5e');
  deckGrad.addColorStop(1, '#8a6440');
  ctx.fillStyle = deckGrad;
  ctx.fillRect(0, deckTop, W, 44);
  // deck planks
  ctx.strokeStyle = 'rgba(60,40,25,0.4)';
  ctx.lineWidth = 2;
  for (let y = deckTop + 8; y < deckTop + 44; y += 9) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  // vertical seams
  ctx.strokeStyle = 'rgba(60,40,25,0.25)';
  ctx.lineWidth = 1;
  for (let x = 20; x < W; x += 60) {
    ctx.beginPath(); ctx.moveTo(x + ((x / 60) % 2) * 10, deckTop);
    ctx.lineTo(x + ((x / 60) % 2) * 10, deckTop + 44); ctx.stroke();
  }
  // deck front edge
  ctx.fillStyle = '#6e5033';
  ctx.fillRect(0, deckTop + 44, W, 8);

  // Hot tub - cedar barrel style (Arctic Spas look)
  const cx = 256, cy = deckTop, tw = 260, th = 130;
  // tub body
  ctx.save();
  // shadow under tub
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(cx, cy + 2, tw * 0.55, 12, 0, 0, Math.PI*2); ctx.fill();

  const tubGrad = ctx.createLinearGradient(cx - tw/2, 0, cx + tw/2, 0);
  tubGrad.addColorStop(0, '#7a5230');
  tubGrad.addColorStop(0.35, '#c08b52');
  tubGrad.addColorStop(0.6, '#a06a3c');
  tubGrad.addColorStop(1, '#6e4826');
  ctx.fillStyle = tubGrad;
  ctx.beginPath();
  ctx.moveTo(cx - tw/2, cy);
  ctx.quadraticCurveTo(cx - tw/2 - 12, cy + th/2, cx - tw/2 + 8, cy + th);
  ctx.lineTo(cx + tw/2 - 8, cy + th);
  ctx.quadraticCurveTo(cx + tw/2 + 12, cy + th/2, cx + tw/2, cy);
  ctx.closePath(); ctx.fill();

  // stave lines
  ctx.strokeStyle = 'rgba(60,35,15,0.35)'; ctx.lineWidth = 1.5;
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    const x = cx - tw/2 + tw * t;
    const bulge = Math.sin(t * Math.PI) * 12;
    ctx.beginPath();
    ctx.moveTo(x - bulge * 0.6, cy);
    ctx.quadraticCurveTo(x - bulge, cy + th/2, x - bulge * 0.5, cy + th);
    ctx.stroke();
  }
  // metal bands
  ctx.fillStyle = '#8f979e';
  [0.22, 0.78].forEach(t => {
    const y = cy + th * t;
    const inset = 6;
    ctx.beginPath();
    ctx.ellipse(cx, y, tw/2 + 3, 9, 0, 0, Math.PI*2);
    ctx.fillStyle = '#9aa3ab'; ctx.fill();
    ctx.strokeStyle = '#6b737a'; ctx.lineWidth = 2; ctx.stroke();
  });
  // band highlight
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  [0.22, 0.78].forEach(t => {
    const y = cy + th * t;
    ctx.beginPath(); ctx.ellipse(cx, y - 3, tw/2 + 1, 3, 0, 0, Math.PI*2); ctx.fill();
  });

  // water inside
  ctx.beginPath();
  ctx.ellipse(cx, cy, tw/2 - 6, 26, 0, 0, Math.PI*2);
  const wGrad = ctx.createRadialGradient(cx - 40, cy, 5, cx, cy, 130);
  wGrad.addColorStop(0, '#3f8fb5');
  wGrad.addColorStop(1, '#123a55');
  ctx.fillStyle = wGrad; ctx.fill();
  // water caustics
  ctx.strokeStyle = 'rgba(180,230,255,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.random() * 90;
    const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * 20;
    ctx.beginPath(); ctx.moveTo(px - 12, py); ctx.quadraticCurveTo(px, py - 4, px + 12, py); ctx.stroke();
  }
  // jets bubbles
  ctx.fillStyle = 'rgba(230,245,255,0.7)';
  for (let i = 0; i < 40; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.random() * (tw/2 - 12);
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * 22, 1 + Math.random() * 2.2, 0, Math.PI*2);
    ctx.fill();
  }
  // rim
  ctx.beginPath();
  ctx.ellipse(cx, cy, tw/2 + 4, 30, 0, 0, Math.PI*2);
  ctx.fillStyle = '#d2a468'; ctx.fill();
  ctx.strokeStyle = '#8a6440'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  ctx.beginPath(); ctx.ellipse(cx, cy - 6, tw/2 - 2, 22, 0, 0, Math.PI*2); ctx.fill();

  // Control panel detail
  ctx.fillStyle = '#2a2e33';
  ctx.beginPath();
  ctx.roundRect(cx + tw/2 - 14, cy + 44, 26, 20, 4);
  ctx.fill();
  ctx.fillStyle = '#4fd66a';
  ctx.beginPath(); ctx.arc(cx + tw/2 - 4, cy + 54, 3, 0, Math.PI*2); ctx.fill();

  // Steam
  const steamCanvas = document.createElement('canvas');
  steamCanvas.width = W; steamCanvas.height = H;
  const sctx = steamCanvas.getContext('2d');
  function drawSteam(t) {
    sctx.clearRect(0, 0, W, H);
    for (let i = 0; i < 7; i++) {
      const baseX = cx - 100 + i * 33 + Math.sin(t * 0.001 + i) * 8;
      const prog = ((t * 0.02 + i * 60) % 300) / 300;
      const y = cy - prog * 150;
      const alpha = 0.28 * (1 - prog);
      const r = 12 + prog * 30;
      const g = sctx.createRadialGradient(baseX, y, 1, baseX, y, r);
      g.addColorStop(0, `rgba(255,255,255,${alpha})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      sctx.fillStyle = g;
      sctx.beginPath(); sctx.arc(baseX, y, r, 0, Math.PI*2); sctx.fill();
    }
  }

  // Two deck chairs hint (simple silhouettes)
  ctx.fillStyle = '#9a7648';
  ctx.save();
  ctx.translate(60, deckTop - 10); ctx.rotate(-0.35);
  ctx.fillRect(0, 0, 14, 42);
  ctx.restore();
  ctx.save();
  ctx.translate(440, deckTop - 14); ctx.rotate(0.35);
  ctx.fillStyle = '#8a6840';
  ctx.fillRect(0, 0, 14, 40);
  ctx.restore();

  // Animation loop for steam + shimmering water
  function frame(t) {
    ctx.clearRect(0, 0, W, H);
    // redraw static scene from cached layer
    ctx.drawImage(sceneCache, 0, 0);
    drawSteam(t);
    ctx.globalAlpha = 0.9;
    ctx.drawImage(steamCanvas, 0, 0);
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  // Cache static scene
  const sceneCache = document.createElement('canvas');
  sceneCache.width = W; sceneCache.height = H;
  sceneCache.getContext('2d').drawImage(canvas, 0, 0);
  // Start with steam on top of cached scene
  requestAnimationFrame(frame);
}