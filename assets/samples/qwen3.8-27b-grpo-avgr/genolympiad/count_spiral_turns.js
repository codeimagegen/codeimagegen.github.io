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
  const TAU = Math.PI * 2;
  const cx = 514, cy = 509;

  // Softly mottled, warm wall or cork-board texture.
  ctx.fillStyle = "#b9b0a0";
  ctx.fillRect(0, 0, S, S);

  let seed = 918273;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < 21000; i++) {
    const x = rnd() * S, y = rnd() * S;
    const a = 0.015 + rnd() * 0.035;
    const light = rnd() > 0.48;
    ctx.fillStyle = light
      ? `rgba(255,249,230,${a})`
      : `rgba(54,42,32,${a})`;
    const r = 0.6 + rnd() * 3.3;
    ctx.fillRect(x, y, r, r);
  }

  // Gentle vignette.
  let g = ctx.createRadialGradient(490, 470, 120, 512, 512, 735);
  g.addColorStop(0, "rgba(255,255,255,.12)");
  g.addColorStop(0.65, "rgba(80,61,43,.03)");
  g.addColorStop(1, "rgba(41,31,25,.28)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  // Irregular fine scratches and board fibers.
  ctx.lineCap = "round";
  for (let i = 0; i < 260; i++) {
    const x = rnd() * S, y = rnd() * S;
    ctx.strokeStyle = rnd() > 0.5
      ? "rgba(255,255,245,.045)"
      : "rgba(55,43,34,.035)";
    ctx.lineWidth = 0.5 + rnd() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - .5) * 30, y + (rnd() - .5) * 7);
    ctx.stroke();
  }

  // Exactly three turns and seven objects per turn.
  const turns = 3;
  const perTurn = 7;
  const start = -Math.PI / 2;
  const objects = [];

  for (let turn = 0; turn < turns; turn++) {
    for (let j = 0; j < perTurn; j++) {
      const fraction = turn + j / perTurn;
      const angle = start + fraction * TAU;
      const radius = 86 + 116 * fraction;
      objects.push({ angle, radius, turn, j, x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius });
    }
  }

  // Draw the continuous spiral guide in three subtly separated full turns.
  for (let turn = 0; turn < turns; turn++) {
    ctx.beginPath();
    for (let n = 0; n <= 100; n++) {
      const fraction = turn + n / 100;
      const a = start + fraction * TAU;
      const r = 86 + 116 * fraction;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (!n) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(54,67,72,.20)";
    ctx.lineWidth = 8.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    ctx.beginPath();
    for (let n = 0; n <= 100; n++) {
      const fraction = turn + n / 100;
      const a = start + fraction * TAU;
      const r = 86 + 116 * fraction;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (!n) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(10,23,28,.74)";
    ctx.lineWidth = 3.25;
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,255,.16)";
    ctx.lineWidth = 1;
    ctx.translate(0, -1.5);
    ctx.stroke();
    ctx.translate(0, 1.5);
  }

  function drawPin(o, index) {
    const ang = o.angle;
    const r = o.radius;
    const x = cx + Math.cos(ang) * r;
    const y = cy + Math.sin(ang) * r;
    const dx = -Math.sin(ang);
    const dy = Math.cos(ang);
    const normalX = Math.cos(ang);
    const normalY = Math.sin(ang);
    const variation = Math.sin(index * 7.13) * 0.25;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang + Math.PI / 2);

    // Cast shadow from the small paper notice and pin.
    ctx.save();
    ctx.translate(4.5 + variation, 7.5);
    ctx.rotate(-0.008 * Math.sin(index));
    ctx.shadowColor = "rgba(31,22,17,.35)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = "rgba(245,238,215,.96)";
    ctx.beginPath();
    ctx.moveTo(-52, -43);
    ctx.lineTo(51, -45);
    ctx.lineTo(55, 37);
    ctx.lineTo(-49, 42);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Individual paper notice, subtly irregular.
    const skew = Math.sin(index * 3.71) * 2.2;
    ctx.save();
    ctx.rotate(skew * Math.PI / 180);

    ctx.beginPath();
    ctx.moveTo(-53 + skew, -44);
    ctx.lineTo(47, -43 - Math.sin(index) * 1.8);
    ctx.lineTo(54, 34);
    ctx.lineTo(-50, 41 + Math.cos(index) * 2);
    ctx.closePath();

    const paper = ctx.createLinearGradient(-50, -40, 50, 42);
    paper.addColorStop(0, "#fffdf1");
    paper.addColorStop(.55, "#ece8d8");
    paper.addColorStop(1, "#d8d1bd");
    ctx.fillStyle = paper;
    ctx.fill();
    ctx.strokeStyle = "rgba(89,82,68,.22)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Tiny fiber flecks on the paper.
    for (let k = 0; k < 17; k++) {
      const px = -45 + ((index * 19 + k * 23) % 90);
      const py = -34 + ((index * 13 + k * 17) % 67);
      ctx.fillStyle = `rgba(92,77,58,${0.018 + (k % 3) * .007})`;
      ctx.fillRect(px, py, 1 + k % 2, 1);
    }

    // A very small curled corner at the lower right.
    ctx.beginPath();
    ctx.moveTo(35, 40);
    ctx.quadraticCurveTo(48, 33, 54, 22);
    ctx.lineTo(54, 35);
    ctx.closePath();
    ctx.fillStyle = "rgba(191,182,160,.66)";
    ctx.fill();
    ctx.strokeStyle = "rgba(94,84,66,.17)";
    ctx.lineWidth = .8;
    ctx.stroke();
    ctx.restore();

    // Soft contact shadow beneath the pin head.
    ctx.beginPath();
    ctx.ellipse(2, 4, 24, 19, 0, 0, TAU);
    ctx.fillStyle = "rgba(10,17,20,.30)";
    ctx.fill();

    // Small steel needle, almost entirely buried in the board.
    ctx.beginPath();
    ctx.moveTo(5, 8);
    ctx.lineTo(27, 23);
    ctx.strokeStyle = "rgba(206,222,225,.72)";
    ctx.lineWidth = 3.3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, 6);
    ctx.lineTo(26, 20);
    ctx.strokeStyle = "rgba(32,43,46,.72)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Outer blue enamel pin.
    const pinGrad = ctx.createRadialGradient(-8, -10, 2, 1, 2, 27);
    pinGrad.addColorStop(0, "#68cfff");
    pinGrad.addColorStop(.16, "#2797e6");
    pinGrad.addColorStop(.58, "#0861b2");
    pinGrad.addColorStop(.82, "#064787");
    pinGrad.addColorStop(1, "#032f5f");
    ctx.beginPath();
    ctx.arc(0, 0, 22.2, 0, TAU);
    ctx.fillStyle = pinGrad;
    ctx.fill();

    // Dark edge of the head.
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = "rgba(2,30,62,.92)";
    ctx.stroke();

    // Thin reflective rim.
    ctx.beginPath();
    ctx.arc(-1, -1, 18.5, 3.6, 5.75);
    ctx.strokeStyle = "rgba(150,225,255,.72)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Glossy top-left highlight.
    ctx.beginPath();
    ctx.ellipse(-8, -10, 7.5, 4.7, -0.7, 0, TAU);
    ctx.fillStyle = "rgba(225,249,255,.62)";
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(-4.5, -6.5, 3.4, 2.1, -0.65, 0, TAU);
    ctx.fillStyle = "rgba(255,255,255,.82)";
    ctx.fill();

    // Tiny dark point where the stem enters the head.
    ctx.beginPath();
    ctx.arc(0, 3, 3.2, 0, TAU);
    ctx.fillStyle = "rgba(3,34,69,.62)";
    ctx.fill();

    ctx.restore();
  }

  // Central anchor point, making the spiral's origin unmistakable.
  ctx.beginPath();
  ctx.arc(cx, cy, 13.5, 0, TAU);
  ctx.fillStyle = "rgba(39,29,23,.20)";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 8.8, 0, TAU);
  const centerGrad = ctx.createRadialGradient(cx - 3, cy - 3, 1, cx, cy, 10);
  centerGrad.addColorStop(0, "#94c6e4");
  centerGrad.addColorStop(.42, "#2175b2");
  centerGrad.addColorStop(1, "#08385e");
  ctx.fillStyle = centerGrad;
  ctx.fill();
  ctx.strokeStyle = "rgba(4,35,60,.8)";
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Final subtle photographic grain.
  for (let i = 0; i < 4500; i++) {
    const x = rnd() * S, y = rnd() * S;
    ctx.fillStyle = rnd() > .5
      ? `rgba(255,255,255,${rnd() * .026})`
      : `rgba(0,0,0,${rnd() * .026})`;
    ctx.fillRect(x, y, 1, 1);
  }
}