async function render(stage) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "An ancient olive tree overlooking the Greek countryside");

  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const add = (tag, attrs, parent = svg) => {
    const el = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    parent.appendChild(el);
    return el;
  };

  const defs = add("defs", {});
  const sky = add("linearGradient", { id: "sky", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  [["0%", "#a9c8cf"], ["48%", "#e6ddc6"], ["100%", "#f1d9a8"]].forEach(([o, c]) =>
    add("stop", { offset: o, "stop-color": c }, sky)
  );
  const hills = add("linearGradient", { id: "hills", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  [["0%", "#87978a"], ["100%", "#536a58"]].forEach(([o, c]) =>
    add("stop", { offset: o, "stop-color": c }, hills)
  );
  const bark = add("linearGradient", { id: "bark", x1: "0", y1: "0", x2: "1", y2: "0" }, defs);
  [["0%", "#4c382b"], ["28%", "#806247"], ["53%", "#49382d"], ["78%", "#71543c"], ["100%", "#392f27"]].forEach(([o, c]) =>
    add("stop", { offset: o, "stop-color": c }, bark)
  );
  const leafGrad = add("linearGradient", { id: "leaf", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  [["0%", "#9ca27a"], ["48%", "#64734f"], ["100%", "#394d3b"]].forEach(([o, c]) =>
    add("stop", { offset: o, "stop-color": c }, leafGrad)
  );
  const oliveGrad = add("radialGradient", { id: "olive", cx: "30%", cy: "25%" }, defs);
  [["0%", "#a4a46b"], ["55%", "#626b3d"], ["100%", "#35412c"]].forEach(([o, c]) =>
    add("stop", { offset: o, "stop-color": c }, oliveGrad)
  );
  const shadow = add("filter", { id: "soft", x: "-30%", y: "-30%", width: "160%", height: "160%" }, defs);
  add("feGaussianBlur", { stdDeviation: "12" }, shadow);
  const canopyClip = add("clipPath", { id: "canopyClip" }, defs);
  add("path", {
    d: "M61 211 C53 168 83 132 105 112 C106 75 150 48 185 62 C210 20 257 30 277 57 C312 20 357 43 366 71 C409 59 444 91 434 125 C467 148 467 191 445 212 C457 246 423 276 393 268 C369 304 328 299 306 279 C278 312 235 296 220 278 C187 303 148 284 144 261 C105 278 72 250 82 223 C72 221 67 217 61 211 Z"
  }, canopyClip);

  add("rect", { x: 0, y: 0, width: 512, height: 512, fill: "url(#sky)" });
  add("circle", { cx: 395, cy: 116, r: 52, fill: "#f6e6bb", opacity: ".35", filter: "url(#soft)" });
  add("circle", { cx: 395, cy: 116, r: 25, fill: "#f6e6c5", opacity: ".65" });

  add("path", { d: "M0 259 L48 217 91 240 137 202 177 237 221 211 267 240 311 207 365 235 418 204 512 239 512 335 0 335Z", fill: "#9ca89a", opacity: ".65" });
  add("path", { d: "M0 278 Q92 252 172 272 T333 266 T512 276 L512 350 0 350Z", fill: "#9eb2ab", opacity: ".75" });
  for (let i = 0; i < 8; i++) {
    add("path", {
      d: `M${i * 76 - 20} ${285 + i % 3 * 7} q38 -5 76 1`,
      fill: "none", stroke: "#e0d8c1", "stroke-width": "1.2", opacity: ".45"
    });
  }
  add("path", { d: "M0 321 Q93 291 178 316 Q268 344 352 306 Q431 278 512 315 L512 512 0 512Z", fill: "url(#hills)" });
  add("path", { d: "M0 373 Q101 340 185 367 T359 365 T512 344", fill: "none", stroke: "#b8a77c", "stroke-width": "3", opacity: ".75" });
  add("path", { d: "M0 411 Q92 382 173 399 T330 399 T512 377", fill: "none", stroke: "#c7b385", "stroke-width": "2.5", opacity: ".7" });
  add("path", { d: "M0 455 Q113 423 211 441 T394 433 T512 421", fill: "none", stroke: "#bba779", "stroke-width": "2", opacity: ".6" });

  // Distant cultivated olive groves
  for (let i = 0; i < 20; i++) {
    const x = 8 + i * 26;
    const y = 326 + (i % 4) * 9;
    add("path", { d: `M${x} ${y + 12} q4 -13 9 0 M${x - 3} ${y + 4} q7 -10 14 0`, fill: "none", stroke: "#4e624d", "stroke-width": "2", opacity: ".55" });
  }

  // A low, weathered fieldstone terrace
  add("path", { d: "M0 479 Q92 463 170 474 L186 512 H0Z", fill: "#8c8068" });
  add("path", { d: "M0 481 Q87 465 170 477", fill: "none", stroke: "#c0ad86", "stroke-width": "4" });
  for (let i = 0; i < 7; i++) {
    const x = i * 27;
    add("path", { d: `M${x} ${488 + (i % 2) * 10} l22 -3 7 13 -29 3Z`, fill: i % 2 ? "#756d5b" : "#a19376", stroke: "#625d4f", "stroke-width": "1", opacity: ".9" });
  }

  // The tree's great, twisted boughs
  const branches = add("g", { fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" });
  [
    ["M261 478 C247 425 265 389 254 345 C248 312 261 281 251 245", 44, "#44352b"],
    ["M254 378 C218 342 182 322 146 282 C126 259 111 231 93 210", 22, "#51402f"],
    ["M251 347 C215 321 196 287 177 251 C161 221 151 190 135 165", 17, "#604a35"],
    ["M259 357 C293 322 324 297 350 264 C373 234 395 214 426 199", 21, "#493a2d"],
    ["M256 319 C278 282 297 249 313 213 C326 184 347 161 371 143", 16, "#574332"],
    ["M264 396 C302 374 332 348 371 334 C395 324 415 310 435 288", 17, "#574332"],
    ["M246 333 C219 294 214 259 204 221 C198 190 184 164 169 137", 13, "#71563a"],
    ["M287 315 C316 296 338 272 359 239 C379 210 395 179 414 157", 12, "#604933"],
    ["M222 356 C190 353 160 341 135 322", 13, "#58432f"],
    ["M291 358 C325 347 351 326 379 303", 12, "#51402f"]
  ].forEach(([d, w, c]) => add("path", { d, stroke: c, "stroke-width": w }, branches));

  // Sculpted, deeply furrowed trunk
  add("path", {
    d: "M226 512 C233 478 222 446 231 414 C237 389 226 368 238 343 C245 327 248 303 247 281 C246 261 253 243 263 229 C272 250 281 270 278 294 C277 322 292 342 286 368 C281 393 294 418 287 446 C283 472 297 490 301 512Z",
    fill: "url(#bark)", stroke: "#352c25", "stroke-width": "3"
  });
  add("path", { d: "M248 500 C256 460 243 432 255 398 C262 375 249 348 260 323 C269 300 259 275 266 251", fill: "none", stroke: "#b08a5e", "stroke-width": "5", opacity: ".62", "stroke-linecap": "round" });
  add("path", { d: "M279 505 C269 472 284 443 273 411 C266 389 283 367 274 344 C267 323 282 302 274 278", fill: "none", stroke: "#2e2924", "stroke-width": "5", opacity: ".8", "stroke-linecap": "round" });
  add("path", { d: "M235 474 C250 463 265 465 286 475 M237 438 C252 426 274 429 287 441 M239 390 C252 380 273 383 283 393", fill: "none", stroke: "#b18a5d", "stroke-width": "2", opacity: ".65" });
  add("path", { d: "M218 512 Q240 491 258 505 Q278 487 307 512Z", fill: "#594331" });

  // Dense silver-green olive foliage
  const foliage = add("g", { "clip-path": "url(#canopyClip)" });
  const canopyCenters = [
    [116, 169, 58, 61], [176, 118, 66, 65], [251, 112, 72, 68],
    [329, 119, 66, 62], [397, 160, 48, 58], [141, 224, 60, 43],
    [218, 207, 72, 64], [306, 207, 68, 62], [378, 226, 54, 42]
  ];
  for (let i = 0; i < 760; i++) {
    const center = canopyCenters[Math.floor(rand() * canopyCenters.length)];
    const a = rand() * Math.PI * 2;
    const radius = Math.sqrt(rand());
    const x = center[0] + Math.cos(a) * center[2] * radius;
    const y = center[1] + Math.sin(a) * center[3] * radius;
    const length = 11 + rand() * 17;
    const width = 2.2 + rand() * 2.2;
    const angle = -72 + rand() * 144;
    const color = ["#536648", "#71805a", "#87916a", "#a0a17a", "#43583e", "#687958"][Math.floor(rand() * 6)];
    add("ellipse", {
      cx: x.toFixed(1), cy: y.toFixed(1), rx: (length / 2).toFixed(1), ry: width.toFixed(1),
      fill: color, opacity: (0.68 + rand() * 0.3).toFixed(2),
      transform: `rotate(${angle.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`
    }, foliage);
    if (i % 5 === 0) {
      add("path", {
        d: `M${(x - length * 0.42).toFixed(1)} ${y.toFixed(1)} Q${x.toFixed(1)} ${(y + (rand() - .5) * 2).toFixed(1)} ${(x + length * .42).toFixed(1)} ${y.toFixed(1)}`,
        fill: "none", stroke: "#c1b990", "stroke-width": ".55", opacity: ".52",
        transform: `rotate(${angle.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`
      }, foliage);
    }
  }

  // A few ripe olives tucked among the leaves
  for (let i = 0; i < 29; i++) {
    const center = canopyCenters[Math.floor(rand() * canopyCenters.length)];
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand());
    const x = center[0] + Math.cos(a) * center[2] * r;
    const y = center[1] + Math.sin(a) * center[3] * r;
    add("path", { d: `M${x.toFixed(1)} ${(y - 7).toFixed(1)} q-3 -5 -6 -6`, fill: "none", stroke: "#594b34", "stroke-width": "1" }, foliage);
    add("ellipse", { cx: x.toFixed(1), cy: y.toFixed(1), rx: "3.7", ry: "5.2", fill: "url(#olive)", transform: `rotate(${Math.round(rand() * 35 - 17)} ${x.toFixed(1)} ${y.toFixed(1)})` }, foliage);
  }

  // Small sunlit leaves at the canopy edge
  for (let i = 0; i < 34; i++) {
    const x = 75 + rand() * 355;
    const y = 58 + rand() * 206;
    add("ellipse", {
      cx: x.toFixed(1), cy: y.toFixed(1), rx: "9", ry: "2.4",
      fill: "#c0b98d", opacity: ".48",
      transform: `rotate(${Math.round(rand() * 110 - 55)} ${x.toFixed(1)} ${y.toFixed(1)})`
    }, foliage);
  }

  // A few foreground grasses and wildflowers
  for (let i = 0; i < 32; i++) {
    const x = rand() * 512;
    const y = 492 + rand() * 18;
    const h = 8 + rand() * 15;
    add("path", { d: `M${x.toFixed(1)} ${y.toFixed(1)} q${(rand() * 8 - 4).toFixed(1)} ${(-h * .6).toFixed(1)} ${(rand() * 12 - 6).toFixed(1)} ${(-h).toFixed(1)}`, fill: "none", stroke: i % 3 ? "#394f38" : "#aaa16e", "stroke-width": "1.5", opacity: ".8" });
  }

  stage.replaceChildren(svg);
  stage.style.overflow = "hidden";
}