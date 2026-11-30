async function render(stage) {
  const W = 1024, H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const rand = (() => {
    let s = 918273;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  })();

  const lerp = (a, b, t) => a + (b - a) * t;

  function line(x1, y1, x2, y2, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function quad(x1, y1, cx, cy, x2, y2, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  const sky = ctx.createLinearGradient(0, 0, 0, 560);
  sky.addColorStop(0, "#a9afb0");
  sky.addColorStop(.26, "#b8b7ae");
  sky.addColorStop(.64, "#c4b9a2");
  sky.addColorStop(1, "#aa9678");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 580);

  for (let i = 0; i < 100; i++) {
    const y = rand() * 520;
    const h = 6 + rand() * 34;
    const x = -100 + rand() * 1120;
    const w = 180 + rand() * 620;
    const g = ctx.createLinearGradient(x, y, x + w, y);
    const c = rand() > .5 ? "rgba(240,237,225," : "rgba(112,119,118,";
    g.addColorStop(0, c + "0)");
    g.addColorStop(.5, c + (0.018 + rand() * .04) + ")");
    g.addColorStop(1, c + "0)");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }

  const glow = ctx.createRadialGradient(670, 300, 10, 670, 300, 500);
  glow.addColorStop(0, "rgba(244,232,197,.22)");
  glow.addColorStop(.55, "rgba(240,216,175,.07)");
  glow.addColorStop(1, "rgba(240,216,175,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 590);

  ctx.fillStyle = "#706d59";
  ctx.beginPath();
  ctx.moveTo(0, 542);
  for (let x = 0; x <= W; x += 13) {
    const y = 523 + Math.sin(x * .019) * 10 + rand() * 19;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, 590);
  ctx.lineTo(0, 590);
  ctx.fill();

  for (let i = 0; i < 115; i++) {
    const x = rand() * W;
    const base = 533 + rand() * 28;
    const hh = 10 + rand() * 48;
    ctx.fillStyle = `rgba(${54 + rand() * 35},${58 + rand() * 40},${42 + rand() * 24},${.35 + rand() * .42})`;
    ctx.beginPath();
    ctx.ellipse(x, base - hh * .52, 9 + rand() * 22, hh * .75, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const land = ctx.createLinearGradient(0, 530, 0, H);
  land.addColorStop(0, "#8c7b51");
  land.addColorStop(.22, "#9e8758");
  land.addColorStop(.55, "#80663d");
  land.addColorStop(1, "#49391f");
  ctx.fillStyle = land;
  ctx.fillRect(0, 535, W, H - 535);

  for (let i = 0; i < 1800; i++) {
    const y = 548 + Math.pow(rand(), .58) * 480;
    const t = (y - 540) / 484;
    const x = rand() * W;
    const len = lerp(4, 38, t) * (0.55 + rand());
    const col = rand() > .55 ? "#b59a61" : rand() > .4 ? "#725c34" : "#d1b878";
    line(x, y, x + (rand() - .5) * len * 1.5, y - len, col, lerp(.35, 2.2, t), .15 + t * .35);
  }

  for (let i = 0; i < 105; i++) {
    const x = 512 + (rand() - .5) * (30 + rand() * 920);
    const topY = 550 + rand() * 90;
    const bottomX = x + (x - 512) * (1.2 + rand() * .7);
    const bottomY = 1010 + rand() * 70;
    quad(x, topY, lerp(x, bottomX, .55) + (rand() - .5) * 55, 730, bottomX, bottomY,
      rand() > .55 ? "rgba(68,50,26,.26)" : "rgba(181,146,82,.23)", 1 + rand() * 2);
  }

  function wheat(x, baseY, h, sway, scale, opacity) {
    const topY = baseY - h;
    const bendX = x + sway;
    const stem = rand() > .5 ? "#72552d" : "#9c7b43";
    quad(x, baseY, x + sway * .12, baseY - h * .42, bendX, topY + h * .11, stem, Math.max(1, scale * 1.25), opacity);

    if (rand() < .75) {
      const leafY = baseY - h * (.22 + rand() * .35);
      quad(x + sway * .12, leafY, x - 20 * scale, leafY - 12 * scale, x - (16 + rand() * 20) * scale, leafY - (3 + rand() * 10) * scale,
        "#87703e", Math.max(.7, scale), opacity * .78);
    }
    if (rand() < .68) {
      const leafY = baseY - h * (.2 + rand() * .38);
      quad(x + sway * .1, leafY, x + 18 * scale, leafY - 16 * scale, x + (17 + rand() * 22) * scale, leafY - 11 * scale,
        "#a68c4e", Math.max(.7, scale), opacity * .72);
    }

    const headY = topY;
    const headH = Math.max(15, h * .23);
    const headW = Math.max(3, scale * 3.2);
    const angle = sway / Math.max(h, 1);

    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(bendX, headY + headH * .45);
    ctx.rotate(angle * .7);

    for (let j = 0; j < 8; j++) {
      const yy = -headH * .45 + j * headH / 8;
      const width = headW * (0.62 + Math.sin(j / 8 * Math.PI) * .75);
      ctx.fillStyle = j % 3 === 0 ? "#d2b36d" : j % 3 === 1 ? "#aa8447" : "#c49d58";
      ctx.beginPath();
      ctx.ellipse((j % 2 ? 1 : -1) * width * .14, yy, width, Math.max(2.5, scale * 1.8), .25, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(91,65,30,.72)";
      ctx.lineWidth = Math.max(.5, scale * .35);
      ctx.beginPath();
      ctx.moveTo(width * .35, yy);
      ctx.lineTo(width * 1.22, yy - 6 * scale);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-width * .35, yy);
      ctx.lineTo(-width * 1.13, yy - 5 * scale);
      ctx.stroke();
    }
    ctx.restore();
  }

  for (let i = 0; i < 580; i++) {
    const y = 570 + Math.pow(rand(), .9) * 390;
    const t = (y - 570) / 390;
    const x = rand() * W;
    const h = lerp(28, 245, t) * (.72 + rand() * .65);
    wheat(x, y + h * .33, h, (rand() - .5) * (6 + 55 * t), lerp(.6, 2.7, t), .42 + t * .48);
  }

  for (let i = 0; i < 250; i++) {
    const x = rand() * W;
    const y = 770 + rand() * 290;
    const h = 90 + rand() * 230;
    wheat(x, y + 55, h, (rand() - .5) * 42, 2.1 + rand() * 2.5, .62 + rand() * .34);
  }

  const shade = ctx.createLinearGradient(0, 660, 0, 1024);
  shade.addColorStop(0, "rgba(43,31,15,0)");
  shade.addColorStop(1, "rgba(30,22,13,.27)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 600, W, 424);

  const vignette = ctx.createRadialGradient(512, 470, 300, 512, 500, 830);
  vignette.addColorStop(.55, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(32,26,19,.25)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}