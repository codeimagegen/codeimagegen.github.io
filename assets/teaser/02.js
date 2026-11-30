async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#123f78";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 92817;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Deep blueprint paper base
  const base = ctx.createLinearGradient(0, 0, 512, 512);
  base.addColorStop(0, "#174d87");
  base.addColorStop(0.46, "#10457d");
  base.addColorStop(1, "#0b376c");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle photographic paper mottling
  for (let i = 0; i < 2600; i++) {
    const x = rnd() * 512;
    const y = rnd() * 512;
    const a = 0.008 + rnd() * 0.025;
    const s = 0.3 + rnd() * 1.8;
    ctx.fillStyle = rnd() > 0.48
      ? `rgba(210,235,255,${a})`
      : `rgba(0,20,55,${a})`;
    ctx.fillRect(x, y, s, s);
  }

  // Fine grid
  ctx.save();
  ctx.lineWidth = 0.45;
  for (let x = 8; x < 512; x += 8) {
    ctx.strokeStyle = x % 32 === 0 ? "rgba(184,222,247,.28)" : "rgba(168,213,244,.135)";
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 8; y < 512; y += 8) {
    ctx.strokeStyle = y % 32 === 0 ? "rgba(184,222,247,.28)" : "rgba(168,213,244,.135)";
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  ctx.restore();

  // Paper edge vignette
  const vignette = ctx.createRadialGradient(256, 245, 150, 256, 256, 390);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(0,13,38,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  // Drawing helper
  const line = (x1, y1, x2, y2, width = 1, color = "rgba(239,248,255,.93)") => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  };

  const thin = (x1, y1, x2, y2, width = 0.65) =>
    line(x1, y1, x2, y2, width, "rgba(216,238,252,.78)");

  const circle = (x, y, r, width = 1, color = "rgba(239,248,255,.93)") => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  };

  const poly = (pts, width = 1, close = true, color = "rgba(239,248,255,.93)") => {
    ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  };

  const text = (s, x, y, size = 8, align = "left", angle = 0) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.font = `${size}px "Courier New", monospace`;
    ctx.fillStyle = "rgba(228,244,255,.9)";
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(s, 0, 0);
    ctx.restore();
  };

  // Border and title block
  ctx.strokeStyle = "rgba(219,241,255,.62)";
  ctx.lineWidth = 1;
  ctx.strokeRect(18, 18, 476, 476);
  ctx.strokeStyle = "rgba(219,241,255,.28)";
  ctx.strokeRect(24, 24, 464, 464);

  text("VINTAGE ROAD MACHINE", 34, 39, 10);
  text("TECHNICAL STUDY  /  SIDE ELEVATION", 34, 51, 6);
  line(31, 58, 187, 58, 0.7);
  text("SHEET 01", 478, 38, 7, "right");
  text("SCALE 1:12", 478, 48, 6, "right");

  // Ground construction line
  thin(42, 384, 470, 384, 0.55);
  for (let x = 47; x < 470; x += 12) line(x, 384, x - 5, 390, 0.45, "rgba(190,225,248,.3)");

  const rearX = 145, frontX = 389, wheelY = 350, wheelR = 76;

  // Wheel shadow / inner mechanical depth
  ctx.save();
  ctx.shadowColor = "rgba(238,249,255,.18)";
  ctx.shadowBlur = 2;
  circle(rearX, wheelY, wheelR, 1.2);
  circle(frontX, wheelY, wheelR, 1.2);
  circle(rearX, wheelY, wheelR - 3.2, 0.55);
  circle(frontX, wheelY, wheelR - 3.2, 0.55);
  circle(rearX, wheelY, wheelR - 7, 0.4);
  circle(frontX, wheelY, wheelR - 7, 0.4);
  circle(rearX, wheelY, 8, 0.8);
  circle(frontX, wheelY, 7, 0.8);
  ctx.restore();

  // Spokes
  [rearX, frontX].forEach((x, index) => {
    const r = wheelR - 7;
    const hub = index === 0 ? 8 : 7;
    for (let i = 0; i < 32; i++) {
      const a = i * Math.PI * 2 / 32 + (index ? 0.045 : 0);
      line(x + Math.cos(a) * hub, wheelY + Math.sin(a) * hub,
           x + Math.cos(a) * r, wheelY + Math.sin(a) * r,
           0.32, "rgba(201,232,251,.48)");
    }
    // Valve
    line(x + 2, wheelY + 65, x + 5, wheelY + 74, 0.7);
  });

  // Tire tread marks
  [rearX, frontX].forEach(x => {
    for (let i = 0; i < 36; i++) {
      const a = i * Math.PI * 2 / 36;
      const r1 = wheelR - 1.2, r2 = wheelR - 4.8;
      line(x + Math.cos(a) * r1, wheelY + Math.sin(a) * r1,
           x + Math.cos(a) * r2, wheelY + Math.sin(a) * r2,
           0.38, "rgba(219,242,255,.48)");
    }
  });

  // Frame geometry
  const rearHub = [rearX, wheelY];
  const bb = [238, 349];
  const seatJoint = [205, 251];
  const headTop = [327, 250];
  const headBottom = [314, 285];
  const frontForkTop = [330, 255];

  // Main triangle, double drafted lines
  line(...rearHub, ...bb, 2.2);
  line(...bb, ...seatJoint, 2.2);
  line(...seatJoint, ...rearHub, 2.2);
  line(...seatJoint, ...headTop, 2.1);
  line(...headTop, ...bb, 2.1);
  line(...bb, ...headBottom, 1.5);

  // Fork legs
  line(327, 248, frontX, wheelY, 1.8);
  line(334, 249, frontX + 3, wheelY, 1.25);
  line(326, 265, 386, 350, 0.5, "rgba(224,244,255,.62)");
  line(337, 265, 392, 350, 0.5, "rgba(224,244,255,.62)");

  // Seat post and saddle
  line(205, 251, 197, 222, 1.35);
  line(197, 222, 197, 215, 0.8);
  ctx.beginPath();
  ctx.moveTo(174, 214);
  ctx.quadraticCurveTo(193, 207, 218, 213);
  ctx.quadraticCurveTo(216, 219, 199, 219);
  ctx.lineTo(177, 219);
  ctx.quadraticCurveTo(171, 218, 174, 214);
  ctx.strokeStyle = "rgba(239,248,255,.93)";
  ctx.lineWidth = 1.25;
  ctx.stroke();
  thin(178, 217, 211, 217, 0.4);

  // Head tube and handlebars
  line(327, 248, 317, 285, 2.2);
  line(330, 250, 322, 229, 1.25);
  line(322, 229, 312, 223, 1);
  line(312, 223, 328, 219, 1);
  ctx.beginPath();
  ctx.moveTo(328, 219);
  ctx.bezierCurveTo(344, 215, 349, 222, 342, 229);
  ctx.strokeStyle = "rgba(239,248,255,.93)";
  ctx.lineWidth = 1.1;
  ctx.stroke();
  line(319, 244, 331, 247, 0.7);

  // Bottom bracket and cranks
  circle(238, 349, 8, 1);
  circle(238, 349, 3, 0.65);
  line(238, 349, 251, 360, 1.3);
  line(251, 360, 263, 360, 1.25);
  line(238, 349, 226, 339, 1);
  line(226, 339, 214, 339, 0.9);
  circle(263, 360, 2.2, 0.7);

  // Chain and rear derailleur
  thin(154, 345, 251, 360, 0.55);
  thin(154, 353, 226, 339, 0.55);
  line(151, 342, 151, 356, 0.65);
  circle(151, 354, 5, 0.55);
  line(151, 354, 158, 370, 0.6);
  circle(158, 371, 4, 0.55);

  // Chainring detail
  for (let i = 0; i < 18; i++) {
    const a = i * Math.PI * 2 / 18;
    line(238 + Math.cos(a) * 8, 349 + Math.sin(a) * 8,
         238 + Math.cos(a) * 13, 349 + Math.sin(a) * 13, 0.38, "rgba(224,244,255,.55)");
  }

  // Front brake caliper
  line(371, 286, 383, 286, 0.8);
  line(374, 286, 372, 298, 0.65);
  line(381, 286, 383, 298, 0.65);
  line(371, 298, 383, 298, 0.65);
  thin(352, 278, 369, 278, 0.45);

  // Rear fender / luggage hint
  ctx.beginPath();
  ctx.arc(rearX, wheelY, 68, Math.PI * 1.08, Math.PI * 1.88);
  ctx.strokeStyle = "rgba(224,244,255,.48)";
  ctx.lineWidth = 0.7;
  ctx.stroke();
  line(107, 307, 101, 322, 0.7);
  line(181, 303, 188, 317, 0.7);

  // Dimensioning: overall wheelbase
  line(145, 350, 145, 407, 0.55);
  line(389, 350, 389, 407, 0.55);
  line(145, 401, 389, 401, 0.75);
  ctx.save();
  ctx.strokeStyle = "rgba(239,248,255,.9)";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(145, 401); ctx.lineTo(153, 398); ctx.moveTo(145, 401); ctx.lineTo(153, 404);
  ctx.moveTo(389, 401); ctx.lineTo(381, 398); ctx.moveTo(389, 401); ctx.lineTo(381, 404);
  ctx.stroke();
  ctx.restore();
  text("WHEELBASE  640 mm", 267, 414, 8, "center");

  // Height dimension
  line(423, 350, 452, 350, 0.55);
  line(423, 274, 452, 274, 0.55);
  line(448, 274, 448, 350, 0.75);
  ctx.beginPath();
  ctx.moveTo(448, 274); ctx.lineTo(445, 282); ctx.moveTo(448, 274); ctx.lineTo(451, 282);
  ctx.moveTo(448, 350); ctx.lineTo(445, 342); ctx.moveTo(448, 350); ctx.lineTo(451, 342);
  ctx.strokeStyle = "rgba(239,248,255,.9)";
  ctx.lineWidth = 0.8;
  ctx.stroke();
  text("SEAT HT", 457, 305, 7, "left", -Math.PI / 2);
  text("730", 466, 305, 7, "left", -Math.PI / 2);

  // Wheel diameter dimension
  line(73, 350, 73, 274, 0.55);
  line(69, 350, 64, 350, 0.55);
  line(69, 274, 64, 274, 0.55);
  ctx.beginPath();
  ctx.moveTo(73, 274); ctx.lineTo(70, 282); ctx.moveTo(73, 274); ctx.lineTo(76, 282);
  ctx.moveTo(73, 350); ctx.lineTo(70, 342); ctx.moveTo(73, 350); ctx.lineTo(76, 342);
  ctx.strokeStyle = "rgba(239,248,255,.9)";
  ctx.lineWidth = 0.8;
  ctx.stroke();
  text("Ø 650", 59, 311, 8, "right", -Math.PI / 2);

  // Callout notes
  const note = (x1, y1, x2, y2, label, lx, ly) => {
    thin(x1, y1, x2, y2, 0.5);
    circle(x1, y1, 1.8, 0.5);
    text(label, lx, ly, 6.5);
  };
  note(205, 251, 128, 190, "1  STEEL FRAME", 72, 182);
  note(238, 349, 232, 161, "2  CRANK 44T", 213, 153);
  note(389, 350, 419, 180, "3  RIGID FORK", 420, 173);
  note(197, 216, 120, 144, "4  LEATHER SADDLE", 63, 137);
  note(342, 222, 403, 145, "5  DROP BARS", 404, 138);
  note(151, 354, 108, 432, "6  5-SPEED REAR", 80, 438);

  // Bottom title strip
  line(31, 460, 478, 460, 0.65);
  text("DRAWN:  ARCHIVE", 34, 474, 6);
  text("MATERIAL:  CHROME MOLEX / 1020 STEEL", 478, 474, 6, "right");
  text("REV. C", 310, 474, 7, "center");

  // Slight ink irregularity overlay
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 70; i++) {
    const x = 25 + rnd() * 462;
    const y = 25 + rnd() * 462;
    ctx.fillStyle = `rgba(255,255,255,${0.008 + rnd() * 0.015})`;
    ctx.fillRect(x, y, 0.5 + rnd() * 1.5, 0.35 + rnd() * 0.8);
  }
  ctx.restore();
}