async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#f7f8f8;";
  
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const grad = (x0, y0, x1, y1, stops) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  };
  const radial = (x0, y0, r0, x1, y1, r1, stops) => {
    const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  };
  const path = (points) => {
    ctx.beginPath();
    points.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
    ctx.closePath();
  };

  // Wall base
  ctx.fillStyle = grad(0, 0, 0, 360, [
    [0, "#ffffff"], [0.55, "#f8faf9"], [1, "#e9eded"]
  ]);
  ctx.fillRect(0, 0, W, 365);

  // Soft window light on left wall
  ctx.fillStyle = grad(0, 0, 210, 0, [
    [0, "rgba(255,255,255,.98)"], [0.55, "rgba(255,255,255,.45)"], [1, "rgba(255,255,255,0)"]
  ]);
  ctx.fillRect(0, 0, 230, 365);

  // Window frame
  ctx.fillStyle = "#dfe4e4";
  ctx.fillRect(22, 28, 112, 174);
  ctx.fillStyle = "#fafcfb";
  ctx.fillRect(27, 33, 102, 164);
  ctx.fillStyle = grad(27, 33, 129, 197, [
    [0, "#dcecef"], [0.45, "#f7fbfa"], [1, "#c9d8d8"]
  ]);
  ctx.fillRect(31, 37, 94, 156);
  ctx.fillStyle = "rgba(255,255,255,.72)";
  ctx.fillRect(74, 37, 4, 156);
  ctx.fillRect(31, 112, 94, 4);
  ctx.strokeStyle = "#c4cccd";
  ctx.lineWidth = 1;
  ctx.strokeRect(22.5, 28.5, 112, 174);

  // Window light beams
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = "#ffffff";
  path([[31, 193], [125, 193], [285, 365], [115, 365]]);
  ctx.fill();
  ctx.restore();

  // Wall panel seams
  ctx.strokeStyle = "rgba(190,198,198,.28)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(185, 0); ctx.lineTo(185, 347);
  ctx.moveTo(370, 0); ctx.lineTo(370, 347);
  ctx.stroke();

  // Minimalist wall art
  ctx.fillStyle = "#e3e7e6";
  ctx.fillRect(397, 62, 67, 88);
  ctx.fillStyle = "#fafcfb";
  ctx.fillRect(401, 66, 59, 80);
  ctx.strokeStyle = "#b9c9c5";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(430, 103, 20, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.strokeStyle = "#d1d8d5";
  ctx.beginPath();
  ctx.moveTo(414, 126); ctx.quadraticCurveTo(430, 108, 447, 126);
  ctx.stroke();

  // Small shelf
  ctx.fillStyle = "rgba(170,178,178,.25)";
  ctx.fillRect(278, 157, 78, 4);
  ctx.fillStyle = "#e8eceb";
  ctx.fillRect(280, 153, 74, 4);
  // bottles on shelf
  ctx.fillStyle = "#dce5e2";
  ctx.fillRect(291, 132, 12, 21);
  ctx.fillStyle = "#b9c8c4";
  ctx.fillRect(294, 128, 6, 5);
  ctx.fillStyle = "#f1f3f1";
  ctx.fillRect(311, 137, 15, 16);
  ctx.fillStyle = "#c3cfcc";
  ctx.fillRect(315, 133, 7, 5);
  ctx.fillStyle = "#e0e8e5";
  ctx.fillRect(335, 140, 9, 13);

  // Baseboard
  ctx.fillStyle = "#dfe3e2";
  ctx.fillRect(0, 347, W, 7);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 347, W, 2);

  // Floor
  ctx.fillStyle = grad(0, 354, 0, 512, [
    [0, "#d8dcdb"], [1, "#c4c9c8"]
  ]);
  ctx.fillRect(0, 354, W, 158);

  // Floor tiles perspective
  ctx.strokeStyle = "rgba(255,255,255,.55)";
  ctx.lineWidth = 1;
  [0, 64, 128, 192, 256, 320, 384, 448, 512].forEach(x => {
    ctx.beginPath();
    ctx.moveTo(256 + (x - 256) * 0.35, 354);
    ctx.lineTo(x, 512);
    ctx.stroke();
  });
  [374, 397, 425, 458, 496].forEach(y => {
    ctx.beginPath();
    ctx.moveTo(0, y); ctx.lineTo(W, y);
    ctx.stroke();
  });
  ctx.strokeStyle = "rgba(130,138,138,.18)";
  [375, 398, 426, 459, 497].forEach(y => {
    ctx.beginPath(); ctx.moveTo(0, y + 1); ctx.lineTo(W, y + 1); ctx.stroke();
  });

  // Shadows under furniture
  ctx.fillStyle = radial(270, 430, 10, 270, 430, 170, [
    [0, "rgba(70,78,78,.25)"], [1, "rgba(70,78,78,0)"]
  ]);
  ctx.fillRect(80, 370, 390, 110);
  ctx.fillStyle = radial(145, 414, 5, 145, 414, 80, [
    [0, "rgba(60,68,68,.22)"], [1, "rgba(60,68,68,0)"]
  ]);
  ctx.fillRect(50, 375, 190, 80);

  // Sink pedestal
  ctx.fillStyle = grad(112, 280, 165, 420, [
    [0, "#ffffff"], [0.5, "#f0f3f2"], [1, "#d8dddc"]
  ]);
  path([[119, 302], [157, 302], [162, 397], [151, 414], [124, 414], [113, 397]]);
  ctx.fill();
  ctx.strokeStyle = "rgba(170,178,178,.45)";
  ctx.stroke();

  // Sink basin
  ctx.fillStyle = "#e2e7e6";
  ctx.beginPath();
  ctx.ellipse(138, 296, 48, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = grad(95, 278, 175, 307, [
    [0, "#ffffff"], [0.65, "#f7f9f8"], [1, "#dce1e0"]
  ]);
  ctx.beginPath();
  ctx.ellipse(138, 291, 48, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#c8cecd";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = "#d4dadb";
  ctx.beginPath();
  ctx.ellipse(138, 291, 31, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#b8c0bf";
  ctx.beginPath();
  ctx.ellipse(138, 291, 5, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Faucet
  ctx.strokeStyle = "#aeb8b8";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(138, 282); ctx.lineTo(138, 263);
  ctx.quadraticCurveTo(138, 252, 148, 252);
  ctx.lineTo(155, 252);
  ctx.stroke();
  ctx.strokeStyle = "#e8eeee";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(137, 281); ctx.lineTo(137, 263);
  ctx.quadraticCurveTo(137, 255, 147, 255);
  ctx.lineTo(154, 255);
  ctx.stroke();
  ctx.fillStyle = "#aeb8b8";
  ctx.fillRect(130, 278, 8, 3);
  ctx.fillRect(148, 278, 8, 3);

  // Tub outer body
  ctx.fillStyle = grad(177, 315, 420, 447, [
    [0, "#ffffff"], [0.35, "#f8faf9"], [0.75, "#e2e6e5"], [1, "#cdd3d2"]
  ]);
  ctx.beginPath();
  ctx.moveTo(177, 337);
  ctx.quadraticCurveTo(181, 313, 207, 307);
  ctx.lineTo(385, 307);
  ctx.quadraticCurveTo(414, 311, 421, 337);
  ctx.lineTo(407, 414);
  ctx.quadraticCurveTo(400, 438, 374, 443);
  ctx.lineTo(220, 443);
  ctx.quadraticCurveTo(193, 438, 187, 414);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(165,174,173,.55)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Tub rim
  ctx.fillStyle = "#d8dddc";
  ctx.beginPath();
  ctx.ellipse(299, 326, 119, 27, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = grad(190, 305, 405, 342, [
    [0, "#ffffff"], [0.45, "#fdfefe"], [1, "#e0e5e4"]
  ]);
  ctx.beginPath();
  ctx.ellipse(299, 321, 121, 27, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#c5cccb";
  ctx.stroke();

  // Tub interior
  ctx.fillStyle = grad(220, 310, 370, 340, [
    [0, "#dce3e2"], [0.45, "#f8faf9"], [1, "#cbd3d2"]
  ]);
  ctx.beginPath();
  ctx.ellipse(299, 322, 103, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.7)";
  ctx.beginPath();
  ctx.ellipse(280, 318, 65, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tub front highlight
  ctx.fillStyle = grad(0, 345, 0, 430, [
    [0, "rgba(255,255,255,.75)"], [1, "rgba(255,255,255,0)"]
  ]);
  ctx.beginPath();
  ctx.moveTo(194, 347);
  ctx.quadraticCurveTo(299, 365, 408, 346);
  ctx.lineTo(399, 405);
  ctx.quadraticCurveTo(299, 425, 202, 405);
  ctx.closePath();
  ctx.fill();

  // Tub drain
  ctx.fillStyle = "#aeb8b7";
  ctx.beginPath();
  ctx.ellipse(299, 326, 5, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Freestanding chrome tub faucet
  ctx.strokeStyle = "#9ca8a8";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(407, 326); ctx.lineTo(407, 247);
  ctx.quadraticCurveTo(407, 232, 393, 232);
  ctx.lineTo(383, 232);
  ctx.stroke();
  ctx.strokeStyle = "#eef2f1";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(405, 324); ctx.lineTo(405, 247);
  ctx.quadraticCurveTo(405, 235, 393, 235);
  ctx.lineTo(383, 235);
  ctx.stroke();
  ctx.fillStyle = "#a5b0af";
  ctx.beginPath();
  ctx.ellipse(407, 327, 8, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#dfe5e4";
  ctx.beginPath();
  ctx.ellipse(383, 232, 5, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tub feet
  ctx.fillStyle = "#9ca6a5";
  ctx.fillRect(211, 435, 8, 12);
  ctx.fillRect(382, 435, 8, 12);
  ctx.fillStyle = "#e5e9e8";
  ctx.fillRect(212, 435, 3, 11);
  ctx.fillRect(383, 435, 3, 11);

  // Towel on tub edge
  ctx.fillStyle = "#f5f7f6";
  path([[188, 337], [224, 340], [220, 382], [190, 378]]);
  ctx.fill();
  ctx.strokeStyle = "rgba(180,188,187,.45)";
  ctx.stroke();
  ctx.strokeStyle = "rgba(200,207,205,.5)";
  ctx.lineWidth = 1;
  for (let y = 345; y < 377; y += 5) {
    ctx.beginPath(); ctx.moveTo(191, y); ctx.lineTo(221, y + 2); ctx.stroke();
  }

  // Foreground subtle light
  ctx.fillStyle = grad(0, 350, 512, 512, [
    [0, "rgba(255,255,255,.18)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,.08)"]
  ]);
  ctx.fillRect(0, 350, W, 162);
}