async function render(stage) {
  const W = 512, H = 512, S = 2;
  stage.style.cssText += ";position:relative;overflow:hidden;background:#168bc0";
  const canvas = document.createElement("canvas");
  canvas.width = W * S;
  canvas.height = H * S;
  canvas.style.cssText = "display:block;width:100%;height:100%;object-fit:cover";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);

  let seed = 81935;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const between = (a, b) => a + (b - a) * rand();
  const TAU = Math.PI * 2;

  // The water is lit by a clear sky, with broad, soft reflections.
  let g = ctx.createLinearGradient(0, 0, 430, 512);
  g.addColorStop(0, "#087aab");
  g.addColorStop(.28, "#36a6d3");
  g.addColorStop(.55, "#128ebf");
  g.addColorStop(.82, "#047cae");
  g.addColorStop(1, "#2295bd");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  function glow(x, y, rx, ry, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    grad.addColorStop(0, color);
    grad.addColorStop(1, "rgba(130,215,245,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  glow(320, 85, 320, 140, "rgba(188,230,247,.56)");
  glow(108, 294, 210, 110, "rgba(78,184,219,.34)");
  glow(435, 424, 170, 125, "rgba(100,197,222,.25)");

  // Fine, flowing tonal variations rather than a flat blue background.
  const texture = document.createElement("canvas");
  texture.width = W;
  texture.height = H;
  const tc = texture.getContext("2d");
  const image = tc.createImageData(W, H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const v = Math.sin(y * .115 + 2.1 * Math.sin(x * .011) + .8 * Math.sin(x * .032)) +
        .53 * Math.sin(y * .31 + Math.sin(x * .019) * 2.8) +
        .28 * Math.sin(y * .67 + x * .027);
      const k = (y * W + x) * 4;
      image.data[k] = v > 0 ? 182 : 0;
      image.data[k + 1] = v > 0 ? 228 : 69;
      image.data[k + 2] = v > 0 ? 248 : 111;
      image.data[k + 3] = Math.min(33, Math.abs(v) * 11 + rand() * 5);
    }
  }
  tc.putImageData(image, 0, 0);
  ctx.drawImage(texture, 0, 0);

  for (let i = 0; i < 1100; i++) {
    let y = between(0, 512), x = between(-50, 512);
    let len = between(5, 70) * (.65 + y / 750);
    const light = rand() > .38;
    ctx.strokeStyle = light
      ? `rgba(180,228,247,${between(.025, .12)})`
      : `rgba(0,69,111,${between(.025, .09)})`;
    ctx.lineWidth = between(.25, 1.2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + len * .3, y - between(0, 2), x + len * .7, y + between(-1, 1), x + len, y);
    ctx.stroke();
  }

  // Subtle, out-of-frame vegetation reflected along the edge.
  ctx.save();
  ctx.filter = "blur(13px)";
  for (let i = 0; i < 20; i++) {
    ctx.fillStyle = `rgba(10,68,68,${between(.025, .085)})`;
    ctx.beginPath();
    ctx.ellipse(between(-35, 45), between(-40, 550), between(15, 42), between(20, 75), -.4, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  function ripple(x, y, radius, flat, alpha, phase = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, flat);
    ctx.lineWidth = .75;
    for (let j = 0; j < 4; j++) {
      const start = phase + j * Math.PI / 2 + .09;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius, radius, 0, start, start + between(.65, 1.32));
      ctx.strokeStyle = `rgba(195,236,250,${alpha})`;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 2, radius + 1.2, radius + 1.2, 0, start, start + .95);
      ctx.strokeStyle = `rgba(0,86,132,${alpha * .8})`;
      ctx.stroke();
    }
    ctx.restore();
  }

  const flowers = [
    { x: 354, y: 137, r: 42, rotation: .17 },
    { x: 151, y: 245, r: 61, rotation: -.15 },
    { x: 339, y: 369, r: 76, rotation: .08 }
  ];

  for (const f of flowers) {
    for (let i = 0; i < 4; i++) {
      ripple(f.x, f.y + 9, f.r * (1.16 + i * .29), .35, .23 - i * .038, i * .49);
    }
  }

  function pad(x, y, r, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(1, .45);
    ctx.globalAlpha = alpha;
    ctx.shadowColor = "rgba(0,47,66,.25)";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(r * .87, -r * .43);
    ctx.bezierCurveTo(r * .37, -r * 1.12, -r * .69, -r * .99, -r, -r * .15);
    ctx.bezierCurveTo(-r * 1.09, r * .66, -r * .36, r * 1.02, r * .36, r * .83);
    ctx.bezierCurveTo(r * .79, r * .73, r * 1.03, r * .35, r * .96, r * .02);
    ctx.closePath();
    const pg = ctx.createLinearGradient(-r, -r, r, r);
    pg.addColorStop(0, "#3b957c");
    pg.addColorStop(.5, "#247d6b");
    pg.addColorStop(1, "#095f5d");
    ctx.fillStyle = pg;
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(129,189,132,.24)";
    ctx.lineWidth = .7;
    ctx.stroke();
    ctx.save();
    ctx.clip();
    for (let a = .45; a < 5.8; a += .42) {
      ctx.beginPath();
      ctx.moveTo(-r * .08, 0);
      ctx.quadraticCurveTo(Math.cos(a) * r * .55, Math.sin(a) * r * .35, Math.cos(a) * r, Math.sin(a) * r);
      ctx.strokeStyle = "rgba(151,192,132,.14)";
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  pad(378, 146, 38, -.3, .77);
  pad(111, 258, 53, -.18, .87);
  pad(389, 386, 57, -.25, .88);

  function makeFlower(f) {
    const size = 220;
    const c = document.createElement("canvas");
    c.width = c.height = size * S;
    const p = c.getContext("2d");
    p.scale(S, S);
    p.translate(size / 2, size / 2);
    const R = f.r;

    // Soft contact shadow under the spreading petals.
    p.save();
    p.scale(1, .43);
    const sh = p.createRadialGradient(0, 10, R * .12, 0, 10, R * 1.03);
    sh.addColorStop(0, "rgba(0,46,68,.56)");
    sh.addColorStop(.65, "rgba(0,48,68,.24)");
    sh.addColorStop(1, "rgba(0,60,80,0)");
    p.fillStyle = sh;
    p.fillRect(-R * 1.2, -R, R * 2.4, R * 2.4);
    p.restore();

    function petal(a, length, width, lift, ring) {
      const ux = Math.cos(a), uy = Math.sin(a);
      const vx = -uy, vy = ux;
      const root = R * .055;
      const project = (d, w, height = 0) => ({
        x: ux * d + vx * w,
        y: (uy * d + vy * w) * .64 - height
      });
      const b = project(root, 0, 1);
      const tip = project(length, 0, lift);
      const l1 = project(length * .26, -width * .7, lift * .48);
      const l2 = project(length * .75, -width * .72, lift * .88);
      const r2 = project(length * .76, width * .72, lift * .84);
      const r1 = project(length * .28, width * .79, lift * .35);

      p.beginPath();
      p.moveTo(b.x, b.y);
      p.bezierCurveTo(l1.x, l1.y, l2.x, l2.y, tip.x, tip.y);
      p.bezierCurveTo(r2.x, r2.y, r1.x, r1.y, b.x, b.y);
      const grad = p.createLinearGradient(b.x - width * .25, b.y + 4, tip.x + width * .15, tip.y - 4);
      grad.addColorStop(0, ring > 1 ? "#e6dfa4" : "#aebec1");
      grad.addColorStop(.23, "#dce4df");
      grad.addColorStop(.56, "#f4f6ef");
      grad.addColorStop(.86, "#ffffff");
      grad.addColorStop(1, "#f6faf8");
      p.fillStyle = grad;
      p.shadowColor = "rgba(37,75,86,.23)";
      p.shadowBlur = 2;
      p.shadowOffsetX = .6;
      p.shadowOffsetY = 1.5;
      p.fill();
      p.shadowColor = "transparent";
      p.lineWidth = .45;
      p.strokeStyle = "rgba(225,239,238,.75)";
      p.stroke();

      p.save();
      p.clip();
      const edge = p.createLinearGradient(l2.x, l2.y, r2.x, r2.y);
      edge.addColorStop(0, "rgba(103,143,159,.20)");
      edge.addColorStop(.36, "rgba(255,255,255,.02)");
      edge.addColorStop(.66, "rgba(255,255,255,.25)");
      edge.addColorStop(1, "rgba(96,129,143,.12)");
      p.fillStyle = edge;
      p.fillRect(-R * 1.4, -R * 1.4, R * 2.8, R * 2.8);

      for (let v = -1; v <= 1; v++) {
        const mid = project(length * .52, v * width * .19, lift * .7 + .5);
        p.beginPath();
        p.moveTo(b.x, b.y);
        p.quadraticCurveTo(mid.x, mid.y, tip.x, tip.y);
        p.strokeStyle = v === 0 ? "rgba(255,255,255,.32)" : "rgba(154,174,171,.10)";
        p.lineWidth = .5;
        p.stroke();
      }
      p.restore();
    }

    const rings = [
      { count: 13, len: 1, width: .225, lift: .025 },
      { count: 12, len: .80, width: .205, lift: .12 },
      { count: 10, len: .59, width: .165, lift: .22 },
      { count: 8, len: .40, width: .125, lift: .20 }
    ];
    rings.forEach((ring, k) => {
      const petals = [];
      for (let i = 0; i < ring.count; i++) {
        const a = i / ring.count * TAU + f.rotation + k * .27 + between(-.045, .045);
        petals.push({
          a,
          len: R * ring.len * between(.94, 1.05),
          width: R * ring.width * between(.91, 1.08),
          lift: R * ring.lift * between(.9, 1.12)
        });
      }
      petals.sort((a, b) => Math.sin(a.a) - Math.sin(b.a));
      petals.forEach(q => petal(q.a, q.len, q.width, q.lift, k));
    });

    // The golden heart is a dense crown of individual pollen-bearing stamens.
    p.save();
    p.translate(0, -R * .072);
    let cg = p.createRadialGradient(-R * .035, -R * .065, 0, 0, 0, R * .19);
    cg.addColorStop(0, "#fff28a");
    cg.addColorStop(.4, "#f8cf36");
    cg.addColorStop(1, "#d6990d");
    p.fillStyle = cg;
    p.beginPath();
    p.ellipse(0, 0, R * .18, R * .115, 0, 0, TAU);
    p.fill();

    const stamens = [];
    for (let i = 0; i < 105; i++) {
      let a = rand() * TAU;
      let rr = Math.sqrt(rand()) * R * .18;
      stamens.push({ x: Math.cos(a) * rr, y: Math.sin(a) * rr * .58, a, rr });
    }
    stamens.sort((a, b) => a.y - b.y);
    for (const st of stamens) {
      const h = between(.045, .105) * R;
      const tx = st.x + Math.cos(st.a) * R * .027;
      const ty = st.y - h;
      p.beginPath();
      p.moveTo(st.x * .7, st.y + 1);
      p.quadraticCurveTo(st.x, st.y - h * .4, tx, ty);
      p.strokeStyle = rand() > .5 ? "#ecc02a" : "#f6d947";
      p.lineWidth = R * .015;
      p.stroke();
      p.beginPath();
      p.ellipse(tx, ty, R * .012, R * .023, Math.cos(st.a) * .5, 0, TAU);
      p.fillStyle = rand() > .25 ? "#ffe36a" : "#fff2a1";
      p.fill();
      p.fillStyle = "rgba(181,115,1,.25)";
      p.fillRect(tx + .25, ty + .5, R * .009, R * .009);
    }
    p.restore();
    return c;
  }

  for (const f of flowers) {
    const flower = makeFlower(f);

    // A restrained, broken reflection beneath each floating bloom.
    ctx.save();
    ctx.translate(f.x, f.y + 13);
    ctx.scale(1, -.44);
    ctx.globalAlpha = .16;
    ctx.filter = "blur(3px)";
    ctx.drawImage(flower, -110, -110, 220, 220);
    ctx.restore();

    ctx.drawImage(flower, f.x - 110, f.y - 110, 220, 220);

    ctx.save();
    ctx.strokeStyle = "rgba(216,246,251,.34)";
    ctx.lineWidth = .65;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y + 12, f.r * .94, f.r * .32, 0, .24, 2.73);
    ctx.stroke();
    ctx.restore();
  }

  // Sparse pinpoints of sunlight caught on the ripples.
  for (let i = 0; i < 95; i++) {
    const x = between(15, 500), y = between(20, 505);
    if (flowers.some(f => Math.hypot((x - f.x), (y - f.y) * 1.7) < f.r * 1.14)) continue;
    ctx.fillStyle = `rgba(223,249,255,${between(.08, .29)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, between(.5, 2.2), between(.2, .45), 0, 0, TAU);
    ctx.fill();
  }

  const vignette = ctx.createRadialGradient(260, 245, 150, 256, 256, 365);
  vignette.addColorStop(0, "rgba(0,48,70,0)");
  vignette.addColorStop(1, "rgba(0,43,70,.17)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}