async function render(stage) {
  const S = 1024;
  stage.style.cssText += ";position:relative;overflow:hidden;background:#343e43";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = S;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  let seed = 739216;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // Rain-darkened, finely textured stone.
  const ground = ctx.createImageData(S, S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const i = (y * S + x) * 4;
      const grain = (rand() - .5) * 19;
      const broad = 5 * Math.sin(x / 114 + y / 175) +
        3 * Math.sin(x / 37 - y / 82);
      const sheen = 9 * Math.exp(-((x - 240) ** 2 / 190000 + (y - 160) ** 2 / 290000));
      ground.data[i] = 42 + grain + broad + sheen;
      ground.data[i + 1] = 49 + grain + broad + sheen;
      ground.data[i + 2] = 53 + grain + broad + sheen;
      ground.data[i + 3] = 255;
    }
  }
  ctx.putImageData(ground, 0, 0);

  // Large paving slabs, with narrow water-filled joints.
  ctx.save();
  ctx.translate(512, 512);
  ctx.rotate(-.13);
  ctx.translate(-512, -512);
  for (let row = -1; row < 7; row++) {
    const y = row * 204 + 48;
    ctx.strokeStyle = "rgba(13,22,26,.50)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-300, y);
    ctx.lineTo(1400, y);
    ctx.stroke();
    ctx.strokeStyle = "rgba(159,176,180,.10)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-300, y + 3);
    ctx.lineTo(1400, y + 3);
    ctx.stroke();
    for (let col = -2; col < 6; col++) {
      const x = col * 300 + (row % 2) * 150;
      ctx.strokeStyle = "rgba(14,22,26,.43)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 204);
      ctx.stroke();
    }
  }
  ctx.restore();

  for (let i = 0; i < 260; i++) {
    const x = rand() * S, y = rand() * S;
    const r = 3 + rand() * 38;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, .35 + rand() * .5);
    ctx.strokeStyle = `rgba(185,207,218,${.015 + rand() * .045})`;
    ctx.lineWidth = .6;
    ctx.beginPath();
    ctx.arc(0, 0, r, rand() * 4, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  for (let i = 0; i < 9500; i++) {
    const x = rand() * S, y = rand() * S;
    ctx.fillStyle = rand() < .5 ? "rgba(8,17,21,.12)" : "rgba(200,215,218,.09)";
    ctx.fillRect(x, y, .6 + rand() * 2, .6 + rand() * 1.5);
  }

  const umbrellas = [
    { x: 137, y: 99, r: 76, rotation: .13, color: [23, 114, 195] },
    { x: 355, y: 94, r: 72, rotation: -.16, color: [20, 92, 175] },
    { x: 69, y: 263, r: 64, rotation: .27, color: [28, 130, 206] },
    { x: 251, y: 252, r: 80, rotation: -.08, color: [19, 102, 193] },
    { x: 435, y: 260, r: 68, rotation: .19, color: [24, 111, 187] },
    { x: 151, y: 420, r: 74, rotation: -.22, color: [18, 88, 171] },
    { x: 354, y: 416, r: 78, rotation: .10, color: [27, 124, 204] }
  ];

  function outline(c, R, rot) {
    const step = Math.PI / 4;
    c.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = rot + k * step, b = a + step;
      if (!k) c.moveTo(R * Math.cos(a), R * Math.sin(a));
      const m = (a + b) / 2;
      c.quadraticCurveTo(
        R * .86 * Math.cos(m), R * .86 * Math.sin(m),
        R * Math.cos(b), R * Math.sin(b)
      );
    }
    c.closePath();
  }

  for (const u of umbrellas) {
    const X = u.x * 2, Y = u.y * 2, R = u.r * 2;
    ctx.save();
    ctx.translate(X, Y);

    // A canopy's soft shadow and a glimpse of the person below it.
    ctx.save();
    ctx.translate(12, 19);
    ctx.shadowColor = "rgba(0,6,13,.68)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = "rgba(8,16,23,.61)";
    outline(ctx, R * .98, u.rotation);
    ctx.fill();
    ctx.restore();

    const gait = .3 + rand() * .5;
    ctx.save();
    ctx.rotate(gait);
    ctx.fillStyle = "#172027";
    ctx.shadowColor = "rgba(0,0,0,.5)";
    ctx.shadowBlur = 5;
    ctx.beginPath();
    ctx.ellipse(-15, R * .84, 10, 24, -.12, 0, Math.PI * 2);
    ctx.ellipse(16, R * .89, 11, 25, .14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const pad = 3;
    const size = Math.ceil(R * 2 + pad * 2);
    const fabric = document.createElement("canvas");
    fabric.width = fabric.height = size;
    const fc = fabric.getContext("2d");
    const pixels = fc.createImageData(size, size);
    const mid = size / 2;
    const panels = Array.from({ length: 8 }, () => .94 + rand() * .11);
    for (let py = 0; py < size; py++) {
      for (let px = 0; px < size; px++) {
        const dx = (px - mid) / R, dy = (py - mid) / R;
        const rr = Math.sqrt(dx * dx + dy * dy);
        if (rr > 1.025) continue;
        let angle = Math.atan2(dy, dx) - u.rotation;
        angle = (angle + Math.PI * 4) % (Math.PI * 2);
        const sector = angle / (Math.PI / 4);
        const panel = Math.floor(sector) % 8;
        const f = sector - Math.floor(sector);
        const theta = u.rotation + (panel + .5) * Math.PI / 4;
        const radialAngle = Math.atan2(dy, dx);
        const normalAngle = theta * .43 + (radialAngle +
          Math.round((theta - radialAngle) / (Math.PI * 2)) * Math.PI * 2) * .57;
        const slope = .43 + .57 * Math.pow(Math.min(rr, 1), 1.3);
        const nx = Math.cos(normalAngle) * slope;
        const ny = Math.sin(normalAngle) * slope;
        const light = (-.43 * nx - .57 * ny + .83) / Math.sqrt(1 + slope * slope);
        const arch = Math.sin(f * Math.PI);
        const seamDistance = Math.min(f, 1 - f) * rr * R;
        const seam = Math.exp(-seamDistance * seamDistance / 1.4);
        const fold = Math.exp(-seamDistance / 5.5) * .055;
        const weave = (rand() - .5) * 3.7 +
          .55 * Math.sin(px * 2.5) * Math.sin(py * 2.2);
        const wrinkles = Math.sin(rr * 90 + f * 12) *
          Math.exp(-Math.min(f, 1 - f) * 24) * rr * 1.2;
        let shade = (.48 + .62 * light + .065 * arch - .065 * rr) *
          panels[panel] - seam * .09 - fold;
        const highlight = Math.pow(Math.max(0, 1 -
          ((dx + .32) ** 2 * 2.1 + (dy + .4) ** 2 * 2.4)), 4) * 16;
        const i = (py * size + px) * 4;
        pixels.data[i] = clamp(u.color[0] * shade + highlight * .55 + weave + wrinkles, 0, 255);
        pixels.data[i + 1] = clamp(u.color[1] * shade + highlight * .8 + weave + wrinkles, 0, 255);
        pixels.data[i + 2] = clamp(u.color[2] * shade + highlight + weave + wrinkles, 0, 255);
        pixels.data[i + 3] = 255;
      }
    }
    fc.putImageData(pixels, 0, 0);
    ctx.save();
    outline(ctx, R, u.rotation);
    ctx.clip();
    ctx.drawImage(fabric, -mid, -mid);

    // Minute beads of rain reflecting the overcast sky.
    for (let j = 0; j < 340; j++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * R * .97;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      const radius = .25 + Math.pow(rand(), 4) * 1.3;
      ctx.fillStyle = "rgba(4,39,72,.22)";
      ctx.beginPath();
      ctx.ellipse(x + .35, y + .6, radius, radius * .76, a, 0, 6.283);
      ctx.fill();
      ctx.fillStyle = `rgba(201,231,249,${.12 + rand() * .28})`;
      ctx.beginPath();
      ctx.ellipse(x, y, radius * .65, radius * .38, a, 0, 6.283);
      ctx.fill();
    }
    ctx.restore();

    // Stitched panel seams and the taut, scalloped hem.
    for (let k = 0; k < 8; k++) {
      const a = u.rotation + k * Math.PI / 4;
      const ex = R * Math.cos(a), ey = R * Math.sin(a);
      ctx.lineWidth = .8;
      ctx.strokeStyle = "rgba(8,37,71,.47)";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.strokeStyle = "rgba(160,206,237,.19)";
      ctx.lineWidth = .65;
      ctx.beginPath();
      ctx.moveTo(-Math.sin(a), Math.cos(a));
      ctx.lineTo(ex - Math.sin(a), ey + Math.cos(a));
      ctx.stroke();
      ctx.fillStyle = "#273f52";
      ctx.beginPath();
      ctx.ellipse(ex, ey, 2.0, 1.1, a, 0, Math.PI * 2);
      ctx.fill();
    }
    outline(ctx, R - .55, u.rotation);
    ctx.strokeStyle = "rgba(5,37,73,.78)";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    outline(ctx, R - 2, u.rotation);
    ctx.strokeStyle = "rgba(128,187,226,.18)";
    ctx.lineWidth = .65;
    ctx.stroke();

    ctx.shadowColor = "rgba(0,15,35,.6)";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = "#153952";
    ctx.beginPath();
    ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "#83b7d7";
    ctx.beginPath();
    ctx.arc(-.9, -1.1, 1.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const vignette = ctx.createRadialGradient(500, 440, 260, 512, 512, 735);
  vignette.addColorStop(0, "rgba(4,12,21,0)");
  vignette.addColorStop(1, "rgba(3,11,20,.25)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, S, S);
}