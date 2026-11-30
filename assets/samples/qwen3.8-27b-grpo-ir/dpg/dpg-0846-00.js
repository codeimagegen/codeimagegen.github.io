async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#100c0d;";
  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 8471;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Deep velvet ground
  const bg = ctx.createRadialGradient(250, 215, 20, 250, 270, 420);
  bg.addColorStop(0, "#39282a");
  bg.addColorStop(0.45, "#211719");
  bg.addColorStop(1, "#080708");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Velvet folds and mottling
  ctx.save();
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 18; i++) {
    const x = -80 + i * 39 + Math.sin(i * 1.8) * 18;
    const grad = ctx.createLinearGradient(x, 0, x + 170, 512);
    grad.addColorStop(0, "rgba(90,48,52,0)");
    grad.addColorStop(0.45, "rgba(83,42,45,.45)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 10 + rnd() * 18;
    ctx.beginPath();
    ctx.moveTo(x, -20);
    ctx.bezierCurveTo(x + 70, 130, x - 30, 300, x + 80, 535);
    ctx.stroke();
  }
  ctx.restore();

  for (let i = 0; i < 8500; i++) {
    const x = rnd() * 512, y = rnd() * 512;
    const a = rnd() * 0.055;
    ctx.fillStyle = rnd() > 0.48
      ? `rgba(190,145,145,${a})`
      : `rgba(0,0,0,${a * 1.4})`;
    ctx.fillRect(x, y, rnd() * 1.8 + .3, rnd() * .65 + .2);
  }

  // Soft cast shadow
  ctx.save();
  ctx.filter = "blur(11px)";
  ctx.fillStyle = "rgba(0,0,0,.62)";
  ctx.beginPath();
  ctx.moveTo(65, 318);
  ctx.bezierCurveTo(155, 295, 370, 294, 470, 319);
  ctx.bezierCurveTo(370, 340, 155, 347, 65, 335);
  ctx.fill();
  ctx.restore();

  function spoon(cx, y, angle, scale = 1) {
    ctx.save();
    ctx.translate(cx, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    // spoon shadow
    ctx.save();
    ctx.translate(4, 7);
    ctx.filter = "blur(5px)";
    ctx.fillStyle = "rgba(0,0,0,.58)";
    ctx.beginPath();
    ctx.ellipse(0, -77, 30, 43, 0, 0, Math.PI * 2);
    ctx.bezierCurveTo(17, -40, 12, -24, 9, 0);
    ctx.lineTo(9, 154);
    ctx.bezierCurveTo(9, 171, -9, 171, -9, 154);
    ctx.lineTo(-9, 0);
    ctx.bezierCurveTo(-12, -24, -17, -40, 0, -77);
    ctx.fill();
    ctx.restore();

    // Handle body
    const metal = ctx.createLinearGradient(-13, 0, 13, 0);
    metal.addColorStop(0, "#4a4b4a");
    metal.addColorStop(.16, "#d4d0c5");
    metal.addColorStop(.3, "#777873");
    metal.addColorStop(.49, "#f5f0df");
    metal.addColorStop(.63, "#999b96");
    metal.addColorStop(.82, "#e0dcca");
    metal.addColorStop(1, "#555653");

    ctx.fillStyle = metal;
    ctx.beginPath();
    ctx.moveTo(-8, -3);
    ctx.bezierCurveTo(-8, 24, -8, 76, -8, 137);
    ctx.bezierCurveTo(-8, 150, -13, 164, -16, 176);
    ctx.bezierCurveTo(-17, 184, -10, 189, 0, 190);
    ctx.bezierCurveTo(10, 189, 17, 184, 16, 176);
    ctx.bezierCurveTo(13, 164, 8, 150, 8, 137);
    ctx.bezierCurveTo(8, 76, 8, 24, 8, -3);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,245,.55)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Fine engraved central stem
    ctx.strokeStyle = "rgba(245,241,224,.7)";
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(0, 9);
    ctx.lineTo(0, 151);
    ctx.stroke();
    ctx.strokeStyle = "rgba(60,62,61,.72)";
    ctx.lineWidth = .65;
    ctx.beginPath();
    ctx.moveTo(3, 9);
    ctx.lineTo(3, 151);
    ctx.stroke();

    // Ambassador scrollwork and floral motifs
    ctx.strokeStyle = "rgba(70,71,67,.88)";
    ctx.lineWidth = 1.15;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-3, 20);
    ctx.bezierCurveTo(-13, 29, -13, 43, -2, 47);
    ctx.bezierCurveTo(8, 50, 9, 59, -1, 63);
    ctx.moveTo(3, 63);
    ctx.bezierCurveTo(13, 58, 13, 48, 3, 44);
    ctx.moveTo(-3, 68);
    ctx.bezierCurveTo(-14, 76, -13, 88, -2, 91);
    ctx.bezierCurveTo(7, 94, 8, 103, -1, 106);
    ctx.moveTo(3, 106);
    ctx.bezierCurveTo(14, 101, 13, 90, 3, 87);
    ctx.moveTo(-3, 112);
    ctx.bezierCurveTo(-14, 121, -13, 135, -2, 138);
    ctx.bezierCurveTo(7, 142, 8, 151, -1, 154);
    ctx.stroke();

    ctx.strokeStyle = "rgba(249,244,224,.72)";
    ctx.lineWidth = .7;
    ctx.beginPath();
    ctx.moveTo(-5, 24); ctx.bezierCurveTo(-12, 32, -9, 39, -2, 39);
    ctx.moveTo(5, 70); ctx.bezierCurveTo(12, 78, 9, 85, 2, 86);
    ctx.moveTo(-5, 116); ctx.bezierCurveTo(-12, 125, -9, 132, -2, 133);
    ctx.stroke();

    // Small flower rosettes
    for (const yy of [48, 92, 137]) {
      ctx.fillStyle = "rgba(238,233,215,.72)";
      ctx.strokeStyle = "rgba(73,74,70,.72)";
      ctx.lineWidth = .65;
      for (let k = 0; k < 5; k++) {
        const a = k * Math.PI * 2 / 5;
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * 3, yy + Math.sin(a) * 3, 2.2, 3.4, a, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = "#8a8980";
      ctx.beginPath(); ctx.arc(0, yy, 1.3, 0, Math.PI * 2); ctx.fill();
    }

    // Collar
    const collar = ctx.createLinearGradient(-18, 0, 18, 0);
    collar.addColorStop(0, "#5e605d"); collar.addColorStop(.35, "#eee9d9");
    collar.addColorStop(.53, "#858783"); collar.addColorStop(.75, "#f7f0dc"); collar.addColorStop(1, "#555754");
    ctx.fillStyle = collar;
    ctx.beginPath();
    ctx.ellipse(0, 1, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(48,49,47,.8)";
    ctx.stroke();

    // Bowl
    const bowl = ctx.createRadialGradient(-10, -105, 3, 0, -82, 42);
    bowl.addColorStop(0, "#fbf7e8");
    bowl.addColorStop(.2, "#c8c7bb");
    bowl.addColorStop(.42, "#747671");
    bowl.addColorStop(.64, "#eeeadd");
    bowl.addColorStop(.84, "#999b95");
    bowl.addColorStop(1, "#484b49");
    ctx.fillStyle = bowl;
    ctx.beginPath();
    ctx.moveTo(0, -121);
    ctx.bezierCurveTo(-20, -120, -30, -108, -30, -87);
    ctx.bezierCurveTo(-30, -61, -16, -38, 0, -34);
    ctx.bezierCurveTo(16, -38, 30, -61, 30, -87);
    ctx.bezierCurveTo(30, -108, 20, -120, 0, -121);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255,252,232,.72)";
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Bowl recess
    const recess = ctx.createRadialGradient(-7, -96, 2, 0, -82, 27);
    recess.addColorStop(0, "rgba(255,255,241,.72)");
    recess.addColorStop(.32, "rgba(172,174,166,.34)");
    recess.addColorStop(1, "rgba(50,52,51,.56)");
    ctx.fillStyle = recess;
    ctx.beginPath();
    ctx.moveTo(0, -113);
    ctx.bezierCurveTo(-14, -113, -21, -101, -21, -85);
    ctx.bezierCurveTo(-21, -65, -11, -49, 0, -45);
    ctx.bezierCurveTo(11, -49, 21, -65, 21, -85);
    ctx.bezierCurveTo(21, -101, 14, -113, 0, -113);
    ctx.fill();

    // Bowl highlight and engraving
    ctx.strokeStyle = "rgba(255,255,243,.62)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-16, -105); ctx.bezierCurveTo(-24, -82, -13, -59, 0, -49);
    ctx.stroke();
    ctx.strokeStyle = "rgba(70,72,69,.35)";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(0, -106); ctx.bezierCurveTo(-8, -87, -8, -63, 0, -48);
    ctx.stroke();

    // End engraving
    ctx.fillStyle = "rgba(250,247,229,.58)";
    ctx.font = "bold 4px Georgia";
    ctx.textAlign = "center";
    ctx.fillText("R", 0, 174);
    ctx.restore();
  }

  const xs = [53, 130, 207, 284, 361, 438];
  xs.forEach((x, i) => spoon(x, 254 + (i % 2 ? 1 : -1), (i % 2 ? -0.003 : 0.002), .98));

  // A few glints
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (const x of xs) {
    ctx.fillStyle = "rgba(255,255,235,.62)";
    ctx.beginPath();
    ctx.moveTo(x - 3, 146); ctx.lineTo(x - 2, 137); ctx.lineTo(x - 1, 146); ctx.lineTo(x + 2, 137); ctx.lineTo(x + 3, 147);
    ctx.fill();
  }
  ctx.restore();
}