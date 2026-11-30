async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  stage.innerHTML = "";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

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

  // Defs: gradients and filters
  const defs = el("defs");
  const bg = el("linearGradient", { id: "bg", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  el("stop", { offset: "0", "stop-color": "#0b0c1e" }, bg);
  el("stop", { offset: "0.6", "stop-color": "#1d1030" }, bg);
  el("stop", { offset: "1", "stop-color": "#050308" }, bg);

  const beam = el("linearGradient", { id: "beam", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  el("stop", { offset: "0", "stop-color": "#ffd9a0", "stop-opacity": "0.55" }, beam);
  el("stop", { offset: "1", "stop-color": "#ffd9a0", "stop-opacity": "0" }, beam);

  const floor = el("linearGradient", { id: "floor", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  el("stop", { offset: "0", "stop-color": "#5a3520" }, floor);
  el("stop", { offset: "1", "stop-color": "#2a170c" }, floor);

  const blur = el("filter", { id: "blur" }, defs);
  el("feGaussianBlur", { stdDeviation: "6" }, blur);

  // Background
  el("rect", { x: 0, y: 0, width: 512, height: 512, fill: "url(#bg)" });

  // Backdrop truss and banner
  el("rect", { x: 0, y: 60, width: 512, height: 6, fill: "#333" });
  for (let i = 0; i < 8; i++) {
    el("circle", { cx: 60 + i * 60, cy: 66, r: 7, fill: "#222" });
  }

  // Stage lights and beams
  const beams = [
    { x: 120, tx: 180, c: "#ff7a59" },
    { x: 250, tx: 230, c: "#ffd9a0" },
    { x: 390, tx: 330, c: "#6fa8ff" }
  ];
  beams.forEach(b => {
    el("polygon", {
      points: `${b.x - 6},70 ${b.x + 6},70 ${b.tx + 90},390 ${b.tx - 90},390`,
      fill: b.c,
      opacity: "0.18",
      filter: "url(#blur)"
    });
    el("circle", { cx: b.x, cy: 72, r: 6, fill: b.c });
  });

  // Haze
  el("ellipse", { cx: 256, cy: 300, rx: 260, ry: 90, fill: "#ffffff", opacity: "0.04", filter: "url(#blur)" });

  // Back drummer riser
  el("rect", { x: 300, y: 300, width: 180, height: 20, fill: "#2b1a10" });

  // Drum kit (behind drummer)
  el("ellipse", { cx: 370, cy: 268, rx: 36, ry: 12, fill: "#8b1e2d" }); // bass drum shell
  el("rect", { x: 334, y: 268, width: 72, height: 36, fill: "#8b1e2d" });
  el("ellipse", { cx: 370, cy: 304, rx: 36, ry: 8, fill: "#6e1622" });
  el("ellipse", { cx: 318, cy: 246, rx: 22, ry: 6, fill: "#e8d9a8" }); // hi-hat
  el("line", { x1: 318, y1: 252, x2: 318, y2: 300, stroke: "#aaa", "stroke-width": 2 });
  el("ellipse", { cx: 408, cy: 240, rx: 24, ry: 7, fill: "#e8d9a8" }); // crash
  el("line", { x1: 408, y1: 247, x2: 408, y2: 300, stroke: "#aaa", "stroke-width": 2 });
  el("line", { x1: 392, y1: 232, x2: 430, y2: 255, stroke: "#ccc", "stroke-width": 2 });

  // Drummer silhouette
  const drummer = el("g", { fill: "#0c0810" });
  el("circle", { cx: 372, cy: 210, r: 13 }, drummer);            // head
  el("path", { d: "M356 228 Q372 220 390 228 L396 290 L350 290 Z" }, drummer); // torso
  el("path", { d: "M356 236 Q340 252 350 268 L366 262 Z" }, drummer); // left arm
  el("path", { d: "M390 236 Q412 240 404 262 L390 258 Z" }, drummer); // right arm
  el("path", { d: "M352 288 L392 288 L400 300 L345 300 Z" }, drummer); // seat/legs
  // Drumsticks motion
  el("line", { x1: 340, y1: 255, x2: 326, y2: 240, stroke: "#ddd", "stroke-width": 2, opacity: "0.7" });
  el("line", { x1: 412, y1: 255, x2: 436, y2: 232, stroke: "#ddd", "stroke-width": 2, opacity: "0.7" });

  // Front stage platform
  el("polygon", { points: "0,380 512,380 512,512 0,512", fill: "url(#floor)" });
  el("line", { x1: 0, y1: 380, x2: 512, y2: 380, stroke: "#8a5a36", "stroke-width": 3 });

  // Performer (centre)
  const singer = el("g", { fill: "#0c0810" });

  // Legs
  el("path", { d: "M222 300 L214 382 L226 382 L238 306 Z" }, singer);
  el("path", { d: "M244 300 L256 382 L268 380 L258 300 Z" }, singer);
  // Boots
  el("ellipse", { cx: 220, cy: 384, rx: 9, ry: 4 }, singer);
  el("ellipse", { cx: 262, cy: 384, rx: 9, ry: 4 }, singer);

  // Torso (leaning forward with passion)
  el("path", { d: "M200 178 Q228 166 256 180 L262 300 L208 302 Z" }, singer);

  // Head tilted back mid-song
  el("ellipse", { cx: 232, cy: 156, rx: 15, ry: 17, transform: "rotate(-12 232 156)" }, singer);
  // Hair
  el("path", { d: "M216 150 Q220 128 240 130 Q252 138 248 152 Q238 142 222 156 Z" }, singer);
  // Open mouth singing
  el("ellipse", { cx: 236, cy: 166, rx: 4, ry: 5, fill: "#3a0a12" }, singer);
  // Closed eyes (passion)
  el("path", { d: "M222 152 Q226 149 230 152", stroke: "#0c0810", "stroke-width": 2, fill: "none" }, singer);
  el("path", { d: "M236 151 Q240 148 244 151", stroke: "#0c0810", "stroke-width": 2, fill: "none" }, singer);

  // Strumming arm (right side, across guitar body)
  el("path", { d: "M250 190 Q262 226 252 248 L244 240 Q252 220 240 196 Z" }, singer);
  // Fretting arm (extended up neck)
  el("path", { d: "M204 196 Q236 190 290 170 L294 180 Q240 204 210 212 Z" }, singer);
  // Hand on neck
  el("ellipse", { cx: 296, cy: 172, rx: 6, ry: 5 }, singer);

  // Acoustic guitar
  const guitar = el("g", { transform: "rotate(-22 250 240)" });
  el("ellipse", { cx: 246, cy: 244, rx: 30, ry: 36, fill: "#c98a4b", stroke: "#5e3a1c", "stroke-width": 2 }, guitar);
  el("ellipse", { cx: 246, cy: 240, rx: 11, ry: 11, fill: "#2a1608" }, guitar); // sound hole
  el("rect", { x: 244, y: 200, width: 6, height: 62, fill: "#4a2a12" }, guitar); // neck
  el("rect", { x: 240, y: 180, width: 14, height: 22, fill: "#2a1608" }, guitar); // headstock
  el("rect", { x: 236, y: 268, width: 20, height: 8, fill: "#1a0e05" }, guitar); // bridge
  el("line", { x1: 246, y1: 200, x2: 246, y2: 280, stroke: "#e8e0c8", "stroke-width": 0.8 }, guitar);
  el("rect", { x: 225, y: 208, width: 40, height: 4, fill: "#ddd", opacity: "0.3" }, guitar);
  el("rect", { x: 225, y: 230, width: 40, height: 4, fill: "#ddd", opacity: "0.3" }, guitar);
  el("rect", { x: 225, y: 252, width: 40, height: 4, fill: "#ddd", opacity: "0.3" }, guitar);
  guitar.setAttribute("transform", "rotate(-22 250 240)");

  // Strum motion lines
  for (let i = 0; i < 4; i++) {
    el("path", {
      d: `M${262 + i * 5} ${226 + i * 4} q6 6 2 14`,
      stroke: "#ffe6b0", "stroke-width": 1.5, fill: "none", opacity: "0.6"
    });
  }

  // Microphone stand and mic
  el("line", { x1: 280, y1: 380, x2: 276, y2: 170, stroke: "#777", "stroke-width": 2 });
  el("line", { x1: 268, y1: 380, x2: 290, y2: 380, stroke: "#777", "stroke-width": 3 });
  el("circle", { cx: 276, cy: 166, r: 5, fill: "#bbb" });
  el("rect", { x: 274, y: 162, width: 4, height: 10, fill: "#444" });

  // Sound waves from performer
  [0, 1, 2].forEach(i => {
    el("path", {
      d: `M${248 + i * 10} ${150 - i * 4} q${8 + i * 4} -6 0 -12`,
      stroke: "#ffd9a0", "stroke-width": 1.5, fill: "none", opacity: 0.4 - i * 0.1
    });
  });

  // Crowd silhouettes in foreground
  const crowd = el("g", { fill: "#07040a" });
  for (let x = -10; x < 530; x += 34) {
    const y = 470 + Math.sin(x) * 6;
    el("circle", { cx: x + 10, cy: y, r: 11 }, crowd);
    el("path", { d: `M${x - 2} ${y + 10} q12 -6 24 0 L${x + 26} 512 L${x - 4} 512 Z` }, crowd);
    if ((x / 34) % 3 === 0) {
      el("line", { x1: x + 20, y1: y + 2, x2: x + 26, y2: y - 22, stroke: "#07040a", "stroke-width": 5, "stroke-linecap": "round" }, crowd);
    }
  }

  // Light flare on performer
  el("circle", { cx: 240, cy: 200, r: 60, fill: "#ffd9a0", opacity: "0.08", filter: "url(#blur)" });

  return svg;
}