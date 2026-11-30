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
  const cx = 520, cy = 520;
  const turns = 3;
  const perTurn = 7;
  const total = turns * perTurn;

  let seed = 4815162342;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Warm, lightly aged paper surface.
  const bg = ctx.createRadialGradient(450, 400, 30, 520, 520, 780);
  bg.addColorStop(0, "#d8d0c1");
  bg.addColorStop(0.48, "#c8c0b1");
  bg.addColorStop(1, "#aaa191");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, S, S);

  // Fine paper grain.
  ctx.save();
  for (let i = 0; i < 21000; i++) {
    const x = random() * S;
    const y = random() * S;
    const a = 0.018 + random() * 0.025;
    const tone = random() > 0.5 ? 255 : 60;
    ctx.fillStyle = `rgba(${tone},${tone},${tone},${a})`;
    const r = 0.5 + random() * 1.5;
    ctx.fillRect(x, y, r, r);
  }
  ctx.restore();

  // Subtle fibers and fibers catching light.
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 110; i++) {
    const x = random() * S;
    const y = random() * S;
    const len = 25 + random() * 150;
    ctx.strokeStyle = `rgba(${random() > 0.5 ? "255,250,235" : "76,65,51"},${0.012 + random() * 0.02})`;
    ctx.lineWidth = 0.6 + random() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (random() - 0.5) * 7);
    ctx.stroke();
  }
  ctx.restore();

  const polar = (r, a) => ({
    x: cx + Math.cos(a) * r,
    y: cy + Math.sin(a) * r
  });

  // The physical spiral guide: a recessed groove with a soft highlight.
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const groovePath = () => {
    ctx.beginPath();
    let first = true;
    for (let i = 0; i <= 1500; i++) {
      const t = i / 1500;
      const angle = -Math.PI * 0.5 + t * turns * TAU;
      const r = 53 + t * 398;
      const p = polar(r, angle);
      if (first) {
        ctx.moveTo(p.x, p.y);
        first = false;
      } else {
        ctx.lineTo(p.x, p.y);
      }
    }
  };

  groovePath();
  ctx.strokeStyle = "rgba(58,49,39,0.25)";
  ctx.lineWidth = 15;
  ctx.shadowColor = "rgba(50,42,34,.2)";
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 3;
  ctx.stroke();

  groovePath();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "rgba(105,96,83,.22)";
  ctx.lineWidth = 9;
  ctx.stroke();

  groovePath();
  ctx.strokeStyle = "rgba(247,242,229,.33)";
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.restore();

  // Small spiral anchors.
  function anchor(x, y, radius, opacity) {
    const g = ctx.createRadialGradient(x - 2, y - 3, 1, x, y, radius);
    g.addColorStop(0, `rgba(255,255,255,${0.65 * opacity})`);
    g.addColorStop(0.25, `rgba(174,166,151,${0.75 * opacity})`);
    g.addColorStop(0.7, `rgba(76,68,58,${0.5 * opacity})`);
    g.addColorStop(1, "rgba(35,30,25,.18)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, TAU);
    ctx.fill();
  }
  anchor(cx, cy, 14, 0.9);

  // Object positions: exactly 3 turns × 7 objects = 21.
  const objects = [];
  for (let i = 0; i < total; i++) {
    const t = (i + 0.5) / total;
    const angle = -Math.PI / 2 + t * turns * TAU;
    const radius = 53 + t * 398;
    const p = polar(radius, angle);
    const tangent = {
      x: -Math.sin(angle),
      y: Math.cos(angle)
    };
    const wobble = (random() - 0.5) * 0.035;
    objects.push({
      x: p.x,
      y: p.y,
      angle: angle + Math.PI / 2 + wobble,
      size: 1.08 - t * 0.08
    });
  }

  // Soft object shadows behind the pins.
  ctx.save();
  ctx.filter = "blur(7px)";
  for (const o of objects) {
    const r = 31 * o.size;
    ctx.fillStyle = "rgba(35,28,21,.24)";
    ctx.beginPath();
    ctx.ellipse(o.x + 8, o.y + 10, r * 0.72, r * 0.92, o.angle, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  function drawPin(o, index) {
    const r = 31 * o.size;
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.rotate(o.angle);

    // Pin stem and needle.
    ctx.strokeStyle = "rgba(58,61,66,.9)";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(0, r * 0.48);
    ctx.lineTo(0, r * 0.93);
    ctx.stroke();

    ctx.strokeStyle = "rgba(229,239,246,.75)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-1, r * 0.49);
    ctx.lineTo(-1, r * 0.88);
    ctx.stroke();

    // Tiny needle shadow and tip.
    ctx.fillStyle = "rgba(30,25,22,.45)";
    ctx.beginPath();
    ctx.ellipse(4, r * 0.83, 8, 4, -0.2, 0, TAU);
    ctx.fill();

    // Outer metallic/blue base ring.
    const base = ctx.createRadialGradient(-r * .3, -r * .45, r * .05, 0, 0, r);
    base.addColorStop(0, "#4089d1");
    base.addColorStop(0.3, "#0e5eae");
    base.addColorStop(0.68, "#083c78");
    base.addColorStop(0.88, "#06284f");
    base.addColorStop(1, "#273c4b");
    ctx.fillStyle = base;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * .82, r, 0, 0, TAU);
    ctx.fill();

    // Rim highlight.
    ctx.strokeStyle = "rgba(155,211,255,.72)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(-1, -1, r * .73, r * .87, 0, Math.PI * 1.05, Math.PI * 1.86);
    ctx.stroke();

    // Blue domed head.
    const dome = ctx.createRadialGradient(-r * .33, -r * .46, 1, r * .04, r * .02, r);
    dome.addColorStop(0, "#79b9f4");
    dome.addColorStop(0.16, "#2e82cf");
    dome.addColorStop(0.46, "#0755a5");
    dome.addColorStop(0.76, "#06376f");
    dome.addColorStop(1, "#021e3d");
    ctx.fillStyle = dome;
    ctx.beginPath();
    ctx.ellipse(-1, -2, r * .67, r * .79, 0, 0, TAU);
    ctx.fill();

    // Curved specular reflection.
    ctx.strokeStyle = "rgba(186,225,255,.62)";
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(-3, -3, r * .46, 3.55, 5.12);
    ctx.stroke();

    ctx.fillStyle = "rgba(232,247,255,.76)";
    ctx.beginPath();
    ctx.ellipse(-r * .28, -r * .42, r * .105, r * .16, -0.65, 0, TAU);
    ctx.fill();

    // Contact point on the spiral groove.
    const contact = ctx.createRadialGradient(-1, r * .68, 0, 0, r * .68, 8);
    contact.addColorStop(0, "rgba(238,248,255,.8)");
    contact.addColorStop(.3, "rgba(111,137,155,.85)");
    contact.addColorStop(1, "rgba(20,29,36,.25)");
    ctx.fillStyle = contact;
    ctx.beginPath();
    ctx.arc(0, r * .68, 7, 0, TAU);
    ctx.fill();

    ctx.restore();
  }

  // Rear to front ordering gives the spiral a continuous physical arrangement.
  objects.forEach((o, i) => drawPin(o, i));

  // Central finishing anchor on top.
  ctx.save();
  const hub = ctx.createRadialGradient(cx - 5, cy - 6, 1, cx, cy, 14);
  hub.addColorStop(0, "#f3f0e7");
  hub.addColorStop(.25, "#b8b1a5");
  hub.addColorStop(.62, "#686158");
  hub.addColorStop(.82, "#37332e");
  hub.addColorStop(1, "rgba(27,23,19,.75)");
  ctx.fillStyle = hub;
  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, TAU);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.55)";
  ctx.beginPath();
  ctx.arc(cx - 4, cy - 5, 3.2, 0, TAU);
  ctx.fill();
  ctx.restore();

  // Very subtle overall photographic vignette.
  const vignette = ctx.createRadialGradient(cx, cy, 320, cx, cy, 740);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(.72, "rgba(35,25,15,.025)");
  vignette.addColorStop(1, "rgba(25,18,12,.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, S, S);
}