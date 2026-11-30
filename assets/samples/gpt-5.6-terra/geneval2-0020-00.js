async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.background = "#17232d";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 746291;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  function pathUmbrella(x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x - r, y + 37);
    ctx.bezierCurveTo(x - r + 2, y - 8, x - r * 0.56, y - r * 0.87, x, y - r);
    ctx.bezierCurveTo(x + r * 0.56, y - r * 0.87, x + r - 2, y - 8, x + r, y + 37);
    ctx.bezierCurveTo(x + r * 0.75, y + 31, x + r * 0.55, y + 51, x + r * 0.31, y + 39);
    ctx.bezierCurveTo(x + r * 0.14, y + 60, x - r * 0.13, y + 60, x - r * 0.30, y + 39);
    ctx.bezierCurveTo(x - r * 0.53, y + 53, x - r * 0.77, y + 31, x - r, y + 37);
    ctx.closePath();
  }

  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#34434a");
  bg.addColorStop(0.48, "#1f2d35");
  bg.addColorStop(1, "#121d25");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 2800; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const a = 0.015 + rand() * 0.07;
    const s = 1 + rand() * 2.5;
    ctx.fillStyle = rand() > 0.48
      ? `rgba(171,203,208,${a})`
      : `rgba(4,12,17,${a})`;
    ctx.fillRect(x, y, s, s);
  }

  for (let i = 0; i < 145; i++) {
    const x = rand() * 530 - 10;
    const y = rand() * 512;
    const len = 7 + rand() * 20;
    ctx.strokeStyle = `rgba(199,225,234,${0.025 + rand() * 0.08})`;
    ctx.lineWidth = 0.45 + rand() * 0.65;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - len * 0.18, y + len);
    ctx.stroke();
  }

  const puddles = [
    [76, 83, 103, 14], [327, 63, 130, 17], [89, 226, 116, 18],
    [354, 251, 135, 20], [150, 443, 155, 21], [381, 441, 120, 18]
  ];
  puddles.forEach(([x, y, w, h]) => {
    const g = ctx.createRadialGradient(x + w / 2, y + h / 2, 2, x + w / 2, y + h / 2, w / 2);
    g.addColorStop(0, "rgba(115,154,165,.20)");
    g.addColorStop(1, "rgba(65,95,105,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, -0.1, 0, Math.PI * 2);
    ctx.fill();
  });

  function umbrella(x, y, r, hue, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    ctx.save();
    ctx.translate(7, 16);
    ctx.scale(1, 0.34);
    const shadow = ctx.createRadialGradient(0, 0, 5, 0, 0, r * 1.22);
    shadow.addColorStop(0, "rgba(0,4,8,.54)");
    shadow.addColorStop(0.65, "rgba(1,7,10,.22)");
    shadow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(0, 18);
    ctx.strokeStyle = "rgba(11,21,27,.9)";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.lineTo(0, r * 0.98);
    ctx.bezierCurveTo(0, r * 1.19, 16, r * 1.18, 15, r * 1.01);
    ctx.stroke();
    ctx.strokeStyle = "rgba(132,164,176,.28)";
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(1, 5);
    ctx.lineTo(1, r * 0.95);
    ctx.stroke();
    ctx.restore();

    pathUmbrella(0, 0, r);
    const canopy = ctx.createLinearGradient(-r * .45, -r, r * .65, r * .7);
    canopy.addColorStop(0, `hsl(${hue}, 70%, 54%)`);
    canopy.addColorStop(0.29, `hsl(${hue + 3}, 77%, 41%)`);
    canopy.addColorStop(0.72, `hsl(${hue + 5}, 76%, 28%)`);
    canopy.addColorStop(1, `hsl(${hue + 7}, 65%, 21%)`);
    ctx.fillStyle = canopy;
    ctx.fill();

    ctx.save();
    pathUmbrella(0, 0, r);
    ctx.clip();

    const panels = [-.75, -.38, 0, .38, .75];
    panels.forEach((p, i) => {
      ctx.beginPath();
      ctx.moveTo(0, -r * .89);
      ctx.quadraticCurveTo(p * r * .48, -r * .34, p * r, 38);
      ctx.strokeStyle = i % 2 ? "rgba(8,28,62,.35)" : "rgba(167,225,255,.14)";
      ctx.lineWidth = i === 2 ? 1.5 : 1;
      ctx.stroke();
    });

    const shine = ctx.createRadialGradient(-r * .32, -r * .58, 1, -r * .2, -r * .35, r * .95);
    shine.addColorStop(0, "rgba(205,245,255,.32)");
    shine.addColorStop(.22, "rgba(129,211,255,.11)");
    shine.addColorStop(1, "rgba(75,157,231,0)");
    ctx.fillStyle = shine;
    ctx.fillRect(-r, -r - 5, r * 2, r * 1.7);

    for (let i = 0; i < 56; i++) {
      const px = (rand() * 2 - 1) * r;
      const py = -r + rand() * (r + 43);
      if (px * px / (r * r) + Math.pow((py + r) / (r * 1.34), 2) < 1.03) {
        ctx.fillStyle = `rgba(211,244,255,${0.08 + rand() * .24})`;
        ctx.beginPath();
        ctx.ellipse(px, py, 0.45 + rand(), 0.7 + rand() * 1.7, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    pathUmbrella(0, 0, r);
    ctx.strokeStyle = "rgba(6,21,45,.74)";
    ctx.lineWidth = 1.25;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-r + 4, 36);
    ctx.bezierCurveTo(-r * .58, 31, -r * .48, 47, -r * .30, 39);
    ctx.bezierCurveTo(-r * .10, 54, r * .12, 54, r * .30, 39);
    ctx.bezierCurveTo(r * .48, 47, r * .62, 31, r - 4, 36);
    ctx.strokeStyle = "rgba(169,228,255,.25)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.restore();
  }

  const umbrellas = [
    [91, 121, 59, 208, -0.12],
    [248, 94, 65, 213, 0.06],
    [411, 132, 61, 205, -0.09],
    [142, 273, 67, 211, 0.05],
    [310, 258, 69, 207, -0.06],
    [438, 350, 64, 215, 0.10],
    [215, 412, 72, 204, -0.04]
  ];

  umbrellas.forEach(u => umbrella(...u));

  ctx.fillStyle = "rgba(221,239,243,.13)";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 90; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    ctx.strokeStyle = `rgba(219,240,248,${0.08 + rand() * .12})`;
    ctx.lineWidth = 0.5 + rand() * .65;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 3 - rand() * 4, y + 13 + rand() * 13);
    ctx.stroke();
  }
}