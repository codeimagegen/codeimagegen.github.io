async function render(stage) {
  const ns = "http://www.w3.org/2000/svg";
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;background:#fff;overflow:hidden;";

  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.style.display = "block";
  svg.style.fontFamily = 'Arial, Helvetica, sans-serif';
  svg.style.textRendering = "geometricPrecision";
  stage.appendChild(svg);

  const el = (tag, attrs = {}, text = "") => {
    const node = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text) node.textContent = text;
    svg.appendChild(node);
    return node;
  };

  const roundHalfUp = (n) => {
    const factor = 100;
    return (Math.floor(n * factor + 0.5) / factor).toFixed(2);
  };

  const studies = [
    { label: "Aldana 2019", estimate: 3.47, se: 0.62, weight: 25 },
    { label: "Bellucci 2020", estimate: 1.92, se: 0.41, weight: 30 },
    { label: "Csorba 2021", estimate: 4.08, se: 0.87, weight: 15 },
    { label: "Duarte 2023", estimate: 2.61, se: 0.55, weight: 30 }
  ];

  const pooled = studies.reduce((sum, s) => sum + s.estimate * s.weight / 100, 0);
  const plotLeft = 182;
  const plotRight = 386;
  const plotWidth = plotRight - plotLeft;
  const x = v => plotLeft + (v / 6) * plotWidth;

  el("rect", { x: 0, y: 0, width: 512, height: 512, fill: "#ffffff" });

  el("text", {
    x: 18, y: 49, fill: "#1d2933",
    "font-size": 16, "font-weight": 700
  }, "Post-operative pain-score reduction");

  el("text", {
    x: 18, y: 70, fill: "#64707b",
    "font-size": 10.5, "letter-spacing": ".15"
  }, "FIXED-EFFECT MODEL");

  el("line", {
    x1: 18, y1: 87, x2: 494, y2: 87,
    stroke: "#bec7cd", "stroke-width": 1
  });

  el("text", {
    x: 18, y: 111, fill: "#3e4a54",
    "font-size": 10.5, "font-weight": 700
  }, "Study");

  el("text", {
    x: 147, y: 111, fill: "#3e4a54",
    "font-size": 10.5, "font-weight": 700, "text-anchor": "middle"
  }, "Weight");

  el("text", {
    x: 398, y: 111, fill: "#3e4a54",
    "font-size": 10.5, "font-weight": 700
  }, "Effect estimate [confidence interval]");

  el("line", {
    x1: 18, y1: 121, x2: 494, y2: 121,
    stroke: "#d8dde0", "stroke-width": 1
  });

  [0, 1, 2, 3, 4, 5, 6].forEach(v => {
    const px = x(v);
    el("line", {
      x1: px, y1: 133, x2: px, y2: 365,
      stroke: v === 0 ? "#b6c0c6" : "#edf0f2",
      "stroke-width": v === 0 ? 1.1 : 1
    });
  });

  const rowYs = [160, 207, 254, 301];
  studies.forEach((s, i) => {
    const y = rowYs[i];
    const low = s.estimate - 1.96 * s.se;
    const high = s.estimate + 1.96 * s.se;
    const markerSize = 7 + (s.weight / 30) * 5;

    el("text", {
      x: 18, y: y + 4, fill: "#26323b",
      "font-size": 12
    }, s.label);

    el("text", {
      x: 147, y: y + 4, fill: "#26323b",
      "font-size": 11.5, "text-anchor": "middle"
    }, `${s.weight}%`);

    el("line", {
      x1: x(low), y1: y, x2: x(high), y2: y,
      stroke: "#253945", "stroke-width": 1.5
    });
    el("line", {
      x1: x(low), y1: y - 4, x2: x(low), y2: y + 4,
      stroke: "#253945", "stroke-width": 1.2
    });
    el("line", {
      x1: x(high), y1: y - 4, x2: x(high), y2: y + 4,
      stroke: "#253945", "stroke-width": 1.2
    });
    el("rect", {
      x: x(s.estimate) - markerSize / 2,
      y: y - markerSize / 2,
      width: markerSize,
      height: markerSize,
      fill: "#2d6880",
      stroke: "#1c4b5f",
      "stroke-width": 1
    });

    el("text", {
      x: 398, y: y + 4, fill: "#26323b",
      "font-size": 11.2
    }, `${s.estimate.toFixed(2)} [${roundHalfUp(low)}, ${roundHalfUp(high)}]`);
  });

  el("line", {
    x1: 18, y1: 326, x2: 494, y2: 326,
    stroke: "#d8dde0", "stroke-width": 1
  });

  const pooledY = 352;
  el("text", {
    x: 18, y: pooledY + 4, fill: "#172832",
    "font-size": 12, "font-weight": 700
  }, "Pooled effect");

  const diamondHalfWidth = 11;
  const diamondHalfHeight = 8;
  el("polygon", {
    points: [
      `${x(pooled) - diamondHalfWidth},${pooledY}`,
      `${x(pooled)},${pooledY - diamondHalfHeight}`,
      `${x(pooled) + diamondHalfWidth},${pooledY}`,
      `${x(pooled)},${pooledY + diamondHalfHeight}`
    ].join(" "),
    fill: "#1f627d",
    stroke: "#17485d",
    "stroke-width": 1
  });

  el("text", {
    x: 398, y: pooledY + 4, fill: "#172832",
    "font-size": 11.5, "font-weight": 700
  }, roundHalfUp(pooled));

  const axisY = 389;
  el("line", {
    x1: plotLeft, y1: axisY, x2: plotRight, y2: axisY,
    stroke: "#52616a", "stroke-width": 1
  });

  [0, 1, 2, 3, 4, 5, 6].forEach(v => {
    const px = x(v);
    el("line", {
      x1: px, y1: axisY, x2: px, y2: axisY + 5,
      stroke: "#52616a", "stroke-width": 1
    });
    el("text", {
      x: px, y: axisY + 20, fill: "#43515a",
      "font-size": 10.5, "text-anchor": "middle"
    }, String(v));
  });

  el("text", {
    x: (plotLeft + plotRight) / 2, y: 435,
    fill: "#52616a", "font-size": 10.5, "text-anchor": "middle"
  }, "Pain-score reduction (points)");
}