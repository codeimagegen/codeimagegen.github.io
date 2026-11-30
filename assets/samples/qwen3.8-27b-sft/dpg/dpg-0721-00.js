async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    background: "#159fc7"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.max(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 918273;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const W = 512, H = 512;

  const skyGradient = ctx.createLinearGradient(0, 0, 0, H);
  skyGradient.addColorStop(0, "#49cce8");
  skyGradient.addColorStop(0.2, "#22b8da");
  skyGradient.addColorStop(0.5, "#099bc2");
  skyGradient.addColorStop(0.78, "#057ba9");
  skyGradient.addColorStop(1, "#035d87");
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(105, 18, 0, 105, 18, 275);
  glow.addColorStop(0, "rgba(218,250,255,.42)");
  glow.addColorStop(0.28, "rgba(125,231,246,.18)");
  glow.addColorStop(1, "rgba(0,91,142,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Soft, cloud-like variations in the reflected sky.
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.filter = "blur(13px)";
  for (let i = 0; i < 24; i++) {
    const x = random() * W;
    const y = random() * H;
    const rx = 28 + random() * 90;
    const ry = 4 + random() * 16;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
    g.addColorStop(0, `rgba(183,242,252,${0.025 + random() * 0.075})`);
    g.addColorStop(1, "rgba(120,220,240,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, random() * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Fine moving-water grain.
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  for (let i = 0; i < 850; i++) {
    const x = random() * W;
    const y = random() * H;
    const length = 2 + random() * 15;
    const alpha = 0.018 + random() * 0.055;
    ctx.strokeStyle = random() > 0.45
      ? `rgba(224,253,255,${alpha})`
      : `rgba(0,65,111,${alpha})`;
    ctx.lineWidth = 0.35 + random() * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + length * 0.5,
      y + (random() - 0.5) * 1.8,
      x + length,
      y + (random() - 0.5) * 1.2
    );
    ctx.stroke();
  }
  ctx.restore();

  // Horizontal ripples in distant water.
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 72; i++) {
    const y = 18 + random() * 475;
    const x = random() * (W - 40);
    const len = 8 + random() * 46;
    ctx.globalAlpha = 0.025 + random() * 0.08;
    ctx.strokeStyle = random() > 0.45 ? "#d9fbff" : "#006b9a";
    ctx.lineWidth = 0.5 + random() * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + len * .28, y - 1.2,
      x + len * .7, y + 1.4,
      x + len, y
    );
    ctx.stroke();
  }
  ctx.restore();

  function ripple(x, y, rx, ry, alpha = 0.35, phase = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(phase);
    ctx.lineCap = "round";

    const shadow = ctx.createRadialGradient(0, 2, 0, 0, 2, rx);
    shadow.addColorStop(0, "rgba(0,55,89,0)");
    shadow.addColorStop(.58, `rgba(0,57,90,${alpha * .13})`);
    shadow.addColorStop(1, "rgba(0,47,80,0)");
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(0, 2, rx * 1.04, ry * 1.05, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 3; i++) {
      const inset = i * 5.5;
      ctx.beginPath();
      ctx.ellipse(0, i * .8, rx - inset, ry - inset * .22, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(215,252,255,${alpha * (1 - i * .22)})`;
      ctx.lineWidth = i === 0 ? 1.15 : .65;
      ctx.shadowColor = "rgba(0,69,103,.32)";
      ctx.shadowBlur = 1;
      ctx.stroke();
    }

    ctx.restore();
  }

  function petalPath(len, width, bend, asymmetry) {
    const p = new Path2D();
    p.moveTo(0, -2.1);
    p.bezierCurveTo(
      width * .42, -len * .18,
      width * (1 + asymmetry), -len * .58,
      len, -len * .84
    );
    p.bezierCurveTo(
      len + bend, -len * .97,
      len * .88, -len * 1.08,
      len * .55, -len * 1.085
    );
    p.bezierCurveTo(
      len * .2, -len * 1.06,
      width * .18, -len * .55,
      0, -2.1
    );
    p.closePath();
    return p;
  }

  function drawWaterLily(x, y, scale, rotation, variant = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(scale, scale);

    // Water displaced around the flower.
    ripple(0, 1, 67, 23, .22, 0);

    // Broad reflected shadow.
    ctx.save();
    ctx.filter = "blur(7px)";
    const shadow = ctx.createRadialGradient(0, 4, 4, 0, 4, 46);
    shadow.addColorStop(0, "rgba(0,52,76,.45)");
    shadow.addColorStop(.65, "rgba(0,62,87,.23)");
    shadow.addColorStop(1, "rgba(0,62,87,0)");
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(0, 4, 45, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const outerCount = 15 + (variant % 3);
    const middleCount = 11;
    const innerCount = 7;

    function drawRing(count, length, width, bend, jitterSeedOffset, opacity) {
      for (let i = 0; i < count; i++) {
        const local = Math.sin(i * 12.73 + jitterSeedOffset + variant * 3) * .5 + .5;
        const angle = -Math.PI / 2 + (i / count) * Math.PI * 2 +
          (local - .5) * .13;
        const len = length * (.91 + local * .16);
        const wid = width * (.88 + ((local * 17) % 1) * .25);
        const bend = (local - .5) * 5;

        ctx.save();
        ctx.rotate(angle);
        ctx.translate((local - .5) * 1.7, 0);

        const path = petalPath(len, wid, bend, (local - .5) * .22);

        const pg = ctx.createLinearGradient(0, 0, 0, -len);
        pg.addColorStop(0, "rgba(225,236,229,.98)");
        pg.addColorStop(.22, "rgba(249,251,239,.99)");
        pg.addColorStop(.68, `rgba(255,255,248,${opacity})`);
        pg.addColorStop(1, "rgba(245,250,235,.94)");

        ctx.fillStyle = pg;
        ctx.shadowColor = "rgba(0,61,74,.34)";
        ctx.shadowBlur = 2.2;
        ctx.shadowOffsetY = 1.2;
        ctx.fill(path);

        ctx.shadowColor = "transparent";
        ctx.strokeStyle = "rgba(173,203,192,.30)";
        ctx.lineWidth = .45;
        ctx.stroke(path);

        const sheen = ctx.createLinearGradient(-wid * .4, -len * .45, wid * .45, -len * .8);
        sheen.addColorStop(0, "rgba(255,255,255,0)");
        sheen.addColorStop(.5, "rgba(255,255,255,.45)");
        sheen.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = sheen;
        ctx.lineWidth = .8;
        ctx.beginPath();
        ctx.moveTo(0, -5);
        ctx.quadraticCurveTo(bend * .22, -len * .5, len * .55, -len);
        ctx.stroke();

        ctx.restore();
      }
    }

    drawRing(outerCount, 43, 15, 0, 1.2, .91);
    drawRing(middleCount, 31, 12.5, 0, 4.1, .97);
    drawRing(innerCount, 21, 9.5, 0, 7.6, 1);

    // Central cup formed by folded inner petals.
    ctx.save();
    ctx.rotate(-.12);
    const centerCup = ctx.createRadialGradient(-2, -2, 1, 0, 0, 12);
    centerCup.addColorStop(0, "#fff7ba");
    centerCup.addColorStop(.38, "#ffe46c");
    centerCup.addColorStop(.72, "#e6ad17");
    centerCup.addColorStop(1, "rgba(255,247,207,.15)");
    ctx.fillStyle = centerCup;
    ctx.beginPath();
    ctx.moveTo(-10, 2);
    ctx.bezierCurveTo(-9, -5, -4, -10, 1, -9);
    ctx.bezierCurveTo(8, -8, 11, -2, 9, 4);
    ctx.bezierCurveTo(4, 8, -4, 8, -10, 2);
    ctx.fill();
    ctx.restore();

    // Distinct golden stamens.
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2 + (i % 3) * .05;
      const r = 3.5 + ((i * 7) % 5);
      const tx = Math.cos(a) * r;
      const ty = Math.sin(a) * r * .7;
      const cx = tx * .48;
      const cy = ty * .34;

      ctx.strokeStyle = i % 2 ? "#d9940d" : "#f6bb19";
      ctx.lineWidth = .75;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo(tx * .7, ty * .4, tx, ty);
      ctx.stroke();

      const dot = ctx.createRadialGradient(tx - .3, ty - .4, 0, tx, ty, 1.45);
      dot.addColorStop(0, "#fff58a");
      dot.addColorStop(.45, "#f6c222");
      dot.addColorStop(1, "#b97808");
      ctx.fillStyle = dot;
      ctx.beginPath();
      ctx.ellipse(tx, ty, 1.15, .8, a, 0, Math.PI * 2);
      ctx.fill();
    }

    // A few bright contact-reflection threads.
    ctx.globalCompositeOperation = "screen";
    ctx.strokeStyle = "rgba(240,255,255,.3)";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(-60, 9);
    ctx.quadraticCurveTo(-25, 15, 3, 10);
    ctx.quadraticCurveTo(34, 6, 63, 12);
    ctx.stroke();
    ctx.restore();
  }

  // Ripples and flowers, rear to front.
  drawWaterLily(145, 143, .74, -.19, 0);
  drawWaterLily(369, 186, .87, .14, 1);
  drawWaterLily(244, 370, 1.08, -.06, 2);

  // Foreground glints and subtle vignette.
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 34; i++) {
    const x = random() * W;
    const y = 350 + random() * 155;
    const len = 5 + random() * 24;
    ctx.strokeStyle = `rgba(178,241,250,${.025 + random() * .08})`;
    ctx.lineWidth = .6 + random();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * .5, y - 1, x + len, y);
    ctx.stroke();
  }
  ctx.restore();

  const vignette = ctx.createRadialGradient(256, 230, 180, 256, 256, 390);
  vignette.addColorStop(0, "rgba(0,31,54,0)");
  vignette.addColorStop(.72, "rgba(0,36,61,.015)");
  vignette.addColorStop(1, "rgba(0,27,52,.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}