async function render(stage) {
  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#f7f0df");
  bg.addColorStop(1, "#e8d7bb");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // subtle paper grain
  for (let i = 0; i < 2600; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(115,77,39,.025)" : "rgba(255,255,255,.035)";
    ctx.fillRect(x, y, 1, 1);
  }

  // header
  ctx.textAlign = "center";
  ctx.fillStyle = "#3d3028";
  ctx.font = "bold 11px Georgia, serif";
  ctx.letterSpacing = "3px";
  ctx.fillText("A ROUND THE WORLD", W / 2, 27);

  ctx.strokeStyle = "#b08b5e";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(62, 39); ctx.lineTo(450, 39);
  ctx.stroke();

  ctx.fillStyle = "#8b6845";
  ctx.font = "italic 10px Georgia, serif";
  ctx.fillText("TWO CITIES  •  ONE MOMENT IN TIME", W / 2, 54);

  function tower(x, label, accent) {
    const baseY = 466;
    const topY = 92;

    // shadow behind tower
    ctx.fillStyle = "rgba(67,45,28,.12)";
    ctx.fillRect(x + 8, 108, 158, 358);

    // main tower body
    const body = ctx.createLinearGradient(x, 0, x + 158, 0);
    body.addColorStop(0, "#d9c3a0");
    body.addColorStop(.45, "#f1e2c4");
    body.addColorStop(1, "#c5a77e");
    ctx.fillStyle = body;
    ctx.fillRect(x, 132, 158, 334);

    // side masonry shading
    ctx.fillStyle = "rgba(105,72,43,.12)";
    ctx.fillRect(x, 132, 12, 334);
    ctx.fillRect(x + 146, 132, 12, 334);

    // masonry lines
    ctx.strokeStyle = "rgba(112,78,47,.18)";
    ctx.lineWidth = 1;
    for (let y = 145; y < 465; y += 18) {
      ctx.beginPath();
      ctx.moveTo(x + 3, y);
      ctx.lineTo(x + 155, y);
      ctx.stroke();
    }
    for (let row = 0; row < 19; row++) {
      const y = 145 + row * 18;
      const offset = row % 2 === 0 ? 0 : 18;
      for (let xx = x + offset; xx < x + 158; xx += 36) {
        ctx.beginPath();
        ctx.moveTo(xx, y);
        ctx.lineTo(xx, y + 18);
        ctx.stroke();
      }
    }

    // roof spire
    ctx.fillStyle = "#534238";
    ctx.beginPath();
    ctx.moveTo(x + 79, 57);
    ctx.lineTo(x + 108, 132);
    ctx.lineTo(x + 50, 132);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#705849";
    ctx.beginPath();
    ctx.moveTo(x + 79, 48);
    ctx.lineTo(x + 86, 130);
    ctx.lineTo(x + 72, 130);
    ctx.closePath();
    ctx.fill();

    // finial
    ctx.strokeStyle = "#534238";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 79, 28);
    ctx.lineTo(x + 79, 58);
    ctx.stroke();
    ctx.fillStyle = "#534238";
    ctx.beginPath();
    ctx.arc(x + 79, 25, 4, 0, Math.PI * 2);
    ctx.fill();

    // upper cornice
    ctx.fillStyle = "#80634a";
    ctx.fillRect(x - 5, 128, 168, 9);
    ctx.fillStyle = "#f2dfbd";
    ctx.fillRect(x - 2, 126, 162, 5);

    // clock housing
    ctx.fillStyle = "#80634a";
    ctx.fillRect(x + 17, 143, 124, 124);
    ctx.fillStyle = "#f5e8ca";
    ctx.fillRect(x + 21, 147, 116, 116);

    // clock face
    const cx = x + 79, cy = 205, r = 51;
    ctx.fillStyle = "#fffdf3";
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#6b5140";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    // tick marks
    for (let i = 0; i < 60; i++) {
      const a = i * Math.PI / 30 - Math.PI / 2;
      const outer = 47;
      const inner = i % 5 === 0 ? 41 : 44;
      ctx.strokeStyle = i % 5 === 0 ? "#4a392f" : "#a18a70";
      ctx.lineWidth = i % 5 === 0 ? 1.5 : .7;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
      ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
      ctx.stroke();
    }

    // numerals
    ctx.fillStyle = "#3d3028";
    ctx.font = "bold 10px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let n = 1; n <= 12; n++) {
      const a = n * Math.PI / 6 - Math.PI / 2;
      ctx.fillText(n, cx + Math.cos(a) * 34, cy + Math.sin(a) * 34);
    }

    return { cx, cy };
  }

  const left = tower(57, "LONDON", "#9b4d38");
  const right = tower(297, "TOKYO", "#9b4d38");

  function hands(o, hour, minute) {
    const { cx, cy } = o;
    const mA = minute * Math.PI / 30 - Math.PI / 2;
    const hA = ((hour % 12) + minute / 60) * Math.PI / 6 - Math.PI / 2;

    // minute hand
    ctx.strokeStyle = "#302720";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx - Math.cos(mA) * 5, cy - Math.sin(mA) * 5);
    ctx.lineTo(cx + Math.cos(mA) * 39, cy + Math.sin(mA) * 39);
    ctx.stroke();

    // hour hand
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(cx - Math.cos(hA) * 4, cy - Math.sin(hA) * 4);
    ctx.lineTo(cx + Math.cos(hA) * 27, cy + Math.sin(hA) * 27);
    ctx.stroke();

    ctx.fillStyle = "#9b4d38";
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fffdf3";
    ctx.beginPath();
    ctx.arc(cx, cy, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // London: 3:00, Tokyo: 12:00 (9 hours ahead)
  hands(left, 3, 0);
  hands(right, 12, 0);

  // lower architecture and windows
  function windows(x) {
    ctx.fillStyle = "#5a4a3e";
    for (let y = 286; y < 445; y += 38) {
      ctx.beginPath();
      ctx.arc(x + 42, y + 10, 9, Math.PI, 0);
      ctx.lineTo(x + 51, y + 25);
      ctx.lineTo(x + 33, y + 25);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x + 116, y + 10, 9, Math.PI, 0);
      ctx.lineTo(x + 125, y + 25);
      ctx.lineTo(x + 107, y + 25);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = "#705640";
    ctx.fillRect(x + 61, 421, 36, 45);
    ctx.fillStyle = "#40352e";
    ctx.beginPath();
    ctx.arc(x + 79, 421, 18, Math.PI, 0);
    ctx.lineTo(x + 97, 466);
    ctx.lineTo(x + 61, 466);
    ctx.closePath();
    ctx.fill();
  }
  windows(57);
  windows(297);

  // labels
  function label(x, text) {
    ctx.fillStyle = "#533d2e";
    ctx.fillRect(x - 43, 478, 86, 22);
    ctx.fillStyle = "#f5e8ca";
    ctx.fillRect(x - 40, 480, 80, 18);
    ctx.fillStyle = "#533d2e";
    ctx.font = "bold 11px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, 489);
  }
  label(136, "LONDON");
  label(376, "TOKYO");

  // ground
  ctx.fillStyle = "#80634a";
  ctx.fillRect(31, 466, 450, 5);
  ctx.fillStyle = "#f0dfc0";
  ctx.fillRect(31, 471, 450, 3);

  // footer
  ctx.fillStyle = "#8b6845";
  ctx.font = "italic 9px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("TOKYO IS 9 HOURS AHEAD OF LONDON", 256, 503);
}