async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = `
    width:512px;height:512px;position:relative;overflow:hidden;
    background:#17191b;font-family:Arial,Helvetica,sans-serif;
  `;

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function noise(x, y, w, h, amount, alpha = 0.08) {
    const count = Math.floor(w * h * amount);
    ctx.save();
    for (let i = 0; i < count; i++) {
      const px = x + Math.random() * w;
      const py = y + Math.random() * h;
      const a = Math.random() * alpha;
      ctx.fillStyle = Math.random() > 0.5
        ? `rgba(255,255,255,${a})`
        : `rgba(0,0,0,${a})`;
      ctx.fillRect(px, py, Math.random() * 1.6 + .2, Math.random() * 1.1 + .2);
    }
    ctx.restore();
  }

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#25282a");
  bg.addColorStop(.45, "#111315");
  bg.addColorStop(1, "#303335");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "rgba(255,255,255,.025)";
  for (let x = 0; x < W; x += 3) ctx.fillRect(x, 0, 1, H);
  noise(0, 0, W, H, .035, .09);

  const px = 151, py = 17, pw = 210, ph = 478;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.8)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  roundedRect(px, py, pw, ph, 8);
  ctx.fillStyle = "#090a0b";
  ctx.fill();
  ctx.restore();

  const metal = ctx.createLinearGradient(px, 0, px + pw, 0);
  metal.addColorStop(0, "#515457");
  metal.addColorStop(.08, "#242729");
  metal.addColorStop(.48, "#777b7e");
  metal.addColorStop(.52, "#363a3c");
  metal.addColorStop(.92, "#222527");
  metal.addColorStop(1, "#5c6062");

  roundedRect(px, py, pw, ph, 8);
  ctx.fillStyle = metal;
  ctx.fill();
  ctx.strokeStyle = "#979b9c";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.save();
  roundedRect(px + 7, py + 7, pw - 14, ph - 14, 5);
  ctx.clip();
  for (let y = py + 8; y < py + ph - 8; y += 2) {
    ctx.strokeStyle = `rgba(255,255,255,${.025 + Math.random() * .025})`;
    ctx.beginPath();
    ctx.moveTo(px + 8, y);
    ctx.lineTo(px + pw - 8, y + Math.random() * .5);
    ctx.stroke();
  }
  noise(px + 8, py + 8, pw - 16, ph - 16, .03, .08);
  ctx.restore();

  ctx.fillStyle = "rgba(0,0,0,.35)";
  ctx.fillRect(px + 18, py + 25, pw - 36, 36);

  ctx.fillStyle = "#d9ddda";
  ctx.font = "bold 13px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(255,255,255,.18)";
  ctx.shadowBlur = 2;
  ctx.fillText("UNITED STATES", W / 2, py + 43);
  ctx.shadowBlur = 0;

  ctx.strokeStyle = "rgba(255,255,255,.2)";
  ctx.beginPath();
  ctx.moveTo(px + 27, py + 62);
  ctx.lineTo(px + pw - 27, py + 62);
  ctx.stroke();

  const floors = [16, 15, 14, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
  const cx = 256;
  const top = 88;
  const bottom = 466;
  const spacing = (bottom - top) / (floors.length - 1);

  floors.forEach((floor, i) => {
    const y = top + i * spacing;

    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.9)";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 3;
    ctx.beginPath();
    ctx.arc(cx, y, 11.7, 0, Math.PI * 2);
    ctx.fillStyle = "#111416";
    ctx.fill();
    ctx.restore();

    const ring = ctx.createRadialGradient(cx - 3, y - 4, 1, cx, y, 12);
    ring.addColorStop(0, "#bac0c0");
    ring.addColorStop(.4, "#62686a");
    ring.addColorStop(.72, "#262b2d");
    ring.addColorStop(1, "#0c0f10");
    ctx.beginPath();
    ctx.arc(cx, y, 11.4, 0, Math.PI * 2);
    ctx.fillStyle = ring;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, y, 8.6, 0, Math.PI * 2);
    const face = ctx.createRadialGradient(cx - 3, y - 4, 1, cx, y, 9);
    face.addColorStop(0, "#697174");
    face.addColorStop(.45, "#353b3e");
    face.addColorStop(1, "#181c1e");
    ctx.fillStyle = face;
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,255,.25)";
    ctx.lineWidth = .7;
    ctx.beginPath();
    ctx.arc(cx, y, 8.3, Math.PI * 1.05, Math.PI * 1.8);
    ctx.stroke();

    ctx.fillStyle = "#f0f2ed";
    ctx.font = "bold 10px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(255,255,255,.25)";
    ctx.shadowBlur = 2;
    ctx.fillText(String(floor), cx, y + .3);
    ctx.shadowBlur = 0;
  });

  ctx.fillStyle = "rgba(0,0,0,.25)";
  ctx.fillRect(px + 25, 477, pw - 50, 1);

  ctx.fillStyle = "#bfc4c3";
  ctx.font = "7px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("CAPACITY 2000 LB", W / 2, 487);

  const reflection = ctx.createLinearGradient(0, 0, 0, H);
  reflection.addColorStop(0, "rgba(255,255,255,.12)");
  reflection.addColorStop(.25, "rgba(255,255,255,0)");
  reflection.addColorStop(1, "rgba(0,0,0,.15)");
  ctx.fillStyle = reflection;
  ctx.fillRect(0, 0, W, H);

  await new Promise(resolve => requestAnimationFrame(resolve));
}