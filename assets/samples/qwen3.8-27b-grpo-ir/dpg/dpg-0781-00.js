async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;

  function path(d, fill, stroke, width = 1) {
    const p = new Path2D(d);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(p);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke(p);
    }
  }

  function ellipse(x, y, rx, ry, fill, rot = 0, stroke = null, width = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
    ctx.restore();
  }

  function line(points, color, width, cap = "round") {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = cap;
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  // Warm indoor wall
  const wall = ctx.createLinearGradient(0, 0, 0, 230);
  wall.addColorStop(0, "#eee8dc");
  wall.addColorStop(0.7, "#e5ddd0");
  wall.addColorStop(1, "#d7cbb9");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 230);

  // Ceiling and subtle wall seam
  ctx.fillStyle = "#f5f0e7";
  ctx.fillRect(0, 0, W, 24);
  ctx.strokeStyle = "rgba(130,111,91,.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 228);
  ctx.lineTo(W, 228);
  ctx.stroke();

  // Soft ceiling light
  const glow = ctx.createRadialGradient(270, 48, 5, 270, 48, 210);
  glow.addColorStop(0, "rgba(255,252,230,.56)");
  glow.addColorStop(1, "rgba(255,252,230,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 230);

  // Hardwood floor
  const floor = ctx.createLinearGradient(0, 220, 0, H);
  floor.addColorStop(0, "#9b6744");
  floor.addColorStop(0.3, "#8c5839");
  floor.addColorStop(1, "#603b2b");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 228, W, H - 228);

  // Floorboards in perspective
  ctx.save();
  ctx.globalAlpha = 0.28;
  for (let y = 248; y < 530; y += 39) {
    const perspective = (y - 228) / 284;
    ctx.strokeStyle = y % 78 === 0 ? "#3f261e" : "#b17b51";
    ctx.lineWidth = y % 78 === 0 ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y + 1.5 * perspective);
    ctx.stroke();
  }
  const seams = [-30, 88, 192, 309, 430, 555];
  seams.forEach(x => {
    const top = 228 + (x - 256) * 0.05;
    ctx.strokeStyle = "#4c2c22";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(256 + (x - 256) * 0.18, top);
    ctx.lineTo(x, 512);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;
  ctx.restore();

  // Fine floor grain
  ctx.save();
  ctx.globalAlpha = 0.13;
  for (let i = 0; i < 95; i++) {
    const y = 240 + Math.random() * 270;
    const x = Math.random() * 512;
    const len = 8 + Math.random() * 45;
    ctx.strokeStyle = i % 3 ? "#d49b69" : "#38221b";
    ctx.lineWidth = 0.5 + Math.random();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + len * .3, y - 1, x + len * .7, y + 1, x + len, y);
    ctx.stroke();
  }
  ctx.restore();

  // Ground shadow
  ctx.save();
  ctx.filter = "blur(12px)";
  ellipse(275, 409, 164, 30, "rgba(30,17,12,.34)", -.04);
  ctx.restore();

  // Rear left arm, supporting the body
  path(
    "M246 254 C230 264 213 280 199 302 C187 320 172 342 158 364 " +
    "C152 374 160 383 171 379 C184 374 195 357 207 338 C223 312 239 288 260 273 Z",
    "#c67c62"
  );
  // rear left sleeve
  path("M246 249 C231 255 220 269 208 286 C202 295 207 303 218 299 L238 275 C247 267 255 261 261 256 Z", "#4b5962");

  // Rear right arm
  path(
    "M316 247 C338 252 355 267 370 285 C384 302 398 322 411 345 " +
    "C416 355 408 365 398 361 C384 355 374 337 362 320 C346 296 331 281 307 273 Z",
    "#c98268"
  );
  path("M310 247 C331 250 347 263 360 279 L378 301 C383 308 377 315 369 312 L344 287 C333 277 321 271 307 268 Z", "#4d5a63");

  // Hands behind, palms turned outward
  path(
    "M158 363 C151 365 143 371 136 378 L125 389 L131 394 L145 386 " +
    "C151 383 160 381 168 379 C175 377 173 368 166 365 Z",
    "#c98268"
  );
  // left fingers
  line([[143,375],[124,387]], "#a96151", 2);
  line([[146,379],[129,395]], "#a96151", 1.5);
  line([[151,381],[137,398]], "#a96151", 1.5);
  line([[157,380],[147,396]], "#a96151", 1.4);

  path(
    "M400 344 C394 340 384 338 374 341 L360 348 L362 356 L378 357 " +
    "C390 358 401 357 408 351 C413 347 410 342 400 344 Z",
    "#c98268"
  );
  line([[390,342],[370,350]], "#a96151", 2);
  line([[392,345],[375,360]], "#a96151", 1.4);
  line([[397,348],[383,365]], "#a96151", 1.4);
  line([[402,349],[391,365]], "#a96151", 1.3);

  // Torso / shirt
  const shirt = ctx.createLinearGradient(245, 205, 306, 300);
  shirt.addColorStop(0, "#68777b");
  shirt.addColorStop(.5, "#4d5c62");
  shirt.addColorStop(1, "#39474d");
  path(
    "M238 225 C250 216 272 214 290 220 C303 228 310 249 315 274 " +
    "L321 315 C304 327 259 327 237 312 L241 274 C240 257 234 243 238 225 Z",
    shirt
  );
  // shirt folds
  ctx.save();
  ctx.globalAlpha = .22;
  line([[254,229],[249,304]], "#b7c0bd", 2);
  line([[276,226],[282,311]], "#26343a", 2);
  line([[297,235],[301,303]], "#a8b1ae", 1.5);
  ctx.restore();

  // Neck
  path("M254 211 C258 202 279 201 285 212 L282 232 C275 240 257 238 251 229 Z", "#c88369");
  // ear and hair behind head
  ellipse(283, 173, 29, 36, "#b9785d", -.12);
  path(
    "M249 181 C244 164 247 137 265 126 C284 114 310 126 318 148 " +
    "C324 163 317 185 307 195 C307 178 301 163 290 157 C278 164 264 166 251 180 Z",
    "#3a2a29"
  );
  // face turned upward
  path(
    "M258 147 C268 133 291 132 304 146 C311 153 309 174 300 186 " +
    "C292 197 274 203 260 193 C249 185 246 161 258 147 Z",
    "#c9876c"
  );
  // nose directed upward/right
  path("M294 156 C304 158 312 165 307 171 L299 169 L294 166 Z", "#b9715d");
  // cheek and chin light
  ellipse(275, 174, 10, 12, "rgba(239,164,128,.26)", -.25);
  path("M263 188 C275 197 288 195 298 185", null, "#9d5d50", 1);
  // eye looking up
  path("M271 151 C277 147 283 148 287 151", null, "#342524", 2);
  ellipse(279, 151, 2.3, 2.3, "#211b1a");
  path("M291 149 C296 147 300 149 302 152", null, "#4a2d2b", 1.4);
  // brows
  line([[268,145],[278,143]], "#4a2d2b", 2);
  line([[292,143],[300,146]], "#4a2d2b", 1.8);

  // Hairline and hair mass
  path(
    "M251 163 C246 147 253 128 269 121 C284 114 304 124 311 139 " +
    "C303 137 297 139 291 145 C278 137 265 143 257 157 Z",
    "#302526"
  );
  path("M258 132 C272 119 294 122 307 138", null, "#64423a", 3);

  // Waist and hips
  path("M238 300 C256 309 302 312 321 301 L327 332 C296 346 251 340 229 326 Z", "#28363c");

  // Right leg, extended and slightly bent: thigh, shin
  const skin = "#c9866b";
  path(
    "M299 320 C315 316 333 318 341 331 L364 389 " +
    "C367 397 357 402 349 397 L321 350 Z",
    skin
  );
  path("M361 386 C370 383 378 391 375 400 L350 440 C347 446 337 443 336 436 L352 399 Z", "#bc765e");
  // right sock/foot
  path("M337 432 C346 433 357 438 365 447 C370 453 365 459 356 458 L333 451 C326 448 328 437 337 432 Z", "#d8d0c0");
  line([[343,440],[360,451]], "#a99f91", 1);

  // Left leg folded at sharper knee, thigh crosses toward right
  path(
    "M248 316 C231 316 221 326 224 340 L241 371 " +
    "C245 380 258 378 262 368 L258 345 L303 358 L309 340 Z",
    skin
  );
  // left shin crossing forward
  path(
    "M242 361 C252 366 260 375 267 388 L295 425 " +
    "C300 433 289 440 282 433 L242 394 C231 384 231 369 242 361 Z",
    "#c17b61"
  );
  // left foot
  path("M282 427 C290 429 303 438 311 448 C315 455 309 460 300 458 L277 450 C269 447 273 431 282 427 Z", "#d8d0c0");
  line([[282,438],[302,452]], "#aaa092", 1);

  // Pants over thighs and knees
  path(
    "M239 306 C254 313 279 319 303 318 L321 345 L300 359 L260 347 " +
    "C251 342 244 330 239 306 Z",
    "#26353d"
  );
  path("M247 337 C253 342 260 345 267 347 L267 372 C263 382 249 382 244 372 Z", "#26353d");
  // pant highlights
  ctx.save();
  ctx.globalAlpha = .18;
  line([[249,315],[266,351]], "#a8b0ae", 2);
  line([[304,326],[317,346]], "#a8b0ae", 2);
  ctx.restore();

  // Subtle contact shadows under hands and feet
  ctx.save();
  ctx.globalAlpha = .22;
  ellipse(145, 393, 25, 5, "#241612", -.15);
  ellipse(388, 369, 26, 5, "#241612", .12);
  ellipse(295, 457, 24, 4, "#241612", -.05);
  ellipse(354, 455, 22, 4, "#241612", -.08);
  ctx.restore();

  // A few warm highlights for photographic depth
  const vignette = ctx.createRadialGradient(256, 240, 140, 256, 256, 360);
  vignette.addColorStop(0, "rgba(255,245,218,0)");
  vignette.addColorStop(1, "rgba(25,13,9,.20)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}