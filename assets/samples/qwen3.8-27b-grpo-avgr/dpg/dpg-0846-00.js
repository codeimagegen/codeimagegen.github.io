async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#101316;";
  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;

  const velvet = ctx.createLinearGradient(0, 0, 512, 512);
  velvet.addColorStop(0, "#11161a");
  velvet.addColorStop(.35, "#1b1b20");
  velvet.addColorStop(.65, "#121518");
  velvet.addColorStop(1, "#090d11");
  ctx.fillStyle = velvet;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalAlpha = .13;
  for (let i = 0; i < 115; i++) {
    const y = (i * 47) % 560 - 25;
    const x = ((i * 83) % 610) - 50;
    ctx.strokeStyle = i % 2 ? "#55505a" : "#030507";
    ctx.lineWidth = .6 + (i % 3) * .25;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 105, y - 12, x + 180, y + 17, x + 290, y - 3);
    ctx.bezierCurveTo(x + 380, y - 18, x + 445, y + 13, x + 570, y - 7);
    ctx.stroke();
  }
  ctx.restore();

  const vignette = ctx.createRadialGradient(255, 240, 80, 255, 255, 365);
  vignette.addColorStop(0, "rgba(80,75,83,.09)");
  vignette.addColorStop(.7, "rgba(0,0,0,.08)");
  vignette.addColorStop(1, "rgba(0,0,0,.62)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  function ellipseBowl(c, cx, cy) {
    const g = c.createLinearGradient(cx - 22, cy, cx + 24, cy + 7);
    g.addColorStop(0, "#f6f5ee");
    g.addColorStop(.13, "#bfc2c0");
    g.addColorStop(.33, "#ffffff");
    g.addColorStop(.52, "#a7aaa9");
    g.addColorStop(.7, "#e6e5df");
    g.addColorStop(.86, "#7e8587");
    g.addColorStop(1, "#d9d8d1");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(cx, cy);
    c.bezierCurveTo(cx - 17, cy, cx - 24, cy + 15, cx - 19, cy + 34);
    c.bezierCurveTo(cx - 16, cy + 51, cx - 8, cy + 64, cx, cy + 67);
    c.bezierCurveTo(cx + 8, cy + 64, cx + 16, cy + 51, cx + 19, cy + 34);
    c.bezierCurveTo(cx + 24, cy + 15, cx + 17, cy, cx, cy);
    c.fill();

    c.strokeStyle = "rgba(70,75,78,.72)";
    c.lineWidth = 1.15;
    c.stroke();

    const inner = c.createRadialGradient(cx - 6, cy + 25, 2, cx, cy + 36, 35);
    inner.addColorStop(0, "rgba(255,255,250,.62)");
    inner.addColorStop(.42, "rgba(171,176,177,.25)");
    inner.addColorStop(.8, "rgba(73,79,82,.34)");
    inner.addColorStop(1, "rgba(255,255,255,.18)");
    c.fillStyle = inner;
    c.beginPath();
    c.moveTo(cx, cy + 8);
    c.bezierCurveTo(cx - 13, cy + 10, cx - 16, cy + 29, cx - 12, cy + 43);
    c.bezierCurveTo(cx - 8, cy + 55, cx - 4, cy + 60, cx, cy + 62);
    c.bezierCurveTo(cx + 5, cy + 58, cx + 10, cy + 48, cx + 12, cy + 34);
    c.bezierCurveTo(cx + 15, cy + 19, cx + 11, cy + 10, cx, cy + 8);
    c.fill();

    c.strokeStyle = "rgba(255,255,255,.62)";
    c.lineWidth = .7;
    c.beginPath();
    c.ellipse(cx, cy + 28, 17, 35, 0, Math.PI, Math.PI * 1.84);
    c.stroke();
  }

  function drawSpoon(x, y, angle, scale, seed) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    ctx.save();
    ctx.translate(4, 7);
    ctx.rotate(-.012);
    ctx.filter = "blur(7px)";
    ctx.globalAlpha = .65;
    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.ellipse(0, 37, 24, 39, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(-9, 70, 18, 270, 8);
    ctx.fill();
    ctx.restore();

    ellipseBowl(ctx, 0, 0);

    const stem = ctx.createLinearGradient(-12, 0, 12, 0);
    stem.addColorStop(0, "#747b7d");
    stem.addColorStop(.16, "#dfe0da");
    stem.addColorStop(.38, "#faf9ef");
    stem.addColorStop(.58, "#a5abad");
    stem.addColorStop(.76, "#f0f0e9");
    stem.addColorStop(1, "#666e71");

    ctx.fillStyle = stem;
    ctx.beginPath();
    ctx.moveTo(-8, 58);
    ctx.bezierCurveTo(-8, 81, -8, 105, -10, 128);
    ctx.lineTo(-8, 275);
    ctx.bezierCurveTo(-7, 293, -13, 300, -18, 307);
    ctx.bezierCurveTo(-15, 321, -7, 328, 0, 330);
    ctx.bezierCurveTo(8, 328, 15, 321, 18, 307);
    ctx.bezierCurveTo(13, 300, 7, 293, 8, 275);
    ctx.lineTo(10, 128);
    ctx.bezierCurveTo(8, 105, 8, 81, 8, 58);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#676e70";
    ctx.lineWidth = 1.05;
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,248,.82)";
    ctx.lineWidth = .85;
    ctx.beginPath();
    ctx.moveTo(-4.8, 72);
    ctx.bezierCurveTo(-5, 142, -5, 205, -3.5, 280);
    ctx.stroke();

    const engraving = "rgba(69,77,80,.72)";
    const light = "rgba(255,255,246,.75)";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.strokeStyle = engraving;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-6, 102);
    ctx.bezierCurveTo(-16, 91, -16, 76, -7, 70);
    ctx.bezierCurveTo(-2, 67, 2, 72, 0, 79);
    ctx.bezierCurveTo(-3, 74, -8, 75, -10, 81);
    ctx.moveTo(6, 102);
    ctx.bezierCurveTo(16, 91, 16, 76, 7, 70);
    ctx.bezierCurveTo(2, 67, -2, 72, 0, 79);
    ctx.bezierCurveTo(3, 74, 8, 75, 10, 81);
    ctx.stroke();

    ctx.strokeStyle = light;
    ctx.lineWidth = .72;
    ctx.beginPath();
    ctx.moveTo(-6, 99);
    ctx.bezierCurveTo(-13, 91, -13, 82, -8, 77);
    ctx.moveTo(6, 99);
    ctx.bezierCurveTo(13, 91, 13, 82, 8, 77);
    ctx.stroke();

    for (let i = 0; i < 4; i++) {
      const py = 137 + i * 37;
      const side = (i + seed) % 2 ? 1 : -1;
      ctx.strokeStyle = engraving;
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(0, py - 7);
      ctx.bezierCurveTo(side * 8, py - 13, side * 12, py - 2, side * 7, py + 6);
      ctx.bezierCurveTo(side * 4, py + 11, side * 8, py + 16, side * 1, py + 18);
      ctx.bezierCurveTo(side * -3, py + 16, side * -7, py + 12, side * -6, py + 7);
      ctx.stroke();

      ctx.fillStyle = "rgba(239,239,230,.72)";
      ctx.beginPath();
      ctx.arc(side * 6, py + 2, 1.15, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = engraving;
    ctx.lineWidth = 1.18;
    ctx.beginPath();
    ctx.moveTo(-5, 270);
    ctx.bezierCurveTo(-17, 270, -22, 282, -18, 294);
    ctx.bezierCurveTo(-15, 303, -23, 305, -17, 314);
    ctx.bezierCurveTo(-13, 320, -8, 319, -5, 313);
    ctx.moveTo(5, 270);
    ctx.bezierCurveTo(17, 270, 22, 282, 18, 294);
    ctx.bezierCurveTo(15, 303, 23, 305, 17, 314);
    ctx.bezierCurveTo(13, 320, 8, 319, 5, 313);
    ctx.stroke();

    ctx.strokeStyle = light;
    ctx.lineWidth = .7;
    ctx.beginPath();
    ctx.moveTo(-4, 274);
    ctx.bezierCurveTo(-13, 280, -13, 289, -12, 296);
    ctx.moveTo(4, 274);
    ctx.bezierCurveTo(13, 280, 13, 289, 12, 296);
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,247,.76)";
    ctx.beginPath();
    ctx.ellipse(0, 305, 3.1, 5.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = engraving;
    ctx.lineWidth = .8;
    ctx.stroke();

    ctx.restore();
  }

  const spoons = [
    [77, 67, -.035, .82, 0],
    [157, 58, .018, .88, 1],
    [237, 66, -.018, .83, 2],
    [317, 57, .026, .88, 3],
    [397, 67, -.025, .82, 4],
    [477, 58, .012, .88, 5]
  ];

  spoons.forEach(s => drawSpoon(...s));

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = .12;
  const gleam = ctx.createLinearGradient(0, 0, 512, 0);
  gleam.addColorStop(0, "transparent");
  gleam.addColorStop(.48, "transparent");
  gleam.addColorStop(.52, "#eef0df");
  gleam.addColorStop(.56, "transparent");
  ctx.fillStyle = gleam;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();
}