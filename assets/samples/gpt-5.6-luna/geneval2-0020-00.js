async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#d7b477";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const S = 2;
  const W = 1024, H = 1024;

  function noiseBackground() {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#ead19b");
    g.addColorStop(0.5, "#d9b77a");
    g.addColorStop(1, "#c79d63");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.globalAlpha = 0.12;
    for (let i = 0; i < 18000; i++) {
      const x = Math.random() * W;
      const y = Math.random() * H;
      const r = Math.random() * 2.4 + 0.3;
      ctx.fillStyle = Math.random() > 0.5 ? "#fff1c7" : "#8e6739";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.globalAlpha = 0.07;
    ctx.strokeStyle = "#8c663e";
    ctx.lineWidth = 2;
    for (let i = 0; i < 75; i++) {
      const x = Math.random() * W;
      const y = Math.random() * H;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 20, y - 4, x + 45, y + Math.random() * 10 - 5);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  noiseBackground();

  const umbrellas = [
    { x: 125, y: 180, rx: 108, ry: 91, rot: -0.09, shade: 0.93 },
    { x: 382, y: 145, rx: 105, ry: 88, rot: 0.06, shade: 1.02 },
    { x: 740, y: 180, rx: 117, ry: 96, rot: -0.03, shade: 0.88 },
    { x: 118, y: 530, rx: 115, ry: 95, rot: 0.08, shade: 0.98 },
    { x: 404, y: 474, rx: 121, ry: 99, rot: -0.07, shade: 1.05 },
    { x: 741, y: 518, rx: 111, ry: 92, rot: 0.05, shade: 0.94 },
    { x: 514, y: 820, rx: 123, ry: 101, rot: -0.04, shade: 1.0 }
  ];

  function ellipsePoint(cx, cy, rx, ry, angle, rot) {
    const x = Math.cos(angle) * rx;
    const y = Math.sin(angle) * ry;
    return {
      x: cx + x * Math.cos(rot) - y * Math.sin(rot),
      y: cy + x * Math.sin(rot) + y * Math.cos(rot)
    };
  }

  function drawShadow(u) {
    ctx.save();
    ctx.translate(u.x + 18, u.y + 52);
    ctx.rotate(u.rot);
    ctx.filter = "blur(17px)";
    ctx.globalAlpha = 0.29;
    ctx.fillStyle = "#654a2d";
    ctx.beginPath();
    ctx.ellipse(0, 0, u.rx * 0.93, u.ry * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  umbrellas.forEach(drawShadow);

  function drawUmbrella(u, index) {
    const panels = 10;
    const start = -Math.PI / 2;
    const cx = u.x;
    const cy = u.y;

    ctx.save();

    // Pole and weighted base
    ctx.strokeStyle = "rgba(78,65,48,.65)";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx + 5, cy + 4);
    ctx.lineTo(cx + 13, cy + 125);
    ctx.stroke();

    ctx.strokeStyle = "rgba(244,232,202,.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + 3, cy + 8);
    ctx.lineTo(cx + 11, cy + 122);
    ctx.stroke();

    ctx.fillStyle = "#7c6344";
    ctx.beginPath();
    ctx.ellipse(cx + 13, cy + 132, 25, 9, 0.05, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(cx, cy);
    ctx.rotate(u.rot);

    // Slight dark underside visible at the scalloped edge
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = "#17466e";
    ctx.beginPath();
    ctx.ellipse(0, 3, u.rx * 0.98, u.ry * 0.92, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    for (let i = 0; i < panels; i++) {
      const a0 = start + i * Math.PI * 2 / panels;
      const a1 = start + (i + 1) * Math.PI * 2 / panels;
      const am = (a0 + a1) / 2;

      const p0 = ellipsePoint(0, 0, u.rx, u.ry, a0, 0);
      const p1 = ellipsePoint(0, 0, u.rx, u.ry, a1, 0);
      const pm = ellipsePoint(0, 0, u.rx, u.ry * 0.98, am, 0);

      const grad = ctx.createLinearGradient(0, -u.ry, 0, u.ry);
      const dark = i % 2 ? "#135486" : "#17669c";
      const light = i % 2 ? "#287db2" : "#2382bd";
      grad.addColorStop(0, light);
      grad.addColorStop(0.54, dark);
      grad.addColorStop(1, "#0d416e");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(p0.x, p0.y);
      ctx.quadraticCurveTo(
        pm.x * 1.025,
        pm.y * 1.035 + 3,
        p1.x,
        p1.y
      );
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(8,48,82,.46)";
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(p0.x, p0.y);
      ctx.stroke();
    }

    // Outer scalloped rim
    ctx.strokeStyle = "rgba(7,52,87,.8)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= panels; i++) {
      const a0 = start + i * Math.PI * 2 / panels;
      const a1 = start + (i + 1) * Math.PI * 2 / panels;
      const p0 = ellipsePoint(0, 0, u.rx, u.ry, a0, 0);
      const p1 = ellipsePoint(0, 0, u.rx, u.ry, a1, 0);
      const pm = ellipsePoint(0, 0, u.rx, u.ry * 1.02, (a0 + a1) / 2, 0);
      if (i === 0) ctx.moveTo(p0.x, p0.y);
      ctx.quadraticCurveTo(pm.x, pm.y + 4, p1.x, p1.y);
    }
    ctx.stroke();

    // Fabric highlights
    ctx.globalAlpha = 0.16;
    ctx.strokeStyle = "#bdeaff";
    ctx.lineWidth = 5;
    for (let i = 0; i < panels; i += 2) {
      const a = start + (i + 0.38) * Math.PI * 2 / panels;
      const p = ellipsePoint(0, 0, u.rx * 0.82, u.ry * 0.82, a, 0);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Center cap
    ctx.fillStyle = "#d7e7e6";
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#275878";
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  umbrellas.forEach(drawUmbrella);

  // Small scattered beach details
  ctx.globalAlpha = 0.42;
  ctx.fillStyle = "#9b7448";
  for (let i = 0; i < 18; i++) {
    const x = Math.random() * W;
    const y = Math.random() * H;
    ctx.beginPath();
    ctx.ellipse(x, y, 3 + Math.random() * 7, 1.5 + Math.random() * 3, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}