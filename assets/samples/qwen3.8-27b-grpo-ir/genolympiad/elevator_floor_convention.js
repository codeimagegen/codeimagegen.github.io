async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#24282b;";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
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

  // Background: dark building wall
  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#111416");
  bg.addColorStop(0.42, "#35393b");
  bg.addColorStop(1, "#171a1c");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Faint wall texture
  for (let i = 0; i < 1700; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    const a = Math.random() * 0.055;
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    ctx.fillRect(x, y, 1, 1);
  }

  // Side shadows / architectural edges
  let side = ctx.createLinearGradient(0, 0, 76, 0);
  side.addColorStop(0, "rgba(0,0,0,.78)");
  side.addColorStop(0.65, "rgba(0,0,0,.15)");
  side.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = side;
  ctx.fillRect(0, 0, 78, H);

  let side2 = ctx.createLinearGradient(512, 0, 438, 0);
  side2.addColorStop(0, "rgba(0,0,0,.72)");
  side2.addColorStop(0.58, "rgba(0,0,0,.1)");
  side2.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = side2;
  ctx.fillRect(438, 0, 74, H);

  // Panel outer frame shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.8)";
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 11;
  ctx.fillStyle = "#111415";
  rr(72, 15, 368, 487, 16);
  ctx.fill();
  ctx.restore();

  // Metallic frame
  const frame = ctx.createLinearGradient(72, 0, 440, 0);
  frame.addColorStop(0, "#161a1c");
  frame.addColorStop(0.08, "#9b9d99");
  frame.addColorStop(0.16, "#45494a");
  frame.addColorStop(0.47, "#d1d0c8");
  frame.addColorStop(0.58, "#6a6d6b");
  frame.addColorStop(0.84, "#202426");
  frame.addColorStop(0.93, "#a7a8a1");
  frame.addColorStop(1, "#16191a");
  ctx.fillStyle = frame;
  rr(72, 15, 368, 487, 15);
  ctx.fill();

  // Inner dark bevel
  const bevel = ctx.createLinearGradient(83, 0, 430, 0);
  bevel.addColorStop(0, "#080a0b");
  bevel.addColorStop(0.08, "#5d6260");
  bevel.addColorStop(0.2, "#151819");
  bevel.addColorStop(0.8, "#151819");
  bevel.addColorStop(0.94, "#777a76");
  bevel.addColorStop(1, "#090b0c");
  ctx.fillStyle = bevel;
  rr(80, 23, 352, 471, 10);
  ctx.fill();

  // Brushed steel face
  const face = ctx.createLinearGradient(0, 23, 0, 494);
  face.addColorStop(0, "#d4d3ca");
  face.addColorStop(0.08, "#989b97");
  face.addColorStop(0.17, "#c7c7be");
  face.addColorStop(0.48, "#a6a9a5");
  face.addColorStop(0.78, "#cac9c0");
  face.addColorStop(1, "#777b78");
  ctx.fillStyle = face;
  rr(88, 30, 336, 456, 7);
  ctx.fill();

  // Brushed horizontal grain
  ctx.save();
  rr(88, 30, 336, 456, 7);
  ctx.clip();
  for (let y = 32; y < 486; y += 2) {
    const alpha = 0.018 + Math.random() * 0.025;
    ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    ctx.fillRect(89, y, 334, 0.55);
    if (Math.random() < 0.3) {
      ctx.fillStyle = "rgba(35,38,38,.025)";
      ctx.fillRect(89, y + 1, 334, 0.55);
    }
  }
  ctx.restore();

  // Caption plate
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.35)";
  ctx.shadowBlur = 3;
  ctx.shadowOffsetY = 2;
  ctx.fillStyle = "#202426";
  rr(112, 43, 288, 38, 4);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#bfc0b8";
  rr(114, 45, 284, 34, 3);
  ctx.fill();
  ctx.fillStyle = "#25292a";
  rr(117, 48, 278, 28, 2);
  ctx.fill();
  text("UNITED STATES", 256, 62.5, "bold 15px Arial, sans-serif", "#e8e6dc");
  text("ELEVATOR", 256, 78, "bold 7px Arial, sans-serif", "#aeb1ad");

  // Small indicator strip
  ctx.fillStyle = "#454a49";
  rr(108, 91, 296, 14, 3);
  ctx.fill();
  ctx.fillStyle = "#111718";
  rr(112, 94, 288, 7, 2);
  ctx.fill();
  text("FLOOR", 132, 98, "bold 6px Arial", "#8d9692", "left");
  text("SERVICE", 375, 98, "bold 6px Arial", "#8d9692", "right");

  // Button geometry: lowest floor at bottom, exactly 15 floors
  const floors = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  const cx = 256, radius = 27, gap = 16;
  const topY = 119, bottomY = 469;
  const step = (bottomY - topY) / (floors.length - 1);

  // Button recesses
  floors.forEach((floor, i) => {
    const idx = floors.length - 1 - i; // floor 1 at bottom
    const y = bottomY - idx * step;

    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.55)";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = "#363a39";
    ctx.beginPath();
    ctx.arc(cx, y, radius + 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // recessed ring
    const ring = ctx.createRadialGradient(cx - 7, y - 9, 4, cx, y, radius + 4);
    ring.addColorStop(0, "#ecebe4");
    ring.addColorStop(0.5, "#7d817e");
    ring.addColorStop(0.82, "#252928");
    ring.addColorStop(1, "#b4b5ae");
    ctx.fillStyle = ring;
    ctx.beginPath();
    ctx.arc(cx, y, radius + 2, 0, Math.PI * 2);
    ctx.fill();

    // button face
    const button = ctx.createRadialGradient(cx - 9, y - 11, 3, cx + 4, y + 7, radius);
    button.addColorStop(0, "#f2f2eb");
    button.addColorStop(0.28, "#d9d9d2");
    button.addColorStop(0.68, "#aeb1ad");
    button.addColorStop(1, "#747875");
    ctx.fillStyle = button;
    ctx.beginPath();
    ctx.arc(cx, y, radius, 0, Math.PI * 2);
    ctx.fill();

    // button edge
    ctx.strokeStyle = "rgba(35,39,38,.8)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, y, radius, 0, Math.PI * 2);
    ctx.stroke();

    // subtle top highlight
    ctx.strokeStyle = "rgba(255,255,255,.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, y - 1, radius - 2, Math.PI * 1.12, Math.PI * 1.83);
    ctx.stroke();

    // engraved number shadow and number
    text(floor, cx + 1, y + 2, "bold 20px Arial, sans-serif", "rgba(20,23,23,.75)");
    text(floor, cx, y, "bold 20px Arial, sans-serif", "#171b1c");

    // tiny side indicator
    ctx.fillStyle = "rgba(255,255,255,.35)";
    ctx.beginPath();
    ctx.arc(171, y, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Bottom engraved service line
  ctx.fillStyle = "rgba(50,52,50,.55)";
  rr(145, 493, 222, 5, 2);
  ctx.fill();
  text("15 FLOORS", 256, 500, "bold 6px Arial", "#666a67");

  // Fine vignette
  const vignette = ctx.createRadialGradient(256, 250, 170, 256, 250, 380);
  vignette.addColorStop(0.6, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.38)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}