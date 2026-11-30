async function render(stage) {
  const S = 512, TAU = Math.PI * 2;
  stage.style.position = 'relative';
  const canvas = document.createElement('canvas');
  canvas.width = S; canvas.height = S;
  canvas.style.width = S + 'px'; canvas.style.height = S + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let seed = 987654321;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const R = (a, b) => a + rand() * (b - a);
  const circle = (x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); };

  // ---- brick wall ----
  ctx.fillStyle = '#a89a86'; ctx.fillRect(0, 0, S, S);
  const bw = 58, bh = 24, m = 5;
  for (let y = -m, row = 0; y < S + m; y += bh + m, row++) {
    const off = row % 2 ? bw / 2 : 0;
    for (let x = -bw + off; x < S + bw; x += bw + m) {
      const burnt = rand() < 0.13;
      const h = burnt ? R(7, 14) : R(16, 33);
      const s = R(24, 49), l = burnt ? R(18, 28) : R(24, 44);
      ctx.fillStyle = `hsl(${h} ${s}% ${l}%)`;
      ctx.fillRect(x + m / 2, y + m / 2, bw - m, bh - m);
      ctx.fillStyle = 'rgba(255,255,255,0.075)'; ctx.fillRect(x + m / 2, y + m / 2, bw - m, 2);
      ctx.fillStyle = 'rgba(0,0,0,0.17)'; ctx.fillRect(x + m / 2, y + bh - m / 2 - 2, bw - m, 2);
      if (rand() < 0.11) {
        ctx.strokeStyle = 'rgba(42,26,16,0.28)'; ctx.lineWidth = 1;
        ctx.beginPath(); const cx = x + R(8, bw - 8), cy = y + R(5, bh - 5);
        ctx.moveTo(cx, cy); ctx.lineTo(cx + R(-7, 7), cy + R(4, 10)); ctx.stroke();
      }
    }
  }
  for (let i = 0; i < 16; i++) {
    const x = R(0, S), y = R(0, S), r = R(34, 120);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = rand() < 0.55;
    g.addColorStop(0, dark ? 'rgba(28,18,10,0.16)' : 'rgba(255,238,205,0.085)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; circle(x, y, r); ctx.fill();
  }

  // ---- arched lattice window ----
  const mkArch = (x, y, w, h) => ({ x, y, w, h, r: w / 2, cx: x + w / 2, spring: y + w / 2, bottom: y + h });
  const archPath = p => {
    ctx.beginPath();
    ctx.moveTo(p.x, p.bottom);
    ctx.lineTo(p.x, p.spring);
    ctx.arc(p.cx, p.spring, p.r, Math.PI, TAU, false);
    ctx.lineTo(p.x + p.w, p.bottom);
    ctx.closePath();
  };
  const outer = mkArch(338, 104, 156, 292);
  const win = mkArch(350, 116, 132, 276);

  ctx.save(); ctx.translate(7, 9); archPath(outer); ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.fill(); ctx.restore();
  const stone = ctx.createLinearGradient(outer.x, outer.y, outer.x + outer.w, outer.bottom);
  stone.addColorStop(0, '#9b9184'); stone.addColorStop(0.45, '#756c60'); stone.addColorStop(1, '#4c463e');
  archPath(outer); ctx.fillStyle = stone; ctx.fill();
  archPath(outer); ctx.strokeStyle = 'rgba(0,0,0,0.42)'; ctx.lineWidth = 3; ctx.stroke();
  archPath(outer); ctx.strokeStyle = 'rgba(255,245,220,0.18)'; ctx.lineWidth = 1; ctx.stroke();

  // interior glimpse
  ctx.save(); archPath(win); ctx.clip();
  const inside = ctx.createLinearGradient(0, win.y, 0, win.bottom);
  inside.addColorStop(0, '#0b0705'); inside.addColorStop(0.55, '#1b110a'); inside.addColorStop(1, '#2c180c');
  ctx.fillStyle = inside; ctx.fillRect(win.x, win.y, win.w, win.h);
  const glow = ctx.createRadialGradient(win.cx + 18, win.spring + 92, 4, win.cx + 18, win.spring + 92, 105);
  glow.addColorStop(0, 'rgba(255,176,92,0.34)'); glow.addColorStop(0.45, 'rgba(150,82,38,0.13)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow; ctx.fillRect(win.x, win.y, win.w, win.h);
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(win.x + 8, win.spring + 34, 18, win.bottom - win.spring - 34); // curtain/furniture silhouette
  ctx.beginPath(); ctx.ellipse(win.cx + 34, win.bottom - 44, 34, 12, 0, 0, TAU); ctx.fill();
  // lattice / leaded glass
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(14,11,9,0.92)';
  for (let d = -win.h * 2; d < win.w + win.h; d += 25) {
    ctx.beginPath(); ctx.moveTo(win.x + d, win.bottom); ctx.lineTo(win.x + d + win.h, win.y - 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(win.x + d, win.y - 12); ctx.lineTo(win.x + d + win.h, win.bottom); ctx.stroke();
  }
  ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,235,200,0.10)';
  for (let d = -win.h * 2; d < win.w + win.h; d += 25) {
    ctx.beginPath(); ctx.moveTo(win.x + d + 1.5, win.bottom); ctx.lineTo(win.x + d + win.h + 1.5, win.y - 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(win.x + d + 1.5, win.y - 12); ctx.lineTo(win.x + d + win.h + 1.5, win.bottom); ctx.stroke();
  }
  ctx.restore();
  archPath(win); ctx.strokeStyle = 'rgba(0,0,0,0.65)'; ctx.lineWidth = 5; ctx.stroke();
  archPath(win); ctx.strokeStyle = 'rgba(220,205,175,0.20)'; ctx.lineWidth = 1.5; ctx.stroke();
  // keystone and sill
  ctx.fillStyle = '#8a8073'; ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.moveTo(win.cx - 15, outer.y - 2); ctx.lineTo(win.cx + 15, outer.y - 2); ctx.lineTo(win.cx + 10, outer.y + 18); ctx.lineTo(win.cx - 10, outer.y + 18); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7d7467'; ctx.fillRect(outer.x - 10, outer.bottom, outer.w + 20, 14);
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(outer.x - 10, outer.bottom, outer.w + 20, 3);
  ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(outer.x - 10, outer.bottom + 14, outer.w + 20, 7);

  // ---- large green clock ----
  const C = { x: 182, y: 250, r: 144 };
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24; ctx.shadowOffsetX = 12; ctx.shadowOffsetY = 16;
  circle(C.x, C.y, C.r + 3); ctx.fillStyle = '#24170d'; ctx.fill(); ctx.restore();

  const rim = ctx.createLinearGradient(C.x - C.r, C.y - C.r, C.x + C.r, C.y + C.r);
  rim.addColorStop(0, '#e3bd72'); rim.addColorStop(0.22, '#8a642c'); rim.addColorStop(0.5, '#3a2712');
  rim.addColorStop(0.76, '#b98d45'); rim.addColorStop(1, '#1d1209');
  circle(C.x, C.y, C.r + 3); ctx.fillStyle = rim; ctx.fill();
  circle(C.x, C.y, C.r - 8); ctx.strokeStyle = 'rgba(255,225,160,0.45)'; ctx.lineWidth = 3; ctx.stroke();
  circle(C.x, C.y, C.r - 13); ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 3; ctx.stroke();

  // screws
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + i * Math.PI / 2;
    const sx = C.x + Math.cos(a) * (C.r - 4), sy = C.y + Math.sin(a) * (C.r - 4);
    const sg = ctx.createRadialGradient(sx - 1, sy - 1, 0, sx, sy, 5);
    sg.addColorStop(0, '#ffe9ad'); sg.addColorStop(0.55, '#8a642c'); sg.addColorStop(1, '#241708');
    circle(sx, sy, 5); ctx.fillStyle = sg; ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(sx - 3, sy); ctx.lineTo(sx + 3, sy); ctx.stroke();
  }

  // green face
  const face = ctx.createRadialGradient(C.x - 38, C.y - 48, 18, C.x, C.y, C.r - 12);
  face.addColorStop(0, '#2f8a5c'); face.addColorStop(0.45, '#17603e'); face.addColorStop(1, '#082b1c');
  circle(C.x, C.y, C.r - 12); ctx.fillStyle = face; ctx.fill();
  ctx.save(); circle(C.x, C.y, C.r - 12); ctx.clip();
  for (let i = 0; i < 22; i++) {
    ctx.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,20,10,0.05)';
    ctx.beginPath(); ctx.ellipse(C.x + R(-110, 110), C.y + R(-110, 110), R(12, 55), R(8, 35), R(0, TAU), 0, TAU); ctx.fill();
  }
  // minute track
  for (let i = 0; i < 60; i++) {
    const a = -Math.PI / 2 + i * TAU / 60, major = i % 5 === 0;
    const r1 = major ? C.r - 34 : C.r - 26, r2 = C.r - 16;
    ctx.strokeStyle = major ? 'rgba(238,205,120,0.85)' : 'rgba(235,225,190,0.42)';
    ctx.lineWidth = major ? 3 : 1.4;
    ctx.beginPath(); ctx.moveTo(C.x + Math.cos(a) * r1, C.y + Math.sin(a) * r1); ctx.lineTo(C.x + Math.cos(a) * r2, C.y + Math.sin(a) * r2); ctx.stroke();
  }
  // gold accents and Roman numerals
  const numerals = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let i = 0; i < 12; i++) {
    const a = -Math.PI / 2 + i * TAU / 12;
    const ax = C.x + Math.cos(a) * (C.r - 22), ay = C.y + Math.sin(a) * (C.r - 22);
    const gold = ctx.createRadialGradient(ax - 1, ay - 1, 0, ax, ay, 7);
    gold.addColorStop(0, '#fff3c0'); gold.addColorStop(0.45, '#d8a93f'); gold.addColorStop(1, 'rgba(120,80,20,0)');
    circle(ax, ay, 6.5); ctx.fillStyle = gold; ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,190,0.75)'; ctx.lineWidth = 1;
    for (let k = 0; k < 4; k++) { const b = a + k * Math.PI / 2; ctx.beginPath(); ctx.moveTo(ax + Math.cos(b) * 4, ay + Math.sin(b) * 4); ctx.lineTo(ax + Math.cos(b) * 8, ay + Math.sin(b) * 8); ctx.stroke(); }

    const nx = C.x + Math.cos(a) * (C.r - 48), ny = C.y + Math.sin(a) * (C.r - 48);
    ctx.font = '600 29px Georgia, "Times New Roman", serif';
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillText(numerals[i], nx + 1.5, ny + 2.5);
    ctx.strokeStyle = 'rgba(80,48,18,0.72)'; ctx.lineWidth = 1.2; ctx.strokeText(numerals[i], nx, ny);
    ctx.fillStyle = '#f4e7c8'; ctx.fillText(numerals[i], nx, ny);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillText(numerals[i], nx - 0.6, ny - 0.8);
  }
  ctx.restore();

  // hands at about 10:10
  const hand = (angle, len, width, color) => {
    ctx.save(); ctx.translate(C.x, C.y); ctx.rotate(angle);
    ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 4; ctx.shadowOffsetX = 3; ctx.shadowOffsetY = 4;
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(len, 0); ctx.stroke(); ctx.restore();
  };
  const hourA = -Math.PI / 2 + ((10 + 10 / 60) / 12) * TAU;
  const minA = -Math.PI / 2 + (10 / 60) * TAU;
  const secA = -Math.PI / 2 + (37 / 60) * TAU;
  hand(hourA, C.r - 78, 10, '#caa14e'); hand(hourA, C.r - 78, 7, '#211710');
  hand(minA, C.r - 42, 8, '#caa14e'); hand(minA, C.r - 42, 5, '#1d140d');
  hand(secA, C.r - 34, 2, '#e6c26a');
  const cap = ctx.createRadialGradient(C.x - 3, C.y - 3, 1, C.x, C.y, 13);
  cap.addColorStop(0, '#fff0bd'); cap.addColorStop(0.5, '#b98a38'); cap.addColorStop(1, '#3a2510');
  circle(C.x, C.y, 12); ctx.fillStyle = cap; ctx.fill(); circle(C.x, C.y, 12); ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.stroke();

  // glass reflection and rim light
  ctx.save(); circle(C.x, C.y, C.r - 12); ctx.clip();
  const refl = ctx.createLinearGradient(C.x - 130, C.y - 150, C.x + 90, C.y + 130);
  refl.addColorStop(0, 'rgba(255,255,255,0.20)'); refl.addColorStop(0.28, 'rgba(255,255,255,0.05)');
  refl.addColorStop(0.55, 'rgba(255,255,255,0)'); refl.addColorStop(0.82, 'rgba(255,255,255,0.06)'); refl.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = refl; ctx.fillRect(C.x - C.r, C.y - C.r, C.r * 2, C.r * 2);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,240,200,0.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(C.x, C.y, C.r - 5, -2.35, -0.75); ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(C.x, C.y, C.r - 4, 0.65, 2.05); ctx.stroke();

  // ---- atmosphere ----
  const light = ctx.createLinearGradient(0, 0, S, S);
  light.addColorStop(0, 'rgba(255,238,205,0.12)'); light.addColorStop(0.45, 'rgba(255,255,255,0)'); light.addColorStop(1, 'rgba(0,0,0,0.12)');
  ctx.fillStyle = light; ctx.fillRect(0, 0, S, S);

  const n = document.createElement('canvas'); n.width = n.height = 128;
  const nx = n.getContext('2d'); const id = nx.createImageData(128, 128);
  for (let i = 0; i < id.data.length; i += 4) { const v = rand() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 22; }
  nx.putImageData(id, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.55; ctx.fillStyle = ctx.createPattern(n, 'repeat'); ctx.fillRect(0, 0, S, S); ctx.restore();

  const vig = ctx.createRadialGradient(S / 2, S / 2, S * 0.28, S / 2, S / 2, S * 0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(0,0,0,0.38)');
  ctx.fillStyle = vig; ctx.fillRect(0, 0, S, S);
}