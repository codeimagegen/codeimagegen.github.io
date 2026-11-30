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

  function strokeLine(x1, y1, x2, y2, width, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  // Base plaster wall
  const wall = ctx.createLinearGradient(0, 0, 512, 512);
  wall.addColorStop(0, '#e8e7e0');
  wall.addColorStop(0.45, '#f5f3eb');
  wall.addColorStop(1, '#d5d4ce');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);

  // Subtle plaster mottling
  for (let i = 0; i < 1800; i++) {
    const x = rand(0, W), y = rand(0, H);
    const r = rand(0.3, 3.5);
    ctx.fillStyle = Math.random() > 0.5
      ? `rgba(255,255,250,${rand(0.025, 0.10)})`
      : `rgba(105,105,98,${rand(0.015, 0.06)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * rand(0.4, 1.4), rand(0, Math.PI), 0, Math.PI * 2);
    ctx.fill();
  }

  // Vertical grime streaks on walls
  for (let i = 0; i < 38; i++) {
    const left = i < 20;
    const x = left ? rand(4, 175) : rand(325, 508);
    const y = rand(15, 180);
    const len = rand(80, 310);
    const w = rand(1, 7);
    const g = ctx.createLinearGradient(x, y, x, y + len);
    g.addColorStop(0, 'rgba(75,72,64,0)');
    g.addColorStop(0.2, `rgba(72,70,63,${rand(0.04, 0.16)})`);
    g.addColorStop(0.75, `rgba(55,54,49,${rand(0.03, 0.12)})`);
    g.addColorStop(1, 'rgba(50,48,43,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y);
    ctx.bezierCurveTo(x - w, y + len * .3, x + w, y + len * .65, x - w * .3, y + len);
    ctx.lineTo(x + w * .5, y + len);
    ctx.bezierCurveTo(x + w * 1.5, y + len * .55, x + w, y + len * .2, x + w / 2, y);
    ctx.fill();
  }

  // Horizontal dirt smears
  for (let i = 0; i < 22; i++) {
    const x = rand(5, 490), y = rand(40, 450);
    ctx.strokeStyle = `rgba(75,72,65,${rand(0.035, 0.11)})`;
    ctx.lineWidth = rand(1, 5);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + rand(10, 35), y + rand(-4, 4), x + rand(30, 70), y + rand(-5, 5), x + rand(50, 100), y + rand(-3, 5));
    ctx.stroke();
  }

  // Floor
  const floor = ctx.createLinearGradient(0, 400, 0, 512);
  floor.addColorStop(0, '#aaa9a3');
  floor.addColorStop(1, '#6f706c');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 408, 512, 104);
  ctx.fillStyle = 'rgba(45,44,40,.25)';
  ctx.fillRect(0, 405, 512, 5);

  // Floor stains and shadows
  for (let i = 0; i < 35; i++) {
    ctx.fillStyle = `rgba(35,35,32,${rand(.025,.10)})`;
    ctx.beginPath();
    ctx.ellipse(rand(0, 512), rand(420, 510), rand(8, 45), rand(2, 9), rand(-.2, .2), 0, Math.PI * 2);
    ctx.fill();
  }

  // Door shadow
  ctx.fillStyle = 'rgba(20,20,18,.28)';
  ctx.fillRect(174, 42, 151, 375);

  // Door frame
  const frame = ctx.createLinearGradient(157, 0, 326, 0);
  frame.addColorStop(0, '#d0d0c9');
  frame.addColorStop(.12, '#faf9f2');
  frame.addColorStop(.85, '#e0dfd8');
  frame.addColorStop(1, '#aaa9a3');
  ctx.fillStyle = frame;
  ctx.fillRect(158, 30, 166, 378);

  // Door
  const door = ctx.createLinearGradient(170, 0, 315, 0);
  door.addColorStop(0, '#167332');
  door.addColorStop(.18, '#2ca847');
  door.addColorStop(.52, '#19933c');
  door.addColorStop(.82, '#0e7130');
  door.addColorStop(1, '#075525');
  ctx.fillStyle = door;
  ctx.fillRect(171, 43, 140, 361);

  // Door panels
  ctx.strokeStyle = 'rgba(4,65,25,.65)';
  ctx.lineWidth = 3;
  ctx.strokeRect(181, 58, 120, 145);
  ctx.strokeRect(181, 218, 120, 164);
  ctx.strokeStyle = 'rgba(92,205,101,.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(185, 62, 112, 137);
  ctx.strokeRect(185, 222, 112, 156);

  // Door weathering
  for (let i = 0; i < 110; i++) {
    const x = rand(174, 308), y = rand(45, 402);
    ctx.strokeStyle = Math.random() > .5 ? 'rgba(220,255,190,.10)' : 'rgba(0,45,18,.13)';
    ctx.lineWidth = rand(.4, 1.8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rand(-8, 12), y + rand(4, 28));
    ctx.stroke();
  }

  // Door handle and plate
  ctx.fillStyle = '#b8b9ae';
  ctx.beginPath();
  ctx.ellipse(290, 224, 7, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#555650';
  ctx.beginPath();
  ctx.ellipse(289, 223, 3.5, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.5)';
  ctx.beginPath();
  ctx.ellipse(287.5, 220, 1.2, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bicycle ground shadow
  ctx.fillStyle = 'rgba(20,20,18,.38)';
  ctx.beginPath();
  ctx.ellipse(342, 451, 139, 17, -.04, 0, Math.PI * 2);
  ctx.fill();

  // Bicycle wheels
  function wheel(cx, cy, r) {
    ctx.save();
    ctx.strokeStyle = '#111211';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#4a4b48';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(150,151,145,.55)';
    ctx.lineWidth = .7;
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5));
      ctx.stroke();
    }
    ctx.fillStyle = '#1a1b1a';
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  wheel(258, 397, 67);
  wheel(414, 397, 67);

  // Bicycle frame geometry
  const rear = [258, 397], front = [414, 397];
  const crank = [326, 398], seatJoint = [294, 302], headJoint = [370, 302];

  function tube(a, b, width = 8) {
    strokeLine(a[0], a[1], b[0], b[1], width + 2, '#090a09');
    strokeLine(a[0], a[1], b[0], b[1], width, '#252725');
    strokeLine(a[0] - 1, a[1] - 1, b[0] - 1, b[1] - 1, 1.5, 'rgba(125,128,122,.45)');
  }

  tube(rear, crank, 8);
  tube(crank, seatJoint, 8);
  tube(seatJoint, rear, 7);
  tube(seatJoint, headJoint, 8);
  tube(headJoint, crank, 8);
  tube(headJoint, [390, 274], 7);

  // Fork
  tube([370, 302], front, 7);
  tube([390, 274], front, 6);

  // Handlebar stem and black handlebars
  strokeLine(390, 274, 388, 247, 6, '#111');
  strokeLine(388, 247, 407, 242, 5, '#111');
  strokeLine(407, 242, 423, 247, 5, '#111');
  strokeLine(407, 242, 403, 229, 5, '#111');
  strokeLine(388, 247, 375, 239, 5, '#111');

  // Seat post and worn leather seat
  strokeLine(294, 302, 287, 270, 6, '#151615');
  ctx.save();
  ctx.translate(278, 264);
  ctx.rotate(-.12);
  const seat = ctx.createLinearGradient(0, -8, 0, 8);
  seat.addColorStop(0, '#5a4030');
  seat.addColorStop(.45, '#3b271d');
  seat.addColorStop(1, '#1c1511');
  ctx.fillStyle = seat;
  ctx.beginPath();
  ctx.moveTo(-19, -5);
  ctx.quadraticCurveTo(-8, -10, 14, -6);
  ctx.quadraticCurveTo(22, -3, 18, 4);
  ctx.quadraticCurveTo(0, 9, -18, 4);
  ctx.quadraticCurveTo(-23, 1, -19, -5);
  ctx.fill();
  ctx.strokeStyle = '#15100d';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(180,130,90,.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-14, -2); ctx.quadraticCurveTo(0, -6, 14, -2); ctx.stroke();
  ctx.restore();

  // Crank and pedals
  ctx.fillStyle = '#171817';
  ctx.beginPath();
  ctx.arc(326, 398, 10, 0, Math.PI * 2);
  ctx.fill();
  strokeLine(326, 398, 341, 410, 3, '#222');
  strokeLine(337, 411, 350, 411, 4, '#111');
  strokeLine(326, 398, 313, 386, 3, '#222');
  strokeLine(303, 385, 316, 385, 4, '#111');

  // Chain
  ctx.strokeStyle = 'rgba(35,35,32,.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(258, 397);
  ctx.lineTo(326, 398);
  ctx.lineTo(326, 408);
  ctx.lineTo(258, 407);
  ctx.stroke();

  // Bicycle highlights
  strokeLine(260, 396, 294, 303, 1.2, 'rgba(180,185,175,.35)');
  strokeLine(295, 304, 369, 304, 1.2, 'rgba(180,185,175,.3)');
  strokeLine(370, 304, 413, 396, 1.2, 'rgba(180,185,175,.28)');

  // Foreground dust
  for (let i = 0; i < 80; i++) {
    ctx.fillStyle = `rgba(220,218,205,${rand(.04,.16)})`;
    ctx.fillRect(rand(0, 512), rand(430, 510), rand(.5, 2), rand(.5, 2));
  }

  // Vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 250, 390);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(20,20,18,.28)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}