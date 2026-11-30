async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    position: "relative",
    overflow: "hidden",
    background: "#1a1210"
  });

  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  stage.appendChild(svg);

  const el = (tag, attrs = {}, parent = svg) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent.appendChild(n);
    return n;
  };

  // Defs: gradients and filters
  const defs = el("defs");

  const bg = el("radialGradient", { id: "bgGrad", cx: "50%", cy: "40%", r: "75%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#4a3024" }, bg);
  el("stop", { offset: "60%", "stop-color": "#2a1a13" }, bg);
  el("stop", { offset: "100%", "stop-color": "#120a07" }, bg);

  const bottleGlass = el("linearGradient", { id: "bottleGlass", x1: "0", y1: "0", x2: "1", y2: "0" }, defs);
  el("stop", { offset: "0%", "stop-color": "#5a2a0c" }, bottleGlass);
  el("stop", { offset: "25%", "stop-color": "#a85a1c" }, bottleGlass);
  el("stop", { offset: "50%", "stop-color": "#d98a3a" }, bottleGlass);
  el("stop", { offset: "75%", "stop-color": "#8c4212" }, bottleGlass);
  el("stop", { offset: "100%", "stop-color": "#3a1807" }, bottleGlass);

  const liquid = el("linearGradient", { id: "liquid", x1: "0", y1: "0", x2: "1", y2: "0" }, defs);
  el("stop", { offset: "0%", "stop-color": "#7a3a10" }, liquid);
  el("stop", { offset: "40%", "stop-color": "#d4822a" }, liquid);
  el("stop", { offset: "70%", "stop-color": "#b8651c" }, liquid);
  el("stop", { offset: "100%", "stop-color": "#5c2a0a" }, liquid);

  const glassGrad = el("linearGradient", { id: "glassGrad", x1: "0", y1: "0", x2: "1", y2: "0" }, defs);
  el("stop", { offset: "0%", "stop-color": "#ffffff", "stop-opacity": "0.05" }, glassGrad);
  el("stop", { offset: "20%", "stop-color": "#ffffff", "stop-opacity": "0.35" }, glassGrad);
  el("stop", { offset: "35%", "stop-color": "#ffffff", "stop-opacity": "0.05" }, glassGrad);
  el("stop", { offset: "80%", "stop-color": "#ffffff", "stop-opacity": "0.15" }, glassGrad);
  el("stop", { offset: "100%", "stop-color": "#ffffff", "stop-opacity": "0.02" }, glassGrad);

  const label = el("linearGradient", { id: "labelGrad", x1: "0", y1: "0", x2: "1", y2: "1" }, defs);
  el("stop", { offset: "0%", "stop-color": "#f4ecd8" }, label);
  el("stop", { offset: "100%", "stop-color": "#dcd0b4" }, label);

  const cap = el("linearGradient", { id: "capGrad", x1: "0", y1: "0", x2: "1", y2: "0" }, defs);
  el("stop", { offset: "0%", "stop-color": "#0d0d0d" }, cap);
  el("stop", { offset: "40%", "stop-color": "#3a3a3a" }, cap);
  el("stop", { offset: "100%", "stop-color": "#0a0a0a" }, cap);

  const blur = el("filter", { id: "soft", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
  el("feGaussianBlur", { stdDeviation: "6" }, blur);

  const blurSm = el("filter", { id: "softSm", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
  el("feGaussianBlur", { stdDeviation: "2" }, blurSm);

  // Background
  el("rect", { x: 0, y: 0, width: 512, height: 512, fill: "url(#bgGrad)" });

  // Wood table grain lines
  const table = el("g", { opacity: "0.12" });
  for (let y = 400; y < 512; y += 9) {
    el("path", {
      d: `M0 ${y} Q 128 ${y + (Math.sin(y) * 3)} 256 ${y} T 512 ${y}`,
      stroke: "#000", "stroke-width": "1", fill: "none"
    }, table);
  }

  // Table surface highlight
  el("rect", { x: 0, y: 400, width: 512, height: 112, fill: "#3a2418", opacity: "0.5" });
  el("rect", { x: 0, y: 400, width: 512, height: 3, fill: "#6b4530", opacity: "0.4" });

  // Shadows
  el("ellipse", { cx: 215, cy: 478, rx: 92, ry: 14, fill: "#000", opacity: "0.55", filter: "url(#soft)" });
  el("ellipse", { cx: 335, cy: 478, rx: 42, ry: 8, fill: "#000", opacity: "0.5", filter: "url(#soft)" });
  el("ellipse", { cx: 420, cy: 462, rx: 42, ry: 8, fill: "#000", opacity: "0.5", filter: "url(#soft)" });

  // ---------- Back glass (right) ----------
  const glassBack = el("g", { transform: "translate(0,-22)" });
  // Glass body
  el("path", {
    d: "M392 290 L440 290 L434 432 Q433 444 416 444 Q399 444 398 432 Z",
    fill: "url(#glassGrad)", stroke: "#dfe8ee", "stroke-width": "1.5", "stroke-opacity": "0.6"
  }, glassBack);
  // Liquid
  el("path", {
    d: "M394 330 L438 330 L434 432 Q433 442 416 442 Q399 442 398 432 Z",
    fill: "url(#liquid)", opacity: "0.92"
  }, glassBack);
  // Liquid surface
  el("ellipse", { cx: 416, cy: 330, rx: 22, ry: 3, fill: "#f0a450", opacity: "0.8" }, glassBack);
  // Rim
  el("ellipse", { cx: 416, cy: 290, rx: 24, ry: 4, fill: "none", stroke: "#eef4f8", "stroke-width": "1.5", opacity: "0.7" }, glassBack);
  // Highlight
  el("path", { d: "M400 300 L404 300 L400 428 Q400 432 402 428 Z", fill: "#fff", opacity: "0.35" }, glassBack);

  // ---------- Bottle ----------
  const bottle = el("g");
  // Body
  el("path", {
    d: "M140 232 Q132 250 132 280 L132 448 Q132 466 150 466 L250 466 Q268 466 268 448 L268 280 Q268 250 260 232 Q250 218 238 214 L218 206 L176 206 L156 214 Q144 218 140 232 Z",
    fill: "url(#bottleGlass)"
  }, bottle);
  // Neck
  el("path", {
    d: "M178 206 L178 118 L216 118 L216 206 Z",
    fill: "url(#bottleGlass)"
  }, bottle);
  // Lip
  el("rect", { x: 172, y: 104, width: 50, height: 16, rx: 3, fill: "#2a1606" }, bottle);
  // Cap (black wax/foil style)
  el("path", {
    d: "M176 104 L176 58 Q176 48 186 48 L206 48 Q216 48 216 58 L216 104 Z",
    fill: "url(#capGrad)"
  }, bottle);
  el("rect", { x: 178, y: 60, width: 36, height: 2, fill: "#555", opacity: "0.5" }, bottle);

  // Shoulder and body highlights
  el("path", { d: "M148 250 Q144 300 146 440", stroke: "#fff", "stroke-width": "6", fill: "none", opacity: "0.18", filter: "url(#softSm)" }, bottle);
  el("path", { d: "M186 130 L186 200", stroke: "#fff", "stroke-width": "4", fill: "none", opacity: "0.2", filter: "url(#softSm)" }, bottle);
  el("path", { d: "M256 260 Q260 340 258 440", stroke: "#ffb060", "stroke-width": "4", fill: "none", opacity: "0.15", filter: "url(#softSm)" }, bottle);

  // Label
  const lbl = el("g", { transform: "translate(0,0)" }, bottle);
  el("rect", { x: 146, y: 262, width: 116, height: 158, fill: "url(#labelGrad)", stroke: "#6b1f1a", "stroke-width": "2" }, lbl);
  el("rect", { x: 152, y: 268, width: 104, height: 146, fill: "none", stroke: "#6b1f1a", "stroke-width": "0.8" }, lbl);

  // Top emblem: small pig-like circle motif
  el("circle", { cx: 204, cy: 292, r: 11, fill: "none", stroke: "#6b1f1a", "stroke-width": "1" }, lbl);
  el("ellipse", { cx: 204, cy: 293, rx: 6, ry: 4.5, fill: "#6b1f1a", opacity: "0.85" }, lbl);

  const t1 = el("text", {
    x: 204, y: 322, "text-anchor": "middle", "font-family": "Georgia, 'Times New Roman', serif",
    "font-size": "15", "font-weight": "bold", fill: "#2b1a10", textLength: "96", lengthAdjust: "spacingAndGlyphs"
  }, lbl);
  t1.textContent = "WHISTLEPIG";

  el("line", { x1: 160, y1: 332, x2: 248, y2: 332, stroke: "#6b1f1a", "stroke-width": "1" }, lbl);

  const t2 = el("text", {
    x: 204, y: 350, "text-anchor": "middle", "font-family": "Georgia, serif",
    "font-size": "9", fill: "#2b1a10", "letter-spacing": "1", textLength: "84", lengthAdjust: "spacingAndGlyphs"
  }, lbl);
  t2.textContent = "SMOKED BARREL-AGED";

  const t3 = el("text", {
    x: 204, y: 378, "text-anchor": "middle", "font-family": "Georgia, serif",
    "font-size": "17", "font-style": "italic", fill: "#6b1f1a", textLength: "70", lengthAdjust: "spacingAndGlyphs"
  }, lbl);
  t3.textContent = "RYE";

  el("line", { x1: 160, y1: 392, x2: 248, y2: 392, stroke: "#6b1f1a", "stroke-width": "0.8" }, lbl);

  const t4 = el("text", {
    x: 204, y: 406, "text-anchor": "middle", "font-family": "Georgia, serif",
    "font-size": "7", fill: "#2b1a10", "letter-spacing": "1"
  }, lbl);
  t4.textContent = "STRAIGHT RYE WHISKEY";

  // ---------- Front glass (right, lower) ----------
  const glassFront = el("g");
  el("path", {
    d: "M316 352 L370 352 L364 462 Q363 476 343 476 Q323 476 322 462 Z",
    fill: "url(#glassGrad)", stroke: "#dfe8ee", "stroke-width": "1.5", "stroke-opacity": "0.6"
  }, glassFront);
  el("path", {
    d: "M319 380 L367 380 L363 462 Q362 473 343 473 Q324 473 323 462 Z",
    fill: "url(#liquid)", opacity: "0.92"
  }, glassFront);
  el("ellipse", { cx: 343, cy: 380, rx: 24, ry: 3.5, fill: "#f0a450", opacity: "0.8" }, glassFront);
  el("ellipse", { cx: 343, cy: 352, rx: 27, ry: 4.5, fill: "none", stroke: "#eef4f8", "stroke-width": "1.5", opacity: "0.7" }, glassFront);
  el("path", { d: "M326 362 L330 362 L326 458 Q326 462 328 458 Z", fill: "#fff", opacity: "0.4" }, glassFront);
  el("path", { d: "M356 368 L358 368 L356 452 Z", fill: "#fff", opacity: "0.2" }, glassFront);

  // Subtle light vignette overlay
  const vig = el("radialGradient", { id: "vig", cx: "50%", cy: "50%", r: "70%" }, defs);
  el("stop", { offset: "60%", "stop-color": "#000", "stop-opacity": "0" }, vig);
  el("stop", { offset: "100%", "stop-color": "#000", "stop-opacity": "0.55" }, vig);
  el("rect", { x: 0, y: 0, width: 512, height: 512, fill: "url(#vig)" });

  // Warm key light glow
  el("ellipse", { cx: 260, cy: 120, rx: 160, ry: 90, fill: "#ffd9a0", opacity: "0.06", filter: "url(#soft)" });

  return svg;
}