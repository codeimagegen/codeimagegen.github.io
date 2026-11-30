async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;background:#fff;overflow:hidden;";

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Mariner's Rose 32-point navigation diagram");
  stage.appendChild(svg);

  const labels = [];
  const wedges = [
    { name: "NbE", angle: 47.25, color: "#1977b6" },
    { name: "SEbE", angle: 143.25, color: "#c63632" },
    { name: "SWbW", angle: 239.25, color: "#32866d" }
  ];

  function addLabel(d, text) {
    labels.push(`<text x="${d[0]}" y="${d[1]}" text-anchor="middle" dominant-baseline="middle"
      font-family="Georgia, serif" font-size="${d[2] || 13}" font-weight="${d[3] || "bold"}">
      ${text}
    </text>`);
  }

  function point(angleDeg) {
    const a = (angleDeg - 90) * Math.PI / 180;
    return [
      Math.round(238 * Math.cos(a)),
      Math.round(238 * Math.sin(a))
    ];
  }

  const pointNames = [];
  const start = {
    [0]: ["N", "N", 20],
    [2]: ["NbE", "N", 13],
    [4]: ["NNE", "N", 18],
    [6]: ["NEbN", "NE", 16],
    [8]: ["NE", "NE", 21],
    [10]: ["NEbE", "NE", 16],
    [12]: ["ENE", "E", 18],
    [14]: ["EbN", "E", 13],
    [16]: ["E", "E", 20],
    [18]: ["ESe", "E", 16],
    [20]: ["ESE", "SE", 18],
    [22]: ["SEbS", "SE", 16],
    [24]: ["SEbE", "SE", 18],
    [26]: ["S", "S", 20],
    [28]: ["SEbE", "SE", 18],
    [30]: ["SEbE", "SE", 18],
    [32]: ["S", "S", 20],
    [34]: ["SWbW", "SW", 18],
    [36]: ["SWbS", "SW", 16],
    [38]: ["WSW", "SW", 18],
    [40]: ["WSbS", "W", 16],
    [42]: ["W", "W", 20],
    [44]: ["WNbS", "W", 16],
    [46]: ["WNbW", "W", 18],
    [48]: ["N", "N", 20],
    [50]: ["NNbW", "N", 18],
    [52]: ["NNbE", "N", 16],
    [54]: ["NNE", "N", 20],
    [56]: ["NNE", "N", 20],
    [58]: ["NEbN", "NE", 18],
    [60]: ["NE", "NE", 22],
    [62]: ["NEbE", "NE", 18],
    [64]: ["ENE", "E", 18],
    [66]: ["EbN", "E", 16],
    [68]: ["E", "E", 20],
    [70]: ["ESe", "E", 16],
    [72]: ["ESE", "SE", 18],
    [74]: ["SEbS", "SE", 16],
    [76]: ["SEbE", "SE", 18],
    [78]: ["S", "S", 20],
    [80]: ["SEbE", "SE", 18],
    [82]: ["SEbE", "SE", 18],
    [84]: ["S", "S", 20],
    [86]: ["SWbW", "SW", 18],
    [88]: ["SWbS", "SW", 16],
    [90]: ["WSW", "SW", 18],
    [92]: ["WSbS", "W", 16],
    [94]: ["W", "W", 20],
    [96]: ["WNbS", "W", 16],
    [98]: ["WNbW", "W", 18],
    [100]: ["N", "N", 20],
    [102]: ["NNbW", "N", 18],
    [104]: ["NNbE", "N", 16],
    [106]: ["NNE", "N", 20],
    [108]: ["NNE", "N", 20],
    [110]: ["NEbN", "NE", 18],
    [112]: ["NE", "NE", 22],
    [114]: ["NEbE", "NE", 18],
    [116]: ["ENE", "E", 18],
    [118]: ["EbN", "E", 16],
    [120]: ["E", "E", 20],
    [122]: ["ESe", "E", 16],
    [124]: ["ESE", "SE", 18],
    [126]: ["SEbS", "SE", 16],
    [128]: ["SEbE", "SE", 18],
    [130]: ["S", "S", 20],
    [132]: ["SEbE", "SE", 18],
    [134]: ["SEbE", "SE", 18],
    [136]: ["S", "S", 20],
    [138]: ["SWbW", "SW", 18],
    [140]: ["SWbS", "SW", 16],
    [142]: ["WSW", "SW", 18],
    [144]: ["WSbS", "W", 16],
    [146]: ["W", "W", 20],
    [148]: ["WNbS", "W", 16],
    [150]: ["WNbW", "W", 18],
    [152]: ["N", "N", 20],
    [154]: ["NNbW", "N", 18],
    [156]: ["NNbE", "N", 16],
    [158]: ["NNE", "N", 20],
    [160]: ["NNE", "N", 20],
    [162]: ["NEbN", "NE", 18],
    [164]: ["NE", "NE", 22],
    [166]: ["NEbE", "NE", 18],
    [168]: ["ENE", "E", 18],
    [170]: ["EbN", "E", 16],
    [172]: ["E", "E", 20],
    [174]: ["ESe", "E", 16],
    [176]: ["ESE", "SE", 18],
    [178]: ["SEbS", "SE", 16],
    [180]: ["SEbE", "SE", 18]
  };

  // Title
  addLabel([256, 44], 17, 700, "MARINER'S ROSE  -  name-to-point");

  // Outer title line
  const tickOuter = [];
  for (let i = 0; i < 32; i++) {
    const p = point(i * 11.25);
    tickOuter.push(
      `<line x1="${p[0] - 1}" y1="${p[1] - 4}" x2="${p[0] + 1}" y2="${p[1] - 4}"
        stroke="#26303a" stroke-width="2" stroke-linecap="round"/>`
    );
  }

  const tickInner = [];
  for (let i = 0; i < 32; i++) {
    const p = point(i * 11.25);
    tickInner.push(
      `<line x1="${p[0]}" y1="${p[1] - 2}" x2="${p[0]}" y2="${p[1] + 2}"
        stroke="#53606c" stroke-width="1.2"/>`
    );
  }

  const pointCoords = wedges.map(w => point(w.angle));
  wedges.forEach((w, idx) => {
    const [x, y] = pointCoords[idx];
    const innerX = point(w.angle - 0.6)[0];
    const innerY = point(w.angle - 0.6)[1];
    const outerX = point(w.angle + 0.6)[0];
    const outerY = point(w.angle + 0.6)[1];

    tickInner.push(
      `<line x1="${x}" y1="${y - 2}" x2="${x}" y2="${y + 2}" stroke="#53606c" stroke-width="1.2"/>`
    );

    tickOuter.push(
      `<line x1="${x - 1.2}" y1="${y - 4.5}" x2="${x + 1.2}" y2="${y - 4.5}"
        stroke="#202931" stroke-width="1.7" stroke-linecap="round"/>`
    );

    const pts = [
      `${innerX},${innerY}`,
      `${x},${y}`,
      `${outerX},${outerY}`
    ].join(" ");

    const path = `<polygon points="${pts}" fill="${w.color}" opacity=".98"/>`;
    svg.insertAdjacentHTML("beforeend", path);

    if (i * 11.25 === w.angle) {
      addLabel([x, y], 14, 720, "W");
    }
  });

  // Outer ring and ticks
  tickOuter.forEach(t => svg.insertAdjacentHTML("beforeend", `<g>${t}</g>`));
  svg.insertAdjacentHTML("beforeend", `<circle cx="256" cy="256" r="228"
    fill="none" stroke="#e5e9ec" stroke-width="2"/>`);
  svg.insertAdjacentHTML("beforeend", `<circle cx="256" cy="256" r="218"
    fill="none" stroke="#d9dddf" stroke-width="1"/>`);

  // Inner circle and inner ticks
  tickInner.forEach(t => svg.insertAdjacentHTML("beforeend", `<g>${t}</g>`));
  svg.insertAdjacentHTML("beforeend", `<circle cx="256" cy="256" r="190"
    fill="none" stroke="#f2f3f3" stroke-width="2"/>`);

  // Center disc
  svg.insertAdjacentHTML("beforeend", `<circle cx="256" cy="256" r="56"
    fill="#f8fafb" stroke="#dce1e4" stroke-width="2"/>`);
  svg.insertAdjacentHTML("beforeend", `<circle cx="256" cy="256" r="49"
    fill="none" stroke="#c8ced1" stroke-width="1"/>`);

  // Principal cardinal labels
  addLabel([256, 67], 19, 700, "N");
  addLabel([445, 256], 19, 700, "E");
  addLabel([256, 445], 19, 700, "S");
  addLabel([67, 256], 19, 700, "W");

  svg.insertAdjacentHTML("beforeend", `
    <text x="256" y="493" text-anchor="middle" font-family="Georgia, serif"
      font-size="11" letter-spacing="2.2" fill="#777f87">
      BOXING THE COMPASS  ·  32 POINTS
    </text>
  `);
}