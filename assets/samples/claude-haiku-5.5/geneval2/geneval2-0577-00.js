async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  const W = 512, H = 512;
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", W);
  svg.setAttribute("height", H);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  stage.appendChild(svg);

  const el = (tag, attrs = {}, parent = svg) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  };

  // ---------- defs ----------
  const defs = el("defs");

  // background
  const bg = el("radialGradient", { id: "bg", cx: "50%", cy: "40%", r: "75%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#f4ecd8" }, bg);
  el("stop", { offset: "60%", "stop-color": "#d9cfb8" }, bg);
  el("stop", { offset: "100%", "stop-color": "#8f8675" }, bg);

  // koala fur gradients
  const furBody = el("radialGradient", { id: "furBody", cx: "42%", cy: "35%", r: "70%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#b07ad6" }, furBody);
  el("stop", { offset: "55%", "stop-color": "#7a3fa6" }, furBody);
  el("stop", { offset: "100%", "stop-color": "#3e1a5c" }, furBody);

  const furLight = el("radialGradient", { id: "furLight", cx: "50%", cy: "40%", r: "60%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#d7b5ec" }, furLight);
  el("stop", { offset: "100%", "stop-color": "#9a5fbd", "stop-opacity": "0.6" }, furLight);

  // stone gradient
  const stone = el("linearGradient", { id: "stone", x1: "0", x2: "1", y1: "0", y2: "0" }, defs);
  el("stop", { offset: "0%", "stop-color": "#5d5a57" }, stone);
  el("stop", { offset: "35%", "stop-color": "#a7a29b" }, stone);
  el("stop", { offset: "60%", "stop-color": "#8c8781" }, stone);
  el("stop", { offset: "100%", "stop-color": "#4a4745" }, stone);

  // brass / clock face
  const face = el("radialGradient", { id: "face", cx: "40%", cy: "35%", r: "70%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#fffaf0" }, face);
  el("stop", { offset: "80%", "stop-color": "#e6dcc2" }, face);
  el("stop", { offset: "100%", "stop-color": "#b8a878" }, face);

  const brass = el("linearGradient", { id: "brass", x1: "0", y1: "0", x2: "1", y2: "1" }, defs);
  el("stop", { offset: "0%", "stop-color": "#f5d77a" }, brass);
  el("stop", { offset: "50%", "stop-color": "#a57a2a" }, brass);
  el("stop", { offset: "100%", "stop-color": "#e9c46a" }, brass);

  // flame
  const flame = el("linearGradient", { id: "flame", x1: "0", y1: "1", x2: "0", y2: "0" }, defs);
  el("stop", { offset: "0%", "stop-color": "#ff7a1a" }, flame);
  el("stop", { offset: "50%", "stop-color": "#ffc83a" }, flame);
  el("stop", { offset: "100%", "stop-color": "#fff6c8" }, flame);

  // filters
  const fur = el("filter", { id: "fur", x: "-10%", y: "-10%", width: "120%", height: "120%" }, defs);
  el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.9", numOctaves: "2", seed: "4", result: "n" }, fur);
  el("feDisplacementMap", { in: "SourceGraphic", in2: "n", scale: "5", xChannelSelector: "R", yChannelSelector: "G" }, fur);

  const stoneTex = el("filter", { id: "stoneTex", x: "0", y: "0", width: "100%", height: "100%" }, defs);
  el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.12", numOctaves: "4", seed: "9", result: "t" }, stoneTex);
  el("feColorMatrix", { in: "t", type: "saturate", values: "0", result: "g" }, stoneTex);
  el("feComposite", { in: "SourceGraphic", in2: "g", operator: "arithmetic", k1: "0.6", k2: "0.5", k3: "0", k4: "0", result: "c" }, stoneTex);
  el("feComposite", { in: "c", in2: "SourceGraphic", operator: "in" }, stoneTex);

  const softShadow = el("filter", { id: "shadow", x: "-30%", y: "-30%", width: "160%", height: "160%" }, defs);
  el("feGaussianBlur", { in: "SourceAlpha", stdDeviation: "6" }, softShadow);
  el("feOffset", { dx: "4", dy: "8", result: "b" }, softShadow);
  el("feComponentTransfer", { in: "b", result: "s" }, softShadow).appendChild(
    Object.assign(document.createElementNS(NS, "feFuncA"), { type: "linear", slope: "0.45" })
  );
  const sm = el("feMerge", {}, softShadow);
  el("feMergeNode", { in: "s" }, sm);
  el("feMergeNode", { in: "SourceGraphic" }, sm);

  const glow = el("filter", { id: "glow", x: "-100%", y: "-100%", width: "300%", height: "300%" }, defs);
  el("feGaussianBlur", { stdDeviation: "5" }, glow);

  const blur = el("filter", { id: "blur", x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
  el("feGaussianBlur", { stdDeviation: "0.6" }, blur);

  svg.appendChild(defs);

  // ---------- background ----------
  el("rect", { x: 0, y: 0, width: W, height: H, fill: "url(#bg)" });

  // ---------- clocks (behind candle) ----------
  function clock(cx, cy, r, rot, hourA, minA) {
    const g = el("g", { filter: "url(#shadow)" });
    // hanging bell / top knobs
    el("rect", { x: cx - r * 0.12, y: cy - r - r * 0.28, width: r * 0.24, height: r * 0.22, rx: 2, fill: "url(#brass)" }, g);
    el("circle", { cx: cx - r * 0.55, cy: cy - r * 0.92, r: r * 0.13, fill: "url(#brass)" }, g);
    el("circle", { cx: cx + r * 0.55, cy: cy - r * 0.92, r: r * 0.13, fill: "url(#brass)" }, g);

    // case ring
    el("circle", { cx, cy, r: r * 1.08, fill: "url(#brass)" }, g);
    el("circle", { cx, cy, r: r * 0.98, fill: "#2a1d10" }, g);
    el("circle", { cx, cy, r: r * 0.9, fill: "url(#face)" }, g);

    // ticks
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + rot;
      const major = i % 3 === 0;
      const r1 = r * (major ? 0.72 : 0.78);
      const r2 = r * 0.86;
      el("line", {
        x1: cx + Math.cos(a) * r1, y1: cy + Math.sin(a) * r1,
        x2: cx + Math.cos(a) * r2, y2: cy + Math.sin(a) * r2,
        stroke: "#2b2118", "stroke-width": major ? r * 0.06 : r * 0.03, "stroke-linecap": "round"
      }, g);
    }

    // hands
    const hx = cx + Math.cos(hourA) * r * 0.42;
    const hy = cy + Math.sin(hourA) * r * 0.42;
    el("line", { x1: cx, y1: cy, x2: hx, y2: hy, stroke: "#1e1510", "stroke-width": r * 0.08, "stroke-linecap": "round" }, g);
    const mx = cx + Math.cos(minA) * r * 0.66;
    const my = cy + Math.sin(minA) * r * 0.66;
    el("line", { x1: cx, y1: cy, x2: mx, y2: my, stroke: "#1e1510", "stroke-width": r * 0.05, "stroke-linecap": "round" }, g);
    el("circle", { cx, cy, r: r * 0.07, fill: "#8a6a2a" }, g);
    return g;
  }

  clock(120, 215, 40, 0.2, 1.1, 4.2);
  clock(218, 176, 48, 1.0, 4.4, 2.0);
  clock(330, 196, 44, 0.5, 2.6, 5.1);
  clock(392, 262, 34, 1.4, 0.3, 3.3);
  clock(262, 250, 30, 2.3, 5.5, 0.9);

  // ---------- koala (purple) ----------
  const koala = el("g", { filter: "url(#fur)" });

  // body
  el("ellipse", { cx: 256, cy: 440, rx: 118, ry: 92, fill: "url(#furBody)" }, koala);
  // arms hugging trunk
  el("ellipse", { cx: 160, cy: 430, rx: 34, ry: 70, transform: "rotate(18 160 430)", fill: "url(#furBody)" }, koala);
  el("ellipse", { cx: 352, cy: 430, rx: 34, ry: 70, transform: "rotate(-18 352 430)", fill: "url(#furBody)" }, koala);
  // paws
  el("ellipse", { cx: 176, cy: 490, rx: 22, ry: 14, fill: "#4a2068" }, koala);
  el("ellipse", { cx: 336, cy: 490, rx: 22, ry: 14, fill: "#4a2068" }, koala);
  // belly
  el("ellipse", { cx: 256, cy: 455, rx: 60, ry: 60, fill: "url(#furLight)", opacity: "0.7" }, koala);

  // ears
  el("circle", { cx: 186, cy: 316, r: 34, fill: "url(#furBody)" }, koala);
  el("circle", { cx: 326, cy: 316, r: 34, fill: "url(#furBody)" }, koala);
  el("circle", { cx: 186, cy: 318, r: 20, fill: "#d9b2ee", opacity: "0.8" }, koala);
  el("circle", { cx: 326, cy: 318, r: 20, fill: "#d9b2ee", opacity: "0.8" }, koala);

  // head
  el("ellipse", { cx: 256, cy: 362, rx: 96, ry: 84, fill: "url(#furBody)" }, koala);
  // face patch
  el("ellipse", { cx: 256, cy: 375, rx: 62, ry: 50, fill: "url(#furLight)" }, koala);

  // nose
  el("ellipse", { cx: 256, cy: 354, rx: 20, ry: 14, fill: "#120812" }, koala);
  el("ellipse", { cx: 251, cy: 350, rx: 6, ry: 3, fill: "#6a5a7a", opacity: "0.8" }, koala);
  // mouth
  el("path", { d: "M256 368 Q246 382 236 374 M256 368 Q266 382 276 374", stroke: "#2a1230", "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, koala);

  // eyes
  el("ellipse", { cx: 224, cy: 336, rx: 9, ry: 11, fill: "#120812" }, koala);
  el("ellipse", { cx: 288, cy: 336, rx: 9, ry: 11, fill: "#120812" }, koala);
  el("circle", { cx: 227, cy: 332, r: 3, fill: "#ffffff" }, koala);
  el("circle", { cx: 291, cy: 332, r: 3, fill: "#ffffff" }, koala);

  // fur strokes for realism
  for (let i = 0; i < 40; i++) {
    const x = 180 + Math.random() * 152;
    const y = 300 + Math.random() * 190;
    const a = Math.random() * 40 - 20;
    el("path", {
      d: `M${x} ${y} q 4 8 ${Math.random() * 4 - 2} ${10 + Math.random() * 6}`,
      stroke: "#c596e6", "stroke-width": 1, fill: "none", opacity: "0.25",
      transform: `rotate(${a} ${x} ${y})`
    }, koala);
  }

  // ---------- stone candle (on koala head) ----------
  const candle = el("g", { filter: "url(#shadow)" });

  // base plinth sitting on head
  el("ellipse", { cx: 256, cy: 288, rx: 36, ry: 8, fill: "#3d3b39" }, candle);
  el("path", {
    d: "M222 288 Q220 232 226 176 L286 176 Q292 232 290 288 Z",
    fill: "url(#stone)"
  }, candle);
  // stone texture overlay
  el("path", {
    d: "M222 288 Q220 232 226 176 L286 176 Q292 232 290 288 Z",
    fill: "#999", filter: "url(#stoneTex)", opacity: "0.55"
  }, candle);
  // chipped ring details
  el("ellipse", { cx: 256, cy: 240, rx: 34, ry: 3, fill: "none", stroke: "#3a3835", "stroke-width": 1.5, opacity: "0.6" }, candle);
  el("ellipse", { cx: 256, cy: 200, rx: 33, ry: 3, fill: "none", stroke: "#3a3835", "stroke-width": 1.5, opacity: "0.6" }, candle);
  // top rim
  el("ellipse", { cx: 256, cy: 176, rx: 30, ry: 7, fill: "#b9b4ac" }, candle);
  el("ellipse", { cx: 256, cy: 175, rx: 22, ry: 4, fill: "#e4dfd6" }, candle);

  // wick
  el("line", { x1: 256, y1: 176, x2: 256, y2: 166, stroke: "#1a1a1a", "stroke-width": 2.5, "stroke-linecap": "round" }, candle);

  // flame
  const flameG = el("g");
  el("ellipse", { cx: 256, cy: 150, rx: 22, ry: 30, fill: "#ffb040", opacity: "0.55", filter: "url(#glow)" }, flameG);
  el("path", {
    d: "M256 118 C270 134 274 146 270 158 C267 168 245 168 242 158 C238 146 244 134 256 118 Z",
    fill: "url(#flame)"
  }, flameG);
  el("path", {
    d: "M256 140 C262 148 262 156 259 162 C257 166 252 166 252 162 C250 154 252 148 256 140 Z",
    fill: "#fffbe6", opacity: "0.9"
  }, flameG);

  return stage;
}