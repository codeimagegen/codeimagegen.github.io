async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#fff;";
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", ns);

  const add = (tag, attrs, parent = svg) => {
    const e = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v);
    parent.appendChild(e);
    return e;
  };

  const defs = add("defs");
  const filter = add("filter", { id: "rough", x: "-10%", y: "-10%", width: "120%", height: "120%" }, defs);
  add("feTurbulence", { type: "fractalNoise", baseFrequency: ".025", numOctaves: "2", seed: "8", result: "noise" }, filter);
  add("feDisplacementMap", { in: "SourceGraphic", in2: "noise", scale: ".7", xChannelSelector: "R", yChannelSelector: "G" }, filter);
  const hatch = add("pattern", { id: "hatch", width: "7", height: "7", patternUnits: "userSpaceOnUse", patternTransform: "rotate(25)" }, defs);
  add("path", { d: "M0 0V7", stroke: "#656565", "stroke-width": ".7", opacity: ".38" }, hatch);
  const paper = add("filter", { id: "paper", x: "-5%", y: "-5%", width: "110%", height: "110%" }, defs);
  add("feTurbulence", { type: "fractalNoise", baseFrequency: ".8", numOctaves: "3", seed: "4", result: "n" }, paper);
  add("feColorMatrix", { in: "n", type: "saturate", values: "0", result: "g" }, paper);
  add("feBlend", { in: "SourceGraphic", in2: "g", mode: "multiply" }, paper);

  add("rect", { x: 9, y: 9, width: 494, height: 494, fill: "#fff", stroke: "#111", "stroke-width": "1.5" });
  add("rect", { x: 17, y: 17, width: 478, height: 478, fill: "none", stroke: "#333", "stroke-width": ".5", "stroke-dasharray": "1 3", opacity: ".7" });

  const ink = { stroke: "#171717", fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" };
  const thin = { ...ink, "stroke-width": ".8" };
  const medium = { ...ink, "stroke-width": "1.35" };
  const strong = { ...ink, "stroke-width": "2" };

  add("path", { d: "M25 453 C115 446 195 458 273 451 C361 443 429 449 490 454", ...thin, opacity: ".55" });
  add("path", { d: "M34 462 C130 458 194 465 270 460 C361 455 425 460 480 461", ...thin, opacity: ".34" });

  // distant landscaping
  add("path", { d: "M24 383 C45 355 64 350 88 369 C103 345 137 349 148 378 C171 356 201 360 215 388 L215 420 L24 420Z", ...medium });
  add("path", { d: "M296 388 C313 355 343 356 356 379 C371 346 407 349 420 370 C446 350 474 362 489 391 L489 420 L296 420Z", ...medium });
  [42, 58, 78, 100, 119, 139, 310, 333, 356, 381, 405, 431, 460].forEach((x, i) => {
    const h = 18 + (i % 4) * 8;
    add("path", { d: `M${x} 402 C${x - 3} ${402 - h} ${x + 4} ${389 - h} ${x + 7} ${402 - h / 3}`, ...thin });
  });

  // house shadow
  add("path", { d: "M74 414 C151 405 359 405 438 414 L458 425 C343 437 153 437 57 425Z", fill: "url(#hatch)", stroke: "#444", "stroke-width": ".8" });

  // main house facade
  add("path", { d: "M91 405 L91 190 L256 96 L421 190 L421 405 Z", fill: "#fff", ...strong });
  // side plane shading
  add("path", { d: "M91 190 L256 96 L256 405 L91 405Z", fill: "url(#hatch)", opacity: ".45" });
  add("path", { d: "M256 96 L421 190 L421 405 L256 405Z", fill: "none", ...medium });

  // roof planes and ridge
  add("path", { d: "M70 194 L249 78 L442 194 L425 205 L256 111 L91 204Z", fill: "#fff", ...strong });
  add("path", { d: "M83 187 L256 86 L432 191", ...medium });
  add("path", { d: "M94 174 L256 88 L418 174", ...thin, "stroke-dasharray": "2 4", opacity: ".7" });
  for (let i = 0; i < 15; i++) {
    const x = 112 + i * 19;
    add("path", { d: `M${x} 164 L${x + 26} 176`, ...thin, opacity: ".42" });
  }
  add("path", { d: "M71 194 L92 207", ...medium });
  add("path", { d: "M421 207 L442 194", ...medium });

  // chimney
  add("path", { d: "M355 132 L355 91 L382 91 L382 149 L369 141Z", fill: "#fff", ...medium });
  add("path", { d: "M351 91 L383 91", ...strong });
  add("path", { d: "M357 102 L382 102 M357 115 L382 115", ...thin, opacity: ".55" });

  // foundation
  add("path", { d: "M82 405 L430 405 L438 414 L74 414Z", fill: "url(#hatch)", stroke: "#171717", "stroke-width": "1.3" });

  // entrance porch
  add("path", { d: "M199 405 L199 283 L313 283 L313 405", fill: "#fff", ...strong });
  add("path", { d: "M188 283 L256 253 L324 283Z", fill: "url(#hatch)", ...medium });
  add("path", { d: "M188 283 L324 283", ...strong });
  add("path", { d: "M199 405 L190 420 M313 405 L322 420", ...medium });
  add("path", { d: "M188 419 L324 419", ...strong });
  [207, 222, 237, 252, 267, 282, 297].forEach(x => add("path", { d: `M${x} 292 L${x} 402`, ...thin, opacity: ".55" }));
  add("path", { d: "M216 405 L216 326 L296 326 L296 405", fill: "#fff", ...medium });
  add("path", { d: "M222 322 L256 304 L290 322", ...medium });
  add("path", { d: "M220 333 L292 333 M220 345 L292 345", ...thin, opacity: ".45" });
  add("path", { d: "M256 333 L256 405", ...thin });
  add("circle", { cx: 274, cy:369, r: 2.2, fill: "#171717" });
  add("path", { d: "M198 405 L314 405", ...strong });

  // windows helper
  function windowUnit(x, y, w, h, upper = false) {
    add("rect", { x, y, width: w, height: h, fill: upper ? "#fff" : "#fafafa", ...medium });
    add("path", { d: `M${x + w / 2} ${y} V${y + h} M${x} ${y + h * .52} H${x + w}`, ...thin });
    add("path", { d: `M${x - 4} ${y - 3} H${x + w + 4} M${x - 4} ${y + h + 4} H${x + w + 4}`, ...medium });
    add("path", { d: `M${x + 2} ${y + 3} L${x + w - 2} ${y + h - 3}`, ...thin, opacity: ".24" });
  }

  // upper windows
  windowUnit(122, 191, 48, 54);
  windowUnit(192, 158, 46, 61);
  windowUnit(274, 158, 46, 61);
  windowUnit(342, 191, 48, 54);
  // lower windows
  windowUnit(112, 306, 59, 67);
  windowUnit(341, 306, 59, 67);
  // window lintels and trim
  [112,192,274,342,112,341].forEach(x => add("path", { d: `M${x-7} 282 L${x+66} 282`, ...medium, opacity: ".9" }));
  add("path", { d: "M102 379 L184 379 M328 379 L411 379", ...strong });
  add("path", { d: "M102 382 L184 382 M328 382 L411 382", ...thin });

  // front steps
  add("path", { d: "M194 420 L318 420 L329 430 L183 430Z", fill: "#fff", ...medium });
  add("path", { d: "M183 430 L329 430 L339 439 L174 439Z", fill: "#fff", ...medium });
  add("path", { d: "M174 439 L339 439", ...strong });

  // porch columns
  [199, 313].forEach(x => {
    add("path", { d: `M${x - 6} 286 L${x + 6} 286 L${x + 8} 405 L${x - 8} 405Z`, fill: "#fff", ...medium });
    add("path", { d: `M${x - 9} 405 L${x + 9} 405`, ...strong });
  });

  // lawn and foreground plants
  add("path", { d: "M44 435 C82 421 119 426 153 437 C192 449 220 440 257 442 C300 444 334 449 369 436 C407 422 452 427 478 439", ...thin });
  [52, 72, 91, 421, 443, 463].forEach((x, i) => {
    add("path", { d: `M${x} 436 C${x - 5} 423 ${x - 4} 414 ${x + 1} 405 M${x + 4} 436 C${x + 12} 420 ${x + 13} 416 ${x + 12} 408`, ...thin });
    add("path", { d: `M${x + 1} 420 C${x - 5} 415 ${x - 8} 415 ${x - 10} 411`, ...thin });
  });

  // sketch annotation lines
  add("path", { d: "M53 474 H151 M53 474 V478 M151 474 V478", ...thin, opacity: ".65" });
  add("path", { d: "M357 474 H460 M357 474 V478 M460 474 V478", ...thin, opacity: ".65" });
  add("path", { d: "M256 45 L256 58 M250 54 H262", ...thin, opacity: ".55" });

  svg.setAttribute("filter", "url(#rough)");
  stage.appendChild(svg);
}