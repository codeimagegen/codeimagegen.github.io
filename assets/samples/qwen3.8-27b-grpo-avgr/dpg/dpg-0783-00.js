async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#6b3f2b;";
  
  const canvas = document.createElement("canvas");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 428917;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const lerp = (a, b, t) => a + (b - a) * t;

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function brick(x, y, w, h, mortar, seedShift = 0) {
    const colors = [
      [126, 75, 48], [145, 82, 48], [109, 64, 45], [164, 91, 51],
      [119, 70, 51], [142, 78, 55], [156, 88, 53], [99, 59, 46]
    ];
    const pick = colors[(Math.floor(rnd() * colors.length) + seedShift) % colors.length];
    const light = 8 * (rnd() - 0.5);
    ctx.fillStyle = `rgb(${pick[0] + light},${pick[1] + light * .5},${pick[2] + light * .3})`;
    ctx.fillRect(x, y, w, h);

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    for (let i = 0; i < 8; i++) {
      const px = x + rnd() * w, py = y + rnd() * h;
      ctx.fillStyle = `rgba(50,25,18,${0.025 + rnd() * 0.05})`;
      ctx.beginPath();
      ctx.ellipse(px, py, 2 + rnd() * 7, .6 + rnd() * 2, rnd() * 3.14, 0, 6.28);
      ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = "rgba(245,196,151,.17)";
    ctx.lineWidth = .65;
    ctx.beginPath();
    ctx.moveTo(x + 1, y + 1);
    ctx.lineTo(x + w - 1, y + 1);
    ctx.stroke();

    ctx.strokeStyle = mortar;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x - .5, y + h / 2);
    ctx.lineTo(x + w + .5, y + h / 2);
    ctx.moveTo(x + w / 2, y);
    ctx.lineTo(x + w / 2, y + h);
    ctx.stroke();
  }

  // Base wall
  ctx.fillStyle = "#74452f";
  ctx.fillRect(0, 0, 512, 512);

  // Mortar bed
  ctx.fillStyle = "#a16c51";
  ctx.fillRect(0, 0, 512, 512);

  const rowH = 23;
  for (let row = 0, y = -4; y < 520; row++, y += rowH) {
    const offset = row % 2 ? -28 : 4;
    for (let x = offset; x < 520; x += 58 + (row % 3 === 0 ? 4 : 0)) {
      brick(x, y, 56 + (row % 3 === 0 ? 4 : 0), rowH - 3, "rgba(93,52,38,.62)", row);
    }
  }

  // Brick irregular joints and aged patina
  for (let i = 0; i < 250; i++) {
    ctx.fillStyle = `rgba(34,18,13,${rnd() * .09})`;
    ctx.fillRect(rnd() * 512, rnd() * 512, 1 + rnd() * 3, 1 + rnd() * 3);
  }
  ctx.fillStyle = "rgba(41,24,18,.18)";
  ctx.fillRect(0, 0, 512, 512);

  // Window shadow
  ctx.save();
  ctx.shadowColor = "rgba(20,10,7,.62)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 7;
  ctx.fillStyle = "#3e2b24";
  ctx.beginPath();
  ctx.moveTo(323, 382);
  ctx.lineTo(323, 151);
  ctx.quadraticCurveTo(323, 76, 394, 76);
  ctx.quadraticCurveTo(465, 76, 465, 151);
  ctx.lineTo(465, 382);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Window sill
  ctx.fillStyle = "#77452e";
  ctx.fillRect(310, 375, 168, 16);
  ctx.fillStyle = "#b47a55";
  ctx.fillRect(314, 373, 161, 7);
  ctx.fillStyle = "rgba(53,28,21,.5)";
  ctx.fillRect(314, 390, 161, 5);

  // Window inner dark frame
  ctx.fillStyle = "#3a3028";
  ctx.beginPath();
  ctx.moveTo(331, 369);
  ctx.lineTo(331, 154);
  ctx.quadraticCurveTo(331, 90, 394, 90);
  ctx.quadraticCurveTo(457, 90, 457, 154);
  ctx.lineTo(457, 369);
  ctx.closePath();
  ctx.fill();

  // Window glass
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(338, 361);
  ctx.lineTo(338, 157);
  ctx.quadraticCurveTo(338, 98, 394, 98);
  ctx.quadraticCurveTo(450, 98, 450, 157);
  ctx.lineTo(450, 361);
  ctx.closePath();
  ctx.clip();

  const glass = ctx.createLinearGradient(338, 95, 450, 365);
  glass.addColorStop(0, "#91a8a1");
  glass.addColorStop(.32, "#425e5b");
  glass.addColorStop(.72, "#263e3d");
  glass.addColorStop(1, "#172a2b");
  ctx.fillStyle = glass;
  ctx.fillRect(330, 88, 130, 280);

  // Interior glimpses
  ctx.fillStyle = "rgba(229,180,93,.28)";
  ctx.fillRect(351, 245, 32, 102);
  ctx.fillStyle = "rgba(241,207,131,.18)";
  ctx.fillRect(401, 207, 26, 145);
  ctx.fillStyle = "rgba(13,22,23,.55)";
  ctx.fillRect(378, 214, 17, 147);

  // Reflections
  ctx.fillStyle = "rgba(224,244,233,.22)";
  ctx.beginPath();
  ctx.moveTo(342, 112);
  ctx.lineTo(365, 103);
  ctx.lineTo(345, 269);
  ctx.lineTo(338, 284);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,244,213,.12)";
  ctx.beginPath();
  ctx.moveTo(420, 103);
  ctx.lineTo(443, 124);
  ctx.lineTo(450, 245);
  ctx.lineTo(436, 222);
  ctx.closePath();
  ctx.fill();

  // Lattice
  ctx.strokeStyle = "#b9a079";
  ctx.lineWidth = 5;
  ctx.lineCap = "square";
  const latticeX = [357, 394, 431];
  latticeX.forEach(x => {
    ctx.beginPath();
    ctx.moveTo(x, 94);
    ctx.lineTo(x, 364);
    ctx.stroke();
  });
  [130, 172, 214, 256, 298, 340].forEach(y => {
    ctx.beginPath();
    ctx.moveTo(334, y);
    ctx.lineTo(454, y);
    ctx.stroke();
  });
  ctx.strokeStyle = "rgba(55,42,33,.9)";
  ctx.lineWidth = 2;
  latticeX.forEach(x => {
    ctx.beginPath(); ctx.moveTo(x + 3, 94); ctx.lineTo(x + 3, 364); ctx.stroke();
  });
  [130, 172, 214, 256, 298, 340].forEach(y => {
    ctx.beginPath(); ctx.moveTo(334, y + 3); ctx.lineTo(454, y + 3); ctx.stroke();
  });

  // diagonal lattice accents
  ctx.strokeStyle = "rgba(191,169,132,.78)";
  ctx.lineWidth = 3;
  for (let y = 139; y < 350; y += 42) {
    for (let x = 340; x < 448; x += 37) {
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x + 24, y + 22);
      ctx.moveTo(x + 24, y); ctx.lineTo(x, y + 22);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Window outer highlight
  ctx.strokeStyle = "#c18a61";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(328, 372);
  ctx.lineTo(328, 154);
  ctx.quadraticCurveTo(328, 84, 394, 84);
  ctx.quadraticCurveTo(460, 84, 460, 154);
  ctx.lineTo(460, 372);
  ctx.stroke();

  // Clock cast shadow
  ctx.save();
  ctx.shadowColor = "rgba(18,10,8,.72)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetX = 8;
  ctx.shadowOffsetY = 11;
  ctx.beginPath();
  ctx.arc(201, 278, 154, 0, Math.PI * 2);
  ctx.fillStyle = "#201913";
  ctx.fill();
  ctx.restore();

  // Clock outer brass rim
  const rim = ctx.createRadialGradient(177, 235, 32, 201, 278, 160);
  rim.addColorStop(0, "#ead28a");
  rim.addColorStop(.32, "#9b7640");
  rim.addColorStop(.56, "#e1bd6b");
  rim.addColorStop(.74, "#664722");
  rim.addColorStop(.87, "#c59b52");
  rim.addColorStop(1, "#4a301b");
  ctx.beginPath();
  ctx.arc(201, 278, 154, 0, Math.PI * 2);
  ctx.fillStyle = rim;
  ctx.fill();

  // Rim grooves
  ctx.strokeStyle = "rgba(255,231,157,.66)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(201, 278, 148, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(57,35,16,.85)";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(201, 278, 141, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(251,218,130,.55)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(201, 278, 136, 0, Math.PI * 2); ctx.stroke();

  // Green face
  const face = ctx.createRadialGradient(165, 226, 15, 201, 278, 132);
  face.addColorStop(0, "#789b70");
  face.addColorStop(.42, "#476b50");
  face.addColorStop(.76, "#294d3d");
  face.addColorStop(1, "#17382e");
  ctx.beginPath();
  ctx.arc(201, 278, 132, 0, Math.PI * 2);
  ctx.fillStyle = face;
  ctx.fill();

  // Face age marks
  ctx.save();
  ctx.beginPath();
  ctx.arc(201, 278, 129, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 170; i++) {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 128;
    ctx.fillStyle = `rgba(190,210,156,${rnd() * .035})`;
    ctx.beginPath();
    ctx.arc(201 + Math.cos(a) * r, 278 + Math.sin(a) * r, .5 + rnd() * 1.8, 0, 6.28);
    ctx.fill();
  }
  ctx.restore();

  // Minute ticks
  for (let i = 0; i < 60; i++) {
    const a = i * Math.PI * 2 / 60 - Math.PI / 2;
    const outer = 120, inner = i % 5 === 0 ? 111 : 116;
    ctx.strokeStyle = i % 5 === 0 ? "#c9a558" : "rgba(206,181,112,.58)";
    ctx.lineWidth = i % 5 === 0 ? 2.1 : 1;
    ctx.beginPath();
    ctx.moveTo(201 + Math.cos(a) * inner, 278 + Math.sin(a) * inner);
    ctx.lineTo(201 + Math.cos(a) * outer, 278 + Math.sin(a) * outer);
    ctx.stroke();
  }

  // Roman numerals
  const nums = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  ctx.save();
  ctx.font = "italic 23px Georgia, 'Times New Roman', serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  nums.forEach((n, i) => {
    const a = i * Math.PI * 2 / 12 - Math.PI / 2;
    const r = 91;
    const x = 201 + Math.cos(a) * r;
    const y = 278 + Math.sin(a) * r;
    ctx.fillStyle = "rgba(40,24,10,.55)";
    ctx.fillText(n, x + 1.5, y + 2.5);
    ctx.fillStyle = "#e5c775";
    ctx.fillText(n, x, y);
    ctx.strokeStyle = "rgba(255,240,163,.55)";
    ctx.lineWidth = .55;
    ctx.strokeText(n, x, y);

    // tiny gold leaf ornament beside numeral
    ctx.save();
    ctx.translate(x + (n.length > 3 ? 13 : 10), y);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillStyle = "#c39a45";
    ctx.beginPath();
    ctx.ellipse(0, -4, 2, 5, .5, 0, 6.28);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(2, 2, 2, 5, -.55, 0, 6.28);
    ctx.fill();
    ctx.restore();
  });
  ctx.restore();

  // Hands shadow
  ctx.save();
  ctx.translate(2, 3);
  ctx.fillStyle = "rgba(18,18,12,.55)";
  ctx.beginPath();
  ctx.moveTo(201, 280); ctx.lineTo(164, 218); ctx.lineTo(205, 276); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(201, 280); ctx.lineTo(254, 303); ctx.lineTo(203, 285); ctx.closePath(); ctx.fill();
  ctx.restore();

  // Hour hand
  ctx.strokeStyle = "#d5b665";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(201, 278);
  ctx.lineTo(165, 218);
  ctx.stroke();
  ctx.strokeStyle = "#6d5025";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(201, 278); ctx.lineTo(165, 218); ctx.stroke();

  // Minute hand
  ctx.strokeStyle = "#e2c36d";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(201, 278);
  ctx.lineTo(254, 303);
  ctx.stroke();
  ctx.strokeStyle = "#6a4b22";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(201, 278); ctx.lineTo(254, 303); ctx.stroke();

  // Center pin
  const pin = ctx.createRadialGradient(197, 274, 1, 201, 278, 10);
  pin.addColorStop(0, "#ffe7a0");
  pin.addColorStop(.35, "#b58335");
  pin.addColorStop(1, "#4a3118");
  ctx.beginPath(); ctx.arc(201, 278, 9, 0, 6.28); ctx.fillStyle = pin; ctx.fill();
  ctx.beginPath(); ctx.arc(199, 276, 2.2, 0, 6.28); ctx.fillStyle = "#fff0b4"; ctx.fill();

  // Glass sheen
  ctx.save();
  ctx.beginPath();
  ctx.arc(201, 278, 129, 0, Math.PI * 2);
  ctx.clip();
  const sheen = ctx.createLinearGradient(105, 155, 285, 380);
  sheen.addColorStop(0, "rgba(255,255,238,.22)");
  sheen.addColorStop(.22, "rgba(255,255,255,.035)");
  sheen.addColorStop(.52, "rgba(255,255,255,0)");
  ctx.fillStyle = sheen;
  ctx.beginPath();
  ctx.ellipse(164, 216, 105, 145, -.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Final rim highlight
  ctx.strokeStyle = "rgba(255,227,149,.7)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(201, 278, 151, Math.PI * 1.03, Math.PI * 1.78);
  ctx.stroke();
}