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
  stage.appendChild(svg);

  const add = (tag, attrs = {}, parent = svg) => {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    parent.appendChild(el);
    return el;
  };

  const text = (x, y, value, opts = {}) => {
    const t = add("text", {
      x,
      y,
      fill: opts.fill || "#252525",
      "font-family": "Arial, Helvetica, sans-serif",
      "font-size": opts.size || 12,
      "font-weight": opts.weight || "normal",
      "text-anchor": opts.anchor || "start",
      "dominant-baseline": opts.baseline || "middle"
    });
    t.textContent = value;
    return t;
  };

  text(256, 20, "Post-operative pain score reduction", {
    size: 15,
    weight: "600",
    anchor: "middle"
  });
  text(256, 39, "Forest plot, fixed-effect analysis", {
    size: 11,
    anchor: "middle",
    fill: "#666"
  });

  const plotLeft = 155;
  const plotRight = 298;
  const plotWidth = plotRight - plotLeft;
  const axisMin = 0;
  const axisMax = 6;

  const xFor = value => plotLeft + (value - axisMin) / (axisMax - axisMin) * plotWidth;

  add("line", {
    x1: plotLeft, y1: 57, x2: plotRight, y2: 57,
    stroke: "#777", "stroke-width": 1
  });

  [0, 1, 2, 3, 4, 5, 6].forEach(v => {
    const x = xFor(v);
    add("line", {
      x1: x, y1: 55, x2: x, y2: 64,
      stroke: "#666", "stroke-width": 1
    });
    text(x, 75, String(v), { size: 10, anchor: "middle", fill: "#444" });
  });
  text(226.5, 87, "Pain-score reduction (points)", {
    size: 10, anchor: "middle", fill: "#555"
  });

  text(15, 103, "Study", {
    size: 11, weight: "600", fill: "#333"
  });
  text(158, 103, "Study estimate (95% CI)", {
    size: 10, fill: "#555"
  });
  text(314, 103, "Weight", {
    size: 10, anchor: "end", fill: "#555"
  });

  const studies = [
    { label: "Aldana 2019", est: 3.47, se: 0.62, weight: "25%" },
    { label: "Bellucci 2020", est: 1.92, se: 0.41, weight: "30%" },
    { label: "Csorba 2021", est: 4.08, se: 0.87, weight: "15%" },
    { label: "Duarte 2023", est: 2.61, se: 0.55, weight: "30%" }
  ];

  const rowYs = [132, 176, 220, 264];

  function roundHalfUp(value, digits = 2) {
    const f = Math.pow(10, digits);
    return Math.floor(value * f + 0.5) / f;
  }

  studies.forEach((s, i) => {
    const y = rowYs[i];
    const low = roundHalfUp(s.est - 1.96 * s.se, 2);
    const high = roundHalfUp(s.est + 1.96 * s.se, 2);

    add("line", {
      x1: xFor(low), y1: y, x2: xFor(high), y2: y,
      stroke: "#343434", "stroke-width": 1.5
    });
    add("line", {
      x1: xFor(low), y1: y - 3, x2: xFor(low), y2: y + 3,
      stroke: "#343434", "stroke-width": 1.5
    });
    add("line", {
      x1: xFor(high), y1: y - 3, x2: xFor(high), y2: y + 3,
      stroke: "#343434", "stroke-width": 1.5
    });

    add("rect", {
      x: xFor(s.est) - 4,
      y: y - 4,
      width: 8,
      height: 8,
      fill: "#343434",
      rx: 0.5
    });

    text(15, y, s.label, { size: 11.5 });
    text(302, y, s.weight, { size: 11, anchor: "end" });
    text(314, y, `${s.est.toFixed(2)} [${low.toFixed(2)}, ${high.toFixed(2)}]`, {
      size: 10.5, fill: "#333"
    });

    if (i < 3) {
      add("line", {
        x1: 12, y1: y + 21, x2: 500, y2: y + 21,
        stroke: "#eeeeee", "stroke-width": 1
      });
    }
  });

  const pooled = roundHalfUp(
    studies.reduce((sum, s) => sum + s.est * parseFloat(s.weight) / 100, 0),
    2
  );

  const pooledY = 332;
  const pooledHalf = 9;
  const cx = xFor(pooled);

  add("line", {
    x1: 12, y1: 307, x2: 500, y2: 307,
    stroke: "#ddd", "stroke-width": 1
  });

  add("path", {
    d: `M ${cx - pooledHalf} ${pooledY}
        L ${cx} ${pooledY - 8}
        L ${cx + pooledHalf} ${pooledY}
        L ${cx} ${pooledY + 8} Z`,
    fill: "#343434",
    stroke: "#343434",
    "stroke-width": 1
  });

  text(15, pooledY, "Pooled estimate", { size: 11.5, weight: "600" });
  text(302, pooledY, "100%", { size: 11, anchor: "end", weight: "600" });
  text(314, pooledY, pooled.toFixed(2), {
    size: 11, weight: "600", fill: "#333"
  });

  text(15, 373, "Vertical lines indicate 95% confidence intervals.", {
    size: 10, fill: "#777"
  });
  text(15, 389, "Square size and weight reflect study contribution in fixed-effect model.", {
    size: 10, fill: "#777"
  });

  await new Promise(resolve => requestAnimationFrame(resolve));
}