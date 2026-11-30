async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "display:block;width:100%;height:100%;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let seed = 73421;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const polygon = (points, fill, stroke, width = 1) => {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  };

  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#66b9ef");
  sky.addColorStop(0.53, "#b6def4");
  sky.addColorStop(1, "#e5eee9");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  const sunGlow = ctx.createRadialGradient(425, 104, 8, 425, 104, 190);
  sunGlow.addColorStop(0, "rgba(255,250,224,.42)");
  sunGlow.addColorStop(1, "rgba(255,250,224,0)");
  ctx.fillStyle = sunGlow;
  ctx.fillRect(210, 0, 302, 290);

  function cloud(x, y, scale, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.ellipse(x, y, 34 * scale, 9 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 14 * scale, y - 4 * scale, 16 * scale, 11 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 4 * scale, y - 8 * scale, 20 * scale, 15 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 22 * scale, y - 3 * scale, 16 * scale, 10 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  cloud(73, 83, 1.15, 0.38);
  cloud(382, 54, 0.9, 0.3);
  cloud(462, 155, 0.72, 0.2);

  // Distant city haze and layered skyline.
  ctx.fillStyle = "rgba(221,235,235,.5)";
  ctx.fillRect(0, 282, 512, 112);
  const farColors = ["#9bb7bb", "#88a9ad", "#78989e"];
  for (let layer = 0; layer < 3; layer++) {
    const base = 344 + layer * 15;
    ctx.fillStyle = farColors[layer];
    let x = -8;
    while (x < 520) {
      const w = 12 + rand() * 24;
      const h = 25 + rand() * (layer === 0 ? 55 : 77);
      ctx.fillRect(x, base - h, w, h);
      ctx.fillStyle = "rgba(228,239,236,.25)";
      for (let wy = base - h + 7; wy < base - 5; wy += 12) {
        ctx.fillRect(x + 3, wy, 2, 4);
        if (w > 19) ctx.fillRect(x + 10, wy, 2, 4);
      }
      ctx.fillStyle = farColors[layer];
      x += w + rand() * 5;
    }
  }

  // Distant historic rooftops.
  polygon([[0, 334], [23, 318], [47, 334], [70, 319], [94, 337], [118, 325], [141, 341], [141, 391], [0, 391]], "#789397");
  polygon([[0, 324], [22, 309], [45, 325], [69, 311], [94, 328], [118, 315], [144, 334], [140, 342], [0, 340]], "#657f84");

  function leaf(x, y, rx, ry, color, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function foliagePatch(x, y, width, density = 1) {
    const greens = ["#285d40", "#34764a", "#438856", "#5a9b61", "#77ad6d", "#a0bd78"];
    for (let i = 0; i < Math.floor(width * 0.54 * density); i++) {
      const px = x + rand() * width;
      const py = y + (rand() - 0.5) * 15;
      const r = 2.2 + rand() * 5.2;
      leaf(px, py, r * (0.8 + rand() * 0.6), r * 0.65, greens[Math.floor(rand() * greens.length)], (rand() - 0.5) * 1.2);
    }
  }

  function vine(x, y, length, color) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - 2, y + length * 0.35, x + 5, y + length * 0.65, x + (rand() - 0.5) * 8, y + length);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    for (let i = 7; i < length; i += 9) {
      const vx = x + (rand() - 0.5) * 5;
      leaf(vx - 3, y + i, 3.5, 1.8, i % 2 ? "#4f8b4c" : "#79a95d", -0.5);
      leaf(vx + 3, y + i + 3, 3.1, 1.7, "#629d55", 0.55);
    }
  }

  function tower(x, top, w, bottom, floors, variant = 0) {
    const h = bottom - top;
    const taper = variant === 1 ? 13 : variant === 2 ? -5 : 7;
    const leftTop = x + taper * 0.45;
    const rightTop = x + w - taper * 0.35;
    const leftBottom = x;
    const rightBottom = x + w;
    const silhouette = [[leftTop, top], [rightTop, top], [rightBottom, bottom], [leftBottom, bottom]];

    ctx.save();
    ctx.shadowColor = "rgba(27,61,69,.25)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 5;
    const glass = ctx.createLinearGradient(x, top, x + w, top);
    glass.addColorStop(0, "#477c91");
    glass.addColorStop(0.18, "#b4d9e5");
    glass.addColorStop(0.42, "#75aabe");
    glass.addColorStop(0.68, "#d1e9ec");
    glass.addColorStop(1, "#4e8291");
    polygon(silhouette, glass);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(...silhouette[0]);
    for (let i = 1; i < silhouette.length; i++) ctx.lineTo(...silhouette[i]);
    ctx.closePath();
    ctx.clip();

    // Broad reflected sky bands and subtle vertical glazing.
    const reflection = ctx.createLinearGradient(x, top, x + w, top + h * 0.25);
    reflection.addColorStop(0, "rgba(245,255,255,.34)");
    reflection.addColorStop(0.3, "rgba(255,255,255,.08)");
    reflection.addColorStop(0.52, "rgba(244,250,244,.30)");
    reflection.addColorStop(1, "rgba(25,74,93,.14)");
    ctx.fillStyle = reflection;
    ctx.fillRect(x, top, w, h);
    for (let i = 1; i < 7; i++) {
      const xx = x + (w / 7) * i;
      ctx.fillStyle = i % 2 ? "rgba(248,255,255,.12)" : "rgba(20,67,88,.08)";
      ctx.fillRect(xx, top, 2, h);
    }
    // Reflected cloud forms.
    for (let i = 0; i < 4; i++) {
      const yy = top + 38 + i * 65;
      ctx.fillStyle = "rgba(250,255,249,.11)";
      ctx.beginPath();
      ctx.ellipse(x + w * (0.38 + (i % 2) * 0.3), yy, w * 0.34, 8, -0.12, 0, Math.PI * 2);
      ctx.fill();
    }

    const floorGap = h / floors;
    for (let i = 0; i < floors; i++) {
      const yy = top + (i + 1) * floorGap;
      const inset = (yy - top) / h * taper * 0.45;
      const lx = x + inset;
      const rw = w - inset * 0.65;
      // Thin balcony slab with sunlit lip.
      ctx.fillStyle = "rgba(36,73,79,.65)";
      ctx.fillRect(lx - 1, yy - 2, rw + 4, 4);
      ctx.fillStyle = "rgba(240,250,244,.63)";
      ctx.fillRect(lx, yy - 2, rw, 1.1);
      // Glass balcony rails.
      ctx.strokeStyle = "rgba(228,247,246,.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lx + 3, yy - 6);
      ctx.lineTo(lx + rw - 2, yy - 6);
      ctx.stroke();

      const planterY = yy - 4 + (i % 2);
      foliagePatch(lx + 2, planterY, rw - 4, variant === 1 ? 0.88 : 1);
      if (i % 2 === 0 || variant === 2) {
        const count = 2 + Math.floor(rand() * 3);
        for (let j = 0; j < count; j++) {
          const vx = lx + 5 + rand() * (rw - 10);
          vine(vx, yy - 1, 8 + rand() * (i % 3 === 0 ? 16 : 9), ["#316c43", "#4b894c", "#679b54"][j % 3]);
        }
      }
      // Occasional warm interior glints.
      if (i % 4 === 2) {
        ctx.fillStyle = "rgba(255,233,176,.18)";
        ctx.fillRect(lx + rw * 0.58, yy - floorGap + 5, Math.max(3, rw * 0.12), floorGap * 0.54);
      }
    }

    // Corner mullions and rooftop garden.
    ctx.strokeStyle = "rgba(232,249,248,.55)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i <= 5; i++) {
      const xx = x + w * i / 5;
      ctx.beginPath();
      ctx.moveTo(xx + (xx - x) * taper / w * 0.25, top);
      ctx.lineTo(xx, bottom);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(47,94,73,.9)";
    ctx.fillRect(x + 4, top - 3, w - 8, 5);
    foliagePatch(x + 6, top - 2, w - 12, 0.8);
    ctx.restore();

    polygon(silhouette, null, "rgba(30,76,89,.65)", 1.3);
    // Sunlit edge.
    ctx.strokeStyle = "rgba(238,252,248,.6)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(leftTop + 2, top + 2);
    ctx.lineTo(leftBottom + 1, bottom);
    ctx.stroke();
  }

  tower(55, 91, 148, 396, 14, 0);
  tower(174, 35, 166, 411, 17, 1);
  tower(326, 105, 139, 386, 13, 2);

  // Lower mid-rise buildings peeking between the towers.
  polygon([[204, 290], [234, 278], [267, 290], [267, 390], [204, 390]], "#779da4");
  polygon([[211, 298], [230, 290], [230, 390], [211, 390]], "rgba(216,237,235,.42)");
  for (let y = 309; y < 385; y += 16) {
    ctx.fillStyle = "rgba(232,246,239,.34)";
    ctx.fillRect(235, y, 25, 2);
  }

  // Tree canopy and landscaped ground.
  const ground = ctx.createLinearGradient(0, 370, 0, 512);
  ground.addColorStop(0, "#526f55");
  ground.addColorStop(0.45, "#315a43");
  ground.addColorStop(1, "#244b39");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 376, 512, 136);

  // Winding pale path through the garden.
  ctx.beginPath();
  ctx.moveTo(220, 512);
  ctx.bezierCurveTo(220, 475, 273, 465, 260, 438);
  ctx.bezierCurveTo(249, 414, 212, 404, 226, 384);
  ctx.lineTo(263, 384);
  ctx.bezierCurveTo(246, 408, 291, 420, 294, 444);
  ctx.bezierCurveTo(298, 474, 251, 478, 254, 512);
  ctx.closePath();
  const pathGrad = ctx.createLinearGradient(224, 400, 286, 512);
  pathGrad.addColorStop(0, "#c5c6a7");
  pathGrad.addColorStop(1, "#8d9b79");
  ctx.fillStyle = pathGrad;
  ctx.fill();

  // Fine path edging and small branching walk.
  ctx.strokeStyle = "rgba(227,221,183,.58)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(242, 512);
  ctx.bezierCurveTo(242, 479, 284, 466, 277, 442);
  ctx.stroke();

  function tree(x, y, scale, tone) {
    const colors = tone || ["#183e34", "#23523a", "#326c44", "#49804b", "#69945a"];
    ctx.fillStyle = "#514d38";
    ctx.fillRect(x - 2 * scale, y - 12 * scale, 4 * scale, 28 * scale);
    for (let i = 0; i < 25; i++) {
      const angle = rand() * Math.PI * 2;
      const r = rand() * 21 * scale;
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r * 0.62;
      const size = (4 + rand() * 8) * scale;
      leaf(px, py, size, size * (0.62 + rand() * 0.45), colors[Math.floor(rand() * colors.length)], rand() * 2);
    }
  }

  // Layered park trees; leave the central promenade visible.
  for (let i = 0; i < 85; i++) {
    const x = rand() * 512;
    const y = 378 + rand() * 118;
    const inPath = x > 212 && x < 302 && y > 405;
    if (!inPath) tree(x, y, 0.55 + rand() * 0.83);
  }
  // Dark foreground foliage frames the bottom corners.
  for (let i = 0; i < 33; i++) {
    const side = rand() < 0.5 ? 1 : -1;
    const x = side === 1 ? rand() * 125 : 387 + rand() * 125;
    const y = 435 + rand() * 100;
    tree(x, y, 0.75 + rand() * 0.9, ["#173d32", "#20523a", "#2d6742", "#477c48"]);
  }

  // Tiny figures on the garden paths for scale.
  function person(x, y, s, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y - 7 * s, 2.2 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.moveTo(x, y - 5 * s);
    ctx.lineTo(x, y + 2 * s);
    ctx.moveTo(x, y - 2 * s);
    ctx.lineTo(x - 3 * s, y + 1 * s);
    ctx.moveTo(x, y - 2 * s);
    ctx.lineTo(x + 3 * s, y + 1 * s);
    ctx.moveTo(x, y + 2 * s);
    ctx.lineTo(x - 2 * s, y + 6 * s);
    ctx.moveTo(x, y + 2 * s);
    ctx.lineTo(x + 2 * s, y + 6 * s);
    ctx.stroke();
  }
  person(267, 459, 0.8, "#e6dec1");
  person(238, 484, 1, "#d6ddc5");

  // Soft atmospheric vignette.
  const vignette = ctx.createRadialGradient(256, 225, 145, 256, 256, 385);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(22,51,56,.16)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}