async function render(stage) {
  stage.innerHTML = "";

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Mariner's Rose 32 point compass diagram");
  svg.style.display = "block";
  svg.style.background = "#ffffff";
  svg.style.fontFamily = "Arial, Helvetica, sans-serif";

  const make = (tag, attrs = {}) => {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  };

  const cx = 256;
  const cy = 278;
  const r = 158;

  const title = make("text", {
    x: 256,
    y: 42,
    "text-anchor": "middle",
    fill: "#18212b",
    "font-size": "18",
    "font-weight": "700",
    "letter-spacing": "1.1"
  });
  title.textContent = "MARINER'S ROSE  -  name-to-point";
  svg.appendChild(title);

  const subtitleLine = make("line", {
    x1: 94, y1: 58, x2: 418, y2: 58,
    stroke: "#d9dde1",
    "stroke-width": "1"
  });
  svg.appendChild(subtitleLine);

  const polar = (bearing, radius) => {
    const a = (bearing - 90) * Math.PI / 180;
    return { x: cx + Math.cos(a) * radius, y: cy + Math.sin(a) * radius };
  };

  const spokes = make("g", {
    stroke: "#d9dee3",
    "stroke-width": "0.75"
  });

  for (let i = 0; i < 32; i++) {
    const bearing = i * 11.25;
    const inner = polar(bearing, 18);
    const outer = polar(bearing, r - 8);
    spokes.appendChild(make("line", {
      x1: inner.x, y1: inner.y,
      x2: outer.x, y2: outer.y
    }));
  }
  svg.appendChild(spokes);

  const wedges = [
    { bearing: 123.75, color: "#e53935" }, // SEbE
    { bearing: 236.25, color: "#246bdb" }, // SWbW
    { bearing: 11.25, color: "#28a35a" }   // NbE
  ];

  const wedgeGroup = make("g");
  wedges.forEach(({ bearing, color }) => {
    const halfWidth = 3.25;
    const left = polar(bearing - halfWidth, r - 3);
    const right = polar(bearing + halfWidth, r - 3);
    const apex = polar(bearing, 12);

    wedgeGroup.appendChild(make("polygon", {
      points: `${apex.x},${apex.y} ${left.x},${left.y} ${right.x},${right.y}`,
      fill: color
    }));
  });
  svg.appendChild(wedgeGroup);

  const outerCircle = make("circle", {
    cx, cy, r,
    fill: "none",
    stroke: "#202830",
    "stroke-width": "1.7"
  });
  svg.appendChild(outerCircle);

  const ticks = make("g", {
    stroke: "#1f2933",
    "stroke-linecap": "square"
  });

  for (let i = 0; i < 32; i++) {
    const bearing = i * 11.25;
    const isCardinal = i % 8 === 0;
    const isIntercardinal = i % 4 === 0;
    const length = isCardinal ? 15 : isIntercardinal ? 11 : 7;
    const width = isCardinal ? 2 : 1.15;
    const p1 = polar(bearing, r + 1);
    const p2 = polar(bearing, r - length);

    ticks.appendChild(make("line", {
      x1: p1.x, y1: p1.y,
      x2: p2.x, y2: p2.y,
      "stroke-width": width
    }));
  }
  svg.appendChild(ticks);

  const hub = make("circle", {
    cx, cy, r: 4.2,
    fill: "#ffffff",
    stroke: "#27313a",
    "stroke-width": "1.3"
  });
  svg.appendChild(hub);

  const labels = [
    { text: "N", bearing: 0 },
    { text: "E", bearing: 90 },
    { text: "S", bearing: 180 },
    { text: "W", bearing: 270 }
  ];

  labels.forEach(({ text, bearing }) => {
    const p = polar(bearing, r + 30);
    const label = make("text", {
      x: p.x,
      y: p.y + (text === "N" ? 6 : text === "S" ? -1 : 5),
      "text-anchor": "middle",
      fill: "#131a21",
      "font-size": "20",
      "font-weight": "700"
    });
    label.textContent = text;
    svg.appendChild(label);
  });

  stage.appendChild(svg);
}