async function render(stage) {
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#2e5d2b";
  stage.style.fontFamily = "sans-serif";

  // ---- Blurred green foliage backdrop ----
  const bg = document.createElement("canvas");
  bg.width = 512; bg.height = 512;
  stage.appendChild(bg);
  const bx = bg.getContext("2d");

  // base gradient of greens
  const g = bx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#1e4a1c");
  g.addColorStop(0.5, "#2f6b2a");
  g.addColorStop(1, "#173a15");
  bx.fillStyle = g;
  bx.fillRect(0, 0, 512, 512);

  // dappled light blobs
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * 512, y = Math.random() * 512;
    const r = 20 + Math.random() * 70;
    const grd = bx.createRadialGradient(x, y, 0, x, y, r);
    const c = Math.random() > 0.5 ? "rgba(120,180,90," : "rgba(20,60,20,";
    grd.addColorStop(0, c + (0.15 + Math.random() * 0.2) + ")");
    grd.addColorStop(1, c + "0)");
    bx.fillStyle = grd;
    bx.beginPath(); bx.arc(x, y, r, 0, Math.PI * 2); bx.fill();
  }

  // leaf shapes in the background
  function leaf(x, y, len, ang, col) {
    bx.save();
    bx.translate(x, y); bx.rotate(ang);
    bx.fillStyle = col;
    bx.beginPath();
    bx.moveTo(0, 0);
    bx.quadraticCurveTo(len * 0.5, -len * 0.28, len, 0);
    bx.quadraticCurveTo(len * 0.5, len * 0.28, 0, 0);
    bx.fill();
    // midrib
    bx.strokeStyle = "rgba(0,0,0,0.15)";
    bx.lineWidth = 1.5;
    bx.beginPath(); bx.moveTo(0, 0); bx.lineTo(len, 0); bx.stroke();
    bx.restore();
  }
  for (let i = 0; i < 26; i++) {
    leaf(
      Math.random() * 512, Math.random() * 512,
      40 + Math.random() * 90,
      Math.random() * Math.PI * 2,
      ["#3a7a33", "#275c24", "#4c8f3e"][i % 3]
    );
  }

  // blurred bokeh blooms in the distance
  const blooms = [[70, 90, "#e8b93c"], [430, 110, "#d9534f"], [460, 380, "#e86fa0"], [60, 420, "#f0d060"]];
  for (const [x, y, c] of blooms) {
    for (let i = 0; i < 9; i++) {
      bx.fillStyle = c;
      bx.globalAlpha = 0.7;
      const a = (i / 9) * Math.PI * 2;
      bx.beginPath();
      bx.ellipse(x + Math.cos(a) * 16, y + Math.sin(a) * 16, 11, 7, a, 0, Math.PI * 2);
      bx.fill();
    }
    bx.globalAlpha = 0.85;
    bx.fillStyle = "#a8681a";
    bx.beginPath(); bx.arc(x, y, 6, 0, Math.PI * 2); bx.fill();
    bx.globalAlpha = 1;
  }
  bg.style.filter = "blur(7px)";
  bg.style.position = "absolute";
  bg.style.inset = "0";
  bg.style.transform = "scale(1.06)"; // avoid blur edge vignette

  // ---- Foreground: sharp yellow flower ----
  const fg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  fg.setAttribute("width", 512);
  fg.setAttribute("height", 512);
  fg.setAttribute("viewBox", "0 0 512 512");
  fg.style.position = "absolute";
  fg.style.inset = "0";
  stage.appendChild(fg);

  const NS = "http://www.w3.org/2000/svg";
  const add = (tag, attrs, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    (parent || fg).appendChild(el);
    return el;
  };

  // Stem
  add("path", {
    d: "M276 512 C 268 440, 282 390, 262 330",
    stroke: "#3d6b2e", "stroke-width": 10, fill: "none",
    "stroke-linecap": "round"
  });
  // Leaves on stem
  const leafG = add("g", {});
  add("path", { d: "M272 420 C 220 400, 190 430, 200 455 C 235 465, 265 445, 272 420 Z", fill: "#4a8a3a" }, leafG);
  add("path", { d: "M212 428 Q 240 440, 266 424", stroke: "#2f5c26", "stroke-width": 2, fill: "none" }, leafG);
  add("path", { d: "M272 460 C 320 445, 348 470, 338 492 C 305 500, 278 482, 272 460 Z", fill: "#427a34" }, leafG);
  add("path", { d: "M332 478 Q 305 486, 276 468", stroke: "#2f5c26", "stroke-width": 2, fill: "none" }, leafG);

  // Flower head center: 262,300
  const CX = 262, CY = 292;

  // Petals — two layered rings
  const defs = add("defs", {});
  const petGrad = add("radialGradient", { id: "petG", cx: "0.5", cy: "0.9", r: "1" }, defs);
  add("stop", { offset: "0", "stop-color": "#f7d21a" }, petGrad);
  add("stop", { offset: "0.6", "stop-color": "#f5c518" }, petGrad);
  add("stop", { offset: "1", "stop-color": "#e0a610" }, petGrad);

  function petal(cx, cy, ang, len, w, fill, op) {
    const g = add("g", { transform: `translate(${cx},${cy}) rotate(${ang})` });
    add("path", {
      d: `M0 0 C ${-w} ${len * 0.3}, ${-w * 0.85} ${len * 0.75}, 0 ${len} C ${w * 0.85} ${len * 0.75}, ${w} ${len * 0.3}, 0 0 Z`,
      fill: fill, opacity: op
    }, g);
    add("path", {
      d: `M0 6 L 0 ${len - 8}`, stroke: "rgba(160,110,0,0.5)", "stroke-width": 1.4, fill: "none"
    }, g);
    return g;
  }
  // back ring
  for (let i = 0; i < 14; i++) petal(CX, CY, (i / 14) * 360 + 12, 92, 20, "url(#petG)", 1);
  // front ring
  for (let i = 0; i < 13; i++) petal(CX, CY, (i / 13) * 360, 78, 22, "url(#petG)", 1);

  // Flower center disc
  const discG = add("g", {});
  add("circle", { cx: CX, cy: CY, r: 26, fill: "#8a5a12" }, discG);
  const discGrad = add("radialGradient", { id: "discG" }, defs);
  add("stop", { offset: "0", "stop-color": "#7a4a0e" }, discGrad);
  add("stop", { offset: "1", "stop-color": "#9c6a1a" }, discGrad);
  add("circle", { cx: CX, cy: CY, r: 26, fill: "url(#discG)" }, discG);
  // seeds
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * 22;
    add("circle", {
      cx: CX + Math.cos(a) * r, cy: CY + Math.sin(a) * r,
      r: 1.6 + Math.random(), fill: Math.random() > 0.5 ? "#5c380a" : "#c08c2e"
    }, discG);
  }

  // ---- Butterfly (black swallowtail) perched on flower ----
  const bf = add("g", { transform: "translate(262,268) rotate(-8)" });

  // Left hindwing (behind body)
  const hindL = add("g", {}, bf);
  add("path", {
    d: "M0 0 C -38 14, -74 30, -88 62 C -96 84, -78 96, -56 88 C -34 80, -12 58, -4 34 Z",
    fill: "#0c0c14"
  }, hindL);
  // blue band on hindwing
  add("path", {
    d: "M-14 34 C -34 56, -56 70, -74 76 C -64 86, -42 82, -24 64 C -16 54, -12 44, -14 34 Z",
    fill: "#2a63c9", opacity: 0.9
  }, hindL);
  add("path", {
    d: "M-16 40 C -34 58, -52 68, -66 73 C -60 78, -44 76, -30 64 Z",
    fill: "#4a86e8", opacity: 0.6
  }, hindL);
  // marginal white dots
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    add("circle", {
      cx: -12 - t * 60, cy: 30 - t * 4 + Math.sin(t * 3) * 6,
      r: 3 - t, fill: "#e8e8f0"
    }, hindL);
  }
  // swallowtail spur
  add("path", {
    d: "M-56 88 C -60 102, -58 112, -50 118 C -46 110, -48 98, -46 90 Z",
    fill: "#0c0c14"
  }, hindL);
  // orange/red spot near tail
  add("circle", { cx: -52, cy: 84, r: 4, fill: "#d4581e" }, hindL);
  add("circle", { cx: -45, cy: 90, r: 2.5, fill: "#e8b23a" }, hindL);

  // Right hindwing (mirrored)
  const hindR = add("g", {}, bf);
  add("path", {
    d: "M0 0 C 38 14, 74 30, 88 62 C 96 84, 78 96, 56 88 C 34 80, 12 58, 4 34 Z",
    fill: "#0c0c14"
  }, hindR);
  add("path", {
    d: "M14 34 C 34 56, 56 70, 74 76 C 64 86, 42 82, 24 64 C 16 54, 12 44, 14 34 Z",
    fill: "#2a63c9", opacity: 0.9
  }, hindR);
  add("path", {
    d: "M16 40 C 34 58, 52 68, 66 73 C 60 78, 44 76, 30 64 Z",
    fill: "#4a86e8", opacity: 0.6
  }, hindR);
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    add("circle", {
      cx: 12 + t * 60, cy: 30 - t * 4 + Math.sin(t * 3) * 6,
      r: 3 - t, fill: "#e8e8f0"
    }, hindR);
  }
  add("path", {
    d: "M56 88 C 60 102, 58 112, 50 118 C 46 110, 48 98, 46 90 Z",
    fill: "#0c0c14"
  }, hindR);
  add("circle", { cx: 52, cy: 84, r: 4, fill: "#d4581e" }, hindR);
  add("circle", { cx: 45, cy: 90, r: 2.5, fill: "#e8b23a" }, hindR);

  // Left forewing
  const foreL = add("g", {}, bf);
  add("path", {
    d: "M-2 -4 C -30 -40, -70 -78, -96 -74 C -112 -70, -110 -44, -96 -20 C -78 8, -40 18, -8 14 Z",
    fill: "#10101a"
  }, foreL);
  // white/yellow spots along edge
  const spotsL = [
    [-92, -62, 3.5], [-80, -66, 3], [-68, -62, 3.5], [-56, -52, 3],
    [-46, -42, 3.5], [-38, -32, 3], [-30, -22, 3.5], [-22, -14, 3]
  ];
  for (const [x, y, r] of spotsL) add("circle", { cx: x, cy: y, r, fill: "#f0f0f5" }, foreL);
  // submarginal band
  add("path", {
    d: "M-88 -48 C -74 -30, -50 -14, -20 -8 C -28 -18, -46 -32, -64 -46 Z",
    fill: "#f0f0f5", opacity: 0.85
  }, foreL);
  // blue shimmer near inner area
  add("path", {
    d: "M-58 -44 C -44 -30, -30 -20, -16 -12 C -22 -24, -38 -40, -50 -50 Z",
    fill: "#3568c8", opacity: 0.55
  }, foreL);
  add("path", {
    d: "M-10 -10 C -18 -4, -14 4, -4 6 C -8 0, -6 -6, -10 -10 Z",
    fill: "#f0f0f5", opacity: 0.7
  }, foreL);

  // Right forewing
  const foreR = add("g", {}, bf);
  add("path", {
    d: "M2 -4 C 30 -40, 70 -78, 96 -74 C 112 -70, 110 -44, 96 -20 C 78 8, 40 18, 8 14 Z",
    fill: "#10101a"
  }, foreR);
  const spotsR = [
    [92, -62, 3.5], [80, -66, 3], [68, -62, 3.5], [56, -52, 3],
    [46, -42, 3.5], [38, -32, 3], [30, -22, 3.5], [22, -14, 3]
  ];
  for (const [x, y, r] of spotsR) add("circle", { cx: x, cy: y, r, fill: "#f0f0f5" }, foreR);
  add("path", {
    d: "M88 -48 C 74 -30, 50 -14, 20 -8 C 28 -18, 46 -32, 64 -46 Z",
    fill: "#f0f0f5", opacity: 0.85
  }, foreR);
  add("path", {
    d: "M58 -44 C 44 -30, 30 -20, 16 -12 C 22 -24, 38 -40, 50 -50 Z",
    fill: "#3568c8", opacity: 0.55
  }, foreR);
  add("path", {
    d: "M10 -10 C 18 -4, 14 4, 4 6 C 8 0, 6 -6, 10 -10 Z",
    fill: "#f0f0f5", opacity: 0.7
  }, foreR);

  // Body
  const bodyG = add("g", {}, bf);
  const bodyGrad = add("linearGradient", { id: "bodG", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  add("stop", { offset: "0", "stop-color": "#2a2a36" }, bodyGrad);
  add("stop", { offset: "1", "stop-color": "#08080e" }, bodyGrad);
  add("ellipse", { cx: 0, cy: 0, rx: 6, ry: 34, fill: "url(#bodG)" }, bodyG);
  // white side dots
  for (let i = -3; i <= 3; i++) {
    add("circle", { cx: -4, cy: i * 7, r: 1.6, fill: "#d8d8e2" }, bodyG);
    add("circle", { cx: 4, cy: i * 7, r: 1.6, fill: "#d8d8e2" }, bodyG);
  }
  // Head
  add("circle", { cx: 0, cy: -38, r: 6, fill: "#10101a" }, bodyG);
  add("circle", { cx: -2.5, cy: -39, r: 1.4, fill: "#e8e8f0" }, bodyG);
  add("circle", { cx: 2.5, cy: -39, r: 1.4, fill: "#e8e8f0" }, bodyG);
  // Antennae
  add("path", { d: "M-3 -42 C -8 -52, -14 -58, -20 -60", stroke: "#0a0a10", "stroke-width": 1.6, fill: "none" }, bodyG);
  add("path", { d: "M3 -42 C 8 -52, 14 -58, 20 -60", stroke: "#0a0a10", "stroke-width": 1.6, fill: "none" }, bodyG);
  add("circle", { cx: -20, cy: -60, r: 2, fill: "#0a0a10" }, bodyG);
  add("circle", { cx: 20, cy: -60, r: 2, fill: "#0a0a10" }, bodyG);
  // legs touching flower
  add("path", { d: "M-4 28 C -10 36, -16 40, -22 42", stroke: "#0a0a10", "stroke-width": 1.5, fill: "none" }, bodyG);
  add("path", { d: "M4 28 C 10 36, 16 40, 22 42", stroke: "#0a0a10", "stroke-width": 1.5, fill: "none" }, bodyG);
  add("path", { d: "M0 30 C 0 38, -2 42, -3 44", stroke: "#0a0a10", "stroke-width": 1.5, fill: "none" }, bodyG);

  // Wing subtle shading overlay
  const shade = add("g", { opacity: 0.25, "pointer-events": "none" });
  add("ellipse", { cx: 200, cy: 220, rx: 110, ry: 80, fill: "url(#none)" }, shade);

  // Foreground foreground leaves at bottom corners for depth
  add("path", { d: "M0 512 C 40 440, 110 430, 130 470 C 100 505, 40 512, 0 512 Z", fill: "#2c5a26" });
  add("path", { d: "M512 512 C 470 450, 400 440, 385 480 C 420 508, 470 512, 512 512 Z", fill: "#26511f" });
}