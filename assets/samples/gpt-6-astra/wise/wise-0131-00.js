async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.replaceChildren(canvas);
  stage.style.background = "#d9d9bf";
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 19731;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const r = (a, b) => a + rand() * (b - a);
  const pick = a => a[(rand() * a.length) | 0];
  function ellipse(x, y, rx, ry, color, angle = 0) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    ctx.fill();
  }
  function path(d, fill, stroke, width = 1) {
    const p = new Path2D(d);
    if (fill) { ctx.fillStyle = fill; ctx.fill(p); }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.stroke(p);
    }
  }
  function line(x, y, xx, yy, color, w) {
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(xx, yy);
    ctx.stroke();
  }

  // Warm Mediterranean air.
  let g = ctx.createLinearGradient(0, 0, 0, 340);
  g.addColorStop(0, "#a9c7cc");
  g.addColorStop(.58, "#dce0cd");
  g.addColorStop(1, "#efe2ba");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  g = ctx.createRadialGradient(67, 95, 1, 67, 95, 230);
  g.addColorStop(0, "rgba(255,249,213,.62)");
  g.addColorStop(1, "rgba(255,247,213,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 350);
  for (let i = 0; i < 30; i++) {
    ellipse(r(-30, 540), r(25, 140), r(30, 100), r(1, 5), "rgba(255,251,224,.035)");
  }

  // Aegean water and distant headlands.
  path("M0 276 Q65 261 112 272 Q180 254 244 269 Q321 251 387 265 Q450 249 512 257 L512 343 L0 343Z", "#9fae9d");
  path("M0 288 Q85 279 144 289 Q243 270 306 286 Q415 272 512 278 L512 340 L0 340Z", "#b8c5b3");
  path("M0 301 Q152 288 278 300 Q407 286 512 289 L512 345 L0 345Z", "#a8bec0");
  for (let i = 0; i < 110; i++) {
    let y = r(300, 342), x = r(0, 512);
    line(x, y, x + r(4, 45), y, "rgba(235,232,199,.18)", .55);
  }
  path("M0 308 Q53 289 99 301 Q147 311 192 304 Q218 311 252 323 L0 360Z", "#99a591");
  path("M512 306 Q477 288 448 302 Q410 305 379 321 Q349 324 315 343 L512 362Z", "#9da78d");

  // Cultivated hills, dry stone terraces, and a small, distant classical remnant.
  path("M0 339 Q79 319 139 339 Q214 347 287 334 Q380 318 512 345 L512 512 L0 512Z", "#b6b084");
  path("M0 358 Q80 333 167 358 Q262 383 357 344 Q436 326 512 350 L512 512 L0 512Z", "#b7ad7c");
  path("M0 378 Q82 357 170 378 Q270 399 358 370 Q444 348 512 372", null, "#8c8e6b", 6);
  path("M0 375 Q84 353 173 375 Q267 395 359 367 Q444 345 512 369", null, "#d1c59b", 2.5);
  path("M0 414 Q96 389 192 412 Q292 430 389 403 Q460 388 512 398", null, "#8e8c6a", 8);
  path("M0 410 Q96 385 192 408 Q292 426 389 399 Q460 384 512 394", null, "#d0bf8f", 2.5);
  for (let i = 0; i < 230; i++) {
    let x = r(0, 512), y = 375 + Math.sin(x / 71) * -9;
    if (rand() < .5) y = 411 - Math.sin(x / 63) * 9;
    ellipse(x, y + r(-2, 3), r(1, 3.5), r(.6, 1.6), pick(["#a39c78", "#c5b991", "#86866a"]));
  }

  ctx.save();
  ctx.globalAlpha = .68;
  path("M420 315 L460 314 L457 310 L425 310Z", "#d9d4b8");
  for (let i = 0; i < 5; i++) {
    let x = 426 + i * 6.3;
    path(`M${x} 310 L${x + .6} 290 L${x + 3} 290 L${x + 3.5} 310Z`, "#dfdbc3");
    line(x + 2.7, 292, x + 2.8, 308, "#afa98c", .7);
    ctx.fillStyle = "#e5ddc3";
    ctx.fillRect(x - .6, 289, 4.8, 2.3);
  }
  path("M422 288 L459 288 L441 281Z", "#d7d1b6");
  line(426, 286.5, 455, 286.5, "#b4b298", .7);
  ctx.restore();

  function distantTree(x, y, s) {
    path(`M${x - s * .09} ${y} Q${x + s * .03} ${y - s * .28} ${x - s * .02} ${y - s * .6}`, null, "#76785b", s * .1);
    for (let i = 0; i < 25; i++) {
      ellipse(x + r(-.55, .55) * s, y - s * .62 + r(-.21, .19) * s,
        r(.1, .24) * s, r(.08, .18) * s, pick(["#828f71", "#8d987b", "#a2aa87", "#758568"]));
    }
  }
  for (let i = 0; i < 20; i++) {
    let x = i * 29 + r(-7, 7);
    distantTree(x, r(342, 358), r(12, 19));
  }

  // Sun-baked earth and a winding footpath.
  g = ctx.createLinearGradient(0, 380, 0, 512);
  g.addColorStop(0, "rgba(188,174,123,0)");
  g.addColorStop(.5, "#bca877");
  g.addColorStop(1, "#a79b68");
  ctx.fillStyle = g;
  ctx.fillRect(0, 380, 512, 132);
  path("M402 512 Q334 469 354 438 Q376 408 445 389 Q393 416 384 438 Q371 466 478 512Z", "#d2bd90");
  for (let i = 0; i < 2900; i++) {
    const x = r(0, 512), y = r(360, 512);
    ellipse(x, y, r(.25, 1.6), r(.2, .65),
      pick(["rgba(235,215,159,.30)", "rgba(88,91,53,.23)", "rgba(146,118,69,.24)"]));
  }
  ctx.save();
  ctx.translate(263, 440);
  ctx.scale(1, .22);
  g = ctx.createRadialGradient(0, 0, 3, 0, 0, 170);
  g.addColorStop(0, "rgba(46,54,30,.46)");
  g.addColorStop(.65, "rgba(53,66,37,.24)");
  g.addColorStop(1, "rgba(53,66,37,0)");
  ctx.fillStyle = g;
  ctx.fillRect(-175, -175, 350, 350);
  ctx.restore();

  // The crown is made of thousands of small lanceolate olive leaves.
  const masses = [
    [94,188,41,30],[110,153,45,31],[137,122,43,30],[179,106,42,31],
    [225,102,48,30],[274,99,44,28],[318,113,44,32],[359,134,40,28],
    [393,163,41,29],[417,195,32,29],[385,218,45,29],[342,225,40,31],
    [306,194,42,34],[256,177,38,35],[208,165,43,37],[164,180,44,35],
    [119,218,41,28],[163,237,39,26],[210,220,34,28],[281,230,33,28],
    [341,164,43,34],[151,147,39,30],[228,136,40,29],[280,137,45,29],
    [88,211,24,23],[405,233,26,19],[188,262,26,18]
  ];
  function foliage(m, count, front = false) {
    const [cx, cy, rx, ry] = m;
    for (let i = 0; i < count; i++) {
      let a = r(0, Math.PI * 2), rr = Math.sqrt(rand());
      let x = cx + Math.cos(a) * rr * rx;
      let y = cy + Math.sin(a) * rr * ry;
      const lit = (cy - y) / ry + (cx - x) / rx * .3 + r(-.7, .7);
      let colors = lit > .2
        ? ["#aeb68c", "#b9c09b", "#97a781", "#c3c7a5", "#8f9e75"]
        : ["#607652", "#748464", "#879572", "#4f684a", "#96a17d"];
      if (!front) colors = ["#536a49", "#687c55", "#748562", "#8c9870", "#435e42"];
      let angle = r(-Math.PI, Math.PI);
      const length = r(2.3, 5.6);
      ellipse(x, y, length, r(.65, 1.35), pick(colors), angle);
      if (front && rand() < .17) {
        line(x - Math.cos(angle) * length * .6, y - Math.sin(angle) * length * .6,
          x + Math.cos(angle) * length * .7, y + Math.sin(angle) * length * .7,
          "rgba(223,224,181,.40)", .32);
      }
    }
  }
  masses.forEach(m => foliage(m, 240));

  // Ancient hollow trunk, with twisting, split limbs.
  const trunk = "M214 440 C222 423 226 402 223 383 C220 364 230 344 226 326 C222 306 208 290 194 278 C181 265 169 249 160 230 L171 224 C183 247 202 259 217 269 C230 277 239 289 245 296 C249 278 247 256 255 234 L267 227 C262 256 269 282 267 307 C274 296 282 285 295 274 C314 260 327 242 333 219 L343 219 C343 247 329 269 313 287 C297 305 288 323 283 342 C277 364 277 384 282 406 C284 418 295 429 308 438 C288 438 275 432 267 428 C256 438 245 439 234 438 L207 449Z";
  g = ctx.createLinearGradient(210, 0, 289, 0);
  g.addColorStop(0, "#77745a");
  g.addColorStop(.23, "#a89b77");
  g.addColorStop(.43, "#7c765c");
  g.addColorStop(.66, "#595b47");
  g.addColorStop(.84, "#8c8264");
  g.addColorStop(1, "#b3a17b");
  path(trunk, g, "#6e7055", .8);

  const branches = [
    ["M231 315 C213 289 178 282 153 262 C128 242 126 214 116 191", 12],
    ["M171 272 C150 256 120 259 104 240 C92 225 94 212 91 202", 6],
    ["M212 290 C199 267 203 242 193 221 C185 201 171 177 159 162", 9],
    ["M252 295 C241 270 233 246 237 220 C241 195 224 174 212 154", 11],
    ["M260 255 C270 229 280 203 276 181 C272 156 282 132 291 117", 8],
    ["M301 291 C329 272 359 268 376 248 C387 234 390 213 394 198", 9],
    ["M329 254 C337 228 328 209 337 187 C346 167 352 151 353 139", 7],
    ["M194 223 C172 220 153 210 137 190", 5],
    ["M239 220 C217 207 203 193 192 177", 5],
    ["M277 196 C298 178 319 169 327 151", 5],
    ["M152 261 C149 239 162 222 164 206", 4],
    ["M376 247 C401 244 415 233 422 220", 4],
    ["M221 175 C205 151 194 137 179 125", 4]
  ];
  for (const [d, w] of branches) {
    path(d, null, "#676a50", w);
    path(d, null, "#a59974", w * .38);
  }
  for (let i = 0; i < 100; i++) {
    const m = pick(masses), x = m[0] + r(-20, 20), y = m[1] + r(-8, 20);
    line(x, y + r(5, 16), x + r(-15, 15), y - r(8, 22), "#737b59", r(.5, 1.2));
  }

  // Bark ridges follow the torsion of the wood rather than a flat texture.
  ctx.save();
  ctx.clip(new Path2D(trunk));
  for (let i = 0; i < 125; i++) {
    let x = r(211, 295), y = r(281, 444), len = r(10, 77);
    let bend = r(-18, 18);
    path(`M${x} ${y} C${x + bend} ${y - len * .35} ${x - 8 + bend} ${y - len * .7} ${x + r(-10, 10)} ${y - len}`,
      null, pick(["#514f3d", "#66634c", "#8f896a", "#b6a983", "#c0b08a", "#747057"]), r(.5, 2.2));
  }
  path("M239 423 C246 402 233 384 241 365 C250 347 253 331 249 312 C265 332 267 352 258 374 C253 390 263 405 253 423Z", "#464b39");
  path("M239 420 C248 397 236 381 244 362 C254 344 253 326 249 315", null, "#b1a17c", 3);
  path("M253 420 C260 402 247 391 257 371 C267 349 260 332 256 328", null, "#777257", 2.4);
  ellipse(269, 387, 5, 11, "#5c5c45", -.2);
  ctx.strokeStyle = "#aaa07a";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.ellipse(269, 387, 7, 14, -.2, .4, Math.PI * 1.85);
  ctx.stroke();
  for (let i = 0; i < 140; i++) {
    ellipse(r(218, 283), r(302, 439), r(.3, 1.7), r(.5, 2.2), pick(["rgba(203,198,153,.35)", "rgba(61,65,45,.25)"]));
  }
  ctx.restore();
  path("M233 414 C225 429 214 438 196 445 C215 444 229 438 242 432", "#8b8361");
  path("M272 416 C279 433 301 437 321 443 C297 443 276 440 261 430", "#827b59");
  path("M247 424 C245 439 239 446 224 452 C241 451 254 444 263 435", "#9d8f69");
  path("M233 420 Q226 436 207 442", null, "#b5a27b", 1.6);
  path("M276 424 Q289 436 309 440", null, "#b4a17a", 1.4);

  masses.forEach((m, i) => {
    foliage([m[0] - 2, m[1] - 4, m[2], m[3] * .88], i % 4 === 0 ? 185 : 255, true);
  });

  // Fine protruding sprays and a few ripe olives.
  for (let i = 0; i < 130; i++) {
    const m = pick(masses), a = r(0, Math.PI * 2);
    const x = m[0] + Math.cos(a) * m[2] * r(.75, 1.05);
    const y = m[1] + Math.sin(a) * m[3] * r(.75, 1.05);
    const dx = Math.cos(a) * r(7, 14), dy = Math.sin(a) * r(7, 14);
    line(x, y, x + dx, y + dy, "#7e8962", .5);
    for (let k = 0; k < 3; k++) {
      let t = k / 3;
      ellipse(x + dx * t - dy * .2, y + dy * t + dx * .2, r(3, 5), .9,
        pick(["#b6bf99", "#9baa85", "#849870", "#bdc5a4"]), a + .65);
      ellipse(x + dx * t + dy * .2, y + dy * t - dx * .2, r(3, 5), .85,
        pick(["#a3b08b", "#788f66", "#c0c7a3"]), a - .65);
    }
    if (i % 4 === 0) {
      ellipse(x, y + 4, 1.5, 2.2, pick(["#414d35", "#4f5b37", "#747e42"]), -.2);
      ellipse(x - .45, y + 3.1, .4, .6, "#a4ac77");
    }
  }

  // Wild grasses, limestone fragments, and tiny flowers at the roots.
  for (let i = 0; i < 690; i++) {
    let x = r(0, 512), y = r(413, 516);
    if (x > 357 && x < 447 && y > 454 && rand() < .82) continue;
    const h = r(2, 12) * ((y - 370) / 145);
    path(`M${x} ${y} Q${x + r(-3, 3)} ${y - h * .6} ${x + r(-5, 5)} ${y - h}`,
      null, pick(["#7e8250", "#94945b", "#c9ba7b", "#d5c38a", "#6e784c"]), r(.45, 1));
    if (rand() < .07) ellipse(x, y - h, r(.7, 1.2), .7, "#e8dbad");
  }
  for (let i = 0; i < 75; i++) {
    const x = r(0, 512), y = r(430, 512), s = r(1, 4);
    ellipse(x + 1, y + 1, s * 1.25, s * .5, "rgba(67,66,43,.19)");
    path(`M${x - s} ${y} L${x - s * .5} ${y - s * .65} L${x + s * .6} ${y - s * .5} L${x + s} ${y + .3}Z`,
      pick(["#c6b78f", "#d6c69e", "#a89e7a"]));
  }

  // Subtle photographic grain and soft edge falloff.
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const pixels = ctx.getImageData(0, 0, 1024, 1024);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const n = (rand() - .5) * 6;
    pixels.data[i] += n;
    pixels.data[i + 1] += n;
    pixels.data[i + 2] += n;
  }
  ctx.putImageData(pixels, 0, 0);
  ctx.scale(2, 2);
  g = ctx.createRadialGradient(252, 238, 160, 252, 238, 370);
  g.addColorStop(0, "rgba(58,55,30,0)");
  g.addColorStop(1, "rgba(58,55,30,.17)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
}