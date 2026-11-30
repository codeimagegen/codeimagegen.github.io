async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#101318;";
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
  velvet.addColorStop(0, "#111622");
  velvet.addColorStop(.28, "#25202a");
  velvet.addColorStop(.54, "#161a24");
  velvet.addColorStop(.78, "#2b2028");
  velvet.addColorStop(1, "#10151e");
  ctx.fillStyle = velvet;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(270, 245, 15, 260, 255, 370);
  glow.addColorStop(0, "rgba(137,113,130,.19)");
  glow.addColorStop(.52, "rgba(76,58,81,.09)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < 16000; i++) {
    const x = rand() * W, y = rand() * H;
    const a = rand() * .055;
    ctx.fillStyle = rand() > .48
      ? `rgba(210,188,207,${a})`
      : `rgba(0,0,0,${a * .8})`;
    ctx.fillRect(x, y, .45 + rand() * .8, .45 + rand() * .8);
  }

  function spoonPath(c) {
    c.beginPath();
    c.moveTo(0, 2);
    c.bezierCurveTo(1.6, -31, 7, -57, 18, -72);
    c.bezierCurveTo(26, -83, 29, -98, 29, -117);
    c.bezierCurveTo(29, -163, 54, -188, 82, -194);
    c.bezierCurveTo(112, -201, 137, -184, 142, -153);
    c.bezierCurveTo(148, -117, 130, -76, 103, -52);
    c.bezierCurveTo(81, -32, 58, -16, 55, 7);
    c.bezierCurveTo(51, 35, 38, 57, 21, 72);
    c.bezierCurveTo(12, 80, -11, 80, -20, 71);
    c.bezierCurveTo(-34, 57, -36, 33, -29, 10);
    c.bezierCurveTo(-24, -9, -9, -18, 0, 2);
    c.closePath();
  }

  function bowlPath(c) {
    c.beginPath();
    c.moveTo(4, -206);
    c.bezierCurveTo(25, -224, 59, -227, 87, -211);
    c.bezierCurveTo(117, -194, 142, -160, 139, -126);
    c.bezierCurveTo(136, -93, 115, -67, 91, -56);
    c.bezierCurveTo(63, -43, 27, -53, 13, -82);
    c.bezierCurveTo(-3, -113, -14, -167, 4, -206);
    c.closePath();
  }

  function engraveSparks(c) {
    c.save();
    c.strokeStyle = "rgba(58,57,60,.68)";
    c.lineWidth = 1.05;
    c.lineCap = "round";

    c.beginPath();
    c.moveTo(1, -28);
    c.bezierCurveTo(-12, -45, 8, -56, 17, -44);
    c.bezierCurveTo(27, -31, 7, -20, 25, -24);
    c.bezierCurveTo(43, -28, 29, -8, 51, -16);
    c.stroke();

    c.beginPath();
    c.moveTo(-16, 27);
    c.bezierCurveTo(-33, 13, -22, -3, -10, 5);
    c.bezierCurveTo(2, 13, -7, 27, 9, 34);
    c.bezierCurveTo(25, 41, 13, 59, 31, 63);
    c.stroke();

    for (let y = -92; y < 50; y += 19) {
      c.beginPath();
      c.moveTo(2, y);
      c.bezierCurveTo(-4, y - 12, 12, y - 17, 19, y - 4);
      c.bezierCurveTo(24, y + 5, 35, y - 1, 39, y + 9);
      c.bezierCurveTo(43, y + 19, 52, y + 13, 56, y + 20);
      c.stroke();
    }

    c.beginPath();
    c.moveTo(18, 108);
    c.bezierCurveTo(5, 125, 25, 139, 42, 126);
    c.bezierCurveTo(55, 115, 49, 99, 64, 88);
    c.bezierCurveTo(82, 74, 99, 95, 92, 111);
    c.bezierCurveTo(86, 129, 66, 126, 64, 145);
    c.stroke();

    for (let i = 0; i < 5; i++) {
      const y = -126 + i * 31;
      const x = 8 + (i % 2) * 7;
      c.beginPath();
      c.arc(x, y, 7, 0, Math.PI * 2);
      c.stroke();
      c.beginPath();
      c.arc(x + 2, y + 2, 3, 0, Math.PI * 2);
      c.stroke();
    }
    c.restore();
  }

  function drawSpoon(x, y, angle, scale, index) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    ctx.save();
    spoonPath(ctx);
    ctx.translate(4, 6);
    ctx.filter = "blur(5px)";
    ctx.fillStyle = "rgba(0,0,0,.62)";
    ctx.fill();
    ctx.restore();

    ctx.save();
    spoonPath(ctx);
    const silver = ctx.createLinearGradient(-25, -210, 145, 90);
    silver.addColorStop(0, "#535b61");
    silver.addColorStop(.1, "#e6e7e5");
    silver.addColorStop(.22, "#8a9094");
    silver.addColorStop(.39, "#fafaf7");
    silver.addColorStop(.53, "#777e84");
    silver.addColorStop(.67, "#d9dad8");
    silver.addColorStop(.8, "#697178");
    silver.addColorStop(.93, "#f0f0ec");
    silver.addColorStop(1, "#555d64");
    ctx.fillStyle = silver;
    ctx.fill();
    ctx.strokeStyle = "#343a40";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    bowlPath(ctx);
    const bowl = ctx.createRadialGradient(65, -157, 7, 69, -145, 90);
    bowl.addColorStop(0, "#ffffff");
    bowl.addColorStop(.13, "#bfc4c7");
    bowl.addColorStop(.27, "#555e64");
    bowl.addColorStop(.43, "#e7e8e6");
    bowl.addColorStop(.63, "#7d858b");
    bowl.addColorStop(.82, "#f7f7f4");
    bowl.addColorStop(1, "#60686e");
    ctx.fillStyle = bowl;
    ctx.fill();
    ctx.strokeStyle = "#3d444a";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    bowlPath(ctx);
    ctx.clip();
    const inner = ctx.createRadialGradient(73, -155, 5, 68, -144, 69);
    inner.addColorStop(0, "rgba(255,255,255,.82)");
    inner.addColorStop(.2, "rgba(218,221,220,.35)");
    inner.addColorStop(.47, "rgba(26,31,36,.34)");
    inner.addColorStop(.75, "rgba(255,255,255,.27)");
    inner.addColorStop(1, "rgba(47,53,58,.36)");
    ctx.fillStyle = inner;
    ctx.fillRect(-10, -225, 160, 160);

    ctx.strokeStyle = "rgba(255,255,255,.72)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(8, -207);
    ctx.bezierCurveTo(34, -184, 113, -194, 137, -151);
    ctx.stroke();

    ctx.strokeStyle = "rgba(24,29,33,.5)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(3, -211);
    ctx.bezierCurveTo(30, -231, 80, -231, 111, -207);
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    ctx.save();
    spoonPath(ctx);
    ctx.clip();
    const sheen = ctx.createLinearGradient(-5, 0, 135, -140);
    sheen.addColorStop(0, "rgba(255,255,255,0)");
    sheen.addColorStop(.44, "rgba(255,255,255,.38)");
    sheen.addColorStop(.51, "rgba(255,255,255,.04)");
    sheen.addColorStop(.72, "rgba(0,0,0,.28)");
    sheen.addColorStop(1, "rgba(255,255,255,.26)");
    ctx.fillStyle = sheen;
    ctx.fillRect(-45, -230, 210, 330);
    engraveSparks(ctx);

    for (let i = 0; i < 55; i++) {
      const px = -17 + rand() * 145;
      const py = -205 + rand() * 270;
      ctx.fillStyle = `rgba(255,255,255,${.08 + rand() * .13})`;
      ctx.fillRect(px, py, .6 + rand() * 1.5, .45);
    }
    ctx.restore();

    ctx.strokeStyle = "rgba(255,255,255,.72)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(2, -204);
    ctx.bezierCurveTo(15, -183, 8, -161, 27, -153);
    ctx.stroke();

    ctx.restore();
  }

  const spoons = [
    [72, 506, -.105, 1.01, 0],
    [145, 506, -.055, 1.01, 1],
    [221, 506, .006, 1.01, 2],
    [298, 506, .045, 1.01, 3],
    [374, 506, .095, 1.01, 4],
    [448, 506, .145, 1.01, 5]
  ];

  spoons.forEach(s => drawSpoon(...s));

  ctx.fillStyle = "rgba(255,255,255,.035)";
  ctx.fillRect(0, 0, 512, 512);
}