async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    position: "relative",
    display: "block",
    background: "#f4f4f2"
  });

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.cssText = "display:block;width:512px;height:512px;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let seed = 24681357;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  function points(count, bounds, minDistance) {
    const result = [];
    let tries = 0;
    while (result.length < count && tries < 200000) {
      tries++;
      const p = {
        x: bounds.x + rand() * bounds.w,
        y: bounds.y + rand() * bounds.h
      };
      if (result.every(q => Math.hypot(p.x - q.x, p.y - q.y) >= minDistance)) {
        result.push(p);
      }
    }
    return result;
  }

  // Soft, neutral wall tone.
  ctx.fillStyle = "#f5f5f3";
  ctx.fillRect(0, 0, 512, 512);
  const wallShade = ctx.createLinearGradient(0, 0, 0, 350);
  wallShade.addColorStop(0, "rgba(255,255,255,0.30)");
  wallShade.addColorStop(1, "rgba(205,207,205,0.12)");
  ctx.fillStyle = wallShade;
  ctx.fillRect(0, 0, 512, 350);

  // Very restrained surface texture.
  for (let i = 0; i < 1800; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const alpha = 0.012 + rand() * 0.018;
    ctx.fillStyle = rand() > 0.5
      ? `rgba(70,72,72,${alpha})`
      : `rgba(255,255,255,${alpha})`;
    ctx.fillRect(x, y, 1, 1);
  }

  // Plain white magnetic board with a thin neutral edge.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.15)";
  ctx.shadowBlur = 9;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = "#d5d6d4";
  ctx.fillRect(47, 31, 418, 278);
  ctx.restore();
  ctx.fillStyle = "#fafaf9";
  ctx.fillRect(51, 35, 410, 270);
  ctx.fillStyle = "#fff";
  ctx.fillRect(57, 41, 398, 258);

  const magnetPoints = points(48, { x: 72, y: 56, w: 368, h: 228 }, 24);
  for (const p of magnetPoints) {
    ctx.beginPath();
    ctx.arc(p.x + 0.8, p.y + 1.1, 6.8, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(35,38,35,0.13)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(p.x, p.y, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = "#25864a";
    ctx.fill();
  }

  // Pale grey laboratory worktop and its front edge.
  ctx.fillStyle = "#d8d9d7";
  ctx.fillRect(0, 342, 512, 170);
  const topTone = ctx.createLinearGradient(0, 342, 0, 512);
  topTone.addColorStop(0, "#e1e2e0");
  topTone.addColorStop(0.56, "#d6d8d6");
  topTone.addColorStop(1, "#c9cbca");
  ctx.fillStyle = topTone;
  ctx.fillRect(0, 347, 512, 165);
  ctx.fillStyle = "rgba(100,102,100,0.18)";
  ctx.fillRect(0, 342, 512, 2);
  ctx.fillStyle = "rgba(255,255,255,0.32)";
  ctx.fillRect(0, 347, 512, 2);

  for (let i = 0; i < 900; i++) {
    const x = rand() * 512;
    const y = 350 + rand() * 162;
    ctx.fillStyle = rand() > 0.5
      ? "rgba(255,255,255,0.025)"
      : "rgba(70,72,72,0.018)";
    ctx.fillRect(x, y, 1 + rand(), 1);
  }

  // Shallow grey tray, viewed straight on.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = "#aeb1af";
  ctx.fillRect(74, 374, 364, 112);
  ctx.restore();

  ctx.fillStyle = "#bfc1bf";
  ctx.fillRect(74, 374, 364, 8);
  ctx.fillRect(74, 478, 364, 8);
  ctx.fillRect(74, 374, 8, 112);
  ctx.fillRect(430, 374, 8, 112);
  ctx.fillStyle = "#929694";
  ctx.fillRect(82, 382, 348, 96);
  ctx.fillStyle = "#d1d3d1";
  ctx.fillRect(85, 385, 342, 90);

  const discPoints = points(12, { x: 103, y: 403, w: 306, h: 54 }, 34);
  for (const p of discPoints) {
    ctx.beginPath();
    ctx.arc(p.x + 0.7, p.y + 1.1, 11.6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(45,42,42,0.12)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
    ctx.fillStyle = "#d5222b";
    ctx.fill();
  }
}