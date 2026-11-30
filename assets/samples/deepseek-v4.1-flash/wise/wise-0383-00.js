async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#04090c';
  ctx.fillRect(0, 0, W, H);

  const bg = ctx.createRadialGradient(256, 210, 30, 256, 270, 390);
  bg.addColorStop(0, '#17343d');
  bg.addColorStop(0.38, '#0d2028');
  bg.addColorStop(0.72, '#071319');
  bg.addColorStop(1, '#030608');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft atmospheric top light
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const topGlow = ctx.createRadialGradient(256, -20, 10, 256, 90, 300);
  topGlow.addColorStop(0, 'rgba(170,235,235,0.18)');
  topGlow.addColorStop(0.5, 'rgba(100,190,200,0.06)');
  topGlow.addColorStop(1, 'rgba(80,170,180,0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // Subtle torso / chest silhouette
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(38, 512);
  ctx.bezierCurveTo(42, 430, 62, 340, 104, 272);
  ctx.bezierCurveTo(140, 212, 188, 182, 256, 182);
  ctx.bezierCurveTo(324, 182, 372, 212, 408, 272);
  ctx.bezierCurveTo(450, 340, 470, 430, 474, 512);
  ctx.closePath();
  const torsoGrad = ctx.createLinearGradient(0, 170, 0, 512);
  torsoGrad.addColorStop(0, 'rgba(25,48,52,0.42)');
  torsoGrad.addColorStop(0.55, 'rgba(12,27,31,0.34)');
  torsoGrad.addColorStop(1, 'rgba(4,10,12,0.5)');
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(150,205,205,0.055)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Faint ribcage suggestion
  ctx.save();
  ctx.strokeStyle = 'rgba(170,215,210,0.035)';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const y = 230 + i * 38;
    ctx.beginPath();
    ctx.moveTo(256, 205 + i * 8);
    ctx.bezierCurveTo(205, y - 10, 120, y + 20, 86, y + 80);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(256, 205 + i * 8);
    ctx.bezierCurveTo(307, y - 10, 392, y + 20, 426, y + 80);
    ctx.stroke();
  }
  ctx.restore();

  // Warm glow behind lungs
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const lungGlow = ctx.createRadialGradient(256, 275, 40, 256, 285, 260);
  lungGlow.addColorStop(0, 'rgba(195,45,58,0.22)');
  lungGlow.addColorStop(0.55, 'rgba(195,45,58,0.07)');
  lungGlow.addColorStop(1, 'rgba(195,45,58,0)');
  ctx.fillStyle = lungGlow;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // Lung paths
  const leftPath = new Path2D();
  leftPath.moveTo(242, 156);
  leftPath.bezierCurveTo(226, 136, 198, 124, 168, 127);
  leftPath.bezierCurveTo(136, 131, 112, 155, 103, 190);
  leftPath.bezierCurveTo(95, 222, 97, 255, 104, 289);
  leftPath.bezierCurveTo(111, 323, 121, 355, 134, 384);
  leftPath.bezierCurveTo(145, 409, 165, 428, 190, 430);
  leftPath.bezierCurveTo(215, 432, 233, 413, 240, 383);
  leftPath.bezierCurveTo(248, 349, 250, 318, 250, 287);
  leftPath.bezierCurveTo(250, 255, 249, 225, 247, 199);
  leftPath.bezierCurveTo(245, 180, 245, 166, 242, 156);
  leftPath.closePath();

  const rightPath = new Path2D();
  rightPath.moveTo(270, 156);
  rightPath.bezierCurveTo(286, 136, 314, 124, 344, 127);
  rightPath.bezierCurveTo(376, 131, 400, 155, 409, 190);
  rightPath.bezierCurveTo(417, 222, 415, 255, 408, 289);
  rightPath.bezierCurveTo(401, 323, 391, 355, 378, 384);
  rightPath.bezierCurveTo(367, 409, 347, 428, 322, 430);
  rightPath.bezierCurveTo(297, 432, 279, 413, 272, 383);
  rightPath.bezierCurveTo(264, 349, 262, 318, 262, 287);
  rightPath.bezierCurveTo(262, 255, 263, 225, 265, 199);
  rightPath.bezierCurveTo(267, 180, 267, 166, 270, 156);
  rightPath.closePath();

  const leftGrad = ctx.createLinearGradient(95, 120, 250, 440);
  leftGrad.addColorStop(0, '#d8878d');
  leftGrad.addColorStop(0.18, '#cf6f79');
  leftGrad.addColorStop(0.48, '#b94f5d');
  leftGrad.addColorStop(0.75, '#8d2f3d');
  leftGrad.addColorStop(1, '#55111d');

  const rightGrad = ctx.createLinearGradient(417, 120, 262, 440);
  rightGrad.addColorStop(0, '#d8878d');
  rightGrad.addColorStop(0.18, '#cf6f79');
  rightGrad.addColorStop(0.48, '#b94f5d');
  rightGrad.addColorStop(0.75, '#8d2f3d');
  rightGrad.addColorStop(1, '#55111d');

  // Base lung fills with shadow
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.62)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = leftGrad;
  ctx.fill(leftPath);
  ctx.fillStyle = rightGrad;
  ctx.fill(rightPath);
  ctx.restore();

  function drawVessels(side) {
    let seed = side === 'left' ? 1234567 : 7654321;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    function br(x, y, a, len, w, d) {
      if (d <= 0 || len < 2) return;
      const x2 = x + Math.cos(a) * len;
      const y2 = y + Math.sin(a) * len;
      const mx = x + Math.cos(a + 0.2) * len * 0.55;
      const my = y + Math.sin(a + 0.2) * len * 0.55;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(mx, my, x2, y2);
      ctx.strokeStyle = 'rgba(62,10,20,0.26)';
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(mx, my, x2, y2);
      ctx.strokeStyle = 'rgba(255,190,190,0.07)';
      ctx.lineWidth = Math.max(0.4, w * 0.35);
      ctx.stroke();
      br(x2, y2, a - 0.4 + rnd() * 0.2, len * 0.68, w * 0.66, d - 1);
      br(x2, y2, a + 0.4 - rnd() * 0.2, len * 0.68, w * 0.66, d - 1);
      if (d > 2 && rnd() > 0.6) br(x2, y2, a + 0.05, len * 0.52, w * 0.55, d - 1);
    }
    if (side === 'left') {
      br(238, 205, 2.55, 54, 5.2, 5);
      br(230, 238, 2.1, 44, 3.8, 4);
      br(226, 272, 2.85, 38, 3.2, 4);
      br(218, 306, 2.35, 30, 2.6, 3);
    } else {
      br(274, 205, 0.59, 54, 5.2, 5);
      br(282, 238, 1.04, 44, 3.8, 4);
      br(286, 272, 0.29, 38, 3.2, 4);
      br(294, 306, 0.79, 30, 2.6, 3);
    }
  }

  function drawBronchiTree(side) {
    let seed = side === 'left' ? 98765 : 56789;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    function br(x, y, a, len, w, d) {
      if (d <= 0 || len < 2) return;
      const x2 = x + Math.cos(a) * len;
      const y2 = y + Math.sin(a) * len;
      const mx = x + Math.cos(a + 0.18) * len * 0.55;
      const my = y + Math.sin(a + 0.18) * len * 0.55;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(mx, my, x2, y2);
      ctx.strokeStyle = 'rgba(52,18,23,0.34)';
      ctx.lineWidth = w + 1.4;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.strokeStyle = 'rgba(230,173,165,0.36)';
      ctx.lineWidth = w;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,226,218,0.16)';
      ctx.lineWidth = Math.max(0.5, w * 0.35);
      ctx.stroke();
      br(x2, y2, a - 0.48 + rnd() * 0.18, len * 0.7, w * 0.68, d - 1);
      br(x2, y2, a + 0.48 - rnd() * 0.18, len * 0.7, w * 0.68, d - 1);
    }
    if (side === 'left') {
      br(240, 210, 2.7, 46, 4.2, 4);
      br(234, 245, 2.35, 36, 3.1, 4);
      br(228, 280, 2.9, 32, 2.6, 3);
    } else {
      br(272, 210, 0.45, 46, 4.2, 4);
      br(278, 245, 0.8, 36, 3.1, 4);
      br(284, 280, 0.25, 32, 2.6, 3);
    }
  }

  function paintLung(path, side) {
    ctx.save();
    ctx.clip(path);

    const hx = side === 'left' ? 150 : 362;
    const h = ctx.createRadialGradient(hx, 170, 5, hx, 180, 210);
    h.addColorStop(0, 'rgba(255,225,215,0.42)');
    h.addColorStop(0.35, 'rgba(255,175,170,0.14)');
    h.addColorStop(0.75, 'rgba(255,140,140,0.04)');
    h.addColorStop(1, 'rgba(255,120,120,0)');
    ctx.fillStyle = h;
    ctx.fillRect(0, 0, W, H);

    const vertical = ctx.createLinearGradient(0, 100, 0, 440);
    vertical.addColorStop(0, 'rgba(255,210,200,0.12)');
    vertical.addColorStop(0.5, 'rgba(255,255,255,0)');
    vertical.addColorStop(1, 'rgba(20,0,5,0.22)');
    ctx.fillStyle = vertical;
    ctx.fillRect(0, 0, W, H);

    const mx = side === 'left' ? 245 : 267;
    const medial = ctx.createLinearGradient(mx, 200, mx + (side === 'left' ? -70 : 70), 420);
    medial.addColorStop(0, 'rgba(40,3,10,0.5)');
    medial.addColorStop(0.5, 'rgba(40,3,10,0.15)');
    medial.addColorStop(1, 'rgba(40,3,10,0)');
    ctx.fillStyle = medial;
    ctx.fillRect(0, 0, W, H);

    const lower = ctx.createRadialGradient(side === 'left' ? 180 : 332, 400, 10, side === 'left' ? 180 : 332, 400, 160);
    lower.addColorStop(0, 'rgba(35,0,8,0.38)');
    lower.addColorStop(1, 'rgba(35,0,8,0)');
    ctx.fillStyle = lower;
    ctx.fillRect(0, 0, W, H);

    const hilum = side === 'left'
      ? ctx.createRadialGradient(238, 215, 5, 238, 215, 58)
      : ctx.createRadialGradient(274, 215, 5, 274, 215, 58);
    hilum.addColorStop(0, 'rgba(48,4,12,0.34)');
    hilum.addColorStop(1, 'rgba(48,4,12,0)');
    ctx.fillStyle = hilum;
    ctx.fillRect(0, 0, W, H);

    drawVessels(side);
    drawBronchiTree(side);

    if (side === 'left') {
      ctx.beginPath();
      ctx.moveTo(115, 245);
      ctx.bezierCurveTo(150, 290, 172, 335, 196, 384);
      ctx.strokeStyle = 'rgba(55,5,14,0.38)';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,180,180,0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(400, 246);
      ctx.bezierCurveTo(370, 295, 345, 340, 318, 390);
      ctx.strokeStyle = 'rgba(55,5,14,0.38)';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,180,180,0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(268, 247);
      ctx.bezierCurveTo(310, 243, 357, 245, 400, 252);
      ctx.strokeStyle = 'rgba(55,5,14,0.28)';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,180,180,0.1)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    let s = side === 'left' ? 24680 : 13579;
    const rnd = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    for (let i = 0; i < 700; i++) {
      const x = side === 'left' ? 95 + rnd() * 160 : 260 + rnd() * 160;
      const y = 115 + rnd() * 320;
      const rad = 0.4 + rnd() * 1.2;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,215,210,0.035)' : 'rgba(40,0,8,0.035)';
      ctx.fill();
    }

    ctx.restore();
  }

  paintLung(leftPath, 'left');
  paintLung(rightPath, 'right');

  // Trachea
  const tGrad = ctx.createLinearGradient(230, 0, 282, 0);
  tGrad.addColorStop(0, '#4f2429');
  tGrad.addColorStop(0.2, '#a8666a');
  tGrad.addColorStop(0.48, '#e4b7b0');
  tGrad.addColorStop(0.62, '#dba49e');
  tGrad.addColorStop(0.82, '#925056');
  tGrad.addColorStop(1, '#3b181e');

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(242, 44);
  ctx.quadraticCurveTo(256, 28, 270, 44);
  ctx.bezierCurveTo(272, 76, 273, 112, 271, 148);
  ctx.bezierCurveTo(270, 164, 264, 175, 256, 178);
  ctx.bezierCurveTo(248, 175, 242, 164, 241, 148);
  ctx.bezierCurveTo(239, 112, 240, 76, 242, 44);
  ctx.closePath();
  ctx.fillStyle = tGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(35,8,12,0.7)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(246, 46);
  ctx.bezierCurveTo(244, 85, 245, 130, 248, 158);
  ctx.strokeStyle = 'rgba(255,230,225,0.28)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.stroke();

  for (let y = 56; y < 160; y += 12) {
    const t = (y - 44) / (160 - 44);
    const lx = 242 + t * 4;
    const rx = 270 - t * 4;
    ctx.beginPath();
    ctx.moveTo(lx, y);
    ctx.quadraticCurveTo(256, y + 5, rx, y);
    ctx.strokeStyle = 'rgba(70,25,30,0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(lx + 1, y + 1);
    ctx.quadraticCurveTo(256, y + 6, rx - 1, y + 1);
    ctx.strokeStyle = 'rgba(255,225,220,0.12)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();

  // Main bronchi
  const lb = new Path2D();
  lb.moveTo(254, 173);
  lb.bezierCurveTo(242, 190, 226, 203, 210, 213);
  lb.bezierCurveTo(199, 219, 192, 224, 186, 230);

  const rb = new Path2D();
  rb.moveTo(258, 173);
  rb.bezierCurveTo(270, 190, 286, 203, 302, 213);
  rb.bezierCurveTo(313, 219, 320, 224, 326, 230);

  const lbGrad = ctx.createLinearGradient(256, 176, 185, 230);
  lbGrad.addColorStop(0, '#e0aea8');
  lbGrad.addColorStop(0.5, '#c88682');
  lbGrad.addColorStop(1, '#8c4a50');

  const rbGrad = ctx.createLinearGradient(256, 176, 327, 230);
  rbGrad.addColorStop(0, '#e0aea8');
  rbGrad.addColorStop(0.5, '#c88682');
  rbGrad.addColorStop(1, '#8c4a50');

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.strokeStyle = 'rgba(30,6,10,0.8)';
  ctx.lineWidth = 16;
  ctx.stroke(lb);
  ctx.stroke(rb);

  ctx.strokeStyle = lbGrad;
  ctx.lineWidth = 12;
  ctx.stroke(lb);
  ctx.strokeStyle = rbGrad;
  ctx.stroke(rb);

  ctx.strokeStyle = 'rgba(255,220,215,0.22)';
  ctx.lineWidth = 3;
  ctx.stroke(lb);
  ctx.stroke(rb);

  const junction = ctx.createRadialGradient(253, 172, 2, 256, 176, 12);
  junction.addColorStop(0, '#f0c4bd');
  junction.addColorStop(0.55, '#c98783');
  junction.addColorStop(1, '#7e3c44');
  ctx.beginPath();
  ctx.arc(256, 175, 10, 0, Math.PI * 2);
  ctx.fillStyle = junction;
  ctx.fill();
  ctx.strokeStyle = 'rgba(35,8,12,0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  // Rim lighting on lungs
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.strokeStyle = 'rgba(255,170,170,0.22)';
  ctx.lineWidth = 1.5;
  ctx.shadowColor = 'rgba(255,80,80,0.45)';
  ctx.shadowBlur = 10;
  ctx.stroke(leftPath);
  ctx.stroke(rightPath);
  ctx.restore();

  // Gentle side lighting
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const sideLight = ctx.createLinearGradient(0, 0, W, 0);
  sideLight.addColorStop(0, 'rgba(90,170,180,0.04)');
  sideLight.addColorStop(0.5, 'rgba(0,0,0,0)');
  sideLight.addColorStop(1, 'rgba(90,170,180,0.03)');
  ctx.fillStyle = sideLight;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // Vignette
  const vg = ctx.createRadialGradient(256, 250, 140, 256, 256, 385);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(0.7, 'rgba(0,0,0,0.12)');
  vg.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  // Film grain
  const noise = document.createElement('canvas');
  noise.width = 128;
  noise.height = 128;
  const nctx = noise.getContext('2d');
  const img = nctx.createImageData(128, 128);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = Math.random() * 18;
  }
  nctx.putImageData(img, 0, 0);
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.globalCompositeOperation = 'overlay';
  ctx.drawImage(noise, 0, 0, W, H);
  ctx.restore();

  await new Promise(requestAnimationFrame);
}