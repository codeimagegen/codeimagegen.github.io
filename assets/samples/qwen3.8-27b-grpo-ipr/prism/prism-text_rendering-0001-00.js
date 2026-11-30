async function render(stage) {
  const canvas = document.createElement("canvas");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = canvas.height = 512 * dpr;
  canvas.style.width = canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const rand = (a, b) => a + Math.random() * (b - a);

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

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fill();
  }

  // Dark warm studio background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#1a1714");
  bg.addColorStop(0.45, "#2b211b");
  bg.addColorStop(0.72, "#3a2a20");
  bg.addColorStop(1, "#17120f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft amber backdrop glow
  const glow = ctx.createRadialGradient(255, 180, 20, 255, 180, 310);
  glow.addColorStop(0, "rgba(181,117,57,.22)");
  glow.addColorStop(0.5, "rgba(112,67,35,.10)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Table surface
  const table = ctx.createLinearGradient(0, 350, 0, 512);
  table.addColorStop(0, "#4a3021");
  table.addColorStop(0.12, "#382419");
  table.addColorStop(1, "#150e0b");
  ctx.fillStyle = table;
  ctx.fillRect(0, 350, W, 162);

  // Wood grain
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 35; i++) {
    ctx.strokeStyle = i % 2 ? "#8a5a35" : "#0d0806";
    ctx.lineWidth = rand(0.4, 1.5);
    ctx.beginPath();
    let y = rand(365, 510);
    ctx.moveTo(0, y);
    for (let x = 0; x <= W; x += 30) {
      ctx.lineTo(x, y + Math.sin(x * 0.025 + i) * rand(1, 4));
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Shadows
  ctx.save();
  ctx.filter = "blur(14px)";
  ctx.fillStyle = "rgba(0,0,0,.65)";
  ellipse(255, 447, 145, 22, true);
  ellipse(397, 449, 75, 14, true);
  ctx.restore();

  // Bottle body silhouette
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(177, 425);
  ctx.lineTo(177, 218);
  ctx.quadraticCurveTo(178, 202, 190, 193);
  ctx.lineTo(207, 181);
  ctx.lineTo(207, 112);
  ctx.lineTo(278, 112);
  ctx.lineTo(278, 181);
  ctx.lineTo(296, 194);
  ctx.quadraticCurveTo(307, 203, 308, 220);
  ctx.lineTo(308, 425);
  ctx.quadraticCurveTo(306, 440, 291, 443);
  ctx.lineTo(193, 443);
  ctx.quadraticCurveTo(178, 440, 177, 425);
  ctx.closePath();

  const bottleGlass = ctx.createLinearGradient(175, 0, 310, 0);
  bottleGlass.addColorStop(0, "#0e1210");
  bottleGlass.addColorStop(0.12, "#29302a");
  bottleGlass.addColorStop(0.28, "#111713");
  bottleGlass.addColorStop(0.52, "#3b4035");
  bottleGlass.addColorStop(0.72, "#101511");
  bottleGlass.addColorStop(0.92, "#252d25");
  bottleGlass.addColorStop(1, "#080b09");
  ctx.fillStyle = bottleGlass;
  ctx.fill();
  ctx.clip();

  // Whiskey liquid inside bottle
  const liquid = ctx.createLinearGradient(0, 230, 0, 440);
  liquid.addColorStop(0, "rgba(137,67,20,.35)");
  liquid.addColorStop(0.35, "rgba(104,43,12,.55)");
  liquid.addColorStop(1, "rgba(48,18,5,.75)");
  ctx.fillStyle = liquid;
  ctx.fillRect(175, 245, 135, 200);

  // Glass reflections
  const shine = ctx.createLinearGradient(180, 0, 230, 0);
  shine.addColorStop(0, "rgba(255,255,255,0)");
  shine.addColorStop(0.45, "rgba(255,240,205,.22)");
  shine.addColorStop(0.65, "rgba(255,255,255,.06)");
  shine.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = shine;
  ctx.fillRect(181, 190, 48, 245);

  ctx.fillStyle = "rgba(255,255,255,.10)";
  ctx.fillRect(286, 210, 5, 215);
  ctx.restore();

  // Bottle outline
  ctx.strokeStyle = "rgba(210,220,195,.28)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(177, 425);
  ctx.lineTo(177, 218);
  ctx.quadraticCurveTo(178, 202, 190, 193);
  ctx.lineTo(207, 181);
  ctx.lineTo(207, 112);
  ctx.lineTo(278, 112);
  ctx.lineTo(278, 181);
  ctx.lineTo(296, 194);
  ctx.quadraticCurveTo(307, 203, 308, 220);
  ctx.lineTo(308, 425);
  ctx.quadraticCurveTo(306, 440, 291, 443);
  ctx.lineTo(193, 443);
  ctx.quadraticCurveTo(178, 440, 177, 425);
  ctx.stroke();

  // Neck and cap
  const neck = ctx.createLinearGradient(207, 0, 278, 0);
  neck.addColorStop(0, "#111511");
  neck.addColorStop(0.3, "#3d4438");
  neck.addColorStop(0.55, "#171c17");
  neck.addColorStop(0.8, "#30382d");
  neck.addColorStop(1, "#0a0d0a");
  ctx.fillStyle = neck;
  ctx.fillRect(207, 108, 71, 76);

  ctx.fillStyle = "#171817";
  roundedRect(202, 91, 81, 25, 4);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.18)";
  ctx.stroke();

  // Cap bands
  for (let y = 95; y < 114; y += 4) {
    ctx.strokeStyle = "rgba(180,170,145,.22)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(204, y);
    ctx.lineTo(281, y);
    ctx.stroke();
  }
  ctx.fillStyle = "#252522";
  roundedRect(204, 87, 77, 8, 3);
  ctx.fill();

  // Label
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.6)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 2;
  ctx.fillStyle = "#e8dfc9";
  roundedRect(188, 247, 109, 137, 2);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = "#8b6840";
  ctx.lineWidth = 1.5;
  roundedRect(191, 250, 103, 131, 1);
  ctx.stroke();

  ctx.strokeStyle = "rgba(91,61,31,.55)";
  ctx.lineWidth = 0.7;
  roundedRect(195, 254, 95, 123, 1);
  ctx.stroke();

  // Label typography
  ctx.textAlign = "center";
  ctx.fillStyle = "#2b2118";
  ctx.font = "bold 10px Georgia, serif";
  ctx.fillText("WHISTLEPIG", 242.5, 273);

  ctx.strokeStyle = "#8b6840";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(201, 279);
  ctx.lineTo(284, 279);
  ctx.stroke();

  // Whistlepig bird mark
  ctx.fillStyle = "#3a2c20";
  ctx.beginPath();
  ctx.moveTo(232, 294);
  ctx.quadraticCurveTo(240, 284, 250, 291);
  ctx.quadraticCurveTo(258, 286, 264, 294);
  ctx.quadraticCurveTo(254, 296, 248, 302);
  ctx.quadraticCurveTo(239, 300, 232, 294);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(251, 291, 1.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#2b2118";
  ctx.font = "bold 8px Georgia, serif";
  ctx.fillText("SMOKED", 242.5, 316);
  ctx.font = "bold 9px Georgia, serif";
  ctx.fillText("BARREL-AGED", 242.5, 328);
  ctx.font = "bold 13px Georgia, serif";
  ctx.fillText("RYE", 242.5, 345);

  ctx.strokeStyle = "#8b6840";
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(207, 353);
  ctx.lineTo(278, 353);
  ctx.stroke();

  ctx.font = "6px Arial, sans-serif";
  ctx.fillStyle = "#5a4632";
  ctx.fillText("SMALL BATCH • KENTUCKY", 242.5, 365);
  ctx.fillText("70 PROOF", 242.5, 374);

  // Bottle base highlight
  ctx.strokeStyle = "rgba(255,220,160,.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(190, 432);
  ctx.quadraticCurveTo(242, 438, 296, 432);
  ctx.stroke();

  // Glasses function
  function glass(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // stem shadow
    ctx.strokeStyle = "rgba(220,235,225,.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 58);
    ctx.lineTo(0, 126);
    ctx.stroke();

    // base
    ctx.strokeStyle = "rgba(220,235,225,.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 128, 31, 5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(200,220,210,.08)";
    ctx.fill();

    // bowl outer
    ctx.beginPath();
    ctx.moveTo(-29, 0);
    ctx.quadraticCurveTo(-27, 38, -10, 57);
    ctx.quadraticCurveTo(0, 64, 10, 57);
    ctx.quadraticCurveTo(27, 38, 29, 0);
    ctx.closePath();
    const glassFill = ctx.createLinearGradient(-30, 0, 30, 0);
    glassFill.addColorStop(0, "rgba(220,240,235,.18)");
    glassFill.addColorStop(0.2, "rgba(255,255,255,.04)");
    glassFill.addColorStop(0.5, "rgba(255,255,255,.14)");
    glassFill.addColorStop(0.8, "rgba(255,255,255,.02)");
    glassFill.addColorStop(1, "rgba(220,240,235,.2)");
    ctx.fillStyle = glassFill;
    ctx.fill();
    ctx.strokeStyle = "rgba(225,240,235,.55)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // whiskey
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-24, 27);
    ctx.quadraticCurveTo(-21, 47, -8, 55);
    ctx.quadraticCurveTo(0, 60, 8, 55);
    ctx.quadraticCurveTo(21, 47, 24, 27);
    ctx.closePath();
    ctx.clip();
    const whiskey = ctx.createLinearGradient(0, 25, 0, 58);
    whiskey.addColorStop(0, "rgba(218,137,48,.72)");
    whiskey.addColorStop(1, "rgba(112,48,10,.82)");
    ctx.fillStyle = whiskey;
    ctx.fillRect(-28, 26, 56, 35);
    ctx.restore();

    // liquid surface
    ctx.strokeStyle = "rgba(255,190,90,.65)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 27, 24, 3, 0, 0, Math.PI * 2);
    ctx.stroke();

    // rim
    ctx.strokeStyle = "rgba(245,255,250,.7)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 29, 5, 0, 0, Math.PI * 2);
    ctx.stroke();

    // highlights
    ctx.strokeStyle = "rgba(255,255,255,.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-22, 5);
    ctx.quadraticCurveTo(-20, 34, -8, 49);
    ctx.stroke();
    ctx.restore();
  }

  // Rear glass then front glass
  glass(370, 302, 0.88);
  glass(421, 326, 1.02);

  // Foreground warm reflection
  const reflection = ctx.createLinearGradient(0, 420, 0, 512);
  reflection.addColorStop(0, "rgba(194,104,35,.10)");
  reflection.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = reflection;
  ctx.fillRect(150, 420, 280, 92);

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 250, 370);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.48)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}