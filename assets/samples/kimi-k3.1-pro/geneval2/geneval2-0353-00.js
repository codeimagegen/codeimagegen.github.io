async function render(stage) {
  const canvas = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  canvas.setAttribute('aria-label', 'Seven brown teddy bears on the left and four glossy pink cars on the right');
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const TAU = Math.PI * 2;

  function randomSource(seed) {
    let n = seed >>> 0;
    return () => {
      n = (n * 1664525 + 1013904223) >>> 0;
      return n / 4294967296;
    };
  }

  function tint(hex, amount) {
    const n = parseInt(hex.slice(1), 16);
    const target = amount < 0 ? 0 : 255;
    const p = Math.abs(amount);
    const r = Math.round(((n >> 16) & 255) * (1 - p) + target * p);
    const g = Math.round(((n >> 8) & 255) * (1 - p) + target * p);
    const b = Math.round((n & 255) * (1 - p) + target * p);
    return `rgb(${r},${g},${b})`;
  }

  function ellipse(x, y, rx, ry, fill, stroke, width = 1, rotation = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rotation, 0, TAU);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // Warm playroom wall.
  let g = ctx.createLinearGradient(0, 0, 0, 270);
  g.addColorStop(0, '#f8f2ec');
  g.addColorStop(0.65, '#eee3da');
  g.addColorStop(1, '#e2d3c8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 270);

  g = ctx.createRadialGradient(70, 35, 5, 90, 70, 390);
  g.addColorStop(0, 'rgba(255,255,245,.8)');
  g.addColorStop(0.5, 'rgba(255,248,232,.2)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 300);

  const wallRandom = randomSource(21);
  for (let i = 0; i < 650; i++) {
    const a = wallRandom() * 0.025;
    ctx.fillStyle = wallRandom() > 0.5 ? `rgba(110,80,65,${a})` : `rgba(255,255,255,${a})`;
    ctx.fillRect(wallRandom() * 512, wallRandom() * 252, 1.2, 1.2);
  }

  // Baseboard.
  ctx.fillStyle = 'rgba(92,65,48,.13)';
  ctx.fillRect(0, 249, 512, 4);
  g = ctx.createLinearGradient(0, 252, 0, 265);
  g.addColorStop(0, '#f8f2eb');
  g.addColorStop(0.55, '#e8ddd3');
  g.addColorStop(1, '#cbb9aa');
  ctx.fillStyle = g;
  ctx.fillRect(0, 252, 512, 13);
  ctx.fillStyle = 'rgba(255,255,255,.65)';
  ctx.fillRect(0, 253, 512, 1.5);

  // Polished wooden floor with perspective planks.
  g = ctx.createLinearGradient(0, 264, 0, 512);
  g.addColorStop(0, '#d8bda3');
  g.addColorStop(0.42, '#cda98a');
  g.addColorStop(1, '#b98e6c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 265, 512, 247);

  const floorRandom = randomSource(84);
  const plankLines = [265, 298, 344, 405, 480];
  for (const y of plankLines) {
    ctx.strokeStyle = 'rgba(91,57,35,.16)';
    ctx.lineWidth = y === 265 ? 1 : 1.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,239,218,.16)';
    ctx.beginPath();
    ctx.moveTo(0, y + 1.5);
    ctx.lineTo(512, y + 1.5);
    ctx.stroke();
  }

  for (let x = -190; x <= 720; x += 92) {
    ctx.strokeStyle = 'rgba(86,53,33,.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(256 + (x - 256) * 0.05, 265);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }

  for (let i = 0; i < 95; i++) {
    const y = 270 + floorRandom() * 238;
    const x = floorRandom() * 512;
    const len = 12 + floorRandom() * 60;
    ctx.strokeStyle = `rgba(91,54,31,${0.025 + floorRandom() * 0.055})`;
    ctx.lineWidth = 0.5 + floorRandom() * 0.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + len * 0.3, y - 1.5, x + len * 0.7, y + 1.5, x + len, y);
    ctx.stroke();
  }

  function furryEllipse(cx, cy, rx, ry, rotation, base, rand, strands = 80) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);

    const fur = ctx.createRadialGradient(-rx * 0.35, -ry * 0.45, 1, 0, 0, Math.max(rx, ry) * 1.25);
    fur.addColorStop(0, tint(base, 0.32));
    fur.addColorStop(0.5, base);
    fur.addColorStop(1, tint(base, -0.3));
    ellipse(0, 0, rx, ry, fur, tint(base, -0.35), 0.65);

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    ctx.clip();
    for (let i = 0; i < strands; i++) {
      const a = rand() * TAU;
      const r = Math.sqrt(rand());
      const px = Math.cos(a) * rx * r;
      const py = Math.sin(a) * ry * r;
      const length = 0.8 + rand() * 2.6;
      const direction = rand() * TAU;
      ctx.globalAlpha = 0.08 + rand() * 0.14;
      ctx.strokeStyle = rand() > 0.48 ? tint(base, 0.48) : tint(base, -0.42);
      ctx.lineWidth = 0.45 + rand() * 0.45;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(direction) * length, py + Math.sin(direction) * length);
      ctx.stroke();
    }
    ctx.restore();

    for (let i = 0; i < 44; i++) {
      const a = (i / 44) * TAU + rand() * 0.08;
      const inner = 0.94 + rand() * 0.03;
      const outer = 1.01 + rand() * 0.075;
      ctx.globalAlpha = 0.22;
      ctx.strokeStyle = rand() > 0.5 ? tint(base, 0.22) : tint(base, -0.25);
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * rx * inner, Math.sin(a) * ry * inner);
      ctx.lineTo(Math.cos(a) * rx * outer, Math.sin(a) * ry * outer);
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function drawBear(x, y, scale, base, seed) {
    const rand = randomSource(seed);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.save();
    ctx.shadowColor = 'rgba(61,39,24,.28)';
    ctx.shadowBlur = 9;
    ellipse(5, 2, 40, 8, 'rgba(74,46,28,.2)');
    ctx.restore();

    // Feet and body.
    furryEllipse(-20, -14, 20, 15, -0.18, base, rand, 75);
    furryEllipse(20, -14, 20, 15, 0.18, base, rand, 75);
    furryEllipse(0, -48, 30, 42, 0, base, rand, 185);

    const belly = ctx.createRadialGradient(-6, -60, 2, 0, -45, 32);
    belly.addColorStop(0, tint(base, 0.43));
    belly.addColorStop(1, tint(base, 0.14));
    ellipse(0, -45, 20, 28, belly, 'rgba(78,45,27,.12)', 0.7);

    furryEllipse(-29, -52, 11.5, 28, -0.28, base, rand, 90);
    furryEllipse(29, -52, 11.5, 28, 0.28, base, rand, 90);

    // Ears behind the head.
    furryEllipse(-22, -111, 14, 15, -0.15, base, rand, 55);
    furryEllipse(22, -111, 14, 15, 0.15, base, rand, 55);
    ellipse(-22, -111, 7.5, 8.5, tint(base, 0.3), 'rgba(78,44,28,.16)', 0.7, -0.15);
    ellipse(22, -111, 7.5, 8.5, tint(base, 0.3), 'rgba(78,44,28,.16)', 0.7, 0.15);

    furryEllipse(0, -91, 32, 29, 0, base, rand, 220);

    // Muzzle.
    const muzzle = ctx.createRadialGradient(-5, -89, 1, 0, -82, 21);
    muzzle.addColorStop(0, '#e7c39b');
    muzzle.addColorStop(1, tint(base, 0.34));
    ellipse(0, -82, 16.5, 12.5, muzzle, 'rgba(91,54,32,.15)', 0.65);

    // Eyes with small catchlights.
    for (const ex of [-11, 11]) {
      const eye = ctx.createRadialGradient(ex - 1.5, -98, 0.5, ex, -96, 5);
      eye.addColorStop(0, '#655044');
      eye.addColorStop(0.35, '#241d1a');
      eye.addColorStop(1, '#090808');
      ellipse(ex, -96, 4.2, 4.8, eye);
      ellipse(ex - 1.25, -97.6, 1.15, 1.35, 'rgba(255,255,255,.9)');
    }

    // Nose and stitched mouth.
    ctx.beginPath();
    ctx.moveTo(-5.8, -87);
    ctx.quadraticCurveTo(0, -91, 5.8, -87);
    ctx.quadraticCurveTo(5, -81.5, 0, -81.2);
    ctx.quadraticCurveTo(-5, -81.5, -5.8, -87);
    ctx.fillStyle = '#33241f';
    ctx.fill();
    ellipse(-1.7, -87.2, 1.6, 0.8, 'rgba(255,255,255,.28)');
    ctx.strokeStyle = '#594034';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(0, -81);
    ctx.lineTo(0, -77.5);
    ctx.moveTo(0, -77.5);
    ctx.quadraticCurveTo(-4, -73.5, -7.2, -77);
    ctx.moveTo(0, -77.5);
    ctx.quadraticCurveTo(4, -73.5, 7.2, -77);
    ctx.stroke();

    // Foot pads and toes.
    for (const side of [-1, 1]) {
      const fx = side * 20;
      ellipse(fx, -12, 11, 8.5, tint(base, 0.35), 'rgba(84,49,29,.13)', 0.65, side * 0.16);
      for (let i = -1; i <= 1; i++) {
        ellipse(fx + i * 4.2, -20.2 + Math.abs(i) * 0.7, 1.55, 1.9, tint(base, 0.18));
      }
    }

    // A few handmade seams.
    ctx.strokeStyle = 'rgba(73,43,28,.28)';
    ctx.lineWidth = 0.75;
    ctx.setLineDash([2, 2.5]);
    ctx.beginPath();
    ctx.moveTo(0, -117);
    ctx.quadraticCurveTo(-2, -109, 0, -105);
    ctx.moveTo(0, -40);
    ctx.lineTo(0, -25);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();
  }

  function drawWheel(cx) {
    const tire = ctx.createRadialGradient(cx - 4, -15, 2, cx, -11, 16);
    tire.addColorStop(0, '#51545a');
    tire.addColorStop(0.45, '#292b30');
    tire.addColorStop(1, '#101114');
    ellipse(cx, -11, 14.5, 14.5, tire, '#111216', 1);

    const rim = ctx.createRadialGradient(cx - 3, -15, 1, cx, -11, 10);
    rim.addColorStop(0, '#f6f8fa');
    rim.addColorStop(0.45, '#b8c0c7');
    rim.addColorStop(1, '#68727b');
    ellipse(cx, -11, 9.4, 9.4, rim, '#e7ecef', 0.65);

    ctx.strokeStyle = '#65717a';
    ctx.lineWidth = 1.35;
    for (let i = 0; i < 6; i++) {
      const a = i * TAU / 6;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 2.8, -11 + Math.sin(a) * 2.8);
      ctx.lineTo(cx + Math.cos(a) * 7.7, -11 + Math.sin(a) * 7.7);
      ctx.stroke();
    }
    ellipse(cx, -11, 3.1, 3.1, '#e9edef', '#7a858c', 0.65);
    ellipse(cx - 1, -12, 0.8, 0.8, '#ffffff');
  }

  function drawCar(x, y, scale, pink) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.save();
    ctx.shadowColor = 'rgba(65,39,32,.3)';
    ctx.shadowBlur = 10;
    ellipse(5, 3, 67, 9, 'rgba(70,43,33,.22)');
    ctx.restore();
    ellipse(2, 4, 50, 4, `${pink}22`);

    const bodyPath = () => {
      ctx.beginPath();
      ctx.moveTo(-64, -19);
      ctx.bezierCurveTo(-64, -29, -58, -35, -47, -37);
      ctx.lineTo(-30, -53);
      ctx.bezierCurveTo(-25, -59, -17, -62, -5, -62);
      ctx.lineTo(18, -61);
      ctx.bezierCurveTo(29, -60, 36, -54, 44, -41);
      ctx.lineTo(54, -37);
      ctx.bezierCurveTo(61, -34, 65, -28, 65, -19);
      ctx.lineTo(63, -12);
      ctx.bezierCurveTo(62, -9, 59, -8, 55, -8);
      ctx.bezierCurveTo(53, -25, 23, -25, 21, -8);
      ctx.lineTo(-19, -8);
      ctx.bezierCurveTo(-21, -25, -52, -25, -54, -8);
      ctx.lineTo(-60, -8);
      ctx.bezierCurveTo(-63, -8, -64, -12, -64, -19);
      ctx.closePath();
    };

    const body = ctx.createLinearGradient(0, -63, 0, -5);
    body.addColorStop(0, tint(pink, 0.5));
    body.addColorStop(0.32, tint(pink, 0.18));
    body.addColorStop(0.68, pink);
    body.addColorStop(1, tint(pink, -0.28));
    bodyPath();
    ctx.fillStyle = body;
    ctx.fill();
    ctx.strokeStyle = tint(pink, -0.35);
    ctx.lineWidth = 1;
    ctx.stroke();

    // Windows.
    const glass = ctx.createLinearGradient(0, -59, 0, -39);
    glass.addColorStop(0, '#d9edf2');
    glass.addColorStop(0.28, '#8da9b5');
    glass.addColorStop(1, '#405563');

    ctx.beginPath();
    ctx.moveTo(-29, -50);
    ctx.lineTo(-21, -56);
    ctx.quadraticCurveTo(-17, -58, -8, -58);
    ctx.lineTo(-5, -58);
    ctx.lineTo(-5, -40);
    ctx.lineTo(-38, -40);
    ctx.closePath();
    ctx.fillStyle = glass;
    ctx.fill();
    ctx.strokeStyle = 'rgba(61,50,58,.55)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -58);
    ctx.lineTo(17, -57);
    ctx.quadraticCurveTo(25, -56, 31, -48);
    ctx.lineTo(37, -41);
    ctx.lineTo(0, -41);
    ctx.closePath();
    ctx.fillStyle = glass;
    ctx.fill();
    ctx.stroke();

    // Reflected sky in the windows.
    ctx.strokeStyle = 'rgba(255,255,255,.56)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-25, -51);
    ctx.lineTo(-12, -56);
    ctx.moveTo(6, -55);
    ctx.lineTo(20, -53);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.2)';
    ctx.beginPath();
    ctx.moveTo(-32, -43);
    ctx.lineTo(-17, -54);
    ctx.moveTo(11, -43);
    ctx.lineTo(25, -51);
    ctx.stroke();

    // Door, trim and mirror.
    ctx.strokeStyle = 'rgba(105,48,75,.43)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-2, -39);
    ctx.lineTo(-1, -13);
    ctx.moveTo(39, -38);
    ctx.quadraticCurveTo(42, -26, 43, -19);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255,255,255,.48)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-47, -34);
    ctx.quadraticCurveTo(-5, -39, 50, -32);
    ctx.stroke();

    roundedRect(8, -34, 10, 2.8, 1.3);
    ctx.fillStyle = tint(pink, -0.18);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.65)';
    ctx.fillRect(9, -33.6, 6.5, 0.65);

    ellipse(39, -40, 5, 2.8, tint(pink, 0.15), tint(pink, -0.3), 0.7, -0.2);

    // Lights and bumpers.
    const headlight = ctx.createLinearGradient(52, -31, 62, -23);
    headlight.addColorStop(0, '#fffde8');
    headlight.addColorStop(1, '#d9edf0');
    ellipse(58, -27, 5.2, 3.4, headlight, 'rgba(96,91,80,.35)', 0.6, -0.25);
    roundedRect(-63, -30, 4.5, 8, 1.6);
    ctx.fillStyle = '#b94563';
    ctx.fill();
    ctx.fillStyle = 'rgba(255,190,196,.65)';
    ctx.fillRect(-62.3, -29, 1.2, 4);

    ctx.strokeStyle = '#d6dce0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(55, -12);
    ctx.lineTo(63, -13);
    ctx.moveTo(-62, -12);
    ctx.lineTo(-56, -11);
    ctx.stroke();

    // Wheels sit inside the curved wheel arches.
    drawWheel(-36.5);
    drawWheel(38);

    ctx.strokeStyle = tint(pink, 0.35);
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.arc(-36.5, -10, 17, Math.PI, TAU);
    ctx.arc(38, -10, 17, Math.PI, TAU);
    ctx.stroke();

    // Long glossy highlight.
    ctx.strokeStyle = 'rgba(255,255,255,.38)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-48, -24);
    ctx.bezierCurveTo(-22, -29, 14, -27, 47, -23);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-12, -17);
    ctx.lineTo(16, -17);
    ctx.stroke();

    ctx.restore();
  }

  // Three bears in the back row.
  drawBear(58, 292, 0.72, '#a8754b', 101);
  drawBear(122, 278, 0.77, '#855737', 202);
  drawBear(186, 293, 0.71, '#b78252', 303);

  // Two smaller, more distant pink cars.
  drawCar(324, 290, 0.72, '#e87da7');
  drawCar(438, 290, 0.72, '#f08bb1');

  // Four bears in the front row: seven altogether.
  drawBear(38, 433, 0.88, '#96613e', 404);
  drawBear(95, 421, 0.94, '#b17b4e', 505);
  drawBear(153, 435, 0.90, '#825437', 606);
  drawBear(209, 421, 0.93, '#aa7348', 707);

  // Two larger foreground cars: four pink cars altogether.
  drawCar(318, 425, 0.90, '#ed82aa');
  drawCar(441, 425, 0.90, '#df709d');

  // Gentle photographic vignette and fine grain.
  g = ctx.createRadialGradient(250, 245, 150, 256, 256, 380);
  g.addColorStop(0, 'rgba(45,25,20,0)');
  g.addColorStop(0.75, 'rgba(45,25,20,.025)');
  g.addColorStop(1, 'rgba(45,25,20,.13)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  const grain = randomSource(998);
  for (let i = 0; i < 1600; i++) {
    const light = grain() > 0.5;
    ctx.fillStyle = light ? 'rgba(255,255,255,.018)' : 'rgba(45,25,20,.014)';
    ctx.fillRect(grain() * 512, grain() * 512, 1, 1);
  }
}