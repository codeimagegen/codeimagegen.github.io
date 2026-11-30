async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;background:#fff;overflow:hidden;";

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Forest plot of four randomised trials of post-operative painkiller");
  svg.style.display = "block";
  svg.style.background = "#fff";
  svg.style.fontFamily = "Arial, Helvetica, sans-serif";
  stage.appendChild(svg);

  const el = (tag, attrs = {}, text = "") => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (text) n.textContent = text;
    svg.appendChild(n);
    return n;
  };

  const studyFont = { fontFamily: "Arial, Helvetica, sans-serif" };
  const studies = [
    { label: "Aldana 2019", est: 3.47, se: 0.62, weight: 25 },
    { label: "Bellucci 2020", est: 1.92, se: 0.41, weight: 30 },
    { label: "Csorba 2021", est: 4.08, se: 0.87, weight: 15 },
    { label: "Duarte 2023", est: 2.61, se: 0.55, weight: 30 }
  ];

  const round2 = x => {
    if (Number.isInteger(x)) return x.toFixed(2);
    const sign = x < 0 ? -1 : 1;
    const n = Math.round(Math.abs(x) * 100 + 1e-9) / 100;
    return (sign * n).toFixed(2);
  };

  const pooled = Math.round(
    studies.reduce((sum, s) => sum + s.est * s.weight, 0) / 100 * 100
  ) / 100;

  const leftText = 15;
  const x0 = 192;
  const x6 = 332;
  const scale = (x6 - x0) / 6;
  const x = v => x0 + v * scale;
  const rowY = [126, 188, 250, 312];

  el("style", {}, `
    .title { font-size:15px; font-weight:600; fill:#111; }
    .header { font-size:11px; font-weight:600; fill:#444; }
    .study { font-size:12px; fill:#171717; }
    .weight { font-size:11px; fill:#555; }
    .result { font-size:11px; fill:#111; }
    .pooledLabel { font-size:12px; font-weight:600; fill:#111; }
    .axis { font-size:10px; fill:#444; }
    .line { stroke:#222; }
  `);

  el("text", {
    x: 15, y: 28, class: "title"
  }, "Post-operative painkiller: pain-score reduction");

  el("line", {
    x1: 15, y1: 42, x2: 497, y2: 42,
    stroke: "#ddd", "stroke-width": 1
  });

  el("text", { x: 15, y: 70, class: "header" }, "Study");
  el("text", { x: x0, y: 70, class: "header" }, "Effect size");
  el("text", { x: 422, y: 70, class: "header" }, "Estimate [95% CI]");
  el("text", { x: 350, y: 70, class: "weight" }, "Weight");

  el("line", {
    x1: 15, y1: 78, x2: 497, y2: 78,
    stroke: "#bbb", "stroke-width": 1
  });

  for (let i = 0; i < studies.length; i++) {
    const s = studies[i];
    const y = rowY[i];
    const lo = s.est - 1.96 * s.se;
    const hi = s.est + 1.96 * s.se;

    el("text", { x: 15, y: y + 4, class: "study" }, s.label);
    el("text", { x: 344, y: y + 4, class: "weight" }, `${s.weight}%`);

    el("line", {
      x1: x(lo), y1: y, x2: x(hi), y2: y,
      class: "line", "stroke-width": 1.5
    });

    const sq = 7;
    el("rect", {
      x: x(s.est) - sq / 2,
      y: y - sq / 2,
      width: sq,
      height: sq,
      fill: "#1d65a0",
      stroke: "#173d61",
      "stroke-width": 0.7
    });

    el("text", { x: 420, y: y + 4, class: "result" }, `${round2(s.est)} [${round2(lo)}, ${round2(hi)}]`);
  }

  el("line", {
    x1: 15, y1: 354, x2: 497, y2: 354,
    stroke: "#bbb", "stroke-width": 1
  });

  const py = 397;
  el("text", { x: 15, y: py + 4, class: "pooledLabel" }, "Pooled estimate");
  el("text", { x: 344, y: py + 4, class: "weight" }, "—");

  const diamondWidth = 34;
  const diamondHeight = 18;
  el("polygon", {
    points: [
      `${x(pooled)},${py - diamondHeight / 2}`,
      `${x(pooled) + diamondWidth / 2},${py}`,
      `${x(pooled)},${py + diamondHeight / 2}`,
      `${x(pooled) - diamondWidth / 2},${py}`
    ],
    fill: "#1d65a0",
    stroke: "#173d61",
    "stroke-width": 0.8
  });

  el("text", { x: 420, y: py + 4, class: "result" }, round2(pooled));

  const axisY = 437;
  el("line", {
    x1: x0, y1: axisY, x2: x6, y2: axisY,
    stroke: "#333", "stroke-width": 1
  });

  for (let v = 0; v <= 6; v++) {
    const xx = x(v);
    el("line", {
      x1: xx, y1: axisY, x2: xx, y2: axisY + 5,
      stroke: "#333", "stroke-width": 1
    });
    el("text", {
      x: xx, y: axisY + 18, "text-anchor": "middle", class: "axis"
    }, String(v));
  }

  el("text", {
    x: (x0 + x6) / 2, y: axisY + 35,
    "text-anchor": "middle", class: "axis"
  }, "Pain-score reduction (points)");
}