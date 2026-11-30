async function render(stage) {
  stage.innerHTML = "";
  stage.style.background = "#ffffff";

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Fixed-effect forest plot of post-operative pain-score reduction");
  svg.style.display = "block";
  svg.style.background = "#ffffff";
  svg.style.fontFamily = "Arial, Helvetica, sans-serif";
  svg.style.textRendering = "geometricPrecision";

  function add(name, attrs = {}, text) {
    const node = document.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attrs)) {
      node.setAttribute(key, value);
    }
    if (text !== undefined) node.textContent = String(text);
    svg.appendChild(node);
    return node;
  }

  function text(x, y, value, options = {}) {
    return add("text", {
      x,
      y,
      fill: options.fill || "#24343c",
      "font-size": options.size || 12,
      "font-weight": options.weight || 400,
      "text-anchor": options.anchor || "start",
      "letter-spacing": options.spacing || 0
    }, value);
  }

  function rule(x1, y1, x2, y2, color, width = 1, dash) {
    const attrs = {
      x1, y1, x2, y2,
      stroke: color,
      "stroke-width": width
    };
    if (dash) attrs["stroke-dasharray"] = dash;
    return add("line", attrs);
  }

  const studies = [
    { label: "Aldana 2019", estimate: 3.47, se: 0.62, weight: 25 },
    { label: "Bellucci 2020", estimate: 1.92, se: 0.41, weight: 30 },
    { label: "Csorba 2021", estimate: 4.08, se: 0.87, weight: 15 },
    { label: "Duarte 2023", estimate: 2.61, se: 0.55, weight: 30 }
  ];

  const round2 = value => Math.floor((value + Number.EPSILON) * 100 + 0.5) / 100;
  const format = value => round2(value).toFixed(2);

  studies.forEach(study => {
    study.lower = study.estimate - 1.96 * study.se;
    study.upper = study.estimate + 1.96 * study.se;
  });

  const pooled = round2(
    studies.reduce((sum, study) => sum + study.estimate * study.weight / 100, 0)
  );

  add("rect", { x: 0, y: 0, width: 512, height: 512, fill: "#ffffff" });

  text(28, 41, "Post-operative pain relief", {
    size: 18,
    weight: 600,
    fill: "#172b35"
  });
  text(28, 63, "Fixed-effect forest plot", {
    size: 11.5,
    fill: "#64747c"
  });

  text(28, 103, "Study", { size: 10.5, weight: 600, fill: "#52636c" });
  text(127, 103, "Weight", { size: 10.5, weight: 600, fill: "#52636c" });
  text(259, 103, "Pain-score reduction (points)", {
    size: 10.5,
    weight: 600,
    anchor: "middle",
    fill: "#52636c"
  });
  text(369, 103, "Estimate [CI]", {
    size: 10.5,
    weight: 600,
    fill: "#52636c"
  });

  const plotLeft = 164;
  const plotRight = 354;
  const plotWidth = plotRight - plotLeft;
  const x = value => plotLeft + value / 6 * plotWidth;
  const gridTop = 122;
  const gridBottom = 379;

  for (let tick = 0; tick <= 6; tick++) {
    const tx = x(tick);
    if (tick === 0) {
      rule(tx, gridTop, tx, gridBottom, "#a8b4ba", 1, "3 4");
    } else {
      rule(tx, gridTop, tx, gridBottom, "#edf1f3", 1);
    }
  }

  rule(28, 121, 496, 121, "#6d7e86", 1);

  const rowY = [160, 204, 248, 292];
  const ink = "#173d4f";

  studies.forEach((study, index) => {
    const y = rowY[index];

    text(28, y + 4, study.label, { size: 12.2 });
    text(127, y + 4, `${study.weight}%`, { size: 11.5, fill: "#43545d" });
    text(
      369,
      y + 4,
      `${format(study.estimate)} [${format(study.lower)}, ${format(study.upper)}]`,
      { size: 11.2, fill: "#263a44" }
    );

    const lowerX = x(study.lower);
    const upperX = x(study.upper);
    rule(lowerX, y, upperX, y, "#496774", 1.6);
    rule(lowerX, y - 3.5, lowerX, y + 3.5, "#496774", 1.25);
    rule(upperX, y - 3.5, upperX, y + 3.5, "#496774", 1.25);

    const side = Math.sqrt(study.weight * 4.3);
    add("rect", {
      x: x(study.estimate) - side / 2,
      y: y - side / 2,
      width: side,
      height: side,
      fill: ink
    });
  });

  rule(28, 319, 496, 319, "#c5cfd4", 1);

  const pooledY = 350;
  text(28, pooledY + 4, "Pooled (fixed effect)", {
    size: 12.2,
    weight: 600,
    fill: "#203640"
  });
  text(369, pooledY + 4, format(pooled), {
    size: 11.5,
    weight: 600,
    fill: "#203640"
  });

  const pooledX = x(pooled);
  add("polygon", {
    points: [
      `${pooledX - 16},${pooledY}`,
      `${pooledX},${pooledY - 10}`,
      `${pooledX + 16},${pooledY}`,
      `${pooledX},${pooledY + 10}`
    ].join(" "),
    fill: ink
  });

  rule(28, 379, 496, 379, "#c5cfd4", 1);

  const axisY = 405;
  rule(plotLeft, axisY, plotRight, axisY, "#5f7079", 1.1);

  for (let tick = 0; tick <= 6; tick++) {
    const tx = x(tick);
    rule(tx, axisY, tx, axisY + 5, "#5f7079", 1);
    text(tx, axisY + 21, tick, {
      size: 11,
      anchor: "middle",
      fill: "#455760"
    });
  }

  text((plotLeft + plotRight) / 2, 455, "Pain-score reduction (points)", {
    size: 11.5,
    anchor: "middle",
    fill: "#455760"
  });

  stage.appendChild(svg);
}