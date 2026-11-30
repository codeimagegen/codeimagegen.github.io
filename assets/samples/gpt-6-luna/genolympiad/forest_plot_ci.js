async function render(stage) {
  const ns = "http://www.w3.org/2000/svg";
  stage.replaceChildren();
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#fff";

  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Forest plot of four randomised trials");
  svg.style.display = "block";
  svg.style.fontFamily = "Arial, Helvetica, sans-serif";
  svg.style.background = "#ffffff";
  stage.appendChild(svg);

  const add = (tag, attrs = {}, text) => {
    const el = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    if (text !== undefined) el.textContent = text;
    svg.appendChild(el);
    return el;
  };

  const text = (x, y, value, attrs = {}) =>
    add("text", {
      x, y,
      fill: "#263445",
      "font-size": "11",
      ...attrs
    }, value);

  const studies = [
    { name: "Aldana 2019", estimate: 3.47, se: 0.62, weight: 25 },
    { name: "Bellucci 2020", estimate: 1.92, se: 0.41, weight: 30 },
    { name: "Csorba 2021", estimate: 4.08, se: 0.87, weight: 15 },
    { name: "Duarte 2023", estimate: 2.61, se: 0.55, weight: 30 }
  ];

  const roundHalfUp = value => (Math.floor(value * 100 + 0.5) / 100).toFixed(2);
  const pooled = studies.reduce((sum, d) => sum + d.estimate * d.weight, 0) /
    studies.reduce((sum, d) => sum + d.weight, 0);

  const plotLeft = 170;
  const plotRight = 350;
  const plotWidth = plotRight - plotLeft;
  const xFor = value => plotLeft + (value / 6) * plotWidth;
  const rowYs = [165, 222, 279, 336];

  text(18, 34, "Post-operative painkiller", {
    "font-size": "17",
    "font-weight": "700",
    fill: "#172536"
  });
  text(18, 54, "Pain-score reduction (points)", {
    "font-size": "11",
    fill: "#647386"
  });

  text(18, 103, "Study", { "font-size": "10", "font-weight": "700", fill: "#526174" });
  text(122, 103, "Weight", {
    "font-size": "10",
    "font-weight": "700",
    fill: "#526174",
    "text-anchor": "middle"
  });
  text(360, 103, "Estimate [95% CI]", {
    "font-size": "10",
    "font-weight": "700",
    fill: "#526174"
  });

  add("line", {
    x1: 18, y1: 116, x2: 494, y2: 116,
    stroke: "#dce3ea", "stroke-width": "1"
  });

  studies.forEach((d, i) => {
    const y = rowYs[i];
    const lower = d.estimate - 1.96 * d.se;
    const upper = d.estimate + 1.96 * d.se;
    const x1 = xFor(lower);
    const x2 = xFor(upper);
    const xm = xFor(d.estimate);
    const size = Math.sqrt(d.weight) * 2.05;

    text(18, y + 4, d.name, { "font-size": "11" });
    text(122, y + 4, `${d.weight}%`, {
      "font-size": "11",
      "text-anchor": "middle",
      fill: "#526174"
    });

    add("line", {
      x1, y1: y, x2, y2: y,
      stroke: "#40566e", "stroke-width": "1.5"
    });
    add("line", {
      x1, y1: y - 5, x2: x1, y2: y + 5,
      stroke: "#40566e", "stroke-width": "1.3"
    });
    add("line", {
      x1: x2, y1: y - 5, x2, y2: y + 5,
      stroke: "#40566e", "stroke-width": "1.3"
    });
    add("rect", {
      x: xm - size / 2,
      y: y - size / 2,
      width: size,
      height: size,
      fill: "#315f8c",
      stroke: "#244b70",
      "stroke-width": "1"
    });

    text(360, y + 4, `${roundHalfUp(d.estimate)} [${roundHalfUp(lower)}, ${roundHalfUp(upper)}]`, {
      "font-size": "10.5",
      fill: "#334456"
    });

    if (i < studies.length - 1) {
      add("line", {
        x1: 18, y1: y + 28, x2: 494, y2: y + 28,
        stroke: "#eef1f4", "stroke-width": "1"
      });
    }
  });

  add("line", {
    x1: 18, y1: 371, x2: 494, y2: 371,
    stroke: "#cbd5df", "stroke-width": "1"
  });

  const pooledY = 400;
  const pooledX = xFor(pooled);
  const diamondHalfWidth = 11;
  const diamondHalfHeight = 8;
  text(18, pooledY + 4, "Fixed effect", {
    "font-size": "11",
    "font-weight": "700",
    fill: "#263445"
  });
  add("polygon", {
    points: [
      `${pooledX - diamondHalfWidth},${pooledY}`,
      `${pooledX},${pooledY - diamondHalfHeight}`,
      `${pooledX + diamondHalfWidth},${pooledY}`,
      `${pooledX},${pooledY + diamondHalfHeight}`
    ].join(" "),
    fill: "#315f8c",
    stroke: "#244b70",
    "stroke-width": "1"
  });
  text(360, pooledY + 4, roundHalfUp(pooled), {
    "font-size": "11",
    "font-weight": "700",
    fill: "#263445"
  });

  const axisY = 449;
  add("line", {
    x1: plotLeft, y1: axisY, x2: plotRight, y2: axisY,
    stroke: "#738195", "stroke-width": "1.2"
  });

  for (let tick = 0; tick <= 6; tick++) {
    const x = xFor(tick);
    add("line", {
      x1: x, y1: axisY, x2: x, y2: axisY + 5,
      stroke: "#738195", "stroke-width": "1"
    });
    text(x, axisY + 20, String(tick), {
      "font-size": "10",
      fill: "#526174",
      "text-anchor": "middle"
    });
  }
}