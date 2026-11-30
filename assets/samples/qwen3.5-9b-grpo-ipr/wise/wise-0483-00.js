async function render(stage) {
  const W = 512;
  const H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  let seed = 739214;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rr = (a, b) => a + rand() * (b - a);

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 255);
  sky.addColorStop(0, '#7d9ba9');
  sky.addColorStop(.34, '#b2b9b2');
  sky.addColorStop(.64, '#d3c6a7');
  sky.addColorStop(1, '#d3ad70');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Subtle cloudy strata
  for (let i = 0; i < 22; i++) {
    const y = rr(18, 185);
    const x = rr(-50, 440);
    const w = rr(90, 250);
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, 'rgba(74,91,101,0)');
    g.addColorStop(.45, `rgba(75,94,102,${rr(.025, .08)})`);
    g.addColorStop(1, 'rgba(242,225,190,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y, w / 2, rr(7, 20), 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // distant atmospheric horizon haze
  const horizonGlow = ctx.createLinearGradient(0, 150, 0, 270);
  horizonGlow.addColorStop(0, 'rgba(235,215,174,0)');
  horizonGlow.addColorStop(1, 'rgba(226,190,120,.42)');
  ctx.fillStyle = horizonGlow;
  ctx.fillRect(0, 130, W, 145);

  // distant tree line
  for (let x = -8; x < 525; ) {
    const treeW = rr(8, 22);
    const treeH = rr(14, 42);
    const base = rr(220, 245);
    ctx.fillStyle = rand() > .45 ? '#59674b' : '#68704d';
    ctx.globalAlpha = rr(.55, .85);
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x + treeW * .5, base - treeH);
    ctx.lineTo(x + treeW, base);
    ctx.fill();
    x += treeW + rr(2, 8);
  }
  ctx.globalAlpha = 1;

  // Field base
  const field = ctx.createLinearGradient(0, 220, 0, 512);
  field.addColorStop(0, '#b99450');
  field.addColorStop(.27, '#bf954c');
  field.addColorStop(.65, '#b97b31');
  field.addColorStop(1, '#9e5726');
  ctx.fillStyle = field;
  ctx.fillRect(0, 219, W, 293);

  // distant grass texture
  for (let i = 0; i < 900; i++) {
    const y = rr(221, 306);
    const perspective = (y - 220) / 84;
    const x = rr(0, W);
    const len = rr(2, 7 + perspective * 10);
    ctx.strokeStyle = rand() < .5 ? 'rgba(111,83,41,.25)' : 'rgba(222,181,93,.22)';
    ctx.lineWidth = rr(.3, 1.1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rr(-3, 3), y - len);
    ctx.stroke();
  }

  // Far furrows
  ctx.strokeStyle = 'rgba(104,72,38,.25)';
  ctx.lineWidth = 1;
  for (let i = -4; i < 9; i++) {
    ctx.beginPath();
    ctx.moveTo(256 + i * 20, 228);
    ctx.lineTo(256 + i * 80, 512);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(220,173,84,.18)';
  for (let i = -3; i < 10; i++) {
    ctx.beginPath();
    ctx.moveTo(256 + i * 24, 227);
    ctx.lineTo(256 + i * 88, 512);
    ctx.stroke();
  }

  // distant wheat rows
  for (let row = 0; row < 18; row++) {
    const baseY = 235 + row * row * .58;
    const depth = (baseY - 220) / 100;
    for (let i = 0; i < 16; i++) {
      const x = rr(-15, 530);
      const lean = rr(-7, 7) + (x - 256) * .004;
      const h = rr(8, 25 + depth * 27);
      ctx.strokeStyle = `rgba(${137 + depth * 25},${98 + depth * 25},${43 + depth * 17},${.32 + depth * .24})`;
      ctx.lineWidth = rr(.35, 1);
      ctx.beginPath();
      ctx.moveTo(x, baseY + h);
      ctx.lineTo(x + lean, baseY);
      ctx.stroke();
    }
  }

  // broad path winding through field
  ctx.beginPath();
  ctx.moveTo(246, 219);
  ctx.bezierCurveTo(266, 270, 195, 325, 235, 512);
  ctx.lineTo(313, 512);
  ctx.bezierCurveTo(281, 383, 332, 282, 273, 219);
  ctx.closePath();
  const pathGrad = ctx.createLinearGradient(230, 240, 270, 512);
  pathGrad.addColorStop(0, '#c89c55');
  pathGrad.addColorStop(.45, '#d0a25a');
  pathGrad.addColorStop(1, '#c18742');
  ctx.fillStyle = pathGrad;
  ctx.globalAlpha = .66;
  ctx.fill();
  ctx.globalAlpha = 1;

  // Wheat stalks
  for (let i = 0; i < 1600; i++) {
    const y = rr(250, 512);
    const depth = (y - 250) / 262;
    const leftBound = Math.max(0, 250 - (y - 250) * .42);
    const rightBound = Math.min(512, 265 + (y - 250) * .43);
    const x = rr(leftBound, rightBound);
    const size = .7 + depth * 2.8;
    const lean = rr(-5, 5) * (0.5 + depth);
    const front = Math.min(1, (x - 256) / 256);
    const hue = rand() < .12 ? [203, 157, 66] : rand() < .35 ? [195, 127, 44] : [157, 101, 37];
    ctx.strokeStyle = `rgba(${hue[0]},${hue[1]},${hue[2]},${.54 + depth * .43})`;
    ctx.lineWidth = Math.max(.35, size * rr(.6, 1.3));
    ctx.beginPath();
    ctx.moveTo(x + rr(-1, 1), y);
    ctx.quadraticCurveTo(x + rr(-2, 2), y - size * 5, x + lean, y - size * rr(8, 22));
    ctx.stroke();

    if (depth > .16 && rand() < .72) {
      const sy = y - size * rr(8, 21);
      for (let j = 0; j < rr(2, 5); j++) {
        const a = j / 4 * Math.PI * 2;
        const rad = size * rr(3.5, 7);
        ctx.fillStyle = `rgba(${hue[0] * .75},${hue[1] * .75},${hue[2] * .7},.7)`;
        ctx.beginPath();
        ctx.ellipse(x + Math.cos(a) * rad, sy + Math.sin(a) * rad, size * rr(1.2, 2.4), size * rr(.7, 1.4), a, 0, Math.PI * 2);
        ctx.fill();
      }
      if (rand() < .45) {
        ctx.fillStyle = 'rgba(108,74,35,.55)';
        ctx.beginPath();
        ctx.arc(x + lean * .3, sy, size * .3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // foreground golden grass blades
  for (let i = 0; i < 310; i++) {
    const x = rr(0, 512);
    const y = rr(430, 530);
    const h = rr(12, 42);
    ctx.strokeStyle = rand() < .6 ? 'rgba(91,56,27,.48)' : 'rgba(215,157,68,.5)';
    ctx.lineWidth = rr(.5, 1.3);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rr(-5, 5), y - h * .55, x + rr(-9, 9), y - h);
    ctx.stroke();
  }

  // Warm sunlight veil
  const sun = ctx.createRadialGradient(393, 123, 5, 393, 123, 230);
  sun.addColorStop(0, 'rgba(255,224,157,.17)');
  sun.addColorStop(.45, 'rgba(255,209,128,.055)');
  sun.addColorStop(1, 'rgba(255,207,120,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, W, H);

  // Vignette
  const vignette = ctx.createRadialGradient(256, 260, 180, 256, 260, 420);
  vignette.addColorStop(.48, 'rgba(45,27,14,0)');
  vignette.addColorStop(1, 'rgba(39,22,13,.34)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // Fine film grain
  const image = ctx.getImageData(0, 0, W * 2, H * 2);
  for (let i = 0; i < image.data.length; i += 16) {
    const n = (rand() - .5) * 5;
    image.data[i] = Math.max(0, Math.min(255, image.data[i] + n));
    image.data[i + 1] = Math.max(0, Math.min(255, image.data[i + 1] + n));
    image.data[i + 2] = Math.max(0, Math.min(255, image.data[i + 2] + n));
  }
  ctx.putImageData(image, 0, 0);
}