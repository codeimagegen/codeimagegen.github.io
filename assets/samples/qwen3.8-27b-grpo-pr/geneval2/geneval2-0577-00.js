async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.width = canvas.style.height = "512px";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (a, b) => a + Math.random() * (b - a);

  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = lw, ctx.stroke();
  }

  function rounded(x, y, w, h, r, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = lw, ctx.stroke();
  }

  // Deep atmospheric background
  const bg = ctx.createRadialGradient(256, 210, 30, 256, 260, 390);
  bg.addColorStop(0, "#5b4265");
  bg.addColorStop(0.45, "#29253b");
  bg.addColorStop(1, "#100f1a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Misty glow
  for (let i = 0; i < 18; i++) {
    const x = rand(20, 492), y = rand(30, 420), r = rand(25, 90);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(180,120,210,${rand(.015,.045)})`);
    g.addColorStop(1, "rgba(80,40,100,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Ground shadow
  const ground = ctx.createRadialGradient(256, 465, 10, 256, 465, 210);
  ground.addColorStop(0, "rgba(0,0,0,.72)");
  ground.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = ground;
  ctx.fillRect(30, 390, 452, 122);

  function clock(cx, cy, r, angle, color) {
    // chain / hanging loop
    ctx.strokeStyle = "#8b776c";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy - r - 10, 9, Math.PI, 0);
    ctx.stroke();

    // outer shadow
    ellipse(cx + 4, cy + 6, r + 5, r + 5, "rgba(0,0,0,.48)");

    // brass rim
    const rim = ctx.createRadialGradient(cx - r * .35, cy - r * .4, 2, cx, cy, r);
    rim.addColorStop(0, "#f0d59a");
    rim.addColorStop(.35, color);
    rim.addColorStop(.72, "#6e4328");
    rim.addColorStop(1, "#241714");
    ellipse(cx, cy, r + 7, r + 7, rim, "#171014", 2);

    // face
    const face = ctx.createRadialGradient(cx - r * .3, cy - r * .35, 2, cx, cy, r);
    face.addColorStop(0, "#fff4d4");
    face.addColorStop(.7, "#d9c59a");
    face.addColorStop(1, "#8e7355");
    ellipse(cx, cy, r - 3, r - 3, face, "#49352a", 2);

    // face patina
    for (let i = 0; i < 22; i++) {
      const a = rand(0, Math.PI * 2), d = rand(5, r - 7);
      ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, rand(.4, 1.5), rand(.4, 1.5),
        `rgba(92,65,42,${rand(.08,.25)})`);
    }

    // tick marks
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    for (let i = 0; i < 12; i++) {
      ctx.save();
      ctx.rotate(i * Math.PI / 6);
      ctx.strokeStyle = i % 3 === 0 ? "#3b2a25" : "#6b5140";
      ctx.lineWidth = i % 3 === 0 ? 2.2 : 1;
      ctx.beginPath();
      ctx.moveTo(0, -r + 9);
      ctx.lineTo(0, -r + (i % 3 === 0 ? 16 : 13));
      ctx.stroke();
      ctx.restore();
    }

    // hands
    ctx.strokeStyle = "#2b2020";
    ctx.lineCap = "round";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r * .52);
    ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(r * .38, r * .18);
    ctx.stroke();
    ellipse(0, 0, 4, 4, "#8d6a43", "#302018", 1);
    ctx.restore();

    // glass highlight
    ctx.beginPath();
    ctx.arc(cx - r * .25, cy - r * .28, r * .55, 3.7, 5.1);
    ctx.strokeStyle = "rgba(255,255,240,.45)";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Five clocks arranged behind the candle
  clock(92, 188, 52, -.25, "#a66e3d");
  clock(183, 132, 48, .18, "#b18a4c");
  clock(282, 126, 51, -.12, "#9b693b");
  clock(385, 164, 55, .28, "#b28a4a");
  clock(442, 255, 47, -.2, "#9a6339");

  // Koala body behind candle
  const body = ctx.createRadialGradient(245, 355, 20, 256, 405, 170);
  body.addColorStop(0, "#b77bc4");
  body.addColorStop(.48, "#75458b");
  body.addColorStop(1, "#321d45");
  ellipse(256, 405, 132, 112, body, "#24142e", 3);

  // ears
  function ear(x, y, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const eg = ctx.createRadialGradient(-8, -10, 3, 0, 0, 52);
    eg.addColorStop(0, "#d39bd8");
    eg.addColorStop(.5, "#82509a");
    eg.addColorStop(1, "#352044");
    ellipse(0, 0, 52, 55, eg, "#24142e", 3);
    ellipse(0, 2, 32, 35, "#b874c1");
    ellipse(0, 2, 23, 27, "#6d3d82");
    for (let i = 0; i < 14; i++) {
      ctx.strokeStyle = `rgba(235,180,239,${rand(.12,.3)})`;
      ctx.lineWidth = rand(.5, 1.5);
      ctx.beginPath();
      ctx.moveTo(rand(-25, 25), rand(-25, 28));
      ctx.lineTo(rand(-38, 38), rand(-38, 38));
      ctx.stroke();
    }
    ctx.restore();
  }
  ear(151, 337, -.42);
  ear(361, 337, .42);

  // Koala head
  const head = ctx.createRadialGradient(225, 315, 15, 256, 355, 125);
  head.addColorStop(0, "#d29ade");
  head.addColorStop(.42, "#9b5eb0");
  head.addColorStop(.78, "#603678");
  head.addColorStop(1, "#321d45");
  ellipse(256, 357, 108, 101, head, "#24142e", 3);

  // fur texture
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(256, 357, 105, 98, 0, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 350; i++) {
    const x = rand(150, 362), y = rand(265, 450);
    if (((x - 256) / 108) ** 2 + ((y - 357) / 101) ** 2 < 1) {
      ctx.strokeStyle = Math.random() < .5 ? "rgba(235,180,240,.18)" : "rgba(45,20,62,.2)";
      ctx.lineWidth = rand(.4, 1.4);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + rand(-4, 4), y + rand(2, 8));
      ctx.stroke();
    }
  }
  ctx.restore();

  // eyes
  ellipse(218, 348, 18, 21, "#2b1832");
  ellipse(294, 348, 18, 21, "#2b1832");
  ellipse(214, 343, 6, 8, "rgba(255,255,255,.8)");
  ellipse(290, 343, 6, 8, "rgba(255,255,255,.8)");
  ellipse(220, 353, 3, 4, "#a97bc0");
  ellipse(296, 353, 3, 4, "#a97bc0");

  // muzzle and nose
  ellipse(256, 385, 43, 32, "rgba(216,158,220,.45)");
  const nose = ctx.createRadialGradient(248, 374, 2, 256, 382, 25);
  nose.addColorStop(0, "#5e4061");
  nose.addColorStop(.55, "#24172b");
  nose.addColorStop(1, "#100c16");
  ellipse(256, 380, 24, 18, nose, "#170e1d", 2);
  ctx.strokeStyle = "#3a203f";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(256, 397);
  ctx.quadraticCurveTo(250, 408, 240, 408);
  ctx.moveTo(256, 397);
  ctx.quadraticCurveTo(262, 408, 272, 408);
  ctx.stroke();

  // Stone candle pedestal
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.55)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 7;
  const base = ctx.createLinearGradient(190, 0, 322, 0);
  base.addColorStop(0, "#4d4b50");
  base.addColorStop(.25, "#a8a3a0");
  base.addColorStop(.52, "#d1cbc2");
  base.addColorStop(.8, "#777378");
  base.addColorStop(1, "#39383e");
  rounded(188, 286, 136, 38, 8, base, "#29272c", 3);
  ctx.restore();

  // candle shaft
  const stone = ctx.createLinearGradient(205, 0, 307, 0);
  stone.addColorStop(0, "#4a494e");
  stone.addColorStop(.18, "#8d8b8c");
  stone.addColorStop(.42, "#d0ccc3");
  stone.addColorStop(.62, "#a39f9e");
  stone.addColorStop(.85, "#66646a");
  stone.addColorStop(1, "#38373d");
  rounded(207, 137, 98, 157, 12, stone, "#29282d", 3);

  // stone top
  const top = ctx.createRadialGradient(240, 130, 4, 256, 139, 62);
  top.addColorStop(0, "#e0dcd2");
  top.addColorStop(.55, "#9d9a99");
  top.addColorStop(1, "#49484d");
  ellipse(256, 140, 49, 16, top, "#29282d", 3);

  // stone cracks and flecks
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(207, 137, 98, 157, 12);
  ctx.clip();
  for (let i = 0; i < 90; i++) {
    const x = rand(211, 301), y = rand(145, 290);
    ellipse(x, y, rand(.4, 2), rand(.3, 1.2), `rgba(40,38,42,${rand(.12,.4)})`);
  }
  ctx.strokeStyle = "rgba(45,43,47,.55)";
  ctx.lineWidth = 1.2;
  const cracks = [
    [[225,170],[232,181],[228,194],[238,207]],
    [[280,218],[271,229],[276,244],[266,258]],
    [[247,270],[252,278],[248,290]],
    [[294,158],[286,169],[291,181]]
  ];
  cracks.forEach(p => {
    ctx.beginPath();
    ctx.moveTo(...p[0]);
    for (let i = 1; i < p.length; i++) ctx.lineTo(...p[i]);
    ctx.stroke();
  });
  ctx.restore();

  // wax-like stone drip
  ctx.fillStyle = "#b9b5b1";
  ctx.beginPath();
  ctx.moveTo(216, 143);
  ctx.quadraticCurveTo(220, 157, 222, 166);
  ctx.quadraticCurveTo(225, 174, 229, 165);
  ctx.lineTo(231, 145);
  ctx.fill();

  // wick
  ctx.strokeStyle = "#211c1c";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(256, 139);
  ctx.quadraticCurveTo(253, 126, 258, 117);
  ctx.stroke();

  // flame glow
  const glow = ctx.createRadialGradient(257, 105, 2, 257, 105, 55);
  glow.addColorStop(0, "rgba(255,220,110,.45)");
  glow.addColorStop(.35, "rgba(255,150,50,.18)");
  glow.addColorStop(1, "rgba(255,120,30,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(200, 48, 115, 115);

  // flame
  ctx.beginPath();
  ctx.moveTo(257, 126);
  ctx.bezierCurveTo(238, 111, 250, 94, 260, 78);
  ctx.bezierCurveTo(262, 96, 278, 105, 270, 119);
  ctx.bezierCurveTo(267, 125, 262, 128, 257, 126);
  const flame = ctx.createLinearGradient(257, 78, 257, 128);
  flame.addColorStop(0, "#fff9c4");
  flame.addColorStop(.35, "#ffd34a");
  flame.addColorStop(.75, "#f07822");
  flame.addColorStop(1, "#a83b1e");
  ctx.fillStyle = flame;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(258, 119);
  ctx.bezierCurveTo(251, 110, 258, 101, 261, 96);
  ctx.bezierCurveTo(268, 108, 267, 116, 258, 119);
  ctx.fillStyle = "#fffde0";
  ctx.fill();

  // foreground vignette
  const vig = ctx.createRadialGradient(256, 250, 180, 256, 256, 370);
  vig.addColorStop(.55, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(0,0,0,.58)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}