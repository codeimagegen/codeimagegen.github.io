async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", 512);
  svg.setAttribute("height", 512);
  svg.setAttribute("viewBox", "0 0 512 512");
  stage.appendChild(svg);

  const defs = document.createElementNS(NS, "defs");
  defs.innerHTML = `
    <radialGradient id="bg" cx="50%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#faf3ee"/>
      <stop offset="100%" stop-color="#eadfdc"/>
    </radialGradient>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f5c9cd"/>
      <stop offset="60%" stop-color="#eeb1ba"/>
      <stop offset="100%" stop-color="#e3a0ad"/>
    </linearGradient>
    <linearGradient id="earOuter" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#efb4bd"/>
      <stop offset="100%" stop-color="#dfa2ae"/>
    </linearGradient>
    <linearGradient id="earInner" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f7dde2"/>
      <stop offset="100%" stop-color="#eec3cc"/>
    </linearGradient>
    <radialGradient id="headGrad" cx="42%" cy="38%" r="70%">
      <stop offset="0%" stop-color="#f7ccd3"/>
      <stop offset="70%" stop-color="#eeb3bd"/>
      <stop offset="100%" stop-color="#e2a2af"/>
    </radialGradient>
    <radialGradient id="belly" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#f8dde1"/>
      <stop offset="100%" stop-color="#f0c2ca"/>
    </radialGradient>
    <radialGradient id="foot" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#f6d3d8"/>
      <stop offset="100%" stop-color="#e8b2bc"/>
    </radialGradient>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3"/>
    </filter>
    <filter id="soft2" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="6"/>
    </filter>
    <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#b98d96" flood-opacity="0.35"/>
    </filter>
  `;
  svg.appendChild(defs);

  const bg = document.createElementNS(NS, "rect");
  bg.setAttribute("width", 512); bg.setAttribute("height", 512);
  bg.setAttribute("fill", "url(#bg)");
  svg.appendChild(bg);

  function el(tag, attrs) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  // soft ground shadow
  svg.appendChild(el("ellipse", { cx: 256, cy: 462, rx: 170, ry: 26, fill: "#c9a6ad", opacity: 0.35, filter: "url(#soft2)" }));

  const bunny = el("g", { filter: "url(#shadow)" });
  svg.appendChild(bunny);

  // ---- ears (behind head) ----
  // left ear
  const leftEar = el("g", { transform: "rotate(-24 200 200)" });
  leftEar.appendChild(el("path", {
    d: "M200 190 C 176 120, 168 50, 188 26 C 206 4, 236 8, 246 34 C 258 64, 248 140, 232 200 Z",
    fill: "url(#earOuter)", stroke: "#d99aa7", "stroke-width": 1.5
  }));
  leftEar.appendChild(el("path", {
    d: "M204 180 C 186 118, 182 62, 194 40 C 204 24, 222 28, 228 48 C 236 74, 230 132, 220 186 Z",
    fill: "url(#earInner)", opacity: 0.9
  }));
  bunny.appendChild(leftEar);

  // right ear
  const rightEar = el("g", { transform: "rotate(24 312 200)" });
  rightEar.appendChild(el("path", {
    d: "M312 190 C 336 120, 344 50, 324 26 C 306 4, 276 8, 266 34 C 254 64, 264 140, 280 200 Z",
    fill: "url(#earOuter)", stroke: "#d99aa7", "stroke-width": 1.5
  }));
  rightEar.appendChild(el("path", {
    d: "M308 180 C 326 118, 330 62, 318 40 C 308 24, 290 28, 284 48 C 276 74, 282 132, 292 186 Z",
    fill: "url(#earInner)", opacity: 0.9
  }));
  bunny.appendChild(rightEar);

  // ears' inner shading folds
  bunny.appendChild(el("path", { d: "M186 120 C 182 80, 190 50, 196 40", stroke: "#d3909e", "stroke-width": 3, fill: "none", opacity: 0.5, "stroke-linecap": "round" }));
  bunny.appendChild(el("path", { d: "M326 120 C 330 80, 322 50, 316 40", stroke: "#d3909e", "stroke-width": 3, fill: "none", opacity: 0.5, "stroke-linecap": "round" }));

  // ---- feet (front, at bottom) ----
  const footAttrs = { fill: "url(#foot)", stroke: "#d99aa7", "stroke-width": 1.5 };
  bunny.appendChild(el("ellipse", { cx: 205, cy: 430, rx: 62, ry: 42, ...footAttrs }));
  bunny.appendChild(el("ellipse", { cx: 307, cy: 430, rx: 62, ry: 42, ...footAttrs }));
  // foot pads
  bunny.appendChild(el("ellipse", { cx: 205, cy: 438, rx: 34, ry: 22, fill: "#f7d5da", opacity: 0.85 }));
  bunny.appendChild(el("ellipse", { cx: 307, cy: 438, rx: 34, ry: 22, fill: "#f7d5da", opacity: 0.85 }));
  bunny.appendChild(el("ellipse", { cx: 205, cy: 438, rx: 18, ry: 11, fill: "#eab6c0" }));
  bunny.appendChild(el("ellipse", { cx: 307, cy: 438, rx: 18, ry: 11, fill: "#eab6c0" }));

  // ---- body ----
  bunny.appendChild(el("path", {
    d: "M256 200 C 330 200, 372 268, 372 340 C 372 418, 322 458, 256 458 C 190 458, 140 418, 140 340 C 140 268, 182 200, 256 200 Z",
    fill: "url(#body)", stroke: "#d99aa7", "stroke-width": 2
  }));
  // belly patch
  bunny.appendChild(el("ellipse", { cx: 256, cy: 372, rx: 88, ry: 74, fill: "url(#belly)" }));

  // ---- arms/paws on belly ----
  bunny.appendChild(el("path", {
    d: "M175 320 C 160 350, 158 384, 172 402 C 186 418, 208 414, 216 396 C 224 378, 218 344, 205 322 Z",
    fill: "url(#body)", stroke: "#d99aa7", "stroke-width": 1.5
  }));
  bunny.appendChild(el("path", {
    d: "M337 320 C 352 350, 354 384, 340 402 C 326 418, 304 414, 296 396 C 288 378, 294 344, 307 322 Z",
    fill: "url(#body)", stroke: "#d99aa7", "stroke-width": 1.5
  }));
  // paw stitch lines
  bunny.appendChild(el("path", { d: "M186 348 Q 196 356 208 350", stroke: "#d3909e", "stroke-width": 2, fill: "none", opacity: 0.6 }));
  bunny.appendChild(el("path", { d: "M326 348 Q 316 356 304 350", stroke: "#d3909e", "stroke-width": 2, fill: "none", opacity: 0.6 }));

  // ---- head ----
  bunny.appendChild(el("path", {
    d: "M256 128 C 330 128, 376 186, 376 250 C 376 318, 322 356, 256 356 C 190 356, 136 318, 136 250 C 136 186, 182 128, 256 128 Z",
    fill: "url(#headGrad)", stroke: "#d99aa7", "stroke-width": 2
  }));

  // muzzle
  bunny.appendChild(el("ellipse", { cx: 256, cy: 288, rx: 62, ry: 46, fill: "#f6d6db", opacity: 0.9, filter: "url(#soft)" }));

  // cheeks
  bunny.appendChild(el("ellipse", { cx: 188, cy: 278, rx: 26, ry: 18, fill: "#f3bfc9", opacity: 0.7, filter: "url(#soft)" }));
  bunny.appendChild(el("ellipse", { cx: 324, cy: 278, rx: 26, ry: 18, fill: "#f3bfc9", opacity: 0.7, filter: "url(#soft)" }));

  // eyes — sleepy gentle lashed eyes (Bashful style)
  const eye = (cx) => {
    const g = el("g", {});
    // closed curved eye
    g.appendChild(el("path", {
      d: `M${cx - 26} 262 Q ${cx} ${cx === 226 ? 248 : 252}, ${cx + 26} 264`,
      stroke: "#5a4247", "stroke-width": 5, fill: "none",
      "stroke-linecap": "round"
    }));
    return g;
  };
  bunny.appendChild(eye(214));
  bunny.appendChild(eye(298));
  // small lashes
  bunny.appendChild(el("path", { d: "M190 258 L 180 250", stroke: "#5a4247", "stroke-width": 3, "stroke-linecap": "round" }));
  bunny.appendChild(el("path", { d: "M322 260 L 332 252", stroke: "#5a4247", "stroke-width": 3, "stroke-linecap": "round" }));

  // nose
  bunny.appendChild(el("path", {
    d: "M256 272 C 265 272, 272 278, 272 284 C 272 292, 262 298, 256 298 C 250 298, 240 292, 240 284 C 240 278, 247 272, 256 272 Z",
    fill: "#e59aa6", stroke: "#d3879a", "stroke-width": 1.5
  }));
  // mouth
  bunny.appendChild(el("path", { d: "M256 298 Q 256 308, 244 312", stroke: "#b07a84", "stroke-width": 3, fill: "none", "stroke-linecap": "round" }));
  bunny.appendChild(el("path", { d: "M256 298 Q 256 308, 268 312", stroke: "#b07a84", "stroke-width": 3, fill: "none", "stroke-linecap": "round" }));

  // head seam / stitch accents (Jellycat style)
  bunny.appendChild(el("path", { d: "M256 130 L 256 200", stroke: "#d3909e", "stroke-width": 2, opacity: 0.5, "stroke-dasharray": "6 5" }));

  // highlight on head
  bunny.appendChild(el("ellipse", { cx: 210, cy: 190, rx: 46, ry: 26, fill: "#ffdde3", opacity: 0.55, filter: "url(#soft2)", transform: "rotate(-20 210 190)" }));

  // fuzz texture dots
  const fuzz = el("g", { opacity: 0.25 });
  for (let i = 0; i < 60; i++) {
    const x = 170 + Math.random() * 172, y = 150 + Math.random() * 280;
    const r = 1 + Math.random() * 2;
    fuzz.appendChild(el("circle", { cx: x, cy: y, r, fill: "#ffe3e8" }));
  }
  bunny.appendChild(fuzz);
}