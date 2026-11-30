async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#fdfcf9";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.imageSmoothingEnabled = true;

  const W = 512, H = 512;

  // soft paper background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#ffffff");
  bg.addColorStop(1, "#f7f5f0");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // subtle paper grain
  ctx.globalAlpha = 0.055;
  for (let i = 0; i < 3500; i++) {
    const x = Math.random() * W;
    const y = Math.random() * H;
    const a = Math.random() * 1.4;
    ctx.fillStyle = Math.random() > 0.5 ? "#887e70" : "#ffffff";
    ctx.fillRect(x, y, a, a);
  }
  ctx.globalAlpha = 1;

  // thin document border
  ctx.strokeStyle = "#ddd8ce";
  ctx.lineWidth = 1;
  ctx.strokeRect(12, 12, 488, 488);

  // header panel
  const header = ctx.createLinearGradient(0, 0, 0, 62);
  header.addColorStop(0, "#f8f5ed");
  header.addColorStop(1, "#ebe7df");
  ctx.fillStyle = header;
  ctx.fillRect(20, 17, 472, 57);

  ctx.strokeStyle = "#d7d1c7";
  ctx.lineWidth = 1;
  ctx.strokeRect(20, 17, 472, 57);

  // school / room title
  ctx.fillStyle = "#354858";
  ctx.font = "600 10px Arial, Helvetica, sans-serif";
  ctx.letterSpacing = "0.7px";
  ctx.fillText("HOMEROOM 9C", 34, 31);

  ctx.fillStyle = "#777b79";
  ctx.font = "500 8px Arial, Helvetica, sans-serif";
  ctx.fillText("CLASS REPORT CARD", 34, 48);

  // divider
  ctx.strokeStyle = "#e4e0d9";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(34, 58);
  ctx.lineTo(478, 58);
  ctx.stroke();

  // table header
  ctx.fillStyle = "#fff";
  ctx.fillRect(28, 67, 456, 46);

  const colLabels = [
    { x: 28, w: 316, label: "STUDENT NAME" },
    { x: 378, w: 106, label: "GRADE" }
  ];

  for (const c of colLabels) {
    ctx.fillStyle = "#4c5965";
    ctx.font = "600 8px Arial, Helvetica, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(c.label, c.x, 82);

    ctx.strokeStyle = "#e6e1d9";
    ctx.strokeRect(c.x, 67, c.w, 46);
  }

  // column vertical dividers
  ctx.strokeStyle = "#ded9d0";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(344, 67);
  ctx.lineTo(344, 113);
  ctx.stroke();

  // table body
  const rows = [
    ["Ravi", "C"],
    ["Tom", "B"],
    ["Zoe", "D"],
    ["Ann", "A"],
    ["Ola", "E"],
    ["Uma", "F"]
  ];

  const rowH = 35;
  const startY = 113;

  rows.forEach((row, index) => {
    const [name, grade] = row;

    // individual row cell
    const nameX = 28, nameW = 316;
    const gradeX = 378, gradeW = 106;

    // name area
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(nameX, startY + index * rowH, nameW, rowH);
    ctx.strokeStyle = "#e5e0d8";
    ctx.strokeRect(nameX, startY + index * rowH, nameW, rowH);

    ctx.fillStyle = "#354858";
    ctx.font = "700 11px Arial, Helvetica, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(name, nameX + 9, startY + index * rowH + 22.5);

    // grade area
    ctx.fillStyle = "#fdfdfc";
    ctx.fillRect(gradeX, startY + index * rowH, gradeW, rowH);
    ctx.strokeStyle = "#e5e0d8";
    ctx.strokeRect(gradeX, startY + index * rowH, gradeW, rowH);

    const gradeColors = {
      "F": "#286c82",
      "E": "#4c91a2",
      "D": "#d39b56",
      "C": "#a86852",
      "B": "#738299",
      "A": "#6b6677"
    };
    ctx.fillStyle = gradeColors[grade] || "#5c6671";
    ctx.font = "800 14px Arial, Helvetica, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(grade, gradeX + gradeW / 2, startY + index * rowH + 22.5);
    ctx.textAlign = "left";

    // thin lower separator
    ctx.strokeStyle = "rgba(210,204,196,0.8)";
    ctx.beginPath();
    ctx.moveTo(344, startY + index * rowH + rowH);
    ctx.lineTo(484, startY + index * rowH + rowH);
    ctx.stroke();
  });

  // highlight only the best student's grade (Uma, F)
  ctx.strokeStyle = "#b58638";
  ctx.lineWidth = 1;
  ctx.strokeRect(421, 158, 39, 39);

  // gold star
  ctx.save();
  ctx.translate(440.5, 177.5);
  ctx.fillStyle = "#d7a83b";
  ctx.shadowColor = "rgba(0,0,0,.18)";
  ctx.shadowBlur = 2;
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.lineTo(3.2, -3.2);
  ctx.lineTo(10.2, -3.2);
  ctx.lineTo(3.8, 1.5);
  ctx.lineTo(6.2, 8.2);
  ctx.lineTo(0, 5);
  ctx.lineTo(-6.2, 8.2);
  ctx.lineTo(-3.8, 1.5);
  ctx.lineTo(-10.2, -3.2);
  ctx.lineTo(-3.2, -3.2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // tiny footer line
  ctx.fillStyle = "#d7d2c8";
  ctx.fillRect(20, 491, 472, 1);
}