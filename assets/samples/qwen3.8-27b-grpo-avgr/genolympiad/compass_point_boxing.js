async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#ffffff";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const cx = 256, cy = 270;
  const R = 190;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#151515";
  ctx.font = "bold 16px Arial, Helvetica, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("MARINER'S ROSE  -  name-to-point", cx, 27);

  ctx.strokeStyle = "#1b1b1b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#c5c5c5";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, R - 7, 0, Math.PI * 2);
  ctx.stroke();

  const names = [
    "N", "NbE", "NNE", "NEbN", "NE", "NEbE", "ENE", "EbN",
    "E", "SEbE", "ESE", "SEbS", "SE", "SbE", "SSE", "S",
    "SWbS", "SSW", "WSwS", "SW", "WSwW", "WNW", "WNbW",
    "W", "WNbN", "WNW", "NWbW", "NW", "NWbN", "NNW", "NbN",
    "NNbN", "NbE"
  ];

  const cardinal = {
    0: "N",
    8: "E",
    16: "S",
    24: "W"
  };

  function point(index, radius = R) {
    const a = (index * 11.25 - 90) * Math.PI / 180;
    return {
      x: cx + Math.cos(a) * radius,
      y: cy + Math.sin(a) * radius
    };
  }

  // Fine compass spokes and tick marks
  for (let i = 0; i < 32; i++) {
    const major = i % 4 === 0;
    const outer = R - 3;
    const inner = major ? R - 28 : R - 17;
    const a = (i * 11.25 - 90) * Math.PI / 180;

    ctx.strokeStyle = major ? "#484848" : "#888888";
    ctx.lineWidth = major ? 1.15 : 0.65;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
    ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
    ctx.stroke();

    if (i % 2 === 0) {
      ctx.strokeStyle = "#777777";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (R - 28), cy + Math.sin(a) * (R - 28));
      ctx.lineTo(cx + Math.cos(a) * (R - 38), cy + Math.sin(a) * (R - 38));
      ctx.stroke();
    }
  }

  // Principal cardinal labels
  const cardinalLabels = [
    ["N", 0], ["E", 8], ["S", 16], ["W", 24]
  ];

  ctx.fillStyle = "#111111";
  ctx.font = "bold 19px Arial, Helvetica, sans-serif";
  for (const [label, idx] of cardinalLabels) {
    const p = point(idx, R - 25);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, p.x, p.y);
  }

  // Small non-cardinal point labels
  const nonCardinal = [
    "NbE", "NNE", "NEbN", "NE", "NEbE", "ENE", "EbN",
    "SEbE", "ESE", "SEbS", "SE", "SbE", "SSE",
    "SWbS", "SSW", "WSwS", "SW", "WSwW", "WNW", "WNbW",
    "WNbN", "NWbW", "NW", "NWbN", "NNW", "NbN", "NNbN"
  ];
  const nonCardinalIndices = [
    1, 2, 3, 4, 5, 6, 7,
    9, 10, 11, 12, 13, 14,
    17, 18, 19, 20, 21, 22, 23,
    25, 26, 27, 28, 29, 30, 31
  ];

  ctx.font = "9px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "#444444";
  for (let j = 0; j < nonCardinalIndices.length; j++) {
    const i = nonCardinalIndices[j];
    const p = point(i, R - 39);
    const a = (i * 11.25) * Math.PI / 180;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(a);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(nonCardinal[j], 0, 0);
    ctx.restore();
  }

  // Central hub
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#222222";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Solid directional wedges: red SEbE, blue SWbW, green NbE
  function wedge(index, color, baseWidth) {
    const a = (index * 11.25 - 90) * Math.PI / 180;
    const tip = point(index, R - 12);
    const left = {
      x: cx + Math.cos(a - baseWidth) * 23,
      y: cy + Math.sin(a - baseWidth) * 23
    };
    const right = {
      x: cx + Math.cos(a + baseWidth) * 23,
      y: cy + Math.sin(a + baseWidth) * 23
    };

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(left.x, left.y);
    ctx.lineTo(tip.x, tip.y);
    ctx.lineTo(right.x, right.y);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,.28)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }

  wedge(9, "#d72630", 0.026); // SEbE
  wedge(20, "#1765bd", 0.026); // SWbW
  wedge(1, "#2d9b57", 0.026); // NbE
}