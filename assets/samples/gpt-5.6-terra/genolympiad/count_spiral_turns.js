async function render(stage) {
  const W = 512, H = 512, S = 2;
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#d7d2c7;";

  const canvas = document.createElement("canvas");
  canvas.width = W * S;
  canvas.height = H * S;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);

  const rand = (() => {
    let seed = 17291;
    return () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  })();

  const cx = 256, cy = 256;

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Background tabletop
  const table = ctx.createLinearGradient(0, 0, W, H);
  table.addColorStop(0, "#b7b4ac");
  table.addColorStop(.44, "#cbc8bf");
  table.addColorStop(1, "#aaa89f");
  ctx.fillStyle = table;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 21000; i++) {
    const x = rand() * W, y = rand() * H;
    const a = rand() * .055;
    ctx.fillStyle = rand() > .55 ? `rgba(255,255,248,${a})` : `rgba(55,50,42,${a})`;
    ctx.fillRect(x, y, 1, 1);
  }

  // Notice board shadow
  ctx.save();
  ctx.shadowColor = "rgba(25,23,19,.36)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 8;
  roundedRect(25, 22, 462, 466, 12);
  ctx.fillStyle = "#8c7457";
  ctx.fill();
  ctx.restore();

  // Wooden frame
  const frame = ctx.createLinearGradient(25, 22, 487, 488);
  frame.addColorStop(0, "#6c5038");
  frame.addColorStop(.18, "#b18b62");
  frame.addColorStop(.46, "#765438");
  frame.addColorStop(.72, "#c19a6e");
  frame.addColorStop(1, "#69492f");
  roundedRect(25, 22, 462, 466, 12);
  ctx.fillStyle = frame;
  ctx.fill();

  ctx.save();
  roundedRect(34, 31, 444, 448, 6);
  ctx.clip();

  // Cork board
  const cork = ctx.createRadialGradient(225, 190, 40, 254, 255, 355);
  cork.addColorStop(0, "#dfc99d");
  cork.addColorStop(.6, "#c8aa78");
  cork.addColorStop(1, "#a98357");
  ctx.fillStyle = cork;
  ctx.fillRect(34, 31, 444, 448);

  for (let i = 0; i < 19000; i++) {
    const x = 34 + rand() * 444;
    const y = 31 + rand() * 448;
    const size = rand() < .12 ? 1.5 : .55;
    const alpha = .035 + rand() * .115;
    const c = rand() > .52 ? `rgba(74,48,27,${alpha})` : `rgba(255,241,196,${alpha})`;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  // faint worn center area
  const warm = ctx.createRadialGradient(cx, cy, 0, cx, cy, 215);
  warm.addColorStop(0, "rgba(255,238,190,.16)");
  warm.addColorStop(1, "rgba(105,74,43,0)");
  ctx.fillStyle = warm;
  ctx.fillRect(34, 31, 444, 448);
  ctx.restore();

  // Inner bevel
  ctx.strokeStyle = "rgba(52,34,21,.48)";
  ctx.lineWidth = 2;
  roundedRect(34, 31, 444, 448, 6);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,223,176,.32)";
  ctx.lineWidth = 1;
  roundedRect(37, 34, 438, 442, 4);
  ctx.stroke();

  // Exactly three full turns of spiral guide
  const startTheta = -Math.PI * .55;
  const endTheta = startTheta + Math.PI * 6;
  function spiralPoint(theta) {
    const progress = (theta - startTheta) / (Math.PI * 6);
    const r = 13 + progress * 202;
    return { x: cx + Math.cos(theta) * r, y: cy + Math.sin(theta) * r };
  }

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // subtle embossed track
  ctx.beginPath();
  for (let i = 0; i <= 900; i++) {
    const p = spiralPoint(startTheta + (Math.PI * 6 * i) / 900);
    if (i === 0) ctx.moveTo(p.x + 1, p.y + 1.4);
    else ctx.lineTo(p.x + 1, p.y + 1.4);
  }
  ctx.strokeStyle = "rgba(58,39,27,.19)";
  ctx.lineWidth = 4.3;
  ctx.stroke();

  ctx.beginPath();
  for (let i = 0; i <= 900; i++) {
    const p = spiralPoint(startTheta + (Math.PI * 6 * i) / 900);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.strokeStyle = "rgba(43,92,119,.66)";
  ctx.lineWidth = 2.15;
  ctx.stroke();

  ctx.beginPath();
  for (let i = 0; i <= 900; i++) {
    const p = spiralPoint(startTheta + (Math.PI * 6 * i) / 900);
    if (i === 0) ctx.moveTo(p.x - .35, p.y - .35);
    else ctx.lineTo(p.x - .35, p.y - .35);
  }
  ctx.strokeStyle = "rgba(213,237,242,.37)";
  ctx.lineWidth = .65;
  ctx.stroke();
  ctx.restore();

  // EXACTLY 21 separate blue push pins: 7 evenly-spaced positions per turn
  const pinCount = 21;
  for (let i = 0; i < pinCount; i++) {
    const theta = startTheta + ((i + 0.5) / pinCount) * Math.PI * 6;
    const p = spiralPoint(theta);
    const radius = 6.5 + (i % 3 === 0 ? .25 : 0);

    // pin shadow
    ctx.save();
    ctx.shadowColor = "rgba(42,29,19,.52)";
    ctx.shadowBlur = 4.5;
    ctx.shadowOffsetX = 2.2;
    ctx.shadowOffsetY = 3.2;
    ctx.beginPath();
    ctx.ellipse(p.x + .7, p.y + 1.2, radius * 1.03, radius * .88, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#123e65";
    ctx.fill();
    ctx.restore();

    // metallic rim
    const rim = ctx.createRadialGradient(p.x - 2, p.y - 2.6, .5, p.x, p.y, radius + .8);
    rim.addColorStop(0, "#e7f3fa");
    rim.addColorStop(.2, "#82c4e8");
    rim.addColorStop(.52, "#166ea7");
    rim.addColorStop(.82, "#08446f");
    rim.addColorStop(1, "#032b4b");
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius + .55, 0, Math.PI * 2);
    ctx.fillStyle = rim;
    ctx.fill();

    // blue plastic head
    const head = ctx.createRadialGradient(p.x - 2.1, p.y - 2.5, .25, p.x, p.y, radius);
    head.addColorStop(0, "#d8f7ff");
    head.addColorStop(.12, "#78d6f3");
    head.addColorStop(.34, "#169bda");
    head.addColorStop(.72, "#0763a4");
    head.addColorStop(1, "#034775");
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius - .45, 0, Math.PI * 2);
    ctx.fillStyle = head;
    ctx.fill();

    // glossy highlight
    ctx.beginPath();
    ctx.ellipse(p.x - 2.05, p.y - 2.65, 2.05, 1.15, -.55, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,.76)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(p.x + 1.9, p.y + 2.3, 1.7, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,38,72,.2)";
    ctx.fill();
  }

  // light photographic vignette
  const vignette = ctx.createRadialGradient(cx, cy, 185, cx, cy, 366);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(19,14,10,.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}