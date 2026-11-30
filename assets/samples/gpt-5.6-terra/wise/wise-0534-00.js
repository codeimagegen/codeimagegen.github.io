async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "width:100%;height:100%;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const W = 512, H = 512;

  let seed = 94821;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  function grad(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // Sky
  ctx.fillStyle = grad(0, 0, 0, 264, [
    [0, "#7899ad"], [0.42, "#afbfbd"], [0.72, "#e8cba5"], [1, "#e9b977"]
  ]);
  ctx.fillRect(0, 0, W, 270);

  // Soft clouds
  ctx.save();
  ctx.globalAlpha = 0.20;
  for (let i = 0; i < 16; i++) {
    const x = rnd() * 570 - 30;
    const y = 22 + rnd() * 126;
    const w = 45 + rnd() * 120;
    ctx.fillStyle = i % 2 ? "#f5e6cf" : "#dbe4e2";
    for (let k = 0; k < 6; k++) {
      ellipse(x + k * w / 7, y + Math.sin(k) * 5, w / 5, 8 + rnd() * 10, ctx.fillStyle);
    }
  }
  ctx.restore();

  // Distant treeline
  ctx.fillStyle = "#586943";
  ctx.beginPath();
  ctx.moveTo(0, 225);
  for (let x = -8; x <= W + 10; x += 7) {
    const h = 14 + rnd() * 30;
    ctx.lineTo(x, 232 - h);
    ctx.lineTo(x + 4, 235 - h * 0.48);
  }
  ctx.lineTo(W, 263); ctx.lineTo(0, 263); ctx.closePath(); ctx.fill();

  ctx.fillStyle = "#354b30";
  ctx.beginPath();
  ctx.moveTo(0, 242);
  for (let x = 0; x <= W; x += 5) {
    const h = 6 + rnd() * 18;
    ctx.lineTo(x, 244 - h);
    ctx.lineTo(x + 3, 246 - h * 0.35);
  }
  ctx.lineTo(W, 268); ctx.lineTo(0, 268); ctx.closePath(); ctx.fill();

  // Golden field base
  ctx.fillStyle = grad(0, 245, 0, H, [
    [0, "#ad8d40"], [0.25, "#9a792c"], [1, "#5c3e1e"]
  ]);
  ctx.fillRect(0, 249, W, H - 249);

  // Furrow lines converging at horizon
  const vanX = 268, vanY = 249;
  for (let i = -8; i <= 8; i++) {
    const bx = i * 58 + 255;
    ctx.beginPath();
    ctx.moveTo(vanX + i * 3, vanY);
    ctx.lineTo(bx, H);
    ctx.lineWidth = 2 + Math.abs(i) * 0.55;
    ctx.strokeStyle = i % 2 ? "rgba(61,42,22,.55)" : "rgba(206,157,62,.25)";
    ctx.stroke();
  }

  // Grass / stubble
  for (let i = 0; i < 1450; i++) {
    const y = 252 + rnd() * 260;
    const perspective = (y - 250) / 262;
    const x = rnd() * W;
    const len = 1 + perspective * (4 + rnd() * 8);
    const color = rnd() < .42 ? "#d1a54f" : rnd() < .68 ? "#6d4b22" : "#8e6b2c";
    ctx.strokeStyle = color;
    ctx.globalAlpha = .25 + perspective * .47;
    ctx.lineWidth = .35 + perspective * .85;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - .5) * len * 1.3, y - len);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  function pumpkin(x, y, r, hue) {
    const squash = 0.62;
    const h = r * squash;
    ctx.save();

    // Ground shadow
    ctx.fillStyle = "rgba(37,24,12,.42)";
    ellipse(x + r * .14, y + h * .72, r * 1.12, r * .22, "rgba(37,24,12,.42)");

    // Pumpkin silhouette
    const body = ctx.createRadialGradient(x - r * .28, y - h * .37, r * .08, x, y, r * 1.18);
    body.addColorStop(0, "#ffcb54");
    body.addColorStop(.3, hue === "pale" ? "#f1a832" : "#ec761b");
    body.addColorStop(.72, hue === "pale" ? "#c7721f" : "#bd4613");
    body.addColorStop(1, "#703016");
    ellipse(x, y, r, h, body);

    // Ribs
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, r, h, 0, 0, Math.PI * 2);
    ctx.clip();
    const ribSets = [-.66, -.34, .34, .66];
    ribSets.forEach((off, idx) => {
      ctx.beginPath();
      ctx.strokeStyle = idx < 2 ? "rgba(104,40,14,.30)" : "rgba(96,36,12,.36)";
      ctx.lineWidth = Math.max(0.7, r * .085);
      ctx.ellipse(x + off * r * .48, y, r * (.49 - Math.abs(off)*.1), h * .98, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();

    // Highlight
    ctx.globalAlpha = .35;
    ellipse(x - r * .3, y - h * .31, r * .17, h * .28, "#ffd568");
    ctx.globalAlpha = 1;

    // Stem
    ctx.fillStyle = "#4d4a24";
    ctx.beginPath();
    ctx.moveTo(x - r * .14, y - h * .79);
    ctx.quadraticCurveTo(x - r * .10, y - h * 1.13, x + r * .07, y - h * 1.08);
    ctx.lineTo(x + r * .20, y - h * .72);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#2e351d";
    ctx.lineWidth = Math.max(1, r * .045);
    ctx.stroke();

    ctx.restore();
  }

  // Far pumpkins
  const far = [];
  for (let i = 0; i < 54; i++) {
    const y = 266 + rnd() * 115;
    far.push({ x: rnd() * 530 - 9, y, r: 2 + ((y - 266) / 115) * 8 + rnd() * 2 });
  }
  far.sort((a, b) => a.y - b.y).forEach(p => pumpkin(p.x, p.y, p.r, rnd() < .22 ? "pale" : "orange"));

  // Midground vines
  ctx.strokeStyle = "rgba(48,69,28,.62)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 35; i++) {
    const x = rnd() * W, y = 326 + rnd() * 130;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 15, y - 11, x - 13, y - 22, x + 28, y - 29);
    ctx.stroke();
    ellipse(x + 20, y - 20, 5 + rnd()*4, 2.5 + rnd()*2, "#556b2e");
  }

  // Larger foreground pumpkins
  const foreground = [
    [56, 426, 34, "orange"], [143, 389, 25, "pale"], [237, 445, 46, "orange"],
    [364, 404, 34, "orange"], [454, 448, 48, "pale"], [479, 347, 19, "orange"],
    [320, 332, 16, "pale"], [93, 330, 13, "orange"], [24, 485, 43, "orange"],
    [162, 493, 38, "pale"], [333, 492, 43, "orange"]
  ];
  foreground.sort((a,b) => a[1]-b[1]).forEach(p => pumpkin(...p));

  // Foreground leafy vines
  ctx.strokeStyle = "#344b25";
  ctx.lineCap = "round";
  for (let i = 0; i < 12; i++) {
    const x = rnd() * 520, y = 448 + rnd() * 70;
    ctx.lineWidth = 2 + rnd() * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 26, y - 26, x - 18, y - 42, x + 49, y - 58);
    ctx.stroke();
    for (let j = 0; j < 3; j++) {
      const lx = x + 13 + j * 14, ly = y - 15 - j * 13;
      ctx.fillStyle = j % 2 ? "#52692b" : "#3f5828";
      ctx.beginPath();
      ctx.ellipse(lx, ly, 8, 4, (j - 1) * .7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Warm sunset glaze
  ctx.fillStyle = "rgba(235,154,54,.09)";
  ctx.fillRect(0, 0, W, H);

  // Fine film grain
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - .5) * 8;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i+1] = Math.max(0, Math.min(255, d[i+1] + n));
    d[i+2] = Math.max(0, Math.min(255, d[i+2] + n));
  }
  ctx.putImageData(img, 0, 0);
}