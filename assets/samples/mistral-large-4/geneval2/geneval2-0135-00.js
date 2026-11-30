async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const TAU = Math.PI * 2;
  function ell(x, y, rx, ry) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  }
  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function tri(a, b, c) {
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.closePath();
  }

  // ---------------- room ----------------
  let g = ctx.createLinearGradient(0, 0, 0, 344);
  g.addColorStop(0, '#f6e3cb');
  g.addColorStop(1, '#e6c69e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 344);

  // window
  ctx.fillStyle = '#8a5a33';
  rr(30, 22, 116, 126, 4); ctx.fill();
  const sky = ctx.createLinearGradient(0, 28, 0, 142);
  sky.addColorStop(0, '#9fd8f2');
  sky.addColorStop(1, '#e6f6ff');
  ctx.fillStyle = sky;
  ctx.fillRect(38, 30, 100, 110);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ell(60, 55, 14, 7); ctx.fill();
  ell(74, 52, 10, 6); ctx.fill();
  ell(112, 92, 12, 6); ctx.fill();
  ell(122, 89, 8, 5); ctx.fill();
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(86, 30, 6, 110);
  ctx.fillRect(38, 82, 100, 6);
  ctx.fillStyle = '#a5713f';
  rr(24, 148, 128, 10, 3); ctx.fill();

  // framed picture
  ctx.fillStyle = '#7a4a22';
  rr(382, 34, 96, 84, 3); ctx.fill();
  ctx.fillStyle = '#bcd9ee';
  ctx.fillRect(390, 42, 80, 68);
  ctx.fillStyle = '#e9c46a';
  ell(452, 56, 8, 8); ctx.fill();
  ctx.fillStyle = '#7fa06a';
  tri([390, 110], [418, 72], [446, 110]); ctx.fill();
  ctx.fillStyle = '#5d8352';
  tri([420, 110], [448, 78], [470, 110]); ctx.fill();

  // baseboard
  ctx.fillStyle = '#caa06e';
  ctx.fillRect(0, 332, 512, 14);
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.fillRect(0, 332, 512, 3);

  // floor
  g = ctx.createLinearGradient(0, 346, 0, 512);
  g.addColorStop(0, '#b07a45');
  g.addColorStop(1, '#7c5227');
  ctx.fillStyle = g;
  ctx.fillRect(0, 346, 512, 166);

  ctx.strokeStyle = 'rgba(50,28,8,0.28)';
  ctx.lineWidth = 1.5;
  const plankY = [346, 362, 384, 410, 440, 474, 510];
  for (let i = 0; i < plankY.length - 1; i++) {
    ctx.beginPath();
    ctx.moveTo(0, plankY[i]);
    ctx.lineTo(512, plankY[i]);
    ctx.stroke();
  }
  const seamX = [[120, 340], [60, 250, 450], [170, 390], [90, 300], [200, 430], [140, 360], [260, 470]];
  ctx.strokeStyle = 'rgba(50,28,8,0.20)';
  for (let i = 0; i < plankY.length - 1; i++) {
    const y0 = plankY[i], y1 = plankY[i + 1];
    for (const x of seamX[i]) {
      ctx.beginPath();
      ctx.moveTo(x, y0);
      ctx.lineTo(x + 6, y1);
      ctx.stroke();
    }
  }

  // rug
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ell(256, 458, 220, 60); ctx.fill();
  ctx.fillStyle = '#b0402e';
  ell(256, 452, 215, 56); ctx.fill();
  ctx.strokeStyle = '#e8c98f';
  ctx.lineWidth = 5;
  ell(256, 452, 196, 46); ctx.stroke();
  ctx.strokeStyle = 'rgba(232,201,143,0.5)';
  ctx.lineWidth = 2;
  ell(256, 452, 178, 38); ctx.stroke();

  // ---------------- striped chairs ----------------
  function drawChair(cx, baseY, stripe) {
    const w = 108;
    const seatY = baseY - 64;
    const topY = baseY - 188;
    const wood = '#8a5a33';
    const woodDark = '#6b4423';
    const woodLight = '#a5713f';
    const cream = '#f7ecd7';

    ctx.fillStyle = 'rgba(35,18,4,0.22)';
    ell(cx, baseY + 6, w * 0.6, 10);
    ctx.fill();

    // back legs
    ctx.fillStyle = woodDark;
    rr(cx - w / 2 + 14, seatY + 2, 10, baseY - seatY, 4); ctx.fill();
    rr(cx + w / 2 - 24, seatY + 2, 10, baseY - seatY, 4); ctx.fill();

    // backrest frame
    ctx.fillStyle = wood;
    rr(cx - w / 2, topY, w, seatY - topY + 10, 16); ctx.fill();

    // striped backrest cushion
    const ix = cx - w / 2 + 9, iy = topY + 9, iw = w - 18, ih = seatY - topY - 8;
    ctx.save();
    rr(ix, iy, iw, ih, 10);
    ctx.clip();
    ctx.fillStyle = cream;
    ctx.fillRect(ix, iy, iw, ih);
    ctx.fillStyle = stripe;
    for (let x = ix - 14; x < ix + iw + 14; x += 28) {
      ctx.fillRect(x, iy, 14, ih);
    }
    const sh = ctx.createLinearGradient(ix, 0, ix + iw, 0);
    sh.addColorStop(0, 'rgba(0,0,0,0.20)');
    sh.addColorStop(0.3, 'rgba(0,0,0,0)');
    sh.addColorStop(0.7, 'rgba(255,255,255,0.12)');
    sh.addColorStop(1, 'rgba(0,0,0,0.25)');
    ctx.fillStyle = sh;
    ctx.fillRect(ix, iy, iw, ih);
    ctx.restore();
    ctx.strokeStyle = woodDark;
    ctx.lineWidth = 3;
    rr(ix, iy, iw, ih, 10);
    ctx.stroke();

    // arm posts / front legs
    for (const s of [-1, 1]) {
      const ax = cx + s * (w / 2 - 4);
      ctx.fillStyle = wood;
      rr(ax - 6, seatY - 40, 12, baseY - seatY + 42, 5);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.15)';
      ctx.fillRect(ax - 4, seatY - 38, 3, baseY - seatY + 30);
    }

    // striped seat cushion
    ctx.beginPath();
    ctx.moveTo(cx - w / 2 + 2, seatY - 4);
    ctx.lineTo(cx + w / 2 - 2, seatY - 4);
    ctx.lineTo(cx + w / 2 + 8, seatY + 14);
    ctx.lineTo(cx - w / 2 - 8, seatY + 14);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = cream;
    ctx.fillRect(cx - w / 2 - 8, seatY - 6, w + 16, 24);
    ctx.fillStyle = stripe;
    for (let y = seatY - 6; y < seatY + 18; y += 14) {
      ctx.fillRect(cx - w / 2 - 8, y, w + 16, 7);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(cx - w / 2 - 8, seatY + 6, w + 16, 12);
    ctx.restore();

    // seat front edge
    ctx.fillStyle = wood;
    rr(cx - w / 2 - 8, seatY + 12, w + 16, 10, 4); ctx.fill();
    ctx.fillStyle = woodLight;
    ctx.fillRect(cx - w / 2 - 8, seatY + 12, w + 16, 3);

    // armrest caps
    for (const s of [-1, 1]) {
      const ax = cx + s * (w / 2 - 4);
      ctx.fillStyle = woodLight;
      rr(ax - 11, seatY - 52, 22, 14, 7); ctx.fill();
      ctx.strokeStyle = woodDark;
      ctx.lineWidth = 1.5;
      rr(ax - 11, seatY - 52, 22, 14, 7); ctx.stroke();
    }
  }

  drawChair(104, 352, '#c94f3d');
  drawChair(408, 352, '#3f5d9e');
  drawChair(256, 352, '#2f8f83');

  // ---------------- lion ----------------
  function drawLion(cx, gy) {
    const furLight = '#e6b25c';
    const furDark = '#b57e2c';

    ctx.fillStyle = 'rgba(30,15,0,0.28)';
    ell(cx, gy + 5, 102, 13);
    ctx.fill();

    // tail
    ctx.strokeStyle = furDark;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + 58, gy - 40);
    ctx.bezierCurveTo(cx + 104, gy - 34, cx + 122, gy - 12, cx + 98, gy - 4);
    ctx.stroke();
    ctx.fillStyle = '#59370f';
    ell(cx + 96, gy - 4, 12, 9); ctx.fill();
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU;
      tri(
        [cx + 96 + Math.cos(a) * 10, gy - 4 + Math.sin(a) * 8],
        [cx + 96 + Math.cos(a + 0.4) * 10, gy - 4 + Math.sin(a + 0.4) * 8],
        [cx + 96 + Math.cos(a + 0.2) * 17, gy - 4 + Math.sin(a + 0.2) * 14]
      );
      ctx.fill();
    }

    // body
    const bodyG = ctx.createLinearGradient(0, gy - 150, 0, gy);
    bodyG.addColorStop(0, furLight);
    bodyG.addColorStop(1, furDark);
    ctx.fillStyle = bodyG;
    ell(cx, gy - 42, 80, 56); ctx.fill();   // haunches
    ell(cx, gy - 98, 55, 52); ctx.fill();   // shoulders

    // hind paw
    ctx.fillStyle = furDark;
    ell(cx - 66, gy - 9, 26, 12); ctx.fill();
    ctx.strokeStyle = 'rgba(90,55,15,0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cx - 72, gy - 16); ctx.lineTo(cx - 72, gy - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 62, gy - 17); ctx.lineTo(cx - 62, gy - 4); ctx.stroke();

    // chest fluff
    ctx.fillStyle = '#eec684';
    ell(cx, gy - 100, 33, 38); ctx.fill();

    // front legs
    ctx.fillStyle = bodyG;
    rr(cx - 27, gy - 110, 21, 104, 10); ctx.fill();
    rr(cx + 6, gy - 110, 21, 104, 10); ctx.fill();
    ctx.fillStyle = furLight;
    ell(cx - 16, gy - 7, 18, 10); ctx.fill();
    ell(cx + 16, gy - 7, 18, 10); ctx.fill();
    ctx.strokeStyle = 'rgba(90,55,15,0.65)';
    ctx.lineWidth = 1.6;
    for (const s of [-1, 1]) {
      for (const dx of [-5, 5]) {
        ctx.beginPath();
        ctx.moveTo(cx + s * 16 + dx, gy - 13);
        ctx.lineTo(cx + s * 16 + dx, gy - 2);
        ctx.stroke();
      }
    }

    // mane
    const hx = cx, hy = gy - 172;
    const maneG = ctx.createRadialGradient(hx, hy, 18, hx, hy, 72);
    maneG.addColorStop(0, '#b57f2c');
    maneG.addColorStop(0.7, '#8a5a1c');
    maneG.addColorStop(1, '#5f3a0e');
    ctx.fillStyle = maneG;
    ctx.beginPath();
    const spikes = 16;
    for (let i = 0; i <= spikes * 2; i++) {
      const a = (i / (spikes * 2)) * TAU - Math.PI / 2;
      const r = (i % 2 === 0) ? 67 : 51;
      const x = hx + Math.cos(a) * r;
      const y = hy + Math.sin(a) * r * 1.04;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7c4e15';
    ell(hx, hy, 50, 48); ctx.fill();

    // ears
    for (const s of [-1, 1]) {
      const ex = hx + s * 27, ey = hy - 29;
      ctx.fillStyle = '#c98f3a';
      ell(ex, ey, 13, 12); ctx.fill();
      ctx.fillStyle = '#5f3a0e';
      ell(ex, ey + 2, 7, 6); ctx.fill();
    }

    // head
    const faceG = ctx.createRadialGradient(hx - 10, hy - 12, 6, hx, hy, 46);
    faceG.addColorStop(0, '#eeb968');
    faceG.addColorStop(1, '#cf9438');
    ctx.fillStyle = faceG;
    ell(hx, hy, 40, 37); ctx.fill();

    // cheek tufts
    ctx.fillStyle = '#d69f45';
    tri([hx - 37, hy + 4], [hx - 47, hy + 12], [hx - 37, hy + 18]); ctx.fill();
    tri([hx + 37, hy + 4], [hx + 47, hy + 12], [hx + 37, hy + 18]); ctx.fill();

    // eyes
    for (const s of [-1, 1]) {
      const ex = hx + s * 15, ey = hy - 5;
      ctx.fillStyle = '#f7ecd2';
      ell(ex, ey, 7.5, 6.5); ctx.fill();
      ctx.fillStyle = '#c47a16';
      ell(ex, ey, 5.2, 5); ctx.fill();
      ctx.fillStyle = '#26180a';
      ell(ex, ey + 0.5, 2.6, 3.1); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ell(ex - 1.4, ey - 1.6, 1.3, 1.3); ctx.fill();
      ctx.strokeStyle = 'rgba(70,42,12,0.8)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(ex, ey - 1, 7.4, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }

    // muzzle
    ctx.fillStyle = '#f2d8a6';
    ell(hx, hy + 15, 21, 15); ctx.fill();

    // nose
    ctx.fillStyle = '#38281a';
    ctx.beginPath();
    ctx.moveTo(hx - 8, hy + 7);
    ctx.quadraticCurveTo(hx, hy + 3, hx + 8, hy + 7);
    ctx.quadraticCurveTo(hx + 7, hy + 14, hx, hy + 15);
    ctx.quadraticCurveTo(hx - 7, hy + 14, hx - 8, hy + 7);
    ctx.fill();

    // mouth
    ctx.strokeStyle = '#4a3520';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx, hy + 15);
    ctx.lineTo(hx, hy + 20);
    ctx.moveTo(hx, hy + 20);
    ctx.quadraticCurveTo(hx - 2, hy + 25, hx - 8, hy + 23);
    ctx.moveTo(hx, hy + 20);
    ctx.quadraticCurveTo(hx + 2, hy + 25, hx + 8, hy + 23);
    ctx.stroke();

    // whiskers
    ctx.strokeStyle = 'rgba(80,50,20,0.55)';
    ctx.lineWidth = 1;
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(hx + s * 17, hy + 11 + i * 4);
        ctx.quadraticCurveTo(hx + s * 28, hy + 10 + i * 4, hx + s * 39, hy + 7 + i * 5);
        ctx.stroke();
      }
    }

    // forehead markings
    ctx.strokeStyle = 'rgba(120,70,20,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx - 5, hy - 26); ctx.lineTo(hx - 3, hy - 18);
    ctx.moveTo(hx + 5, hy - 26); ctx.lineTo(hx + 3, hy - 18);
    ctx.stroke();
  }

  drawLion(256, 494);

  // ---------------- lighting ----------------
  g = ctx.createRadialGradient(256, 220, 60, 256, 256, 420);
  g.addColorStop(0, 'rgba(255,244,214,0.20)');
  g.addColorStop(1, 'rgba(255,244,214,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  g = ctx.createRadialGradient(256, 256, 200, 256, 256, 380);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(40,20,5,0.22)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
}