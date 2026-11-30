async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (a, b) => a + Math.random() * (b - a);

  function path(points, close = true) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (close) ctx.closePath();
  }

  function line(x1, y1, x2, y2, width, color, cap = 'round') {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.lineCap = cap;
    ctx.stroke();
  }

  // Base wall
  const wall = ctx.createLinearGradient(0, 0, W, H);
  wall.addColorStop(0, '#f4f3ee');
  wall.addColorStop(0.45, '#e8e7e1');
  wall.addColorStop(1, '#d7d6d0');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);

  // Ceiling / upper wall subtle lighting
  const light = ctx.createRadialGradient(245, 80, 20, 245, 80, 420);
  light.addColorStop(0, 'rgba(255,255,255,.72)');
  light.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);

  // Wall stains and grime streaks
  for (let i = 0; i < 95; i++) {
    const x = rand(0, W);
    const y = rand(0, 420);
    const w = rand(2, 18);
    const h = rand(8, 70);
    ctx.fillStyle = `rgba(${rand(75,125)|0},${rand(75,115)|0},${rand(65,100)|0},${rand(.015,.075)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, rand(-.3, .3), 0, Math.PI * 2);
    ctx.fill();
  }

  // Vertical drip marks
  for (let i = 0; i < 38; i++) {
    const x = rand(0, W);
    const y = rand(10, 250);
    const len = rand(15, 130);
    const grad = ctx.createLinearGradient(x, y, x, y + len);
    grad.addColorStop(0, 'rgba(70,75,68,0)');
    grad.addColorStop(.25, `rgba(70,75,68,${rand(.04,.13)})`);
    grad.addColorStop(1, 'rgba(70,75,68,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, rand(.5, 3), len);
  }

  // Lower wall dirt
  const lowerDirt = ctx.createLinearGradient(0, 350, 0, 470);
  lowerDirt.addColorStop(0, 'rgba(80,78,70,0)');
  lowerDirt.addColorStop(1, 'rgba(75,72,65,.18)');
  ctx.fillStyle = lowerDirt;
  ctx.fillRect(0, 340, W, 130);

  // Floor
  const floor = ctx.createLinearGradient(0, 420, 0, 512);
  floor.addColorStop(0, '#b8b7b1');
  floor.addColorStop(1, '#777873');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 420, W, 92);

  // Floor line
  line(0, 420, 512, 420, 2, 'rgba(60,60,55,.35)');

  // Floor reflections and scuffs
  for (let i = 0; i < 45; i++) {
    const x = rand(0, W), y = rand(430, 510);
    line(x, y, x + rand(8, 55), y + rand(-2, 2), rand(.3, 1.5), `rgba(255,255,255,${rand(.04,.18)})`);
  }

  // Door shadow
  ctx.fillStyle = 'rgba(0,0,0,.28)';
  ctx.fillRect(118, 38, 218, 390);

  // Door frame
  ctx.fillStyle = '#d0d0ca';
  ctx.fillRect(108, 28, 218, 398);
  ctx.fillStyle = '#f0efe9';
  ctx.fillRect(113, 32, 207, 393);

  // Door green surface
  const door = ctx.createLinearGradient(120, 0, 315, 0);
  door.addColorStop(0, '#1e7a38');
  door.addColorStop(.18, '#2b9c4a');
  door.addColorStop(.55, '#34a94e');
  door.addColorStop(.85, '#21883b');
  door.addColorStop(1, '#14652e');
  ctx.fillStyle = door;
  ctx.fillRect(121, 39, 192, 382);

  // Door edge shading
  const edge = ctx.createLinearGradient(121, 0, 313, 0);
  edge.addColorStop(0, 'rgba(0,30,10,.35)');
  edge.addColorStop(.08, 'rgba(255,255,255,.12)');
  edge.addColorStop(.75, 'rgba(255,255,255,0)');
  edge.addColorStop(1, 'rgba(0,20,5,.35)');
  ctx.fillStyle = edge;
  ctx.fillRect(121, 39, 192, 382);

  // Door panels
  function panel(x, y, w, h) {
    ctx.strokeStyle = 'rgba(8,65,25,.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(120,220,130,.25)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 4, y + 4, w - 8, h - 8);
    ctx.fillStyle = 'rgba(0,40,15,.08)';
    ctx.fillRect(x + 5, y + 5, w - 10, h - 10);
  }
  panel(137, 57, 72, 105);
  panel(222, 57, 72, 105);
  panel(137, 180, 72, 115);
  panel(222, 180, 72, 115);
  panel(137, 314, 157, 88);

  // Door scratches
  for (let i = 0; i < 35; i++) {
    const x = rand(125, 309), y = rand(45, 415);
    line(x, y, x + rand(-3, 5), y + rand(5, 25), rand(.3, 1), `rgba(220,255,210,${rand(.08,.25)})`);
  }

  // Door handle and plate
  ctx.fillStyle = '#b8b9b3';
  ctx.fillRect(285, 218, 14, 34);
  ctx.fillStyle = '#6e706b';
  ctx.fillRect(287, 220, 10, 30);
  ctx.beginPath();
  ctx.arc(292, 235, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#d4d4ce';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(292, 235, 2, 0, Math.PI * 2);
  ctx.fillStyle = '#555752';
  ctx.fill();

  // Bicycle cast shadow
  ctx.fillStyle = 'rgba(0,0,0,.28)';
  ctx.beginPath();
  ctx.ellipse(355, 466, 145, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bicycle wheels
  function wheel(cx, cy, r) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#111211';
    ctx.lineWidth = 7;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r - 5, 0, Math.PI * 2);
    ctx.strokeStyle = '#3a3b39';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(180,180,175,.45)';
    ctx.lineWidth = .7;
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI * 2 / 16;
      line(cx, cy, cx + Math.cos(a) * (r - 7), cy + Math.sin(a) * (r - 7), .7, 'rgba(170,170,165,.4)');
    }
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#1a1b1a';
    ctx.fill();
  }

  wheel(294, 408, 62);
  wheel(438, 408, 62);

  // Bike frame geometry
  const crank = [350, 408], seatJoint = [330, 337], headJoint = [397, 337], rear = [294, 408], front = [438, 408];

  // Frame tubes
  line(rear[0], rear[1], seatJoint[0], seatJoint[1], 7, '#111311');
  line(seatJoint[0], seatJoint[1], headJoint[0], headJoint[1], 7, '#111311');
  line(headJoint[0], headJoint[1], rear[0], rear[1], 7, '#111311');
  line(seatJoint[0], seatJoint[1], crank[0], crank[1], 7, '#111311');
  line(crank[0], crank[1], rear[0], rear[1], 7, '#111311');
  line(crank[0], crank[1], headJoint[0], headJoint[1], 7, '#111311');

  // Frame highlights
  line(298, 405, 329, 341, 1.5, 'rgba(120,125,120,.5)');
  line(333, 339, 394, 339, 1.5, 'rgba(120,125,120,.45)');
  line(353, 405, 394, 341, 1.5, 'rgba(120,125,120,.35)');

  // Fork
  line(headJoint[0], headJoint[1], front[0], front[1], 7, '#111311');
  line(headJoint[0] + 3, headJoint[1], front[0] + 2, front[1], 2, '#3e403d');

  // Handlebar stem
  line(397, 337, 402, 307, 6, '#111311');
  line(402, 307, 421, 299, 5, '#111311');
  line(421, 299, 438, 302, 5, '#111311');
  line(438, 302, 447, 310, 4, '#111311');
  line(418, 299, 414, 288, 4, '#111311');

  // Handlebar grips
  line(438, 302, 451, 304, 7, '#080908');
  line(412, 287, 407, 280, 7, '#080908');

  // Seat post
  line(330, 337, 323, 313, 5, '#111311');

  // Worn leather seat
  ctx.save();
  ctx.translate(315, 308);
  ctx.rotate(-.08);
  ctx.fillStyle = '#171513';
  ctx.beginPath();
  ctx.ellipse(0, 0, 22, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4a4038';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = 'rgba(150,115,85,.35)';
  ctx.beginPath();
  ctx.ellipse(-3, -2, 13, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 8; i++) {
    line(rand(-14, 12), rand(-4, 4), rand(-10, 15), rand(-3, 5), .5, 'rgba(180,140,100,.25)');
  }
  ctx.restore();

  // Crank and chain
  ctx.beginPath();
  ctx.arc(crank[0], crank[1], 10, 0, Math.PI * 2);
  ctx.strokeStyle = '#222421';
  ctx.lineWidth = 3;
  ctx.stroke();
  line(350, 408, 365, 420, 3, '#1a1b19');
  line(365, 420, 375, 420, 3, '#1a1b19');
  ctx.strokeStyle = 'rgba(50,50,47,.8)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(330, 408, 37, 13, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Rear rack
  line(278, 350, 322, 350, 3, '#171817');
  line(280, 350, 294, 405, 2, '#171817');
  line(320, 350, 310, 375, 2, '#171817');

  // Tire tread accents
  ctx.strokeStyle = 'rgba(200,200,195,.18)';
  ctx.lineWidth = 1;
  [294, 438].forEach(cx => {
    for (let i = 0; i < 20; i++) {
      const a = i * Math.PI * 2 / 20;
      line(cx + Math.cos(a) * 59, 408 + Math.sin(a) * 59, cx + Math.cos(a) * 63, 408 + Math.sin(a) * 63, 1, 'rgba(200,200,195,.18)');
    }
  });

  // Foreground vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 250, 390);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,.22)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // Fine film grain
  for (let i = 0; i < 5000; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    ctx.fillStyle = Math.random() > .5 ? 'rgba(255,255,255,.025)' : 'rgba(0,0,0,.025)';
    ctx.fillRect(x, y, 1, 1);
  }
}