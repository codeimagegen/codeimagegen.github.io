async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#e7e3dc;";
  
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  c.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(c);
  
  const ctx = c.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  function roundRect(x, y, w, h, r) {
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

  function text(str, x, y, size, color, weight = "400", align = "left") {
    ctx.font = `${weight} ${size}px Arial, Helvetica, sans-serif`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(str, x, y);
  }

  // Background wall
  const wall = ctx.createLinearGradient(0, 0, 0, 390);
  wall.addColorStop(0, "#f2f0ec");
  wall.addColorStop(0.7, "#e8e5df");
  wall.addColorStop(1, "#d8d4ce");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 390);

  // Subtle wall vignette
  const vignette = ctx.createRadialGradient(256, 210, 80, 256, 210, 390);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(100,95,88,0.12)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, 390);

  // Table surface
  const table = ctx.createLinearGradient(0, 370, 0, 512);
  table.addColorStop(0, "#c9c4bc");
  table.addColorStop(0.08, "#bdb8b0");
  table.addColorStop(1, "#a8a39c");
  ctx.fillStyle = table;
  ctx.fillRect(0, 370, W, 142);

  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(0, 370, W, 2);

  // Ground shadows
  ctx.save();
  ctx.filter = "blur(12px)";
  ctx.fillStyle = "rgba(30,28,25,0.28)";
  ctx.beginPath();
  ctx.ellipse(270, 449, 178, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(20,18,16,0.25)";
  ctx.beginPath();
  ctx.ellipse(145, 458, 62, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Box side panel
  ctx.save();
  ctx.translate(302, 91);
  ctx.transform(1, 0, -0.18, 1, 0, 0);
  const sideGrad = ctx.createLinearGradient(0, 0, 75, 0);
  sideGrad.addColorStop(0, "#d7d3cc");
  sideGrad.addColorStop(1, "#aaa59e");
  ctx.fillStyle = sideGrad;
  ctx.fillRect(0, 0, 72, 344);
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  ctx.fillRect(0, 0, 2, 344);
  ctx.restore();

  // Box front
  const boxX = 218, boxY = 78, boxW = 157, boxH = 357;
  const boxGrad = ctx.createLinearGradient(boxX, boxY, boxX + boxW, boxY + boxH);
  boxGrad.addColorStop(0, "#f5f3ef");
  boxGrad.addColorStop(0.55, "#e9e6e0");
  boxGrad.addColorStop(1, "#d4d0c9");
  ctx.fillStyle = boxGrad;
  ctx.fillRect(boxX, boxY, boxW, boxH);

  // Box edge shading
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.fillRect(boxX, boxY, 3, boxH);
  ctx.fillStyle = "rgba(80,75,68,0.18)";
  ctx.fillRect(boxX + boxW - 3, boxY, 3, boxH);
  ctx.fillStyle = "rgba(80,75,68,0.22)";
  ctx.fillRect(boxX, boxY + boxH - 3, boxW, 3);

  // Box top flap
  ctx.beginPath();
  ctx.moveTo(boxX, boxY);
  ctx.lineTo(boxX + 12, boxY - 10);
  ctx.lineTo(boxX + boxW - 5, boxY - 10);
  ctx.lineTo(boxX + boxW, boxY);
  ctx.closePath();
  ctx.fillStyle = "#d8d4ce";
  ctx.fill();
  ctx.strokeStyle = "rgba(90,85,78,0.25)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Box branding
  text("BE@RBRICK™", boxX + 12, boxY + 22, 11, "#1a1a1a", "700");
  text("15th Anniversary", boxX + 12, boxY + 40, 9, "#555", "400");

  // Thin divider
  ctx.strokeStyle = "#b5b1aa";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(boxX + 12, boxY + 52);
  ctx.lineTo(boxX + boxW - 12, boxY + 52);
  ctx.stroke();

  // Bear outline on box
  ctx.save();
  ctx.translate(boxX + 78, boxY + 174);
  ctx.strokeStyle = "#222";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // ears
  ctx.beginPath();
  ctx.arc(-27, -57, 14, Math.PI * 0.75, Math.PI * 1.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(27, -57, 14, Math.PI * 1.15, Math.PI * 2.25);
  ctx.stroke();

  // head
  ctx.beginPath();
  ctx.arc(0, -38, 39, 0, Math.PI * 2);
  ctx.stroke();

  // body
  ctx.beginPath();
  ctx.moveTo(-29, -3);
  ctx.quadraticCurveTo(-39, 18, -34, 57);
  ctx.quadraticCurveTo(-31, 72, -17, 74);
  ctx.lineTo(-10, 74);
  ctx.lineTo(-10, 42);
  ctx.lineTo(10, 42);
  ctx.lineTo(10, 74);
  ctx.lineTo(18, 74);
  ctx.quadraticCurveTo(32, 72, 34, 57);
  ctx.quadraticCurveTo(39, 18, 29, -3);
  ctx.quadraticCurveTo(18, 8, 0, 8);
  ctx.quadraticCurveTo(-18, 8, -29, -3);
  ctx.stroke();

  // arms
  ctx.beginPath();
  ctx.moveTo(-28, 5);
  ctx.quadraticCurveTo(-48, 18, -43, 43);
  ctx.quadraticCurveTo(-40, 51, -32, 47);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(28, 5);
  ctx.quadraticCurveTo(48, 18, 43, 43);
  ctx.quadraticCurveTo(40, 51, 32, 47);
  ctx.stroke();

  // face
  ctx.fillStyle = "#222";
  ctx.beginPath(); ctx.arc(-13, -40, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(13, -40, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -29, 5, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Box lower text
  text("1000%", boxX + 12, boxY + 282, 8, "#444", "700");
  text("Puckele Odes Buicking • Mealibs", boxX + 12, boxY + 302, 5.5, "#555");
  text("Cimenes de Baimares • Choff Morissy", boxX + 12, boxY + 314, 5.5, "#555");
  text("MEDICOM TOY", boxX + 12, boxY + 337, 6, "#333", "700");

  // Figurine legs behind body
  function blackGradient(x, y, w, h) {
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, "#3a3a3a");
    g.addColorStop(0.25, "#111");
    g.addColorStop(0.7, "#050505");
    g.addColorStop(1, "#292929");
    return g;
  }

  // feet
  ctx.fillStyle = blackGradient(91, 407, 42, 48);
  roundRect(91, 407, 40, 47, 10);
  ctx.fill();
  ctx.fillStyle = blackGradient(143, 407, 42, 48);
  roundRect(143, 407, 40, 47, 10);
  ctx.fill();

  // torso
  ctx.fillStyle = blackGradient(91, 278, 94, 145);
  roundRect(91, 278, 94, 145, 22);
  ctx.fill();

  // arms
  ctx.fillStyle = blackGradient(67, 294, 34, 112);
  roundRect(67, 294, 34, 112, 15);
  ctx.fill();
  ctx.fillStyle = blackGradient(177, 294, 34, 112, );
  roundRect(177, 294, 34, 112, 15);
  ctx.fill();

  // head
  ctx.fillStyle = blackGradient(78, 177, 120, 119);
  roundRect(78, 177, 120, 119, 28);
  ctx.fill();

  // ears
  ctx.fillStyle = blackGradient(82, 143, 38, 48);
  roundRect(82, 143, 38, 48, 14);
  ctx.fill();
  ctx.fillStyle = blackGradient(164, 143, 38, 48);
  roundRect(164, 143, 38, 48, 14);
  ctx.fill();

  // plastic highlights
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = "#ffffff";
  roundRect(91, 190, 8, 72, 4);
  ctx.fill();
  roundRect(101, 291, 7, 88, 3);
  ctx.fill();
  roundRect(76, 307, 6, 65, 3);
  ctx.fill();
  roundRect(101, 414, 6, 28, 3);
  ctx.fill();
  ctx.restore();

  // Face recesses
  ctx.fillStyle = "rgba(0,0,0,0.7)";
  ctx.beginPath(); ctx.ellipse(113, 232, 5, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(163, 232, 5, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(138, 247, 8, 6, 0, 0, Math.PI * 2); ctx.fill();

  // Mouth line
  ctx.strokeStyle = "rgba(0,0,0,0.8)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(132, 258);
  ctx.quadraticCurveTo(138, 263, 145, 258);
  ctx.stroke();

  // Body seam and belly highlight
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(138, 294);
  ctx.lineTo(138, 407);
  ctx.stroke();

  // Figurine base contact shadow
  ctx.save();
  ctx.filter = "blur(3px)";
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(139, 454, 57, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Fine foreground grain
  ctx.save();
  ctx.globalAlpha = 0.035;
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    ctx.fillStyle = Math.random() > 0.5 ? "#000" : "#fff";
    ctx.fillRect(x, y, 1, 1);
  }
  ctx.restore();
}