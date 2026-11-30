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

  const el = (tag, attrs = {}, parent = svg) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    parent.appendChild(n);
    return n;
  };

  const studies = [
    ["Aldana 2019", 3.47, 0.62, 0.25],
    ["Bellucci 2020", 1.92, 0.41, 0.30],
    ["Csorba 2021", 4.08, 0.87, 0.15],
    ["Duarte 2023", 2.61, 0.55, 0.30]
  ];

  const round = x => Math.floor((x + Number.EPSILON) * 100) / 100;
  const fmt = x => {
    const v = round(Math.abs(x) < 1e-10 ? 0 : x);
    return (Number.isInteger(v) ? v.toFixed(0) : v.toFixed(2)).replace(/\.?0+$/, "");
  };
  const fixed = x => (Math.round(x * 100) / 100).toFixed(2);

  const left = 151;
  const right = 289;
  const plotWidth = right - left;
  const x = v => left + (v / 6) * plotWidth;

  const title = el("text", {
    x: 256, y: 27, "text-anchor": "middle",
    "font-size": 15, "font-weight": 700, fill: "#17191b"
  });
  title.textContent = "Post-operative painkiller and pain-score reduction";

  const subtitle = el("text", {
    x: 256, y: 46, "text-anchor": "middle",
    "font-size": 9.5, fill: "#555b60"
  });
  subtitle.textContent = "Randomised controlled trials · effect on pain-score reduction";

  const line = (x1, y1, x2, y2, stroke, width = 1, dash) => {
    const a = { x1, y1, x2, y2, stroke, "stroke-width": width };
    if (dash) a["stroke-dasharray"] = dash;
    el("line", a);
  };

  el("rect", {
    x: 14, y: 61, width: 484, height: 432,
    fill: "#fff", stroke: "#d7dbdf", "stroke-width": 1
  });

  // Header
  const headers = [
    [18, 65, "Study"],
    [330, 65, "Pain-score reduction*"],
    [449, 65, "Weight†"]
  ];
  for (const [x, y, t] of headers) {
    const n = el("text", {
      x, y, "font-size": 9.5, "font-weight": 700, fill: "#22272b"
    });
    n.textContent = t;
  }
  el("line", {
    x1: 14, y1: 73, x2: 498, y2: 73,
    stroke: "#b4bbc0", "stroke-width": 1
  });

  // Study rows
  let y = 105;
  const rowGap = 66;
  studies.forEach(([label, estimate, se, weight]) => {
    el("text", {
      x: 18, y: y - 2, "font-size": 10.8, fill: "#1a1e21",
      "dominant-baseline": "middle"
    }).textContent = label;

    const lower = estimate - 1.96 * se;
    const upper = estimate + 1.96 * se;
    el("text", {
      x: 330, y: y - 2, "font-size": 9.7, fill: "#202529",
      "dominant-baseline": "middle"
    }).textContent = `${fixed(estimate)} [${fixed(lower)}, ${fixed(upper)}]`;

    el("text", {
      x: 449, y: y - 2, "font-size": 10.3, fill: "#252a2e",
      "dominant-baseline": "middle"
    }).textContent = `${weight * 100}%`;

    line(x(lower), y, x(upper), y, "#42494f", 1.4);
    line(x(lower), y - 4, x(lower), y + 4, "#42494f", 1);
    line(x(upper), y - 4, x(upper), y + 4, "#42494f", 1);
    el("rect", {
      x: x(estimate) - 4.2, y: y - 4.2, width: 8.4, height: 8.4,
      fill: "#343a3e", stroke: "#fff", "stroke-width": 0.8
    });
    y += rowGap;
  });

  // Pooled row
  const totalWeight = studies.reduce((s, d) => s + d[3], 0);
  const pooled = studies.reduce((s, d) => s + d[1] * d[3], 0) / totalWeight;
  const pooledY = y;

  el("line", {
    x1: 14, y1: 450, x2: 498, y2: 450,
    stroke: "#aeb5ba", "stroke-width": 1
  });

  el("text", {
    x: 18, y: pooledY - 2, "font-size": 10.8, "font-weight": 700,
    fill: "#171b1e", "dominant-baseline": "middle"
  }).textContent = "Pooled effect";

  el("text", {
    x: 330, y: pooledY - 2, "font-size": 10.3, "font-weight": 700,
    fill: "#171b1e", "dominant-baseline": "middle"
  }).textContent = fixed(pooled);

  el("text", {
    x: 449, y: pooledY - 2, "font-size": 10.3, "font-weight": 700,
    fill: "#171b1e", "dominant-baseline": "middle"
  }).textContent = "100%";

  const dx = 40;
  el("path", {
    d: `M ${x(pooled)} ${pooledY - 12}
        L ${x(pooled) + dx} ${pooledY}
        L ${x(pooled)} ${pooledY + 12}
        L ${x(pooled) - dx} ${pooledY} Z`,
    fill: "#353b40", stroke: "#1d2225", "stroke-width": 1
  });

  // Zero vertical reference
  line(151, 73, 151, 497, "#7b8388", 1);

  // Axis labels and ticks
  for (let v = 0; v <= 6; v++) {
    el("text", {
      x: x(v), y: 512, "text-anchor": "middle",
      "font-size": 10, fill: "#24292c"
    }).textContent = v;
    line(x(v), 496, x(v), 501, "#555c61", 1);
  }

  const axisTitle = el("text", {
    x: 220, y: 529, "text-anchor": "middle",
    "font-size": 8.8, fill: "#50565b"
  });
  axisTitle.textContent = "Change in pain score (points)";

  // Footnotes
  const note1 = el("text", {
    x: 14, y: 550, "font-size": 8.2, fill: "#555c62"
  });
  note1.textContent = "* Fixed-effect pooled estimate";
  const note2 = el("text", {
    x: 14, y: 562, "font-size": 8.2, fill: "#555c62"
  });
  note2.textContent = "† Weight under fixed-effect model";
}