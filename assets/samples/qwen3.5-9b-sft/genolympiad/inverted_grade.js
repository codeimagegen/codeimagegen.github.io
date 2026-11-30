async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#fff";
  stage.style.fontFamily = "Arial, Helvetica, sans-serif";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 512);

  const y = 17;
  const h = 47;
  const left = 31;
  const right = 481;
  const col = 51;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = "#15243c";
  ctx.fillRect(left, y, col, h);
  ctx.fillRect(left + col, y, col, h);
  ctx.fillRect(left + col * 2, y, col, h);
  ctx.fillRect(left + col * 3, y, right - left - col * 4, h);

  ctx.fillStyle = "#192d4d";
  ctx.fillRect(left - 3, y - 3, 474, h + 6);
  ctx.fillStyle = "#3d5678";
  ctx.fillRect(left - 3, y - 3, 474, 2);

  ctx.fillStyle = "#f9fbfd";
  ctx.fillRect(left, y + h, col, h);
  ctx.fillRect(left + col, y + h, col, h);
  ctx.fillRect(left + col * 2, y + h, col, h);
  ctx.fillRect(left + col * 3, y + h, right - left - col * 4, h);

  ctx.fillStyle = "#0f2849";
  ctx.fillRect(left, y + h - 3, right - left, h + 6);
  ctx.fillStyle = "#d8e0e9";
  ctx.fillRect(left, y + h - 3, right - left, 2);

  const rows = [
    ["Ravi", "C"],
    ["Tom", "B"],
    ["Zoe", "D"],
    ["Ann", "A"],
    ["Ola", "E"],
    ["Uma", "F"]
  ];

  const xLabels = [
    { value: "Student", width: 90 },
    { value: "Name", width: 260 },
    { value: "Grade", width: 120 }
  ];

  function drawStar(cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.shadowColor = "#fff4a8";
    ctx.shadowBlur = 7;
    ctx.fillStyle = "#f8c52e";
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(2.6, -2.8);
    ctx.lineTo(9.5, -2.8);
    ctx.lineTo(4.5, 2.2);
    ctx.lineTo(7.1, 8);
    ctx.lineTo(0, 4.4);
    ctx.lineTo(-7.1, 8);
    ctx.lineTo(-4.5, 2.2);
    ctx.lineTo(-9.5, -2.8);
    ctx.lineTo(-2.6, -2.8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "left";
  ctx.font = "600 10px Arial, Helvetica, sans-serif";
  ctx.letterSpacing = "0px";

  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = "#0d2442";
    ctx.fillRect(left, y, col, h);
    ctx.fillRect(left + col, y, col, h);
    ctx.fillRect(left + col * 2, y, col, h);
    ctx.fillRect(left + col * 3, y, right - left - col * 4, h);
    ctx.fillStyle = "#425a7c";
    ctx.fillRect(left - 3, y - 3, 474, 2);
  }

  const startY = y + 12;

  for (let r = 0; r < xLabels.length; r++) {
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(xLabels[r].value, xLabels[r].width / 2, startY + h * 0.62);
    ctx.textAlign = "left";
  }

  for (let i = 0; i < rows.length; i++) {
    const [name, grade] = rows[i];
    const rowTop = startY + i * h;

    ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#fafdfe";
    ctx.fillRect(left, rowTop, col, h);
    ctx.fillRect(left + col, rowTop, col, h);
    ctx.fillRect(left + col * 2, rowTop, col, h);
    ctx.fillRect(left + col * 3, rowTop, right - left - col * 4, h);
    ctx.fillStyle = "#425978";
    ctx.fillRect(left - 3, rowTop - 3, 474, 2);
    ctx.fillStyle = "#15243c";
    ctx.fillRect(left, rowTop + h - 3, right - left, 2);

    ctx.fillStyle = "#1a2f50";
    ctx.textAlign = "center";
    ctx.font = "600 10px Arial, Helvetica, sans-serif";
    ctx.fillText("Student", xLabels[0].width / 2, rowTop + h * 0.62);
    ctx.font = "600 10px Arial, Helvetica, sans-serif";
    ctx.fillText("Name", xLabels[1].width / 2, rowTop + h * 0.62);
    ctx.font = "600 10px Arial, Helvetica, sans-serif";
    ctx.fillText("Grade", xLabels[2].width / 2, rowTop + h * 0.62);

    ctx.textAlign = "left";
    ctx.font = "700 16px Arial, Helvetica, sans-serif";
    ctx.fillStyle = "#15243c";
    ctx.fillText(name, xLabels[1].width / 2, rowTop + h * 0.58);

    ctx.font = "800 14px Arial, Helvetica, sans-serif";
    ctx.fillStyle = "#15243c";
    ctx.fillText(grade, xLabels[2].width / 2, rowTop + h * 0.6);

    if (grade === "F") {
      drawStar(left + col * 2.25, rowTop + h * 0.27);
    }
  }

  ctx.fillStyle = "#15243c";
  ctx.fillRect(left - 2, startY - 2, 478, 2);
}