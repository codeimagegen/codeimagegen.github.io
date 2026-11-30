async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#fff";
  stage.style.overflow = "hidden";

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Mariner's Rose 32-point compass diagram");
  svg.style.display = "block";
  stage.appendChild(svg);

  const cx = 256;
  const cy = 278;
  const ringR = 172;

  const points = [
    "N", "NbE", "NNE", "NEbN", "NE", "NEbE", "ENE", "EbN",
    "E", "EbS", "ESE", "SEbE", "SE", "SEbS", "SSE", "SbE",
    "S", "SbW", "SSW", "SWbS", "SW", "SWbW", "WSW", "WbS",
    "W", "WbN", "WNW", "NWbW", "NW", "NWbN", "NNW", "NbW"
  ];

  const el = (tag, attrs = {}, text = "") => {
    const node = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text) node.textContent = text;
    svg.appendChild(node);
    return node;
  };

  el("rect", { x: 0, y: 0, width: 512, height: 512, fill: "#ffffff" });

  el("text", {
    x: cx,
    y: 34,
    "text-anchor": "middle",
    "font-family": "Arial, Helvetica, sans-serif",
    "font-size": "17",
    "font-weight": "600",
    "letter-spacing": "1.4",
    fill: "#171717"
  }, "MARINER'S ROSE  -  name-to-point");

  el("circle", {
    cx, cy, r: ringR,
    fill: "none",
    stroke: "#202020",
    "stroke-width": "1.5"
  });

  const polar = (radius, bearing) => {
    const a = bearing * Math.PI / 180;
    return [cx + radius * Math.sin(a), cy - radius * Math.cos(a)];
  };

  const wedge = (bearing, color) => {
    const tip = polar(174, bearing);
    const left = polar(143, bearing - 2.8);
    const right = polar(143, bearing + 2.8);
    el("polygon", {
      points: `${left[0]},${left[1]} ${tip[0]},${tip[1]} ${right[0]},${right[1]}`,
      fill: color
    });
  };

  wedge(11.25, "#2eaa54");
  wedge(123.75, "#e53935");
  wedge(236.25, "#3478d4");

  for (let i = 0; i < 32; i++) {
    const bearing = i * 11.25;
    const outer = polar(171, bearing);
    const inner = polar(i % 8 === 0 ? 157 : 162, bearing);
    el("line", {
      x1: inner[0],
      y1: inner[1],
      x2: outer[0],
      y2: outer[1],
      stroke: "#252525",
      "stroke-width": i % 8 === 0 ? "1.5" : "1",
      "stroke-linecap": "square"
    });
  }

  const cardinal = [
    [0, "N"],
    [90, "E"],
    [180, "S"],
    [270, "W"]
  ];

  for (const [bearing, label] of cardinal) {
    const [x, y] = polar(198, bearing);
    el("text", {
      x, y: y + (bearing === 180 ? 6 : 5),
      "text-anchor": "middle",
      "font-family": "Arial, Helvetica, sans-serif",
      "font-size": "18",
      "font-weight": "700",
      fill: "#171717"
    }, label);
  }

  el("circle", {
    cx, cy, r: 2.2,
    fill: "#202020"
  });
}