async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#b9b5ac";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function gradient(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  // Wall behind panel
  ctx.fillStyle = gradient(0, 0, W, H, [
    [0, "#d8d4ca"], [0.45, "#bdbab1"], [1, "#96948d"]
  ]);
  ctx.fillRect(0, 0, W, H);

  // Subtle wall texture
  for (let i = 0; i < 2200; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    const a = Math.random() * 0.045;
    ctx.fillStyle = `rgba(60,55,48,${a})`;
    ctx.fillRect(x, y, Math.random() * 1.5, Math.random() * 1.5);
  }

  // Wall seam
  ctx.fillStyle = "rgba(70,68,64,.22)";
  ctx.fillRect(0, 468, W, 2);
  ctx.fillStyle = "rgba(255,255,255,.28)";
  ctx.fillRect(0, 466, W, 1);

  // Panel shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.55)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetX = 7;
  ctx.shadowOffsetY = 9;
  roundRect(67, 12, 378, 488, 8);
  ctx.fillStyle = "#4a4b49";
  ctx.fill();
  ctx.restore();

  // Outer metal housing
  roundRect(61, 7, 378, 493, 8);
  ctx.fillStyle = gradient(61, 7, 439, 499, [
    [0, "#e3e1db"], [0.08, "#777a78"], [0.18, "#c8c8c3"],
    [0.5, "#686b69"], [0.82, "#b9b9b4"], [1, "#4e514f"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "#343634";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Brushed steel inner face
  roundRect(72, 18, 356, 471, 4);
  ctx.fillStyle = gradient(72, 18, 428, 489, [
    [0, "#a8aaa5"], [0.12, "#d5d5cf"], [0.48, "#929591"],
    [0.78, "#c2c3bd"], [1, "#777a77"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.65)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Brushed metal horizontal lines
  ctx.save();
  roundRect(73, 19, 354, 469, 4);
  ctx.clip();
  for (let y = 20; y < 490; y += 2) {
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,.045)" : "rgba(30,32,30,.035)";
    ctx.fillRect(73, y, 354, 1);
  }
  ctx.restore();

  // Top caption plaque
  roundRect(96, 31, 308, 42, 3);
  ctx.fillStyle = gradient(96, 31, 96, 73, [
    [0, "#343936"], [0.5, "#171b19"], [1, "#424744"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "#858985";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 17px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "#e8e5d8";
  ctx.shadowColor = "rgba(0,0,0,.8)";
  ctx.shadowBlur = 2;
  ctx.shadowOffsetY = 1;
  ctx.fillText("UNITED STATES", 250, 52);
  ctx.shadowColor = "transparent";

  // Button column geometry
  const floors = [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
  const startX = 250;
  const startY = 91;
  const spacing = 27.2;
  const radius = 10.5;

  // recessed button strip
  roundRect(218, 82, 64, 438, 5);
  ctx.fillStyle = "rgba(48,51,49,.48)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.35)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // small indicator strip
  roundRect(103, 88, 42, 425, 3);
  ctx.fillStyle = "rgba(50,53,51,.35)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.25)";
  ctx.stroke();

  for (let i = 0; i < floors.length; i++) {
    const x = startX, y = startY + i * spacing;

    // recess
    ctx.beginPath();
    ctx.arc(x + 1.5, y + 2, radius + 2.5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(28,30,29,.72)";
    ctx.fill();

    // button rim
    const rim = ctx.createRadialGradient(x - 3, y - 4, 1, x, y, radius + 2);
    rim.addColorStop(0, "#f1f0e9");
    rim.addColorStop(0.45, "#b5b7b2");
    rim.addColorStop(0.78, "#555956");
    rim.addColorStop(1, "#242725");
    ctx.beginPath();
    ctx.arc(x, y, radius + 1.5, 0, Math.PI * 2);
    ctx.fillStyle = rim;
    ctx.fill();

    // button face
    const face = ctx.createRadialGradient(x - 3, y - 4, 1, x, y, radius);
    face.addColorStop(0, "#fffef5");
    face.addColorStop(0.55, "#e7e5dc");
    face.addColorStop(1, "#aaa9a2");
    ctx.beginPath();
    ctx.arc(x, y, radius - 0.5, 0, Math.PI * 2);
    ctx.fillStyle = face;
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.8)";
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // number
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = floors[i] > 9 ? "bold 10px Arial, sans-serif" : "bold 12px Arial, sans-serif";
    ctx.fillStyle = "#171918";
    ctx.shadowColor = "rgba(255,255,255,.5)";
    ctx.shadowBlur = 0.5;
    ctx.shadowOffsetY = 0.5;
    ctx.fillText(floors[i], x, y + 0.5);
    ctx.shadowColor = "transparent";
  }

  // Bottom small label
  ctx.font = "9px Arial, sans-serif";
  ctx.fillStyle = "rgba(35,38,36,.72)";
  ctx.textAlign = "center";
  ctx.fillText("SELECT FLOOR", 250, 474);

  // Corner screws
  [[78,24],[422,24],[78,484],[422,484]].forEach(([x,y]) => {
    const g = ctx.createRadialGradient(x-1,y-1,1,x,y,4);
    g.addColorStop(0,"#f0f0eb");
    g.addColorStop(0.5,"#777a76");
    g.addColorStop(1,"#292c2a");
    ctx.beginPath();
    ctx.arc(x,y,3.5,0,Math.PI*2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "#303330";
    ctx.lineWidth = 0.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x-1.5,y); ctx.lineTo(x+1.5,y);
    ctx.strokeStyle = "rgba(20,20,20,.7)";
    ctx.stroke();
  });

  // Foreground vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 250, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}