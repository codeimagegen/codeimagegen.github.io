async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#f5ead5";

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Travel poster with two clock towers, London and Tokyo");
  stage.appendChild(svg);

  const el = (tag, attrs = {}, parent = svg) => {
    const n = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    parent.appendChild(n);
    return n;
  };

  const defs = el("defs");

  const bg = el("linearGradient", { id: "bg", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  el("stop", { offset: "0", "stop-color": "#f8eedb" }, bg);
  el("stop", { offset: "1", "stop-color": "#e7cfab" }, bg);

  const red = el("linearGradient", { id: "red", x1: "0", y1: "0", x2: "1", y2: "1" }, defs);
  el("stop", { offset: "0", "stop-color": "#c94d3e" }, red);
  el("stop", { offset: "1", "stop-color": "#8f2e35" }, red);

  const stone = el("linearGradient", { id: "stone", x1: "0", y1: "0", x2: "1", y2: "1" }, defs);
  el("stop", { offset: "0", "stop-color": "#f3e6c9" }, stone);
  el("stop", { offset: "1", "stop-color": "#c99f76" }, stone);

  const shadow = el("filter", { id: "shadow", x: "-30%", y: "-30%", width: "160%", height: "180%" }, defs);
  el("feGaussianBlur", { in: "SourceAlpha", stdDeviation: "5", result: "blur" }, shadow);
  el("feOffset", { dy: "5", result: "off" }, shadow);
  el("feColorMatrix", { in: "off", type: "matrix", values: "0 0 0 0 0.18 0 0 0 0 0.10 0 0 0 0 0.06 0 0 0 .35 0" }, shadow);
  el("feMerge", {}, shadow);
  const merge = shadow.lastChild;
  el("feMergeNode", {}, merge);
  el("feMergeNode", { in: "SourceGraphic" }, merge);

  el("rect", { width: 512, height: 512, fill: "url(#bg)" });

  // Decorative poster frame and clouds
  el("rect", { x: 18, y: 18, width: 476, height: 476, rx: 5, fill: "none", stroke: "#a93f3e", "stroke-width": 3 });
  el("rect", { x: 26, y: 26, width: 460, height: 460, rx: 3, fill: "none", stroke: "#d7aa70", "stroke-width": 1 });

  const cloud = (x, y, s) => {
    const g = el("g", { opacity: ".38", fill: "#fffaf0" });
    el("circle", { cx: x, cy: y, r: 13 * s }, g);
    el("circle", { cx: x + 17 * s, cy: y - 7 * s, r: 17 * s }, g);
    el("circle", { cx: x + 38 * s, cy: y, r: 12 * s }, g);
    el("rect", { x: x - 4 * s, y: y, width: 48 * s, height: 13 * s, rx: 7 * s }, g);
  };
  cloud(42, 92, .8);
  cloud(392, 82, .65);

  el("text", { x: 256, y: 56, "text-anchor": "middle", "font-family": "Georgia,serif", "font-size": 14, "letter-spacing": 5, fill: "#9b4a40" }).textContent = "WORLD CLOCKS";
  el("path", { d: "M73 72 H439", stroke: "#d39b5d", "stroke-width": 1 });
  el("circle", { cx: 66, cy: 72, r: 2, fill: "#d39b5d" });
  el("circle", { cx: 446, cy: 72, r: 2, fill: "#d39b5d" });

  function tower(x, label, type) {
    const g = el("g", { filter: "url(#shadow)" });

    // Ground shadow
    el("ellipse", { cx: x, cy: 448, rx: 72, ry: 8, fill: "#8d694f", opacity: ".28" }, g);

    if (type === "london") {
      // London tower silhouette
      el("path", { d: `M${x-49} 440 L${x-45} 177 L${x-39} 177 L${x-39} 153 L${x-31} 153 L${x-31} 139 L${x-22} 139 L${x-22} 120 L${x-14} 120 L${x-14} 105 L${x-7} 105 L${x} 76 L${x+7} 105 L${x+14} 105 L${x+14} 120 L${x+22} 120 L${x+22} 139 L${x+31} 139 L${x+31} 153 L${x+39} 153 L${x+39} 177 L${x+45} 177 L${x+49} 440 Z`, fill: "url(#stone)", stroke: "#77483f", "stroke-width": 2 }, g);
      // roof and finial
      el("path", { d: `M${x-23} 119 L${x} 75 L${x+23} 119 Z`, fill: "#52645f", stroke: "#77483f", "stroke-width": 2 }, g);
      el("path", { d: `M${x} 76 L${x} 60`, stroke: "#77483f", "stroke-width": 3 }, g);
      el("circle", { cx: x, cy: 57, r: 4, fill: "#d2a14e", stroke: "#77483f", "stroke-width": 2 }, g);

      // clock housing
      el("circle", { cx: x, cy: 143, r: 37, fill: "#fff4d8", stroke: "#70473f", "stroke-width": 3 }, g);
      el("circle", { cx: x, cy: 143, r: 32, fill: "#fdf7e8", stroke: "#c18a62", "stroke-width": 2 }, g);
      // clock window divisions
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6;
        const x1 = x + Math.sin(a) * 27, y1 = 143 - Math.cos(a) * 27;
        const x2 = x + Math.sin(a) * 30, y2 = 143 - Math.cos(a) * 30;
        el("line", { x1, y1, x2, y2, stroke: "#754a41", "stroke-width": i % 3 === 0 ? 2 : 1 }, g);
      }
      for (let i = 1; i <= 12; i++) {
        const a = i * Math.PI / 6;
        el("text", { x: x + Math.sin(a) * 22.5, y: 143 - Math.cos(a) * 22.5 + 3.5, "text-anchor": "middle", "font-family": "Georgia,serif", "font-size": i === 12 ? 8 : 7, fill: "#563e3a" }).textContent = i;
      }
      // 3:00
      el("line", { x1: x, y1: 143, x2: x + 18, y2: 143, stroke: "#443433", "stroke-width": 4, "stroke-linecap": "round" }, g);
      el("line", { x1: x, y1: 143, x2: x, y2: 123, stroke: "#443433", "stroke-width": 3, "stroke-linecap": "round" }, g);
      el("circle", { cx: x, cy: 143, r: 4, fill: "#443433" }, g);

      // lower openings and arches
      for (let i = 0; i < 3; i++) {
        const xx = x - 27 + i * 27;
        el("path", { d: `M${xx-8} 430 L${xx-8} 350 Q${xx} 337 ${xx+8} 350 L${xx+8} 430`, fill: "#65494a", stroke: "#75483e", "stroke-width": 1.5 }, g);
        el("path", { d: `M${xx-5} 425 L${xx-5} 353 Q${xx} 345 ${xx+5} 353 L${xx+5} 425`, fill: "#f4e3bd", opacity: ".7" }, g);
      }
      el("path", { d: `M${x-43} 225 H${x+43} M${x-43} 285 H${x+43} M${x-43} 345 H${x+43}`, stroke: "#a8735c", "stroke-width": 2, opacity: ".7" }, g);
    } else {
      // Tokyo tower silhouette
      el("path", { d: `M${x-50} 440 L${x-43} 190 L${x-38} 190 L${x-34} 174 L${x-29} 174 L${x-25} 158 L${x-20} 158 L${x-17} 144 L${x-12} 144 L${x-9} 128 L${x-5} 128 L${x} 105 L${x+5} 128 L${x+9} 128 L${x+12} 144 L${x+17} 144 L${x+20} 158 L${x+25} 158 L${x+29} 174 L${x+34} 174 L${x+38} 190 L${x+43} 190 L${x+50} 440 Z`, fill: "url(#stone)", stroke: "#633f48", "stroke-width": 2 }, g);
      // tiered roof
      el("path", { d: `M${x-29} 163 L${x} 103 L${x+29} 163 Z`, fill: "#8b3b3b", stroke: "#633f48", "stroke-width": 2 }, g);
      el("path", { d: `M${x-23} 157 L${x} 112 L${x+23} 157 Z`, fill: "#b45042" }, g);
      el("path", { d: `M${x} 105 L${x} 82`, stroke: "#633f48", "stroke-width": 3 }, g);
      el("circle", { cx: x, cy: 79, r: 4, fill: "#d5a84e", stroke: "#633f48", "stroke-width": 2 }, g);

      el("circle", { cx: x, cy: 143, r: 37, fill: "#fff4d8", stroke: "#633f48", "stroke-width": 3 }, g);
      el("circle", { cx: x, cy: 143, r: 32, fill: "#fff8e9", stroke: "#c18a62", "stroke-width": 2 }, g);
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6;
        el("line", { x1: x + Math.sin(a) * 27, y1: 143 - Math.cos(a) * 27, x2: x + Math.sin(a) * 30, y2: 143 - Math.cos(a) * 30, stroke: "#754a41", "stroke-width": i % 3 === 0 ? 2 : 1 }, g);
      }
      for (let i = 1; i <= 12; i++) {
        const a = i * Math.PI / 6;
        el("text", { x: x + Math.sin(a) * 22.5, y: 143 - Math.cos(a) * 22.5 + 3.5, "text-anchor": "middle", "font-family": "Georgia,serif", "font-size": i === 12 ? 8 : 7, fill: "#563e3a" }).textContent = i;
      }
      // 12:00 / midnight local time
      el("line", { x1: x, y1: 143, x2: x, y2: 123, stroke: "#443433", "stroke-width": 4, "stroke-linecap": "round" }, g);
      el("line", { x1: x, y1: 143, x2: x + 18, y2: 143, stroke: "#443433", "stroke-width": 3, "stroke-linecap": "round" }, g);
      el("circle", { cx: x, cy: 143, r: 4, fill: "#443433" }, g);

      for (let i = 0; i < 4; i++) {
        const xx = x - 31.5 + i * 21;
        el("path", { d: `M${xx-7} 430 L${xx-7} 346 Q${xx} 334 ${xx+7} 346 L${xx+7} 430`, fill: "#60454a", stroke: "#633f48", "stroke-width": 1.5 }, g);
        el("path", { d: `M${xx-4} 425 L${xx-4} 349 Q${xx} 341 ${xx+4} 349 L${xx+4} 425`, fill: "#e9d1a9", opacity: ".65" }, g);
      }
      el("path", { d: `M${x-42} 220 H${x+42} M${x-42} 280 H${x+42} M${x-42} 340 H${x+42}`, stroke: "#a8735c", "stroke-width": 2, opacity: ".7" }, g);
    }
  }

  tower(155, "LONDON", "london");
  tower(357, "TOKYO", "tokyo");

  // Central divider and labels
  el("path", { d: "M256 190 V421", stroke: "#bd875e", "stroke-width": 1, "stroke-dasharray": "2 7", opacity: ".8" });
  el("circle", { cx: 256, cy: 190, r: 3, fill: "#bd875e" });
  el("circle", { cx: 256, cy: 421, r: 3, fill: "#bd875e" });

  function label(x, text) {
    const bg = el("rect", { x: x - 59, y: 463, width: 118, height: 25, rx: 2, fill: "#fff3df", stroke: "#b94d42", "stroke-width": 1.5 });
    el("text", { x, y: 481, "text-anchor": "middle", "font-family": "Arial,sans-serif", "font-weight": "bold", "font-size": 15, "letter-spacing": 2, fill: "#923e3d" }).textContent = text;
  }
  label(155, "LONDON");
  label(357, "TOKYO");

  // small time-zone note without showing clock times
  el("text", { x: 256, y: 501, "text-anchor": "middle", "font-family": "Georgia,serif", "font-size": 9, "letter-spacing": 2, fill: "#8b604c" }).textContent = "TWO CITIES  •  NINE HOURS APART";
}