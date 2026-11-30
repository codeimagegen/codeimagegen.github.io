async function render(stage) {
  const ns = "http://www.w3.org/2000/svg";
  stage.replaceChildren();
  stage.style.background = "#fff";

  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Mariner's Rose, a 32-point compass rose");
  svg.style.display = "block";
  svg.style.width = "100%";
  svg.style.height = "100%";
  svg.style.fontFamily = "Arial, Helvetica, sans-serif";
  stage.appendChild(svg);

  const add = (tag, attrs, text) => {
    const el = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      el.setAttribute(key, value);
    }
    if (text !== undefined) el.textContent = text;
    svg.appendChild(el);
    return el;
  };

  const cx = 256;
  const cy = 270;
  const radius = 174;

  add("text", {
    x: 256,
    y: 29,
    "text-anchor": "middle",
    "font-size": 15,
    "font-weight": 600,
    "letter-spacing": 1.1,
    fill: "#26313b"
  }, "MARINER'S ROSE  -  name-to-point");

  add("circle", {
    cx,
    cy,
    r: radius,
    fill: "none",
    stroke: "#26313b",
    "stroke-width": 1.5
  });

  for (let i = 0; i < 32; i++) {
    const bearing = i * Math.PI / 16;
    const innerRadius = radius - (i % 8 === 0 ? 15 : 9);
    const x1 = cx + Math.sin(bearing) * innerRadius;
    const y1 = cy - Math.cos(bearing) * innerRadius;
    const x2 = cx + Math.sin(bearing) * radius;
    const y2 = cy - Math.cos(bearing) * radius;
    add("line", {
      x1, y1, x2, y2,
      stroke: "#26313b",
      "stroke-width": i % 8 === 0 ? 1.6 : 1,
      "stroke-linecap": "round"
    });
  }

  const wedges = [
    { index: 11, color: "#d83333" },  // SEbE
    { index: 21, color: "#2878d0" },  // SWbW
    { index: 1, color: "#26944b" }    // NbE
  ];

  for (const wedge of wedges) {
    const bearing = wedge.index * Math.PI / 16;
    const tipRadius = radius - 1;
    const baseRadius = radius - 29;
    const halfWidth = 5.5;
    const ux = Math.sin(bearing);
    const uy = -Math.cos(bearing);
    const tx = Math.cos(bearing);
    const ty = Math.sin(bearing);

    const tipX = cx + ux * tipRadius;
    const tipY = cy + uy * tipRadius;
    const baseX = cx + ux * baseRadius;
    const baseY = cy + uy * baseRadius;

    add("polygon", {
      points: [
        `${tipX},${tipY}`,
        `${baseX + tx * halfWidth},${baseY + ty * halfWidth}`,
        `${baseX - tx * halfWidth},${baseY - ty * halfWidth}`
      ].join(" "),
      fill: wedge.color
    });
  }

  const cardinalLabels = [
    { label: "N", bearing: 0 },
    { label: "E", bearing: 90 },
    { label: "S", bearing: 180 },
    { label: "W", bearing: 270 }
  ];

  for (const item of cardinalLabels) {
    const angle = item.bearing * Math.PI / 180;
    const labelRadius = 198;
    add("text", {
      x: cx + Math.sin(angle) * labelRadius,
      y: cy - Math.cos(angle) * labelRadius,
      "text-anchor": "middle",
      "dominant-baseline": "middle",
      "font-size": 16,
      "font-weight": 700,
      fill: "#202a33"
    }, item.label);
  }

  add("circle", {
    cx,
    cy,
    r: 2.5,
    fill: "#26313b"
  });
}