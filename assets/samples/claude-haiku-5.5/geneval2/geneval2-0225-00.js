async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "linear-gradient(#bfe6ff 0%, #e8f7ff 60%, #c9e8a8 60%, #9fd17a 100%)";

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  stage.appendChild(svg);

  const el = (name, attrs = {}, parent = svg) => {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  };

  // Defs: gradients and shadows
  const defs = el("defs");
  const rg = (id, stops) => {
    const g = el("radialGradient", { id, cx: "40%", cy: "35%", r: "65%" }, defs);
    stops.forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, g));
    return g;
  };
  rg("dogFur", [["0%", "#d9a066"], ["70%", "#a8683a"], ["100%", "#6e4220"]]);
  rg("dogFur2", [["0%", "#f2f0ea"], ["70%", "#c9c4b8"], ["100%", "#8a857a"]]);
  rg("pigSkin", [["0%", "#ffd6dc"], ["70%", "#f2a7b3"], ["100%", "#d9808f"]]);
  rg("cookieG", [["0%", "#e9b872"], ["75%", "#c98d44"], ["100%", "#9a6128"]]);
  const blur = el("filter", { id: "soft", x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
  el("feGaussianBlur", { stdDeviation: "6" }, blur);

  // Ground shadow
  el("ellipse", { cx: 256, cy: 440, rx: 220, ry: 22, fill: "#000", opacity: 0.18, filter: "url(#soft)" });

  // Cookie (large, behind animals, on a plate-like base)
  el("ellipse", { cx: 256, cy: 380, rx: 150, ry: 34, fill: "#7a8a94", opacity: 0.35, filter: "url(#soft)" });
  const cookie = el("g");
  el("ellipse", { cx: 256, cy: 330, rx: 130, ry: 100, fill: "url(#cookieG)", stroke: "#7a4a1c", "stroke-width": 3 }, cookie);
  // Bumpy edge
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const x = 256 + Math.cos(a) * 128;
    const y = 330 + Math.sin(a) * 98;
    el("circle", { cx: x, cy: y, r: 5, fill: "#b77a35" }, cookie);
  }
  // Chocolate chips
  const chips = [[205, 290], [260, 275], [310, 300], [235, 340], [290, 345], [330, 335], [190, 330], [265, 310], [215, 370], [300, 375]];
  chips.forEach(([x, y], i) => {
    el("ellipse", {
      cx: x, cy: y, rx: 9 + (i % 3), ry: 6 + (i % 2) * 2,
      fill: "#3b1f10", transform: `rotate(${i * 37} ${x} ${y})`
    }, cookie);
    el("ellipse", { cx: x - 2, cy: y - 2, rx: 3, ry: 2, fill: "#7a4b2a", opacity: 0.7 }, cookie);
  });

  // Helper for dog
  const dog = (x, y, scale, body, flip) => {
    const g = el("g", { transform: `translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})` });
    // tail
    el("path", { d: "M 80 -40 Q 120 -70 110 -110", stroke: body === "dogFur" ? "#7a4a25" : "#9a958a", "stroke-width": 16, fill: "none", "stroke-linecap": "round" }, g);
    // body
    el("ellipse", { cx: 0, cy: 0, rx: 85, ry: 50, fill: `url(#${body})` }, g);
    // legs
    [[-55, 30], [-25, 35], [30, 35], [60, 30]].forEach(([lx, ly]) =>
      el("rect", { x: lx - 9, y: ly, width: 18, height: 50, rx: 9, fill: body === "dogFur" ? "#7a4a25" : "#b5afa3" }, g));
    // paws
    [[-55, 80], [-25, 85], [30, 85], [60, 80]].forEach(([px, py]) =>
      el("ellipse", { cx: px, cy: py, rx: 12, ry: 7, fill: "#3a2415" }, g));
    // neck & head
    el("ellipse", { cx: -80, cy: -40, rx: 42, ry: 40, fill: `url(#${body})` }, g);
    // ears
    el("ellipse", { cx: -100, cy: -75, rx: 16, ry: 30, fill: body === "dogFur" ? "#4a2a14" : "#8a857a", transform: "rotate(20 -100 -75)" }, g);
    el("ellipse", { cx: -62, cy: -80, rx: 14, ry: 26, fill: body === "dogFur" ? "#4a2a14" : "#8a857a", transform: "rotate(-15 -62 -80)" }, g);
    // snout
    el("ellipse", { cx: -115, cy: -28, rx: 28, ry: 18, fill: body === "dogFur" ? "#e8c9a0" : "#f7f3ea" }, g);
    el("ellipse", { cx: -132, cy: -30, rx: 8, ry: 6, fill: "#1a1a1a" }, g);
    // eyes
    el("circle", { cx: -90, cy: -55, r: 6, fill: "#111" }, g);
    el("circle", { cx: -88, cy: -57, r: 2, fill: "#fff" }, g);
    // tongue
    el("path", { d: "M -110 -18 Q -105 0 -98 -16 Z", fill: "#e75a6b" }, g);
    return g;
  };

  // Back dogs
  dog(150, 240, 0.85, "dogFur2", false);
  dog(370, 250, 0.85, "dogFur", true);

  // Pig in front of cookie
  const pig = el("g", { transform: "translate(256 400) scale(1)" });
  // Body
  el("ellipse", { cx: 0, cy: 0, rx: 95, ry: 62, fill: "url(#pigSkin)" }, pig);
  // Legs
  [[-55, 45], [-20, 50], [20, 50], [55, 45]].forEach(([lx, ly]) =>
    el("rect", { x: lx - 12, y: ly, width: 24, height: 35, rx: 10, fill: "#e08a98" }, pig));
  // Ears
  el("path", { d: "M -60 -50 L -85 -95 L -30 -62 Z", fill: "#e8909e" }, pig);
  el("path", { d: "M 40 -55 L 70 -98 L 85 -45 Z", fill: "#e8909e" }, pig);
  // Head
  el("ellipse", { cx: 0, cy: -20, rx: 70, ry: 60, fill: "url(#pigSkin)" }, pig);
  // Snout
  el("ellipse", { cx: 0, cy: -10, rx: 32, ry: 24, fill: "#f7b8c3", stroke: "#d9808f", "stroke-width": 2 }, pig);
  el("ellipse", { cx: -12, cy: -10, rx: 6, ry: 9, fill: "#b8606f" }, pig);
  el("ellipse", { cx: 12, cy: -10, rx: 6, ry: 9, fill: "#b8606f" }, pig);
  // Eyes
  el("circle", { cx: -28, cy: -35, r: 7, fill: "#fff" }, pig);
  el("circle", { cx: 28, cy: -35, r: 7, fill: "#fff" }, pig);
  el("circle", { cx: -27, cy: -34, r: 4, fill: "#222" }, pig);
  el("circle", { cx: 29, cy: -34, r: 4, fill: "#222" }, pig);
  // Cheeks
  el("ellipse", { cx: -42, cy: -12, rx: 9, ry: 6, fill: "#ff8fa0", opacity: 0.6 }, pig);
  el("ellipse", { cx: 42, cy: -12, rx: 9, ry: 6, fill: "#ff8fa0", opacity: 0.6 }, pig);
  // Curly tail
  el("path", { d: "M 92 0 Q 120 -15 110 10 Q 100 30 120 20", stroke: "#e08a98", "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, pig);

  // Front dog nose resting near cookie edge (small crumb detail)
  el("circle", { cx: 200, cy: 395, r: 4, fill: "#7a4a1c" });
  el("circle", { cx: 318, cy: 388, r: 3, fill: "#7a4a1c" });
}