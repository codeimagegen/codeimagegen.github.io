async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  const water = ctx.createLinearGradient(0, 0, 0, H);
  water.addColorStop(0, "#48bfe0");
  water.addColorStop(0.42, "#159bc8");
  water.addColorStop(1, "#05749e");
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(250, 180, 20, 250, 230, 360);
  glow.addColorStop(0, "rgba(183,244,247,.42)");
  glow.addColorStop(0.45, "rgba(78,205,224,.18)");
  glow.addColorStop(1, "rgba(0,66,110,.18)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  function pathWave(y, amp, freq, alpha) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= W; x += 8) {
      ctx.lineTo(x, y + Math.sin(x * freq) * amp + Math.sin(x * freq * 2.7 + y) * amp * .35);
    }
    ctx.strokeStyle = `rgba(190,244,247,${alpha})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  for (let i = 0; i < 28; i++) {
    pathWave(18 + i * 19, 1.2 + (i % 3) * .6, .035 + (i % 4) * .006, .08 + (i % 4) * .012);
  }

  function ripple(x, y, rx, ry, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = `rgba(204,250,248,${alpha})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, Math.PI * .04, Math.PI * .96);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * .78, ry * .78, 0, Math.PI * 1.03, Math.PI * 1.97);
    ctx.stroke();
    ctx.restore();
  }

  [[112, 224, 54, 8], [112, 224, 72, 13], [390, 174, 48, 7], [390, 174, 68, 12], [303, 373, 67, 9], [303, 373, 91, 14]].forEach((r, i) =>
    ripple(r[0], r[1], r[2], r[3], .34 - i * .018)
  );

  function leaf(x, y, rx, ry, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    const g = ctx.createRadialGradient(-rx * .2, -ry * .25, 2, 0, 0, rx);
    g.addColorStop(0, "#b9e36a");
    g.addColorStop(.55, "#5cae48");
    g.addColorStop(1, "#247a48");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-rx, 0);
    ctx.bezierCurveTo(-rx * .68, -ry * .78, rx * .55, -ry * .9, rx, 0);
    ctx.bezierCurveTo(rx * .55, ry * .9, -rx * .68, ry * .78, -rx, 0);
    ctx.fill();
    ctx.strokeStyle = "rgba(20,105,64,.7)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-rx * .9, 0);
    ctx.quadraticCurveTo(0, -ry * .08, rx * .88, 0);
    ctx.stroke();
    ctx.restore();
  }

  leaf(106, 241, 40, 15, -.18);
  leaf(396, 188, 35, 14, .25);
  leaf(298, 390, 43, 17, -.1);

  function lily(x, y, scale, rotation, petals = 12) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(scale, scale);

    ctx.shadowColor = "rgba(0,73,96,.28)";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 4;

    for (let i = 0; i < petals; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / petals);
      const grad = ctx.createLinearGradient(0, -4, 0, -39);
      grad.addColorStop(0, "#eef4e5");
      grad.addColorStop(.35, "#ffffff");
      grad.addColorStop(1, "#dfe9dc");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(-10, -13, -11, -29, 0, -43);
      ctx.bezierCurveTo(11, -29, 10, -13, 0, -4);
      ctx.fill();
      ctx.strokeStyle = "rgba(177,195,184,.5)";
      ctx.lineWidth = .7;
      ctx.stroke();
      ctx.restore();
    }

    ctx.shadowColor = "transparent";
    for (let i = 0; i < petals; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / petals + Math.PI / petals);
      const grad = ctx.createLinearGradient(0, -2, 0, -30);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(1, "#edf4e9");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.bezierCurveTo(-8, -11, -8, -23, 0, -34);
      ctx.bezierCurveTo(8, -23, 8, -11, 0, -2);
      ctx.fill();
      ctx.restore();
    }

    const center = ctx.createRadialGradient(-2, -3, 1, 0, 0, 13);
    center.addColorStop(0, "#fff8a0");
    center.addColorStop(.42, "#f8d94c");
    center.addColorStop(1, "#c79819");
    ctx.fillStyle = center;
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI * 2 / 16;
      const px = Math.cos(a) * 7, py = Math.sin(a) * 7;
      ctx.fillStyle = i % 2 ? "#f2c832" : "#ffe979";
      ctx.beginPath();
      ctx.ellipse(px, py, 2.2, 1.3, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  lily(112, 224, .92, -.12, 13);
  lily(390, 174, .78, .18, 12);
  lily(303, 373, 1.08, -.08, 14);

  const sheen = ctx.createLinearGradient(0, 0, W, H);
  sheen.addColorStop(0, "rgba(255,255,255,.07)");
  sheen.addColorStop(.5, "rgba(255,255,255,0)");
  sheen.addColorStop(1, "rgba(0,30,75,.09)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, H);
}