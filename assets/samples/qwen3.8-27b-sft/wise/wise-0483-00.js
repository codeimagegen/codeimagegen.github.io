async function render(stage) {
  const W = 1024, H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let seed = 913742;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  function gradient(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  }

  ctx.fillStyle = gradient(0, 0, 0, H, [
    [0, "#91a1aa"],
    [0.18, "#b8b8ab"],
    [0.36, "#d4b37d"],
    [0.54, "#aa834c"],
    [1, "#5c391d"]
  ]);
  ctx.fillRect(0, 0, W, H);

  const haze = ctx.createRadialGradient(570, 285, 20, 570, 285, 600);
  haze.addColorStop(0, "rgba(255,238,196,.56)");
  haze.addColorStop(.38, "rgba(234,204,154,.17)");
  haze.addColorStop(1, "rgba(118,111,102,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, W, 760);

  ctx.fillStyle = gradient(0, 215, 0, 440, [
    [0, "rgba(76,79,67,.12)"],
    [.45, "rgba(62,61,46,.46)"],
    [1, "rgba(77,52,27,.16)"]
  ]);
  ctx.fillRect(0, 205, W, 270);

  for (let i = 0; i < 700; i++) {
    const x = rnd() * W;
    const y = 235 + rnd() * 170;
    const r = 2 + rnd() * 13;
    ctx.fillStyle = `rgba(${55 + rnd()*55|0},${54 + rnd()*40|0},${34 + rnd()*25|0},${.035 + rnd()*.1})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r * (1.3 + rnd()), r * .36, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const horizon = 442;
  for (let i = 0; i < 170; i++) {
    const x = rnd() * W;
    const y = horizon - rnd() * 18;
    const h = 8 + rnd() * 42;
    ctx.strokeStyle = `rgba(73,58,31,${.22 + rnd()*.35})`;
    ctx.lineWidth = .7 + rnd() * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y + 8);
    ctx.quadraticCurveTo(x + (rnd()-.5)*9, y - h*.35, x + (rnd()-.5)*8, y - h);
    ctx.stroke();
  }

  const path = ctx.createLinearGradient(530, 365, 555, H);
  path.addColorStop(0, "rgba(211,167,92,.3)");
  path.addColorStop(1, "rgba(103,56,24,.52)");
  ctx.fillStyle = path;
  ctx.beginPath();
  ctx.moveTo(537, horizon - 15);
  ctx.lineTo(584, horizon - 15);
  ctx.lineTo(840, H);
  ctx.lineTo(208, H);
  ctx.closePath();
  ctx.fill();

  for (let y = horizon - 20; y < H; y += 7) {
    const t = (y - horizon) / (H - horizon);
    const alpha = .025 + t * .11;
    const left = 534 - t * 328;
    const right = 579 + t * 270;
    ctx.strokeStyle = `rgba(134,91,42,${alpha})`;
    ctx.lineWidth = 1 + t * 2.5;
    ctx.beginPath();
    ctx.moveTo(538 + Math.sin(y*.041)*2, horizon);
    ctx.lineTo(left + rnd()*30, y);
    ctx.moveTo(578 + Math.sin(y*.037)*2, horizon);
    ctx.lineTo(right - rnd()*30, y);
    ctx.stroke();
  }

  function stalk(x, baseY, topY, lean, color, alpha, head) {
    const bend = lean * .28;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(.75, (H - baseY) / 310 + .45);
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + bend, (baseY + topY) * .56, x + lean, topY);
    ctx.stroke();

    const hx = x + lean, hy = topY;
    if (head) {
      ctx.lineCap = "round";
      ctx.lineWidth *= 1.1;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx + lean * .18, hy - Math.max(12, topY-baseY < 120 ? 22 : 35));
      ctx.stroke();

      const grains = Math.max(2, Math.min(7, Math.floor((baseY-topY)/24)));
      for (let j = 1; j < grains; j++) {
        const yy = hy - j * Math.max(4, (baseY-topY) / (grains + 2));
        const side = j % 2 ? -1 : 1;
        const spread = Math.max(2.5, (baseY-topY) / 34);
        ctx.beginPath();
        ctx.moveTo(hx + lean*.12, yy + 3);
        ctx.lineTo(hx + side * spread, yy - 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  for (let layer = 0; layer < 5; layer++) {
    const minBase = 480 + layer * 100;
    const maxBase = 1030;
    const count = 115 + layer * 68;
    for (let i = 0; i < count; i++) {
      const x = rnd() * W;
      const y = minBase + rnd() * Math.max(18, maxBase - minBase);
      const size = .38 + ((y - 420) / 600) * 1.25 + rnd() * .3;
      const h = (30 + rnd()*105) * size;
      const top = y - h;
      const lean = (rnd() - .52) * (18 + size*22);
      const palette = [
        "#4f3218", "#67431d", "#81582a", "#9b7136", "#b18a48",
        "#765226", "#583b1e", "#bd9450", "#80602e"
      ];
      stalk(
        x, y, top, lean,
        palette[(rnd()*palette.length)|0],
        .18 + (y / H)*.55,
        true
      );
    }
  }

  for (let i = 0; i < 340; i++) {
    const x = rnd() * W;
    const y = 510 + rnd() * 515;
    const len = 12 + rnd()*84;
    ctx.strokeStyle = `rgba(${82+rnd()*68|0},${55+rnd()*45|0},${19+rnd()*26|0},${.18+rnd()*.28})`;
    ctx.lineWidth = .8 + rnd()*2.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rnd()-.5)*20, y - len*.45, x + (rnd()-.5)*34, y-len);
    ctx.stroke();
  }

  ctx.fillStyle = gradient(0, 0, W, H, [
    [0, "rgba(24,24,23,.14)"],
    [.22, "rgba(255,255,255,0)"],
    [.75, "rgba(255,255,255,0)"],
    [1, "rgba(22,13,7,.24)"]
  ]);
  ctx.fillRect(0, 0, W, H);

  const vignette = ctx.createRadialGradient(512, 480, 330, 512, 512, 770);
  vignette.addColorStop(.52, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(25,15,7,.32)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "rgba(255,238,204,.055)";
  ctx.fillRect(0, 0, W, H);
}