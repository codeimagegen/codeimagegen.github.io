async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- background: dusk gradient ----------
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#1a1030');
  bg.addColorStop(0.6, '#3a2550');
  bg.addColorStop(1, '#150b26');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // subtle stars
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * W, y = Math.random() * H * 0.7;
    ctx.fillStyle = `rgba(255,255,255,${0.2 + Math.random() * 0.6})`;
    ctx.fillRect(x, y, Math.random() < 0.85 ? 1 : 2, 1);
  }

  // ground shadow pool
  const gp = ctx.createRadialGradient(W / 2, H - 30, 10, W / 2, H - 30, 240);
  gp.addColorStop(0, 'rgba(0,0,0,0.55)');
  gp.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gp;
  ctx.fillRect(0, H - 200, W, 200);

  const now = Date.now();

  // ---------- five clocks (floating behind the candle) ----------
  const clockSpecs = [
    { x: 140, y: 175, r: 46, h: 9, m: 25 },
    { x: 256, y: 130, r: 55, h: 12, m: 40 },
    { x: 372, y: 172, r: 44, h: 3, m: 55 },
    { x: 196, y: 118, r: 34, h: 7, m: 10 },
    { x: 322, y: 112, r: 33, h: 10, m: 30 },
  ];

  // draw back-to-front
  const drawClock = (c, tSec) => {
    ctx.save();
    // glow halo
    const halo = ctx.createRadialGradient(c.x, c.y, c.r * 0.5, c.x, c.y, c.r * 2);
    halo.addColorStop(0, 'rgba(255,230,170,0.18)');
    halo.addColorStop(1, 'rgba(255,230,170,0)');
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(c.x, c.y, c.r * 2, 0, Math.PI * 2); ctx.fill();

    // rim (aged brass)
    const rim = ctx.createLinearGradient(c.x - c.r, c.y - c.r, c.x + c.r, c.y + c.r);
    rim.addColorStop(0, '#b08d3e');
    rim.addColorStop(0.5, '#6d5320');
    rim.addColorStop(1, '#d9b45c');
    ctx.strokeStyle = rim; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.stroke();

    // face
    const face = ctx.createRadialGradient(c.x - c.r * 0.3, c.y - c.r * 0.3, 2, c.x, c.y, c.r);
    face.addColorStop(0, '#fdf6e0');
    face.addColorStop(1, '#d8c9a3');
    ctx.fillStyle = face;
    ctx.beginPath(); ctx.arc(c.x, c.y, c.r - 3, 0, Math.PI * 2); ctx.fill();

    // ticks
    ctx.strokeStyle = '#4a3a1a'; ctx.lineWidth = c.r > 40 ? 2 : 1.5;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      const r1 = c.r - 7, r2 = c.r - (i % 3 === 0 ? 13 : 10);
      ctx.beginPath();
      ctx.moveTo(c.x + Math.sin(a) * r1, c.y - Math.cos(a) * r1);
      ctx.lineTo(c.x + Math.sin(a) * r2, c.y - Math.cos(a) * r2);
      ctx.stroke();
    }

    // hands
    const ha = ((c.h % 12) + c.m / 60) * Math.PI / 6 - Math.PI / 2;
    const ma = c.m * Math.PI / 30 - Math.PI / 2;
    const sa = (tSec / 60) * Math.PI * 30 - Math.PI / 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#2b2010'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(c.x, c.y);
    ctx.lineTo(c.x + Math.cos(ha) * c.r * 0.5, c.y + Math.sin(ha) * c.r * 0.5); ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(c.x, c.y);
    ctx.lineTo(c.x + Math.cos(ma) * c.r * 0.75, c.y + Math.sin(ma) * c.r * 0.75); ctx.stroke();
    ctx.strokeStyle = '#8a2020'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(c.x, c.y);
    ctx.lineTo(c.x + Math.cos(sa) * c.r * 0.8, c.y + Math.sin(sa) * c.r * 0.8); ctx.stroke();
    ctx.fillStyle = '#2b2010';
    ctx.beginPath(); ctx.arc(c.x, c.y, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  const t = (now / 1000) % 60;
  clockSpecs.forEach(c => drawClock(c, t));

  // ---------- purple koala ----------
  const drawKoala = () => {
    const cx = 256, baseY = 470;
    ctx.save();
    // soft body shadow
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath(); ctx.ellipse(cx, baseY + 8, 130, 22, 0, 0, Math.PI * 2); ctx.fill();

    const fur = (x, y, r) => {
      const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.2, x, y, r);
      g.addColorStop(0, '#b48ad4');
      g.addColorStop(0.7, '#8a5cb8');
      g.addColorStop(1, '#5f3a8a');
      return g;
    };

    // arms resting forward
    ctx.fillStyle = fur(cx - 95, baseY - 60, 55);
    ctx.beginPath(); ctx.ellipse(cx - 95, baseY - 60, 42, 30, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = fur(cx + 95, baseY - 60, 55);
    ctx.beginPath(); ctx.ellipse(cx + 95, baseY - 60, 42, 30, 0.4, 0, Math.PI * 2); ctx.fill();

    // haunches
    ctx.fillStyle = fur(cx - 80, baseY - 45, 70);
    ctx.beginPath(); ctx.ellipse(cx - 80, baseY - 45, 62, 48, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = fur(cx + 80, baseY - 45, 70);
    ctx.beginPath(); ctx.ellipse(cx + 80, baseY - 45, 62, 48, 0, 0, Math.PI * 2); ctx.fill();

    // feet
    ctx.fillStyle = fur(cx - 85, baseY - 15, 32);
    ctx.beginPath(); ctx.ellipse(cx - 85, baseY - 12, 28, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 85, baseY - 12, 28, 17, 0, 0, Math.PI * 2); ctx.fill();

    // body
    ctx.fillStyle = fur(cx, baseY - 105, 100);
    ctx.beginPath(); ctx.ellipse(cx, baseY - 105, 105, 85, 0, 0, Math.PI * 2); ctx.fill();

    // belly light patch
    const belly = ctx.createRadialGradient(cx, baseY - 90, 5, cx, baseY - 90, 70);
    belly.addColorStop(0, 'rgba(230,205,245,0.55)');
    belly.addColorStop(1, 'rgba(230,205,245,0)');
    ctx.fillStyle = belly;
    ctx.beginPath(); ctx.ellipse(cx, baseY - 90, 70, 55, 0, 0, Math.PI * 2); ctx.fill();

    // head
    const hy = baseY - 185;
    ctx.fillStyle = fur(cx, hy, 80);
    ctx.beginPath(); ctx.ellipse(cx, hy, 72, 62, 0, 0, Math.PI * 2); ctx.fill();

    // ears (big round)
    const ear = (ex, ey, rot) => {
      ctx.fillStyle = fur(ex, ey, 40);
      ctx.beginPath(); ctx.ellipse(ex, ey, 38, 36, rot, 0, Math.PI * 2); ctx.fill();
      const inG = ctx.createRadialGradient(ex, ey, 3, ex, ey, 26);
      inG.addColorStop(0, '#e8c8f5');
      inG.addColorStop(1, '#a87ec9');
      ctx.fillStyle = inG;
      ctx.beginPath(); ctx.ellipse(ex, ey, 24, 22, rot, 0, Math.PI * 2); ctx.fill();
    };
    ear(cx - 62, hy - 45, -0.5);
    ear(cx + 62, hy - 45, 0.5);

    // eyes
    const eye = (ex) => {
      const eg = ctx.createRadialGradient(ex - 2, hy - 4, 1, ex, hy, 12);
      eg.addColorStop(0, '#3a2a50');
      eg.addColorStop(1, '#0e0818');
      ctx.fillStyle = eg;
      ctx.beginPath(); ctx.ellipse(ex, hy, 11, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.beginPath(); ctx.arc(ex - 4, hy - 5, 3.5, 0, Math.PI * 2); ctx.fill();
    };
    eye(cx - 26); eye(cx + 26);

    // big oval nose
    const ng = ctx.createRadialGradient(cx - 5, hy + 18, 3, cx, hy + 22, 26);
    ng.addColorStop(0, '#6a4a7a');
    ng.addColorStop(0.6, '#3d2548');
    ng.addColorStop(1, '#241229');
    ctx.fillStyle = ng;
    ctx.beginPath(); ctx.ellipse(cx, hy + 22, 17, 23, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.ellipse(cx - 6, hy + 14, 5, 8, -0.3, 0, Math.PI * 2); ctx.fill();

    // content smile
    ctx.strokeStyle = 'rgba(40,20,55,0.8)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, hy + 48, 16, 0.25, Math.PI - 0.25); ctx.stroke();

    // fur texture strokes
    ctx.strokeStyle = 'rgba(70,40,100,0.35)'; ctx.lineWidth = 1;
    for (let i = 0; i < 60; i++) {
      const fx = cx + (Math.random() - 0.5) * 200;
      const fy = baseY - 40 - Math.random() * 150;
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + (Math.random() - 0.5) * 6, fy - 5); ctx.stroke();
    }
    ctx.restore();
  };
  drawKoala();

  // ---------- stone candle on the koala's head ----------
  const candleX = 256, candleBaseY = 470 - 185 - 62; // top of head
  const drawStoneCandle = () => {
    ctx.save();

    // stone plinth/base slab
    const stoneW = 90, stoneH = 26, sy = candleBaseY + 66;
    const sg = ctx.createLinearGradient(candleX - stoneW / 2, sy - stoneH, candleX + stoneW / 2, sy);
    sg.addColorStop(0, '#9a938c');
    sg.addColorStop(0.5, '#6e6862');
    sg.addColorStop(1, '#4d4843');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(candleX - stoneW / 2, sy);
    ctx.lineTo(candleX - stoneW / 2 + 8, sy - stoneH);
    ctx.lineTo(candleX + stoneW / 2 - 8, sy - stoneH);
    ctx.lineTo(candleX + stoneW / 2, sy);
    ctx.closePath(); ctx.fill();

    // stone speckle
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = `rgba(${Math.random() < 0.5 ? '30,28,26' : '200,195,188'},0.35)`;
      ctx.fillRect(candleX - stoneW / 2 + Math.random() * stoneW, sy - stoneH + Math.random() * stoneH, 2, 2);
    }

    // rough stone candle body (tapered, chiseled look)
    const bx = candleX, bwTop = 34, bwBot = 42, bh = 72, by = sy - stoneH;
    const bodyG = ctx.createLinearGradient(bx - bwBot / 2, by - bh, bx + bwBot / 2, by);
    bodyG.addColorStop(0, '#a8a09a');
    bodyG.addColorStop(0.45, '#7c756e');
    bodyG.addColorStop(1, '#514b45');
    ctx.fillStyle = bodyG;
    ctx.beginPath();
    ctx.moveTo(bx - bwBot / 2, by);
    ctx.lineTo(bx - bwTop / 2, by - bh);
    ctx.lineTo(bx + bwTop / 2, by - bh);
    ctx.lineTo(bx + bwBot / 2, by);
    ctx.closePath(); ctx.fill();

    // chisel facets / cracks
    ctx.strokeStyle = 'rgba(35,32,30,0.55)'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(bx - 14, by - 12); ctx.lineTo(bx - 8, by - 38); ctx.lineTo(bx - 15, by - bh + 8);
    ctx.moveTo(bx + 10, by - 10); ctx.lineTo(bx + 6, by - 45); ctx.lineTo(bx + 12, by - bh + 5);
    ctx.moveTo(bx - 4, by - 25); ctx.lineTo(bx + 3, by - 55);
    ctx.stroke();
    // lighter facet highlight
    ctx.strokeStyle = 'rgba(220,215,205,0.3)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx - 17, by - 20); ctx.lineTo(bx - 13, by - 58); ctx.stroke();
    // speckles on body
    for (let i = 0; i < 50; i++) {
      ctx.fillStyle = `rgba(${Math.random() < 0.5 ? '25,22,20' : '210,205,198'},${0.15 + Math.random() * 0.3})`;
      ctx.fillRect(bx - bwBot / 2 + Math.random() * bwBot, by - Math.random() * bh, 1.5, 1.5);
    }

    // dripped stone wax at top rim
    ctx.fillStyle = '#8d867f';
    ctx.beginPath();
    ctx.moveTo(bx - bwTop / 2, by - bh);
    ctx.lineTo(bx + bwTop / 2, by - bh);
    ctx.lineTo(bx + 15, by - bh + 10);
    ctx.lineTo(bx + 8, by - bh + 18);
    ctx.lineTo(bx - 5, by - bh + 12);
    ctx.lineTo(bx - 13, by - bh + 20);
    ctx.lineTo(bx - bwTop / 2, by - bh + 6);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(40,36,34,0.4)'; ctx.lineWidth = 1;
    ctx.stroke();

    // wick
    ctx.strokeStyle = '#241a10'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx, by - bh + 8); ctx.lineTo(bx - 1, by - bh - 6); ctx.stroke();

    // flame with flicker
    const flick = Math.sin(Date.now() / 90) * 2 + Math.sin(Date.now() / 37) * 1;
    const fx = bx - 1 + flick * 0.6, fy = by - bh - 6;
    // outer glow
    const fglow = ctx.createRadialGradient(fx, fy - 8, 2, fx, fy - 8, 55);
    fglow.addColorStop(0, 'rgba(255,190,90,0.55)');
    fglow.addColorStop(0.5, 'rgba(255,150,50,0.18)');
    fglow.addColorStop(1, 'rgba(255,150,50,0)');
    ctx.fillStyle = fglow;
    ctx.beginPath(); ctx.arc(fx, fy - 8, 55, 0, Math.PI * 2); ctx.fill();
    // flame body
    const flame = ctx.createLinearGradient(fx, fy + 2, fx, fy - 26);
    flame.addColorStop(0, '#fff3c4');
    flame.addColorStop(0.35, '#ffc23a');
    flame.addColorStop(0.75, '#ff7d1a');
    flame.addColorStop(1, 'rgba(200,60,10,0)');
    ctx.fillStyle = flame;
    ctx.beginPath();
    ctx.moveTo(fx - 6 + flick * 0.4, fy + 2);
    ctx.quadraticCurveTo(fx - 7, fy - 10, fx + flick, fy - 26 + flick * 1.5);
    ctx.quadraticCurveTo(fx + 7, fy - 10, fx + 6 + flick * 0.4, fy + 2);
    ctx.closePath(); ctx.fill();
    // blue base
    ctx.fillStyle = 'rgba(90,140,255,0.6)';
    ctx.beginPath(); ctx.ellipse(fx, fy - 1, 4, 6, 0, 0, Math.PI * 2); ctx.fill();
    // bright core
    ctx.fillStyle = 'rgba(255,250,220,0.9)';
    ctx.beginPath(); ctx.ellipse(fx, fy - 6, 2.5, 6 + flick, 0, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  };
  drawStoneCandle();

  // ambient warm light cast from flame onto clocks & koala head
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const cast = ctx.createRadialGradient(candleX, candleBaseY + 40, 10, candleX, candleBaseY + 40, 220);
  cast.addColorStop(0, 'rgba(255,160,60,0.16)');
  cast.addColorStop(1, 'rgba(255,160,60,0)');
  ctx.fillStyle = cast;
  ctx.beginPath(); ctx.arc(candleX, candleBaseY + 40, 220, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}