async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#f1f3f5";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  ctx.fillStyle = "#f1f3f5";
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.shadowColor = "rgba(15,23,32,.18)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = "#fff";
  ctx.fillRect(25, 17, 462, 480);
  ctx.restore();

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(25, 17, 462, 480);

  ctx.fillStyle = "#eef3f7";
  ctx.fillRect(25, 17, 462, 72);

  ctx.fillStyle = "#19344f";
  ctx.font = "700 12px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("HOMEROOM 9C", 256, 43);

  ctx.font = "700 27px Georgia, 'Times New Roman', serif";
  ctx.fillStyle = "#142b42";
  ctx.fillText("REPORT CARD", 256, 73);

  ctx.strokeStyle = "#d2dae0";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(45, 96);
  ctx.lineTo(467, 96);
  ctx.stroke();

  const headerY = 109;
  const headerH = 39;
  const leftX = 45;
  const totalW = 422;
  const nameW = 322;
  const gradeW = 100;

  ctx.fillStyle = "#213e5d";
  ctx.fillRect(leftX, headerY, totalW, headerH);

  ctx.font = "700 12px Arial, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "left";
  ctx.fillText("STUDENT", 62, headerY + 25);

  ctx.textAlign = "center";
  ctx.fillText("GRADE", leftX + nameW + gradeW / 2, headerY + 25);

  const rows = [
    ["Ravi", "C"],
    ["Tom", "B"],
    ["Zoe", "D"],
    ["Ann", "A"],
    ["Ola", "E"],
    ["Uma", "F"]
  ];

  const rowH = 52;
  const startY = headerY + headerH;

  rows.forEach((row, i) => {
    const y = startY + i * rowH;
    const isTop = row[1] === "F";

    ctx.fillStyle = isTop ? "#fff8c9" : (i % 2 ? "#fafbfc" : "#ffffff");
    ctx.fillRect(leftX, y, totalW, rowH);

    ctx.strokeStyle = "#dce3e8";
    ctx.beginPath();
    ctx.moveTo(leftX, y + rowH);
    ctx.lineTo(leftX + totalW, y + rowH);
    ctx.stroke();

    ctx.strokeStyle = "#dce3e8";
    ctx.beginPath();
    ctx.moveTo(leftX + nameW, y);
    ctx.lineTo(leftX + nameW, y + rowH);
    ctx.stroke();

    ctx.font = "600 18px Arial, sans-serif";
    ctx.fillStyle = "#243648";
    ctx.textAlign = "left";
    ctx.fillText(row[0], 62, y + 33);

    ctx.font = "800 23px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#1d3550";
    ctx.fillText(row[1], leftX + nameW + gradeW / 2, y + 35);

    if (isTop) {
      drawStar(ctx, leftX + totalW - 22, y + 26, 9, "#f6c537");
    }
  });

  ctx.strokeStyle = "#c9d2d9";
  ctx.lineWidth = 1;
  ctx.strokeRect(leftX, headerY, totalW, headerH + rows.length * rowH);

  ctx.fillStyle = "#8b969d";
  ctx.font = "11px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Termly results  •  Homeroom 9C", 256, 486);

  function drawStar(ctx, cx, cy, outer, color) {
    const inner = outer * 0.43;
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5;
      const r = i % 2 === 0 ? outer : inner;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.shadowColor = "rgba(180,125,0,.28)";
    ctx.shadowBlur = 3;
    ctx.fillStyle = color;
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "#d5a823";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }
}