async function render(stage) {
  stage.replaceChildren();
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.width = canvas.style.height = "512px";
  stage.appendChild(canvas);

  const c = canvas.getContext("2d");
  const rand = (() => {
    let seed = 27381;
    return () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  })();

  const line = (x1, y1, x2, y2, color, width) => {
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = "round";
    c.stroke();
  };

  const circle = (x, y, r, fill, stroke, width = 1) => {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  };

  // A softly uneven, aged plaster wall.
  const wall = c.createLinearGradient(0, 0, 512, 0);
  wall.addColorStop(0, "#dfded9");
  wall.addColorStop(0.48, "#f0efeb");
  wall.addColorStop(1, "#d8d7d1");
  c.fillStyle = wall;
  c.fillRect(0, 0, 512, 512);

  c.fillStyle = "rgba(60,55,47,0.16)";
  c.fillRect(0, 438, 512, 74);
  c.fillStyle = "rgba(255,255,255,0.25)";
  c.fillRect(0, 436, 512, 3);

  // Fine plaster speckling.
  for (let i = 0; i < 4200; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const a = rand() * 0.075;
    c.fillStyle = rand() > 0.5
      ? `rgba(55,48,39,${a})`
      : `rgba(255,255,255,${a})`;
    c.fillRect(x, y, 1 + rand() * 2, 1 + rand() * 2);
  }

  // Smudges, old scuffs and dragged grime on the wall.
  for (let i = 0; i < 105; i++) {
    const x = rand() * 512;
    const y = 35 + rand() * 405;
    const rx = 5 + rand() * 36;
    const ry = 2 + rand() * 15;
    const g = Math.floor(48 + rand() * 65);
    const alpha = 0.025 + rand() * 0.08;
    c.save();
    c.translate(x, y);
    c.rotate((rand() - 0.5) * 0.35);
    c.scale(1, ry / rx);
    const haze = c.createRadialGradient(0, 0, 0, 0, 0, rx);
    haze.addColorStop(0, `rgba(${g},${g - 2},${g - 5},${alpha})`);
    haze.addColorStop(1, "rgba(70,65,58,0)");
    c.fillStyle = haze;
    c.beginPath();
    c.arc(0, 0, rx, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  for (let i = 0; i < 42; i++) {
    const x = rand() * 512;
    const y = 50 + rand() * 330;
    const length = 12 + rand() * 100;
    const w = 1 + rand() * 4;
    const alpha = 0.025 + rand() * 0.075;
    const streak = c.createLinearGradient(x, y, x + (rand() - 0.5) * 8, y + length);
    streak.addColorStop(0, `rgba(68,63,56,${alpha})`);
    streak.addColorStop(1, "rgba(68,63,56,0)");
    c.fillStyle = streak;
    c.fillRect(x, y, w, length);
  }

  // Door surround and cast shadow.
  c.save();
  c.shadowColor = "rgba(0,0,0,0.32)";
  c.shadowBlur = 13;
  c.shadowOffsetX = 5;
  c.shadowOffsetY = 4;
  c.fillStyle = "#aaa9a2";
  c.fillRect(91, 47, 222, 396);
  c.restore();

  c.fillStyle = "#d0cfc8";
  c.fillRect(91, 47, 14, 396);
  c.fillStyle = "#f7f5ee";
  c.fillRect(299, 47, 13, 396);
  c.fillStyle = "#a5a49d";
  c.fillRect(104, 47, 7, 396);

  // Door leaf with worn painted finish.
  const door = c.createLinearGradient(111, 0, 300, 0);
  door.addColorStop(0, "#117a37");
  door.addColorStop(0.18, "#16883c");
  door.addColorStop(0.72, "#0b7130");
  door.addColorStop(1, "#075b28");
  c.fillStyle = door;
  c.fillRect(111, 55, 188, 378);

  c.fillStyle = "rgba(255,255,255,0.10)";
  c.fillRect(116, 58, 3, 372);
  c.fillStyle = "rgba(0,0,0,0.16)";
  c.fillRect(294, 58, 5, 375);

  // Recessed panels.
  const panel = (x, y, w, h) => {
    c.fillStyle = "rgba(0,0,0,0.16)";
    c.fillRect(x, y, w, h);
    c.fillStyle = "rgba(120,205,123,0.24)";
    c.fillRect(x + 3, y + 3, w - 6, h - 6);
    c.strokeStyle = "rgba(0,44,16,0.52)";
    c.lineWidth = 2;
    c.strokeRect(x + 1, y + 1, w - 2, h - 2);
    c.strokeStyle = "rgba(180,230,165,0.20)";
    c.lineWidth = 1;
    c.strokeRect(x + 4, y + 4, w - 8, h - 8);
  };
  panel(129, 73, 151, 124);
  panel(129, 211, 151, 124);
  panel(129, 349, 151, 66);

  // Subtle paint scratches and weathering on the door.
  for (let i = 0; i < 90; i++) {
    const x = 112 + rand() * 185;
    const y = 57 + rand() * 375;
    const len = 2 + rand() * 18;
    line(
      x, y, x + (rand() - 0.5) * 2, y + len,
      rand() > 0.5 ? "rgba(205,235,178,0.15)" : "rgba(0,35,11,0.16)",
      0.5 + rand() * 1.3
    );
  }

  // Door hardware and hinges.
  c.fillStyle = "#c6c0a9";
  c.fillRect(284, 148, 7, 33);
  c.fillRect(284, 362, 7, 33);
  circle(288, 159, 1.5, "#57584f");
  circle(288, 371, 1.5, "#57584f");
  c.fillStyle = "#d4c6a1";
  c.fillRect(268, 255, 7, 21);
  circle(269, 266, 5, "#b7a77f", "#625b48", 1);
  line(272, 266, 281, 266, "#b9aa84", 3);
  circle(282, 266, 3, "#d0c09a", "#6c6048", 1);

  // Ground shadow beneath the bicycle.
  const groundShadow = c.createRadialGradient(310, 448, 10, 310, 448, 220);
  groundShadow.addColorStop(0, "rgba(0,0,0,0.30)");
  groundShadow.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = groundShadow;
  c.fillRect(95, 410, 417, 85);

  const rear = { x: 211, y: 381 };
  const front = { x: 414, y: 381 };
  const crank = { x: 300, y: 381 };
  const seatTop = { x: 267, y: 294 };
  const headTop = { x: 353, y: 282 };
  const headBottom = { x: 363, y: 313 };

  // Tires, rim edges and inner sidewalls.
  for (const wheel of [rear, front]) {
    circle(wheel.x, wheel.y, 75, null, "#101112", 9);
    circle(wheel.x, wheel.y, 68.5, null, "#777a77", 1.2);
    circle(wheel.x, wheel.y, 65.5, null, "#222526", 2);
    circle(wheel.x, wheel.y, 62, null, "#a7aaa5", 1);
    circle(wheel.x, wheel.y, 3.5, "#202223", "#b9bbb6", 1);

    // Fine spokes, crossing toward the hub.
    for (let i = 0; i < 32; i++) {
      const a = (Math.PI * 2 * i) / 32 + (wheel === rear ? 0.035 : 0);
      const bx = wheel.x + Math.cos(a) * 63;
      const by = wheel.y + Math.sin(a) * 63;
      const offset = i % 2 === 0 ? 2.5 : -2.5;
      line(
        wheel.x + offset, wheel.y,
        bx, by,
        i % 3 === 0 ? "rgba(220,223,218,0.75)" : "rgba(120,125,122,0.70)",
        0.65
      );
    }

    circle(wheel.x, wheel.y, 7, "#242729", "#c0c2bd", 1.1);
    circle(wheel.x, wheel.y, 2.5, "#777a76");
  }

  // Tire tread marks.
  for (const wheel of [rear, front]) {
    for (let i = 0; i < 56; i++) {
      const a = (Math.PI * 2 * i) / 56;
      const r1 = 72;
      const r2 = 76;
      line(
        wheel.x + Math.cos(a) * r1,
        wheel.y + Math.sin(a) * r1,
        wheel.x + Math.cos(a) * r2,
        wheel.y + Math.sin(a) * r2,
        "rgba(175,178,173,0.45)",
        0.8
      );
    }
  }

  // Bicycle frame: dark enamel tubes with narrow reflected highlights.
  const tube = (a, b, width = 8) => {
    line(a.x + 1, a.y + 2, b.x + 1, b.y + 2, "rgba(0,0,0,0.45)", width + 3);
    line(a.x, a.y, b.x, b.y, "#111516", width);
    line(a.x - 1.2, a.y - 1.5, b.x - 1.2, b.y - 1.5, "rgba(143,150,145,0.58)", 1.2);
  };

  const seatCluster = { x: 276, y: 313 };
  const rearDrop = { x: 220, y: 375 };
  const frontDrop = { x: 410, y: 375 };

  tube(rearDrop, seatCluster, 7);
  tube(seatCluster, crank, 8);
  tube(rearDrop, crank, 8);
  tube(seatCluster, headTop, 8);
  tube(crank, headBottom, 8);
  tube(headTop, headBottom, 10);
  tube(rearDrop, frontDrop, 4);

  // Seatpost and worn leather saddle.
  tube({ x: 276, y: 313 }, seatTop, 6);
  line(262, 294, 282, 289, "#33302a", 5);
  line(262, 292, 280, 287, "#7d6650", 2);
  c.beginPath();
  c.moveTo(246, 291);
  c.quadraticCurveTo(249, 285, 262, 286);
  c.lineTo(281, 289);
  c.quadraticCurveTo(287, 291, 286, 295);
  c.quadraticCurveTo(278, 299, 263, 296);
  c.lineTo(248, 295);
  c.closePath();
  c.fillStyle = "#493b2d";
  c.fill();
  c.strokeStyle = "#201b16";
  c.lineWidth = 1.5;
  c.stroke();
  line(251, 291, 278, 292, "rgba(191,155,111,0.55)", 1);
  for (let i = 0; i < 8; i++) {
    const x = 253 + i * 3.2;
    line(x, 288 + rand() * 4, x + 1, 293 + rand() * 2, "rgba(195,161,118,0.35)", 0.7);
  }

  // Fork, front wheel stays, and front brake details.
  tube(headBottom, frontDrop, 7);
  line(401, 368, 408, 372, "#111516", 3);
  line(416, 368, 423, 372, "#111516", 3);
  line(402, 359, 422, 359, "#292c2b", 2);
  circle(403, 359, 2, "#858985");
  circle(421, 359, 2, "#858985");

  // Crankset, pedal arms, chainring, chain and pedals.
  circle(crank.x, crank.y, 18, null, "#151819", 3);
  circle(crank.x, crank.y, 13, null, "#858985", 1.5);
  for (let i = 0; i < 10; i++) {
    const a = Math.PI * 2 * i / 10;
    circle(crank.x + Math.cos(a) * 15, crank.y + Math.sin(a) * 15, 1.4, "#c5c8c2");
  }
  line(crank.x, crank.y, 318, 397, "#151819", 5);
  line(crank.x, crank.y, 282, 365, "#151819", 5);
  line(316, 397, 328, 398, "#17191a", 5);
  line(279, 362, 270, 357, "#17191a", 5);

  // Chain lines and sprockets.
  c.beginPath();
  c.moveTo(214, 376);
  c.lineTo(288, 375);
  c.lineTo(219, 387);
  c.closePath();
  c.strokeStyle = "rgba(163,166,161,0.8)";
  c.lineWidth = 1.5;
  c.stroke();
  circle(218, 381, 10, null, "#555958", 1.5);
  circle(218, 381, 5, null, "#a5a8a2", 1);

  // Handlebars, stem and black grips.
  line(357, 286, 359, 268, "#181b1c", 7);
  line(359, 270, 370, 265, "#181b1c", 5);
  c.beginPath();
  c.moveTo(348, 264);
  c.quadraticCurveTo(355, 258, 365, 261);
  c.lineTo(380, 263);
  c.quadraticCurveTo(387, 264, 390, 270);
  c.strokeStyle = "#111414";
  c.lineWidth = 6;
  c.lineCap = "round";
  c.stroke();
  line(348, 263, 340, 263, "#080a0a", 9);
  line(383, 268, 391, 270, "#080a0a", 9);
  line(357, 268, 358, 282, "#858985", 1);

  // Brake levers and cables.
  line(348, 264, 344, 276, "#a5a8a2", 2);
  line(387, 268, 389, 279, "#a5a8a2", 2);
  c.beginPath();
  c.moveTo(345, 275);
  c.bezierCurveTo(328, 293, 343, 316, 330, 342);
  c.strokeStyle = "rgba(28,31,31,0.8)";
  c.lineWidth = 1.2;
  c.stroke();
  c.beginPath();
  c.moveTo(389, 278);
  c.bezierCurveTo(398, 302, 382, 323, 393, 352);
  c.strokeStyle = "rgba(28,31,31,0.75)";
  c.lineWidth = 1.2;
  c.stroke();

  // Metallic bolt heads and small finish details.
  for (const p of [rearDrop, frontDrop, seatCluster, headTop, headBottom, crank]) {
    circle(p.x, p.y, 3, "#343839", "#a4a8a2", 1);
    circle(p.x - 0.7, p.y - 0.7, 0.8, "#d9dcd6");
  }

  // A few wall marks remain visible around the bicycle.
  for (let i = 0; i < 22; i++) {
    const x = rand() * 512;
    const y = 445 + rand() * 30;
    line(x, y, x + 3 + rand() * 15, y + (rand() - 0.5) * 2, "rgba(63,57,47,0.12)", 1 + rand() * 2);
  }

  // Gentle photographic vignette.
  const vignette = c.createRadialGradient(260, 240, 135, 256, 256, 370);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(22,20,17,0.20)");
  c.fillStyle = vignette;
  c.fillRect(0, 0, 512, 512);
}