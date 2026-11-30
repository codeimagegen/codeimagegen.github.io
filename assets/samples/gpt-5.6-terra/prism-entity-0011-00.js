async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

  const size = 512;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const canvas = document.createElement("canvas");
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const rnd = (() => {
    let seed = 731927;
    return () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  })();

  const pink = {
    light: "#f8d9d5",
    mid: "#efbebc",
    rose: "#dda3a4",
    shadow: "#c88e91",
    dark: "#925f64",
    inner: "#ebb8bb",
    warm: "#f6ceca"
  };

  function ellipsePath(x, y, rx, ry, rot = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  }

  function gradientEllipse(x, y, rx, ry, rot, colors, lightX = -0.3, lightY = -0.42) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const g = ctx.createRadialGradient(
      rx * lightX, ry * lightY, Math.min(rx, ry) * 0.06,
      0, 0, Math.max(rx, ry)
    );
    for (const [p, c] of colors) g.addColorStop(p, c);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function fuzzyEllipse(x, y, rx, ry, rot, colors, count = 180) {
    gradientEllipse(x, y, rx, ry, rot, colors);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.clip();

    for (let i = 0; i < count; i++) {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd());
      const px = Math.cos(a) * rx * r;
      const py = Math.sin(a) * ry * r;
      const len = 1.4 + rnd() * 4.8;
      const ang = a + (rnd() - 0.5) * 1.5;
      const alpha = 0.025 + rnd() * 0.075;
      ctx.strokeStyle = rnd() > 0.56
        ? `rgba(255,250,248,${alpha})`
        : `rgba(157,91,97,${alpha * 0.75})`;
      ctx.lineWidth = 0.35 + rnd() * 0.65;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.quadraticCurveTo(
        px + Math.cos(ang) * len * 0.45,
        py + Math.sin(ang) * len * 0.45,
        px + Math.cos(ang) * len,
        py + Math.sin(ang) * len
      );
      ctx.stroke();
    }

    ctx.restore();
  }

  function curvedLine(points, color, width, alpha = 1) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length - 2; i += 4) {
      ctx.quadraticCurveTo(points[i], points[i + 1], points[i + 2], points[i + 3]);
    }
    ctx.stroke();
    ctx.restore();
  }

  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, "#fbf8f4");
  bg.addColorStop(0.65, "#f6f1eb");
  bg.addColorStop(1, "#eee7df");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  const glow = ctx.createRadialGradient(256, 212, 20, 256, 245, 295);
  glow.addColorStop(0, "rgba(255,255,255,0.9)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.filter = "blur(14px)";
  const shadow = ctx.createRadialGradient(259, 457, 12, 259, 457, 132);
  shadow.addColorStop(0, "rgba(109,76,68,0.28)");
  shadow.addColorStop(0.48, "rgba(130,96,87,0.15)");
  shadow.addColorStop(1, "rgba(130,96,87,0)");
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(258, 454, 137, 26, -0.02, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Back ears
  fuzzyEllipse(190, 139, 39, 116, -0.29, [
    [0, "#f8dcda"], [0.5, "#efbbbb"], [0.82, "#d8979a"], [1, "#bd7e84"]
  ], 140);
  fuzzyEllipse(322, 139, 39, 116, 0.29, [
    [0, "#f9dcda"], [0.5, "#efbbbb"], [0.82, "#d8979a"], [1, "#bd7e84"]
  ], 140);

  // Ear inset fabric
  gradientEllipse(191, 140, 22, 83, -0.29, [
    [0, "#f4c7c7"], [0.55, "#e9adaf"], [1, "#cb898e"]
  ]);
  gradientEllipse(321, 140, 22, 83, 0.29, [
    [0, "#f4c7c7"], [0.55, "#e9adaf"], [1, "#cb898e"]
  ]);

  ctx.save();
  ctx.globalAlpha = 0.36;
  curvedLine([185, 65, 178, 107, 180, 159, 189, 206], "#fff7f5", 2.1);
  curvedLine([327, 65, 334, 108, 332, 159, 323, 206], "#fff7f5", 2.1);
  ctx.restore();

  // Body
  fuzzyEllipse(256, 361, 100, 119, 0, [
    [0, "#f8dedb"], [0.42, "#efc2c0"], [0.77, "#dda5a6"], [1, "#c58a8e"]
  ], 310);

  // haunches
  fuzzyEllipse(183, 392, 50, 68, -0.28, [
    [0, "#f6d8d5"], [0.63, "#e8b5b4"], [1, "#ca9195"]
  ], 130);
  fuzzyEllipse(329, 392, 50, 68, 0.28, [
    [0, "#f6d8d5"], [0.63, "#e8b5b4"], [1, "#ca9195"]
  ], 130);

  // Feet
  fuzzyEllipse(193, 445, 61, 35, -0.12, [
    [0, "#f8dcda"], [0.58, "#edbfbd"], [1, "#ce9497"]
  ], 130);
  fuzzyEllipse(319, 445, 61, 35, 0.12, [
    [0, "#f8dcda"], [0.58, "#edbfbd"], [1, "#ce9497"]
  ], 130);

  // foot sole highlights
  gradientEllipse(192, 450, 31, 15, -0.12, [
    [0, "rgba(255,238,234,0.62)"], [1, "rgba(222,163,164,0.22)"]
  ]);
  gradientEllipse(320, 450, 31, 15, 0.12, [
    [0, "rgba(255,238,234,0.62)"], [1, "rgba(222,163,164,0.22)"]
  ]);

  // arms
  fuzzyEllipse(171, 339, 34, 79, 0.28, [
    [0, "#f7d9d6"], [0.56, "#eab6b5"], [1, "#c9878c"]
  ], 145);
  fuzzyEllipse(341, 339, 34, 79, -0.28, [
    [0, "#f7d9d6"], [0.56, "#eab6b5"], [1, "#c9878c"]
  ], 145);

  // Head
  fuzzyEllipse(256, 246, 111, 96, 0, [
    [0, "#fae1de"], [0.38, "#f1c7c4"], [0.76, "#dfa8a8"], [1, "#c78d91"]
  ], 390);

  // Face central downy highlight
  ctx.save();
  ctx.globalAlpha = 0.48;
  const faceLight = ctx.createRadialGradient(235, 215, 10, 257, 258, 105);
  faceLight.addColorStop(0, "#fff4f0");
  faceLight.addColorStop(1, "rgba(255,244,240,0)");
  ctx.fillStyle = faceLight;
  ctx.beginPath();
  ctx.ellipse(256, 242, 91, 77, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // muzzle
  fuzzyEllipse(232, 286, 36, 26, -0.04, [
    [0, "#f9dedb"], [0.75, "#ebbcbb"], [1, "#d8a0a2"]
  ], 70);
  fuzzyEllipse(280, 286, 36, 26, 0.04, [
    [0, "#f9dedb"], [0.75, "#ebbcbb"], [1, "#d8a0a2"]
  ], 70);

  // eyes, gentle expression
  ctx.save();
  ctx.shadowColor = "rgba(73,46,48,0.28)";
  ctx.shadowBlur = 2;
  gradientEllipse(218, 251, 4.4, 5.7, 0, [
    [0, "#3d2a2b"], [0.55, "#211718"], [1, "#0b0809"]
  ]);
  gradientEllipse(294, 251, 4.4, 5.7, 0, [
    [0, "#3d2a2b"], [0.55, "#211718"], [1, "#0b0809"]
  ]);
  ctx.restore();

  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.beginPath();
  ctx.arc(216.6, 249.1, 1.25, 0, Math.PI * 2);
  ctx.arc(292.6, 249.1, 1.25, 0, Math.PI * 2);
  ctx.fill();

  // subtle brow / eye socket
  curvedLine([205, 239, 215, 235, 225, 238], "#bd8186", 1.05, 0.25);
  curvedLine([287, 238, 297, 235, 307, 239], "#bd8186", 1.05, 0.25);

  // nose
  ctx.save();
  ctx.translate(256, 278);
  const ng = ctx.createRadialGradient(-2, -2, 0.5, 0, 0, 9);
  ng.addColorStop(0, "#8a575b");
  ng.addColorStop(0.7, "#714348");
  ng.addColorStop(1, "#573438");
  ctx.fillStyle = ng;
  ctx.beginPath();
  ctx.moveTo(-7, -2);
  ctx.quadraticCurveTo(-4, -7, 0, -7);
  ctx.quadraticCurveTo(4, -7, 7, -2);
  ctx.quadraticCurveTo(5, 4, 0, 5);
  ctx.quadraticCurveTo(-5, 4, -7, -2);
  ctx.fill();
  ctx.restore();

  curvedLine([256, 283, 256, 290, 250, 294, 244, 294], "#87545a", 1.45, 0.78);
  curvedLine([256, 290, 262, 294, 268, 294], "#87545a", 1.45, 0.78);

  // seams and shaping
  curvedLine([182, 338, 190, 367, 190, 393, 183, 412], "#b8797e", 1.1, 0.22);
  curvedLine([330, 338, 322, 367, 322, 393, 329, 412], "#b8797e", 1.1, 0.22);
  curvedLine([217, 424, 223, 433, 228, 439], "#bd8085", 0.85, 0.2);
  curvedLine([295, 439, 290, 433, 295, 424], "#bd8085", 0.85, 0.2);

  // fine loose plush halo
  ctx.save();
  ctx.strokeStyle = "rgba(218,169,168,0.36)";
  ctx.lineWidth = 0.55;
  ctx.lineCap = "round";
  for (let i = 0; i < 110; i++) {
    const a = rnd() * Math.PI * 2;
    const rx = 103, ry = 95;
    const x = 256 + Math.cos(a) * rx * (0.92 + rnd() * 0.11);
    const y = 246 + Math.sin(a) * ry * (0.92 + rnd() * 0.11);
    const l = 1.5 + rnd() * 3.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    ctx.stroke();
  }
  ctx.restore();

  // soft foreground vignette
  const vignette = ctx.createRadialGradient(256, 255, 205, 256, 255, 405);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(169,137,126,0.09)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}