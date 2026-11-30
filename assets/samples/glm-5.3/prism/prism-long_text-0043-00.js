async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 512;
  canvas.style.cssText = 'width:100%;height:100%;display:block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  // ---------- sky ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 260);
  sky.addColorStop(0, '#7fb4e8');
  sky.addColorStop(1, '#cfe6f5');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  // soft clouds
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = '#ffffff';
  [[90, 40, 60], [300, 25, 80], [430, 60, 50], [200, 70, 45]].forEach(([x, y, r]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // ---------- background Montmartre buildings ----------
  // distant silhouette to the left
  ctx.fillStyle = '#b9c4cc';
  ctx.beginPath();
  ctx.moveTo(-10, 250); ctx.lineTo(70, 200); ctx.lineTo(150, 230);
  ctx.lineTo(150, 260); ctx.lineTo(-10, 260); ctx.fill();
  ctx.fillStyle = '#9aa7b0';
  ctx.fillRect(120, 215, 60, 55);
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 2; j++) {
      ctx.fillStyle = '#cfd9df';
      ctx.fillRect(128 + i * 26, 222 + j * 24, 12, 14);
    }

  // right-side tall cream building
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(388, 210); ctx.lineTo(512, 170); ctx.lineTo(512, 330);
  ctx.lineTo(388, 330); ctx.fill();
  // its windows
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    const x = 402 + c * 55, y = 195 + r * 42;
    ctx.fillStyle = '#5b6a78';
    ctx.fillRect(x, y, 22, 28);
    ctx.strokeStyle = '#e8dcc0'; ctx.lineWidth = 3;
    ctx.strokeRect(x, y, 22, 28);
    ctx.beginPath(); ctx.moveTo(x + 11, y); ctx.lineTo(x + 11, y + 28); ctx.stroke();
  }
  // warm light in one window
  ctx.fillStyle = 'rgba(255,220,150,.85)';
  ctx.fillRect(457, 237, 22, 28);

  // ---------- street / pavement ----------
  ctx.fillStyle = '#9a9184';
  ctx.fillRect(0, 300, W, H - 300);
  // curved cobbled street sweeping from left
  ctx.fillStyle = '#7c7468';
  ctx.beginPath();
  ctx.moveTo(0, 400);
  ctx.quadraticCurveTo(200, 350, 520, 420);
  ctx.lineTo(520, 520); ctx.lineTo(0, 520); ctx.fill();
  // cobble texture on street
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 400);
  ctx.quadraticCurveTo(200, 350, 520, 420);
  ctx.lineTo(520, 520); ctx.lineTo(0, 520); ctx.closePath();
  ctx.clip();
  for (let y = 355; y < 520; y += 12) {
    for (let x = -10; x < 530; x += 15) {
      const off = (y % 24 < 12) ? 7 : 0;
      ctx.fillStyle = `hsl(35,${6 + Math.random() * 6}%,${34 + Math.random() * 14}%)`;
      ctx.beginPath();
      ctx.ellipse(x + off, y, 7, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
  // pavement cobbles (lighter)
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 300, W, 100); ctx.clip();
  for (let y = 302; y < 400; y += 11) {
    for (let x = -5; x < 530; x += 13) {
      const off = (Math.floor(y / 11) % 2) ? 6 : 0;
      ctx.fillStyle = `hsl(40,${5 + Math.random() * 6}%,${52 + Math.random() * 12}%)`;
      ctx.beginPath();
      ctx.ellipse(x + off, y, 6.5, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // ---------- main restaurant building ----------
  const bx = 120, bw = 210, btop = 90, bbot = 310;
  // facade (white, slight perspective)
  ctx.fillStyle = '#f4efe4';
  ctx.beginPath();
  ctx.moveTo(bx, bbot); ctx.lineTo(bx + 6, btop);
  ctx.lineTo(bx + bw, btop - 6); ctx.lineTo(bx + bw + 8, bbot);
  ctx.fill();
  // subtle shading
  const fac = ctx.createLinearGradient(bx, 0, bx + bw, 0);
  fac.addColorStop(0, 'rgba(0,0,0,.08)');
  fac.addColorStop(0.4, 'rgba(0,0,0,0)');
  fac.addColorStop(1, 'rgba(0,0,0,.10)');
  ctx.fillStyle = fac;
  ctx.beginPath();
  ctx.moveTo(bx, bbot); ctx.lineTo(bx + 6, btop);
  ctx.lineTo(bx + bw, btop - 6); ctx.lineTo(bx + bw + 8, bbot);
  ctx.fill();
  // roof line
  ctx.strokeStyle = '#8b8578'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(bx + 4, btop); ctx.lineTo(bx + bw + 2, btop - 6); ctx.stroke();

  function win(x, y, w, h, open) {
    ctx.fillStyle = '#42525f';
    ctx.fillRect(x, y, w, h);
    if (open) {
      ctx.fillStyle = '#dfe9ee';
      ctx.fillRect(x + 3, y + 3, w - 6, h * 0.4);
    }
    ctx.strokeStyle = '#cfc9bb'; ctx.lineWidth = 2.5;
    ctx.strokeRect(x, y, w, h);
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
    ctx.stroke();
    // sill
    ctx.fillStyle = '#d9d2c2';
    ctx.fillRect(x - 3, y + h, w + 6, 4);
  }

  // --- top floor: two windows with flower boxes + flag ---
  win(bx + 30, 108, 42, 46, true);
  win(bx + 130, 104, 42, 46, true);
  function flowerBox(x, y, w) {
    ctx.fillStyle = '#6e4a2a';
    ctx.fillRect(x, y, w, 10);
    // red blossoms
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = i % 4 === 3 ? '#d84a4a' : '#c41f2a';
      ctx.beginPath();
      ctx.arc(x + 4 + Math.random() * (w - 8), y - 2 - Math.random() * 5, 2.5 + Math.random() * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#3f7a34';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.ellipse(x + 5 + Math.random() * (w - 10), y - 3, 4, 2, Math.random(), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  flowerBox(bx + 27, 158, 48);
  flowerBox(bx + 127, 154, 48);
  // French flag hanging from left box
  ctx.fillStyle = '#f2f2f0'; ctx.fillRect(bx + 32, 166, 8, 22);
  ctx.fillStyle = '#2b47a3'; ctx.fillRect(bx + 40, 166, 8, 22);
  ctx.fillStyle = '#c41f2a'; ctx.fillRect(bx + 48, 166, 8, 22);

  // --- LE CONSULAT sign (red 3D letters on white) ---
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#c41f2a'; ctx.lineWidth = 3;
  ctx.fillRect(bx + 12, 172, 186, 30);
  ctx.strokeRect(bx + 12, 172, 186, 30);
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const signTxt = 'LE CONSULAT';
  const sx = bx + 105;
  ctx.save();
  // 3D shadow pass then main pass
  ctx.fillStyle = '#7a0f16';
  ctx.fillText(signTxt, sx + 2, 188 + 2);
  ctx.fillStyle = '#c41f2a';
  ctx.fillText(signTxt, sx, 188);
  ctx.restore();

  // --- first floor: windows with small red awnings, logo between ---
  const aw = (x, y, w) => {
    ctx.fillStyle = '#c41f2a';
    ctx.beginPath();
    ctx.moveTo(x, y + 8);
    ctx.quadraticCurveTo(x + w / 2, y - 4, x + w, y + 8);
    ctx.lineTo(x + w, y + 5);
    ctx.quadraticCurveTo(x + w / 2, y - 7, x, y + 5);
    ctx.fill();
  };
  win(bx + 26, 216, 40, 48, false); aw(bx + 20, 210, 52);
  win(bx + 136, 214, 40, 48, false); aw(bx + 130, 208, 52);
  // red & white square logo between windows
  const lg = bx + 92, lgy = 224, ls = 34;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(lg, lgy, ls, ls);
  ctx.strokeStyle = '#c41f2a'; ctx.lineWidth = 3;
  ctx.strokeRect(lg, lgy, ls, ls);
  ctx.fillStyle = '#c41f2a';
  // quartered pattern
  ctx.fillRect(lg + 2, lgy + 2, ls / 2 - 2, ls / 2 - 2);
  ctx.fillRect(lg + ls / 2, lgy + ls / 2, ls / 2 - 1, ls / 2 - 1);
  // little wine glass in center
  ctx.fillStyle = '#f9f9f6';
  ctx.beginPath();
  ctx.moveTo(lg + 12, lgy + 10); ctx.lineTo(lg + 22, lgy + 10);
  ctx.quadraticCurveTo(lg + 22, lgy + 18, lg + 17, lgy + 20);
  ctx.lineTo(lg + 17, lgy + 24); ctx.lineTo(lg + 21, lgy + 26);
  ctx.lineTo(lg + 13, lgy + 26); ctx.lineTo(lg + 17, lgy + 24);
  ctx.lineTo(lg + 17, lgy + 20);
  ctx.quadraticCurveTo(lg + 12, lgy + 18, lg + 12, lgy + 10);
  ctx.fill();
  ctx.fillStyle = '#7a0f16';
  ctx.beginPath();
  ctx.moveTo(lg + 14, lgy + 12); ctx.lineTo(lg + 20, lgy + 12);
  ctx.quadraticCurveTo(lg + 20, lgy + 16, lg + 17, lgy + 17);
  ctx.quadraticCurveTo(lg + 14, lgy + 16, lg + 14, lgy + 12);
  ctx.fill();

  // ---------- big striped awning (teal/red) ----------
  const ax0 = 96, ax1 = 352, aTop = 268, aBot = 316;
  ctx.save();
  // canopy: broad slanted plane
  ctx.beginPath();
  ctx.moveTo(ax0, aBot);
  ctx.lineTo(ax0 + 6, aTop);
  ctx.lineTo(ax1, aTop - 4);
  ctx.lineTo(ax1 + 10, aBot);
  ctx.closePath();
  ctx.clip();
  const stripes = 14, sw = (ax1 - ax0 + 10) / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 ? '#1d7d74' : '#c41f2a';
    ctx.save();
    ctx.translate(ax0 + i * sw, 0);
    ctx.transform(1, 0.006, 0, 1, 0, 0);
    ctx.fillRect(0, aTop - 10, sw + 1, 70);
    ctx.restore();
  }
  // shading on awning
  const awSh = ctx.createLinearGradient(0, aTop, 0, aBot);
  awSh.addColorStop(0, 'rgba(255,255,255,.25)');
  awSh.addColorStop(1, 'rgba(0,0,0,.22)');
  ctx.fillStyle = awSh;
  ctx.fillRect(ax0, aTop - 10, ax1 - ax0 + 10, 70);
  ctx.restore();
  // scalloped valance
  const valY = aBot;
  ctx.beginPath();
  ctx.moveTo(ax0, valY);
  for (let i = 0; i <= stripes; i++) {
    const x = ax0 + i * sw;
    ctx.lineTo(x, valY + 4);
    if (i < stripes) {
      ctx.arc(x + sw / 2, valY + 4, sw / 2, Math.PI, 0, true);
    }
  }
  ctx.lineTo(ax1 + 10, valY);
  ctx.closePath();
  ctx.save(); ctx.clip();
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 ? '#1d7d74' : '#c41f2a';
    ctx.fillRect(ax0 + i * sw, valY, sw + 1, 20);
  }
  ctx.restore();
  // valance text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('RESTAURANT', ax0 + 60, valY + 15);
  ctx.fillText('LE CONSULAT', ax0 + 200, valY + 15);

  // ---------- storefront under awning ----------
  ctx.fillStyle = '#3a2e24';
  ctx.fillRect(bx + 18, 292, 174, 18); // dark interior band behind
  // window glow of interior
  const glow = ctx.createRadialGradient(200, 300, 5, 200, 300, 90);
  glow.addColorStop(0, 'rgba(255,200,120,.8)');
  glow.addColorStop(1, 'rgba(120,80,50,.3)');
  ctx.fillStyle = glow;
  ctx.fillRect(bx + 18, 288, 174, 26);
  // door
  ctx.fillStyle = '#5b4632';
  ctx.fillRect(228, 288, 34, 22);
  ctx.strokeStyle = '#e8dcc0'; ctx.lineWidth = 2;
  ctx.strokeRect(228, 288, 34, 22);

  // ---------- red parasol to the right ----------
  function parasol(cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    // pole
    ctx.strokeStyle = '#8a8a8a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 60); ctx.stroke();
    // canopy
    const sect = 8, sr = r;
    for (let i = 0; i < sect; i++) {
      ctx.fillStyle = i % 2 ? '#ffffff' : '#c41f2a';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      const a0 = -Math.PI / 2 + (i - sect / 2) * (Math.PI / sect);
      const a1 = -Math.PI / 2 + (i + 1 - sect / 2) * (Math.PI / sect);
      ctx.ellipse(0, -4, sr, sr * 0.55, 0, a0, a1);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.lineWidth = 1; ctx.stroke();
    }
    // scallop edges
    ctx.fillStyle = '#a51822';
    for (let i = 0; i < sect; i++) {
      const a = -Math.PI / 2 + (i + 0.5 - sect / 2) * (Math.PI / sect);
      ctx.beginPath();
      ctx.arc(Math.cos(a) * sr, -4 + Math.sin(a) * sr * 0.55, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  parasol(430, 300, 78);

  // ---------- helpers for furniture & people ----------
  function bistroChair(x, y, s, facing) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s * facing, s);
    // wicker back
    ctx.strokeStyle = '#c9a35f'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-9, -2); ctx.quadraticCurveTo(-11, -22, 0, -24);
    ctx.quadraticCurveTo(11, -22, 9, -2);
    ctx.stroke();
    // wicker weave
    ctx.lineWidth = 1.2; ctx.strokeStyle = '#b58e4b';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-9 + i * 2 + 1, -4 - i * 4);
      ctx.quadraticCurveTo(0, -6 - i * 4, 9 - i * 2 - 1, -4 - i * 4);
      ctx.stroke();
    }
    // seat
    ctx.strokeStyle = '#8a6a38'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.stroke();
    // legs
    ctx.beginPath();
    ctx.moveTo(-8, 0); ctx.lineTo(-10, 14);
    ctx.moveTo(8, 0); ctx.lineTo(10, 14);
    ctx.moveTo(-4, 0); ctx.lineTo(-3, 14);
    ctx.stroke();
    ctx.restore();
  }
  function table(x, y, r, cloth) {
    // base shadow
    ctx.fillStyle = 'rgba(0,0,0,.18)';
    ctx.beginPath(); ctx.ellipse(x, y + 20, r + 8, 5, 0, 0, Math.PI * 2); ctx.fill();
    // leg
    ctx.strokeStyle = '#555'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 20); ctx.stroke();
    // top
    ctx.fillStyle = cloth ? '#f7f4ea' : '#9b7448';
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.38, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1.5; ctx.stroke();
  }
  function drink(x, y, c) {
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.fillRect(x - 2.5, y - 7, 5, 7);
    ctx.fillStyle = c;
    ctx.fillRect(x - 2, y - 6, 4, 5);
  }
  function person(x, y, s, shirt, skin, hair) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // body
    ctx.fillStyle = shirt;
    ctx.beginPath();
    ctx.moveTo(-6, 0); ctx.quadraticCurveTo(-8, -16, 0, -18);
    ctx.quadraticCurveTo(8, -16, 6, 0); ctx.closePath(); ctx.fill();
    // head
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.arc(0, -23, 5, 0, Math.PI * 2); ctx.fill();
    // hair
    ctx.fillStyle = hair;
    ctx.beginPath(); ctx.arc(0, -25, 5, Math.PI, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // ---------- outdoor seating scene ----------
  // chairs behind tables (facing viewer)
  const seatY = 372;
  bistroChair(158, seatY - 22, 1, 1);
  bistroChair(196, seatY - 22, 1, 1);
  person(158, seatY - 6, 1, '#e8b93c', '#e9b98c', '#4a3220');
  person(196, seatY - 6, 0.95, '#7f9ec9', '#f0cba5', '#8a5a2b');
  table(177, seatY, 22, true);
  drink(171, seatY - 4, '#a52a2a');
  drink(184, seatY - 4, '#e8c94a');
  // little plate
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(177, seatY - 1, 7, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c0563a'; ctx.beginPath(); ctx.ellipse(177, seatY - 1.5, 4, 2, 0, 0, Math.PI * 2); ctx.fill();

  // foreground couple
  bistroChair(246, seatY + 30, 1.1, -1); // seated facing away-ish
  bistroChair(292, seatY + 28, 1.05, 1);
  person(292, seatY + 52, 1.05, '#d0705f', '#e9b98c', '#2a2a2a');
  table(272, seatY + 34, 20, true);
  drink(272, seatY + 30, '#7a9e4f');
  // standing passer-by looking at menu
  person(120, 420, 1.6, '#6e8f6e', '#d9a06d', '#333');
  ctx.strokeStyle = '#eee'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(120, 410); ctx.lineTo(114, 404); ctx.stroke(); // menu

  // parasol table right
  bistroChair(400, 384, 1, 1);
  bistroChair(458, 382, 1, -1);
  person(400, 388, 1, '#c9c9c9', '#8a5a2b', '#1a1a1a');
  person(458, 386, 0.95, '#8f5f9e', '#f0cba5', '#d9b34a');
  table(430, 386, 22, true);
  drink(424, 382, '#b03a3a');
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(438, 384, 8, 3.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8c94a'; ctx.beginPath(); ctx.ellipse(438, 383.4, 5, 2, 0, 0, Math.PI * 2); ctx.fill();

  // walking figures background left
  person(52, 392, 1.1, '#4a6a8a', '#e9b98c', '#555');
  person(72, 400, 1.0, '#a35f4a', '#8a5a2b', '#222');
  // a distant figure upper street
  person(330, 352, 0.6, '#ccc', '#e9b98c', '#444');

  // ---------- foreground bollards ----------
  [40, 120, 200, 280, 360, 440].forEach((x, i) => {
    const y = 452 + i * 4 + (i > 3 ? 8 : 0);
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,.2)';
    ctx.beginPath(); ctx.ellipse(x, y + 2, 10, 4, 0, 0, Math.PI * 2); ctx.fill();
    const g = ctx.createLinearGradient(x - 7, 0, x + 7, 0);
    g.addColorStop(0, '#b8b0a0'); g.addColorStop(0.5, '#e0dacc'); g.addColorStop(1, '#a39a88');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - 7, y);
    ctx.lineTo(x - 6, y - 18);
    ctx.quadraticCurveTo(x, y - 26, x + 6, y - 18);
    ctx.lineTo(x + 7, y);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c8c0ae';
    ctx.beginPath(); ctx.ellipse(x, y - 18, 6, 3, 0, 0, Math.PI * 2); ctx.fill();
  });

  // foreground walking couple (large, adds life)
  person(500, 478, 2.2, '#e08080', '#f0cba5', '#3a2a1a');
  person(482, 486, 2.1, '#8898c0', '#d9a06d', '#666');

  // soft vignette
  const vg = ctx.createRadialGradient(256, 256, 180, 256, 256, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,.18)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}