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
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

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

  function text(str, x, y, size, weight, color, align = "center") {
    ctx.font = `${weight} ${size}px Georgia, serif`;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(str, x, y);
  }

  // Warm paper background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#f7efd9");
  bg.addColorStop(0.55, "#f3e7c9");
  bg.addColorStop(1, "#eadbb9");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // subtle paper grain
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    ctx.fillStyle = `rgba(112,78,39,${Math.random() * 0.035})`;
    ctx.fillRect(x, y, 1, 1);
  }

  // decorative border
  ctx.strokeStyle = "#9a6840";
  ctx.lineWidth = 2;
  ctx.strokeRect(14, 14, 484, 484);
  ctx.strokeStyle = "#c49a62";
  ctx.lineWidth = 1;
  ctx.strokeRect(20, 20, 472, 472);

  // header
  text("WORLD", 256, 45, 15, "bold", "#8b5735");
  text("TIME TRAVEL", 256, 66, 25, "bold", "#3d3028");
  ctx.strokeStyle = "#a87348";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(92, 82); ctx.lineTo(420, 82); ctx.stroke();

  // ground
  ctx.fillStyle = "#b89568";
  ctx.fillRect(43, 449, 426, 3);
  ctx.fillStyle = "#8e6848";
  for (let x = 55; x < 460; x += 18) {
    ctx.fillRect(x, 452, 7, 1);
  }

  function tower(cx, label, baseColor, darkColor, accent, hour, minute) {
    const left = cx - 104;
    const right = cx + 104;
    const top = 103;
    const bottom = 449;

    // tower shadow
    ctx.fillStyle = "rgba(75,48,29,0.15)";
    ctx.beginPath();
    ctx.ellipse(cx, 452, 105, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // main tower body
    const bodyGrad = ctx.createLinearGradient(left, 0, right, 0);
    bodyGrad.addColorStop(0, darkColor);
    bodyGrad.addColorStop(0.18, baseColor);
    bodyGrad.addColorStop(0.52, "#f0d5a5");
    bodyGrad.addColorStop(0.82, baseColor);
    bodyGrad.addColorStop(1, darkColor);
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(left + 13, 190, 182, 259);

    // side stone blocks
    ctx.strokeStyle = "rgba(104,67,42,0.32)";
    ctx.lineWidth = 1;
    for (let y = 220; y < 445; y += 24) {
      ctx.beginPath();
      ctx.moveTo(left + 14, y);
      ctx.lineTo(right - 14, y);
      ctx.stroke();
      for (let x = left + 20 + ((Math.floor(y / 24) % 2) * 18); x < right - 12; x += 38) {
        ctx.beginPath();
        ctx.moveTo(x, y - 23);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    }

    // side pillars
    ctx.fillStyle = darkColor;
    ctx.fillRect(left + 4, 194, 17, 255);
    ctx.fillRect(right - 21, 194, 17, 255);
    ctx.fillStyle = accent;
    ctx.fillRect(left + 9, 198, 4, 247);
    ctx.fillRect(right - 16, 198, 4, 247);

    // roof / spire
    ctx.fillStyle = darkColor;
    ctx.beginPath();
    ctx.moveTo(cx - 70, 190);
    ctx.lineTo(cx, 91);
    ctx.lineTo(cx + 70, 190);
    ctx.closePath();
    ctx.fill();

    const roofGrad = ctx.createLinearGradient(cx - 55, 100, cx + 55, 190);
    roofGrad.addColorStop(0, accent);
    roofGrad.addColorStop(0.5, baseColor);
    roofGrad.addColorStop(1, darkColor);
    ctx.fillStyle = roofGrad;
    ctx.beginPath();
    ctx.moveTo(cx - 62, 187);
    ctx.lineTo(cx, 101);
    ctx.lineTo(cx + 62, 187);
    ctx.closePath();
    ctx.fill();

    // spire
    ctx.fillStyle = darkColor;
    ctx.fillRect(cx - 4, 67, 8, 35);
    ctx.beginPath();
    ctx.moveTo(cx, 48);
    ctx.lineTo(cx + 7, 70);
    ctx.lineTo(cx - 7, 70);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(cx, 46, 4, 0, Math.PI * 2);
    ctx.fill();

    // clock housing
    ctx.fillStyle = darkColor;
    rr(cx - 67, 194, 134, 134, 12);
    ctx.fill();
    ctx.fillStyle = accent;
    rr(cx - 62, 199, 124, 124, 10);
    ctx.fill();

    // clock face
    const cxk = cx, cyk = 261, r = 55;
    const face = ctx.createRadialGradient(cxk - 15, cyk - 18, 5, cxk, cyk, r);
    face.addColorStop(0, "#fffdf2");
    face.addColorStop(0.75, "#f5edda");
    face.addColorStop(1, "#d8c49d");
    ctx.fillStyle = face;
    ctx.beginPath();
    ctx.arc(cxk, cyk, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#5c4030";
    ctx.lineWidth = 3;
    ctx.stroke();

    // ticks
    for (let i = 0; i < 60; i++) {
      const a = i * Math.PI / 30 - Math.PI / 2;
      const outer = 47;
      const inner = i % 5 === 0 ? 41 : 44;
      ctx.strokeStyle = i % 5 === 0 ? "#49352b" : "#9b7d5c";
      ctx.lineWidth = i % 5 === 0 ? 2 : 0.8;
      ctx.beginPath();
      ctx.moveTo(cxk + Math.cos(a) * inner, cyk + Math.sin(a) * inner);
      ctx.lineTo(cxk + Math.cos(a) * outer, cyk + Math.sin(a) * outer);
      ctx.stroke();
    }

    // numerals
    for (let n = 1; n <= 12; n++) {
      const a = n * Math.PI / 6 - Math.PI / 2;
      const x = cxk + Math.cos(a) * 34;
      const y = cyk + Math.sin(a) * 34;
      text(String(n), x, y + 1, n === 12 || n === 6 || n === 3 || n === 9 ? 11 : 10, "bold", "#3b3029");
    }

    // hands: London 3:00, Tokyo 12:00
    const mA = minute * Math.PI / 30 - Math.PI / 2;
    const hA = ((hour % 12) + minute / 60) * Math.PI / 6 - Math.PI / 2;

    ctx.strokeStyle = "#2d2925";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cxk, cyk);
    ctx.lineTo(cxk + Math.cos(mA) * 40, cyk + Math.sin(mA) * 40);
    ctx.stroke();

    ctx.strokeStyle = "#3d2d25";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cxk, cyk);
    ctx.lineTo(cxk + Math.cos(hA) * 27, cyk + Math.sin(hA) * 27);
    ctx.stroke();

    ctx.fillStyle = "#a45a35";
    ctx.beginPath();
    ctx.arc(cxk, cyk, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f3d6a0";
    ctx.beginPath();
    ctx.arc(cxk, cyk, 2, 0, Math.PI * 2);
    ctx.fill();

    // label plaque
    ctx.fillStyle = darkColor;
    rr(cx - 57, 342, 114, 34, 5);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    rr(cx - 54, 345, 108, 28, 4);
    ctx.stroke();
    text(label, cx, 359, 19, "bold", "#f7e6bd");

    // doorway
    ctx.fillStyle = darkColor;
    ctx.beginPath();
    ctx.moveTo(cx - 22, 449);
    ctx.lineTo(cx - 22, 414);
    ctx.arc(cx, 414, 22, Math.PI, 0);
    ctx.lineTo(cx + 22, 449);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#382e28";
    ctx.beginPath();
    ctx.moveTo(cx - 15, 449);
    ctx.lineTo(cx - 15, 417);
    ctx.arc(cx, 417, 15, Math.PI, 0);
    ctx.lineTo(cx + 15, 449);
    ctx.closePath();
    ctx.fill();

    // small windows
    for (const wy of [390]) {
      for (const wx of [cx - 52, cx + 52]) {
        ctx.fillStyle = "#554035";
        rr(wx - 6, wy - 9, 12, 18, 3);
        ctx.fill();
        ctx.fillStyle = "#d9a963";
        rr(wx - 3, wy - 6, 6, 12, 1);
        ctx.fill();
      }
    }
  }

  tower(151, "LONDON", "#b97a4e", "#6e432f", "#d49a62", 3, 0);
  tower(361, "TOKYO", "#47747a", "#294d55", "#78aeb0", 12, 0);

  // footer caption
  text("TWO CITIES  •  ONE MOMENT IN TIME", 256, 478, 10, "bold", "#765039");
}