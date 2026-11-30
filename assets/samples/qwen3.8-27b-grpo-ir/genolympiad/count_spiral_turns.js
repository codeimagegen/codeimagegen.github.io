async function render(stage) {
  const S = 1024;
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    position: "relative",
    background: "#b7afa0"
  });

  const canvas = document.createElement("canvas");
  canvas.width = S;
  canvas.height = S;
  Object.assign(canvas.style, {
    width: "512px",
    height: "512px",
    display: "block"
  });
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const rnd = (() => {
    let n = 0x3f59e1;
    return () => ((n = (n * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function noise(seed) {
    let t = seed | 0;
    return () => {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ t >>> 15, 1 | t);
      r ^= r + Math.imul(r ^ r >>> 7, 61 | r);
      return ((r ^ r >>> 14) >>> 0) / 4294967296;
    };
  }

  // Cork / board background
  const bg = ctx.createRadialGradient(470, 390, 20, 512, 512, 770);
  bg.addColorStop(0, "#c7bead");
  bg.addColorStop(0.55, "#b9b0a0");
  bg.addColorStop(1, "#8e8578");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, S, S);

  // Fine cork texture
  for (let i = 0; i < 23000; i++) {
    const x = rnd() * S, y = rnd() * S;
    const a = 0.018 + rnd() * 0.045;
    const dark = rnd() > 0.55;
    ctx.fillStyle = dark
      ? `rgba(70,54,39,${a})`
      : `rgba(245,236,216,${a * 0.7})`;
    ctx.beginPath();
    ctx.ellipse(x, y, .4 + rnd() * 1.7, .3 + rnd() * .8, rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Vignette and edge lighting
  const edge = ctx.createRadialGradient(485, 455, 280, 512, 512, 735);
  edge.addColorStop(0, "rgba(255,255,255,0)");
  edge.addColorStop(.7, "rgba(65,48,35,.035)");
  edge.addColorStop(1, "rgba(28,20,16,.3)");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, S, S);

  const cx = 512, cy = 512;
  const turns = 3;
  const perTurn = 7;
  const objectCount = turns * perTurn;

  function pointAt(index) {
    const theta = (Math.PI * 2 * index) / perTurn - Math.PI / 2;
    const turn = index / (Math.PI * 2);
    const radius = 43 + 34 * turn + 7.4 * Math.exp(index / 34);
    return {
      x: cx + Math.cos(theta) * radius,
      y: cy + Math.sin(theta) * radius * 0.96,
      theta
    };
  }

  // Continuous spiral guide
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= 1800; i++) {
    const t = turns * Math.PI * 2 * i / 1800;
    const radius = 31 + (211.2 - 31) * (t / (turns * Math.PI * 2)) + 2.2 * Math.sin(t);
    const x = cx + Math.cos(t - Math.PI / 2) * radius;
    const y = cy + Math.sin(t - Math.PI / 2) * radius * .96;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "rgba(44,45,49,.38)";
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.strokeStyle = "rgba(242,243,239,.32)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  const palettes = [
    ["#f8eee3", "#d3bca7"],
    ["#f7f0dd", "#cfc0aa"],
    ["#e7edf0", "#bac6cd"],
    ["#f4e4d9", "#ccb1a6"],
    ["#edf1df", "#c5cfb5"]
  ];
  const rotations = [];
  const positions = [];

  for (let i = 0; i < objectCount; i++) {
    const p = pointAt(i);
    positions.push(p);
    rotations.push(p.theta + Math.PI / 2 + (rnd() - .5) * .035);
  }

  function drawNote(i) {
    const p = positions[i];
    const r = rotations[i];
    const colors = palettes[i % palettes.length];
    const w = 136, h = 164;
    const seed = noise(i * 191 + 31);

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(r);

    // Cast shadow
    ctx.save();
    ctx.shadowColor = "rgba(39,27,19,.46)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 7;
    ctx.shadowOffsetY = 10;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 3, -h / 2 + 3);
    ctx.lineTo(w / 2 - 12, -h / 2 + 3);
    ctx.quadraticCurveTo(w / 2 - 4, -h / 2 + 11, w / 2 - 6, -h / 2 + 24);
    ctx.lineTo(w / 2 - 7, h / 2 - 5);
    ctx.lineTo(-w / 2 + 2, h / 2 - 5);
    ctx.closePath();
    ctx.fillStyle = "rgba(40,30,20,.32)";
    ctx.fill();
    ctx.restore();

    // Paper base, with subtly curled lower-right corner
    const grad = ctx.createLinearGradient(-70, -80, 65, 85);
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(.58, "#fffdf7");
    grad.addColorStop(1, colors[1]);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 2, -h / 2);
    ctx.lineTo(w / 2 - 14, -h / 2 + 2);
    ctx.quadraticCurveTo(w / 2 - 1, -h / 2 + 9, w / 2 - 6, -h / 2 + 22);
    ctx.lineTo(w / 2 - 6, h / 2 - 4);
    ctx.lineTo(-w / 2 + 1, h / 2 - 4);
    ctx.closePath();
    ctx.fill();

    // Paper fibers and faint aging flecks
    ctx.save();
    ctx.clip();
    for (let j = 0; j < 42; j++) {
      const x = -w / 2 + seed() * w;
      const y = -h / 2 + seed() * h;
      ctx.strokeStyle = `rgba(118,88,56,${.012 + seed() * .025})`;
      ctx.lineWidth = .35 + seed() * .5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 5 + seed() * 16, y + (seed() - .5) * 2);
      ctx.stroke();
    }
    for (let j = 0; j < 18; j++) {
      ctx.fillStyle = `rgba(92,65,37,${.015 + seed() * .025})`;
      ctx.beginPath();
      ctx.arc(-w / 2 + seed() * w, -h / 2 + seed() * h, .5 + seed() * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Thin paper edge
    ctx.strokeStyle = "rgba(99,74,52,.18)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 1, -h / 2 + 1);
    ctx.lineTo(w / 2 - 14, -h / 2 + 3);
    ctx.stroke();

    // Tiny folded upper-right corner
    ctx.fillStyle = "rgba(255,255,255,.45)";
    ctx.beginPath();
    ctx.moveTo(w / 2 - 14, -h / 2 + 2);
    ctx.lineTo(w / 2 - 6, -h / 2 + 22);
    ctx.lineTo(w / 2 - 19, -h / 2 + 17);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(103,82,62,.12)";
    ctx.stroke();

    // Pin head
    const px = 0, py = -h / 2 + 37;
    ctx.shadowColor = "rgba(26,30,40,.45)";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 4;

    const pin = ctx.createRadialGradient(px - 8, py - 9, 1, px, py, 27);
    pin.addColorStop(0, "#9ed9ff");
    pin.addColorStop(.2, "#488fc6");
    pin.addColorStop(.58, "#17619d");
    pin.addColorStop(.82, "#0d4276");
    pin.addColorStop(1, "#082e52");
    ctx.fillStyle = pin;
    ctx.beginPath();
    ctx.arc(px, py, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = "transparent";

    ctx.strokeStyle = "rgba(3,28,50,.55)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(px, py, 21, 0, Math.PI * 2);
    ctx.stroke();

    const sheen = ctx.createRadialGradient(px - 9, py - 11, 0, px - 7, py - 8, 15);
    sheen.addColorStop(0, "rgba(255,255,255,.8)");
    sheen.addColorStop(.18, "rgba(215,242,255,.36)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.beginPath();
    ctx.arc(px, py, 17, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  for (let i = 0; i < objectCount; i++) drawNote(i);

  // Subtle global highlight
  const shine = ctx.createLinearGradient(0, 0, S, S);
  shine.addColorStop(0, "rgba(255,255,255,.09)");
  shine.addColorStop(.25, "rgba(255,255,255,0)");
  shine.addColorStop(.78, "rgba(255,255,255,.025)");
  shine.addColorStop(1, "rgba(255,255,255,.1)");
  ctx.fillStyle = shine;
  ctx.fillRect(0, 0, S, S);
}