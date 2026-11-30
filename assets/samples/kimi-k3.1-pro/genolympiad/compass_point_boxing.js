async function render(stage) {
  stage.style.cssText = "width:512px;height:512px;position:relative;background:#fbfaf7;overflow:hidden;";
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Thirty-two point mariner's compass rose");
  stage.replaceChildren(svg);

  const add = (tag, attrs, parent = svg) => {
    const el = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    parent.appendChild(el);
    return el;
  };

  add("rect", { x: 0, y: 0, width: 512, height: 512, fill: "#fbfaf7" });

  const title = add("text", {
    x: 256, y: 31,
    "text-anchor": "middle",
    "font-family": "Arial, Helvetica, sans-serif",
    "font-size": 17,
    "font-weight": 600,
    "letter-spacing": 1.15,
    fill: "#172832",
    "xml:space": "preserve"
  });
  title.textContent = "MARINER'S ROSE  -  name-to-point";

  const cx = 256, cy = 275, radius = 172;
  const point = (r, degrees) => {
    const a = degrees * Math.PI / 180;
    return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  };

  add("circle", {
    cx, cy, r: radius,
    fill: "none",
    stroke: "#263b46",
    "stroke-width": 1.5
  });
  add("circle", {
    cx, cy, r: radius - 3.5,
    fill: "none",
    stroke: "#263b46",
    "stroke-width": 0.45,
    opacity: 0.45
  });

  for (let i = 0; i < 32; i++) {
    const angle = i * 11.25;
    const major = i % 8 === 0;
    const ordinal = i % 4 === 0;
    const length = major ? 14 : ordinal ? 11 : 8;
    const [x1, y1] = point(radius - length, angle);
    const [x2, y2] = point(radius + 1.5, angle);
    add("line", {
      x1, y1, x2, y2,
      stroke: "#263b46",
      "stroke-width": major ? 1.8 : ordinal ? 1.35 : 0.95,
      "stroke-linecap": "butt"
    });
  }

  const label = (text, angle, r, size, weight = 600) => {
    const [x, y] = point(r, angle);
    const t = add("text", {
      x, y,
      "text-anchor": "middle",
      "dominant-baseline": "middle",
      "font-family": "Arial, Helvetica, sans-serif",
      "font-size": size,
      "font-weight": weight,
      fill: "#172832"
    });
    t.textContent = text;
  };

  label("N", 0, 194, 25, 700);
  label("E", 90, 194, 25, 700);
  label("S", 180, 194, 25, 700);
  label("W", 270, 194, 25, 700);
  label("NE", 45, 195, 14, 600);
  label("SE", 135, 195, 14, 600);
  label("SW", 225, 195, 14, 600);
  label("NW", 315, 195, 14, 600);

  const wedge = (index, color) => {
    const angle = index * 11.25;
    const a = angle * Math.PI / 180;
    const ux = Math.sin(a), uy = -Math.cos(a);
    const px = Math.cos(a), py = Math.sin(a);
    const tip = point(radius - 1, angle);
    const bx = cx + 18 * ux, by = cy + 18 * uy;
    const halfWidth = 5.5;
    const vertices = [
      [bx + halfWidth * px, by + halfWidth * py],
      tip,
      [bx - halfWidth * px, by - halfWidth * py]
    ];
    add("polygon", {
      points: vertices.map(p => p.map(v => v.toFixed(3)).join(",")).join(" "),
      fill: color,
      stroke: "none"
    });
  };

  wedge(11, "#d93636");
  wedge(21, "#2768c7");
  wedge(1, "#26934f");

  add("circle", {
    cx, cy, r: 4.2,
    fill: "#fbfaf7",
    stroke: "#263b46",
    "stroke-width": 1.25
  });
  add("circle", { cx, cy, r: 1.35, fill: "#263b46" });
}