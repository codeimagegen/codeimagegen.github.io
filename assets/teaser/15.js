async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#202b29;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512, C = 256;
  let seed = 92741;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const emerald = "#087e62";
  const deepGreen = "#06543f";
  const cobalt = "#123e83";
  const blue = "#2864a6";
  const white = "#eee8d5";
  const cream = "#d9d0b6";
  const saffron = "#d99522";
  const gold = "#f0b83d";

  function poly(points, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function line(x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function star(cx, cy, outer, inner, points, rotation, fill, stroke) {
    const p = [];
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = rotation + i * Math.PI / points;
      p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    poly(p, fill, stroke, 1);
  }

  function octagon(cx, cy, r, fill, stroke) {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 8 + i * Math.PI / 4;
      p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    poly(p, fill, stroke, 1);
  }

  // Warm plaster / panel base
  const bg = ctx.createRadialGradient(220, 190, 20, 256, 256, 390);
  bg.addColorStop(0, "#f2ead7");
  bg.addColorStop(0.65, "#d9d1bd");
  bg.addColorStop(1, "#9b9585");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle plaster mottling
  ctx.save();
  ctx.globalAlpha = 0.11;
  for (let i = 0; i < 1800; i++) {
    const x = rand() * W, y = rand() * H;
    const r = 0.3 + rand() * 1.8;
    ctx.fillStyle = rand() > 0.5 ? "#ffffff" : "#687066";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Outer dark framing
  ctx.fillStyle = "#172f31";
  ctx.fillRect(8, 8, 496, 496);
  ctx.fillStyle = "#d8a938";
  ctx.fillRect(13, 13, 486, 486);
  ctx.fillStyle = "#0d5547";
  ctx.fillRect(17, 17, 478, 478);
  ctx.fillStyle = "#eadfc5";
  ctx.fillRect(24, 24, 464, 464);

  // Repeating geometric border: 11 columns / 11 rows of small zellige units
  const borderSize = 41.7;
  for (let row = 0; row < 11; row++) {
    for (let col = 0; col < 11; col++) {
      const edge = row === 0 || row === 10 || col === 0 || col === 10;
      if (!edge) continue;
      const x = 24 + col * borderSize;
      const y = 24 + row * borderSize;
      const cx = x + borderSize / 2, cy = y + borderSize / 2;
      const parity = (row + col) % 2;

      ctx.fillStyle = parity ? deepGreen : cobalt;
      ctx.fillRect(x + 1, y + 1, borderSize - 2, borderSize - 2);

      // tiny faceted tile pattern
      const s = borderSize * 0.42;
      poly([[cx, cy - s], [cx + s, cy], [cx, cy + s], [cx - s, cy]],
        parity ? saffron : white, "#153a3a", 0.7);
      poly([[cx - s * .55, cy - s * .55], [cx, cy - s * .18], [cx, cy + s * .55], [cx - s * .55, cy + s * .55]],
        parity ? "#0b6650" : "#2864a6");
      poly([[cx + s * .55, cy - s * .55], [cx, cy - s * .18], [cx + s * .55, cy + s * .55], [cx, cy + s * .55]],
        parity ? "#e9c253" : "#f0ead6");
    }
  }

  // Inner field
  const field = ctx.createLinearGradient(45, 45, 468, 468);
  field.addColorStop(0, "#f0e8d4");
  field.addColorStop(0.48, "#d8d2bd");
  field.addColorStop(1, "#eee6d0");
  ctx.fillStyle = field;
  ctx.fillRect(45, 45, 422, 422);

  // Background repeating eight-point lattice
  ctx.save();
  ctx.globalAlpha = 0.55;
  for (let x = 63; x <= 449; x += 48) {
    for (let y = 63; y <= 449; y += 48) {
      const dx = Math.abs(x - C), dy = Math.abs(y - C);
      if (dx < 105 && dy < 105) continue;
      line(x, y - 22, x + 22, y, "#877e68", 0.7);
      line(x + 22, y, x, y + 22, "#877e68", 0.7);
      line(x - 22, y, x, y - 22, "#877e68", 0.7);
      line(x, y + 22, x - 22, y, "#877e68", 0.7);
    }
  }
  ctx.restore();

  // Four corner medallions
  function corner(cx, cy, flip) {
    octagon(cx, cy, 47, "#0b624d", "#123d3c");
    octagon(cx, cy, 40, "#e8dfc9", "#b18d39");
    star(cx, cy, 34, 16, 8, Math.PI / 8, cobalt, "#123b68");
    star(cx, cy, 22, 10, 8, 0, saffron, "#9d6414");
    star(cx, cy, 11, 4.5, 8, Math.PI / 8, white, "#8f7b4b");
    octagon(cx, cy, 5.8, emerald, "#093e36");
    // corner accents
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    poly([[-39,-9],[-48,-48],[-34,-48],[-20,-30]], deepGreen, "#103c3b");
    poly([[20,-30],[34,-48],[48,-48],[39,-9]], deepGreen, "#103c3b");
    poly([[-39,9],[-48,48],[-34,48],[-20,30]], saffron, "#986616");
    poly([[20,30],[34,48],[48,48],[39,9]], saffron, "#986616");
    ctx.restore();
  }
  corner(87, 87);
  corner(425, 87);
  corner(87, 425);
  corner(425, 425);

  // Side and top/bottom medallions
  function sideMedallion(cx, cy) {
    octagon(cx, cy, 39, "#123e83", "#0c345e");
    octagon(cx, cy, 32, "#e9e0cb", "#b38a35");
    star(cx, cy, 28, 13, 8, 0, emerald, "#094b3c");
    star(cx, cy, 17, 7.5, 8, Math.PI / 8, saffron, "#956116");
    octagon(cx, cy, 7, white, "#877856");
  }
  sideMedallion(87, 256);
  sideMedallion(425, 256);
  sideMedallion(256, 87);
  sideMedallion(256, 425);

  // Central large rosette shadow
  ctx.save();
  ctx.shadowColor = "rgba(12,35,33,.38)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  octagon(C, C, 104, "#d6c7a7", "#806c48");
  ctx.restore();

  // Central layered zellige rosette
  octagon(C, C, 101, emerald, "#063d36");
  octagon(C, C, 91, saffron, "#945b12");
  octagon(C, C, 83, white, "#b4a37d");
  octagon(C, C, 76, cobalt, "#0b3266");

  // radiating petal facets
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8;
    const a2 = a + Math.PI / 8;
    const r1 = 62, r2 = 82;
    const px = C + Math.cos(a) * r1, py = C + Math.sin(a) * r1;
    const px2 = C + Math.cos(a) * r2, py2 = C + Math.sin(a) * r2;
    const px3 = C + Math.cos(a2) * r2, py3 = C + Math.sin(a2) * r2;
    const px4 = C + Math.cos(a2) * r1, py4 = C + Math.sin(a2) * r1;
    poly([[px,py],[px2,py2],[px3,py3],[px4,py4]],
      i % 2 === 0 ? (i % 4 === 0 ? saffron : emerald) : (i % 4 === 2 ? white : blue),
      "rgba(20,48,54,.65)", 0.7);
  }

  // Central eight-point star
  star(C, C, 66, 31, 8, Math.PI / 8, saffron, "#925a10");
  star(C, C, 53, 24, 8, 0, cobalt, "#0b3268");
  star(C, C, 39, 18, 8, Math.PI / 8, emerald, "#07503e");
  star(C, C, 25, 11, 8, 0, white, "#aaa184");
  octagon(C, C, 16, saffron, "#9a6414");
  octagon(C, C, 9, emerald, "#063f35");

  // Fine grout highlights around central tiles
  ctx.save();
  ctx.globalAlpha = 0.38;
  ctx.strokeStyle = "#fff8dc";
  ctx.lineWidth = 0.7;
  octagon(C, C, 101, null, ctx.strokeStyle);
  octagon(C, C, 76, null, ctx.strokeStyle);
  ctx.restore();

  // Tiny specular tile glints
  ctx.save();
  ctx.globalAlpha = 0.32;
  for (let i = 0; i < 38; i++) {
    const a = rand() * Math.PI * 2;
    const r = 105 + rand() * 145;
    const x = C + Math.cos(a) * r;
    const y = C + Math.sin(a) * r;
    if (x > 48 && x < 464 && y > 48 && y < 464) {
      line(x - 2, y - 2, x + 2, y + 2, "#fffbe9", 0.7);
      line(x + 2, y - 2, x - 2, y + 2, "#fffbe9", 0.45);
    }
  }
  ctx.restore();

  // Soft glossy reflection sweep
  const gloss = ctx.createLinearGradient(35, 0, 430, 512);
  gloss.addColorStop(0, "rgba(255,255,255,.22)");
  gloss.addColorStop(0.18, "rgba(255,255,255,.055)");
  gloss.addColorStop(0.43, "rgba(255,255,255,0)");
  gloss.addColorStop(0.72, "rgba(255,255,255,.035)");
  gloss.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gloss;
  ctx.fillRect(0, 0, W, H);

  // Edge vignette and final frame
  const vignette = ctx.createRadialGradient(256, 245, 180, 256, 256, 370);
  vignette.addColorStop(0.68, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(16,25,23,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(255,244,204,.7)";
  ctx.lineWidth = 1;
  ctx.strokeRect(13.5, 13.5, 485, 485);
  ctx.strokeStyle = "rgba(8,28,28,.8)";
  ctx.strokeRect(8.5, 8.5, 495, 495);
}