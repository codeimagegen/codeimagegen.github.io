async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#f7f7f5;";
  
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

  // Base walls
  ctx.fillStyle = "#f5f5f2";
  ctx.fillRect(0, 0, W, 350);

  // Subtle wall light
  ctx.fillStyle = grad(0, 0, W, 0, [
    [0, "#fdfdfb"], [0.48, "#f5f5f2"], [1, "#e9eae8"]
  ]);
  ctx.fillRect(0, 0, W, 346);

  // Right wall / corner
  ctx.fillStyle = grad(380, 0, 512, 0, [
    [0, "rgba(218,220,217,.12)"], [1, "rgba(202,205,202,.28)"]
  ]);
  ctx.fillRect(380, 0, 132, 346);

  // Ceiling line
  ctx.fillStyle = "#e4e5e2";
  ctx.fillRect(0, 0, 512, 5);
  ctx.fillStyle = "rgba(255,255,255,.9)";
  ctx.fillRect(0, 6, 512, 2);

  // Baseboard
  ctx.fillStyle = "#d9dad7";
  ctx.fillRect(0, 342, 512, 5);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 340, 512, 4);
  ctx.fillStyle = "rgba(150,153,150,.2)";
  ctx.fillRect(0, 347, 512, 2);

  // Large window on left
  ctx.fillStyle = "#d8dbd8";
  ctx.fillRect(23, 45, 126, 166);
  ctx.fillStyle = "#eef3f1";
  ctx.fillRect(28, 50, 116, 156);
  ctx.fillStyle = grad(28, 50, 144, 206, [
    [0, "#fcffff"], [0.52, "#e7f0f0"], [1, "#cfdedb"]
  ]);
  ctx.fillRect(31, 53, 110, 150);
  ctx.fillStyle = "#f7f8f6";
  ctx.fillRect(82, 50, 5, 156);
  ctx.fillStyle = "#f7f8f6";
  ctx.fillRect(28, 122, 116, 5);
  ctx.strokeStyle = "rgba(178,187,185,.45)";
  ctx.lineWidth = 1;
  ctx.strokeRect(28.5, 50.5, 115, 155);
  ctx.fillStyle = "rgba(255,255,255,.4)";
  ctx.fillRect(33, 55, 4, 63);

  // Window sill
  ctx.fillStyle = "#d4d6d3";
  ctx.fillRect(17, 210, 138, 7);
  ctx.fillStyle = "#fafaf8";
  ctx.fillRect(20, 208, 132, 5);
  ctx.fillStyle = "rgba(120,125,122,.15)";
  ctx.fillRect(20, 217, 132, 3);

  // Art frame
  ctx.fillStyle = "#d6d7d4";
  ctx.fillRect(243, 73, 78, 88);
  ctx.fillStyle = "#fdfdfc";
  ctx.fillRect(247, 77, 70, 80);
  ctx.fillStyle = "#eeefed";
  ctx.fillRect(254, 84, 56, 66);
  ctx.fillStyle = "#d1d3d0";
  ctx.beginPath();
  ctx.arc(282, 112, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#b9bbb8";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(264, 135); ctx.lineTo(276, 119); ctx.lineTo(289, 128); ctx.lineTo(299, 107);
  ctx.stroke();

  // Narrow framed photo
  ctx.fillStyle = "#caccc9";
  ctx.fillRect(350, 71, 52, 68);
  ctx.fillStyle = "#fbfbfa";
  ctx.fillRect(354, 75, 44, 60);
  ctx.fillStyle = "#e2e4e1";
  ctx.fillRect(359, 81, 34, 47);
  ctx.fillStyle = "#bfc2bf";
  ctx.beginPath();
  ctx.arc(376, 100, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c7c9c6";
  ctx.fillRect(365, 114, 22, 8);

  // Floor
  ctx.fillStyle = grad(0, 348, 0, 512, [
    [0, "#d9dad7"], [1, "#c6c8c5"]
  ]);
  ctx.beginPath();
  ctx.moveTo(0, 348); ctx.lineTo(512, 348); ctx.lineTo(512, 512); ctx.lineTo(0, 512);
  ctx.fill();

  // Floor perspective tile lines
  ctx.strokeStyle = "rgba(142,146,143,.28)";
  ctx.lineWidth = 1;
  [414, 478].forEach(y => {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
  });
  [86, 202, 318, 434].forEach(x => {
    ctx.beginPath(); ctx.moveTo(256, 348); ctx.lineTo(x, 512); ctx.stroke();
  });
  ctx.strokeStyle = "rgba(255,255,255,.4)";
  ctx.beginPath();
  ctx.moveTo(0, 349); ctx.lineTo(512, 349); ctx.stroke();

  // Soft sunlight pool
  ctx.fillStyle = grad(0, 0, 0, 512, [
    [0, "rgba(255,255,245,.25)"], [1, "rgba(255,255,245,0)"]
  ]);
  ctx.beginPath();
  ctx.moveTo(20, 348); ctx.lineTo(180, 348); ctx.lineTo(330, 512); ctx.lineTo(12, 512);
  ctx.fill();

  // Tub shadow
  ctx.fillStyle = "rgba(84,88,85,.18)";
  ctx.beginPath();
  ctx.ellipse(170, 437, 137, 31, 0, 0, Math.PI * 2);
  ctx.fill();

  // Freestanding tub body
  ctx.fillStyle = grad(72, 285, 253, 430, [
    [0, "#ffffff"], [0.36, "#f6f7f5"], [0.75, "#e5e7e4"], [1, "#cfd2ce"]
  ]);
  ctx.beginPath();
  ctx.moveTo(73, 330);
  ctx.quadraticCurveTo(75, 302, 102, 296);
  ctx.lineTo(213, 296);
  ctx.quadraticCurveTo(249, 298, 255, 327);
  ctx.lineTo(245, 403);
  ctx.quadraticCurveTo(238, 431, 183, 438);
  ctx.lineTo(122, 438);
  ctx.quadraticCurveTo(78, 433, 71, 405);
  ctx.closePath();
  ctx.fill();

  // Tub rim outer
  ctx.fillStyle = "#fdfefd";
  ctx.beginPath();
  ctx.ellipse(164, 307, 94, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d3d6d2";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Tub basin inside
  ctx.fillStyle = grad(100, 287, 220, 326, [
    [0, "#d6dad7"], [0.45, "#f6f7f5"], [1, "#c6cbc8"]
  ]);
  ctx.beginPath();
  ctx.ellipse(164, 304, 83, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(190,196,191,.8)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Tub highlight
  ctx.fillStyle = "rgba(255,255,255,.9)";
  ctx.beginPath();
  ctx.ellipse(140, 299, 48, 10, -0.08, 0, Math.PI * 2);
  ctx.fill();

  // Faucet behind tub
  ctx.strokeStyle = "#8e9998";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(161, 301); ctx.lineTo(161, 270); ctx.quadraticCurveTo(161, 252, 179, 252); ctx.lineTo(188, 252);
  ctx.stroke();
  ctx.strokeStyle = "#e1e5e3";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(162, 299); ctx.lineTo(162, 270); ctx.quadraticCurveTo(162, 256, 179, 256);
  ctx.stroke();
  ctx.fillStyle = "#b8c1bf";
  ctx.beginPath();
  ctx.ellipse(161, 300, 8, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sink pedestal shadow
  ctx.fillStyle = "rgba(80,84,81,.18)";
  ctx.beginPath();
  ctx.ellipse(382, 443, 76, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sink vanity/pedestal
  ctx.fillStyle = grad(342, 318, 420, 445, [
    [0, "#ffffff"], [0.5, "#f3f4f2"], [1, "#d2d5d1"]
  ]);
  ctx.beginPath();
  ctx.moveTo(353, 324);
  ctx.lineTo(413, 324);
  ctx.lineTo(421, 422);
  ctx.quadraticCurveTo(415, 441, 383, 444);
  ctx.quadraticCurveTo(352, 441, 346, 422);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#d1d4d0";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Sink basin
  ctx.fillStyle = "#fdfefd";
  ctx.beginPath();
  ctx.moveTo(329, 292);
  ctx.quadraticCurveTo(334, 278, 353, 275);
  ctx.lineTo(411, 275);
  ctx.quadraticCurveTo(431, 279, 436, 292);
  ctx.lineTo(429, 319);
  ctx.quadraticCurveTo(424, 331, 405, 334);
  ctx.lineTo(360, 334);
  ctx.quadraticCurveTo(339, 331, 335, 318);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#d0d3d0";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Sink interior
  ctx.fillStyle = grad(340, 285, 425, 317, [
    [0, "#e2e5e2"], [0.5, "#fcfdfb"], [1, "#cfd4d0"]
  ]);
  ctx.beginPath();
  ctx.ellipse(383, 294, 44, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(196,201,198,.8)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Sink chrome faucet
  ctx.strokeStyle = "#8d9897";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(383, 286); ctx.lineTo(383, 255);
  ctx.quadraticCurveTo(383, 240, 397, 240);
  ctx.lineTo(405, 240);
  ctx.stroke();
  ctx.strokeStyle = "#eef0ed";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(384, 285); ctx.lineTo(384, 255);
  ctx.quadraticCurveTo(384, 244, 397, 244);
  ctx.stroke();
  ctx.fillStyle = "#aab4b2";
  ctx.beginPath();
  ctx.ellipse(405, 241, 5, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pedestal seam
  ctx.strokeStyle = "rgba(179,184,179,.65)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(349, 339); ctx.quadraticCurveTo(383, 347, 419, 338);
  ctx.stroke();

  // Plants
  ctx.fillStyle = "#d7d9d4";
  ctx.fillRect(454, 274, 29, 38);
  ctx.fillStyle = "#c5cbc6";
  ctx.beginPath();
  ctx.ellipse(468, 274, 15, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#82998b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(468, 276); ctx.quadraticCurveTo(456, 249, 449, 231);
  ctx.moveTo(468, 276); ctx.quadraticCurveTo(471, 244, 481, 227);
  ctx.moveTo(468, 276); ctx.quadraticCurveTo(480, 253, 491, 250);
  ctx.moveTo(468, 276); ctx.quadraticCurveTo(460, 253, 455, 245);
  ctx.stroke();
  ctx.fillStyle = "#9aaf9d";
  [[447,230],[454,241],[481,226],[490,249],[455,245],[472,238]].forEach(([x,y]) => {
    ctx.beginPath(); ctx.ellipse(x, y, 7, 3.5, -0.5, 0, Math.PI*2); ctx.fill();
  });

  // Fine ambient vignette
  ctx.fillStyle = grad(0, 0, 0, 512, [
    [0, "rgba(255,255,255,.08)"], [0.72, "rgba(255,255,255,0)"], [1, "rgba(75,80,77,.08)"]
  ]);
  ctx.fillRect(0, 0, 512, 512);
}