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
  const path = (points) => {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
  };

  // Wall base
  ctx.fillStyle = grad(0, 0, 0, 340, [
    [0, "#ffffff"], [0.55, "#f8faf9"], [1, "#eef1f0"]
  ]);
  ctx.fillRect(0, 0, W, 345);

  // Soft daylight from left
  const light = ctx.createRadialGradient(35, 90, 10, 35, 90, 390);
  light.addColorStop(0, "rgba(255,255,255,.95)");
  light.addColorStop(0.45, "rgba(250,255,252,.35)");
  light.addColorStop(1, "rgba(220,228,226,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, 360);

  // Wall panel seams
  ctx.strokeStyle = "rgba(190,200,199,.28)";
  ctx.lineWidth = 1;
  [128, 256, 384].forEach(x => {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 337); ctx.stroke();
  });
  ctx.beginPath(); ctx.moveTo(0, 168); ctx.lineTo(512, 168); ctx.stroke();

  // Baseboard
  ctx.fillStyle = "#e3e8e7";
  ctx.fillRect(0, 333, 512, 8);
  ctx.fillStyle = "rgba(255,255,255,.9)";
  ctx.fillRect(0, 333, 512, 2);

  // Floor
  path([[0,341],[512,341],[512,512],[0,512]]);
  ctx.fillStyle = grad(0, 341, 0, 512, [
    [0, "#dfe3e2"], [1, "#c9cecd"]
  ]);
  ctx.fill();

  // Floor tiles perspective
  ctx.strokeStyle = "rgba(151,160,158,.38)";
  ctx.lineWidth = 1;
  [375, 414, 458].forEach(y => {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
  });
  const vanishX = 258;
  [0, 64, 128, 192, 256, 320, 384, 448, 512].forEach(x => {
    ctx.beginPath();
    ctx.moveTo(vanishX + (x - vanishX) * 0.28, 341);
    ctx.lineTo(x, 512);
    ctx.stroke();
  });
  // subtle tile highlights
  ctx.fillStyle = "rgba(255,255,255,.18)";
  ctx.fillRect(0, 344, 512, 2);

  // Window glow / framed artwork
  ctx.fillStyle = "rgba(225,232,230,.45)";
  ctx.fillRect(54, 52, 92, 108);
  ctx.strokeStyle = "rgba(190,201,199,.55)";
  ctx.lineWidth = 3;
  ctx.strokeRect(54, 52, 92, 108);
  ctx.fillStyle = "rgba(255,255,255,.55)";
  ctx.fillRect(59, 57, 82, 98);
  ctx.strokeStyle = "rgba(207,216,214,.45)";
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(100, 57); ctx.lineTo(100, 155); ctx.moveTo(59, 106); ctx.lineTo(141, 106); ctx.stroke();

  // Minimal wall art right
  ctx.fillStyle = "#f1f3f2";
  ctx.fillRect(397, 66, 67, 88);
  ctx.strokeStyle = "rgba(177,188,186,.55)";
  ctx.lineWidth = 2;
  ctx.strokeRect(397, 66, 67, 88);
  ctx.strokeStyle = "#b9c6c3";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(414, 126); ctx.quadraticCurveTo(428, 92, 447, 80);
  ctx.quadraticCurveTo(457, 110, 451, 137);
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(426, 132); ctx.quadraticCurveTo(445, 118, 458, 96); ctx.stroke();

  // Vanity shadow
  ctx.fillStyle = "rgba(75,88,87,.18)";
  ctx.beginPath(); ctx.ellipse(365, 371, 105, 18, 0, 0, Math.PI * 2); ctx.fill();

  // Vanity cabinet
  ctx.fillStyle = grad(0, 270, 0, 365, [[0,"#ffffff"],[1,"#e4e9e8"]]);
  path([[294,278],[452,278],[462,357],[286,357]]);
  ctx.fill();
  ctx.strokeStyle = "rgba(177,188,186,.55)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = "#f9fbfa";
  path([[302,290],[370,290],[370,350],[298,350]]);
  ctx.fill(); ctx.stroke();
  path([[374,290],[444,290],[451,350],[374,350]]);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#aebbbb";
  ctx.fillRect(358, 316, 5, 2);
  ctx.fillRect(383, 316, 5, 2);
  ctx.fillStyle = "#b4bfbd";
  ctx.fillRect(298, 357, 5, 18);
  ctx.fillRect(443, 357, 5, 18);

  // Countertop
  ctx.fillStyle = "#fdfefd";
  path([[280,268],[458,268],[468,280],[278,280]]);
  ctx.fill();
  ctx.strokeStyle = "rgba(174,185,183,.65)";
  ctx.stroke();
  ctx.fillStyle = "rgba(205,213,211,.45)";
  ctx.fillRect(280, 278, 187, 3);

  // Sink basin
  ctx.fillStyle = "#e4eae9";
  ctx.beginPath();
  ctx.ellipse(373, 271, 42, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fafcfb";
  ctx.beginPath();
  ctx.ellipse(373, 269, 36, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(164,176,174,.5)";
  ctx.stroke();

  // Faucet
  ctx.strokeStyle = "#9ea9a8";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(407, 267); ctx.lineTo(407, 247);
  ctx.quadraticCurveTo(407, 238, 397, 238);
  ctx.lineTo(390, 238);
  ctx.stroke();
  ctx.strokeStyle = "#dce2e1";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(405, 266); ctx.lineTo(405, 248); ctx.quadraticCurveTo(404, 242, 397, 242); ctx.stroke();
  ctx.fillStyle = "#b7c1c0";
  ctx.fillRect(397, 244, 10, 3);

  // Tub shadow
  ctx.fillStyle = "rgba(68,80,79,.22)";
  ctx.beginPath(); ctx.ellipse(190, 432, 151, 31, -0.03, 0, Math.PI * 2); ctx.fill();

  // Freestanding tub body
  ctx.fillStyle = grad(0, 290, 0, 450, [
    [0, "#ffffff"], [0.45, "#f5f8f7"], [1, "#d8dfde"]
  ]);
  ctx.beginPath();
  ctx.moveTo(48, 326);
  ctx.quadraticCurveTo(53, 292, 91, 286);
  ctx.lineTo(278, 286);
  ctx.quadraticCurveTo(313, 290, 320, 324);
  ctx.lineTo(302, 414);
  ctx.quadraticCurveTo(294, 447, 255, 456);
  ctx.lineTo(105, 456);
  ctx.quadraticCurveTo(67, 450, 61, 416);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(164,176,174,.65)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Tub rim
  ctx.fillStyle = "#e6ecea";
  ctx.beginPath();
  ctx.ellipse(184, 316, 136, 37, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(184, 313, 128, 31, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(177,188,186,.7)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Tub interior
  ctx.fillStyle = grad(0, 290, 0, 337, [[0,"#f8faf9"],[1,"#dce4e2"]]);
  ctx.beginPath();
  ctx.ellipse(184, 315, 108, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(190,200,198,.65)";
  ctx.stroke();

  // Tub highlight
  ctx.fillStyle = "rgba(255,255,255,.85)";
  ctx.beginPath();
  ctx.moveTo(76, 337); ctx.quadraticCurveTo(88, 302, 126, 299);
  ctx.lineTo(236, 299); ctx.quadraticCurveTo(218, 308, 105, 311);
  ctx.quadraticCurveTo(84, 313, 76, 337);
  ctx.fill();

  // Tub feet
  ctx.fillStyle = "#9ca9a7";
  path([[94,445],[110,445],[107,466],[98,466]]); ctx.fill();
  path([[257,445],[273,445],[277,466],[268,466]]); ctx.fill();

  // Freestanding chrome shower / filler
  ctx.strokeStyle = "#8f9c9b";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(286, 306); ctx.lineTo(286, 174);
  ctx.quadraticCurveTo(286, 158, 270, 158);
  ctx.lineTo(252, 158);
  ctx.stroke();
  ctx.strokeStyle = "#dce3e2";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(284, 303); ctx.lineTo(284, 175);
  ctx.quadraticCurveTo(283, 163, 270, 163);
  ctx.lineTo(253, 163);
  ctx.stroke();
  ctx.fillStyle = "#aebbbb";
  ctx.beginPath(); ctx.ellipse(249, 158, 8, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#d9e0df";
  ctx.beginPath(); ctx.ellipse(249, 157, 5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#9da9a8";
  ctx.beginPath(); ctx.arc(286, 218, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#dce3e2";
  ctx.beginPath(); ctx.arc(285, 217, 3, 0, Math.PI * 2); ctx.fill();

  // Small plant on counter
  ctx.fillStyle = "#d8dddb";
  ctx.beginPath(); ctx.ellipse(326, 260, 12, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f7f8f6";
  path([[317,251],[335,251],[333,265],[320,265]]); ctx.fill();
  ctx.strokeStyle = "#718b78";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(326, 253); ctx.lineTo(322, 238);
  ctx.moveTo(326, 253); ctx.lineTo(331, 237);
  ctx.moveTo(326, 251); ctx.lineTo(316, 244);
  ctx.stroke();
  ctx.fillStyle = "#8fa58e";
  ctx.beginPath(); ctx.ellipse(320,238,5,9,-.5,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(333,237,5,9,.5,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(315,244,5,7,-.9,0,Math.PI*2); ctx.fill();

  // Foreground light reflection
  ctx.fillStyle = grad(0, 430, 0, 512, [[0,"rgba(255,255,255,0)"],[1,"rgba(255,255,255,.22)"]]);
  ctx.fillRect(0, 430, 512, 82);
}