async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.style.cssText += ";overflow:hidden;background:#d8d2c8";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  let seed = 42719;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const path = (d, fill, stroke, width = 1) => {
    const p = new Path2D(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p); }
  };
  const grad = (x, y, X, Y, stops) => {
    const g = c.createLinearGradient(x, y, X, Y);
    stops.forEach(([p, color]) => g.addColorStop(p, color));
    return g;
  };
  const radial = (x, y, r, color, edge) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color); g.addColorStop(1, edge);
    return g;
  };
  const ellipse = (x, y, rx, ry, color, angle = 0) => {
    c.beginPath(); c.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    c.fillStyle = color; c.fill();
  };
  const shadow = (x, y, rx, ry, opacity, blur = 8) => {
    c.save(); c.filter = `blur(${blur}px)`;
    ellipse(x, y, rx, ry, `rgba(40,29,23,${opacity})`);
    c.restore();
  };

  // Soft daylight on plaster.
  c.fillStyle = grad(0, 0, 512, 330, [
    [0, "#e4e1da"], [.52, "#d5d2ca"], [1, "#bcbcb4"]
  ]);
  c.fillRect(0, 0, 512, 512);
  c.fillStyle = radial(113, 91, 360, "rgba(255,252,234,.48)", "rgba(255,255,255,0)");
  c.fillRect(0, 0, 512, 290);
  for (let i = 0; i < 17000; i++) {
    const x = rnd() * 512, y = rnd() * 285;
    c.fillStyle = rnd() > .5 ? "rgba(255,255,255,.035)" : "rgba(66,58,46,.023)";
    c.fillRect(x, y, rnd() * 1.3, rnd() * 1.1);
  }
  path("M0 274 L512 263 L512 284 L0 298Z",
    grad(0, 268, 0, 299, [[0, "#dad8d0"], [.25, "#ebe8df"], [.8, "#c9c4b8"], [1, "#9b9182"]]));
  path("M0 275 L512 264", null, "rgba(249,247,237,.85)", 1.5);
  path("M0 295 L512 281", null, "rgba(75,64,48,.28)", 2);

  // Long oak boards, laid in perspective.
  path("M0 297 L512 282 L512 512 L0 512Z",
    grad(0, 280, 120, 512, [[0, "#b59a77"], [.5, "#c4a27a"], [1, "#ad8057"]]));
  const horizon = 246, van = 343;
  const project = (x, y) => van + (x - van) * (y - horizon) / (512 - horizon);
  for (let b = -9; b < 12; b++) {
    const left = b * 82, right = left + 82;
    const tone = 140 + Math.floor(rnd() * 27);
    const p = `M${project(left, 287)} 287 L${project(right, 287)} 287 L${right} 512 L${left} 512Z`;
    path(p, `rgba(${tone + 40},${tone + 10},${tone - 27},.24)`);
    path(`M${project(left, 287)} 287 L${left} 512`, null, "rgba(74,48,29,.29)", .8);
    path(`M${project(left + 2, 287)} 287 L${left + 2} 512`, null, "rgba(255,226,177,.3)", .8);
    for (let j = 0; j < 24; j++) {
      const x = left + rnd() * 82;
      const start = 289 + rnd() * 100;
      const end = Math.min(522, start + 55 + rnd() * 220);
      path(`M${project(x, start)} ${start} Q${project(x + (rnd() - .5) * 12, (start + end) / 2)} ${(start + end) / 2} ${project(x, end)} ${end}`,
        null, `rgba(88,53,28,${.025 + rnd() * .07})`, .35 + rnd() * .7);
    }
    const seamY = 323 + ((b + 9) % 4) * 40 + rnd() * 13;
    path(`M${project(left, seamY)} ${seamY} L${project(right, seamY)} ${seamY}`,
      null, "rgba(83,54,30,.25)", .8);
  }
  c.save();
  c.globalCompositeOperation = "screen";
  path("M0 313 L155 288 L353 512 L158 512Z",
    grad(0, 300, 330, 480, [[0, "rgba(255,235,188,.17)"], [1, "rgba(255,235,188,.02)"]]));
  c.restore();

  shadow(254, 378, 157, 31, .17, 18);
  shadow(295, 348, 47, 12, .25, 7);
  shadow(372, 364, 45, 9, .18, 6);
  shadow(110, 421, 53, 7, .22, 5);
  shadow(160, 415, 35, 9, .17, 5);

  const skin = grad(285, 200, 366, 326, [
    [0, "#d6a583"], [.25, "#c68e6d"], [.65, "#b77b5c"], [1, "#986348"]
  ]);
  // Far supporting arm.
  path("M305 217 C296 221 295 232 300 248 L314 292 C317 308 325 329 330 344 L341 350 L347 345 C338 323 336 303 332 288 L324 235 C323 222 315 215 305 217Z",
    grad(301, 253, 337, 266, [[0, "#a16d54"], [.5, "#c28b6b"], [1, "#916047"]]));
  path("M330 340 C331 349 327 352 326 356 C326 359 333 358 337 355 L344 360 L362 362 Q366 361 362 358 L350 350 L341 340Z",
    "#ad7758");
  path("M340 351 L355 359 M337 354 L348 360", null, "#83553f", .8);

  // Bare far foot.
  path("M109 399 C101 401 96 406 86 408 L66 412 C61 413 59 416 61 420 C65 424 82 424 91 422 L119 415 L130 408Z",
    grad(84, 400, 90, 426, [[0, "#d3a17c"], [.55, "#bf8a64"], [1, "#976547"]]));
  path("M63 417 Q77 419 89 414", null, "rgba(244,199,156,.5)", 1.5);
  for (let j = 0; j < 4; j++)
    path(`M${65 + j * 5} 413 Q${67 + j * 5} 417 ${65 + j * 5} 420`, null, "rgba(117,75,49,.35)", .6);

  // Extended leg: a soft bend, matte charcoal stretch fabric.
  path("M297 321 C309 329 315 342 305 355 C289 368 258 382 233 389 C203 399 154 409 118 415 C110 413 105 404 109 397 C142 384 181 369 207 358 C230 348 251 327 268 322Z",
    grad(184, 348, 209, 408, [[0, "#687076"], [.25, "#4c555c"], [.7, "#343e46"], [1, "#242e35"]]));
  path("M116 398 C159 389 195 378 227 366 C253 355 270 344 284 336",
    null, "rgba(153,160,161,.19)", 3);
  path("M121 410 Q180 400 228 386", null, "rgba(15,25,32,.23)", 2);
  path("M113 398 L119 414", null, "#727879", 1);

  // More sharply bent leg, knee lifted above the floor.
  path("M300 316 C310 326 307 343 295 350 C279 358 261 348 248 338 L218 317 C211 325 207 346 200 363 L180 402 C177 409 165 411 157 406 C152 402 154 395 157 387 L177 328 C181 307 189 292 201 288 C216 281 231 293 248 302 L277 313Z",
    grad(177, 292, 290, 369, [[0, "#778087"], [.23, "#58636b"], [.57, "#465159"], [1, "#2c373f"]]));
  path("M201 294 C213 292 229 306 244 316 C264 332 281 340 294 335",
    null, "rgba(174,183,183,.24)", 4);
  path("M192 316 C191 343 175 380 165 398", null, "rgba(160,173,180,.15)", 4);
  path("M215 315 Q213 305 202 302 M207 323 Q202 314 194 314 M188 337 L199 340",
    null, "rgba(28,39,47,.28)", 1.3);
  path("M159 394 Q167 399 179 399 L176 407 Q164 413 156 406Z", "#39454e");

  // Near foot, relaxed with distinct toes.
  path("M158 402 C154 408 148 411 140 412 C131 414 120 414 114 418 C110 422 115 427 121 428 C134 429 145 424 154 423 C165 423 176 420 176 414 L174 406Z",
    grad(142, 405, 148, 429, [[0, "#dfad87"], [.45, "#c89570"], [1, "#a46e4e"]]));
  path("M118 419 Q134 418 145 416 Q158 414 161 407", null, "rgba(255,218,179,.4)", 1.5);
  path("M116 422 Q119 424 121 428 M123 419 Q126 423 126 426 M130 417 Q133 421 133 425 M137 416 Q140 419 141 423", null, "rgba(124,77,48,.35)", .7);

  // Neck and exposed upper chest.
  path("M315 178 C319 190 316 202 308 211 L320 231 L343 219 C332 208 330 198 334 182Z",
    grad(312, 193, 338, 207, [[0, "#b57c5c"], [.45, "#dfae8a"], [1, "#a26c51"]]));
  path("M321 188 Q326 200 322 210", null, "rgba(111,66,46,.23)", 2);

  // Sleeveless, muted sage top follows the backward-leaning torso.
  path("M307 209 C311 217 323 220 334 211 C346 217 348 229 342 245 C334 267 326 289 325 311 C324 325 313 338 296 340 C282 341 267 333 265 326 C273 310 278 296 283 278 C290 258 290 234 298 219Z",
    grad(280, 245, 336, 272, [[0, "#b2b8ad"], [.23, "#9fa99d"], [.63, "#818f83"], [1, "#64766b"]]));
  path("M307 210 Q317 226 335 213", null, "#d0cec0", 2.3);
  path("M334 214 C323 231 328 245 337 248", null, "#66796d", 3);
  path("M302 218 C296 241 296 258 285 284", null, "rgba(220,224,208,.26)", 3);
  path("M277 304 Q291 313 320 306 M274 314 Q293 323 321 316 M272 324 Q291 334 314 328",
    null, "rgba(55,77,66,.25)", 1.8);
  path("M280 301 Q295 308 316 305 M278 314 Q292 319 310 317",
    null, "rgba(215,222,202,.19)", 1.3);
  path("M267 328 Q294 345 318 328", null, "#5d7064", 2);

  // Near arm reaches behind the body; warm reflected floor light.
  path("M337 218 C347 218 353 229 354 240 C356 257 358 271 365 287 C373 302 377 322 384 342 L376 350 C368 341 364 328 360 317 C354 303 348 294 345 282 C340 264 331 248 330 236 C329 226 331 220 337 218Z",
    grad(332, 265, 370, 250, [[0, "#9a634a"], [.28, "#c68e6c"], [.62, "#dfac85"], [1, "#b17b59"]]));
  path("M341 229 C345 251 350 273 356 288 Q369 315 378 339",
    null, "rgba(250,201,159,.25)", 3.6);
  path("M354 286 Q359 291 365 288", null, "rgba(125,79,56,.26)", 1.1);

  // Palm turned slightly outward, fingers spread against the floor.
  path("M376 339 C381 339 385 343 389 346 C393 348 402 347 407 349 Q411 351 407 353 L397 353 C404 357 414 359 419 361 Q423 364 418 365 L401 361 L414 369 Q417 372 413 373 C407 372 399 366 394 365 L403 373 Q405 377 401 376 L386 367 Q381 367 376 361 C372 358 371 353 373 349Z",
    grad(379, 342, 400, 375, [[0, "#dbab84"], [.4, "#c48c65"], [1, "#a16a49"]]));
  path("M382 348 Q385 356 394 358 M381 354 Q387 357 388 362", null, "rgba(131,79,49,.4)", .8);
  path("M401 360 L417 364 M396 364 L412 372 M390 365 L401 375",
    null, "rgba(241,190,144,.4)", .7);
  ellipse(417.7, 362.2, 2, .8, "#d9b494", .4);
  ellipse(413, 370.9, 1.7, .7, "#d8b392", .6);

  // Upturned profile.
  c.save();
  c.translate(325, 168);
  c.rotate(.38);
  ellipse(18, -24, 18, 18, "#3a2c24");
  ellipse(25, -27, 14, 14, grad(12, -40, 35, -12, [[0, "#5e4735"], [1, "#281f1b"]]));
  path("M7 -32 C-8 -36 -22 -28 -24 -15 C-24 -10 -27 -5 -31 0 Q-34 4 -26 6 L-25 11 Q-29 14 -25 16 L-23 18 Q-25 25 -16 28 C-8 32 3 28 9 23 C19 15 22 -3 18 -18Z",
    grad(-27, -14, 18, 13, [[0, "#e3b794"], [.35, "#ddb08b"], [.7, "#c68d69"], [1, "#a87052"]]));
  path("M-21 -18 Q-14 -27 -2 -25 Q7 -15 9 -1 L16 7 C22 -8 24 -23 11 -33 C0 -42 -18 -35 -23 -24Z",
    grad(-17, -36, 20, 0, [[0, "#634a35"], [.45, "#403025"], [1, "#2f251f"]]));
  path("M-21 -24 C-12 -30 -2 -31 7 -22 C12 -16 12 -7 14 0", null, "#806049", 1.2);
  ellipse(10, 7, 6.1, 9.2, "#cb9471", -.13);
  path("M12 2 C5 -2 6 12 11 12 M10 5 Q13 6 10 9", null, "#a66d50", 1);
  ellipse(11, 13, 1.4, 1.4, "#c7b491");
  path("M-23 -10 Q-18 -13 -12 -10", null, "#77513a", 1.5);
  path("M-23 -6 Q-18 -4 -13 -7", null, "#493d32", .9);
  path("M-21 -6 L-23 -7", null, "#44352c", .7);
  path("M-26 5 Q-23 3 -22 5", null, "#976246", .8);
  path("M-25 13 Q-21 12 -18 14 Q-22 15 -25 15Z", "#a16b57");
  path("M-24 14 L-19 14", null, "#754b40", .7);
  path("M-19 23 Q-11 27 -5 23", null, "rgba(244,198,157,.4)", 1);
  ellipse(-9, 6, 9, 12, radial(-9, 6, 13, "rgba(222,147,113,.16)", "rgba(222,147,113,0)"));
  for (let i = 0; i < 35; i++) {
    const x = -16 + rnd() * 25;
    path(`M${x} ${-29 - rnd() * 5} Q${x + 16} -23 ${15 + rnd() * 6} ${-4 - rnd() * 13}`,
      null, `rgba(173,128,83,${.07 + rnd() * .12})`, .4);
  }
  for (let i = 0; i < 12; i++) {
    path(`M${19 + rnd() * 11} -39 Q${39 + rnd() * 3} -24 ${24 + rnd() * 10} -15`,
      null, "rgba(135,99,67,.26)", .6);
  }
  c.restore();
  path("M341 149 Q349 161 344 177 M350 144 Q358 154 351 168", null, "rgba(61,43,32,.44)", .65);

  // Fine photographic grain, kept subtle enough to retain skin and fabric detail.
  const pixels = c.getImageData(0, 0, 1024, 1024);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const n = (rnd() - .5) * 4;
    pixels.data[i] += n;
    pixels.data[i + 1] += n;
    pixels.data[i + 2] += n;
  }
  c.putImageData(pixels, 0, 0);
  c.fillStyle = radial(252, 232, 365, "rgba(45,30,17,0)", "rgba(45,30,17,.12)");
  c.fillRect(0, 0, 512, 512);
}