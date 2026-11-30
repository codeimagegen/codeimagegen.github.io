async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#f4f4f0";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.imageSmoothingEnabled = true;

  const W = 512, H = 512;

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function noise(x, y, amount, color, alpha = 1) {
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    for (let i = 0; i < amount; i++) {
      const px = x + Math.random() * 512;
      const py = y + Math.random() * 512;
      const r = Math.random() * 1.35;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Wall
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, "#fbfbf7");
  wall.addColorStop(0.52, "#f6f6f1");
  wall.addColorStop(1, "#e8e8e3");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);

  // Vertical corner shadows
  const shadow = ctx.createLinearGradient(290, 0, 340, 0);
  shadow.addColorStop(0, "rgba(0,0,0,0)");
  shadow.addColorStop(0.52, "rgba(40,40,35,.22)");
  shadow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = shadow;
  ctx.fillRect(285, 0, 48, H);

  // Floor plane
  const floor = ctx.createLinearGradient(0, 382, 0, 512);
  floor.addColorStop(0, "#d7d7d1");
  floor.addColorStop(1, "#bdbdb7");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 382, W, 130);

  ctx.strokeStyle = "rgba(50,50,45,.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 382);
  ctx.lineTo(512, 382);
  ctx.stroke();

  // Door outer shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.5)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 8;
  roundedRect(34, 35, 244, 373, 4);
  ctx.fillStyle = "#222";
  ctx.fill();
  ctx.restore();

  // Door
  const door = ctx.createLinearGradient(34, 35, 278, 408);
  door.addColorStop(0, "#71c42d");
  door.addColorStop(0.42, "#55ae1e");
  door.addColorStop(1, "#378d16");
  roundedRect(34, 35, 244, 373, 4);
  ctx.fillStyle = door;
  ctx.fill();

  // Door subtle panels
  ctx.save();
  roundedRect(34, 35, 244, 373, 4);
  ctx.clip();
  ctx.strokeStyle = "rgba(174,231,83,.18)";
  ctx.lineWidth = 2;
  for (let y = 70; y < 400; y += 38) {
    ctx.beginPath();
    ctx.moveTo(30, y);
    ctx.lineTo(280, y + 8);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(28,89,12,.22)";
  ctx.beginPath();
  ctx.moveTo(48, 40); ctx.lineTo(270, 40);
  ctx.stroke();
  ctx.restore();

  // Door frame
  ctx.strokeStyle = "#1b2b1c";
  ctx.lineWidth = 7;
  roundedRect(34, 35, 244, 373, 4);
  ctx.stroke();

  // Door edge glints
  ctx.strokeStyle = "rgba(191,235,113,.38)";
  ctx.lineWidth = 1;
  roundedRect(40, 41, 232, 361, 2);
  ctx.stroke();

  // Door hardware
  ctx.fillStyle = "#20271e";
  ctx.beginPath();
  ctx.arc(245, 250, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#9c9b78";
  ctx.beginPath();
  ctx.arc(244, 249, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Grime on walls
  for (let i = 0; i < 125; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 405;
    if (x > 28 && x < 282 && y > 35 && y < 410) continue;
    const s = Math.random() * 5 + 1;
    ctx.fillStyle = `rgba(80,74,64,${Math.random() * .13})`;
    ctx.fillRect(x, y, s, s * (Math.random() * 2 + .7));
  }

  // Long smeared grime tracks
  ctx.save();
  ctx.translate(27, 0);
  ctx.rotate(-0.07);
  for (let i = 0; i < 8; i++) {
    const x = 12 + i * 25;
    ctx.fillStyle = `rgba(92,89,79,${.13 - i * .008})`;
    ctx.beginPath();
    ctx.moveTo(x, 38);
    ctx.lineTo(x + 5, 38);
    ctx.lineTo(x + 28, 410);
    ctx.lineTo(x + 12, 410);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.save();
  ctx.translate(478, 0);
  ctx.rotate(0.05);
  for (let i = 0; i < 6; i++) {
    const x = 11 + i * 22;
    ctx.fillStyle = `rgba(83,80,73,${.10 - i * .007})`;
    ctx.beginPath();
    ctx.moveTo(x, 48);
    ctx.lineTo(x + 4, 48);
    ctx.lineTo(x + 22, 410);
    ctx.lineTo(x + 7, 410);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Floor shadows
  ctx.fillStyle = "rgba(20,20,17,.34)";
  ctx.beginPath();
  ctx.ellipse(205, 447, 151, 23, -0.04, 0, Math.PI * 2);
  ctx.fill();

  // Bicycle rear wheel
  ctx.save();
  ctx.strokeStyle = "#111211";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(155, 388, 75, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(50,50,45,.8)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(155, 388, 68, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(190,190,180,.13)";
  ctx.lineWidth = 1;
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
    ctx.beginPath();
    ctx.moveTo(155, 388);
    ctx.lineTo(155 + Math.cos(a) * 71, 388 + Math.sin(a) * 71);
    ctx.stroke();
  }
  ctx.restore();

  // Bicycle front wheel
  ctx.save();
  ctx.strokeStyle = "#0d0e0d";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(320, 389, 75, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(50,50,45,.8)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(320, 389, 68, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(190,190,180,.13)";
  ctx.lineWidth = 1;
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
    ctx.beginPath();
    ctx.moveTo(320, 389);
    ctx.lineTo(320 + Math.cos(a) * 71, 389 + Math.sin(a) * 71);
    ctx.stroke();
  }
  ctx.restore();

  // Fork and frame
  const metal = "#111312";
  ctx.strokeStyle = metal;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(155, 388);
  ctx.lineTo(228, 315);
  ctx.lineTo(320, 389);
  ctx.lineTo(228, 389);
  ctx.lineTo(155, 388);
  ctx.stroke();

  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(228, 315);
  ctx.lineTo(269, 270);
  ctx.lineTo(320, 389);
  ctx.stroke();

  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(269, 270);
  ctx.lineTo(288, 257);
  ctx.stroke();

  // Handlebar stem and bars
  ctx.strokeStyle = "#080908";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(282, 263);
  ctx.lineTo(292, 247);
  ctx.lineTo(315, 244);
  ctx.quadraticCurveTo(325, 244, 329, 251);
  ctx.stroke();

  // Crank and pedals
  ctx.strokeStyle = "#080908";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(228, 389);
  ctx.lineTo(216, 402);
  ctx.moveTo(228, 389);
  ctx.lineTo(240, 378);
  ctx.stroke();
  ctx.fillStyle = "#20221e";
  ctx.fillRect(210, 399, 14, 4);
  ctx.fillRect(237, 376, 14, 4);

  // Seat post and seat
  ctx.strokeStyle = "#101210";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(228, 315);
  ctx.lineTo(222, 288);
  ctx.stroke();

  ctx.save();
  ctx.translate(190, 278);
  ctx.rotate(-0.12);
  const leather = ctx.createLinearGradient(-35, -8, 36, 12);
  leather.addColorStop(0, "#282723");
  leather.addColorStop(.45, "#4b453b");
  leather.addColorStop(1, "#181918");
  ctx.fillStyle = leather;
  ctx.beginPath();
  ctx.moveTo(-39, -6);
  ctx.quadraticCurveTo(-18, -16, 28, -10);
  ctx.quadraticCurveTo(40, -7, 42, 0);
  ctx.quadraticCurveTo(20, 10, -18, 8);
  ctx.quadraticCurveTo(-35, 7, -39, -6);
  ctx.fill();
  ctx.strokeStyle = "#090a09";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Chain and rear triangle detail
  ctx.strokeStyle = "rgba(20,20,17,.8)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(228, 389, 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(228, 389);
  ctx.lineTo(155, 388);
  ctx.lineTo(228, 389);
  ctx.stroke();

  // Small rust and wear marks
  ctx.fillStyle = "rgba(128,119,89,.3)";
  [[183,294,2],[247,326,3],[165,408,2],[306,295,2],[348,365,1.5]].forEach(([x,y,r]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * .7, .2, 0, Math.PI * 2);
    ctx.fill();
  });

  // Fine foreground dust
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = `rgba(255,255,245,${Math.random() * .15})`;
    ctx.fillRect(Math.random() * 512, 400 + Math.random() * 112, Math.random() * 2, Math.random() * 2);
  }
}