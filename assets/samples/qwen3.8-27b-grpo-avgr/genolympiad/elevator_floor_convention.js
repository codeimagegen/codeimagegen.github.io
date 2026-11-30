async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#24282b;";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function text(str, x, y, font, color, align = "center") {
    ctx.save();
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(str, x, y);
    ctx.restore();
  }

  // Background wall / dim corridor
  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#15191c");
  bg.addColorStop(.45, "#30363a");
  bg.addColorStop(1, "#121619");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Wall seam and reflected light
  ctx.fillStyle = "rgba(142,151,151,.07)";
  ctx.fillRect(0, 0, 15, 512);
  ctx.fillRect(34, 0, 3, 512);
  const light = ctx.createRadialGradient(125, 140, 10, 180, 190, 310);
  light.addColorStop(0, "rgba(204,217,214,.12)");
  light.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);

  // Panel cast shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.75)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetX = 8;
  ctx.shadowOffsetY = 13;
  rr(95, 16, 320, 480, 13);
  ctx.fillStyle = "#111518";
  ctx.fill();
  ctx.restore();

  // Brushed stainless frame
  const frame = ctx.createLinearGradient(95, 0, 415, 0);
  frame.addColorStop(0, "#535b5d");
  frame.addColorStop(.07, "#aeb5b5");
  frame.addColorStop(.19, "#5d6465");
  frame.addColorStop(.52, "#c3c7c5");
  frame.addColorStop(.72, "#777e7e");
  frame.addColorStop(.92, "#c4c7c4");
  frame.addColorStop(1, "#4e5556");
  rr(95, 16, 320, 480, 13);
  ctx.fillStyle = frame;
  ctx.fill();

  // Frame bevel
  rr(101, 22, 308, 468, 9);
  ctx.strokeStyle = "rgba(245,248,245,.38)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Inner dark panel
  const inner = ctx.createLinearGradient(108, 0, 401, 0);
  inner.addColorStop(0, "#202528");
  inner.addColorStop(.14, "#383e40");
  inner.addColorStop(.55, "#22282b");
  inner.addColorStop(1, "#151a1d");
  rr(110, 30, 292, 452, 7);
  ctx.fillStyle = inner;
  ctx.fill();

  // brushed metal texture
  ctx.save();
  rr(110, 30, 292, 452, 7);
  ctx.clip();
  for (let y = 34; y < 480; y += 3) {
    ctx.strokeStyle = y % 9 === 0 ? "rgba(255,255,255,.025)" : "rgba(0,0,0,.035)";
    ctx.lineWidth = .55;
    ctx.beginPath();
    ctx.moveTo(112, y);
    ctx.lineTo(400, y + .5);
    ctx.stroke();
  }
  ctx.restore();

  // Header plaque
  rr(126, 43, 260, 46, 4);
  ctx.fillStyle = "#161a1c";
  ctx.fill();
  ctx.strokeStyle = "#737a79";
  ctx.lineWidth = 1;
  ctx.stroke();

  text("UNITED STATES", 256, 61, "bold 14px Arial, sans-serif", "#eef1ed");
  text("ELEVATOR", 256, 78, "7px Arial, sans-serif", "#aeb6b4");

  // Button area inset
  rr(126, 99, 260, 365, 5);
  ctx.fillStyle = "rgba(8,12,14,.35)";
  ctx.fill();
  ctx.strokeStyle = "rgba(132,143,141,.28)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // United States convention: floor 13 is omitted.
  // Exactly 15 served floors: 1,2,4,5,6,7,8,9,10,11,12,14,15,16,17.
  const floors = [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17];

  const startX = 256;
  const startY = 119;
  const gapY = 22.65;
  const radius = 9.25;

  // side alignment marks
  for (let i = 0; i < floors.length; i++) {
    const y = startY + i * gapY;
    ctx.strokeStyle = "rgba(185,193,190,.20)";
    ctx.lineWidth = .7;
    ctx.beginPath();
    ctx.moveTo(134, y);
    ctx.lineTo(139, y);
    ctx.moveTo(373, y);
    ctx.lineTo(378, y);
    ctx.stroke();
  }

  floors.forEach((floor, i) => {
    const y = startY + i * gapY;
    const x = startX;

    // Recess
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.72)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.beginPath();
    ctx.arc(x, y, radius + 1.8, 0, Math.PI * 2);
    ctx.fillStyle = "#101416";
    ctx.fill();
    ctx.restore();

    // Bevel
    const bezel = ctx.createRadialGradient(x - 2, y - 3, 1, x, y, radius + 1);
    bezel.addColorStop(0, "#e8e9e5");
    bezel.addColorStop(.48, "#b6bab6");
    bezel.addColorStop(.8, "#6d7472");
    bezel.addColorStop(1, "#303739");
    ctx.beginPath();
    ctx.arc(x, y, radius + .6, 0, Math.PI * 2);
    ctx.fillStyle = bezel;
    ctx.fill();

    // White button
    const button = ctx.createRadialGradient(x - 3, y - 4, 1, x, y, radius);
    button.addColorStop(0, "#ffffff");
    button.addColorStop(.62, "#f2f3ed");
    button.addColorStop(1, "#c6cbc5");
    ctx.beginPath();
    ctx.arc(x, y, radius - .65, 0, Math.PI * 2);
    ctx.fillStyle = button;
    ctx.fill();

    // subtle button edge
    ctx.beginPath();
    ctx.arc(x, y, radius - .75, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(73,78,75,.48)";
    ctx.lineWidth = .55;
    ctx.stroke();

    text(String(floor), x, y + .25,
      floor >= 10 ? "bold 8.2px Arial, sans-serif" : "bold 10px Arial, sans-serif",
      "#202526");
  });

  // Bottom indicator / status strip
  rr(126, 474, 260, 28, 4);
  ctx.fillStyle = "#151a1c";
  ctx.fill();
  ctx.strokeStyle = "#6e7674";
  ctx.lineWidth = .8;
  ctx.stroke();

  // small illuminated floor display
  rr(154, 478, 62, 20, 2);
  ctx.fillStyle = "#07100d";
  ctx.fill();
  ctx.strokeStyle = "#4c5d54";
  ctx.lineWidth = .6;
  ctx.stroke();
  text("1", 185, 488, "bold 16px monospace", "#83e98d");

  text("CALL", 326, 488, "bold 9px Arial, sans-serif", "#adb5b2");
  ctx.beginPath();
  ctx.arc(362, 488, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = "#27402d";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(360.5, 486.5, 1.2, 0, Math.PI * 2);
  ctx.fillStyle = "#9fe39b";
  ctx.fill();

  // Highlight reflections on frame
  ctx.save();
  ctx.globalAlpha = .18;
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.moveTo(102, 26);
  ctx.lineTo(112, 26);
  ctx.lineTo(112, 470);
  ctx.lineTo(103, 475);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // slight photographic vignette
  const vignette = ctx.createRadialGradient(256, 245, 170, 256, 255, 390);
  vignette.addColorStop(.55, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.30)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}