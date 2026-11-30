async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#9fd6e7";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  const rand = (() => {
    let s = 918273;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  })();

  function lerp(a, b, t) { return a + (b - a) * t; }

  function ellipse(x, y, rx, ry, fill, rotation = 0, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function drawSky() {
    const sky = ctx.createLinearGradient(0, 0, 0, 330);
    sky.addColorStop(0, "#76bddb");
    sky.addColorStop(0.55, "#a9dce8");
    sky.addColorStop(1, "#d9ebd8");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, 350);

    const sun = ctx.createRadialGradient(394, 88, 5, 394, 88, 92);
    sun.addColorStop(0, "rgba(255,248,198,.94)");
    sun.addColorStop(.22, "rgba(255,238,163,.45)");
    sun.addColorStop(1, "rgba(255,238,163,0)");
    ctx.fillStyle = sun;
    ctx.fillRect(295, 0, 210, 190);

    ctx.fillStyle = "rgba(255,255,255,.5)";
    ellipse(90, 98, 59, 15, "rgba(255,255,255,.25)", -.04);
    ellipse(133, 91, 43, 18, "rgba(255,255,255,.3)", .03);
    ellipse(202, 65, 52, 13, "rgba(255,255,255,.19)", -.02);
    ellipse(454, 132, 58, 14, "rgba(255,255,255,.18)", .04);
  }

  function distantTrees() {
    ctx.save();
    ctx.filter = "blur(3px)";
    const back = ctx.createLinearGradient(0, 180, 0, 330);
    back.addColorStop(0, "#77aa84");
    back.addColorStop(1, "#52805e");
    ctx.fillStyle = back;
    ctx.beginPath();
    ctx.moveTo(0, 276);
    for (let x = 0; x <= W; x += 18) {
      const y = 250 - Math.sin(x * .045) * 15 - rand() * 25;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, 350);
    ctx.lineTo(0, 350);
    ctx.closePath();
    ctx.fill();

    for (let i = 0; i < 34; i++) {
      const x = rand() * 540 - 15;
      const y = 210 + rand() * 75;
      const r = 18 + rand() * 29;
      ellipse(x, y, r * 1.3, r, `rgba(${48 + rand() * 35},${108 + rand() * 42},${73 + rand() * 25},.7)`);
    }
    ctx.restore();
  }

  function ground() {
    const g = ctx.createLinearGradient(0, 270, 0, H);
    g.addColorStop(0, "#6d9d58");
    g.addColorStop(.35, "#477c43");
    g.addColorStop(1, "#1f4f31");
    ctx.fillStyle = g;
    ctx.fillRect(0, 270, W, 242);

    ctx.fillStyle = "rgba(196,181,104,.32)";
    ctx.beginPath();
    ctx.moveTo(-20, 430);
    ctx.bezierCurveTo(110, 360, 222, 410, 304, 365);
    ctx.bezierCurveTo(376, 329, 465, 350, 535, 320);
    ctx.lineTo(535, 410);
    ctx.bezierCurveTo(420, 425, 335, 444, 245, 458);
    ctx.bezierCurveTo(130, 478, 53, 470, -20, 495);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(226,202,130,.16)";
    ctx.beginPath();
    ctx.moveTo(-10, 489);
    ctx.bezierCurveTo(113, 420, 258, 455, 510, 365);
    ctx.lineTo(510, 395);
    ctx.bezierCurveTo(290, 491, 130, 485, -10, 512);
    ctx.fill();
  }

  function grassBlade(x, y, h, lean, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * .4, y - h * .55, x + lean, y - h);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function grasses() {
    for (let i = 0; i < 360; i++) {
      const x = rand() * 530 - 10;
      const y = 315 + rand() * 205;
      const h = 7 + rand() * 34;
      const lean = (rand() - .5) * 18;
      const c = rand() > .35 ? "rgba(30,91,43,.55)" : "rgba(117,143,63,.62)";
      grassBlade(x, y, h, lean, c, .45 + rand() * 1.25);
    }
  }

  function stem(x, y, top, lean, color = "#285e38", width = 2) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - lean * .25, y - (y - top) * .36, x + lean * .6, top + 35, x + lean, top);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function leaf(x, y, size, rot, color = "#397746") {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const gr = ctx.createLinearGradient(-size, 0, size, 0);
    gr.addColorStop(0, "#234f35");
    gr.addColorStop(.55, color);
    gr.addColorStop(1, "#84a954");
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(size * .45, -size * .85, size * 1.18, -size * .72, size * 1.45, -.12 * size);
    ctx.bezierCurveTo(size * .95, size * .5, size * .35, size * .55, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  function daisy(x, y, scale, petal = "#fff9dc", center = "#d99525", rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    for (let i = 0; i < 11; i++) {
      ctx.rotate(Math.PI * 2 / 11);
      const pg = ctx.createLinearGradient(0, -8 * scale, 0, -27 * scale);
      pg.addColorStop(0, "#fffef0");
      pg.addColorStop(1, petal);
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.ellipse(0, -18 * scale, 7 * scale, 19 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const cg = ctx.createRadialGradient(-2 * scale, -2 * scale, 1, 0, 0, 12 * scale);
    cg.addColorStop(0, "#ffe99a");
    cg.addColorStop(.5, center);
    cg.addColorStop(1, "#9b5b19");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, 11 * scale, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 16; i++) {
      const a = rand() * Math.PI * 2;
      const r = rand() * 8 * scale;
      ellipse(Math.cos(a) * r, Math.sin(a) * r, .9 * scale, .9 * scale, "#754617");
    }
    ctx.restore();
  }

  function poppy(x, y, scale, color, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const p = ctx.createRadialGradient(-5 * scale, -13 * scale, 2, 0, -10 * scale, 30 * scale);
    p.addColorStop(0, "#ffb04e");
    p.addColorStop(.25, color);
    p.addColorStop(1, "#8d1831");
    for (let i = 0; i < 5; i++) {
      ctx.rotate(Math.PI * 2 / 5);
      ctx.fillStyle = p;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-19 * scale, -4 * scale, -24 * scale, -28 * scale, 0, -34 * scale);
      ctx.bezierCurveTo(23 * scale, -28 * scale, 18 * scale, -5 * scale, 0, 0);
      ctx.fill();
    }
    ctx.fillStyle = "#2c2522";
    ctx.beginPath();
    ctx.arc(0, -8 * scale, 7 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d7a62f";
    for (let i = 0; i < 9; i++) {
      const a = i * Math.PI * 2 / 9;
      ellipse(Math.cos(a) * 9 * scale, -8 * scale + Math.sin(a) * 9 * scale, 1.3 * scale, 3 * scale, "#edc04d", a);
    }
    ctx.restore();
  }

  function lavender(x, y, scale, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    for (let i = 0; i < 8; i++) {
      const yy = -i * 7 * scale;
      ellipse(-4 * scale, yy, 5 * scale, 8 * scale, "#7864a9", -.45);
      ellipse(4 * scale, yy - 3 * scale, 5 * scale, 8 * scale, "#987fc0", .45);
    }
    ctx.restore();
  }

  function flowers() {
    const far = [
      [39, 345, 0.55], [101, 315, .45], [158, 354, .53], [230, 318, .46],
      [298, 337, .52], [369, 313, .5], [452, 342, .57]
    ];
    far.forEach(([x, y, s]) => {
      stem(x, y + 35, y, (rand() - .5) * 12, "#477842", 1.3);
      daisy(x, y, s, "#f5eed1", "#d89d2b");
    });

    for (let i = 0; i < 18; i++) {
      const x = 12 + rand() * 490, y = 300 + rand() * 110, s = .28 + rand() * .34;
      stem(x, y + 42, y, (rand() - .5) * 17, "#2e693b", 1.2);
      lavender(x, y + 5, s, (rand() - .5) * .3);
    }

    const main = [
      [75, 399, 1.22, "#e95849"], [166, 417, .98, "#ef7660"], [285, 392, 1.15, "#db4051"],
      [412, 409, 1.05, "#ed7659"], [494, 372, .78, "#e64c4c"]
    ];
    main.forEach(([x, y, s, c], i) => {
      stem(x, 515, y, (i % 2 ? -10 : 12), "#275d38", 2.7);
      leaf(x - 12, y + 65, 13, -2.6, "#3d8245");
      leaf(x + 9, y + 90, 15, -.45, "#4c8c4a");
      poppy(x, y, s, c, (i - 2) * .05);
    });

    const daisies = [[28,468,1.15],[135,475,1.2],[221,449,.85],[355,470,1.35],[468,468,1.28]];
    daisies.forEach(([x,y,s]) => {
      stem(x, 520, y, (rand()-.5)*15, "#245a36", 2.2);
      leaf(x + 9, y + 48, 14, -.4);
      daisy(x, y, s, "#fffbe6", "#d89b28", rand() * .3);
    });
  }

  function butterfly(x, y, scale, hue, phase, t) {
    const flap = Math.sin(t * 8 + phase) * .23;
    const drift = Math.sin(t * 1.7 + phase) * 3;
    ctx.save();
    ctx.translate(x + drift, y + Math.sin(t * 2.1 + phase) * 4);
    ctx.rotate(Math.sin(t * 1.4 + phase) * .12);
    ctx.scale(scale, scale);
    ctx.globalAlpha = .94;

    function wing(side, upper, color1, color2) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(side * flap);
      const g = ctx.createLinearGradient(0, -32, 28, 10);
      g.addColorStop(0, color1);
      g.addColorStop(.7, color2);
      g.addColorStop(1, "rgba(36,52,55,.9)");
      ctx.fillStyle = g;
      ctx.beginPath();
      if (upper) {
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(4, -28, 22, -42, 37, -29);
        ctx.bezierCurveTo(45, -17, 29, -3, 0, 4);
      } else {
        ctx.moveTo(0, 2);
        ctx.bezierCurveTo(20, 1, 30, 12, 22, 23);
        ctx.bezierCurveTo(14, 29, 3, 17, 0, 5);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(33,50,50,.65)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ellipse(24, -20, 3.5, 7, "rgba(255,242,179,.8)", -.3);
      ellipse(19, -4, 2.3, 4, "rgba(255,255,220,.7)", -.5);
      ctx.restore();
    }

    wing(-1, true, `hsl(${hue},85%,72%)`, `hsl(${hue + 18},65%,42%)`);
    wing(1, true, `hsl(${hue},85%,72%)`, `hsl(${hue + 18},65%,42%)`);
    wing(-1, false, `hsl(${hue + 8},75%,60%)`, `hsl(${hue + 25},65%,35%)`);
    wing(1, false, `hsl(${hue + 8},75%,60%)`, `hsl(${hue + 25},65%,35%)`);

    ctx.strokeStyle = "#3b3025";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(0, 15);
    ctx.stroke();
    ellipse(0, -13, 3, 8, "#352820");
    ctx.beginPath();
    ctx.moveTo(-1, -13);
    ctx.quadraticCurveTo(-10, -26, -15, -24);
    ctx.moveTo(1, -13);
    ctx.quadraticCurveTo(10, -26, 15, -24);
    ctx.strokeStyle = "#433229";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  const butterflies = [
    [94, 240, .72, 32, 0], [209, 278, .58, 205, 1.8], [349, 219, .72, 48, 3],
    [438, 295, .58, 274, 4.2], [271, 147, .48, 12, 5.1]
  ];

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    drawSky();
    distantTrees();
    ground();
    grasses();
    flowers();

    butterflies.forEach(([x,y,s,h,p], i) => {
      butterfly(x, y, s, h, p, t);
    });

    for (let i = 0; i < 24; i++) {
      const x = (i * 47 + 13) % 520;
      const y = 300 + ((i * 83) % 210);
      ellipse(x, y, 1.1, .55, "rgba(218,230,153,.42)", .2);
    }

    const vignette = ctx.createRadialGradient(256, 250, 180, 256, 260, 380);
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(1, "rgba(8,39,25,.2)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, W, H);
    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}