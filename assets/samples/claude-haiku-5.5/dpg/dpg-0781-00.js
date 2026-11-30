async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  stage.appendChild(svg);

  const el = (tag, attrs = {}, parent = svg) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  };

  // Defs
  const defs = el("defs");
  const wallGrad = el("linearGradient", { id: "wall", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  el("stop", { offset: "0", "stop-color": "#efe9df" }, wallGrad);
  el("stop", { offset: "1", "stop-color": "#d9d0c2" }, wallGrad);

  const floorGrad = el("linearGradient", { id: "floor", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  el("stop", { offset: "0", "stop-color": "#8a5a36" }, floorGrad);
  el("stop", { offset: "0.6", "stop-color": "#a86f42" }, floorGrad);
  el("stop", { offset: "1", "stop-color": "#7d4f2d" }, floorGrad);

  const skin = el("linearGradient", { id: "skin", x1: "0", y1: "0", x2: "1", y2: "1" }, defs);
  el("stop", { offset: "0", "stop-color": "#e8b89a" }, skin);
  el("stop", { offset: "1", "stop-color": "#c98f6f" }, skin);

  const glow = el("radialGradient", { id: "glow", cx: "0.5", cy: "0.5", r: "0.5" }, defs);
  el("stop", { offset: "0", "stop-color": "#fffbef", "stop-opacity": "0.9" }, glow);
  el("stop", { offset: "1", "stop-color": "#fffbef", "stop-opacity": "0" }, glow);

  const shadowF = el("filter", { id: "soft", x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
  el("feGaussianBlur", { stdDeviation: "6" }, shadowF);

  // Walls and ceiling
  el("rect", { x: 0, y: 0, width: 512, height: 512, fill: "url(#wall)" });
  el("rect", { x: 0, y: 0, width: 512, height: 40, fill: "#f7f4ee" });
  el("line", { x1: 0, y1: 40, x2: 512, y2: 40, stroke: "#cfc6b6", "stroke-width": 2 });

  // Ceiling light glow
  el("ellipse", { cx: 256, cy: 20, rx: 150, ry: 60, fill: "url(#glow)" });
  el("rect", { x: 226, y: 0, width: 60, height: 8, rx: 3, fill: "#fdfdf8", stroke: "#bdb6a8" });

  // Window on back wall, light patch on floor
  el("rect", { x: 330, y: 90, width: 120, height: 150, fill: "#cfe3ef", stroke: "#f5f2ea", "stroke-width": 8 });
  el("line", { x1: 390, y1: 90, x2: 390, y2: 240, stroke: "#f5f2ea", "stroke-width": 5 });
  el("line", { x1: 330, y1: 165, x2: 450, y2: 165, stroke: "#f5f2ea", "stroke-width": 5 });
  el("polygon", { points: "330,240 450,240 500,400 300,400", fill: "#fff8e6", opacity: "0.18" });

  // Baseboard
  el("rect", { x: 0, y: 352, width: 512, height: 12, fill: "#f4f1ea" });
  el("line", { x1: 0, y1: 364, x2: 512, y2: 364, stroke: "#b8b0a0", "stroke-width": 2 });

  // Floor
  el("rect", { x: 0, y: 364, width: 512, height: 148, fill: "url(#floor)" });
  for (let y = 364; y <= 512; y += 14) {
    el("line", { x1: 0, y1: y, x2: 512, y2: y, stroke: "#5e3a20", "stroke-width": 1, opacity: "0.5" });
  }
  for (let i = 0; i < 9; i++) {
    const x = i * 64 - 20 + (i % 2) * 16;
    el("line", { x1: x, y1: 364, x2: x - 20, y2: 512, stroke: "#5e3a20", "stroke-width": 1.2, opacity: "0.45" });
  }
  // Floor grain
  for (let i = 0; i < 40; i++) {
    const y = 370 + Math.random() * 140;
    const x = Math.random() * 512;
    el("line", { x1: x, y1: y, x2: x + 30 + Math.random() * 40, y2: y, stroke: "#c18a58", "stroke-width": 0.6, opacity: "0.35" });
  }

  // Person shadow on floor
  el("ellipse", { cx: 300, cy: 404, rx: 150, ry: 10, fill: "#3b2212", opacity: "0.35", filter: "url(#soft)" });

  const person = el("g");

  const limb = (points, width, color, parent = person) => {
    const d = "M" + points.map(p => p.join(",")).join(" L");
    el("path", {
      d, fill: "none", stroke: color, "stroke-width": width,
      "stroke-linecap": "round", "stroke-linejoin": "round"
    }, parent);
  };

  // Left arm (behind body, drawn first)
  const shirt = "#4f7a9a";
  const shirtDark = "#3c5f7a";
  const shorts = "#2f3a4a";

  // Back arm (right arm, slightly offset)
  limb([[238, 282], [196, 336], [160, 394]], 13, "#c58a68");
  limb([[160, 394], [148, 402]], 9, "#c58a68");

  // Left leg (acute fold): hip -> knee near body -> ankle back toward floor
  limb([[262, 372], [318, 336], [292, 398]], 24, "#c99676");
  limb([[262, 372], [318, 336]], 30, shorts);
  limb([[318, 336], [292, 398]], 18, "#d4a283");
  // Left foot
  limb([[292, 398], [306, 404]], 12, "#3a2a22");

  // Right leg (more open, slightly bent)
  limb([[262, 372], [372, 380], [446, 396]], 20, "#d4a283");
  limb([[262, 372], [372, 380]], 30, shorts);
  limb([[372, 380], [446, 396]], 17, "#d4a283");
  limb([[446, 396], [466, 400]], 12, "#3a2a22");

  // Torso (leaning back slightly)
  el("path", {
    d: "M226,286 Q240,270 262,272 Q282,290 276,330 Q274,366 262,378 Q240,384 232,360 Q224,320 226,286 Z",
    fill: shirt
  }, person);
  el("path", {
    d: "M232,340 Q248,352 270,342 L266,372 Q246,380 234,366 Z",
    fill: shirtDark, opacity: "0.6"
  }, person);
  // Waistband
  limb([[236, 366], [270, 364]], 6, shorts);

  // Neck
  limb([[246, 276], [244, 254]], 13, "#c58a68");

  // Head tilted back, looking up
  el("ellipse", { cx: 240, cy: 232, rx: 22, ry: 26, fill: "url(#skin)", transform: "rotate(-18 240 232)" }, person);
  // Hair
  el("path", {
    d: "M220,226 Q222,202 244,202 Q262,206 260,224 Q252,214 236,216 Q226,220 222,236 Z",
    fill: "#2e1f16", transform: "rotate(-18 240 232)"
  }, person);
  // Ear
  el("ellipse", { cx: 230, cy: 238, rx: 4, ry: 6, fill: "#c08066" }, person);
  // Eyes looking upward
  el("ellipse", { cx: 252, cy: 222, rx: 4, ry: 2.5, fill: "#fff" }, person);
  el("circle", { cx: 253, cy: 220.5, r: 1.6, fill: "#2a1a10" }, person);
  el("path", { d: "M246,217 Q252,214 258,217", stroke: "#3a2518", "stroke-width": 1.4, fill: "none" }, person);
  // Brow concentration
  el("path", { d: "M248,215 Q252,212 257,213", stroke: "#4a3020", "stroke-width": 1.2, fill: "none" }, person);
  // Nose and mouth
  el("path", { d: "M258,228 Q261,234 256,236", stroke: "#a87058", "stroke-width": 1.2, fill: "none" }, person);
  el("path", { d: "M250,242 Q254,244 258,241", stroke: "#8a4a3a", "stroke-width": 1.4, fill: "none" }, person);

  // Front arm (left arm, slightly in front, relaxed, palm outward)
  limb([[262, 286], [222, 326], [180, 380]], 13, "#dba88a");
  limb([[180, 380], [166, 392]], 9, "#dba88a");

  // Fingers spread on floor, palm outward (fingers pointing down-left)
  const fingerBase = [166, 392];
  const angles = [-30, -15, 0, 15, 30];
  angles.forEach((a, i) => {
    const rad = (a + 200) * Math.PI / 180;
    const len = 14 - Math.abs(a) * 0.1;
    const x2 = fingerBase[0] + Math.cos(rad) * len;
    const y2 = fingerBase[1] + Math.sin(rad) * len + 4;
    limb([fingerBase, [x2, y2]], 3.5, "#dba88a");
  });

  // Back-hand fingers
  [-25, -10, 5, 20, 35].forEach(a => {
    const rad = (a + 200) * Math.PI / 180;
    const bx = 160, by = 394;
    limb([[bx, by], [bx + Math.cos(rad) * 13, by + Math.sin(rad) * 13 + 4]], 3.2, "#c58a68");
  });

  // Subtle ambient occlusion where hands meet floor
  el("ellipse", { cx: 164, cy: 402, rx: 14, ry: 3, fill: "#2a1505", opacity: "0.3", filter: "url(#soft)" });

  return stage;
}