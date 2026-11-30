async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#faf9f5";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Mariner's Rose navigation diagram");
  svg.style.display = "block";

  const cx = 256;
  const cy = 286;
  const ring = 188;
  const outerTick = 202;
  const minorTick = 196;
  const majorTick = 190;

  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const el = (tag, attrs = {}, content = "") => {
    const e = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (content) e.textContent = content;
    svg.appendChild(e);
    return e;
  };

  const point = (r, a) => {
    const rad = (a - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  el("rect", { width: 512, height: 512, fill: "#faf9f5" });

  el("text", {
    x: 256, y: 43, "text-anchor": "middle",
    fill: "#17232a", "font-family": "Georgia, serif",
    "font-size": 18, "font-weight": "bold", "letter-spacing": 1.6
  }, "MARINER'S ROSE  -  name-to-point");

  el("line", {
    x1: 115, y1: 60, x2: 397, y2: 60,
    stroke: "#a7a39a", "stroke-width": 1
  });

  el("circle", {
    cx, cy, r: ring, fill: "#fffefb",
    stroke: "#293941", "stroke-width": 2
  });

  el("circle", {
    cx, cy, r: ring - 10, fill: "none",
    stroke: "#b6b2aa", "stroke-width": 1
  });

  el("circle", {
    cx, cy, r: 9, fill: "#faf9f5",
    stroke: "#293941", "stroke-width": 1.5
  });
  el("circle", {
    cx, cy, r: 2.5, fill: "#293941"
  });

  const angles = Array.from({ length: 32 }, (_, i) => i * 11.25);

  for (const a of angles) {
    const p1 = point(0.38 * ring, a);
    const p2 = point(0.91 * ring, a);
    el("line", {
      x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
      stroke: "#899298", "stroke-width": 0.8, opacity: 0.9
    });
  }

  const names = [
    "N", "NbE", "NNE", "NEbN", "NE", "NEbE", "ENE", "EbN",
    "E", "EbS", "ESE", "SEbE", "SE", "SEbS", "SSE", "SbE",
    "S", "SbW", "SSW", "SWbS", "SW", "SWbW", "WSW", "WbS",
    "W", "WbN", "WNW", "NWbW", "NW", "NWbN", "NNW", "NbW"
  ];

  for (let i = 0; i < 32; i++) {
    const a = i * 11.25;
    const major = i % 2 === 0;
    const r1 = major ? majorTick : minorTick;
    const r2 = major ? outerTick : minorTick + 1;
    const p1 = point(r1, a);
    const p2 = point(r2, a);
    el("line", {
      x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
      stroke: "#26363c", "stroke-width": major ? 2 : 1.1,
      "stroke-linecap": "round"
    });

    if (major && i % 4 !== 0) {
      const p = point(219, a);
      el("text", {
        x: p.x, y: p.y + 3.5, "text-anchor": "middle",
        fill: "#4c5960", "font-family": "Arial, sans-serif",
        "font-size": 9.2, "font-weight": "bold"
      }, names[i]);
    }
  }

  const cardinal = [
    ["N", 0], ["E", 90], ["S", 180], ["W", 270]
  ];
  for (const [label, a] of cardinal) {
    const p = point(224, a);
    el("text", {
      x: p.x, y: p.y + 6, "text-anchor": "middle",
      fill: "#101c22", "font-family": "Georgia, serif",
      "font-size": 18, "font-weight": "bold"
    }, label);
  }

  function wedge(angle, color) {
    const a = (angle - 90) * Math.PI / 180;
    const inward = ring - 12;
    const outward = ring - 4;
    const width = 9.5;
    const c = { x: cx + inward * Math.cos(a), y: cy + inward * Math.sin(a) };
    const tip = { x: cx + outward * Math.cos(a), y: cy + outward * Math.sin(a) };
    const px = -Math.sin(a) * width;
    const py = Math.cos(a) * width;
    el("polygon", {
      points: `${tip.x},${tip.y} ${c.x + px},${c.y + py} ${c.x - px},${c.y - py}`,
      fill: color, stroke: "#1f282c", "stroke-width": 1.1
    });
  }

  wedge(135, "#d52e35");   // SEbE, 12 points clockwise from North
  wedge(247.5, "#2469b9"); // SWbW, 22 points clockwise from North
  wedge(11.25, "#25a65a"); // NbE, 1 point clockwise from North
}