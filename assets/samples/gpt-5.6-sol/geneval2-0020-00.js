async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    width: "512px",
    height: "512px",
    overflow: "hidden",
    background: "#66727a"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.setAttribute("aria-label", "Seven blue umbrellas on wet pavement");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 271828;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const TAU = Math.PI * 2;

  function pavement() {
    const bg = ctx.createLinearGradient(0, 0, 512, 512);
    bg.addColorStop(0, "#829099");
    bg.addColorStop(0.48, "#65727b");
    bg.addColorStop(1, "#4f5d65");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    const noiseCanvas = document.createElement("canvas");
    noiseCanvas.width = noiseCanvas.height = 256;
    const nctx = noiseCanvas.getContext("2d");
    const img = nctx.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 85 + Math.floor(random() * 75);
      img.data[i] = v;
      img.data[i + 1] = v + 5;
      img.data[i + 2] = v + 8;
      img.data[i + 3] = 36 + Math.floor(random() * 32);
    }
    nctx.putImageData(img, 0, 0);
    ctx.save();
    ctx.globalAlpha = 0.38;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(noiseCanvas, 0, 0, 512, 512);
    ctx.restore();

    const puddles = [
      [58, 61, 118, 44, -0.2],
      [370, 45, 132, 39, 0.1],
      [273, 180, 128, 35, -0.08],
      [36, 290, 145, 38, 0.18],
      [390, 378, 153, 43, -0.13],
      [224, 480, 174, 30, 0.04]
    ];

    puddles.forEach(([x, y, rx, ry, rot]) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      const g = ctx.createRadialGradient(0, 0, 2, 0, 0, rx);
      g.addColorStop(0, "rgba(183,205,216,.17)");
      g.addColorStop(0.7, "rgba(104,129,142,.10)");
      g.addColorStop(1, "rgba(30,48,58,0)");
      ctx.scale(1, ry / rx);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, TAU);
      ctx.fill();
      ctx.restore();
    });

    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.strokeStyle = "#d7e5eb";
    ctx.lineCap = "round";
    for (let i = 0; i < 145; i++) {
      const x = random() * 530 - 10;
      const y = random() * 530 - 10;
      const len = 2 + random() * 7;
      ctx.lineWidth = 0.35 + random() * 0.7;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - len * 0.34, y + len);
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = "rgba(36,49,55,.13)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 335);
    ctx.bezierCurveTo(130, 322, 310, 347, 512, 329);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(313, 0);
    ctx.bezierCurveTo(302, 128, 328, 272, 318, 512);
    ctx.stroke();
    ctx.restore();
  }

  function canopyPath(r, panels = 8) {
    const path = new Path2D();
    for (let i = 0; i < panels; i++) {
      const a = -Math.PI / 2 + i * TAU / panels;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (!i) path.moveTo(x, y);
      const next = a + TAU / panels;
      const mid = (a + next) / 2;
      path.quadraticCurveTo(
        Math.cos(mid) * r * 0.76,
        Math.sin(mid) * r * 0.76,
        Math.cos(next) * r,
        Math.sin(next) * r
      );
    }
    path.closePath();
    return path;
  }

  function panelPath(r, index, panels = 8) {
    const a0 = -Math.PI / 2 + index * TAU / panels;
    const a1 = a0 + TAU / panels;
    const mid = (a0 + a1) / 2;
    const path = new Path2D();
    path.moveTo(0, 0);
    path.lineTo(Math.cos(a0) * r, Math.sin(a0) * r);
    path.quadraticCurveTo(
      Math.cos(mid) * r * 0.76,
      Math.sin(mid) * r * 0.76,
      Math.cos(a1) * r,
      Math.sin(a1) * r
    );
    path.closePath();
    return path;
  }

  function drawUmbrella(u) {
    const { x, y, r, scaleY, rotation, hueShift = 0 } = u;
    const panels = 8;
    const outer = canopyPath(r, panels);

    ctx.save();
    ctx.translate(x + 7, y + 12);
    ctx.rotate(rotation);
    ctx.scale(1, scaleY);
    ctx.shadowColor = "rgba(11,24,32,.53)";
    ctx.shadowBlur = 15;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = "rgba(14,28,38,.53)";
    ctx.fill(outer);
    ctx.restore();

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(1, scaleY);

    for (let i = 0; i < panels; i++) {
      const a = -Math.PI / 2 + (i + 0.5) * TAU / panels;
      const light = (Math.cos(a + 2.2) + 1) / 2;
      const alternating = i % 2 === 0;
      const endX = Math.cos(a) * r;
      const endY = Math.sin(a) * r;

      const g = ctx.createLinearGradient(
        -r * 0.13,
        -r * 0.16,
        endX,
        endY
      );

      if (alternating) {
        g.addColorStop(0, `hsl(${205 + hueShift} 78% ${55 + light * 7}%)`);
        g.addColorStop(0.42, `hsl(${207 + hueShift} 74% ${43 + light * 8}%)`);
        g.addColorStop(1, `hsl(${211 + hueShift} 77% ${25 + light * 5}%)`);
      } else {
        g.addColorStop(0, `hsl(${204 + hueShift} 77% ${48 + light * 7}%)`);
        g.addColorStop(0.45, `hsl(${209 + hueShift} 79% ${35 + light * 7}%)`);
        g.addColorStop(1, `hsl(${214 + hueShift} 79% ${21 + light * 4}%)`);
      }

      ctx.fillStyle = g;
      ctx.fill(panelPath(r, i, panels));
    }

    ctx.save();
    ctx.clip(outer);

    const sheen = ctx.createRadialGradient(
      -r * 0.28, -r * 0.34, 1,
      -r * 0.12, -r * 0.18, r * 1.05
    );
    sheen.addColorStop(0, "rgba(212,242,255,.32)");
    sheen.addColorStop(0.35, "rgba(106,190,235,.10)");
    sheen.addColorStop(0.75, "rgba(5,39,70,.06)");
    sheen.addColorStop(1, "rgba(0,20,42,.29)");
    ctx.fillStyle = sheen;
    ctx.fillRect(-r, -r, r * 2, r * 2);

    ctx.globalCompositeOperation = "screen";
    ctx.lineCap = "round";
    for (let i = 0; i < 25; i++) {
      const ang = random() * TAU;
      const rr = Math.sqrt(random()) * r * 0.78;
      const px = Math.cos(ang) * rr;
      const py = Math.sin(ang) * rr;
      const size = 0.7 + random() * 1.8;
      ctx.strokeStyle = `rgba(215,244,255,${0.16 + random() * 0.25})`;
      ctx.lineWidth = 0.45 + random() * 0.65;
      ctx.beginPath();
      ctx.moveTo(px - size * 0.35, py - size * 0.65);
      ctx.quadraticCurveTo(px + size * 0.5, py, px + size * 0.3, py + size);
      ctx.stroke();
    }
    ctx.restore();

    for (let i = 0; i < panels; i++) {
      const a = -Math.PI / 2 + i * TAU / panels;
      const ex = Math.cos(a) * r;
      const ey = Math.sin(a) * r;
      const rib = ctx.createLinearGradient(0, 0, ex, ey);
      rib.addColorStop(0, "rgba(214,239,250,.28)");
      rib.addColorStop(0.7, "rgba(150,209,235,.19)");
      rib.addColorStop(1, "rgba(2,31,56,.50)");
      ctx.strokeStyle = rib;
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(ex * 0.48, ey * 0.43, ex, ey);
      ctx.stroke();

      ctx.fillStyle = "rgba(10,34,52,.65)";
      ctx.beginPath();
      ctx.arc(ex, ey, 1.35, 0, TAU);
      ctx.fill();
    }

    ctx.strokeStyle = "rgba(3,27,48,.66)";
    ctx.lineWidth = 1.3;
    ctx.stroke(outer);

    const cap = ctx.createRadialGradient(-1.4, -1.5, 0, 0, 0, 6);
    cap.addColorStop(0, "#d8edf5");
    cap.addColorStop(0.23, "#79aabd");
    cap.addColorStop(0.55, "#1d668d");
    cap.addColorStop(1, "#063552");
    ctx.fillStyle = cap;
    ctx.beginPath();
    ctx.arc(0, 0, 5.1, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = "rgba(1,27,44,.7)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.fillStyle = "rgba(242,251,255,.75)";
    ctx.beginPath();
    ctx.arc(-1.45, -1.65, 1.15, 0, TAU);
    ctx.fill();

    ctx.restore();
  }

  pavement();

  const umbrellas = [
    { x: 96,  y: 100, r: 72, scaleY: 0.83, rotation: -0.12, hueShift: 0 },
    { x: 255, y: 81,  r: 67, scaleY: 0.81, rotation: 0.21,  hueShift: 3 },
    { x: 414, y: 108, r: 73, scaleY: 0.84, rotation: -0.28, hueShift: -3 },
    { x: 167, y: 245, r: 82, scaleY: 0.82, rotation: 0.11,  hueShift: 1 },
    { x: 350, y: 249, r: 84, scaleY: 0.80, rotation: -0.07, hueShift: -2 },
    { x: 91,  y: 405, r: 74, scaleY: 0.84, rotation: 0.27,  hueShift: 4 },
    { x: 275, y: 410, r: 82, scaleY: 0.81, rotation: -0.18, hueShift: 0 }
  ];

  umbrellas.forEach(drawUmbrella);

  ctx.save();
  const rainGlow = ctx.createLinearGradient(0, 0, 512, 512);
  rainGlow.addColorStop(0, "rgba(225,245,252,.055)");
  rainGlow.addColorStop(0.45, "rgba(255,255,255,0)");
  rainGlow.addColorStop(1, "rgba(8,31,47,.08)");
  ctx.fillStyle = rainGlow;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();
}