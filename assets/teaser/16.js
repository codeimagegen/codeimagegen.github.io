async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;overflow:hidden;width:512px;height:512px;background:#071422;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fill();
  }
  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }
  function line(x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  // Night sky
  const sky = ctx.createLinearGradient(0, 0, 0, 420);
  sky.addColorStop(0, "#07152a");
  sky.addColorStop(.48, "#173352");
  sky.addColorStop(1, "#6d91aa");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Moonlit haze
  const haze = ctx.createRadialGradient(380, 92, 5, 380, 92, 180);
  haze.addColorStop(0, "rgba(210,235,255,.28)");
  haze.addColorStop(1, "rgba(120,170,210,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, W, 300);

  // Stars
  for (let i = 0; i < 70; i++) {
    const x = rnd(15, 497), y = rnd(12, 250);
    const r = rnd(.25, 1.1);
    ctx.fillStyle = `rgba(220,240,255,${rnd(.25,.8)})`;
    ellipse(x, y, r, r, true);
  }

  // Glass globe silhouette / shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.7)";
  ctx.shadowBlur = 28;
  ctx.fillStyle = "rgba(10,25,39,.55)";
  ellipse(256, 278, 211, 220, true);
  ctx.restore();

  // Globe interior clipped scene
  ctx.save();
  ctx.beginPath();
  ctx.arc(256, 260, 202, 0, Math.PI * 2);
  ctx.clip();

  // Interior winter sky
  const inner = ctx.createLinearGradient(0, 65, 0, 390);
  inner.addColorStop(0, "rgba(111,166,202,.28)");
  inner.addColorStop(.55, "rgba(205,229,238,.18)");
  inner.addColorStop(1, "rgba(245,250,246,.45)");
  ctx.fillStyle = inner;
  ctx.fillRect(40, 55, 432, 340);

  // Distant hills
  path([[45,286],[95,232],[137,265],[188,211],[242,268],[300,218],[355,265],[414,226],[468,282],[468,350],[45,350]], "#b9d3dc");
  path([[42,307],[105,267],[151,292],[205,252],[258,291],[315,247],[378,290],[430,258],[472,300],[472,360],[42,360]], "#dbeaeb");

  // Snow ground
  const ground = ctx.createLinearGradient(0, 290, 0, 410);
  ground.addColorStop(0, "#f7fbf8");
  ground.addColorStop(1, "#bdd9df");
  ctx.fillStyle = ground;
  ctx.fillRect(40, 292, 432, 115);

  // Frozen pond
  ctx.fillStyle = "rgba(94,164,193,.52)";
  ctx.beginPath();
  ctx.ellipse(270, 350, 132, 28, -.04, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(240,252,255,.75)";
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    line(rnd(170,355), rnd(340,360), rnd(190,370), rnd(338,362), "rgba(235,250,255,.45)", 1);
  }

  // Trees
  function pine(x, base, h, dark) {
    const top = base - h;
    ctx.fillStyle = dark ? "#163d45" : "#245662";
    for (let j = 0; j < 4; j++) {
      const yy = top + h * (.18 + j * .19);
      const half = h * (.10 + j * .09);
      path([[x, yy - h*.28],[x-half, yy+h*.24],[x+half, yy+h*.24]], dark ? "#17434d" : "#245b65");
    }
    ctx.fillStyle = "#e8f4f2";
    for (let j = 0; j < 4; j++) {
      const yy = top + h * (.23 + j * .19);
      const half = h * (.08 + j * .075);
      path([[x, yy-h*.22],[x-half*.72, yy+h*.13],[x+half*.72, yy+h*.13]], "rgba(239,249,248,.88)");
    }
    ctx.fillStyle = "#4a3828";
    ctx.fillRect(x - 2, base - 8, 4, 10);
  }
  pine(82, 326, 91, true);
  pine(117, 315, 68, false);
  pine(414, 326, 105, true);
  pine(447, 319, 76, false);
  pine(151, 331, 52, false);
  pine(379, 332, 61, true);

  // Houses
  function house(x, y, w, h, body, roof, chimney) {
    // warm glow behind windows
    const glow = ctx.createRadialGradient(x + w/2, y+h*.62, 2, x+w/2, y+h*.62, w*.75);
    glow.addColorStop(0, "rgba(255,194,75,.3)");
    glow.addColorStop(1, "rgba(255,194,75,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x-w*.3, y, w*1.6, h*1.3);

    ctx.fillStyle = body;
    ctx.fillRect(x, y, w, h);
    path([[x-4,y+2],[x+w/2,y-h*.48],[x+w+4,y+2]], roof);
    // snow cap
    path([[x-2,y+1],[x+w/2,y-h*.48+3],[x+w+2,y+1],[x+w-4,y+4],[x+w/2,y-h*.38],[x+4,y+4]], "#f4faf8");
    if (chimney) {
      ctx.fillStyle = "#59483d";
      ctx.fillRect(x+w*.72, y-h*.28, 6, h*.38);
      ctx.fillStyle = "#edf6f3";
      ctx.fillRect(x+w*.7-1, y-h*.3, 9, 3);
    }
    // door
    ctx.fillStyle = "#3d302b";
    ctx.fillRect(x+w*.43, y+h*.52, w*.18, h*.48);
    // windows
    for (const wx of [x+w*.17, x+w*.67]) {
      ctx.fillStyle = "#ffd878";
      ctx.fillRect(wx, y+h*.38, w*.18, h*.18);
      ctx.strokeStyle = "rgba(104,76,43,.8)";
      ctx.lineWidth = 1;
      ctx.strokeRect(wx, y+h*.38, w*.18, h*.18);
      line(wx+w*.09, y+h*.38, wx+w*.09, y+h*.56, "rgba(104,76,43,.7)", .7);
    }
  }

  // Village, roughly a dozen homes
  house(91, 292, 38, 43, "#9c6048", "#493c43", true);
  house(133, 302, 31, 34, "#d3a16e", "#5b4745", false);
  house(171, 284, 40, 50, "#758b91", "#354b58", true);
  house(218, 300, 29, 34, "#b97657", "#463c43", false);
  house(257, 289, 37, 46, "#d3b184", "#51434a", true);
  house(302, 301, 30, 34, "#846d83", "#3b414f", false);
  house(340, 292, 40, 44, "#a86750", "#493b43", true);
  house(386, 306, 29, 31, "#c49a70", "#51454a", false);
  house(112, 330, 32, 31, "#78909a", "#46515b", false);
  house(157, 326, 38, 36, "#b97955", "#493d42", true);
  house(211, 329, 34, 33, "#d0b28a", "#53434b", false);
  house(315, 329, 38, 35, "#8a7180", "#41434e", true);

  // Church
  ctx.fillStyle = "#e8e3d2";
  ctx.fillRect(237, 247, 34, 72);
  path([[233,249],[254,229],[275,249]], "#4b5260");
  ctx.fillStyle = "#f7faf4";
  path([[234,248],[254,228],[274,248],[270,251],[254,236],[238,251]], "#f5faf6");
  // tower and spire
  ctx.fillStyle = "#ddd8c8";
  ctx.fillRect(246, 211, 17, 42);
  path([[243,213],[254,177],[265,213]], "#3e4a59");
  path([[244,211],[254,181],[264,211]], "#edf4ef");
  ctx.fillStyle = "#ffd978";
  ctx.fillRect(250, 222, 9, 13);
  ctx.fillStyle = "#514b4a";
  ctx.fillRect(251, 295, 12, 24);
  line(256, 177, 256, 164, "#e9e5d2", 1.5);
  line(256, 164, 262, 168, "#e9e5d2", 1);
  line(256, 164, 250, 168, "#e9e5d2", 1);

  // Snow banks and footpaths
  ctx.fillStyle = "rgba(255,255,250,.75)";
  ellipse(245, 366, 105, 15, true);
  path([[252,342],[270,340],[306,373],[286,380],[246,355]], "rgba(238,247,244,.7)");

  // Falling snowflakes inside globe
  for (let i = 0; i < 230; i++) {
    const x = rnd(58, 454), y = rnd(76, 385);
    const r = rnd(.4, 1.8);
    ctx.fillStyle = `rgba(255,255,255,${rnd(.35,.95)})`;
    ellipse(x, y, r, r * rnd(.5, 1.1), true);
  }
  // Larger swirling flakes
  for (let i = 0; i < 28; i++) {
    const x = rnd(75, 438), y = rnd(95, 365);
    ctx.strokeStyle = "rgba(255,255,255,.7)";
    ctx.lineWidth = .7;
    const s = rnd(2, 5);
    line(x-s, y, x+s, y, ctx.strokeStyle, .7);
    line(x, y-s, x, y+s, ctx.strokeStyle, .7);
    line(x-s*.6, y-s*.6, x+s*.6, y+s*.6, ctx.strokeStyle, .5);
    line(x+s*.6, y-s*.6, x-s*.6, y+s*.6, ctx.strokeStyle, .5);
  }
  ctx.restore();

  // Glass rim and reflections
  ctx.beginPath();
  ctx.arc(256, 260, 202, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(210,239,250,.65)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(256, 260, 198, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(83,139,169,.55)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Glass highlights
  ctx.save();
  ctx.beginPath();
  ctx.arc(256, 260, 197, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = "rgba(255,255,255,.58)";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(256, 260, 181, 3.55, 5.05);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.28)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(256, 260, 188, 3.9, 4.65);
  ctx.stroke();
  ctx.strokeStyle = "rgba(170,220,240,.35)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(256, 260, 184, .25, 1.05);
  ctx.stroke();
  ctx.restore();

  // Wooden base shadow
  ctx.fillStyle = "rgba(0,0,0,.45)";
  ellipse(256, 449, 190, 31, true);

  // Base body
  const wood = ctx.createLinearGradient(0, 397, 0, 466);
  wood.addColorStop(0, "#8a5230");
  wood.addColorStop(.28, "#63371f");
  wood.addColorStop(.65, "#9a5e34");
  wood.addColorStop(1, "#3e2116");
  ctx.fillStyle = wood;
  ctx.beginPath();
  ctx.moveTo(76, 397);
  ctx.quadraticCurveTo(256, 380, 436, 397);
  ctx.lineTo(414, 454);
  ctx.quadraticCurveTo(256, 478, 98, 454);
  ctx.closePath();
  ctx.fill();

  // Top rim
  const rim = ctx.createLinearGradient(0, 389, 0, 411);
  rim.addColorStop(0, "#d19a5b");
  rim.addColorStop(.45, "#71401f");
  rim.addColorStop(1, "#3b1e13");
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.ellipse(256, 400, 183, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#26150f";
  ctx.beginPath();
  ctx.ellipse(256, 399, 171, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(238,177,102,.65)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(256, 398, 176, 19, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Carved wooden ornaments
  ctx.strokeStyle = "rgba(218,153,83,.55)";
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 9; i++) {
    const x = 112 + i * 35;
    ctx.beginPath();
    ctx.moveTo(x, 419);
    ctx.quadraticCurveTo(x+10, 429, x+20, 419);
    ctx.quadraticCurveTo(x+30, 409, x+40, 420);
    ctx.stroke();
  }
  // Snow on base rim
  ctx.fillStyle = "rgba(237,248,244,.88)";
  ctx.beginPath();
  ctx.ellipse(256, 389, 181, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(256, 391, 170, 9, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#4a2919";
  ctx.fill();

  // Final foreground snow glints
  for (let i = 0; i < 35; i++) {
    const x = rnd(0, 512), y = rnd(465, 512);
    ctx.fillStyle = `rgba(220,238,246,${rnd(.15,.5)})`;
    ellipse(x, y, rnd(.4, 1.5), rnd(.3, 1), true);
  }
}