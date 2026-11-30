async function render(stage) {
  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block";
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.imageSmoothingEnabled = true;

  let seed = 58291;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const path = d => new Path2D(d);

  function ellipse(x, y, rx, ry, fill, rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.restore();
  }

  function strokePath(d, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke(path(d));
    ctx.restore();
  }

  // Forest light and distant foliage
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#b9c9ad");
  sky.addColorStop(.38, "#d5d8bd");
  sky.addColorStop(.72, "#8b9871");
  sky.addColorStop(1, "#566043");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  const glow = ctx.createRadialGradient(220, 126, 8, 220, 126, 265);
  glow.addColorStop(0, "rgba(255,255,224,.76)");
  glow.addColorStop(.42, "rgba(230,235,196,.24)");
  glow.addColorStop(1, "rgba(77,93,57,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 400);

  // Distant trunks
  for (let i = 0; i < 28; i++) {
    const x = -15 + i * 20 + rnd() * 12;
    const w = 7 + rnd() * 13;
    const lean = (rnd() - .5) * 24;
    const g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, "rgba(42,49,31,.45)");
    g.addColorStop(.45, "rgba(100,91,58,.55)");
    g.addColorStop(1, "rgba(31,43,27,.55)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, 386);
    ctx.lineTo(x + lean - w * .15, -20);
    ctx.lineTo(x + lean + w, -20);
    ctx.lineTo(x + w * 1.35, 386);
    ctx.closePath();
    ctx.fill();
  }

  // Canopy clusters
  const canopyColors = [
    "rgba(21,49,31,.76)", "rgba(38,69,40,.68)",
    "rgba(67,91,50,.59)", "rgba(93,111,61,.48)",
    "rgba(20,42,27,.65)"
  ];
  for (let i = 0; i < 210; i++) {
    const x = rnd() * 550 - 20;
    const y = rnd() < .72 ? rnd() * 170 - 30 : 115 + rnd() * 145;
    const r = 7 + rnd() * 23;
    ellipse(x, y, r * (1.05 + rnd()), r * .62, canopyColors[(rnd() * canopyColors.length) | 0], rnd() * .8);
  }

  // Fine openings in canopy
  for (let i = 0; i < 42; i++) {
    const x = 35 + rnd() * 440;
    const y = 18 + rnd() * 210;
    const r = 2 + rnd() * 8;
    ellipse(x, y, r, r * .55, `rgba(239,239,198,${.08 + rnd() * .22})`);
  }

  // Midground brush
  for (let i = 0; i < 75; i++) {
    const x = rnd() * 512;
    const y = 250 + rnd() * 115;
    const r = 5 + rnd() * 22;
    ellipse(x, y, r * 1.4, r * .55, `rgba(${35 + rnd() * 38},${61 + rnd() * 45},${30 + rnd() * 30},${.25 + rnd() * .35})`, rnd() * Math.PI);
  }

  // Ground
  const ground = ctx.createLinearGradient(0, 330, 0, 512);
  ground.addColorStop(0, "#737b58");
  ground.addColorStop(.42, "#656b49");
  ground.addColorStop(1, "#3f4430");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 330, 512, 182);

  // Scattered forest-floor texture
  for (let i = 0; i < 420; i++) {
    const x = rnd() * 512;
    const y = 330 + rnd() * 182;
    const len = 2 + rnd() * 17;
    ctx.strokeStyle = rnd() > .52
      ? `rgba(39,48,27,${.12 + rnd() * .3})`
      : `rgba(177,169,109,${.08 + rnd() * .22})`;
    ctx.lineWidth = .5 + rnd() * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - .5) * len, y + rnd() * 5);
    ctx.stroke();
  }

  // Dinosaur cast shadow
  ctx.save();
  ctx.filter = "blur(10px)";
  ellipse(346, 410, 151, 25, "rgba(18,25,15,.45)", -.03);
  ctx.restore();

  // Dinosaur body silhouette
  const dinoBody = path(`
    M 205 225
    C 226 196, 275 179, 330 188
    C 361 193, 383 207, 400 224
    C 424 249, 427 277, 412 299
    C 397 320, 368 326, 330 318
    C 301 312, 278 302, 253 298
    C 223 294, 195 302, 162 314
    C 131 325, 91 329, 61 318
    C 105 306, 130 285, 155 259
    C 173 240, 188 230, 205 225 Z
  `);
  const dinoGrad = ctx.createLinearGradient(170, 170, 405, 330);
  dinoGrad.addColorStop(0, "#556f4a");
  dinoGrad.addColorStop(.35, "#385a3c");
  dinoGrad.addColorStop(.72, "#274833");
  dinoGrad.addColorStop(1, "#172f25");
  ctx.fillStyle = dinoGrad;
  ctx.fill(dinoBody);

  // Neck and head
  const dinoNeck = path(`
    M 347 218
    C 356 176, 351 126, 373 89
    C 389 63, 413 52, 449 59
    C 470 63, 489 75, 492 91
    C 494 106, 477 111, 458 111
    C 444 111, 435 119, 438 132
    C 448 166, 451 206, 429 253
    C 415 281, 392 291, 370 274
    C 349 258, 343 241, 347 218 Z
  `);
  const neckGrad = ctx.createLinearGradient(355, 65, 437, 275);
  neckGrad.addColorStop(0, "#466d48");
  neckGrad.addColorStop(.45, "#31553a");
  neckGrad.addColorStop(1, "#1e3d2d");
  ctx.fillStyle = neckGrad;
  ctx.fill(dinoNeck);

  // Dinosaur jaw and brow
  ctx.fillStyle = "#274936";
  ctx.fill(path(`
    M 385 76 C 407 54, 452 55, 481 74
    C 496 84, 500 96, 489 103
    C 472 112, 433 105, 397 103
    C 378 102, 372 92, 385 76 Z
  `));
  ctx.fillStyle = "#1b3529";
  ctx.fill(path(`
    M 397 101 C 426 99, 463 105, 487 99
    C 476 115, 439 119, 405 111
    C 397 109, 393 105, 397 101 Z
  `));

  // Mouth line and teeth
  strokePath("M397 101 C426 105,462 108,487 98", "#0b1914", 2.4, .9);
  for (let i = 0; i < 8; i++) {
    const x = 414 + i * 8.3;
    ctx.fillStyle = "rgba(215,213,171,.8)";
    ctx.beginPath();
    ctx.moveTo(x, 104);
    ctx.lineTo(x + 2.5, 110 + rnd() * 3);
    ctx.lineTo(x + 5, 104.5);
    ctx.fill();
  }

  // Eye
  ellipse(450, 82, 5.5, 4.5, "#101c13", -.2);
  ellipse(451.5, 80.5, 1.5, 1.3, "#d2be63");
  strokePath("M438 74 C448 68,460 70,466 76", "#203b2c", 4);

  // Hind legs
  const leftLeg = path(`
    M 283 286 C 298 284, 320 289, 329 303
    C 330 331, 321 359, 317 393
    L 340 423 C 345 430, 338 435, 326 431
    L 303 415 C 298 412, 295 407, 297 398
    C 299 367, 289 342, 277 316 Z
  `);
  ctx.fillStyle = ctx.createLinearGradient(275, 286, 337, 435);
  ctx.fillStyle.addColorStop(0, "#35563a");
  ctx.fillStyle.addColorStop(1, "#193126");
  ctx.fill(leftLeg);

  const rightLeg = path(`
    M 357 299 C 371 295, 393 294, 401 306
    C 397 337, 385 361, 381 398
    L 406 422 C 412 430, 406 435, 393 431
    L 365 416 C 359 413, 357 406, 360 397
    C 366 369, 358 339, 345 316 Z
  `);
  ctx.fillStyle = ctx.createLinearGradient(350, 300, 405, 433);
  ctx.fillStyle.addColorStop(0, "#294b35");
  ctx.fillStyle.addColorStop(1, "#142b22");
  ctx.fill(rightLeg);

  // Feet and claws
  ctx.fillStyle = "#172a21";
  ctx.fill(path("M296 407 C310 410,332 417,343 426 C346 432,337 436,325 432 L298 420 Z"));
  ctx.fill(path("M359 405 C374 409,398 416,409 425 C413 432,403 435,391 431 L361 418 Z"));
  ["M324 431 L343 428", "M316 426 L334 423", "M390 431 L410 427", "M381 426 L402 423"].forEach(d =>
    strokePath(d, "#9a9271", 1.3, .65)
  );

  // Small forearms
  strokePath("M383 225 C398 240,397 253,390 269 C399 264,405 257,408 249", "#173427", 8);
  strokePath("M390 269 L382 278 M391 268 L397 277", "#132b21", 2);

  // Dinosaur skin texture, clipped
  ctx.save();
  ctx.clip(dinoBody);
  for (let i = 0; i < 230; i++) {
    const x = 130 + rnd() * 300;
    const y = 181 + rnd() * 145;
    const rx = 1 + rnd() * 5;
    const col = rnd() > .48
      ? `rgba(128,151,91,${.05 + rnd() * .13})`
      : `rgba(4,28,21,${.05 + rnd() * .18})`;
    ellipse(x, y, rx, rx * .45, col, rnd() * Math.PI);
  }
  ctx.restore();

  ctx.save();
  ctx.clip(dinoNeck);
  for (let i = 0; i < 100; i++) {
    const x = 350 + rnd() * 120;
    const y = 65 + rnd() * 210;
    ellipse(x, y, 1 + rnd() * 4, .7 + rnd() * 2,
      rnd() > .5 ? "rgba(139,158,102,.12)" : "rgba(5,25,19,.15)",
      rnd() * Math.PI);
  }
  ctx.restore();

  // Scales and anatomical creases
  for (let i = 0; i < 15; i++) {
    const y = 120 + i * 9;
    strokePath(`M${375 + i * .35} ${y} C390 ${y + 5},406 ${y + 6},422 ${y + 2}`, "#152f24", 1, .32);
  }
  strokePath("M221 223 C267 213,320 219,353 245", "#789068", 2, .25);
  strokePath("M252 293 C287 281,329 289,360 304", "#102a20", 2, .28);

  // Dappled sunlight on dinosaur
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.filter = "blur(4px)";
  const dapples = [
    [251, 219, 23, 9], [303, 238, 16, 7], [370, 154, 11, 20],
    [407, 89, 14, 7], [388, 204, 11, 18], [188, 271, 25, 8],
    [335, 290, 18, 7]
  ];
  dapples.forEach(([x, y, rx, ry]) => ellipse(x, y, rx, ry, "rgba(161,183,113,.18)", -.25));
  ctx.restore();

  // Foreground ground shadow beneath bird
  ctx.save();
  ctx.filter = "blur(8px)";
  ellipse(195, 465, 100, 19, "rgba(18,24,14,.48)", -.03);
  ctx.restore();

  // Bird legs behind body
  strokePath("M190 404 C188 426,184 448,181 466", "#8b8772", 4);
  strokePath("M211 405 C213 427,215 447,217 466", "#777563", 3.5);
  strokePath("M181 465 L163 473 M181 466 L189 474 M217 466 L202 473 M217 466 L228 472", "#706e5d", 2.2);

  // Bird body base
  const birdBody = path(`
    M 129 329
    C 145 295, 183 276, 226 286
    C 263 294, 282 324, 272 354
    C 263 381, 232 410, 192 419
    C 158 426, 121 408, 109 382
    C 101 363, 108 343, 129 329 Z
  `);
  const birdGrad = ctx.createRadialGradient(163, 318, 7, 191, 351, 113);
  birdGrad.addColorStop(0, "#ffffff");
  birdGrad.addColorStop(.45, "#f8f8f1");
  birdGrad.addColorStop(.8, "#e5e7df");
  birdGrad.addColorStop(1, "#bdc4bd");
  ctx.fillStyle = birdGrad;
  ctx.fill(birdBody);

  // Long S-shaped neck
  const neck = path(`
    M 154 335
    C 145 308, 150 282, 168 260
    C 188 236, 203 215, 197 187
    C 194 171, 183 157, 173 148
    C 186 142, 201 146, 210 159
    C 227 183, 224 210, 210 235
    C 198 257, 184 275, 187 303
    C 189 318, 194 330, 198 342
    C 184 355, 168 354, 154 335 Z
  `);
  const neckFill = ctx.createLinearGradient(150, 170, 211, 350);
  neckFill.addColorStop(0, "#fff");
  neckFill.addColorStop(.55, "#fafbf8");
  neckFill.addColorStop(1, "#dce1dd");
  ctx.fillStyle = neckFill;
  ctx.fill(neck);

  // Head
  ctx.fillStyle = "#fdfefb";
  ctx.fill(path(`
    M 167 150 C 153 143,148 131,155 119
    C 164 104,188 100,205 110
    C 218 118,220 134,211 145
    C 202 155,180 158,167 150 Z
  `));

  // Beak
  const beak = path("M158 122 C140 121,115 126,91 132 C115 134,140 137,159 134 Z");
  const beakGrad = ctx.createLinearGradient(91, 127, 160, 132);
  beakGrad.addColorStop(0, "#8c8062");
  beakGrad.addColorStop(.5, "#c8b98a");
  beakGrad.addColorStop(1, "#d8cc9d");
  ctx.fillStyle = beakGrad;
  ctx.fill(beak);
  strokePath("M93 132 C117 131,139 132,159 131", "#71694f", 1);

  // Eye and facial detail
  ellipse(174, 121, 4.2, 4.2, "#272a24");
  ellipse(172.8, 119.8, 1.1, 1.1, "#fff");
  strokePath("M166 113 C173 109,182 110,187 114", "#b9bdb6", 1.3);

  // Wing with layered feathers
  const wing = path(`
    M 145 321
    C 171 292,217 294,250 319
    C 259 327,257 341,247 351
    C 225 375,191 392,147 394
    C 126 390,119 376,124 359
    C 129 344,136 331,145 321 Z
  `);
  const wingGrad = ctx.createLinearGradient(138, 304, 239, 393);
  wingGrad.addColorStop(0, "#ffffff");
  wingGrad.addColorStop(.52, "#f1f3ef");
  wingGrad.addColorStop(1, "#cfd5d1");
  ctx.fillStyle = wingGrad;
  ctx.fill(wing);

  // Primary and secondary feather paths
  const feathers = [
    "M151 335 C176 338,207 348,238 342",
    "M142 347 C170 350,208 362,240 353",
    "M134 359 C165 365,197 376,229 369",
    "M132 372 C162 379,190 388,213 383",
    "M153 320 C174 315,210 319,244 334",
    "M169 314 C190 312,220 320,249 337"
  ];
  feathers.forEach((d, i) => strokePath(d, i < 2 ? "#d4d9d5" : "#c3cbc7", 1.2, .8));

  for (let i = 0; i < 18; i++) {
    const x = 139 + i * 5.3;
    const y = 360 + Math.sin(i * .55) * 8 + i * 1.2;
    strokePath(`M${x} ${y} C${x + 8} ${y + 8},${x + 13} ${y + 13},${x + 18} ${y + 16}`,
      "#bfc8c4", .8, .7);
  }

  // Breast highlights and soft contour
  ctx.save();
  ctx.filter = "blur(5px)";
  ellipse(139, 348, 24, 48, "rgba(255,255,255,.65)", -.2);
  ellipse(220, 337, 26, 38, "rgba(255,255,255,.43)", .25);
  ctx.restore();
  strokePath("M132 330 C113 349,111 374,129 393", "#bfc6c2", 1.1, .55);
  strokePath("M170 259 C160 281,161 305,172 329", "#c8cfcc", 1, .7);
  strokePath("M199 167 C210 194,203 221,187 246", "#c1c8c5", 1.1, .6);

  // Loose elegant tail plumes
  const plumePaths = [
    "M227 371 C271 386,295 409,309 443",
    "M218 380 C263 401,282 427,286 458",
    "M207 388 C245 413,258 442,255 473",
    "M234 361 C274 372,305 393,324 421"
  ];
  plumePaths.forEach((d, i) => {
    strokePath(d, i === 2 ? "#d9ddda" : "#eef0ec", 7 - i * .7, .9);
    strokePath(d, "#b9c2be", .8, .5);
  });

  // Fine plumage filaments
  for (let i = 0; i < 35; i++) {
    const y = 278 + rnd() * 115;
    const x = 126 + rnd() * 105;
    const dx = 8 + rnd() * 18;
    strokePath(
      `M${x} ${y} C${x + dx * .35} ${y - 3},${x + dx * .65} ${y + 4},${x + dx} ${y + (rnd() - .5) * 8}`,
      "#ffffff", .65, .55
    );
  }

  // Foreground plants
  for (let i = 0; i < 55; i++) {
    const x = rnd() * 512;
    const y = 454 + rnd() * 58;
    const h = 5 + rnd() * 27;
    strokePath(`M${x} ${y} C${x + (rnd() - .5) * 5} ${y - h * .5},${x + (rnd() - .5) * 8} ${y - h},${x + (rnd() - .5) * 11} ${y - h}`,
      rnd() > .45 ? "#4e5937" : "#8a8a58", .7 + rnd() * 1.2, .65);
  }

  // Overhead dappled light across foreground
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.filter = "blur(7px)";
  [
    [67, 393, 31, 10], [128, 441, 22, 8], [234, 445, 33, 10],
    [355, 467, 42, 12], [446, 390, 28, 9], [176, 292, 15, 9]
  ].forEach(([x, y, rx, ry]) =>
    ellipse(x, y, rx, ry, "rgba(235,231,175,.19)", -.2)
  );
  ctx.restore();

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 185, 256, 260, 370);
  vignette.addColorStop(.45, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(13,22,13,.31)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}