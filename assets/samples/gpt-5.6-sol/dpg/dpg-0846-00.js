async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#080a0b"
  });

  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const canvas = document.createElement("canvas");
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.setAttribute("aria-label", "Six ornate vintage silver tablespoons arranged on dark velvet");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;

  function velvetBackground() {
    const base = ctx.createRadialGradient(245, 190, 20, 250, 255, 390);
    base.addColorStop(0, "#252829");
    base.addColorStop(.34, "#171a1b");
    base.addColorStop(.72, "#0d1011");
    base.addColorStop(1, "#050607");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.filter = "blur(22px)";
    const folds = [
      [-80, 75, 175, 50, 320, 180, 620, 112, "rgba(91,99,101,.12)", 39],
      [-70, 345, 110, 250, 260, 330, 590, 225, "rgba(105,112,113,.09)", 31],
      [-90, 505, 145, 360, 385, 520, 610, 350, "rgba(89,95,97,.08)", 42],
      [95, -50, 160, 105, 126, 300, 195, 570, "rgba(116,122,122,.055)", 27],
      [410, -40, 345, 130, 410, 320, 355, 575, "rgba(111,116,117,.055)", 25]
    ];
    for (const f of folds) {
      ctx.beginPath();
      ctx.moveTo(f[0], f[1]);
      ctx.bezierCurveTo(f[2], f[3], f[4], f[5], f[6], f[7]);
      ctx.strokeStyle = f[8];
      ctx.lineWidth = f[9];
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    ctx.filter = "blur(17px)";
    ctx.strokeStyle = "rgba(0,0,0,.4)";
    ctx.lineCap = "round";
    [
      [-25, 160, 145, 125, 305, 220, 560, 160],
      [-15, 390, 170, 305, 300, 420, 540, 322],
      [35, -15, 115, 130, 67, 330, 102, 545],
      [470, -20, 420, 155, 478, 320, 430, 550]
    ].forEach(p => {
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]);
      ctx.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]);
      ctx.lineWidth = 23;
      ctx.stroke();
    });
    ctx.restore();

    const grain = document.createElement("canvas");
    grain.width = grain.height = 256;
    const gx = grain.getContext("2d");
    const img = gx.createImageData(256, 256);
    let seed = 1847;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < img.data.length; i += 4) {
      const n = Math.floor(15 + random() * 28);
      img.data[i] = n;
      img.data[i + 1] = n + 2;
      img.data[i + 2] = n + 3;
      img.data[i + 3] = 25 + Math.floor(random() * 22);
    }
    gx.putImageData(img, 0, 0);
    ctx.save();
    ctx.globalAlpha = .38;
    ctx.globalCompositeOperation = "soft-light";
    ctx.fillStyle = ctx.createPattern(grain, "repeat");
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    const vignette = ctx.createRadialGradient(256, 240, 165, 256, 250, 370);
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(.68, "rgba(0,0,0,.08)");
    vignette.addColorStop(1, "rgba(0,0,0,.69)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, W, H);
  }

  function handlePath() {
    const p = new Path2D();
    p.moveTo(-7.1, -75);
    p.bezierCurveTo(-5.1, -34, -5.4, 39, -8.5, 82);
    p.bezierCurveTo(-9.8, 103, -17.8, 122, -22.1, 143);
    p.bezierCurveTo(-28.8, 175, -22.8, 198, 0, 213);
    p.bezierCurveTo(22.8, 198, 28.8, 175, 22.1, 143);
    p.bezierCurveTo(17.8, 122, 9.8, 103, 8.5, 82);
    p.bezierCurveTo(5.4, 39, 5.1, -34, 7.1, -75);
    p.closePath();
    return p;
  }

  function bowlPath() {
    const p = new Path2D();
    p.moveTo(0, -61);
    p.bezierCurveTo(-8, -67, -29.5, -91, -33.5, -121);
    p.bezierCurveTo(-38.3, -157, -23.5, -186.5, 0, -194);
    p.bezierCurveTo(23.5, -186.5, 38.3, -157, 33.5, -121);
    p.bezierCurveTo(29.5, -91, 8, -67, 0, -61);
    p.closePath();
    return p;
  }

  function reliefStroke(draw, width = 1.4, alpha = 1) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.translate(.65, .8);
    ctx.strokeStyle = `rgba(24,27,28,${.65 * alpha})`;
    ctx.lineWidth = width + 1.2;
    ctx.beginPath();
    draw(ctx);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.translate(-.45, -.6);
    ctx.strokeStyle = `rgba(248,249,244,${.78 * alpha})`;
    ctx.lineWidth = width;
    ctx.beginPath();
    draw(ctx);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = `rgba(95,99,98,${.55 * alpha})`;
    ctx.lineWidth = .45;
    ctx.beginPath();
    draw(ctx);
    ctx.stroke();
    ctx.restore();
  }

  function leaf(x, y, sx, sy, mirror = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx * mirror, sy);
    const p = new Path2D();
    p.moveTo(0, 0);
    p.bezierCurveTo(-5, -8, -7, -18, 0, -25);
    p.bezierCurveTo(7, -17, 7, -7, 0, 0);
    p.closePath();
    const g = ctx.createLinearGradient(-6, 0, 7, 0);
    g.addColorStop(0, "rgba(50,53,53,.75)");
    g.addColorStop(.38, "rgba(224,225,220,.88)");
    g.addColorStop(.68, "rgba(110,113,111,.78)");
    g.addColorStop(1, "rgba(242,243,238,.72)");
    ctx.fillStyle = g;
    ctx.fill(p);
    ctx.strokeStyle = "rgba(50,53,52,.75)";
    ctx.lineWidth = .7;
    ctx.stroke(p);
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(-1, -10, 1, -17, 0, -24);
    ctx.strokeStyle = "rgba(245,246,242,.72)";
    ctx.lineWidth = .55;
    ctx.stroke();
    ctx.restore();
  }

  function drawOrnaments(hp) {
    ctx.save();
    ctx.clip(hp);

    reliefStroke(c => {
      c.moveTo(0, 202);
      c.bezierCurveTo(-2, 187, -3, 174, 0, 160);
      c.bezierCurveTo(3, 143, 1, 123, 0, 107);
    }, 1.4);

    reliefStroke(c => {
      c.moveTo(-1, 196);
      c.bezierCurveTo(-13, 190, -20, 180, -18, 168);
      c.bezierCurveTo(-16, 158, -8, 156, -4, 147);
      c.bezierCurveTo(0, 137, -6, 127, -13, 124);
    }, 1.25);

    reliefStroke(c => {
      c.moveTo(1, 196);
      c.bezierCurveTo(13, 190, 20, 180, 18, 168);
      c.bezierCurveTo(16, 158, 8, 156, 4, 147);
      c.bezierCurveTo(0, 137, 6, 127, 13, 124);
    }, 1.25);

    reliefStroke(c => {
      c.moveTo(-19, 179);
      c.bezierCurveTo(-8, 181, -6, 170, -11, 164);
      c.bezierCurveTo(-17, 157, -20, 150, -17, 142);
    }, 1);

    reliefStroke(c => {
      c.moveTo(19, 179);
      c.bezierCurveTo(8, 181, 6, 170, 11, 164);
      c.bezierCurveTo(17, 157, 20, 150, 17, 142);
    }, 1);

    leaf(-7.4, 183, .72, .7, -1);
    leaf(7.4, 183, .72, .7, 1);
    leaf(-8, 156, .58, .64, -1);
    leaf(8, 156, .58, .64, 1);
    leaf(-5.5, 132, .46, .56, -1);
    leaf(5.5, 132, .46, .56, 1);

    const rose = ctx.createRadialGradient(-2, 0, 1, 0, 0, 12);
    rose.addColorStop(0, "#f3f3ed");
    rose.addColorStop(.28, "#8b8e8c");
    rose.addColorStop(.55, "#e8e9e4");
    rose.addColorStop(.78, "#666968");
    rose.addColorStop(1, "#d9dad5");
    ctx.fillStyle = rose;
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.translate(0, 118);
      ctx.rotate(i * Math.PI * 2 / 5);
      ctx.beginPath();
      ctx.ellipse(0, -5.4, 3.1, 6.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(43,45,45,.65)";
      ctx.lineWidth = .55;
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 118, 3.1, 0, Math.PI * 2);
    ctx.fillStyle = "#d9dad5";
    ctx.fill();
    ctx.strokeStyle = "rgba(45,47,47,.7)";
    ctx.lineWidth = .6;
    ctx.stroke();

    reliefStroke(c => {
      c.moveTo(-7, 101);
      c.bezierCurveTo(-2, 95, -1, 87, 0, 77);
      c.bezierCurveTo(1, 87, 2, 95, 7, 101);
    }, .9, .85);

    reliefStroke(c => {
      c.moveTo(-6, 71);
      c.bezierCurveTo(-1, 65, -1, 54, 0, 45);
      c.bezierCurveTo(1, 54, 1, 65, 6, 71);
    }, .8, .7);

    ctx.restore();

    ctx.save();
    ctx.font = "3.5px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(48,50,49,.6)";
    ctx.fillText("1847", 0, 91);
    ctx.font = "2.6px Georgia, serif";
    ctx.fillText("ROGERS BROS", 0, 95);
    ctx.restore();
  }

  function drawSpoon(x, y, angle, scale, index) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    const hp = handlePath();
    const bp = bowlPath();

    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.82)";
    ctx.shadowBlur = 11;
    ctx.shadowOffsetX = 5;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = "rgba(0,0,0,.6)";
    ctx.fill(hp);
    ctx.fill(bp);
    ctx.restore();

    const hg = ctx.createLinearGradient(-28, 0, 28, 0);
    hg.addColorStop(0, "#555958");
    hg.addColorStop(.08, "#c7c9c5");
    hg.addColorStop(.19, "#f5f5ef");
    hg.addColorStop(.31, "#8f9290");
    hg.addColorStop(.49, "#e8e9e4");
    hg.addColorStop(.63, "#737776");
    hg.addColorStop(.82, "#f2f3ed");
    hg.addColorStop(1, "#666a69");
    ctx.fillStyle = hg;
    ctx.fill(hp);

    ctx.strokeStyle = "rgba(26,29,29,.95)";
    ctx.lineWidth = 1.25;
    ctx.stroke(hp);
    ctx.save();
    ctx.translate(-.65, -.45);
    ctx.strokeStyle = "rgba(255,255,249,.7)";
    ctx.lineWidth = .7;
    ctx.stroke(hp);
    ctx.restore();

    drawOrnaments(hp);

    const bg = ctx.createRadialGradient(-10 + index % 3, -146, 4, 1, -138, 47);
    bg.addColorStop(0, "#f8f8f2");
    bg.addColorStop(.16, "#b8bbb9");
    bg.addColorStop(.42, "#646968");
    bg.addColorStop(.68, "#cfd1cd");
    bg.addColorStop(.87, "#858987");
    bg.addColorStop(1, "#ecece6");
    ctx.fillStyle = bg;
    ctx.fill(bp);

    ctx.save();
    ctx.clip(bp);
    const cavity = ctx.createRadialGradient(6, -141, 2, 0, -139, 34);
    cavity.addColorStop(0, "rgba(38,43,43,.55)");
    cavity.addColorStop(.34, "rgba(82,87,86,.38)");
    cavity.addColorStop(.68, "rgba(232,233,228,.16)");
    cavity.addColorStop(1, "rgba(255,255,250,.52)");
    ctx.fillStyle = cavity;
    ctx.beginPath();
    ctx.ellipse(0, -139, 30.2, 48.8, 0, 0, Math.PI * 2);
    ctx.fill();

    const shine = ctx.createLinearGradient(-29, -180, 29, -95);
    shine.addColorStop(0, "rgba(255,255,255,0)");
    shine.addColorStop(.35, "rgba(255,255,250,.5)");
    shine.addColorStop(.47, "rgba(255,255,255,.1)");
    shine.addColorStop(.72, "rgba(255,255,250,.42)");
    shine.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = shine;
    ctx.beginPath();
    ctx.ellipse(-9, -148, 10, 41, -.18, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,250,.68)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(-3, -141, 28.4, 46.7, 0, Math.PI * .94, Math.PI * 1.87);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = "rgba(27,30,30,.92)";
    ctx.lineWidth = 1.35;
    ctx.stroke(bp);
    ctx.save();
    ctx.translate(-.7, -.6);
    ctx.strokeStyle = "rgba(255,255,250,.72)";
    ctx.lineWidth = .72;
    ctx.stroke(bp);
    ctx.restore();

    ctx.restore();
  }

  velvetBackground();

  const spoons = [
    [47, 249, -0.045, .96],
    [129, 244, -0.024, .98],
    [211, 240, -0.010, 1.00],
    [295, 240, 0.011, 1.00],
    [379, 244, 0.026, .98],
    [463, 249, 0.047, .96]
  ];

  for (let i = 0; i < spoons.length; i++) {
    drawSpoon(...spoons[i], i);
  }

  const foreground = ctx.createLinearGradient(0, 390, 0, 512);
  foreground.addColorStop(0, "rgba(0,0,0,0)");
  foreground.addColorStop(1, "rgba(0,0,0,.18)");
  ctx.fillStyle = foreground;
  ctx.fillRect(0, 360, W, 152);
}