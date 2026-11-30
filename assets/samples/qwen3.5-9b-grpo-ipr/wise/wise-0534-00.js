async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#8d6b3d";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const S = 2;
  ctx.scale(S, S);

  let seed = 94821;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const W = 512, H = 512;

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function path(points, fill, stroke, width = 1) {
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

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, "#8099a0");
  sky.addColorStop(0.48, "#b8aa91");
  sky.addColorStop(1, "#d2a768");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  ctx.save();
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 14; i++) {
    const x = rand() * 560 - 25;
    const y = 35 + rand() * 110;
    ellipse(x, y, 45 + rand() * 45, 8 + rand() * 12, "#f3eee0");
  }
  ctx.restore();

  // Sun glow
  const sun = ctx.createRadialGradient(386, 88, 3, 386, 88, 92);
  sun.addColorStop(0, "rgba(255,235,166,.9)");
  sun.addColorStop(0.3, "rgba(255,213,125,.28)");
  sun.addColorStop(1, "rgba(255,190,90,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(290, 0, 200, 190);

  // Distant hills
  path([
    [0, 250], [0, 215], [58, 190], [112, 211], [169, 179],
    [228, 207], [288, 180], [355, 207], [414, 172], [512, 204],
    [512, 290]
  ], "#78845f");

  path([
    [0, 270], [70, 235], [137, 246], [206, 216], [283, 249],
    [354, 218], [431, 239], [512, 216], [512, 310]
  ], "#687554");

  // Tree line
  for (let i = -5; i < 50; i++) {
    const x = i * 14 + rand() * 8;
    const h = 42 + rand() * 54;
    const y = 278 - h * 0.25;
    const trunk = "#493b2c";
    ctx.strokeStyle = trunk;
    ctx.lineWidth = 2 + rand() * 2;
    ctx.beginPath();
    ctx.moveTo(x, y + h * .55);
    ctx.lineTo(x + (rand() - .5) * 8, y + h);
    ctx.stroke();

    for (let j = 0; j < 5; j++) {
      const a = -1.1 + j * .62 + (rand() - .5) * .35;
      const l = 20 + rand() * 25;
      ctx.strokeStyle = j % 2 ? "#4d5d38" : "#657144";
      ctx.lineWidth = 5 + rand() * 4;
      ctx.beginPath();
      ctx.moveTo(x, y + h * .58);
      ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l - 18);
      ctx.stroke();
    }
  }

  // Ground
  const ground = ctx.createLinearGradient(0, 275, 0, 512);
  ground.addColorStop(0, "#89683d");
  ground.addColorStop(0.35, "#8b6436");
  ground.addColorStop(1, "#573b25");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 270, W, 242);

  // Distant path
  const pathGrad = ctx.createLinearGradient(256, 280, 256, 512);
  pathGrad.addColorStop(0, "rgba(190,145,87,.2)");
  pathGrad.addColorStop(1, "rgba(190,145,87,.75)");
  path([[239, 270], [275, 270], [329, 512], [171, 512]], pathGrad);

  // Fine grass texture
  for (let i = 0; i < 750; i++) {
    const x = rand() * W;
    const y = 275 + rand() * 237;
    const len = 2 + rand() * 7;
    ctx.strokeStyle = rand() > .55 ? "rgba(35,43,25,.38)" : "rgba(188,139,70,.3)";
    ctx.lineWidth = .5 + rand() * 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - .5) * 3, y - len);
    ctx.stroke();
  }

  function leaf(x, y, size, color, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(size * .55, -size * .72, size * 1.2, -size * .28, size, 0);
    ctx.bezierCurveTo(size * .78, size * .48, size * .22, size * .44, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  // Background pumpkins
  for (let i = 0; i < 26; i++) {
    const x = 15 + rand() * 480;
    const y = 286 + rand() * 65;
    const s = 7 + rand() * 9;
    ellipse(x + 3, y + s * .72, s * 1.25, s * .3, "rgba(30,25,15,.28)");
    ellipse(x, y, s, s * .76, ["#a74d18", "#bd611e", "#8d3d16"][i % 3]);
    ctx.strokeStyle = "rgba(65,34,13,.45)";
    ctx.lineWidth = 1;
    for (let k = -1; k <= 1; k++) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + k * s * .48, y + s * .62);
      ctx.stroke();
    }
  }

  // Main pumpkin drawing
  function pumpkin(x, y, r, color, rotation = 0, shadow = true) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    if (shadow) {
      ellipse(5, r * .76, r * 1.15, r * .22, "rgba(25,18,10,.42)");
    }

    const g = ctx.createRadialGradient(-r * .38, -r * .48, r * .1, 0, 0, r * 1.2);
    g.addColorStop(0, "#ee8d28");
    g.addColorStop(.38, color);
    g.addColorStop(.82, "#913b16");
    g.addColorStop(1, "#632a16");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -r * .9);
    ctx.bezierCurveTo(r * .72, -r * .95, r * 1.08, -r * .42, r * 1.02, .08 * r);
    ctx.bezierCurveTo(r * .94, r * .64, r * .45, r * .92, 0, r * .94);
    ctx.bezierCurveTo(-r * .55, r * .93, -r * .99, r * .55, -r * 1.02, -.04 * r);
    ctx.bezierCurveTo(-r * 1.08, -r * .58, -r * .62, -r * .9, 0, -r * .9);
    ctx.closePath();
    ctx.fill();

    // Pumpkin lobes
    ctx.strokeStyle = "rgba(67,27,12,.52)";
    ctx.lineWidth = Math.max(1.2, r * .055);
    ctx.lineCap = "round";
    for (let k = -1; k <= 1; k++) {
      ctx.beginPath();
      ctx.moveTo(k * r * .31, -r * .76);
      ctx.bezierCurveTo(k * r * .42, -r * .2, k * r * .32, r * .53, k * r * .18, r * .83);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255,174,64,.24)";
    ctx.lineWidth = r * .035;
    ctx.beginPath();
    ctx.moveTo(-r * .58, -r * .5);
    ctx.bezierCurveTo(-r * .74, -r * .15, -r * .68, r * .32, -r * .42, r * .62);
    ctx.stroke();

    // Stem
    ctx.strokeStyle = "#4f351b";
    ctx.lineWidth = Math.max(3, r * .085);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, -r * .8);
    ctx.quadraticCurveTo(r * .03, -r * 1.13, r * .18, -r * 1.25);
    ctx.stroke();

    ctx.fillStyle = "#5e4921";
    ctx.beginPath();
    ctx.ellipse(r * .2, -r * 1.13, r * .24, r * .09, -.35, 0, Math.PI * 2);
    ctx.fill();

    // Highlight
    ellipse(-r * .38, -r * .42, r * .16, r * .27, "rgba(255,205,91,.24)", .65);
    ctx.restore();
  }

  // Rear pumpkins
  pumpkin(57, 374, 31, "#a84d19", -.12);
  pumpkin(126, 348, 28, "#c15a1d", .08);
  pumpkin(205, 382, 35, "#9f3e17", -.1);
  pumpkin(290, 345, 31, "#bf5a1c", .08);
  pumpkin(367, 384, 38, "#a94717", -.08);
  pumpkin(449, 351, 28, "#c3661e", .1);

  // Main pumpkin in foreground
  pumpkin(270, 426, 72, "#a94417", -.035);

  // Large pumpkin left
  pumpkin(116, 449, 49, "#bf551b", -.12);

  // Scattered leaves
  const leafColors = ["#7b351b", "#9c481d", "#c26d25", "#5b4221", "#a87627"];
  for (let i = 0; i < 90; i++) {
    const x = rand() * W;
    const y = 340 + rand() * 168;
    const s = 2 + rand() * 5;
    leaf(x, y, s, leafColors[i % leafColors.length], rand() * Math.PI);
  }

  // Foreground grasses
  for (let i = 0; i < 145; i++) {
    const x = rand() * W;
    const y = 440 + rand() * 72;
    ctx.strokeStyle = rand() > .5 ? "#503a22" : "#9a6a31";
    ctx.lineWidth = .7 + rand() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y + 10);
    ctx.quadraticCurveTo(x + (rand() - .5) * 10, y - 5, x + (rand() - .5) * 15, y - 16 - rand() * 12);
    ctx.stroke();
  }

  // Atmospheric vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 260, 360);
  vignette.addColorStop(0, "rgba(20,15,8,0)");
  vignette.addColorStop(.72, "rgba(20,15,8,.08)");
  vignette.addColorStop(1, "rgba(15,12,8,.48)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // Warm film-like light
  ctx.fillStyle = "rgba(238,166,65,.035)";
  ctx.fillRect(0, 0, W, H);
}