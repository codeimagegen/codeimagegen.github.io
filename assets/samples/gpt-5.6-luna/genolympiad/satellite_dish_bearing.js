async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#b9d5e6;";
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("aria-label", "Berlin rooftop with satellite dish aimed south");
  stage.appendChild(svg);

  const add = (tag, attrs, parent = svg) => {
    const e = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v);
    parent.appendChild(e);
    return e;
  };

  const defs = add("defs");
  const grad = (id, x1, y1, x2, y2, stops) => {
    const g = add("linearGradient", { id, x1, y1, x2, y2 });
    stops.forEach(s => add("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] ?? 1 }, g));
    return g;
  };
  grad("sky", "0", "0", "0", "1", [["0", "#7ba5c4"], [".52", "#c5dce7"], ["1", "#edf0e9"]]);
  grad("roof", "0", "0", "1", "1", [["0", "#6f7475"], [".45", "#4d5152"], ["1", "#292d2d"]]);
  grad("dish", "0", "0", ".8", "1", [["0", "#e9edf0"], [".35", "#a9b4b9"], [".72", "#69747a"], ["1", "#353e42"]]);
  grad("dishRim", "0", "0", "1", "1", [["0", "#dfe5e7"], [".5", "#79858a"], ["1", "#252d30"]]);
  grad("metal", "0", "0", "1", "1", [["0", "#f2f4f4"], [".45", "#9ba5a8"], ["1", "#394246"]]);
  const shadow = add("filter", { id: "shadow", x: "-30%", y: "-30%", width: "160%", height: "180%" });
  add("feGaussianBlur", { in: "SourceAlpha", stdDeviation: "7", result: "blur" }, shadow);
  add("feOffset", { in: "blur", dx: "3", dy: "8", result: "off" }, shadow);
  add("feComponentTransfer", {}, shadow).appendChild(document.createElementNS(ns, "feFuncA"));
  const merge = add("feMerge", {}, shadow);
  add("feMergeNode", { in: "off" }, merge);
  add("feMergeNode", { in: "SourceGraphic" }, merge);
  const arrow = add("marker", { id: "arrow", markerWidth: "8", markerHeight: "8", refX: "6", refY: "3", orient: "auto", markerUnits: "strokeWidth" });
  add("path", { d: "M0,0 L6,3 L0,6 Z", fill: "#d44d37" }, arrow);

  add("rect", { width: 512, height: 512, fill: "url(#sky)" });
  add("circle", { cx: 424, cy: 75, r: 34, fill: "#f9e5ae", opacity: ".28" });
  add("path", { d: "M0 176 Q75 151 145 174 T286 169 T430 160 T512 174 L512 225 L0 225Z", fill: "#f5f7f5", opacity: ".58" });
  add("path", { d: "M0 205 Q90 182 170 205 T328 198 T512 201 L512 260 L0 260Z", fill: "#dbe6e9", opacity: ".45" });

  add("polygon", { points: "0,232 512,207 512,512 0,512", fill: "url(#roof)" });
  add("polygon", { points: "0,232 512,207 512,219 0,246", fill: "#a7acad", opacity: ".5" });
  add("line", { x1: 0, y1: 246, x2: 512, y2: 219, stroke: "#252929", "stroke-width": 3, opacity: ".8" });
  for (let i = 0; i < 11; i++) {
    const x = -40 + i * 62;
    add("line", { x1: x, y1: 255 - i * 2.5, x2: x + 92, y2: 512, stroke: "#161b1b", "stroke-width": 1.2, opacity: ".35" });
  }
  for (let i = 0; i < 9; i++) {
    const y = 277 + i * 30;
    add("line", { x1: 0, y1: y, x2: 512, y2: y - 27, stroke: "#9da1a0", "stroke-width": 1, opacity: ".16" });
  }

  // rooftop skylight
  add("polygon", { points: "42,300 158,289 174,348 54,363", fill: "#222829", stroke: "#a4abad", "stroke-width": 4 });
  add("polygon", { points: "53,304 149,295 161,339 62,351", fill: "#8fb7c3", opacity: ".65" });
  add("line", { x1: 52, y1: 327, x2: 158, y2: 316, stroke: "#d8e8e8", "stroke-width": 2, opacity: ".6" });

  // dish shadow and mounting foot
  add("ellipse", { cx: 331, cy: 431, rx: 90, ry: 27, fill: "#101414", opacity: ".5", filter: "url(#shadow)" });
  add("polygon", { points: "319,382 357,378 374,433 301,439", fill: "#22282a", stroke: "#111516", "stroke-width": 2 });
  add("ellipse", { cx: 337, cy: 431, rx: 42, ry: 10, fill: "url(#metal)", stroke: "#171c1d", "stroke-width": 3 });
  add("rect", { x: 326, y: 350, width: 20, height: 82, rx: 8, fill: "url(#metal)", stroke: "#171c1d", "stroke-width": 3 });

  // dish bowl, opening angled toward lower-left / south
  add("path", { d: "M255 263 C282 235 337 234 375 267 C399 288 401 325 380 348 C350 381 292 370 263 337 C245 317 242 283 255 263Z", fill: "url(#dish)", stroke: "#252d30", "stroke-width": 4, filter: "url(#shadow)" });
  add("path", { d: "M263 267 C289 248 335 251 367 274 C382 285 389 302 386 315 C380 338 355 351 329 345 C298 338 271 319 261 294 C257 284 258 274 263 267Z", fill: "#c4cdd0", opacity: ".42" });
  add("path", { d: "M257 267 C275 248 313 240 350 252", fill: "none", stroke: "#f4f6f6", "stroke-width": 4, opacity: ".75" });
  add("path", { d: "M267 289 Q310 315 376 314", fill: "none", stroke: "#59666b", "stroke-width": 2, opacity: ".65" });
  add("path", { d: "M278 335 Q319 356 365 339", fill: "none", stroke: "#313b3e", "stroke-width": 3, opacity: ".8" });

  // feed arm and LNB
  add("path", { d: "M303 275 L321 223 L335 226 L318 281", fill: "url(#metal)", stroke: "#202729", "stroke-width": 3 });
  add("ellipse", { cx: 327, cy: 220, rx: 16, ry: 9, fill: "#e0e5e5", stroke: "#252c2e", "stroke-width": 3 });
  add("rect", { x: 331, y: 214, width: 23, height: 12, rx: 5, fill: "#495458", transform: "rotate(12 331 214)" });

  // aim arrow toward south
  add("path", { d: "M291 355 Q272 381 264 414", fill: "none", stroke: "#b83e31", "stroke-width": 4, "marker-end": "url(#arrow)" });
  add("circle", { cx: 291, cy: 355, r: 4, fill: "#e0694b" });

  // compass rose
  const cx = 126, cy = 429;
  add("circle", { cx, cy, r: 57, fill: "#1c2526", opacity: ".65", stroke: "#d9e0df", "stroke-width": 2 });
  add("circle", { cx, cy, r: 49, fill: "#344143", opacity: ".8", stroke: "#9da9aa", "stroke-width": 1 });
  const pts = (a, r) => [cx + Math.sin(a) * r, cy - Math.cos(a) * r];
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const p1 = pts(a, 43), p2 = pts(a + Math.PI / 8, 7), p3 = pts(a + Math.PI, 43), p4 = pts(a - Math.PI / 8, 7);
    add("polygon", { points: `${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]} ${p4[0]},${p4[1]}`, fill: i % 2 ? "#b8c5c6" : "#e8eeee", opacity: ".86" });
  }
  add("circle", { cx, cy, r: 6, fill: "#d54d3d", stroke: "#f4d5c9", "stroke-width": 2 });
  const labels = [["N", 0], ["NE", 1], ["E", 2], ["SE", 3], ["S", 4], ["SW", 5], ["W", 6], ["NW", 7]];
  labels.forEach(([t, i]) => {
    const a = i * Math.PI / 4, p = pts(a, 67);
    const text = add("text", { x: p[0], y: p[1] + 4, fill: "#f4f7f6", "font-family": "Arial,sans-serif", "font-size": t.length > 1 ? 10 : 12, "font-weight": "700", "text-anchor": "middle", "letter-spacing": ".5" });
    text.textContent = t;
  });

  // subtle equipment cable
  add("path", { d: "M335 224 C350 212 360 206 369 205 C380 203 386 211 380 219 C373 227 358 224 351 238", fill: "none", stroke: "#171c1d", "stroke-width": 3 });
}