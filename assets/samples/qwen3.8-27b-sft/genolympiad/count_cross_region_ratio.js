async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (() => {
    let s = 9374621;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  })();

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

  function scatter(count, x, y, w, h, minDist) {
    const pts = [];
    let guard = 0;
    while (pts.length < count && guard++ < 25000) {
      const p = {
        x: x + 12 + rnd() * (w - 24),
        y: y + 12 + rnd() * (h - 24)
      };
      const ok = pts.every(q => Math.hypot(p.x - q.x, p.y - q.y) >= minDist);
      if (ok) pts.push(p);
    }
    return pts;
  }

  // White wall
  ctx.fillStyle = "#fbfbfa";
  ctx.fillRect(0, 0, W, 365);

  // Very subtle wall illumination
  const wallGlow = ctx.createLinearGradient(0, 0, 0, 365);
  wallGlow.addColorStop(0, "rgba(255,255,255,.58)");
  wallGlow.addColorStop(1, "rgba(242,243,242,.3)");
  ctx.fillStyle = wallGlow;
  ctx.fillRect(0, 0, W, 365);

  // Magnetic board shadow and board
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.11)";
  ctx.shadowBlur = 9;
  ctx.shadowOffsetY = 3;
  roundedRect(39, 35, 434, 287, 4);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.restore();

  roundedRect(39, 35, 434, 287, 4);
  const boardGrad = ctx.createLinearGradient(0, 35, 0, 322);
  boardGrad.addColorStop(0, "#ffffff");
  boardGrad.addColorStop(.55, "#fefefd");
  boardGrad.addColorStop(1, "#f7f7f6");
  ctx.fillStyle = boardGrad;
  ctx.fill();
  ctx.strokeStyle = "#e7e7e6";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Bench top
  const benchGrad = ctx.createLinearGradient(0, 363, 0, 512);
  benchGrad.addColorStop(0, "#d0d1cf");
  benchGrad.addColorStop(.12, "#c7c8c6");
  benchGrad.addColorStop(1, "#bfc0be");
  ctx.fillStyle = benchGrad;
  ctx.fillRect(0, 365, W, 147);

  ctx.fillStyle = "rgba(255,255,255,.18)";
  ctx.fillRect(0, 365, W, 2);
  ctx.fillStyle = "rgba(0,0,0,.055)";
  ctx.fillRect(0, 504, W, 8);

  // Tray shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.22)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 5;
  roundedRect(55, 383, 402, 101, 7);
  ctx.fillStyle = "#929390";
  ctx.fill();
  ctx.restore();

  // Tray body
  const trayGrad = ctx.createLinearGradient(0, 380, 0, 490);
  trayGrad.addColorStop(0, "#b4b5b2");
  trayGrad.addColorStop(.55, "#9a9b98");
  trayGrad.addColorStop(1, "#858683");
  roundedRect(53, 378, 406, 101, 7);
  ctx.fillStyle = trayGrad;
  ctx.fill();

  // Tray interior
  roundedRect(64, 388, 384, 78, 4);
  const inside = ctx.createLinearGradient(0, 388, 0, 466);
  inside.addColorStop(0, "#a4a5a2");
  inside.addColorStop(1, "#8c8d8a");
  ctx.fillStyle = inside;
  ctx.fill();

  // Tray rim highlights
  ctx.strokeStyle = "rgba(255,255,255,.28)";
  ctx.lineWidth = 1;
  roundedRect(54.5, 379.5, 403, 98, 6);
  ctx.stroke();
  ctx.strokeStyle = "rgba(0,0,0,.15)";
  ctx.lineWidth = 1;
  roundedRect(64.5, 388.5, 383, 77, 4);
  ctx.stroke();

  const discPositions = scatter(16, 70, 394, 370, 62, 37);

  // Red discs: flat matte, identical size
  discPositions.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 13, 0, Math.PI * 2);
    ctx.fillStyle = "#b52125";
    ctx.fill();
    ctx.lineWidth = .7;
    ctx.strokeStyle = "rgba(74,10,12,.34)";
    ctx.stroke();
  });

  const magnetPositions = scatter(64, 51, 47, 410, 261, 45);

  // Green magnets: flat matte, identical size
  magnetPositions.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
    ctx.fillStyle = "#2e8d4a";
    ctx.fill();
    ctx.lineWidth = .7;
    ctx.strokeStyle = "rgba(20,90,42,.35)";
    ctx.stroke();
  });
}