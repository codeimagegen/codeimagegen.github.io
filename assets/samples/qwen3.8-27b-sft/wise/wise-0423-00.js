async function render(stage) {
  const W = 512, H = 512;
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = W + "px";
  stage.style.height = H + "px";
  stage.style.overflow = "hidden";
  stage.style.background = "#9bc8d2";

  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 83721;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const pick = a => a[Math.floor(rand() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function ellipse(x, y, rx, ry, fill, alpha = 1, rot = 0) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function stem(x, y, top, color = "#387342", width = 1.5, lean = 0) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean, (y + top) / 2, x + lean * 1.5, top);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.restore();
  }

  function leaf(x, y, s, angle, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(s * .8, -s * .5, s * 1.1, s * .45, 0, s * .25);
    ctx.bezierCurveTo(-s * .5, s * .42, -s * .55, -s * .12, 0, 0);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "rgba(24,76,38,.38)";
    ctx.lineWidth = .65;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(s * .7, -.05 * s);
    ctx.strokeStyle = "rgba(194,220,130,.45)";
    ctx.stroke();
    ctx.restore();
  }

  function flower(x, y, scale, petal, center, type = 0) {
    stem(x, y + 30 * scale, y + 2 * scale, "#3d7840", 1.35 * scale, (rand() - .5) * 9);
    if (rand() > .3) leaf(x - 3 * scale, y + 20 * scale, 6 * scale, -2.5, "#4c894b");
    if (rand() > .35) leaf(x + 2 * scale, y + 12 * scale, 5 * scale, .6, "#568d4c");

    const n = type === 1 ? 5 : type === 2 ? 8 : 7;
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n + rand() * .12;
      const r = (type === 1 ? 10 : 7) * scale;
      ellipse(
        x + Math.cos(a) * r * .65,
        y + Math.sin(a) * r * .58,
        r * (type === 1 ? .72 : .56),
        r * .4,
        petal,
        .93,
        a
      );
    }
    if (type === 1) {
      ellipse(x, y, 5 * scale, 4.5 * scale, "#d98d36", 1);
      ellipse(x - 1.5 * scale, y - 1 * scale, 1.5 * scale, 1.5 * scale, "#fff0ad", .8);
    } else {
      ellipse(x, y, 3.4 * scale, 3.1 * scale, center, 1);
      ellipse(x - 1 * scale, y - 1 * scale, .9 * scale, .8 * scale, "#fff5be", .75);
    }
  }

  function poppy(x, y, s) {
    stem(x, y + 40 * s, y + 3 * s, "#356c3c", 1.4 * s);
    leaf(x - 4 * s, y + 23 * s, 7 * s, -2.7, "#4b8445");
    leaf(x + 3 * s, y + 14 * s, 6 * s, .4, "#4c8747");
    const petals = ["#e34b46", "#ef6554", "#cc3b3c", "#f0775e"];
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5 - .2;
      ellipse(x + Math.cos(a) * 8 * s, y + Math.sin(a) * 7 * s,
        8 * s, 5.2 * s, petals[i], .98, a + .3);
    }
    ellipse(x, y, 4 * s, 3.5 * s, "#4d3027");
    ellipse(x - 1.2 * s, y - 1 * s, 1.2 * s, 1.1 * s, "#d38d46");
  }

  function butterfly(x, y, scale, angle, c1, c2, wingPhase = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const flap = Math.sin(wingPhase) * .18;
    ctx.globalAlpha = .94;
    ctx.shadowColor = "rgba(30,40,30,.18)";
    ctx.shadowBlur = 2;

    ctx.save();
    ctx.rotate(-flap);
    path([[0, 0], [-4, -13], [-16 * scale, -17 * scale], [-14 * scale, -3 * scale], [-4, 7]], c1);
    ellipse(-8 * scale, -8 * scale, 5 * scale, 7 * scale, c2, .9, -.55);
    ctx.restore();

    ctx.save();
    ctx.rotate(flap);
    path([[0, 0], [4, -13], [16 * scale, -17 * scale], [14 * scale, -3 * scale], [4, 7]], c1);
    ellipse(8 * scale, -8 * scale, 5 * scale, 7 * scale, c2, .9, .55);
    ctx.restore();

    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.ellipse(0, 2, 2.2 * scale, 7 * scale, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#3b332c";
    ctx.fill();
    ctx.strokeStyle = "#292720";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(-1, -4); ctx.quadraticCurveTo(-5, -12, -8, -14);
    ctx.moveTo(1, -4); ctx.quadraticCurveTo(5, -12, 8, -14);
    ctx.stroke();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#74b9d0");
  sky.addColorStop(.52, "#b8d9d0");
  sky.addColorStop(1, "#e7dfb0");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Sun and hazy light
  const sun = ctx.createRadialGradient(390, 75, 5, 390, 75, 95);
  sun.addColorStop(0, "rgba(255,250,211,.95)");
  sun.addColorStop(.25, "rgba(255,239,176,.42)");
  sun.addColorStop(1, "rgba(255,239,176,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(280, 0, 230, 180);

  // Clouds
  for (let i = 0; i < 7; i++) {
    const x = 20 + i * 83 + rand() * 30, y = 48 + rand() * 65;
    ellipse(x, y, 30 + rand() * 20, 9 + rand() * 5, "#f5f2dc", .22);
    ellipse(x + 22, y - 5, 22, 10, "#ffffff", .16);
  }

  // Distant hills
  path([[0, 250], [70, 211], [122, 225], [192, 188], [260, 224], [327, 193], [394, 221], [460, 184], [512, 213], [512, 335], [0, 335]], "#71966e");
  path([[0, 277], [94, 232], [163, 256], [241, 214], [315, 252], [390, 216], [512, 249], [512, 350], [0, 350]], "#557f59");

  // Soft distant trees
  for (let i = 0; i < 26; i++) {
    const x = i * 22 + rand() * 18, y = 220 + rand() * 40;
    const col = pick(["#467653", "#57855b", "#668e61", "#3f6c4d"]);
    ellipse(x, y, 18 + rand() * 13, 20 + rand() * 15, col, .75);
    ellipse(x + 10, y - 8, 14, 18, col, .55);
  }

  // Meadow
  const grass = ctx.createLinearGradient(0, 270, 0, 512);
  grass.addColorStop(0, "#6d9b55");
  grass.addColorStop(.55, "#4c813f");
  grass.addColorStop(1, "#275a35");
  ctx.fillStyle = grass;
  ctx.fillRect(0, 270, W, H - 270);

  // Sunlit meadow patches
  ellipse(125, 357, 126, 26, "#a8b85e", .22);
  ellipse(362, 340, 150, 29, "#c3bf70", .17);
  ellipse(276, 463, 185, 45, "#315f37", .3);

  // Grass blades
  for (let i = 0; i < 250; i++) {
    const x = rand() * W, y = 295 + rand() * 220;
    const h = 5 + rand() * 22;
    ctx.beginPath();
    ctx.moveTo(x, y + 5);
    ctx.quadraticCurveTo(x + (rand() - .5) * 7, y - h * .5, x + (rand() - .5) * 10, y - h);
    ctx.strokeStyle = pick(["#6f9c48", "#83a954", "#3e743d", "#a0ad59", "#356a3a"]);
    ctx.globalAlpha = .55 + rand() * .35;
    ctx.lineWidth = .65 + rand() * .7;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Small background flowers
  for (let i = 0; i < 75; i++) {
    const x = rand() * W, y = 286 + rand() * 115;
    const s = .22 + rand() * .38;
    const colors = ["#e8d5b0", "#e6a3ad", "#d6c3ed", "#f0d47d", "#b9d8dd"];
    flower(x, y, s, pick(colors), "#d89d4b", pick([0, 1, 2]));
  }

  // Larger foreground flowers and poppies
  const foreground = [
    [40, 420, 1.4, 1], [82, 374, 1.15, 0], [122, 467, 1.45, 1],
    [166, 393, 1.25, 0], [211, 449, 1.2, 1], [257, 366, 1.12, 2],
    [298, 470, 1.5, 0], [340, 405, 1.28, 1], [386, 455, 1.25, 2],
    [429, 370, 1.1, 0], [474, 433, 1.42, 1], [500, 337, .9, 0]
  ];
  const petalSets = [
    ["#f2b3b9", "#e995a4"], ["#f7d36d", "#ffe2a0"], ["#e9d3f1", "#c49ed7"],
    ["#f5f0cf", "#e9e2a8"], ["#d9e9df", "#a5d2cc"]
  ];
  for (const f of foreground) {
    const set = petalSets[Math.floor(rand() * petalSets.length)];
    flower(f[0], f[1], f[2], set[f[3] % 2], "#d49a42", f[3]);
    if (f[3] === 1 && rand() > .25) poppy(f[0] + (rand() - .5) * 8, f[1], f[2] * .9);
  }

  // Tiny scattered blooms
  for (let i = 0; i < 45; i++) {
    const x = rand() * W, y = 385 + rand() * 120;
    ellipse(x, y, 1.5 + rand() * 2.2, 1.3 + rand() * 1.8,
      pick(["#f4d98b", "#f3a8a6", "#d6d1ef", "#f8eee0"]), .8, rand() * Math.PI);
  }

  // Butterflies, layered in depth
  const butterflies = [
    [92, 176, 1.02, -.55, "#e7a64f", "#8b5637", 1.3],
    [205, 111, .78, .72, "#c98cdd", "#765092", 3.2],
    [330, 151, 1.18, -.16, "#ef7659", "#9d4038", 2.1],
    [439, 243, .68, .32, "#9fd7e7", "#477da0", 4.4],
    [283, 266, .56, -.75, "#f4d36d", "#9b7736", 5.8],
    [157, 245, .45, .22, "#f2eee0", "#c0a879", .4],
    [372, 90, .48, -.3, "#f5b76b", "#bd6c3b", 2.8],
    [53, 280, .38, .7, "#c5dced", "#6c8aa0", 1.7]
  ];
  for (const b of butterflies) butterfly(...b);

  // Fine floating pollen
  for (let i = 0; i < 32; i++) {
    const x = rand() * W, y = 90 + rand() * 330;
    ellipse(x, y, .7 + rand() * .8, .7 + rand() * .8, "#fff2b0", .35);
  }

  // Gentle foreground vignette
  const vignette = ctx.createRadialGradient(256, 245, 170, 256, 256, 370);
  vignette.addColorStop(0, "rgba(20,50,25,0)");
  vignette.addColorStop(1, "rgba(22,54,31,.2)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // subtle paper/grain texture
  for (let i = 0; i < 9000; i++) {
    const x = rand() * W, y = rand() * H;
    ctx.fillStyle = rand() > .5 ? "rgba(255,255,255,.018)" : "rgba(0,0,0,.012)";
    ctx.fillRect(x, y, .7, .7);
  }

  return canvas;
}