async function render(stage) {
  const W = 512, H = 512;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  stage.appendChild(c);
  const ctx = c.getContext('2d');

  // --- Wall ---
  const wallGrad = ctx.createLinearGradient(0, 0, 0, H);
  wallGrad.addColorStop(0, '#f4f2ee');
  wallGrad.addColorStop(1, '#e4e1da');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, W, H);

  // subtle brick texture suggestion
  ctx.globalAlpha = 0.05;
  for (let y = 0; y < H; y += 18) {
    ctx.fillStyle = '#8a8578';
    ctx.fillRect(0, y, W, 1);
    for (let x = ((y / 18) % 2) * 20; x < W; x += 46) {
      ctx.fillRect(x, y, 1, 18);
    }
  }
  ctx.globalAlpha = 1;

  // --- Grime: smudges and streaks ---
  function grimeStreak(x, y, w, h, a) {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, `rgba(90,82,70,${a})`);
    g.addColorStop(1, 'rgba(90,82,70,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }
  grimeStreak(30, 0, 26, 220, 0.18);
  grimeStreak(210, 0, 14, 300, 0.14);
  grimeStreak(340, 0, 20, 160, 0.16);
  grimeStreak(455, 0, 18, 260, 0.2);
  grimeStreak(120, 0, 8, 180, 0.1);
  // bottom grime (splash)
  const bg = ctx.createLinearGradient(0, H - 120, 0, H);
  bg.addColorStop(0, 'rgba(80,72,60,0)');
  bg.addColorStop(1, 'rgba(80,72,60,0.4)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, H - 120, W, 120);

  // random smudge blotches
  const rnd = (s) => { let v = s; return () => (v = (v * 16807) % 2147483647) / 2147483647; };
  const r = rnd(42);
  for (let i = 0; i < 60; i++) {
    const x = r() * W, y = r() * H, s = 4 + r() * 30;
    const g = ctx.createRadialGradient(x, y, 0, x, y, s);
    g.addColorStop(0, `rgba(100,92,78,${0.04 + r() * 0.12})`);
    g.addColorStop(1, 'rgba(100,92,78,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill();
  }

  // --- Ground ---
  const gg = ctx.createLinearGradient(0, H - 70, 0, H);
  gg.addColorStop(0, '#9a958c');
  gg.addColorStop(1, '#6e6a62');
  ctx.fillStyle = gg;
  ctx.fillRect(0, H - 70, W, 70);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, H - 72, W, 3);

  // --- Door ---
  const dx = 70, dw = 150, dy = 130, dh = 310;
  // frame
  ctx.fillStyle = '#3d6b2f';
  ctx.fillRect(dx - 10, dy - 10, dw + 20, dh + 14);
  // door panel
  const dg = ctx.createLinearGradient(dx, 0, dx + dw, 0);
  dg.addColorStop(0, '#2f7a24');
  dg.addColorStop(0.5, '#3fa32e');
  dg.addColorStop(1, '#2f7a24');
  ctx.fillStyle = dg;
  ctx.fillRect(dx, dy, dw, dh);
  // door shading top/bottom
  const dv = ctx.createLinearGradient(0, dy, 0, dy + dh);
  dv.addColorStop(0, 'rgba(255,255,255,0.15)');
  dv.addColorStop(1, 'rgba(0,0,0,0.3)');
  ctx.fillStyle = dv;
  ctx.fillRect(dx, dy, dw, dh);
  // recessed panels
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 3;
  [20, 120, 220].forEach((oy, i) => {
    const hh = i === 2 ? 70 : 65;
    ctx.strokeRect(dx + 22, dy + oy, dw - 44, hh);
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(dx + 25, dy + oy + 3, dw - 50, hh - 6);
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 3;
  });
  // handle
  ctx.fillStyle = '#c9b678';
  ctx.beginPath(); ctx.arc(dx + dw - 26, dy + 165, 7, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.arc(dx + dw - 26, dy + 165, 7, 0.35, 1.8); ctx.fill();
  // peephole
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath(); ctx.arc(dx + dw / 2, dy + 40, 4, 0, 7); ctx.fill();
  // grime on door edges
  ctx.globalAlpha = 0.12;
  const dg2 = ctx.createLinearGradient(dx, 0, dx + 20, 0);
  dg2.addColorStop(0, '#000'); dg2.addColorStop(1, 'transparent');
  ctx.fillStyle = dg2; ctx.fillRect(dx, dy, 20, dh);
  ctx.globalAlpha = 1;
  // door shadow on ground
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.moveTo(dx - 10, dy + dh + 4);
  ctx.lineTo(dx + dw + 10, dy + dh + 4);
  ctx.lineTo(dx + dw + 40, dy + dh + 20);
  ctx.lineTo(dx - 30, dy + dh + 20);
  ctx.fill();

  // --- Bicycle ---
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(390, 468, 130, 12, 0, 0, 7);
  ctx.fill();

  const wheel = (cx, cy, rad) => {
    // tire
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 7); ctx.stroke();
    // rim
    ctx.strokeStyle = '#3a3a3a';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy, rad - 7, 0, 7); ctx.stroke();
    // spokes
    ctx.strokeStyle = 'rgba(160,160,160,0.8)';
    ctx.lineWidth = 1;
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * (rad - 7), cy + Math.sin(a) * (rad - 7));
      ctx.stroke();
    }
    // hub
    ctx.fillStyle = '#555';
    ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 7); ctx.fill();
  };

  const rwx = 296, fwx = 496, wy = 440, rad = 58;
  wheel(rwx, wy, rad);
  wheel(fwx, wy, rad);

  const bb = { x: (rwx + fwx) / 2 + 8, y: wy - 14 }; // bottom bracket
  const seatTop = { x: rwx + 52, y: wy - 122 };
  const headTop = { x: fwx - 52, y: wy - 118 };
  const forkTop = { x: fwx - 46, y: wy - 122 };

  ctx.strokeStyle = '#151515';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';

  // rear triangle
  ctx.beginPath(); ctx.moveTo(rwx, wy); ctx.lineTo(bb.x, bb.y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(rwx, wy); ctx.lineTo(seatTop.x, seatTop.y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(seatTop.x, seatTop.y); ctx.lineTo(bb.x, bb.y); ctx.stroke();
  // chainstay visible
  ctx.beginPath(); ctx.moveTo(rwx, wy); ctx.lineTo(bb.x, bb.y); ctx.stroke();

  // front fork
  ctx.beginPath(); ctx.moveTo(fwx, wy); ctx.lineTo(forkTop.x, forkTop.y); ctx.stroke();
  // down tube
  ctx.beginPath(); ctx.moveTo(headTop.x, headTop.y + 6); ctx.lineTo(bb.x, bb.y); ctx.stroke();
  // top tube
  ctx.beginPath(); ctx.moveTo(seatTop.x, seatTop.y); ctx.lineTo(headTop.x, headTop.y + 4); ctx.stroke();

  // seat tube
  ctx.beginPath(); ctx.moveTo(bb.x, bb.y); ctx.lineTo(seatTop.x, seatTop.y - 14); ctx.stroke();

  // crank + pedal
  ctx.strokeStyle = '#2c2c2c';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(bb.x - 20, bb.y + 20); ctx.lineTo(bb.x + 20, bb.y - 20); ctx.stroke();
  ctx.fillStyle = '#111';
  ctx.fillRect(bb.x + 12, bb.y - 26, 22, 7);
  ctx.beginPath(); ctx.arc(bb.x, bb.y, 8, 0, 7); ctx.fill();

  // chainring
  ctx.strokeStyle = '#444';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(bb.x, bb.y, 17, 0, 7); ctx.stroke();

  // chain
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = '#3a3a3a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(rwx, wy - 6); ctx.lineTo(bb.x - 16, bb.y - 4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(rwx, wy + 8); ctx.lineTo(bb.x - 16, bb.y + 8); ctx.stroke();
  ctx.setLineDash([]);

  // handlebars (black)
  ctx.strokeStyle = '#0d0d0d';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(fwx, wy - 4);
  ctx.lineTo(headTop.x, headTop.y + 8);
  ctx.lineTo(headTop.x - 6, headTop.y - 26);
  ctx.quadraticCurveTo(headTop.x - 2, headTop.y - 40, headTop.x + 22, headTop.y - 40);
  ctx.stroke();
  // grips
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(headTop.x + 6, headTop.y - 40);
  ctx.lineTo(headTop.x + 24, headTop.y - 40);
  ctx.stroke();

  // leather seat (well-worn brown)
  const sx = seatTop.x, sy = seatTop.y - 16;
  ctx.fillStyle = '#5a3a1e';
  ctx.beginPath();
  ctx.moveTo(sx - 42, sy);
  ctx.bezierCurveTo(sx - 30, sy - 14, sx + 20, sy - 14, sx + 26, sy - 2);
  ctx.bezierCurveTo(sx + 24, sy + 6, sx - 10, sy + 8, sx - 30, sy + 6);
  ctx.closePath();
  ctx.fill();
  // worn highlight
  ctx.fillStyle = 'rgba(180,140,90,0.45)';
  ctx.beginPath();
  ctx.ellipse(sx - 4, sy - 4, 22, 4, -0.08, 0, 7);
  ctx.fill();
  // seat post clamp
  ctx.fillStyle = '#222';
  ctx.fillRect(sx - 8, sy + 4, 14, 6);

  // fenders hint
  ctx.strokeStyle = '#1a1a1a';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(fwx, wy, rad + 10, -Math.PI * 0.75, -Math.PI * 0.2); ctx.stroke();
  ctx.beginPath(); ctx.arc(rwx, wy, rad + 10, Math.PI * 1.15, Math.PI * 1.65); ctx.stroke();

  // ambient occlusion vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}