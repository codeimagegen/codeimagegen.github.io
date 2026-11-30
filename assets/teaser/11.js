async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#fafafa";

  const canvas = document.createElement("canvas");
  const scale = 2;
  canvas.width = 512 * scale;
  canvas.height = 512 * scale;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  const W = 512, H = 512;
  const ink = "#101110";
  const red = "#dc2b24";
  const paper = "#f7f6f1";
  const gray = "#77766f";

  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, W, H);

  // subtle warm paper grain
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < image.data.length; i += 4) {
    const n = Math.floor((rand() - 0.5) * 5);
    image.data[i] += n;
    image.data[i + 1] += n;
    image.data[i + 2] += n;
  }
  ctx.putImageData(image, 0, 0);

  const font = (weight, size, family = "Helvetica Neue, Helvetica, Arial, sans-serif") =>
    `${weight} ${size}px ${family}`;

  // registration-like corner marks
  ctx.strokeStyle = "#d0cec8";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(15, 17); ctx.lineTo(15, 11); ctx.lineTo(21, 11);
  ctx.moveTo(497, 11); ctx.lineTo(497, 17);
  ctx.stroke();

  // top masthead
  ctx.fillStyle = ink;
  ctx.font = font("700", 9);
  ctx.letterSpacing = "1.5px";
  ctx.fillText("ZÜRICH · INTERNATIONAL FESTIVAL OF DISCOVERY", 18, 29);
  ctx.letterSpacing = "0px";

  ctx.strokeStyle = ink;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(18, 39);
  ctx.lineTo(494, 39);
  ctx.stroke();

  // left heading
  ctx.fillStyle = ink;
  ctx.font = font("800", 57);
  ctx.fillText("SCIENCE", 18, 105);
  ctx.font = font("800", 36);
  ctx.fillText("WEEK", 18, 143);
  ctx.fillStyle = red;
  ctx.font = font("700", 27);
  ctx.fillText("2026", 18, 174);

  ctx.fillStyle = gray;
  ctx.font = font("500", 8);
  ctx.fillText("THE PUBLIC PROGRAMME", 18, 193);
  ctx.strokeStyle = "#d7d5cf";
  ctx.beginPath();
  ctx.moveTo(18, 201);
  ctx.lineTo(277, 201);
  ctx.stroke();

  // abstract black/white/red composition
  const cx = 157, cy = 315, rOuter = 126;
  ctx.save();
  ctx.beginPath();
  ctx.rect(18, 214, 258, 210);
  ctx.clip();

  ctx.fillStyle = "#e4e3dd";
  ctx.fillRect(18, 214, 258, 210);

  // irregular black base disc
  ctx.beginPath();
  ctx.ellipse(cx + 2, cy + 2, rOuter, rOuter - 8, -0.11, 0, Math.PI * 2);
  ctx.fillStyle = ink;
  ctx.fill();

  // inner light ring
  ctx.beginPath();
  ctx.arc(cx - 3, cy + 1, 102, 0, Math.PI * 2);
  ctx.fillStyle = "#f4f3ed";
  ctx.fill();

  // concentric ink rings
  const rings = [
    [91, red, 4],
    [80, ink, 2],
    [69, red, 1],
    [58, ink, 5],
    [47, "#f7f6f1", 9],
    [35, red, 3],
    [24, ink, 8],
    [10, paper, 14]
  ];
  rings.forEach(([r, color, width]) => {
    ctx.beginPath();
    ctx.arc(cx - 3, cy + 1, r, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  });

  // central core
  ctx.beginPath();
  ctx.arc(cx - 3, cy + 1, 17, 0, Math.PI * 2);
  ctx.fillStyle = ink;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx - 8, cy - 4, 7, 0, Math.PI * 2);
  ctx.fillStyle = red;
  ctx.fill();

  // sweeping waves crossing the form
  ctx.lineCap = "round";
  const wave = (offset, color, width, phase) => {
    ctx.beginPath();
    for (let x = 15; x <= 280; x += 3) {
      const y = cy + offset +
        Math.sin((x - 135) / 24 + phase) * 7 +
        Math.sin((x - 135) / 11 + phase * 1.7) * 2;
      if (x === 15) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };
  wave(-112, "#f7f6f1", 5, 0.5);
  wave(111, "#f7f6f1", 3, 1.8);
  wave(-99, red, 2, 0.4);
  wave(95, red, 2, 1.2);

  // radial ticks in the ring
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 22) {
    const x1 = cx - 3 + Math.cos(a) * 72;
    const y1 = cy + 1 + Math.sin(a) * 72;
    const x2 = cx - 3 + Math.cos(a) * 79;
    const y2 = cy + 1 + Math.sin(a) * 79;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = a % (Math.PI / 2) < 0.1 ? red : "#77766f";
    ctx.lineWidth = a % (Math.PI / 2) < 0.1 ? 2 : 1;
    ctx.stroke();
  }
  ctx.restore();

  // left caption
  ctx.fillStyle = ink;
  ctx.font = font("600", 7);
  ctx.fillText("PHASE / INTERFERENCE", 20, 437);
  ctx.fillStyle = gray;
  ctx.font = font("400", 6);
  ctx.fillText("A STUDY OF WAVE PROPAGATION", 20, 446);

  // right programme panel
  ctx.fillStyle = ink;
  ctx.font = font("700", 11);
  ctx.fillText("PROGRAMME", 298, 65);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(298, 71);
  ctx.lineTo(494, 71);
  ctx.stroke();

  ctx.fillStyle = gray;
  ctx.font = font("600", 6);
  ctx.fillText("DATES", 298, 86);
  ctx.fillText("TIME", 374, 86);
  ctx.fillText("EVENT", 410, 86);

  ctx.strokeStyle = "#bcbab4";
  ctx.beginPath();
  ctx.moveTo(298, 92);
  ctx.lineTo(494, 92);
  ctx.stroke();

  const rows = [
    ["09", "OCT", "10:00", "Opening Lecture"],
    ["10", "OCT", "11:30", "Quantum Materials"],
    ["10", "OCT", "15:00", "Robotics in Motion"],
    ["11", "OCT", "10:15", "Climate Systems"],
    ["11", "OCT", "14:00", "Neuroscience Talk"],
    ["12", "OCT", "11:00", "AI & Society"],
    ["12", "OCT", "16:30", "Particle Physics"],
    ["13", "OCT", "10:00", "Biosphere Forum"],
    ["13", "OCT", "18:00", "Closing Dialogue"]
  ];

  ctx.textBaseline = "alphabetic";
  rows.forEach((row, i) => {
    const y = 106 + i * 34;
    ctx.fillStyle = red;
    ctx.font = font("700", 12);
    ctx.fillText(String(i + 1).padStart(2, "0"), 298, y + 4);

    ctx.fillStyle = ink;
    ctx.font = font("700", 8);
    ctx.fillText(row[0], 323, y);
    ctx.fillStyle = gray;
    ctx.font = font("500", 7);
    ctx.fillText(row[1], 350, y);
    ctx.fillStyle = ink;
    ctx.font = font("600", 8);
    ctx.fillText(row[2], 378, y);

    ctx.fillStyle = "#252524";
    ctx.font = font("500", 8);
    ctx.fillText(row[3], 404, y);

    ctx.strokeStyle = "#d8d6d0";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(298, y + 9);
    ctx.lineTo(494, y + 9);
    ctx.stroke();
  });

  // lower information
  ctx.fillStyle = ink;
  ctx.font = font("700", 8);
  ctx.fillText("LOCATION", 298, 431);
  ctx.fillStyle = gray;
  ctx.font = font("400", 7);
  ctx.fillText("KULTURAL ZENTRUM / HALL 3", 298, 443);
  ctx.fillText("ZÜRICH, SWITZERLAND", 298, 453);

  ctx.fillStyle = red;
  ctx.font = font("700", 9);
  ctx.fillText("FREE ENTRY", 298, 477);
  ctx.strokeStyle = ink;
  ctx.beginPath();
  ctx.moveTo(298, 484);
  ctx.lineTo(494, 484);
  ctx.stroke();

  ctx.fillStyle = gray;
  ctx.font = font("400", 6);
  ctx.fillText("www.scienceweek.ch", 298, 496);
}