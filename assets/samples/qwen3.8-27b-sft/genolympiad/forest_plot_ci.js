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

  const round = n => Math.floor(n * 100 + 0.5) / 100;
  const fmt = n => round(n).toFixed(2);
  const plot = { left: 222, right: 452, min: 0, max: 6 };
  const x = v => plot.left + ((v - plot.min) / (plot.max - plot.min)) * (plot.right - plot.left);

  const title = el("text", {
    x: 256, y: 31, "text-anchor": "middle", "font-size": 15,
    "font-weight": "600", fill: "#20252a"
  }, "Post-operative painkiller");
  title.textContent = "Post-operative painkiller";

  el("text", {
    x: 256, y: 52, "text-anchor": "middle", "font-size": 11.5, fill: "#4c555c"
  }, "Pain-score reduction in points");

  const headerY = 77;
  el("text", { x: 18, y: headerY, "font-size": 11.5, "font-weight": "600", fill: "#343b40" }, "Study");
  el("text", { x: 143, y: headerY, "font-size": 11.5, "font-weight": "600", "text-anchor": "middle", fill: "#343b40" }, "Weight");
  el("text", { x: 222, y: headerY, "font-size": 11.5, "font-weight": "600", fill: "#343b40" }, "Effect estimate and 95% CI");

  el("line", {
    x1: 18, y1: 84, x2: 458, y2: 84,
    stroke: "#c7cdd1", "stroke-width": 1
  });

  const rowYs = [106, 158, 210, 262];
  const centerYs = rowYs.map(y => y + 18);

  studies.forEach((s, i) => {
    const y = rowYs[i], cy = centerYs[i];
    const lower = fmt(s.est - 1.96 * s.se);
    const upper = fmt(s.est + 1.96 * s.se);

    el("text", {
      x: 18, y: cy, "font-size": 12, fill: "#252b30", ...studyFont
    }, s.label);

    el("text", {
      x: 143, y: cy, "text-anchor": "middle", "font-size": 11.5, fill: "#343b40"
    }, `${s.weight}%`);

    el("line", {
      x1: x(Number(lower)), y1: cy, x2: x(Number(upper)), y2: cy,
      stroke: "#24292d", "stroke-width": 1.35
    });
    el("line", {
      x1: x(Number(lower)), y1: cy - 4, x2: x(Number(lower)), y2: cy + 4,
      stroke: "#24292d", "stroke-width": 1.25
    });
    el("line", {
      x1: x(Number(upper)), y1: cy - 4, x2: x(Number(upper)), y2: cy + 4,
      stroke: "#24292d", "stroke-width": 1.25
    });

    const size = 7;
    el("rect", {
      x: x(s.est) - size / 2, y: cy - size / 2, width: size, height: size,
      fill: "#182a39", stroke: "#182a39", "stroke-width": 0.5
    });

    el("text", {
      x: 222, y: cy, "font-size": 11.5, fill: "#252b30"
    }, `${fmt(s.est)} [${lower}, ${upper}]`);

    el("line", {
      x1: 18, y1: y + 34, x2: 458, y2: y + 34,
      stroke: "#e4e7e9", "stroke-width": 1
    });
  });

  const pooled = round(studies.reduce((sum, s) => sum + s.est * s.weight, 0) / 100);
  const py = 326, ph = 28, half = 40;
  el("text", { x: 18, y: py + ph / 2, "font-size": 12, "font-weight": "600", fill: "#252b30" }, "Pooled");
  el("text", { x: 143, y: py + ph / 2, "text-anchor": "middle", "font-size": 11.5, fill: "#343b40" }, "100%");

  const leftTip = x(pooled - 0.34), rightTip = x(pooled + 0.34);
  el("path", {
    d: `M ${leftTip} ${py + ph / 2} L ${x(pooled)} ${py} L ${rightTip} ${py + ph / 2} L ${x(pooled)} ${py + ph} Z`,
    fill: "#263d4d", stroke: "#263d4d", "stroke-width": 1
  });

  el("text", { x: 222, y: py + ph / 2, "font-size": 11.5, "font-weight": "600", fill: "#252b30" }, fmt(pooled));

  const axisY = 395;
  el("line", {
    x1: plot.left, y1: axisY, x2: plot.right, y2: axisY,
    stroke: "#343b40", "stroke-width": 1.1
  });

  [0, 1, 2, 3, 4, 5, 6].forEach(v => {
    const px = x(v);
    el("line", { x1: px, y1: axisY, x2: px, y2: axisY + 5, stroke: "#343b40", "stroke-width": 1 });
    el("text", { x: px, y: axisY + 19, "text-anchor": "middle", "font-size": 11, fill: "#343b40" }, String(v));
  });

  el("line", {
    x1: x(0), y1: 92, x2: x(0), y2: 395,
    stroke: "#9fa7ac", "stroke-width": 1, "stroke-dasharray": "3,4"
  });

  el("text", {
    x: 337, y: 433, "text-anchor": "middle", "font-size": 10.5, fill: "#6a7278"
  }, "Pain-score reduction, points");

  el("line", {
    x1: 18, y1: 459, x2: 458, y2: 459,
    stroke: "#d4d9dc", "stroke-width": 1
  });
  el("text", {
    x: 18, y: 480, "font-size": 10, fill: "#6b7378"
  }, "Fixed-effect model");
}