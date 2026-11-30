async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.cssText = 'display:block;width:512px;height:512px;';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const TAU = Math.PI * 2;
  let seed = 987654321;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Soft, low-resolution backdrop that is scaled up and blurred.
  const bg = document.createElement('canvas');
  bg.width = 128;
  bg.height = 128;
  const b = bg.getContext('2d');
  let sky = b.createLinearGradient(0, 0, 0, 128);
  sky.addColorStop(0, '#d8efc0');
  sky.addColorStop(0.45, '#a9d58b');
  sky.addColorStop(1, '#6fae5c');
  b.fillStyle = sky;
  b.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 120; i++) {
    b.save();
    b.translate(rand() * 128, rand() * 128);
    b.rotate(rand() * TAU);
    const rx = 8 + rand() * 24;
    const ry = 3 + rand() * 9;
    const hue = 82 + rand() * 55;
    const light = 28 + rand() * 28;
    b.fillStyle = `hsla(${hue},58%,${light}%,${0.35 + rand() * 0.45})`;
    b.beginPath();
    b.ellipse(0, 0, rx, ry, 0, 0, TAU);
    b.fill();
    b.strokeStyle = `hsla(${hue + 18},60%,${light - 12}%,0.25)`;
    b.lineWidth = 0.7;
    b.beginPath();
    b.moveTo(-rx * 0.8, 0);
    b.lineTo(rx * 0.8, 0);
    b.stroke();
    b.restore();
  }
  const bloomColors = ['#fff7ad', '#ffd166', '#f7b7d2', '#ffffff', '#e6d4ff', '#ff9f1c'];
  for (let i = 0; i < 42; i++) {
    const x = rand() * 128;
    const y = rand() * 128;
    const r = 2.5 + rand() * 8;
    b.globalAlpha = 0.22 + rand() * 0.45;
    b.fillStyle = bloomColors[i % bloomColors.length];
    b.beginPath();
    b.arc(x, y, r, 0, TAU);
    b.fill();
    b.globalAlpha = 0.12 + rand() * 0.2;
    b.beginPath();
    b.arc(x + (rand() - 0.5) * 5, y + (rand() - 0.5) * 5, r * 1.8, 0, TAU);
    b.fill();
  }
  b.globalAlpha = 1;
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  if ('filter' in ctx) ctx.filter = 'blur(7px)';
  ctx.drawImage(bg, 0, 0, 512, 512);
  ctx.restore();

  const vignette = ctx.createRadialGradient(256, 240, 120, 256, 256, 360);
  vignette.addColorStop(0, 'rgba(255,255,255,0)');
  vignette.addColorStop(1, 'rgba(20,50,20,0.28)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  // Distant stems, slightly softened.
  ctx.save();
  if ('filter' in ctx) ctx.filter = 'blur(2.5px)';
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const x0 = rand() * 512;
    ctx.strokeStyle = `hsla(${95 + rand() * 35},45%,${25 + rand() * 18}%,${0.35 + rand() * 0.3})`;
    ctx.lineWidth = 3 + rand() * 7;
    ctx.beginPath();
    ctx.moveTo(x0, 512);
    ctx.bezierCurveTo(x0 + (rand() - 0.5) * 160, 380, x0 + (rand() - 0.5) * 220, 250, x0 + (rand() - 0.5) * 300, 90);
    ctx.stroke();
  }
  ctx.restore();

  // Flower stem and leaves.
  const stemGrad = ctx.createLinearGradient(300, 512, 350, 330);
  stemGrad.addColorStop(0, '#245c27');
  stemGrad.addColorStop(1, '#4c9a3f');
  ctx.strokeStyle = stemGrad;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(338, 512);
  ctx.bezierCurveTo(318, 455, 352, 410, 336, 356);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(333, 430);
  ctx.bezierCurveTo(300, 420, 282, 438, 270, 470);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(338, 405);
  ctx.bezierCurveTo(375, 390, 392, 405, 405, 438);
  ctx.stroke();

  function leaf(x, y, angle, len, wid, c1, c2) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(0, 0, len, 0);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.25, -wid, len * 0.75, -wid * 0.8, len, 0);
    ctx.bezierCurveTo(len * 0.75, wid * 0.8, len * 0.25, wid, 0, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,70,25,0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(4, 0);
    ctx.lineTo(len * 0.92, 0);
    ctx.stroke();
    ctx.restore();
  }
  leaf(318, 455, -2.45, 82, 24, '#2f7d32', '#63b14f');
  leaf(346, 420, -0.45, 88, 25, '#37913a', '#79c25d');
  leaf(330, 492, -2.8, 70, 20, '#2a7030', '#5aa848');

  // Vibrant yellow flower.
  const FC = { x: 338, y: 356 };
  function drawFlower(cx, cy, R) {
    ctx.save();
    ctx.translate(cx, cy);
    const petal = (angle, len, wid, light) => {
      ctx.save();
      ctx.rotate(angle);
      const g = ctx.createLinearGradient(0, 0, 0, -len);
      g.addColorStop(0, '#fff9a6');
      g.addColorStop(0.35, `hsl(50,100%,${light}%)`);
      g.addColorStop(1, '#f39c12');
      ctx.fillStyle = g;
      ctx.strokeStyle = 'rgba(176,105,0,0.42)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(wid, -len * 0.18, wid * 1.15, -len * 0.62, 0, -len);
      ctx.bezierCurveTo(-wid * 1.15, -len * 0.62, -wid, -len * 0.18, 0, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,220,0.35)';
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.quadraticCurveTo(wid * 0.18, -len * 0.5, 0, -len * 0.9);
      ctx.stroke();
      ctx.restore();
    };
    for (let i = 0; i < 18; i++) petal((i / 18) * TAU + 0.08, R * 1.18, R * 0.30, 58);
    for (let i = 0; i < 14; i++) petal((i / 14) * TAU + 0.23, R * 0.92, R * 0.26, 66);
    for (let i = 0; i < 10; i++) petal((i / 10) * TAU + 0.5, R * 0.62, R * 0.20, 74);
    const disk = ctx.createRadialGradient(-8, -8, 3, 0, 0, R * 0.34);
    disk.addColorStop(0, '#c9822e');
    disk.addColorStop(0.55, '#8a4b12');
    disk.addColorStop(1, '#4c2a08');
    ctx.fillStyle = disk;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.34, 0, TAU);
    ctx.fill();
    for (let i = 0; i < 90; i++) {
      const a = rand() * TAU;
      const r = 4 + rand() * R * 0.28;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      ctx.fillStyle = rand() > 0.5 ? '#5b3208' : '#ffd54a';
      ctx.beginPath();
      ctx.arc(x, y, 1 + rand() * 1.7, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,244,170,0.55)';
    ctx.beginPath();
    ctx.arc(-R * 0.12, -R * 0.14, R * 0.12, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  drawFlower(FC.x, FC.y, 86);

  // Butterfly shadow on petals.
  ctx.save();
  if ('filter' in ctx) ctx.filter = 'blur(5px)';
  ctx.fillStyle = 'rgba(0,0,0,0.20)';
  ctx.beginPath();
  ctx.ellipse(318, 338, 96, 30, -0.18, 0, TAU);
  ctx.fill();
  ctx.restore();

  const O = { x: 282, y: 196 };
  function wingPaths() {
    const fw = new Path2D();
    fw.moveTo(0, -8);
    fw.bezierCurveTo(55, -70, 120, -115, 190, -105);
    fw.bezierCurveTo(235, -95, 245, -55, 215, -25);
    fw.bezierCurveTo(180, 5, 120, 25, 65, 35);
    fw.bezierCurveTo(30, 42, 8, 25, 0, -8);
    fw.closePath();
    const hw = new Path2D();
    hw.moveTo(0, 18);
    hw.bezierCurveTo(55, 25, 115, 55, 160, 100);
    hw.bezierCurveTo(190, 125, 220, 160, 205, 205);
    hw.bezierCurveTo(190, 190, 175, 175, 160, 165);
    hw.bezierCurveTo(120, 185, 60, 170, 25, 125);
    hw.bezierCurveTo(5, 95, 0, 55, 0, 18);
    hw.closePath();
    return { fw, hw };
  }
  function drawSide(side) {
    const { fw, hw } = wingPaths();
    ctx.save();
    ctx.translate(O.x, O.y);
    ctx.rotate(side * -0.035);
    ctx.scale(side * 0.88, 0.88);

    const base = (path) => {
      const g = ctx.createLinearGradient(0, -120, 220, 200);
      g.addColorStop(0, '#17171b');
      g.addColorStop(0.45, '#050506');
      g.addColorStop(1, '#000000');
      ctx.fillStyle = g;
      ctx.fill(path);
    };
    const clipDecor = (path, kind) => {
      ctx.save();
      ctx.clip(path);
      // iridescent blue field, strongest on the hindwing tail.
      if (kind === 'hw') {
        ctx.globalCompositeOperation = 'screen';
        const blue = ctx.createRadialGradient(125, 118, 8, 125, 118, 105);
        blue.addColorStop(0, 'rgba(80,170,255,0.85)');
        blue.addColorStop(0.35, 'rgba(35,110,235,0.45)');
        blue.addColorStop(1, 'rgba(0,40,120,0)');
        ctx.fillStyle = blue;
        ctx.fillRect(-20, -20, 260, 250);
        ctx.globalCompositeOperation = 'source-over';
      } else {
        ctx.globalCompositeOperation = 'screen';
        const blue = ctx.createRadialGradient(170, -70, 5, 170, -70, 90);
        blue.addColorStop(0, 'rgba(70,140,255,0.28)');
        blue.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = blue;
        ctx.fillRect(-20, -140, 280, 200);
        ctx.globalCompositeOperation = 'source-over';
      }
      // veins
      ctx.strokeStyle = 'rgba(48,48,55,0.85)';
      ctx.lineWidth = 1.15;
      const veins = kind === 'fw'
        ? [[190, -100], [205, -65], [180, -20], [130, 15], [75, 32]]
        : [[160, 100], [205, 190], [150, 160], [80, 165], [25, 125], [5, 70]];
      for (const [x, y] of veins) {
        ctx.beginPath();
        ctx.moveTo(4, kind === 'fw' ? -5 : 20);
        ctx.quadraticCurveTo((x * 0.45), (y * 0.45), x, y);
        ctx.stroke();
      }
      // fine scale texture
      for (let i = 0; i < 260; i++) {
        const x = rand() * 235 - 10;
        const y = kind === 'fw' ? -130 + rand() * 165 : rand() * 210 + 10;
        const a = rand() * TAU;
        const l = 2 + rand() * 5;
        ctx.strokeStyle = rand() > 0.72 ? `rgba(255,255,255,${0.035 + rand() * 0.05})` : `rgba(120,140,255,${0.02 + rand() * 0.035})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
        ctx.stroke();
      }
      // white/cream marginal spots
      const spots = kind === 'fw'
        ? [[188, -88, 7], [164, -104, 6], [132, -112, 6], [98, -113, 5.5], [64, -104, 5], [205, -48, 6], [176, -18, 5], [130, 8, 4.5]]
        : [[158, 112, 7], [132, 146, 6.5], [96, 168, 6], [58, 162, 5.5], [26, 132, 5], [190, 178, 6], [168, 154, 5], [118, 184, 5]];
      for (const [x, y, r] of spots) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rand() * 0.8 - 0.4);
        const wg = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 1, 0, 0, r);
        wg.addColorStop(0, '#ffffff');
        wg.addColorStop(0.65, '#f2eedd');
        wg.addColorStop(1, '#cfc7b4');
        ctx.fillStyle = wg;
        ctx.strokeStyle = 'rgba(0,0,0,0.38)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, r, r * 0.72, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      // dark lunules inside some pale spots
      if (kind === 'hw') {
        ctx.fillStyle = 'rgba(0,0,0,0.55)';
        for (const [x, y, r] of [[158, 112, 3], [96, 168, 2.7], [190, 178, 2.6]]) {
          ctx.beginPath();
          ctx.arc(x, y, r, 0, TAU);
          ctx.fill();
        }
      }
      ctx.restore();
    };
    base(hw);
    clipDecor(hw, 'hw');
    ctx.strokeStyle = 'rgba(235,235,240,0.28)';
    ctx.lineWidth = 1.4;
    ctx.stroke(hw);
    base(fw);
    clipDecor(fw, 'fw');
    ctx.strokeStyle = 'rgba(245,245,250,0.32)';
    ctx.lineWidth = 1.5;
    ctx.stroke(fw);
    // crisp dark edge
    ctx.strokeStyle = 'rgba(0,0,0,0.75)';
    ctx.lineWidth = 0.8;
    ctx.stroke(hw);
    ctx.stroke(fw);
    ctx.restore();
  }
  drawSide(1);
  drawSide(-1);

  // Legs gripping the flower.
  ctx.strokeStyle = 'rgba(8,8,10,0.92)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  const legTargets = [
    [O.x - 8, O.y + 34, O.x - 34, O.y + 126],
    [O.x - 2, O.y + 48, O.x + 18, O.y + 138],
    [O.x + 6, O.y + 58, O.x + 58, O.y + 132],
    [O.x + 12, O.y + 40, O.x + 72, O.y + 112],
    [O.x + 4, O.y + 62, O.x + 42, O.y + 146],
    [O.x - 12, O.y + 52, O.x - 58, O.y + 116]
  ];
  for (const [x1, y1, x2, y2] of legTargets) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2 + 8, (y1 + y2) / 2 - 8, x2, y2);
    ctx.stroke();
  }

  // Body, head, eyes, antennae.
  const bodyGrad = ctx.createLinearGradient(O.x - 12, O.y - 40, O.x + 14, O.y + 105);
  bodyGrad.addColorStop(0, '#26262b');
  bodyGrad.addColorStop(0.5, '#050506');
  bodyGrad.addColorStop(1, '#000000');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(O.x, O.y + 18);
  ctx.bezierCurveTo(O.x - 10, O.y + 45, O.x - 8, O.y + 82, O.x + 2, O.y + 108);
  ctx.bezierCurveTo(O.x + 9, O.y + 82, O.x + 11, O.y + 45, O.x, O.y + 18);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(O.x, O.y + 2, 13, 24, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(O.x, O.y - 28, 10, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(245,245,250,0.9)';
  for (let i = 0; i < 9; i++) {
    const y = O.y + 12 + i * 10;
    ctx.beginPath();
    ctx.arc(O.x + (i % 2 ? -1 : 1) * (3 + i * 0.35), y, 1.4 + rand(), 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(O.x - 4, O.y - 31, 3.2, 0, TAU);
  ctx.arc(O.x + 4, O.y - 31, 3.2, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.beginPath();
  ctx.arc(O.x - 5, O.y - 32, 1, 0, TAU);
  ctx.arc(O.x + 3, O.y - 32, 1, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#101013';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(O.x + s * 4, O.y - 36);
    ctx.bezierCurveTo(O.x + s * 18, O.y - 58, O.x + s * 30, O.y - 72, O.x + s * 42, O.y - 86);
    ctx.stroke();
    ctx.fillStyle = '#101013';
    ctx.beginPath();
    ctx.ellipse(O.x + s * 43, O.y - 88, 3.2, 5, s * 0.5, 0, TAU);
    ctx.fill();
  }

  // Gentle highlight over the whole scene.
  const sheen = ctx.createLinearGradient(0, 0, 512, 512);
  sheen.addColorStop(0, 'rgba(255,255,255,0.10)');
  sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.10)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 512, 512);
  return canvas;
}