async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    width: "512px",
    height: "512px",
    overflow: "hidden",
    background: "#8ebc76"
  });

  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const makeCanvas = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 512 * dpr;
    canvas.height = 512 * dpr;
    Object.assign(canvas.style, {
      position: "absolute",
      inset: "0",
      width: "512px",
      height: "512px"
    });
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return [canvas, ctx];
  };

  const [background, bg] = makeCanvas();
  const [animation, fg] = makeCanvas();
  stage.append(background, animation);

  let seed = 824731;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const range = (a, b) => a + (b - a) * random();

  function ellipse(ctx, x, y, rx, ry, color, rotation = 0, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function line(ctx, x1, y1, x2, y2, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  // Sunlit sky and distant garden.
  let grad = bg.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#d9eef0");
  grad.addColorStop(0.25, "#bddcc5");
  grad.addColorStop(0.52, "#7faa71");
  grad.addColorStop(1, "#315b2e");
  bg.fillStyle = grad;
  bg.fillRect(0, 0, 512, 512);

  const sun = bg.createRadialGradient(92, 40, 5, 92, 40, 190);
  sun.addColorStop(0, "rgba(255,250,211,.82)");
  sun.addColorStop(0.25, "rgba(255,246,196,.32)");
  sun.addColorStop(1, "rgba(255,255,220,0)");
  bg.fillStyle = sun;
  bg.fillRect(0, 0, 300, 270);

  // Soft-focus distant shrubbery.
  bg.save();
  bg.filter = "blur(13px)";
  for (let i = 0; i < 80; i++) {
    const x = range(-30, 542);
    const y = range(90, 320);
    const r = range(18, 58);
    const colors = ["#477b42", "#568a4a", "#719b57", "#335f37", "#8cac67"];
    ellipse(bg, x, y, r, r * range(.6, 1.1), colors[(random() * colors.length) | 0], range(-1, 1), range(.35, .75));
  }
  bg.restore();

  // Background light bokeh.
  bg.save();
  bg.globalCompositeOperation = "screen";
  bg.filter = "blur(2px)";
  for (let i = 0; i < 38; i++) {
    const x = range(0, 512), y = range(25, 315), r = range(2, 12);
    const b = bg.createRadialGradient(x, y, 0, x, y, r);
    b.addColorStop(0, `rgba(255,255,221,${range(.12, .45)})`);
    b.addColorStop(1, "rgba(255,255,230,0)");
    bg.fillStyle = b;
    bg.beginPath();
    bg.arc(x, y, r, 0, Math.PI * 2);
    bg.fill();
  }
  bg.restore();

  // Fine grass and stems.
  for (let i = 0; i < 420; i++) {
    const x = range(-10, 522);
    const y = range(330, 535);
    const h = range(18, 150) * (0.55 + (y - 330) / 240);
    const bend = range(-25, 25);
    bg.save();
    bg.globalAlpha = range(.16, .72);
    bg.strokeStyle = random() < .5 ? "#214d28" : random() < .5 ? "#517d34" : "#789747";
    bg.lineWidth = range(.35, 1.7);
    bg.beginPath();
    bg.moveTo(x, y);
    bg.quadraticCurveTo(x + bend * .2, y - h * .55, x + bend, y - h);
    bg.stroke();
    bg.restore();
  }

  function leaf(ctx, x, y, size, angle, color, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    const g = ctx.createLinearGradient(-size, 0, size, 0);
    g.addColorStop(0, "#173e22");
    g.addColorStop(.48, color);
    g.addColorStop(1, "#78a751");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(size * .35, -size * .45, size * .95, -size * .28, size, 0);
    ctx.bezierCurveTo(size * .62, size * .32, size * .2, size * .31, 0, 0);
    ctx.fill();
    ctx.strokeStyle = "rgba(220,240,166,.25)";
    ctx.lineWidth = .55;
    ctx.beginPath();
    ctx.moveTo(size * .08, 0);
    ctx.lineTo(size * .84, 0);
    ctx.stroke();
    ctx.restore();
  }

  for (let i = 0; i < 105; i++) {
    leaf(
      bg,
      range(0, 512),
      range(270, 515),
      range(7, 25),
      range(-Math.PI, Math.PI),
      random() < .5 ? "#3f732e" : "#59833a",
      range(.35, .9)
    );
  }

  function daisy(ctx, x, y, size, hue, tilt = 0, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.globalAlpha = alpha;
    const petals = 10 + ((size / 3) | 0);
    for (let i = 0; i < petals; i++) {
      const a = i / petals * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      const pg = ctx.createLinearGradient(0, 0, 0, -size);
      pg.addColorStop(0, hue.shadow);
      pg.addColorStop(.5, hue.main);
      pg.addColorStop(1, hue.light);
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.moveTo(-size * .12, 0);
      ctx.bezierCurveTo(-size * .45, -size * .35, -size * .29, -size * .92, 0, -size);
      ctx.bezierCurveTo(size * .31, -size * .9, size * .4, -size * .34, size * .12, 0);
      ctx.fill();
      ctx.restore();
    }
    const cg = ctx.createRadialGradient(-size * .12, -size * .14, 0, 0, 0, size * .33);
    cg.addColorStop(0, "#fff5a0");
    cg.addColorStop(.35, "#e9b633");
    cg.addColorStop(1, "#875019");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, size * .31, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 18; i++) {
      const a = random() * Math.PI * 2, r = random() * size * .22;
      ellipse(ctx, Math.cos(a) * r, Math.sin(a) * r, size * .025, size * .025, "#5f3c13");
    }
    ctx.restore();
  }

  function fivePetal(ctx, x, y, size, color1, color2, center, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate(i * Math.PI * 2 / 5);
      const g = ctx.createRadialGradient(0, -size * .15, 0, 0, -size * .5, size);
      g.addColorStop(0, color2);
      g.addColorStop(1, color1);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-size * .55, -size * .22, -size * .53, -size, 0, -size);
      ctx.bezierCurveTo(size * .53, -size, size * .55, -size * .22, 0, 0);
      ctx.fill();
      ctx.restore();
    }
    ellipse(ctx, 0, 0, size * .23, size * .23, center);
    ctx.restore();
  }

  const white = { shadow: "#c9d5d0", main: "#f5f3e9", light: "#ffffff" };
  const pink = { shadow: "#a94b76", main: "#e58bad", light: "#ffd8e5" };
  const yellow = { shadow: "#d58a20", main: "#f6c84c", light: "#fff1a0" };

  // Distant flower field.
  for (let i = 0; i < 150; i++) {
    const x = range(0, 512), y = range(215, 420);
    const size = range(1.4, 4.5) * (0.7 + (y - 215) / 260);
    const colors = ["#fff6cf", "#f09abb", "#d5b5ea", "#f3ce4c", "#eef4e7"];
    ellipse(bg, x, y, size, size * range(.55, 1), colors[(random() * colors.length) | 0], 0, range(.4, .9));
    ellipse(bg, x, y, size * .25, size * .25, "#a36c25", 0, .7);
  }

  const flowers = [];
  for (let i = 0; i < 42; i++) {
    const y = range(300, 510);
    flowers.push({
      x: range(-10, 522),
      y,
      size: range(5, 12) * (.65 + (y - 280) / 220),
      type: random(),
      tilt: range(-.3, .3)
    });
  }
  flowers.sort((a, b) => a.y - b.y);

  for (const f of flowers) {
    const stemTop = f.y + f.size * .05;
    const stemBottom = Math.min(530, f.y + range(35, 110));
    line(bg, f.x, stemBottom, f.x + f.tilt * 14, stemTop, "#315f2d", Math.max(1, f.size * .12), .88);
    if (f.size > 9) {
      leaf(bg, f.x, f.y + f.size * 2.4, f.size * .8, f.tilt > 0 ? 2.7 : .35, "#4d823a", .9);
    }

    if (f.type < .32) {
      daisy(bg, f.x, f.y, f.size, white, f.tilt);
    } else if (f.type < .54) {
      daisy(bg, f.x, f.y, f.size, pink, f.tilt);
    } else if (f.type < .68) {
      daisy(bg, f.x, f.y, f.size, yellow, f.tilt);
    } else if (f.type < .84) {
      fivePetal(bg, f.x, f.y, f.size, "#a65bd2", "#e9b7fa", "#f1ca45");
    } else {
      fivePetal(bg, f.x, f.y, f.size, "#d64d65", "#ffacb3", "#f7d342");
    }
  }

  // Lavender and small vertical flower spikes.
  for (let i = 0; i < 19; i++) {
    const x = range(15, 500), base = range(390, 535), h = range(55, 130);
    line(bg, x, base, x + range(-8, 8), base - h, "#315c32", range(.7, 1.5), .8);
    for (let j = 0; j < 11; j++) {
      const yy = base - h + j * h / 15;
      const xx = x + range(-8, 8);
      ellipse(bg, xx, yy, range(2, 4), range(4, 7), random() < .5 ? "#7952a4" : "#b693d1", range(-.7, .7), .72);
    }
  }

  // Foreground shadow vignette and sun haze.
  const vignette = bg.createRadialGradient(255, 235, 150, 255, 260, 390);
  vignette.addColorStop(.45, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(12,34,13,.38)");
  bg.fillStyle = vignette;
  bg.fillRect(0, 0, 512, 512);

  const butterflies = [
    { x: 153, y: 151, size: 15, kind: "monarch", phase: .2, speed: 1.15, drift: 10, angle: -.18 },
    { x: 350, y: 103, size: 11, kind: "yellow", phase: 2.4, speed: 1.45, drift: 13, angle: .24 },
    { x: 392, y: 241, size: 17, kind: "blue", phase: 4.1, speed: 1.05, drift: 8, angle: -.35 },
    { x: 250, y: 274, size: 9, kind: "white", phase: 1.3, speed: 1.65, drift: 7, angle: .18 },
    { x: 88, y: 256, size: 8, kind: "orange", phase: 3.4, speed: 1.35, drift: 11, angle: -.3 }
  ];

  function butterfly(ctx, x, y, s, flap, angle, kind) {
    const palettes = {
      monarch: ["#f58228", "#ffad36", "#171611", "#fff1c8"],
      yellow: ["#e7ca35", "#fff278", "#58431d", "#fff9c3"],
      blue: ["#287ec2", "#79cde0", "#172d48", "#d7fbff"],
      white: ["#e6eee7", "#ffffff", "#50574f", "#fffbd5"],
      orange: ["#d85c32", "#ff9b4c", "#3d241a", "#ffe2ad"]
    };
    const p = palettes[kind];
    const wing = Math.max(.16, Math.abs(flap));

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(1, .96);
    ctx.shadowColor = "rgba(0,0,0,.28)";
    ctx.shadowBlur = s * .35;
    ctx.shadowOffsetY = s * .17;

    function drawWing(side) {
      ctx.save();
      ctx.scale(side * wing, 1);

      const wg = ctx.createLinearGradient(0, -s, side * s, s);
      wg.addColorStop(0, p[1]);
      wg.addColorStop(.7, p[0]);
      wg.addColorStop(1, p[2]);
      ctx.fillStyle = wg;
      ctx.strokeStyle = p[2];
      ctx.lineWidth = Math.max(.8, s * .1);

      ctx.beginPath();
      ctx.moveTo(side * s * .08, -s * .05);
      ctx.bezierCurveTo(side * s * .25, -s * 1.05, side * s * 1.16, -s * 1.18, side * s * 1.12, -s * .33);
      ctx.bezierCurveTo(side * s * 1.05, s * .2, side * s * .45, s * .18, side * s * .08, -s * .05);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(side * s * .03, 0);
      ctx.bezierCurveTo(side * s * .35, s * .16, side * s * .92, s * .18, side * s * .78, s * .76);
      ctx.bezierCurveTo(side * s * .54, s * 1.05, side * s * .13, s * .57, side * s * .03, 0);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = p[2];
      ctx.lineWidth = Math.max(.45, s * .045);
      ctx.globalAlpha = .72;
      for (const f of [.38, .65, .86]) {
        ctx.beginPath();
        ctx.moveTo(side * s * .1, -s * .03);
        ctx.lineTo(side * s * f, -s * (.18 + f * .55));
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(side * s * .1, s * .08);
      ctx.lineTo(side * s * .67, s * .66);
      ctx.stroke();

      if (kind === "monarch" || kind === "orange") {
        ctx.globalAlpha = 1;
        for (let i = 0; i < 5; i++) {
          ellipse(ctx, side * s * (.47 + i * .12), -s * (.69 + Math.sin(i) * .15), s * .055, s * .075, p[3]);
        }
        for (let i = 0; i < 3; i++) {
          ellipse(ctx, side * s * (.38 + i * .17), s * (.38 + i * .1), s * .045, s * .055, p[3]);
        }
      }
      ctx.restore();
    }

    drawWing(-1);
    drawWing(1);
    ctx.shadowBlur = 0;

    ctx.strokeStyle = p[2];
    ctx.lineWidth = Math.max(.55, s * .06);
    ctx.beginPath();
    ctx.moveTo(-s * .03, -s * .58);
    ctx.quadraticCurveTo(-s * .28, -s * .96, -s * .48, -s * 1.02);
    ctx.moveTo(s * .03, -s * .58);
    ctx.quadraticCurveTo(s * .28, -s * .96, s * .48, -s * 1.02);
    ctx.stroke();

    ellipse(ctx, 0, s * .05, s * .105, s * .68, p[2]);
    ellipse(ctx, 0, -s * .57, s * .16, s * .18, "#171812");
    ellipse(ctx, -s * .055, -s * .61, s * .025, s * .025, "#eee5c6");
    ctx.restore();
  }

  const start = performance.now();
  function animate(now) {
    if (!stage.isConnected) return;
    const t = (now - start) / 1000;
    fg.clearRect(0, 0, 512, 512);

    for (const b of butterflies) {
      const x = b.x + Math.sin(t * .58 + b.phase) * b.drift + Math.sin(t * 1.7 + b.phase) * 2;
      const y = b.y + Math.sin(t * .83 + b.phase * 1.7) * b.drift * .45;
      const flap = Math.sin(t * 8.5 * b.speed + b.phase);
      const angle = b.angle + Math.sin(t * .7 + b.phase) * .09;
      butterfly(fg, x, y, b.size, flap, angle, b.kind);
    }

    // Tiny airborne pollen motes.
    fg.save();
    fg.globalCompositeOperation = "screen";
    for (let i = 0; i < 18; i++) {
      const px = (i * 71.3 + t * (3 + i % 4) * 2.2) % 550 - 20;
      const py = 55 + ((i * 93.7 + Math.sin(t * .4 + i) * 24) % 330);
      ellipse(fg, px, py, 1 + i % 3 * .35, 1 + i % 3 * .35, "#fff5ba", 0, .18 + (i % 5) * .04);
    }
    fg.restore();

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}