async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  stage.replaceChildren();
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", NS);
  svg.style.display = "block";
  stage.appendChild(svg);

  const el = (name, attrs = {}, parent = svg) => {
    const node = document.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    parent.appendChild(node);
    return node;
  };

  const defs = el("defs");
  const bg = el("linearGradient", { id: "background", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  el("stop", { offset: "0%", "stop-color": "#f7f9fb" }, bg);
  el("stop", { offset: "100%", "stop-color": "#e7edf2" }, bg);

  const canopyGrad = el("linearGradient", { id: "canopy", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  el("stop", { offset: "0%", "stop-color": "#438bd0" }, canopyGrad);
  el("stop", { offset: "60%", "stop-color": "#1766b1" }, canopyGrad);
  el("stop", { offset: "100%", "stop-color": "#104f91" }, canopyGrad);

  const panelGrad = el("linearGradient", { id: "panel", x1: "0", y1: "0", x2: "1", y2: "1" }, defs);
  el("stop", { offset: "0%", "stop-color": "#75b5ec", "stop-opacity": ".43" }, panelGrad);
  el("stop", { offset: "100%", "stop-color": "#0b4785", "stop-opacity": ".23" }, panelGrad);

  const shaftGrad = el("linearGradient", { id: "shaft", x1: "0", y1: "0", x2: "1", y2: "0" }, defs);
  el("stop", { offset: "0%", "stop-color": "#142e48" }, shaftGrad);
  el("stop", { offset: "48%", "stop-color": "#8296a8" }, shaftGrad);
  el("stop", { offset: "100%", "stop-color": "#203b56" }, shaftGrad);

  el("rect", { width: 512, height: 512, fill: "url(#background)" });
  el("ellipse", { cx: 256, cy: 489, rx: 230, ry: 17, fill: "#9eacb8", opacity: ".09" });

  const umbrellas = [
    { x: 96, y: 103, r: 66, h: 52, rot: -3, bottom: 91 },
    { x: 256, y: 91, r: 70, h: 55, rot: 1, bottom: 88 },
    { x: 416, y: 103, r: 66, h: 52, rot: 3, bottom: 91 },
    { x: 56, y: 284, r: 67, h: 53, rot: -2, bottom: 83 },
    { x: 188, y: 278, r: 68, h: 54, rot: 2, bottom: 86 },
    { x: 326, y: 282, r: 68, h: 54, rot: -1, bottom: 85 },
    { x: 458, y: 278, r: 62, h: 51, rot: 3, bottom: 81 }
  ];

  function canopyEdgePath(r, h) {
    const n = 8;
    const step = (2 * r) / n;
    let d = `M ${-r} ${h} `;
    for (let i = 0; i < n; i++) {
      const x1 = -r + i * step;
      const x2 = x1 + step;
      d += `Q ${(x1 + x2) / 2} ${h + 6} ${x2} ${h} `;
    }
    return d;
  }

  umbrellas.forEach((u, index) => {
    const g = el("g", { transform: `translate(${u.x} ${u.y}) rotate(${u.rot})` });

    el("ellipse", {
      cx: 0, cy: u.h + u.bottom + 11, rx: u.r * 0.94, ry: 7,
      fill: "#364c60", opacity: index < 3 ? ".10" : ".14"
    }, g);

    const canopy = `M ${-u.r} ${u.h}
      C ${-u.r} ${u.h * 0.39}, ${-u.r * 0.55} ${u.h * 0.035}, 0 0
      C ${u.r * 0.55} ${u.h * 0.035}, ${u.r} ${u.h * 0.39}, ${u.r} ${u.h}
      ${canopyEdgePath(u.r, u.h).slice(1)} Z`;

    el("path", {
      d: canopy, fill: "url(#canopy)", stroke: "#0c4b88",
      "stroke-width": "1.2", "stroke-linejoin": "round"
    }, g);

    const n = 8;
    const step = (2 * u.r) / n;
    for (let i = 0; i < n; i++) {
      const x1 = -u.r + i * step;
      const x2 = x1 + step;
      const mid = (x1 + x2) / 2;
      const panel = `M 0 0 C ${x1 * 0.2} ${u.h * 0.19}, ${x1 * 0.76} ${u.h * 0.61}, ${x1} ${u.h}
        Q ${mid} ${u.h + 6} ${x2} ${u.h}
        C ${x2 * 0.76} ${u.h * 0.61}, ${x2 * 0.2} ${u.h * 0.19}, 0 0 Z`;
      el("path", {
        d: panel,
        fill: i % 2 === 0 ? "url(#panel)" : "#1c70bb",
        opacity: i % 2 === 0 ? ".75" : ".20"
      }, g);
    }

    for (let i = 0; i <= n; i++) {
      const x = -u.r + i * step;
      el("path", {
        d: `M 0 2 Q ${x * 0.34} ${u.h * 0.35} ${x} ${u.h}`,
        fill: "none",
        stroke: i % 2 === 0 ? "#a8d4f4" : "#0b4c87",
        "stroke-width": i % 2 === 0 ? "1.05" : ".8",
        opacity: i % 2 === 0 ? ".48" : ".42"
      }, g);
    }

    el("path", {
      d: canopyEdgePath(u.r, u.h),
      fill: "none", stroke: "#0c4c88", "stroke-width": "1.25",
      "stroke-linecap": "round", opacity: ".86"
    }, g);

    el("ellipse", {
      cx: 0, cy: 1.2, rx: 4.2, ry: 2.8,
      fill: "#174e80", stroke: "#b3d6ef", "stroke-width": ".8"
    }, g);

    el("path", {
      d: `M 0 ${u.h - 5} L 0 ${u.h + u.bottom}`,
      fill: "none", stroke: "url(#shaft)", "stroke-width": "3.2",
      "stroke-linecap": "round"
    }, g);
    el("path", {
      d: `M -0.7 ${u.h + 1} L -0.7 ${u.h + u.bottom - 2}`,
      fill: "none", stroke: "#d6e4ee", "stroke-width": ".65", opacity: ".55"
    }, g);
    el("path", {
      d: `M 0 ${u.h + u.bottom - 1}
          L 0 ${u.h + u.bottom + 5}
          C 0 ${u.h + u.bottom + 17}, 17 ${u.h + u.bottom + 20}, 17 ${u.h + u.bottom + 8}`,
      fill: "none", stroke: "#203a53", "stroke-width": "4.4",
      "stroke-linecap": "round", "stroke-linejoin": "round"
    }, g);
    el("path", {
      d: `M -1 ${u.h + u.bottom + 1} L -1 ${u.h + u.bottom + 5}`,
      fill: "none", stroke: "#b9c8d4", "stroke-width": ".8", opacity: ".7"
    }, g);

    el("circle", { cx: 0, cy: u.h + u.bottom, r: 2.2, fill: "#263f56" }, g);
  });
}