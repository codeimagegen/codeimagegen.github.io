async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#17191a";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  // Wall behind the panel
  const wall = ctx.createLinearGradient(0, 0, W, H);
  wall.addColorStop(0, "#777774");
  wall.addColorStop(0.42, "#a9aaa6");
  wall.addColorStop(1, "#656764");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);

  // Subtle brick / tile texture
  for (let y = -10; y < H; y += 27) {
    for (let x = -10; x < W; x += 62) {
      const offset = ((Math.floor(y / 27) % 2) * 29);
      ctx.strokeStyle = "rgba(42,43,42,.15)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + offset, y + 1);
      ctx.lineTo(x + offset + 60, y + 1);
      ctx.moveTo(x + offset, y);
      ctx.lineTo(x + offset, y + 26);
      ctx.stroke();
    }
  }

  // Soft ambient light
  const light = ctx.createRadialGradient(245, 155, 20, 245, 155, 350);
  light.addColorStop(0, "rgba(255,255,255,.26)");
  light.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);

  // Panel shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.66)";
  ctx.shadowBlur = 25;
  ctx.shadowOffsetX = 9;
  ctx.shadowOffsetY = 16;
  const metal = ctx.createLinearGradient(54, 20, 460, 500);
  metal.addColorStop(0, "#4f5557");
  metal.addColorStop(.07, "#b7bcb8");
  metal.addColorStop(.21, "#737a7b");
  metal.addColorStop(.43, "#d2d4cf");
  metal.addColorStop(.61, "#8b9190");
  metal.addColorStop(.82, "#c2c6c2");
  metal.addColorStop(1, "#555c5d");
  ctx.fillStyle = metal;
  ctx.beginPath();
  ctx.roundRect(54, 18, 404, 482, 15);
  ctx.fill();
  ctx.restore();

  // Outer frame bevels
  ctx.strokeStyle = "rgba(238,240,235,.55)";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(64, 28);
  ctx.lineTo(447, 28);
  ctx.lineTo(448, 475);
  ctx.stroke();
  ctx.strokeStyle = "rgba(30,34,34,.52)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(449, 30);
  ctx.lineTo(450, 472);
  ctx.stroke();

  // Upper panel head
  const head = ctx.createLinearGradient(60, 27, 60, 112);
  head.addColorStop(0, "#d7dad6");
  head.addColorStop(.5, "#858b8a");
  head.addColorStop(1, "#b7bbb7");
  ctx.fillStyle = head;
  ctx.beginPath();
  ctx.roundRect(59, 25, 394, 91, 11);
  ctx.fill();

  // Small top reflection
  ctx.fillStyle = "rgba(255,255,255,.36)";
  ctx.beginPath();
  ctx.moveTo(65, 35);
  ctx.lineTo(447, 35);
  ctx.lineTo(447, 44);
  ctx.lineTo(65, 44);
  ctx.closePath();
  ctx.fill();

  // Header label
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#202729";
  ctx.font = "600 21px Arial, Helvetica, sans-serif";
  ctx.shadowColor = "rgba(255,255,255,.5)";
  ctx.shadowBlur = 1;
  ctx.fillText("UNITED STATES", 256, 58);
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#536063";
  ctx.fillRect(105, 75, 302, 1);

  ctx.fillStyle = "#dfe2de";
  ctx.font = "600 11px Arial, sans-serif";
  ctx.fillText("FLOOR SELECTOR", 256, 94);

  // Divider plate
  ctx.fillStyle = "#687070";
  ctx.fillRect(63, 106, 387, 7);
  ctx.fillStyle = "rgba(255,255,255,.22)";
  ctx.fillRect(65, 107, 382, 1);

  // Button area
  const rows = [136, 192, 248, 304, 360, 416];
  const cols = [-35, 4, 43, 82];
  const btnX = 65;
  const btnY = 123;
  const btnW = 32;
  const btnH = 43;

  // Dark recessed grid
  ctx.fillStyle = "rgba(35,39,38,.17)";
  ctx.beginPath();
  ctx.roundRect(62, 117, 388, 375, 6);
  ctx.fill();

  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < cols.length; c++) {
      const x = btnX + cols[c] * (btnW + 3);
      const y = btnY + rows[r];
      const floor = 16 - r;
      const number = floor === 1 ? "1" : "";

      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,.55)";
      ctx.shadowBlur = 5;
      ctx.shadowOffsetY = 3;
      const buttonGrad = ctx.createRadialGradient(x - 9, y - 11, 2, x, y, 18);
      buttonGrad.addColorStop(0, "#eeeeea");
      buttonGrad.addColorStop(.27, "#c8cbc7");
      buttonGrad.addColorStop(.7, "#8c9391");
      buttonGrad.addColorStop(1, "#555d5c");
      ctx.fillStyle = buttonGrad;
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = "rgba(35,40,39,.8)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(x, y, 15.2, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255,255,255,.38)";
      ctx.lineWidth = .7;
      ctx.beginPath();
      ctx.arc(x, y, 13.8, Math.PI * 1.05, Math.PI * 1.85);
      ctx.stroke();

      // Button number, white / pale lettering
      ctx.fillStyle = "#252a29";
      ctx.font = "700 10px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(number, x + .25, y + .45);

      if (floor === 1) {
        ctx.save();
        ctx.translate(x + 5, y + 20);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = "#4c5351";
        ctx.font = "600 5px Arial, sans-serif";
        ctx.fillText("L", 0, 0);
        ctx.restore();
      }
    }
  }

  // Floor indicator strip at the bottom
  const lower = ctx.createLinearGradient(0, 465, 0, 505);
  lower.addColorStop(0, "#777f7d");
  lower.addColorStop(.5, "#9da29f");
  lower.addColorStop(1, "#5e6664");
  ctx.fillStyle = lower;
  ctx.beginPath();
  ctx.roundRect(60, 461, 392, 44, 8);
  ctx.fill();

  ctx.strokeStyle = "rgba(240,240,235,.34)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(66, 474);
  ctx.lineTo(446, 474);
  ctx.stroke();

  ctx.fillStyle = "#303736";
  ctx.font = "600 10px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("UNITED STATES", 256, 492);

  // Fine highlights on panel edges
  ctx.strokeStyle = "rgba(255,255,255,.28)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(61, 43);
  ctx.lineTo(61, 104);
  ctx.stroke();

  // Slight vignette for photographic realism
  const vignette = ctx.createRadialGradient(256, 235, 180, 256, 256, 365);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.25)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}