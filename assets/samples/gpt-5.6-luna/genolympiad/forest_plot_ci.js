async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#ffffff";
  stage.style.overflow = "hidden";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Forest plot of randomised trials");
  svg.style.fontFamily = "Arial, Helvetica, sans-serif";
  svg.style.background = "#ffffff";
  stage.appendChild(svg);

  const add = (tag, attrs = {}, text = "") => {
    const el = document.createElementNS(svgNS, tag);
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
    if (text) el.textContent = text;
    svg.appendChild(el);
    return el;
  };

  const roundHalfUp = value => (Math.floor(value * 100 + 0.5) / 100).toFixed(2);

  const studies = [
    { name: "Aldana 2019", estimate: 3.47, se: 0.62, weight: 25 },
    { name: "Bellucci 2020", estimate: 1.92, se: 0.41, weight: 30 },
    { name: "Csorba 2021", estimate: 4.08, se: 0.87, weight: 15 },
    { name: "Duarte 2023", estimate: 2.61, se: 0.55, weight: 30 }
  ];

  studies.forEach(study => {
    study.lower = study.estimate - 1.96 * study.se;
    study.upper = study.estimate + 1.96 * study.se;
  });

  const pooled = studies.reduce((sum, study) => {
    return sum + study.estimate * study.weight / 100;
  }, 0);

  const colors = {
    ink: "#243746",
    muted: "#657783",
    grid: "#e5ebee",
    line: "#356b78",
    marker: "#234f5b",
    diamond: "#2c7180",
    accent: "#143f4a"
  };

  const plotLeft = 148;
  const plotRight = 370;
  const axisY = 432;
  const scaleX = value => plotLeft + (value / 6) * (plotRight - plotLeft);

  add("text", {
    x: 24, y: 36, fill: colors.ink, "font-size": 18, "font-weight": "600"
  }, "Post-operative painkiller");

  add("text", {
    x: 24, y: 58, fill: colors.muted, "font-size": 11
  }, "Randomised trials · fixed-effect synthesis");

  add("text", {
    x: 24, y: 91, fill: colors.ink, "font-size": 11, "font-weight": "600"
  }, "Study");

  add("text", {
    x: 259, y: 91, fill: colors.ink, "font-size": 11, "font-weight": "600",
    "text-anchor": "middle"
  }, "Pain-score reduction (points)");

  add("text", {
    x: 394, y: 91, fill: colors.ink, "font-size": 11, "font-weight": "600"
  }, "Estimate [95% CI]");

  add("line", {
    x1: 24, y1: 105, x2: 488, y2: 105,
    stroke: "#cbd6da", "stroke-width": 1
  });

  const ticks = [0, 1, 2, 3, 4, 5, 6];
  ticks.forEach(tick => {
    const x = scaleX(tick);
    add("line", {
      x1: x, y1: 118, x2: x, y2: axisY,
      stroke: colors.grid, "stroke-width": 1
    });
  });

  const rowYs = [145, 203, 261, 319];

  studies.forEach((study, index) => {
    const y = rowYs[index];
    const lowX = scaleX(study.lower);
    const highX = scaleX(study.upper);
    const estimateX = scaleX(study.estimate);

    add("text", {
      x: 24, y: y + 4, fill: colors.ink, "font-size": 12
    }, `${study.name} (${study.weight}%)`);

    add("line", {
      x1: lowX, y1: y, x2: highX, y2: y,
      stroke: colors.line, "stroke-width": 2.2
    });

    add("line", {
      x1: lowX, y1: y - 6, x2: lowX, y2: y + 6,
      stroke: colors.line, "stroke-width": 1.4
    });

    add("line", {
      x1: highX, y1: y - 6, x2: highX, y2: y + 6,
      stroke: colors.line, "stroke-width": 1.4
    });

    const markerSize = 8 + study.weight / 18;
    add("rect", {
      x: estimateX - markerSize / 2,
      y: y - markerSize / 2,
      width: markerSize,
      height: markerSize,
      fill: colors.marker,
      stroke: "#ffffff",
      "stroke-width": 1
    });

    add("text", {
      x: 394, y: y + 4, fill: colors.ink, "font-size": 12
    }, `${study.estimate.toFixed(2)} [${roundHalfUp(study.lower)}, ${roundHalfUp(study.upper)}]`);
  });

  add("line", {
    x1: 24, y1: 353, x2: 488, y2: 353,
    stroke: "#cbd6da", "stroke-width": 1
  });

  const pooledY = 386;
  const pooledX = scaleX(pooled);
  const diamondHalfWidth = 17;
  const diamondHalfHeight = 10;

  add("text", {
    x: 24, y: pooledY + 4, fill: colors.ink, "font-size": 12,
    "font-weight": "600"
  }, "Pooled effect");

  add("polygon", {
    points: [
      `${pooledX - diamondHalfWidth},${pooledY}`,
      `${pooledX},${pooledY - diamondHalfHeight}`,
      `${pooledX + diamondHalfWidth},${pooledY}`,
      `${pooledX},${pooledY + diamondHalfHeight}`
    ].join(" "),
    fill: colors.diamond,
    stroke: colors.accent,
    "stroke-width": 1
  });

  add("text", {
    x: 394, y: pooledY + 4, fill: colors.ink, "font-size": 12,
    "font-weight": "600"
  }, roundHalfUp(pooled));

  add("line", {
    x1: plotLeft, y1: axisY, x2: plotRight, y2: axisY,
    stroke: colors.ink, "stroke-width": 1.2
  });

  ticks.forEach(tick => {
    const x = scaleX(tick);
    add("line", {
      x1: x, y1: axisY, x2: x, y2: axisY + 6,
      stroke: colors.ink, "stroke-width": 1
    });
    add("text", {
      x, y: axisY + 22, fill: colors.muted, "font-size": 11,
      "text-anchor": "middle"
    }, String(tick));
  });

  add("text", {
    x: 259, y: 485, fill: colors.muted, "font-size": 11,
    "text-anchor": "middle"
  }, "Pain-score reduction");
}