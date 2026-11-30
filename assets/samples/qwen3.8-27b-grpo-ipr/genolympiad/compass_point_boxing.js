async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#faf9f5";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const cx = 256, cy = 282, R = 183;
  const points = [
    "N","NbE","NNE","NEbN","NE","NEbE","ENE","EbN",
    "E","EbS","ESE","SEbE","SE","SEbS","SSE","SbE",
    "S","SbW","SSW","SWbS","SW","SWbW","WSW","WbS",
    "W","WbN","WNW","NWbW","NW","NWbN","NNW","NbW"
  ];

  const angleFor = i => -Math.PI / 2 + i * Math.PI / 16;
  const polar = (r, i) => ({
    x: cx + Math.cos(angleFor(i)) * r,
    y: cy + Math.sin(angleFor(i)) * r
  });

  ctx.fillStyle = "#faf9f5";
  ctx.fillRect(0, 0, 512, 512);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#171a1c";
  ctx.font = "600 17px Georgia, serif";
  ctx.fillText("MARINER'S ROSE  -  name-to-point", cx, 29);

  ctx.strokeStyle = "#202529";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.arc(cx, cy, R - 10, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 32; i++) {
    const a = angleFor(i);
    const p1 = { x: cx + Math.cos(a) * (R - 10), y: cy + Math.sin(a) * (R - 10) };
    const p2 = { x: cx + Math.cos(a) * (i % 4 === 0 ? R - 27 : R - 17), y: cy + Math.sin(a) * (i % 4 === 0 ? R - 27 : R - 17) };
    ctx.strokeStyle = i % 4 === 0 ? "#171a1c" : "#4b5051";
    ctx.lineWidth = i % 4 === 0 ? 1.7 : 0.8;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }

  const cardinalNames = { N: "N", E: "E", S: "S", W: "W", NE: "NE", SE: "SE", SW: "SW", NW: "NW" };
  for (let i = 0; i < 32; i++) {
    if (!cardinalNames[points[i]]) continue;
    const a = angleFor(i);
    const p = { x: cx + Math.cos(a) * (R + 24), y: cy + Math.sin(a) * (R + 24) };
    ctx.fillStyle = "#171a1c";
    ctx.font = "700 20px Georgia, serif";
    ctx.fillText(cardinalNames[points[i]], p.x, p.y);
  }

  function wedge(index, color, length) {
    const a = angleFor(index);
    const half = 0.019;
    const tip = { x: cx + Math.cos(a) * length, y: cy + Math.sin(a) * length };
    const left = { x: cx + Math.cos(a - half) * 29, y: cy + Math.sin(a - half) * 29 };
    const right = { x: cx + Math.cos(a + half) * 29, y: cy + Math.sin(a + half) * 29 };

    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.17)";
    ctx.shadowBlur = 2;
    ctx.shadowOffsetY = 1;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(tip.x, tip.y);
    ctx.lineTo(left.x, left.y);
    ctx.lineTo(right.x, right.y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = "rgba(0,0,0,.42)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(tip.x, tip.y);
    ctx.lineTo(left.x, left.y);
    ctx.lineTo(right.x, right.y);
    ctx.closePath();
    ctx.stroke();
  }

  wedge(11, "#c82f36", R - 11); // SEbE
  wedge(22, "#2865a5", R - 11); // SWbW
  wedge(1, "#3c9a58", R - 11);  // NbE

  ctx.fillStyle = "#25292b";
  ctx.beginPath();
  ctx.arc(cx, cy, 5.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#d0d0ca";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - 31, cy);
  ctx.lineTo(cx + 31, cy);
  ctx.moveTo(cx, cy - 31);
  ctx.lineTo(cx, cy + 31);
  ctx.stroke();

  ctx.fillStyle = "#55595a";
  ctx.font = "italic 12px Georgia, serif";
  ctx.fillText("boxing the compass", cx, cy + R + 38);
}