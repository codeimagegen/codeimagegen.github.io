async function render(stage) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const canvas = document.createElement("canvas");
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const gold = "#c99535";
  const brightGold = "#e4bc61";
  const deepGold = "#8a5e1f";
  const navy = "#102c42";
  const cream = "#e9d9a9";
  const teal = "#167d80";
  const seaDark = "#075761";

  function rect(x, y, w, h, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
  }

  function line(x1, y1, x2, y2, color, width = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function polygon(points, fill) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // Cream poster ground
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#f3e5bb");
  bg.addColorStop(0.55, "#ead49a");
  bg.addColorStop(1, "#d9bd78");
  rect(0, 0, W, H, bg);

  // Subtle paper grain
  ctx.globalAlpha = 0.08;
  for (let i = 0; i < 9000; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    ctx.fillStyle = Math.random() > 0.5 ? "#6e4c20" : "#fff4d0";
    ctx.fillRect(x, y, 0.6, 0.6);
  }
  ctx.globalAlpha = 1;

  // Outer gold frame
  rect(10, 10, 492, 492, gold);
  rect(14, 14, 484, 484, cream);
  rect(18, 18, 476, 476, gold);
  rect(22, 22, 468, 468, cream);
  line(24, 24, 488, 24, deepGold, 1);
  line(24, 488, 488, 488, deepGold, 1);
  line(24, 24, 24, 488, deepGold, 1);
  line(488, 24, 488, 488, deepGold, 1);

  // Corner deco ornaments
  function corner(cx, cy, sx, sy) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sx, sy);
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 28); ctx.lineTo(0, 8); ctx.lineTo(8, 0); ctx.lineTo(28, 0);
    ctx.stroke();
    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.arc(10, 10, 4, 0, Math.PI * 2);
    ctx.fill();
    line(15, 15, 25, 25, gold, 1);
    ctx.restore();
  }
  corner(27, 27, 1, 1);
  corner(485, 27, -1, 1);
  corner(27, 485, 1, -1);
  corner(485, 485, -1, -1);

  // Title
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 42px Georgia, serif";
  ctx.fillStyle = deepGold;
  ctx.fillText("AURORA LINE", 257, 61);
  ctx.fillStyle = brightGold;
  ctx.fillText("AURORA LINE", 256, 60);

  // Title decorative rules
  line(54, 43, 143, 43, gold, 2);
  line(369, 43, 458, 43, gold, 2);
  line(54, 78, 143, 78, gold, 2);
  line(369, 78, 458, 78, gold, 2);
  for (const x of [67, 78, 434, 445]) {
    line(x, 47, x, 74, gold, 1);
  }

  // Sunburst behind liner
  const sunX = 256, sunY = 184;
  ctx.save();
  ctx.beginPath();
  ctx.arc(sunX, sunY, 112, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 28; i++) {
    const a = (Math.PI * 2 * i) / 28;
    const a2 = a + 0.055;
    ctx.beginPath();
    ctx.moveTo(sunX, sunY);
    ctx.lineTo(sunX + Math.cos(a) * 170, sunY + Math.sin(a) * 170);
    ctx.lineTo(sunX + Math.cos(a2) * 170, sunY + Math.sin(a2) * 170);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? "#d9a83f" : "#f0c866";
    ctx.fill();
  }
  ctx.restore();

  // Sun disc and halo
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 113, 0, Math.PI * 2);
  ctx.stroke();
  const sunGrad = ctx.createRadialGradient(240, 165, 8, sunX, sunY, 76);
  sunGrad.addColorStop(0, "#ffe29a");
  sunGrad.addColorStop(0.7, "#e5ae43");
  sunGrad.addColorStop(1, "#b87925");
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 72, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#f7d878";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 72, 0, Math.PI * 2);
  ctx.stroke();

  // Vertical deco rays around sun
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * 2 * i / 12;
    const x1 = sunX + Math.cos(a) * 116;
    const y1 = sunY + Math.sin(a) * 116;
    const x2 = sunX + Math.cos(a) * 139;
    const y2 = sunY + Math.sin(a) * 139;
    line(x1, y1, x2, y2, gold, 2);
  }

  // Ocean band
  const sea = ctx.createLinearGradient(0, 285, 0, 470);
  sea.addColorStop(0, "#23979a");
  sea.addColorStop(0.45, teal);
  sea.addColorStop(1, seaDark);
  rect(31, 286, 450, 184, sea);

  // Geometric wave bands
  for (let row = 0; row < 7; row++) {
    const y = 300 + row * 23;
    ctx.beginPath();
    ctx.moveTo(31, y);
    for (let x = 31; x <= 481; x += 24) {
      const h = (row % 2 === 0) ? 8 : 5;
      ctx.quadraticCurveTo(x + 6, y - h, x + 12, y);
      ctx.quadraticCurveTo(x + 18, y + h, x + 24, y);
    }
    ctx.lineTo(481, y + 15);
    ctx.lineTo(31, y + 15);
    ctx.closePath();
    ctx.fillStyle = row % 3 === 0 ? "#3aa9a4" : (row % 3 === 1 ? "#117f84" : "#0a6873");
    ctx.fill();
  }

  // Gold wave highlights
  ctx.strokeStyle = "#d4b45e";
  ctx.lineWidth = 1.4;
  for (let row = 0; row < 5; row++) {
    const y = 311 + row * 34;
    ctx.beginPath();
    for (let x = 38; x < 480; x += 30) {
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 8, y - 6, x + 16, y);
      ctx.quadraticCurveTo(x + 23, y + 4, x + 29, y);
    }
    ctx.stroke();
  }

  // Ship shadow
  ctx.fillStyle = "rgba(5,35,48,.35)";
  ctx.beginPath();
  ctx.ellipse(258, 350, 194, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ship hull
  ctx.beginPath();
  ctx.moveTo(67, 302);
  ctx.lineTo(431, 302);
  ctx.lineTo(414, 350);
  ctx.quadraticCurveTo(393, 369, 350, 374);
  ctx.lineTo(137, 374);
  ctx.quadraticCurveTo(94, 366, 76, 344);
  ctx.closePath();
  const hull = ctx.createLinearGradient(0, 300, 0, 375);
  hull.addColorStop(0, navy);
  hull.addColorStop(0.7, "#123d56");
  hull.addColorStop(1, "#071f32");
  ctx.fillStyle = hull;
  ctx.fill();
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Cream upper hull stripe
  ctx.beginPath();
  ctx.moveTo(67, 302);
  ctx.lineTo(431, 302);
  ctx.lineTo(424, 320);
  ctx.lineTo(75, 320);
  ctx.closePath();
  ctx.fillStyle = cream;
  ctx.fill();
  line(76, 320, 424, 320, gold, 2);

  // Hull portholes
  for (let i = 0; i < 17; i++) {
    const x = 103 + i * 17.3;
    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.arc(x, 338, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Superstructure
  ctx.fillStyle = cream;
  ctx.strokeStyle = gold;
  ctx.lineWidth = 1.5;
  ctx.fillRect(126, 274, 250, 28);
  ctx.strokeRect(126, 274, 250, 28);
  ctx.fillRect(151, 252, 198, 22);
  ctx.strokeRect(151, 252, 198, 22);
  ctx.fillRect(180, 236, 140, 16);
  ctx.strokeRect(180, 236, 140, 16);

  // Windows
  for (let i = 0; i < 13; i++) {
    const x = 137 + i * 17;
    ctx.fillStyle = navy;
    ctx.fillRect(x, 281, 8, 10);
    ctx.strokeStyle = gold;
    ctx.lineWidth = 0.7;
    ctx.strokeRect(x, 281, 8, 10);
  }
  for (let i = 0; i < 10; i++) {
    const x = 163 + i * 17;
    ctx.fillStyle = navy;
    ctx.fillRect(x, 258, 7, 9);
    ctx.strokeRect(x, 258, 7, 9);
  }
  for (let i = 0; i < 7; i++) {
    const x = 192 + i * 17;
    ctx.fillStyle = navy;
    ctx.fillRect(x, 240, 7, 7);
    ctx.strokeRect(x, 240, 7, 7);
  }

  // Funnels
  function funnel(x, y, w, h) {
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x + 5, y);
    ctx.lineTo(x + w - 5, y);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fillStyle = navy;
    ctx.fill();
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = gold;
    ctx.fillRect(x + 4, y + 3, w - 8, 5);
  }
  funnel(207, 205, 28, 31);
  funnel(267, 197, 28, 39);

  // Smokestack tips and smoke
  ctx.fillStyle = "rgba(244,226,177,.65)";
  for (const [x, y, r] of [[222,193,7],[230,184,10],[282,185,8],[292,175,12],[301,164,9]]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bow and stern accents
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.moveTo(67, 302); ctx.lineTo(84, 302); ctx.lineTo(76, 320); ctx.lineTo(67, 320);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(416, 302); ctx.lineTo(431, 302); ctx.lineTo(424, 320); ctx.lineTo(414, 320);
  ctx.closePath(); ctx.fill();

  // Mast
  line(256, 236, 256, 184, gold, 2);
  line(256, 190, 244, 207, gold, 1);
  line(256, 190, 270, 207, gold, 1);
  ctx.fillStyle = gold;
  ctx.fillRect(254, 181, 4, 8);

  // Foreground cresting waves over hull
  ctx.strokeStyle = "#b9d3a3";
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const x = 43 + i * 58;
    ctx.beginPath();
    ctx.moveTo(x, 367 + (i % 2) * 4);
    ctx.quadraticCurveTo(x + 13, 354, x + 27, 367);
    ctx.quadraticCurveTo(x + 39, 377, x + 52, 365);
    ctx.stroke();
  }

  // Bottom caption
  ctx.fillStyle = "#5b3e18";
  ctx.font = "bold 10px Georgia, serif";
  ctx.letterSpacing = "2px";
  ctx.fillText("TRANSCONTINENTAL SEA VOYAGES", 256, 478);
  ctx.letterSpacing = "0px";
  line(104, 486, 408, 486, gold, 1);
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.moveTo(256, 482); ctx.lineTo(262, 486); ctx.lineTo(256, 490); ctx.lineTo(250, 486);
  ctx.closePath(); ctx.fill();

  // Fine inner decorative side rules
  line(30, 112, 30, 267, gold, 1);
  line(482, 112, 482, 267, gold, 1);
  for (let y = 125; y < 265; y += 12) {
    line(25, y, 35, y, gold, 1);
    line(477, y, 487, y, gold, 1);
  }
}