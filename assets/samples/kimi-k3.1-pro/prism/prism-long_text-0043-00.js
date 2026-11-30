async function render(stage) {
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#dbe8ec";
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.style.display = "block";
  stage.replaceChildren(svg);

  function E(tag, attrs = {}, parent = svg) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== null && v !== undefined) n.setAttribute(k, v);
    }
    parent.appendChild(n);
    return n;
  }
  function G(attrs = {}, parent = svg) { return E("g", attrs, parent); }
  function R(x, y, w, h, fill, attrs = {}, parent = svg) {
    return E("rect", { x, y, width: w, height: h, fill, ...attrs }, parent);
  }
  function P(d, fill, attrs = {}, parent = svg) {
    return E("path", { d, fill, ...attrs }, parent);
  }
  function L(x1, y1, x2, y2, stroke, width = 1, attrs = {}, parent = svg) {
    return E("line", { x1, y1, x2, y2, stroke, "stroke-width": width, ...attrs }, parent);
  }
  function C(cx, cy, r, fill, attrs = {}, parent = svg) {
    return E("circle", { cx, cy, r, fill, ...attrs }, parent);
  }
  function El(cx, cy, rx, ry, fill, attrs = {}, parent = svg) {
    return E("ellipse", { cx, cy, rx, ry, fill, ...attrs }, parent);
  }
  function T(x, y, text, attrs = {}, parent = svg) {
    const n = E("text", { x, y, ...attrs }, parent);
    n.textContent = text;
    return n;
  }
  let seed = 1847;
  function rnd() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  const defs = E("defs");
  function linear(id, stops, x1 = "0%", y1 = "0%", x2 = "100%", y2 = "100%") {
    const g = E("linearGradient", { id, x1, y1, x2, y2 }, defs);
    stops.forEach(s => E("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] ?? 1 }, g));
    return g;
  }
  function radial(id, stops, attrs = {}) {
    const g = E("radialGradient", { id, ...attrs }, defs);
    stops.forEach(s => E("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] ?? 1 }, g));
    return g;
  }
  linear("sky", [["0%", "#78b9db"], ["55%", "#c4e0e8"], ["100%", "#eef0df"]], "0%", "0%", "0%", "100%");
  radial("sunGlow", [["0%", "#fffbe0", .8], ["45%", "#fff7d0", .22], ["100%", "#fff", 0]]);
  linear("plaster", [["0%", "#fffdf0"], ["42%", "#f4f0df"], ["78%", "#e6dfcd"], ["100%", "#cfc7b7"]], "0%", "0%", "100%", "20%");
  linear("sidePlaster", [["0%", "#aaa798"], ["55%", "#d2cbb8"], ["100%", "#e7dfcb"]]);
  linear("stone", [["0%", "#eee8d7"], ["50%", "#cfc7b5"], ["100%", "#a59e91"]]);
  linear("glass", [["0%", "#263d49"], ["35%", "#62818a"], ["42%", "#bfd1cb"], ["48%", "#4b6873"], ["100%", "#172c36"]], "0%", "0%", "100%", "100%");
  linear("glassDark", [["0%", "#15242a"], ["60%", "#263b3e"], ["100%", "#0e191c"]], "0%", "0%", "0%", "100%");
  linear("road", [["0%", "#9d9a90"], ["45%", "#aaa79c"], ["100%", "#777a77"]], "0%", "0%", "0%", "100%");
  linear("redPaint", [["0%", "#e05450"], ["35%", "#bd2934"], ["100%", "#791c29"]], "0%", "0%", "0%", "100%");
  linear("redLetter", [["0%", "#f05a50"], ["42%", "#c72831"], ["100%", "#8f1623"]], "0%", "0%", "0%", "100%");
  linear("teal", [["0%", "#32938a"], ["55%", "#14776f"], ["100%", "#07554f"]], "0%", "0%", "0%", "100%");
  linear("metal", [["0%", "#e2e3dc"], ["28%", "#777f80"], ["52%", "#e5e8e2"], ["100%", "#4d5558"]]);
  linear("wicker", [["0%", "#e0bc78"], ["50%", "#a87840"], ["100%", "#69472c"]]);
  linear("bollard", [["0%", "#f2ebd8"], ["36%", "#d9d1bd"], ["72%", "#b2ab9c"], ["100%", "#8c8980"]], "0%", "0%", "100%", "0%");
  radial("tableTop", [["0%", "#fbf8e9"], ["70%", "#d9d5c7"], ["100%", "#8a8c85"]]);
  radial("vignette", [["55%", "#18202a", 0], ["100%", "#172128", .2]], { cx: "48%", cy: "43%", r: "72%" });

  const shadow = E("filter", { id: "shadow", x: "-30%", y: "-30%", width: "170%", height: "180%" }, defs);
  E("feDropShadow", { dx: 2, dy: 4, stdDeviation: 3, "flood-color": "#243039", "flood-opacity": .3 }, shadow);
  const smallShadow = E("filter", { id: "smallShadow", x: "-40%", y: "-40%", width: "190%", height: "190%" }, defs);
  E("feDropShadow", { dx: 1, dy: 1.5, stdDeviation: 1.2, "flood-color": "#1b2022", "flood-opacity": .38 }, smallShadow);
  const blur = E("filter", { id: "blur", x: "-30%", y: "-30%", width: "160%", height: "160%" }, defs);
  E("feGaussianBlur", { stdDeviation: 5 }, blur);
  const grain = E("filter", { id: "grain", x: 0, y: 0, width: "100%", height: "100%" }, defs);
  E("feTurbulence", { type: "fractalNoise", baseFrequency: .72, numOctaves: 3, seed: 12, stitchTiles: "stitch" }, grain);
  E("feColorMatrix", {
    type: "matrix",
    values: "0 0 0 0 0.32  0 0 0 0 0.29  0 0 0 0 0.24  0 0 0 .18 0"
  }, grain);

  // Warm summer sky and distant Montmartre rooftops.
  R(0, 0, 512, 380, "url(#sky)");
  El(390, 50, 190, 140, "url(#sunGlow)");
  G({ opacity: .38, filter: "url(#blur)" });
  const clouds = G({ fill: "#fff", opacity: .48, filter: "url(#blur)" });
  El(54, 55, 53, 10, "#fff", {}, clouds);
  El(92, 52, 39, 13, "#fff", {}, clouds);
  El(430, 108, 58, 9, "#fff", {}, clouds);
  El(474, 102, 36, 12, "#fff", {}, clouds);

  P("M0 170 L0 119 L22 119 L22 99 L42 99 L42 128 L63 128 L63 91 L91 91 L91 131 L115 131 L115 103 L145 103 L145 149 L174 149 L174 111 L209 111 L209 144 L236 144 L236 121 L271 121 L271 160 L307 160 L307 121 L337 121 L337 141 L367 141 L367 95 L399 95 L399 139 L426 139 L426 109 L460 109 L460 139 L487 139 L487 103 L512 103 L512 201 Z", "#819296", { opacity: .38 });
  P("M0 201 L0 155 L30 142 L62 151 L87 133 L128 147 L165 136 L198 151 L241 138 L276 155 L311 144 L345 154 L385 131 L419 148 L452 134 L512 153 L512 218 Z", "#687b80", { opacity: .28 });

  // Left-hand neighbouring building.
  P("M0 82 L70 103 L78 376 L0 393 Z", "#c7bda7");
  P("M0 82 L70 103 L68 119 L0 101 Z", "#665f59");
  P("M0 75 L73 97 L70 105 L0 85 Z", "#454e50");
  P("M0 102 L12 105 L12 384 L0 393 Z", "#9e9788", { opacity: .65 });
  for (let y = 130; y < 340; y += 66) {
    for (let x = 15; x < 61; x += 37) {
      const g = G({ transform: `translate(${x} ${y}) skewY(8)` });
      R(-3, -4, 25, 43, "#aaa18e", {}, g);
      R(0, 0, 19, 35, "#31444a", {}, g);
      R(2, 1, 6, 33, "#668087", { opacity: .65 }, g);
      L(9.5, 0, 9.5, 35, "#d5d0bd", 1.4, {}, g);
      L(0, 17, 19, 17, "#d5d0bd", 1.2, {}, g);
      P("M-5 38 L24 38 L23 42 L-5 42 Z", "#777469", {}, g);
    }
  }
  P("M65 106 L78 110 L82 376 L70 379 Z", "#696e68", { opacity: .35 });

  // Right-hand cream apartments, with slate roofs and iron balconies.
  P("M345 82 L512 58 L512 391 L347 382 Z", "#d9cfba");
  P("M345 82 L512 58 L512 76 L346 99 Z", "#f1e8d4");
  P("M361 74 L385 33 L489 22 L512 59 Z", "#47565c");
  P("M385 33 L489 22 L512 31 L372 46 Z", "#65737a");
  for (let x = 389; x < 500; x += 20) L(x, 35 - (x - 385) * .09, x + 25, 72 - (x - 385) * .08, "#283b43", 1, { opacity: .55 });
  R(402, 13, 17, 30, "#766d60", { transform: "rotate(-5 402 13)" });
  P("M399 13 L422 11 L422 16 L399 18 Z", "#494c49");
  R(465, 4, 13, 28, "#827668", { transform: "rotate(-5 465 4)" });
  function apartmentWindow(x, y, w = 28, h = 48) {
    const g = G({ transform: `translate(${x} ${y}) skewY(-5)` });
    R(-4, -4, w + 8, h + 8, "#b4aa98", {}, g);
    R(0, 0, w, h, "#273d45", {}, g);
    R(3, 2, w * .36, h - 4, "#759198", { opacity: .62 }, g);
    P(`M${w * .58} 1 L${w - 2} 1 L${w - 2} ${h - 2} L${w * .75} ${h - 2} Z`, "#172c33", { opacity: .7 }, g);
    L(w / 2, 0, w / 2, h, "#e0d8c4", 2, {}, g);
    L(0, h * .48, w, h * .48, "#e0d8c4", 1.5, {}, g);
    R(-7, h + 3, w + 14, 4, "#817e73", {}, g);
    L(-6, h - 2, w + 7, h - 2, "#414b4c", 1.4, {}, g);
    L(-6, h + 10, w + 7, h + 10, "#414b4c", 1.2, {}, g);
    for (let i = -4; i < w + 7; i += 6) L(i, h - 2, i, h + 10, "#414b4c", .8, {}, g);
  }
  [[374, 111], [432, 102], [482, 95], [373, 196], [435, 189], [485, 181], [376, 287], [439, 280], [489, 273]].forEach(v => apartmentWindow(v[0], v[1], 25, 45));
  P("M348 172 L512 150", "none", { stroke: "#b0a795", "stroke-width": 3 });
  P("M349 264 L512 246", "none", { stroke: "#b0a795", "stroke-width": 3 });

  // Curving cobbled street.
  P("M0 351 Q248 337 512 359 L512 512 L0 512 Z", "url(#road)");
  const cobbles = G({ opacity: .9 });
  let yy = 353, row = 0;
  while (yy < 520) {
    const h = 4.3 + (yy - 353) * .052;
    const w = 12 + (yy - 353) * .092;
    let x = -(row % 2) * w * .5 - 15;
    while (x < 525) {
      const j1 = (rnd() - .5) * 2.2;
      const j2 = (rnd() - .5) * 2;
      const shade = 125 + Math.floor(rnd() * 47);
      const warm = Math.floor(rnd() * 8);
      P(`M${x + 1} ${yy + j1} L${x + w - 2} ${yy + j2} L${x + w - .5} ${yy + h - 1} L${x + 2} ${yy + h + j1 * .2} Z`,
        `rgb(${shade + warm},${shade + warm - 2},${shade - 5})`,
        { stroke: "#6f716d", "stroke-width": .45 + (yy - 350) / 500, "stroke-opacity": .58 }, cobbles);
      if (rnd() > .77) P(`M${x + 3} ${yy + 1.5} L${x + w - 4} ${yy + 1.5}`, "none", { stroke: "#d8d4c5", "stroke-width": .5, opacity: .42 }, cobbles);
      x += w;
    }
    yy += h * .88;
    row++;
  }
  P("M0 404 Q202 365 512 412 L512 450 Q240 400 0 447 Z", "#b9b2a3", { opacity: .64 });
  P("M0 438 Q228 392 512 446", "none", { stroke: "#d6d0bf", "stroke-width": 5, opacity: .72 });
  P("M0 443 Q228 397 512 451", "none", { stroke: "#656c6b", "stroke-width": 2, opacity: .5 });
  P("M9 465 Q65 448 120 443", "none", { stroke: "#555e5e", "stroke-width": 2 });
  for (let i = 0; i < 8; i++) L(18 + i * 11, 461 - i * 2.1, 19 + i * 11, 466 - i * 2.1, "#333f40", 1);

  // Main narrow white building and its shaded side.
  P("M74 110 L119 52 L111 397 L65 395 Z", "url(#sidePlaster)", { filter: "url(#shadow)" });
  P("M119 52 L338 63 L351 397 L105 397 Z", "url(#plaster)", { filter: "url(#shadow)" });
  P("M105 397 L351 397 L351 405 L101 405 Z", "#77766d");
  P("M73 110 L119 52 L338 63 L329 73 L120 64 L82 119 Z", "#fcf8e9");
  P("M111 54 L126 35 L327 43 L343 64 Z", "#47545a");
  P("M126 35 L327 43 L318 48 L119 42 Z", "#718086");
  P("M107 53 L340 63 L339 70 L107 61 Z", "#d9d4c5");
  P("M111 48 L337 58 L338 63 L109 54 Z", "#f6f1e2");
  R(149, 19, 19, 25, "#8a8172", { transform: "rotate(2 149 19)" });
  P("M146 18 L171 19 L171 23 L146 22 Z", "#4c504d");
  R(286, 26, 15, 22, "#82796b", { transform: "rotate(2 286 26)" });
  P("M283 25 L304 26 L304 30 L283 29 Z", "#484e4c");

  // Subtle masonry, age and cornices.
  const facadeTexture = G({ opacity: .19 });
  for (let y = 82; y < 393; y += 25) {
    P(`M${116 - (y - 60) * .025} ${y} L${340 + (y - 60) * .025} ${y + 8}`, "none", { stroke: "#aaa79a", "stroke-width": .65 }, facadeTexture);
    for (let x = 130 + ((y / 25) % 2) * 26; x < 340; x += 55) {
      L(x, y, x - .4, y + 25, "#aaa79a", .55, {}, facadeTexture);
    }
  }
  P("M112 174 L343 183 L343 188 L111 179 Z", "#c3bdad");
  P("M112 174 L343 183 L342 180 L113 171 Z", "#fffcef");
  P("M108 224 L346 232 L346 237 L108 230 Z", "#bab5a7");
  P("M109 222 L345 230 L345 233 L109 226 Z", "#fffdf0");
  P("M104 315 L349 321 L350 328 L103 323 Z", "#b7b2a3");
  P("M104 313 L349 319 L349 322 L104 317 Z", "#fffbed");
  P("M95 388 L106 388 L103 395 L67 395 L67 388 Z", "#777a73");

  // Side-wall details and Paris street sign.
  P("M78 171 L105 127 L102 185 L76 218 Z", "#43575b", { stroke: "#ded8c5", "stroke-width": 3 });
  P("M77 258 L101 232 L99 284 L74 304 Z", "#3d5053", { stroke: "#d5cfbc", "stroke-width": 3 });
  P("M75 273 L103 251 L102 274 L74 294 Z", "#284f67", { stroke: "#e8e3d2", "stroke-width": 1 });
  T(88, 272, "RUE DES", { "font-family": "Arial, sans-serif", "font-size": 4.5, "font-weight": "bold", fill: "#fff", "text-anchor": "middle", transform: "rotate(-39 88 272)" });
  T(87, 278, "SAULES", { "font-family": "Arial, sans-serif", "font-size": 4.5, "font-weight": "bold", fill: "#fff", "text-anchor": "middle", transform: "rotate(-39 87 278)" });
  P("M70 113 L76 115 L70 387 L64 392 Z", "#5c625e");
  P("M69 116 L71 116 L66 385 L64 389 Z", "#c0bba9", { opacity: .6 });

  function topWindow(x, y) {
    const g = G({ transform: `translate(${x} ${y})` });
    R(-6, -6, 60, 88, "#d0c8b7", { rx: 1 }, g);
    R(-3, -4, 54, 84, "#faf5e5", {}, g);
    R(2, 1, 44, 70, "url(#glass)", {}, g);
    P("M3 2 L18 2 L13 69 L3 69 Z", "#bed0ca", { opacity: .25 }, g);
    P("M29 2 L44 2 L44 69 L37 69 Z", "#101f27", { opacity: .35 }, g);
    P("M4 3 Q12 14 10 66 L3 66 Z", "#eee9d8", { opacity: .72 }, g);
    P("M43 3 Q35 18 38 67 L45 67 Z", "#e7e1d2", { opacity: .57 }, g);
    L(24, 1, 24, 71, "#e9e5d8", 3, {}, g);
    L(2, 35, 46, 35, "#e9e5d8", 2.4, {}, g);
    R(-5, 73, 58, 6, "#aaa393", {}, g);
    P("M-7 78 L55 78 L52 82 L-5 82 Z", "#e5dfce", {}, g);
    // Fine wrought-iron guard.
    L(-1, 58, 49, 58, "#343e3e", 1.4, {}, g);
    L(-1, 70, 49, 70, "#343e3e", 1.2, {}, g);
    for (let i = 2; i < 49; i += 7) {
      P(`M${i} 70 L${i} 59 Q${i + 3} 54 ${i + 5} 59 L${i + 5} 70`, "none", { stroke: "#35403f", "stroke-width": .75 }, g);
    }
    // Geranium box.
    P("M-4 67 L52 67 L48 82 L0 82 Z", "#68513c", {}, g);
    P("M-4 67 L52 67 L51 71 L-3 71 Z", "#98724d", {}, g);
    for (let i = 0; i < 26; i++) {
      const fx = -1 + rnd() * 51;
      const fy = 59 + rnd() * 13;
      const col = ["#49733d", "#5d843e", "#315f38", "#769548"][Math.floor(rnd() * 4)];
      El(fx, fy + 4, 3.5 + rnd() * 2, 2.2 + rnd(), col, { transform: `rotate(${rnd() * 80 - 40} ${fx} ${fy})` }, g);
      if (i < 21) {
        const fc = ["#d82736", "#ee4850", "#b9152a", "#f05c59"][Math.floor(rnd() * 4)];
        C(fx, fy, 2.4 + rnd() * 1.4, fc, {}, g);
        C(fx - .6, fy - .8, .75, "#ff8a77", { opacity: .75 }, g);
      }
    }
    P("M4 74 Q-2 89 4 94 M43 75 Q51 88 44 96", "none", { stroke: "#4f773d", "stroke-width": 1.4 }, g);
    C(2, 88, 2.4, "#d92b3c", {}, g);
    C(45, 91, 2.6, "#e13b45", {}, g);
    return g;
  }
  topWindow(151, 88);
  topWindow(258, 94);

  // Small French flag hanging from the left flower box.
  L(158, 151, 139, 188, "#6d6454", 1.5);
  const flag = G({ filter: "url(#smallShadow)" });
  P("M139 162 Q128 158 119 163 L126 184 Q134 178 145 183 Z", "#f5f1e4", {}, flag);
  P("M139 162 Q134 160 129 160 L135 181 Q140 180 145 183 Z", "#244e91", {}, flag);
  P("M119 163 Q124 160 129 160 L135 181 Q130 180 126 184 Z", "#244e91", {}, flag);
  P("M129 160 Q134 160 139 162 L145 183 Q140 180 135 181 Z", "#f6f2e6", {}, flag);
  P("M119 163 L126 184 Q121 182 116 184 L110 165 Q114 162 119 163 Z", "#d72c3c", {}, flag);

  // Dimensional restaurant name sign.
  P("M134 185 L323 191 L323 224 L133 218 Z", "#aaa496", { opacity: .45 });
  P("M132 181 L324 188 L323 220 L132 214 Z", "#fffdf2", { stroke: "#d1c9b8", "stroke-width": 1.2, filter: "url(#smallShadow)" });
  T(228, 208, "LE CONSULAT", {
    "font-family": "Arial, Helvetica, sans-serif", "font-size": 21, "font-weight": 900,
    "letter-spacing": 1.1, "text-anchor": "middle", fill: "#731622",
    transform: "rotate(2 228 208)"
  });
  T(226.5, 206.3, "LE CONSULAT", {
    "font-family": "Arial, Helvetica, sans-serif", "font-size": 21, "font-weight": 900,
    "letter-spacing": 1.1, "text-anchor": "middle", fill: "url(#redLetter)",
    stroke: "#a51f29", "stroke-width": .25, transform: "rotate(2 226.5 206.3)"
  });

  function littleAwning(x, y, w) {
    const g = G({ transform: `translate(${x} ${y})` });
    R(3, 17, w - 6, 55, "#eee8d7", {}, g);
    R(7, 21, w - 14, 47, "url(#glassDark)", {}, g);
    L(w / 2, 21, w / 2, 68, "#c8c6b9", 2, {}, g);
    L(7, 44, w - 7, 44, "#c8c6b9", 1.5, {}, g);
    P(`M0 0 L${w} 1 L${w + 6} 20 L-6 19 Z`, "#a71f2d", { filter: "url(#smallShadow)" }, g);
    for (let i = 0; i < 5; i++) {
      const bx = i * w / 5;
      const fx = -6 + i * (w + 12) / 5;
      P(`M${bx} 0 L${bx + w / 10} .2 L${fx + (w + 12) / 10} 19.5 L${fx} 19 Z`, i % 2 ? "#e7d9c3" : "#c72c37", { opacity: i % 2 ? .9 : 1 }, g);
    }
    P(`M-6 18 L${w + 6} 19 L${w + 5} 27 Q${w - 1} 31 ${w - 7} 26 Q${w - 14} 31 ${w - 20} 26 Q${w - 27} 30 ${w - 34} 26 L-5 25 Q-10 29 -6 18 Z`, "url(#redPaint)", {}, g);
    return g;
  }
  littleAwning(137, 237, 60);
  littleAwning(265, 241, 58);

  // Red-and-white square Consulat emblem between the windows.
  G({ transform: "translate(217 251) rotate(2)", filter: "url(#smallShadow)" });
  const logo = G({ transform: "translate(217 251) rotate(2)", filter: "url(#smallShadow)" });
  R(0, 0, 34, 39, "#f8f2df", { rx: 1 }, logo);
  R(3, 3, 28, 27, "#b62632", {}, logo);
  P("M7 24 L7 8 L11 8 L11 21 L17 21 L17 8 L21 8 L21 24 Z", "#f7edda", {}, logo);
  P("M23 8 L28 8 L28 24 L24 24 Z", "#f7edda", { opacity: .85 }, logo);
  T(17, 36, "MONTMARTRE", { "font-family": "Arial, sans-serif", "font-size": 3.6, "font-weight": "bold", "letter-spacing": .35, "text-anchor": "middle", fill: "#9e2430" }, logo);

  // Wall lamp and ground-floor glazing.
  P("M329 266 Q342 264 338 277", "none", { stroke: "#303c3b", "stroke-width": 2 });
  P("M333 274 L342 274 L340 287 L335 287 Z", "#283636");
  P("M335 276 L340 276 L339 284 L336 284 Z", "#f3d899", { opacity: .85 });
  R(117, 333, 61, 64, "#263b3b");
  R(183, 334, 70, 64, "#1e3334");
  R(259, 335, 72, 63, "#23393a");
  for (const x of [120, 186, 262]) {
    R(x + 3, 339, 18, 54, "#55706c", { opacity: .55 });
    P(`M${x + 28} 339 L${x + 51} 339 L${x + 45} 393 L${x + 30} 393 Z`, "#0d2225", { opacity: .7 });
    L(x + 27, 337, x + 27, 396, "#b0a891", 2);
  }
  R(124, 365, 42, 17, "#efe3c8", { opacity: .85, transform: "rotate(-2 124 365)" });
  T(145, 375, "MENU  •  VINS", { "font-family": "Georgia, serif", "font-size": 5.5, "text-anchor": "middle", fill: "#77362d", transform: "rotate(-2 145 375)" });

  // Broad retractable green-and-red striped awning.
  const awn = G({ filter: "url(#shadow)" });
  P("M106 316 L338 321 L376 354 L74 349 Z", "#173f3d", {}, awn);
  const stripes = 10;
  for (let i = 0; i < stripes; i++) {
    const b1 = 106 + (338 - 106) * i / stripes;
    const b2 = 106 + (338 - 106) * (i + 1) / stripes;
    const f1 = 74 + (376 - 74) * i / stripes;
    const f2 = 74 + (376 - 74) * (i + 1) / stripes;
    const y1 = 349 + (f1 - 74) * .0165;
    const y2 = 349 + (f2 - 74) * .0165;
    P(`M${b1} ${316 + (b1 - 106) * .0215} L${b2} ${316 + (b2 - 106) * .0215} L${f2} ${y2} L${f1} ${y1} Z`,
      i % 2 ? "url(#redPaint)" : "url(#teal)", {}, awn);
    P(`M${b1 + 1} ${317 + (b1 - 106) * .0215} L${f1 + 2} ${y1 - 1}`, "none", { stroke: "#fff5dc", "stroke-width": .7, opacity: .16 }, awn);
    P(`M${f1} ${y1} L${f2} ${y2} L${f2 - .4} ${y2 + 20} Q${(f1 + f2) / 2} ${y2 + 25} ${f1 + .4} ${y1 + 20} Z`,
      i % 2 ? "#a91e2c" : "#08645e", { stroke: i % 2 ? "#7e1b27" : "#064c48", "stroke-width": .45 }, awn);
  }
  P("M75 349 L375 354", "none", { stroke: "#f4e6cb", "stroke-width": 1.3, opacity: .7 }, awn);
  T(143, 368, "RESTAURANT", {
    "font-family": "Georgia, serif", "font-size": 10.5, "font-weight": "bold",
    "letter-spacing": 1.4, "text-anchor": "middle", fill: "#fff2d5",
    stroke: "#263f39", "stroke-width": .25, transform: "rotate(1 143 368)"
  }, awn);
  T(274, 371, "LE CONSULAT", {
    "font-family": "Georgia, serif", "font-size": 15.5, "font-weight": "bold",
    "letter-spacing": .6, "text-anchor": "middle", fill: "#fff4d9",
    stroke: "#51262a", "stroke-width": .35, transform: "rotate(1 274 371)"
  }, awn);
  P("M80 372 Q218 377 369 376", "none", { stroke: "#152c2b", "stroke-width": 2, opacity: .35 });

  // Large red parasol on the right.
  El(418, 439, 60, 10, "#394544", { opacity: .22 });
  L(418, 342, 417, 444, "#6d6659", 3);
  L(419, 343, 418, 442, "#dad1b9", 1);
  const parasol = G({ filter: "url(#smallShadow)" });
  P("M417 320 C383 321 353 339 342 363 Q379 355 417 363 Q455 354 493 365 C482 338 452 322 417 320 Z", "#a91e2c", {}, parasol);
  P("M417 320 C391 323 372 339 366 359 Q391 356 417 363 Z", "#d84443", {}, parasol);
  P("M417 320 C443 323 462 340 468 359 Q443 355 417 363 Z", "#c52c36", {}, parasol);
  P("M417 320 C403 330 396 346 392 359 Q405 359 417 363 Z", "#e2564e", { opacity: .8 }, parasol);
  P("M417 320 C431 331 438 346 442 359 Q429 359 417 363 Z", "#8f1826", { opacity: .55 }, parasol);
  P("M342 363 Q353 370 366 359 Q379 368 392 359 Q404 369 417 363 Q430 369 442 359 Q455 369 468 359 Q481 371 493 365", "none", { stroke: "#801824", "stroke-width": 2 }, parasol);
  C(417, 319, 3, "#74202a", {}, parasol);

  function chair(x, y, s = 1, flip = 1) {
    const g = G({ transform: `translate(${x} ${y}) scale(${s * flip} ${s})`, "stroke-linecap": "round", "stroke-linejoin": "round" });
    El(0, 2, 15, 3, "#263634", { opacity: .2 }, g);
    P("M-11 -12 L-13 -34 Q0 -45 13 -34 L11 -12 Z", "#b7935d", { "fill-opacity": .28, stroke: "#9a6c3c", "stroke-width": 2 }, g);
    P("M-9 -32 Q0 -38 9 -32 M-10 -27 Q0 -33 10 -27 M-10 -22 Q0 -27 10 -22 M-10 -17 Q0 -21 10 -17", "none", { stroke: "#c59a5b", "stroke-width": 1 }, g);
    for (let i = -7; i <= 7; i += 4.5) L(i, -35 + Math.abs(i) * .18, i * .85, -13, "#8c623b", .65, {}, g);
    El(0, -10, 12, 4, "url(#wicker)", { stroke: "#795431", "stroke-width": 1 }, g);
    L(-9, -8, -12, 2, "#725037", 2, {}, g);
    L(9, -8, 12, 2, "#725037", 2, {}, g);
    L(-7, -8, 7, 1, "#9a7247", 1.4, {}, g);
    L(7, -8, -7, 1, "#9a7247", 1.4, {}, g);
    return g;
  }

  function seated(x, y, s, opt = {}) {
    const skin = opt.skin || "#d5a078";
    const shirt = opt.shirt || "#657f86";
    const pants = opt.pants || "#343d47";
    const hair = opt.hair || "#49372d";
    const g = G({ transform: `translate(${x} ${y}) scale(${s * (opt.flip || 1)} ${s})`, "stroke-linecap": "round", "stroke-linejoin": "round" });
    El(0, 2, 13, 3, "#263332", { opacity: .18 }, g);
    P("M-7 -16 Q-10 -7 -8 -2 L-2 -2 L1 -12 L8 -2 L13 -2 Q11 -13 6 -18 Z", pants, {}, g);
    P("M-8 -38 Q0 -43 8 -37 L10 -18 Q1 -13 -9 -18 Z", shirt, { stroke: "#263437", "stroke-opacity": .18, "stroke-width": .7 }, g);
    P("M-7 -36 Q-1 -32 7 -36 L5 -20 Q0 -18 -6 -21 Z", "#ffffff", { opacity: .09 }, g);
    R(-2.5, -44, 5, 8, skin, { rx: 2 }, g);
    El(0, -49, 6.5, 8, skin, { stroke: "#704d3c", "stroke-opacity": .25, "stroke-width": .7 }, g);
    P("M-6 -50 Q-7 -59 1 -58 Q8 -57 6 -48 L4 -53 Q-1 -50 -6 -52 Z", hair, {}, g);
    if (opt.longHair) P("M-6 -52 Q-10 -42 -5 -37 L-2 -43 L5 -40 Q10 -49 5 -55 Z", hair, { opacity: .95 }, g);
    C(5.8, -49, .65, "#49352e", {}, g);
    P("M-7 -34 Q-15 -27 -12 -21 L-3 -20", "none", { stroke: skin, "stroke-width": 4 }, g);
    P("M7 -34 Q14 -29 17 -23 L23 -24", "none", { stroke: skin, "stroke-width": 4 }, g);
    C(-2, -20, 2.2, skin, {}, g);
    C(23, -24, 2.1, skin, {}, g);
    if (opt.hat) {
      El(0, -56, 10, 2.4, opt.hat, {}, g);
      P("M-6 -57 L-4 -64 L5 -64 L7 -56 Z", opt.hat, {}, g);
    }
    return g;
  }

  function table(x, y, s = 1, items = true) {
    const g = G({ transform: `translate(${x} ${y}) scale(${s})` });
    El(0, 2, 22, 4, "#263432", { opacity: .22 }, g);
    L(0, -25, 0, 0, "#525b59", 3, {}, g);
    L(-10, 1, 0, -3, "#525b59", 2, {}, g);
    L(10, 1, 0, -3, "#525b59", 2, {}, g);
    El(0, -26, 25, 7.5, "#777d78", {}, g);
    El(0, -28, 25, 7, "url(#tableTop)", { stroke: "#f5f0dd", "stroke-width": 1 }, g);
    if (items) {
      El(-7, -29, 6, 2.1, "#faf8e9", { stroke: "#c7c4b6", "stroke-width": .5 }, g);
      El(9, -27, 5.5, 2, "#f8f4e4", { stroke: "#c7c4b6", "stroke-width": .5 }, g);
      C(-8, -29, 1.4, "#b76d3d", {}, g);
      R(-1, -39, 4, 10, "#eff5ec", { "fill-opacity": .25, stroke: "#e6eee5", "stroke-width": .65, rx: 1 }, g);
      El(1, -31, 2, 1, "#8e2630", { opacity: .75 }, g);
      L(1, -29, 1, -25, "#e9eee4", .7, {}, g);
      El(1, -24.5, 2.5, .7, "#dfe7dd", {}, g);
      R(14, -36, 3, 8, "#31543c", { rx: .7 }, g);
      R(14.5, -39, 2, 4, "#28452f", {}, g);
    }
    return g;
  }

  function standing(x, y, s, opt = {}) {
    const skin = opt.skin || "#d4a17b";
    const shirt = opt.shirt || "#a14b42";
    const pants = opt.pants || "#3c4b55";
    const hair = opt.hair || "#3b3029";
    const g = G({ transform: `translate(${x} ${y}) scale(${s * (opt.flip || 1)} ${s})`, "stroke-linecap": "round", "stroke-linejoin": "round" });
    El(0, 2, 13, 3.5, "#263432", { opacity: .22 }, g);
    P("M-7 -25 L-8 -2 L-2 -2 L1 -20 L4 -2 L10 -2 L7 -26 Z", pants, {}, g);
    El(-5, -1, 5, 2, "#252c2d", {}, g);
    El(8, -1, 5, 2, "#252c2d", {}, g);
    P("M-8 -48 Q0 -52 8 -47 L9 -25 Q0 -21 -9 -25 Z", shirt, {}, g);
    P("M-6 -46 L-1 -46 L-3 -27 L-7 -27 Z", "#fff", { opacity: .1 }, g);
    R(-2.5, -54, 5, 8, skin, { rx: 2 }, g);
    El(0, -60, 6.3, 8, skin, {}, g);
    P("M-6 -61 Q-7 -69 0 -69 Q8 -68 6 -58 L3 -63 Q-2 -60 -6 -62 Z", hair, {}, g);
    if (opt.longHair) P("M-6 -63 Q-10 -51 -6 -43 L-2 -48 L5 -44 Q10 -55 5 -65 Z", hair, {}, g);
    P("M-7 -44 Q-14 -35 -12 -25", "none", { stroke: shirt, "stroke-width": 5 }, g);
    P("M-12 -25 L-10 -18", "none", { stroke: skin, "stroke-width": 3.6 }, g);
    P("M7 -44 Q14 -36 13 -27", "none", { stroke: shirt, "stroke-width": 5 }, g);
    P("M13 -27 L17 -20", "none", { stroke: skin, "stroke-width": 3.5 }, g);
    if (opt.bag) {
      P("M9 -42 Q22 -37 18 -19", "none", { stroke: "#6d4933", "stroke-width": 1.5 }, g);
      R(12, -23, 12, 15, opt.bag, { rx: 2 }, g);
    }
    if (opt.hat) {
      El(0, -66, 10, 2.4, opt.hat, {}, g);
      P("M-5 -67 L-4 -73 L5 -73 L7 -66 Z", opt.hat, {}, g);
    }
    return g;
  }

  // Background strollers.
  standing(47, 397, .57, { shirt: "#e1c785", pants: "#525c60", hat: "#e6d8b7", skin: "#c58f68" });
  standing(377, 395, .53, { shirt: "#4e7186", pants: "#43454b", flip: -1, bag: "#9a6d45" });
  standing(482, 402, .64, { shirt: "#e4ded0", pants: "#59625f", longHair: true, hair: "#7c5737", skin: "#d8a47c" });

  // Bistro chairs, patrons and tables beneath the canopy.
  chair(109, 418, .82);
  seated(112, 411, .82, { shirt: "#d8c6a5", pants: "#46525a", hair: "#6a5a49", skin: "#d2a17c" });
  chair(164, 418, .8, -1);
  seated(162, 411, .8, { shirt: "#8d3c3e", pants: "#2f3d43", flip: -1, longHair: true, hair: "#3d2a22", skin: "#c98e67" });
  table(139, 421, .82);

  chair(204, 418, .8);
  seated(207, 411, .8, { shirt: "#4e7780", pants: "#3b4048", hat: "#d8c9a9", skin: "#b97e59" });
  chair(256, 419, .82, -1);
  seated(253, 411, .82, { shirt: "#e3ddd0", pants: "#3d4d59", flip: -1, hair: "#a58a68", skin: "#e0b18b" });
  table(232, 422, .83);

  chair(288, 423, .82);
  seated(290, 415, .82, { shirt: "#bb6a4b", pants: "#3b4247", longHair: true, hair: "#392a25", skin: "#d4a17d" });
  chair(337, 423, .8, -1);
  seated(334, 416, .8, { shirt: "#50694f", pants: "#303c45", flip: -1, hair: "#5a4435", skin: "#c88f67" });
  table(313, 426, .84);

  // Waiter with a small tray.
  const waiter = standing(275, 410, .77, { shirt: "#eee9da", pants: "#222c31", hair: "#2c2926", skin: "#c58c65", flip: -1 });
  P("M-7 -47 L0 -38 L7 -47 L5 -25 L-5 -25 Z", "#f7f3e7", {}, waiter);
  P("M-2 -45 L2 -45 L3 -29 L-2 -29 Z", "#252d30", {}, waiter);
  L(13, -29, 27, -30, "#c58c65", 2.5, {}, waiter);
  El(29, -32, 13, 2.4, "#aeb2aa", { stroke: "#e7e7dc", "stroke-width": .8 }, waiter);
  R(26, -41, 4, 9, "#eef2e9", { "fill-opacity": .4, stroke: "#e8eee6", "stroke-width": .6 }, waiter);

  // Foreground occupied terrace table.
  chair(146, 452, 1);
  seated(148, 442, 1, { shirt: "#345d73", pants: "#343a43", hair: "#b69a74", skin: "#dbad87" });
  chair(211, 450, .98, -1);
  seated(207, 441, .98, { shirt: "#d26054", pants: "#434850", flip: -1, longHair: true, hair: "#4a3025", skin: "#d5a17c" });
  table(179, 452, 1.02);

  // Guests beneath the red parasol.
  chair(389, 438, .86);
  seated(391, 430, .86, { shirt: "#e0c04f", pants: "#4a5355", hair: "#3c2b24", skin: "#b87e59" });
  chair(450, 441, .88, -1);
  seated(447, 432, .88, { shirt: "#708b9b", pants: "#3d444a", flip: -1, hat: "#e4d5b4", skin: "#d4a17d" });
  table(420, 441, .92);

  // Additional passers-by at the edges.
  standing(61, 433, .87, { shirt: "#e8dfce", pants: "#4a5a65", bag: "#87523a", longHair: true, hair: "#6d4b33", skin: "#d7a37c" });
  standing(474, 450, .92, { shirt: "#374f62", pants: "#373c42", flip: -1, hat: "#baaa8c", skin: "#c98e66" });

  // Menu board and flower pots by the entrance.
  El(91, 421, 15, 4, "#293533", { opacity: .25 });
  P("M78 371 L99 371 L103 416 L74 416 Z", "#6c4e34", { stroke: "#a27b4d", "stroke-width": 2 });
  P("M80 375 L97 375 L99 407 L77 407 Z", "#263c37");
  T(88, 384, "MENU", { "font-family": "Georgia, serif", "font-size": 6, fill: "#eee5c9", "text-anchor": "middle", transform: "rotate(-2 88 384)" });
  P("M81 390 L94 390 M81 395 L93 395 M82 400 L91 400", "none", { stroke: "#d7d4b9", "stroke-width": .8 });
  L(78, 414, 72, 424, "#61452f", 2);
  L(99, 414, 105, 424, "#61452f", 2);

  function pot(x, y, s = 1) {
    const g = G({ transform: `translate(${x} ${y}) scale(${s})` });
    El(0, 2, 13, 3, "#263432", { opacity: .22 }, g);
    P("M-9 -15 L9 -15 L6 0 L-6 0 Z", "#9a563d", {}, g);
    El(0, -15, 10, 3, "#c47b55", {}, g);
    for (let i = 0; i < 14; i++) {
      const px = (rnd() - .5) * 23, py = -20 - rnd() * 19;
      L(0, -15, px, py, "#446a3d", 1, {}, g);
      El(px, py, 4, 2, i % 2 ? "#47733d" : "#648642", { transform: `rotate(${rnd() * 120 - 60} ${px} ${py})` }, g);
      if (i % 3 === 0) C(px, py - 2, 2.4, "#d93443", {}, g);
    }
  }
  pot(104, 410, .8);
  pot(349, 413, .85);

  // Pale stone bollards following the curve of the pavement.
  function bollard(x, y, s = 1) {
    const g = G({ transform: `translate(${x} ${y}) scale(${s})`, filter: "url(#smallShadow)" });
    El(5, 3, 16, 5, "#303b3a", { opacity: .28 }, g);
    P("M-8 -34 Q0 -40 8 -34 L10 -3 Q0 3 -10 -3 Z", "url(#bollard)", { stroke: "#aaa595", "stroke-width": .65 }, g);
    El(0, -34, 8, 4.2, "#eee8d6", { stroke: "#c5beaa", "stroke-width": .7 }, g);
    P("M-7 -29 Q-2 -31 1 -29 L2 -5 Q-2 -3 -6 -5 Z", "#fff9e6", { opacity: .25 }, g);
    El(0, -2, 10, 3, "#8e8c82", { opacity: .55 }, g);
    P("M-7 -18 Q0 -20 8 -18", "none", { stroke: "#a5a08f", "stroke-width": .55, opacity: .5 }, g);
  }
  bollard(25, 445, .77);
  bollard(82, 470, .88);
  bollard(158, 490, .98);
  bollard(257, 501, 1.02);
  bollard(480, 482, .93);

  // A few sunlit highlights, fine street debris and photographic texture.
  P("M0 489 Q156 463 288 481", "none", { stroke: "#e2d7bd", "stroke-width": 1, opacity: .22 });
  for (let i = 0; i < 22; i++) {
    const x = rnd() * 512, y = 430 + rnd() * 78;
    P(`M${x} ${y} l${1 + rnd() * 3} ${rnd() * 1.5}`, "none", { stroke: rnd() > .5 ? "#d2c5a7" : "#5d625c", "stroke-width": .65, opacity: .45 });
  }
  R(0, 0, 512, 512, "#776d5b", { filter: "url(#grain)", opacity: .16, style: "mix-blend-mode:multiply;pointer-events:none" });
  R(0, 0, 512, 512, "url(#vignette)", { style: "pointer-events:none" });
}