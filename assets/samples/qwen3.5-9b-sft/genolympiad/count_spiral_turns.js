async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#e8e4dc;";
  const canvas = document.createElement("canvas");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const cx = 256, cy = 256;

  function polar(r, a) {
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  }

  function hash(n) {
    const x = Math.sin(n * 127.17) * 43758.5453;
    return x - Math.floor(x);
  }

  function makeSpiral(turns, segments, startAngle) {
    const pts = [];
    const angleStep = (Math.PI * 2 * turns) / segments;
    for (let i = 0; i < segments; i++) {
      const a = startAngle + i * angleStep;
      const r = 7 + (i / segments) * (246 - 7) +
        Math.sin(i * 0.73) * 1.5 + Math.sin(i * 1.91) * 0.7;
      const [x, y] = polar(r, a);
      pts.push({ x, y });
    }
    return pts;
  }

  // tabletop
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#f1eee8");
  bg.addColorStop(0.42, "#e8e3da");
  bg.addColorStop(1, "#d9d3c9");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const tabletopGlow = ctx.createRadialGradient(238, 170, 25, 256, 256, 365);
  tabletopGlow.addColorStop(0, "rgba(255,255,255,.40)");
  tabletopGlow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = tabletopGlow;
  ctx.fillRect(0, 0, W, H);

  // subtle tabletop grain
  ctx.save();
  ctx.globalAlpha = 0.07;
  for (let i = 0; i < 2200; i++) {
    const x = (hash(i * 2.13) * W).toFixed(1);
    const y = (hash(i * 4.71) * H).toFixed(1);
    const s = hash(i * 9.17) * 1.15;
    ctx.fillStyle = hash(i * 1.41) > .5 ? "#fff" : "#8f897f";
    ctx.fillRect(x, y, s, s);
  }
  ctx.restore();

  // broad shadow of the spiral assembly
  ctx.save();
  ctx.translate(3, 4);
  ctx.globalAlpha = .22;
  ctx.filter = "blur(7px)";
  ctx.strokeStyle = "#5b5853";
  ctx.lineCap = "round";
  ctx.lineWidth = 4;
  ctx.beginPath();
  const sp = makeSpiral(3, 400, 0.18);
  ctx.moveTo(sp[0].x, sp[0].y);
  for (let i = 1; i < sp.length; i += 3) ctx.quadraticCurveTo(
    sp[i - 1].x + sp[i + 1].x, sp[i - 1].y + sp[i + 1].y,
    sp[i].x, sp[i].y
  );
  ctx.stroke();
  ctx.restore();
  ctx.filter = "none";

  // thin printed or embedded spiral guide
  const guide = makeSpiral(3.02, 430, 0.25);
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(93,103,105,.56)";
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.moveTo(guide[0].x, guide[0].y);
  for (let i = 1; i < guide.length - 1; i += 3) {
    const p = guide[i], n = guide[i + 1], n2 = guide[i + 2];
    ctx.quadraticCurveTo(p[0], p[1], (p[0] + n[0]) / 2, (p[1] + n[1]) / 2);
    ctx.lineTo((p[0] + n2[0]) / 2, (p[1] + n2[1]) / 2);
  }
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.78)";
  ctx.lineWidth = .7;
  ctx.translate(0, -1);
  ctx.stroke();
  ctx.restore();

  function pointOnCurve(t, turns) {
    const a = t * turns * Math.PI * 2;
    const radius = 5.4 + t * (244.4 - 5.4);
    return polar(radius, a);
  }

  // pin centers, exactly 21 and spaced around three complete turns
  const tStep = 1 / (21 * 3);
  const pins = [];
  for (let i = 0; i < 21; i++) {
    const t0 = i * tStep + .42 + (i % 2) * .012;
    const t1 = t0 + tStep * .53;
    let a0 = t0 * Math.PI * 2 * 3, a1 = t1 * Math.PI * 2 * 3;
    const p0 = pointOnCurve(t0, 3);
    const p1 = pointOnCurve(t1, 3);
    let na = a0 + (a1 - a0) * .5;
    let nr = 5.4 + (t0 + (t1 - t0) * .5) * (244.4 - 5.4);
    let bestT = t0, bestA = na, bestR = nr, dx = 1, dy = 0;
    for (let q = .04; q < 1 - .04; q += .018) {
      const q2 = pointOnCurve(t0 + q * (t1 - t0), 3);
      const da = q2[0] - p0[0], db = q2[1] - p0[1];
      if (da * da + db * db < 1.25 && !dx) {
        bestT = t0 + q * (t1 - t0);
        bestA = q2[2];
        bestR = q2[3];
        dx = da, dy = db;
      }
    }
    pins.push({
      x: cx + Math.cos(bestA) * bestR,
      y: cy + Math.sin(bestA) * bestR,
      t: bestT,
      angle: bestA + Math.atan2(dy, dx) + Math.PI / 2,
      id: i
    });
  }

  function pinShadow(p, radius) {
    ctx.save();
    ctx.translate(p.x + 2.5, p.y + 4.2);
    ctx.rotate(p.angle + .1);
    ctx.beginPath();
    ctx.ellipse(0, 0, radius + 5, radius * .63, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(48,52,51,.30)";
    ctx.filter = "blur(3.2px)";
    ctx.fill();
    ctx.restore();
    ctx.filter = "none";
  }

  function drawPin(p) {
    pinShadow(p, 10.2);

    const r = 10.5;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);

    // pin head rim
    ctx.beginPath();
    ctx.ellipse(0, 0, r + 1.5, r * .69, 0, 0, Math.PI * 2);
    const rim = ctx.createLinearGradient(0, -r, 0, r);
    rim.addColorStop(0, "#657076");
    rim.addColorStop(.26, "#24343b");
    rim.addColorStop(.76, "#111f25");
    rim.addColorStop(1, "#071217");
    ctx.fillStyle = rim;
    ctx.fill();
    ctx.strokeStyle = "rgba(190,208,211,.56)";
    ctx.lineWidth = .7;
    ctx.stroke();

    // blue body
    ctx.beginPath();
    ctx.ellipse(0, 0, r - 1, r * .66, 0, 0, Math.PI * 2);
    const blue = ctx.createRadialGradient(-3.8, -4.6, 1, 1, 1, 12);
    blue.addColorStop(0, "#87a7b8");
    blue.addColorStop(.17, "#567b8e");
    blue.addColorStop(.5, "#28586b");
    blue.addColorStop(.82, "#173f52");
    blue.addColorStop(1, "#102f3d");
    ctx.fillStyle = blue;
    ctx.fill();
    ctx.strokeStyle = "rgba(3,20,28,.85)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // glossy top plane
    ctx.beginPath();
    ctx.ellipse(-1.2, -1.2, 6.1, 4.05, -.15, 0, Math.PI * 2);
    const gloss = ctx.createRadialGradient(-3.8, -5.3, .3, -2, -2, 9);
    gloss.addColorStop(0, "rgba(255,255,255,.82)");
    gloss.addColorStop(.12, "rgba(213,237,241,.45)");
    gloss.addColorStop(.38, "rgba(137,185,200,.14)");
    gloss.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gloss;
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(2, 2.5, 3.5, 2.15, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,23,33,.22)";
    ctx.fill();

    ctx.restore();
  }

  pins.slice().sort((a, b) => a.y - b.y).forEach(drawPin);

  // faint directional ambient highlights
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = .09;
  const shine = ctx.createLinearGradient(110, 80, 400, 420);
  shine.addColorStop(0, "#fff");
  shine.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = shine;
  ctx.fillRect(80, 70, 340, 370);
  ctx.restore();
}