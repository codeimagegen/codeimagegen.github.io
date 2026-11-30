async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#eee9df;";
  
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#f3f0e9");
  bg.addColorStop(0.62, "#e9e3d8");
  bg.addColorStop(1, "#d7d0c4");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(250, 155, 15, 250, 240, 390);
  glow.addColorStop(0, "rgba(255,255,255,.38)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.filter = "blur(15px)";
  ctx.fillStyle = "rgba(40,35,28,.22)";
  ctx.beginPath();
  ctx.ellipse(262, 453, 139, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const beakerPath = () => {
    ctx.beginPath();
    ctx.moveTo(143, 105);
    ctx.lineTo(143, 402);
    ctx.quadraticCurveTo(143, 435, 174, 447);
    ctx.quadraticCurveTo(255, 468, 337, 447);
    ctx.quadraticCurveTo(368, 435, 368, 402);
    ctx.lineTo(368, 105);
    ctx.closePath();
  };

  ctx.save();
  beakerPath();
  ctx.clip();

  const liquid = ctx.createLinearGradient(0, 154, 0, 420);
  liquid.addColorStop(0, "rgba(245,247,239,.58)");
  liquid.addColorStop(.13, "rgba(225,235,225,.42)");
  liquid.addColorStop(.45, "rgba(196,218,210,.25)");
  liquid.addColorStop(1, "rgba(178,203,197,.34)");
  ctx.fillStyle = liquid;
  ctx.fillRect(135, 153, 241, 290);

  const liquidGlow = ctx.createLinearGradient(140, 0, 370, 0);
  liquidGlow.addColorStop(0, "rgba(255,255,255,.18)");
  liquidGlow.addColorStop(.22, "rgba(255,255,255,.02)");
  liquidGlow.addColorStop(.78, "rgba(255,255,255,.03)");
  liquidGlow.addColorStop(1, "rgba(255,255,255,.25)");
  ctx.fillStyle = liquidGlow;
  ctx.fillRect(140, 153, 230, 280);

  ctx.fillStyle = "rgba(255,255,255,.18)";
  ctx.beginPath();
  ctx.ellipse(255, 158, 112, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 95; i++) {
    const x = 160 + ((i * 73) % 180) + Math.sin(i * 2.7) * 4;
    const y = 181 + ((i * 47) % 214);
    const r = .45 + (i % 4) * .18;
    ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255,.18)" : "rgba(95,125,120,.11)";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  ctx.strokeStyle = "rgba(94,112,108,.58)";
  ctx.lineWidth = 2;
  beakerPath();
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,.78)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(148, 112);
  ctx.lineTo(148, 398);
  ctx.quadraticCurveTo(149, 428, 176, 440);
  ctx.stroke();

  ctx.strokeStyle = "rgba(91,105,103,.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(363, 112);
  ctx.lineTo(363, 398);
  ctx.quadraticCurveTo(362, 428, 338, 440);
  ctx.stroke();

  ctx.save();
  ctx.strokeStyle = "rgba(77,91,88,.55)";
  ctx.lineWidth = 1.4;
  for (let y = 208; y <= 390; y += 45) {
    const long = y % 90 === 0;
    ctx.beginPath();
    ctx.moveTo(146, y);
    ctx.lineTo(146 + (long ? 32 : 21), y);
    ctx.stroke();
  }
  ctx.restore();

  ctx.strokeStyle = "rgba(94,111,107,.66)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(255, 106, 112, 14, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,.82)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(255, 104, 106, 10, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,.18)";
  ctx.beginPath();
  ctx.ellipse(255, 106, 94, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  const crystals = [
    [188,414,9],[205,427,7],[224,435,8],[245,430,10],[267,438,7],
    [289,428,10],[311,416,7],[177,420,5],[328,407,5]
  ];

  for (const [x, y, r] of crystals) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((x * 1.7) % 0.7);
    ctx.shadowColor = "rgba(45,65,61,.22)";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 2;
    const g = ctx.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, "rgba(255,255,250,.98)");
    g.addColorStop(.38, "rgba(219,239,229,.9)");
    g.addColorStop(1, "rgba(147,181,170,.82)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.15);
    ctx.lineTo(r * .82, -r * .25);
    ctx.lineTo(r * .62, r);
    ctx.lineTo(-r * .7, r * .72);
    ctx.lineTo(-r * .88, -r * .2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.9)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  ctx.globalAlpha = .7;
  ctx.fillStyle = "#66726e";
  ctx.font = "10px Arial, sans-serif";
  ctx.fillText("200", 181, 226);
  ctx.fillText("400", 181, 316);
  ctx.restore();

  ctx.strokeStyle = "rgba(255,255,255,.35)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(345, 125);
  ctx.lineTo(345, 383);
  ctx.stroke();
}