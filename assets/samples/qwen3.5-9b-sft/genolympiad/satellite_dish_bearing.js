async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    width: "512px",
    height: "512px",
    overflow: "hidden",
    background: "#cbd9e6"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 2));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  Object.assign(canvas.style, {
    width: "512px",
    height: "512px",
    display: "block"
  });
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const W = 512, H = 512;

  function roundedRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function textLabel(txt, x, y, font, fill, weight = "400", align = "left") {
    ctx.save();
    ctx.font = font;
    ctx.fillStyle = fill;
    ctx.textAlign = align;
    ctx.textBaseline = "alphabetic";
    ctx.fillText(txt, x, y);
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, "#6ea8d0");
  sky.addColorStop(0.5, "#b9d6e8");
  sky.addColorStop(1, "#e6e8e5");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 330);

  // Fine atmospheric haze
  const haze = ctx.createLinearGradient(0, 235, 0, 350);
  haze.addColorStop(0, "rgba(255,255,255,0)");
  haze.addColorStop(1, "rgba(255,255,255,.65)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 220, W, 135);

  // Wispy clouds
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.filter = "blur(7px)";
  ctx.fillStyle = "#fff";
  [
    [42, 130, 95, 13], [145, 180, 130, 10], [374, 107, 150, 12],
    [311, 205, 115, 9]
  ].forEach(([x, y, w, h]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.ellipse(x + w * .25, y - 3, w / 3.5, h / 2.6, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Sunlit haze
  const sun = ctx.createRadialGradient(438, 68, 3, 438, 68, 125);
  sun.addColorStop(0, "rgba(255,255,225,.35)");
  sun.addColorStop(1, "rgba(255,255,225,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(310, 0, 202, 190);

  // Distant buildings
  const buildings = [
    [0, 292, 24, 72], [24, 276, 25, 88], [49, 301, 15, 63],
    [64, 286, 29, 78], [93, 263, 20, 101], [113, 287, 17, 77],
    [130, 270, 32, 94], [162, 283, 18, 81], [180, 261, 28, 103],
    [208, 282, 22, 82], [230, 267, 38, 97], [268, 289, 17, 75],
    [285, 273, 25, 91], [310, 285, 19, 79], [329, 257, 28, 107]
  ];
  buildings.forEach(([x, y, w, h], i) => {
    const fg = ctx.createLinearGradient(0, y, 0, y + h);
    fg.addColorStop(0, i % 3 === 0 ? "#7b8586" : "#899294");
    fg.addColorStop(1, "#5b6465");
    ctx.fillStyle = fg;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(238,241,237,.25)";
    for (let wy = y + 8; wy < y + h - 6; wy += 13) {
      for (let wx = x + 5; wx < x + w - 3; wx += 9) {
        if ((wx + wy + i) % 4 !== 0) ctx.fillRect(wx, wy, 3.2, 4);
      }
    }
  });

  // Rooftop edge and parapet
  ctx.fillStyle = "#454b4b";
  ctx.fillRect(0, 321, 512, 10);
  ctx.fillStyle = "#7e8582";
  ctx.fillRect(0, 316, 512, 5);
  ctx.fillStyle = "#343a3a";
  ctx.fillRect(0, 326, 512, 7);

  // Concrete roof
  const roof = ctx.createLinearGradient(0, 332, 0, 512);
  roof.addColorStop(0, "#898986");
  roof.addColorStop(0.5, "#777874");
  roof.addColorStop(1, "#62635f");
  ctx.fillStyle = roof;
  ctx.fillRect(0, 332, 512, 180);

  // Roof texture
  ctx.save();
  ctx.globalAlpha = 0.16;
  for (let i = 0; i < 1100; i++) {
    const x = Math.random() * W, y = 332 + Math.random() * 180;
    const v = 45 + Math.random() * 80;
    ctx.fillStyle = `rgb(${v},${v},${v - 2})`;
    ctx.fillRect(x, y, Math.random() * 2.2 + .3, Math.random() * .8 + .2);
  }
  ctx.restore();

  // Drain grates
  ctx.fillStyle = "#3e4240";
  ctx.fillRect(63, 512, 58, 7);
  ctx.fillRect(415, 512, 62, 7);
  ctx.strokeStyle = "rgba(205,205,198,.34)";
  ctx.lineWidth = 1;
  for (let x = 63; x < 121; x += 9) {
    ctx.beginPath();
    ctx.moveTo(x, 512);
    ctx.lineTo(x + 7, 421);
    ctx.stroke();
  }
  for (let x = 415; x < 477; x += 9) {
    ctx.beginPath();
    ctx.moveTo(x, 512);
    ctx.lineTo(x + 7, 438);
    ctx.stroke();
  }

  // Antenna mast, rear of rooftop
  ctx.save();
  ctx.strokeStyle = "#424747";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(272, 333);
  ctx.lineTo(274, 223);
  ctx.stroke();
  ctx.strokeStyle = "#272d2d";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(274, 232);
  ctx.lineTo(261, 244);
  ctx.moveTo(274, 232);
  ctx.lineTo(285, 245);
  ctx.stroke();
  ctx.restore();

  // Satellite dish base
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.45)";
  ctx.shadowBlur = 13;
  ctx.shadowOffsetX = 7;
  ctx.shadowOffsetY = 7;
  const baseGrad = ctx.createLinearGradient(0, 401, 0, 443);
  baseGrad.addColorStop(0, "#777974");
  baseGrad.addColorStop(1, "#414442");
  ctx.fillStyle = baseGrad;
  ctx.beginPath();
  ctx.ellipse(342, 426, 76, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Dish support stem
  const stem = ctx.createLinearGradient(0, 366, 0, 430);
  stem.addColorStop(0, "#4b4f4d");
  stem.addColorStop(1, "#292e2e");
  ctx.fillStyle = stem;
  ctx.beginPath();
  ctx.moveTo(286, 365);
  ctx.lineTo(404, 365);
  ctx.lineTo(419, 429);
  ctx.lineTo(270, 429);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.13)";
  ctx.fillRect(292, 368, 7, 57);

  // Dish shadow
  ctx.save();
  ctx.translate(343, 367);
  ctx.rotate(-0.085);
  ctx.shadowColor = "rgba(0,0,0,.5)";
  ctx.shadowBlur = 12;
  ctx.fillStyle = "rgba(0,0,0,.3)";
  ctx.beginPath();
  ctx.ellipse(0, 12, 73, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Dish bowl
  ctx.save();
  ctx.translate(342, 343);
  ctx.rotate(-0.085);
  const bowl = ctx.createRadialGradient(-16, -13, 8, 0, 0, 73);
  bowl.addColorStop(0, "#5f6565");
  bowl.addColorStop(.38, "#343a3a");
  bowl.addColorStop(.75, "#151a1b");
  bowl.addColorStop(1, "#070909");
  ctx.fillStyle = bowl;
  ctx.beginPath();
  ctx.ellipse(0, 0, 73, 54, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dish mesh
  ctx.strokeStyle = "rgba(171,181,181,.24)";
  ctx.lineWidth = .7;
  for (let x = -63; x <= 63; x += 8) {
    ctx.beginPath();
    ctx.moveTo(x * .82, -45);
    ctx.lineTo(x * .18, 45);
    ctx.stroke();
  }
  for (let y = -35; y <= 35; y += 7) {
    ctx.beginPath();
    ctx.moveTo(-70, y * .7);
    ctx.lineTo(70, y * .7);
    ctx.stroke();
  }

  // Dish rim
  ctx.strokeStyle = "#606664";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, 0, 73, 54, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(225,230,227,.35)";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(0, -1, 69, 50, 0, Math.PI * 1.02, Math.PI * 1.97);
  ctx.stroke();

  // Center hub and receiver
  ctx.fillStyle = "#171b1b";
  ctx.beginPath();
  ctx.ellipse(0, 0, 16, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  const receiver = ctx.createLinearGradient(11, -11, 25, 14);
  receiver.addColorStop(0, "#626969");
  receiver.addColorStop(.45, "#303636");
  receiver.addColorStop(1, "#171a1a");
  ctx.fillStyle = receiver;
  roundedRect(12, -11, 13, 22, 4);
  ctx.fill();
  ctx.fillStyle = "#2d3535";
  roundedRect(25, -5, 9, 10, 2);
  ctx.fill();
  ctx.restore();

  // Aim direction arrow beneath dish
  ctx.save();
  ctx.translate(344, 397);
  ctx.rotate(-0.085);
  ctx.strokeStyle = "rgba(226,229,222,.72)";
  ctx.fillStyle = "rgba(225,226,218,.8)";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-19, 0);
  ctx.lineTo(19, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(15, 0);
  ctx.lineTo(24, -8);
  ctx.moveTo(15, 0);
  ctx.lineTo(24, 8);
  ctx.stroke();
  ctx.restore();

  // Small rooftop antenna
  ctx.save();
  ctx.strokeStyle = "#414847";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(70, 334);
  ctx.lineTo(71, 281);
  ctx.stroke();
  ctx.fillStyle = "#252b2b";
  ctx.beginPath();
  ctx.arc(71, 274, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Compass rose label box
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.26)";
  ctx.shadowBlur = 11;
  ctx.shadowOffsetY = 5;
  const rx = 19, ry = 27;
  ctx.fillStyle = "rgba(247,246,235,.96)";
  ctx.strokeStyle = "#4d5954";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(103, 113, rx, ry, -0.46, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Compass rose symbol
  ctx.save();
  ctx.translate(103, 113);
  ctx.rotate(-0.46);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 9px Georgia, serif";
  ctx.fillStyle = "#263a3a";
  ctx.fillText("N", 0, -10);
  ctx.fillText("NE", 13, 2);
  ctx.fillText("E", 13, 14);
  ctx.fillText("SE", 0, 25);
  ctx.fillText("S", 0, 10);
  ctx.fillText("SW", -13, 25);
  ctx.fillText("W", -13, 14);
  ctx.fillText("NW", -13, 2);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = "#273b3b";
  ctx.beginPath();
  ctx.moveTo(-13, 4);
  ctx.lineTo(0, 25);
  ctx.lineTo(13, 4);
  ctx.lineTo(0, -25);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = "#d65845";
  ctx.beginPath();
  ctx.moveTo(0, -21);
  ctx.lineTo(5, -5);
  ctx.lineTo(0, 0);
  ctx.lineTo(-5, -5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(0, 0, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Roof edge detail
  ctx.fillStyle = "rgba(222,222,215,.18)";
  ctx.fillRect(0, 332, 512, 1);

  // Foreground subtle roof seams
  ctx.strokeStyle = "rgba(30,32,31,.18)";
  ctx.lineWidth = .8;
  ctx.beginPath();
  ctx.moveTo(0, 455);
  ctx.lineTo(190, 426);
  ctx.moveTo(344, 512);
  ctx.lineTo(512, 467);
  ctx.stroke();
}