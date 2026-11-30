async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1536;
  canvas.style.cssText = "width:100%;height:100%;display:block;";
  stage.replaceChildren(canvas);
  stage.style.background = "#e9dfcf";
  const ctx = canvas.getContext("2d");
  ctx.scale(3, 3);

  let seed = 73921;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
    return (seed >>> 0) / 4294967296;
  };
  const range = (a, b) => a + rand() * (b - a);
  const ellipse = (x, y, rx, ry, fill, angle = 0) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  function path(d, fill, stroke, width = 1) {
    const p = new Path2D(d);
    if (fill) { ctx.fillStyle = fill; ctx.fill(p); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(p); }
    return p;
  }
  function grad(x, y, r, stops) {
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  }
  function linear(x, y, xx, yy, stops) {
    const g = ctx.createLinearGradient(x, y, xx, yy);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  }
  function fur(p, bounds, colors, count, length = 6, center = null) {
    ctx.save();
    ctx.clip(p);
    ctx.lineCap = "round";
    for (let i = 0; i < count; i++) {
      const x = range(bounds[0], bounds[2]), y = range(bounds[1], bounds[3]);
      const a = center
        ? Math.atan2(y - center[1], (x - center[0]) * 0.9) + range(-0.38, 0.38)
        : Math.PI / 2 + range(-0.55, 0.55);
      const l = range(length * 0.35, length * 1.3);
      ctx.strokeStyle = colors[(rand() * colors.length) | 0];
      ctx.globalAlpha = range(0.15, 0.65);
      ctx.lineWidth = range(0.25, 0.8);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + Math.cos(a + 0.2) * l * 0.6, y + Math.sin(a + 0.2) * l * 0.6,
        x + Math.cos(a) * l, y + Math.sin(a) * l);
      ctx.stroke();
    }
    ctx.restore();
  }
  function shadow(x, y, rx, ry, opacity = 0.25) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(55,35,22,${opacity})`);
    g.addColorStop(1, "rgba(55,35,22,0)");
    ellipse(0, 0, 1, 1, g);
    ctx.restore();
  }

  ctx.fillStyle = linear(0, 0, 460, 512, [[0, "#f5eee2"], [0.55, "#e9ddc8"], [1, "#c9bba4"]]);
  ctx.fillRect(0, 0, 512, 512);
  ellipse(190, 135, 340, 285, grad(150, 110, 350, [[0, "#fff9ec"], [1, "rgba(255,249,236,0)"]]));
  shadow(261, 456, 227, 40, 0.26);

  // An oversized, thick, freshly baked chocolate-chip cookie.
  const cookie = new Path2D();
  const cx = 256, cy = 219, radius = 179;
  for (let i = 0; i <= 150; i++) {
    const a = i / 150 * Math.PI * 2;
    const r = radius + Math.sin(a * 13) * 1.5 + Math.sin(a * 29) * 0.8 + Math.sin(a * 7) * 2;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.97;
    i ? cookie.lineTo(x, y) : cookie.moveTo(x, y);
  }
  cookie.closePath();
  ctx.save();
  ctx.shadowColor = "rgba(91,56,26,.28)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = "#9f5b26";
  ctx.fill(cookie);
  ctx.restore();
  ctx.fillStyle = grad(214, 142, 262, [[0, "#f4cf84"], [0.52, "#dda34e"], [0.84, "#b8752f"], [1, "#87461e"]]);
  ctx.fill(cookie);
  ctx.save();
  ctx.clip(cookie);
  for (let i = 0; i < 14500; i++) {
    const x = range(74, 438), y = range(42, 396);
    const r = range(0.2, 1.9);
    const dark = rand() < 0.53;
    ellipse(x, y, r, r * range(0.35, 0.95),
      dark ? `rgba(116,64,22,${range(0.025, 0.17)})` : `rgba(255,232,164,${range(0.06, 0.28)})`);
  }
  for (let i = 0; i < 180; i++) {
    const x = range(80, 435), y = range(45, 393);
    ellipse(x, y, range(3, 13), range(2, 7), grad(x, y, 14, [[0, "rgba(151,83,23,.13)"], [1, "rgba(151,83,23,0)"]]));
  }
  const chips = [
    [182, 86, 12], [250, 69, 10], [315, 98, 15], [365, 133, 11],
    [126, 144, 14], [221, 131, 16], [278, 166, 12], [173, 188, 11],
    [335, 208, 17], [400, 203, 12], [112, 230, 10], [235, 220, 13],
    [285, 266, 16], [193, 279, 11], [370, 283, 12], [244, 337, 14],
    [147, 320, 10], [302, 351, 9], [285, 111, 5], [157, 111, 5],
    [204, 172, 6], [306, 224, 5], [355, 171, 6], [260, 294, 5]
  ];
  for (const [x, y, r] of chips) {
    ellipse(x, y + 2, r * 1.4, r * 1.1, "rgba(119,66,24,.23)");
    const p = new Path2D();
    const n = 7;
    for (let j = 0; j < n; j++) {
      const a = j / n * Math.PI * 2;
      const rr = r * range(0.7, 1.13);
      const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr * 0.78;
      j ? p.lineTo(px, py) : p.moveTo(px, py);
    }
    p.closePath();
    ctx.save();
    ctx.shadowColor = "rgba(75,35,11,.35)";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 1;
    ctx.fillStyle = linear(x, y - r, x, y + r, [[0, "#65402a"], [0.4, "#472a1d"], [1, "#2f1c17"]]);
    ctx.fill(p);
    ctx.restore();
    ctx.save();
    ctx.clip(p);
    ellipse(x - r * 0.25, y - r * 0.4, r * 0.6, r * 0.25, "rgba(170,119,75,.22)", -0.4);
    for (let k = 0; k < 35; k++) ellipse(x + range(-r, r), y + range(-r, r), 0.4, 0.3, "rgba(200,151,103,.14)");
    ctx.restore();
  }
  ctx.restore();

  function eye(x, y, size, amber = false) {
    ellipse(x, y, size * 1.24, size * 0.94, "#30251f", -0.04);
    ellipse(x, y, size, size * 0.89, "#100e0c");
    ellipse(x + 0.2, y + 0.6, size * 0.69, size * 0.76,
      grad(x - 1, y - 1, size, [[0, amber ? "#bd8750" : "#7b5736"], [0.65, "#50321f"], [1, "#1a120e"]]));
    ellipse(x, y, size * 0.41, size * 0.68, "#080909");
    ellipse(x - size * 0.28, y - size * 0.35, size * 0.29, size * 0.22, "#f6f7ef", -0.3);
    ellipse(x + size * 0.35, y + size * 0.33, size * 0.11, size * 0.09, "#a9b3b5");
  }
  function nose(x, y, w, h) {
    path(`M ${x-w} ${y-h*.45} Q ${x} ${y-h*1.25} ${x+w} ${y-h*.45}
      Q ${x+w*1.04} ${y+h*.3} ${x+w*.4} ${y+h*.7}
      Q ${x} ${y+h*1.18} ${x-w*.4} ${y+h*.7}
      Q ${x-w*1.04} ${y+h*.3} ${x-w} ${y-h*.45}`,
      grad(x - 4, y - 5, w * 1.7, [[0, "#535250"], [0.5, "#292827"], [1, "#111313"]]));
    ellipse(x-w*.55,y+h*.05,w*.25,h*.24,"#101111",-.22);
    ellipse(x+w*.55,y+h*.05,w*.25,h*.24,"#101111",.22);
    for (let i=0;i<70;i++) {
      const xx=range(-w*.8,w*.8), yy=range(-h*.5,h*.4);
      ellipse(x+xx,y+yy,.45,.35,"rgba(185,186,176,.16)");
    }
    path(`M ${x-w*.5} ${y-h*.55} Q ${x} ${y-h*.8} ${x+w*.2} ${y-h*.55}`, null, "rgba(220,222,211,.35)", 1);
  }

  // Golden retriever, seated at left.
  shadow(126, 465, 78, 18, .35);
  let p = path("M 79 342 C 58 369 58 420 66 450 Q 73 472 110 469 L 160 469 Q 188 456 179 417 L 168 350 Z",
    linear(70, 350, 184, 458, [[0, "#e1b26e"], [.45, "#c5914d"], [1, "#98703d"]]));
  fur(p, [55,340,188,474], ["#f4d49b","#e4bd7b","#a57137","#d7a761"], 2400, 12);
  p=path("M 83 366 Q 95 381 104 405 L 106 454 Q 108 469 91 471 Q 68 471 72 457 L 76 409 Z", "#d6ad70");
  fur(p,[68,365,110,472],["#efd09b","#b98a4e","#f5d9a7"],650,9);
  p=path("M 144 366 Q 165 383 163 414 L 163 456 Q 173 474 145 474 Q 128 473 134 455 L 132 410 Z","#dfba81");
  fur(p,[128,365,175,475],["#f7dba8","#b78b53","#ebc88e"],700,9);

  p=path("M 85 254 C 56 246 47 267 49 299 C 47 323 56 349 72 352 Q 89 349 93 326 L 107 275 Z",
    linear(52,260,91,346,[[0,"#ac7237"],[.5,"#bd8743"],[1,"#8d592e"]]));
  fur(p,[46,250,107,355],["#dbad67","#865129","#d09b51","#edc784"],1500,13);
  p=path("M 152 254 Q 177 245 191 268 Q 201 294 188 328 Q 181 348 167 345 L 148 297 Z","#a6743d");
  fur(p,[148,248,199,350],["#d2a15e","#86542e","#e4b674"],1200,12);
  p=path("M 76 286 C 73 255 91 236 120 235 C 151 232 174 254 174 283
    L 170 315 C 167 342 148 363 122 366 C 94 364 75 342 74 318 Z",
    grad(105,264,112,[[0,"#efd19a"],[.55,"#d8ae6c"],[1,"#ad793d"]]));
  fur(p,[70,232,178,367],["#f7dfad","#eac58a","#ba884c","#d8ae6e"],4100,7,[124,278]);
  ellipse(96,294,13,10,"rgba(126,80,36,.24)",-.12);
  ellipse(148,293,13,10,"rgba(126,80,36,.24)",.12);
  eye(96,294,7.7,true); eye(148,293,7.6,true);
  path("M 84 282 Q 95 275 106 283",null,"#e9ca92",3);
  path("M 138 282 Q 149 275 159 281",null,"#efd09a",3);
  path("M 96 329 Q 122 342 150 327 Q 145 353 124 355 Q 105 352 96 329","#433021");
  path("M 112 339 Q 123 335 135 339 L 135 352 Q 132 366 123 365 Q 112 364 111 353 Z",
    linear(112,338,133,365,[[0,"#b86762"],[1,"#e49990"]]));
  path("M 123 344 L 124 359",null,"#a85f5a",.7);
  p=path("M 118 304 Q 103 305 92 319 Q 84 333 102 341 Q 114 342 123 331 Q 134 342 147 337 Q 162 329 147 316 Q 137 304 118 304",
    grad(117,311,44,[[0,"#f3d7a4"],[1,"#d2aa72"]]));
  fur(p,[85,302,160,345],["#fff0c9","#d0a56e","#f2d7a7"],800,4,[123,316]);
  nose(123,317,15,9);
  path("M 123 325 L 123 331 M 123 331 Q 113 343 99 335 M 123 331 Q 135 341 148 332",null,"#55402d",1.3);
  for(let i=0;i<16;i++) ellipse(range(94,112),range(321,333),.6,.6,"#9b794e");
  for(let i=0;i<16;i++) ellipse(range(134,150),range(321,332),.6,.6,"#9b794e");

  // A black-and-white border collie at right.
  shadow(389,465,78,19,.36);
  p=path("M 351 345 Q 327 366 328 410 L 321 453 Q 323 470 354 471 L 426 468 Q 450 455 438 415 Q 435 370 414 345 Z","#242827");
  fur(p,[319,345,447,474],["#424744","#171a19","#74766a"],2500,12);
  p=path("M 366 345 Q 387 360 409 345 L 418 384 Q 408 416 388 429 Q 361 407 355 382 Z",
    linear(355,350,411,429,[[0,"#eeeee0"],[.6,"#d1d0c0"],[1,"#989b91"]]));
  fur(p,[351,345,423,433],["#fffef0","#b5b8aa","#e5e5d9"],1700,11);
  p=path("M 351 399 Q 365 394 371 408 L 368 452 Q 381 471 354 474 Q 331 474 339 457 Z","#dfdfd1");
  fur(p,[333,396,379,475],["#fffdf0","#aeb2a6","#e8e9db"],850,8);
  p=path("M 408 397 Q 422 398 425 412 L 431 455 Q 444 472 417 473 Q 395 472 404 454 Z","#e3e2d3");
  fur(p,[399,397,440,476],["#fffdee","#b6b9ac","#e3e5d7"],850,8);

  p=path("M 347 285 Q 324 269 328 229 Q 328 211 338 218 Q 361 229 372 258 Z","#252827");
  fur(p,[325,211,376,288],["#696b5f","#171b1a","#9a9b89"],1200,8);
  path("M 339 231 Q 336 255 346 268 L 359 257 Z","#76675e");
  p=path("M 405 257 Q 421 224 441 216 Q 453 214 446 241 Q 448 272 430 284 Z","#252827");
  fur(p,[404,212,453,287],["#595e57","#151918","#8b8c7b"],1200,8);
  path("M 437 232 Q 425 238 418 257 L 432 267 Z","#79695e");
  p=path("M 342 274 Q 349 245 383 244 Q 420 241 435 271 Q 448 301 430 329 Q 419 350 389 358 Q 359 351 346 330 Q 333 304 342 274",
    grad(368,266,107,[[0,"#454a44"],[.5,"#252a28"],[1,"#101715"]]));
  fur(p,[334,242,444,360],["#656a60","#222724","#929387","#131a17"],3400,7,[388,280]);
  p=path("M 384 247 Q 393 245 396 252 Q 389 281 401 305 Q 414 321 413 337 Q 390 357 369 338 Q 367 318 380 303 Q 389 282 384 247",
    linear(380,249,397,350,[[0,"#d9d9c9"],[.45,"#faf8e9"],[1,"#c9cbbd"]]));
  fur(p,[366,245,416,354],["#fffdf0","#c7cbbb","#e5e6d8"],1300,5,[390,283]);
  eye(362,292,7.6,true); eye(415,291,7.5,true);
  path("M 351 280 Q 361 274 371 282",null,"#777b6e",2);
  path("M 405 281 Q 416 274 424 280",null,"#71786a",2);
  path("M 364 328 Q 388 339 416 326 Q 411 352 391 355 Q 372 350 364 328","#252522");
  path("M 382 339 Q 390 335 401 339 L 400 351 Q 397 365 389 362 Q 381 361 382 339",
    linear(383,339,399,361,[[0,"#ba706b"],[1,"#e9a09a"]]));
  path("M 391 343 L 391 358",null,"#a75f5a",.7);
  p=path("M 387 305 Q 370 304 359 320 Q 354 333 370 340 Q 380 342 390 331 Q 402 342 416 335 Q 429 328 413 315 Q 402 305 387 305",
    grad(382,310,48,[[0,"#fffcef"],[.65,"#dedfd1"],[1,"#a5ada1"]]));
  fur(p,[355,303,426,343],["#fffef2","#c8cebe","#e8e9dd"],1100,4,[391,318]);
  nose(390,317,15,9);
  path("M 390 325 L 390 331 Q 379 344 366 335 M 390 331 Q 402 341 415 333",null,"#52594e",1.2);
  for(let i=0;i<28;i++) {
    const side=rand()<.5?-1:1;
    ellipse(390+side*range(14,25),range(322,333),.7,.6,"#7a8275");
  }

  // The little pink pig sits closest to the camera.
  shadow(258,477,81,17,.38);
  p=path("M 219 385 Q 201 405 207 445 Q 208 469 234 477 L 280 477 Q 308 465 307 438 Q 309 405 289 385 Z",
    grad(238,408,85,[[0,"#f7c4b3"],[.55,"#dfa18f"],[1,"#b97c70"]]));
  for (let side of [-1,1]) {
    const x=256+side*29;
    path(`M ${x-11} 441 Q ${x} 435 ${x+12} 443 L ${x+13} 472 Q ${x+9} 482 ${x-12} 479 Z`,
      linear(x-10,440,x+13,480,[[0,"#efb4a1"],[1,"#ce9484"]]));
    path(`M ${x-12} 471 Q ${x} 476 ${x+13} 471 L ${x+13} 479 Q ${x} 485 ${x-12} 479 Z`,"#8c6d64");
    path(`M ${x} 475 L ${x} 481`,null,"#584b46",1.5);
  }
  p=path("M 213 344 Q 190 327 194 295 Q 195 285 205 292 Q 231 299 237 325 Z",
    linear(195,296,232,341,[[0,"#f4b3a5"],[.45,"#e89c94"],[1,"#be7d77"]]));
  path("M 203 302 Q 205 321 219 332 L 228 322 Q 220 308 203 302",
    linear(205,302,225,333,[[0,"#d88783"],[1,"#b56e70"]]));
  p=path("M 276 324 Q 285 302 312 292 Q 324 286 320 302 Q 317 332 298 346 Z",
    linear(310,293,284,344,[[0,"#f6bdb0"],[.5,"#e9a398"],[1,"#bd7c75"]]));
  path("M 310 303 Q 292 312 286 326 L 296 333 Q 307 322 310 303","#cd8582");
  p=path("M 205 347 Q 214 319 251 317 Q 291 316 308 344 Q 326 374 308 403 Q 293 428 257 429 Q 220 428 204 402 Q 189 377 205 347",
    grad(237,343,99,[[0,"#ffddca"],[.42,"#f1beab"],[.78,"#dc9d91"],[1,"#ba7b74"]]));
  ctx.save();
  ctx.clip(p);
  for(let i=0;i<2200;i++){
    const x=range(193,322),y=range(318,432);
    ellipse(x,y,range(.18,.55),range(.15,.4),rand()<.5?"rgba(150,84,77,.1)":"rgba(255,240,216,.23)");
  }
  fur(p,[195,320,321,431],["#ffe9d2","#e8b9a5","#fff0da"],600,3,[256,362]);
  ctx.restore();
  ellipse(222,359,11,9,"rgba(175,106,99,.22)",-.2);
  ellipse(289,359,11,9,"rgba(175,106,99,.22)",.2);
  eye(223,359,5.7);
  eye(289,359,5.7);
  path("M 214 351 Q 221 345 230 351",null,"#e1ab9b",2.4);
  path("M 281 351 Q 288 345 297 351",null,"#e1ab9b",2.4);
  ellipse(255,397,30,13,"rgba(169,96,89,.17)");
  path("M 234 404 Q 255 416 278 403",null,"#a56965",1.5);
  ellipse(255,385,35,25,grad(245,374,49,[[0,"#ffd1bf"],[.4,"#edac9f"],[.8,"#d48a83"],[1,"#bd7773"]]));
  path("M 226 381 C 228 363 279 360 286 381",null,"rgba(255,224,202,.6)",1.4);
  ellipse(242,385,6.5,8.8,"#ba7771",.18);
  ellipse(270,385,6.5,8.8,"#ba7771",-.18);
  ellipse(242,384,4.3,6.4,grad(241,382,8,[[0,"#633f40"],[1,"#a36161"]]),.18);
  ellipse(270,384,4.3,6.4,grad(269,382,8,[[0,"#633f40"],[1,"#a36161"]]),-.18);
  path("M 237 391 Q 242 395 247 390 M 265 390 Q 270 395 275 390",null,"#f6c2af",1);
  for(let i=0;i<100;i++) {
    const x=range(228,283),y=range(368,401);
    if(((x-255)/31)**2+((y-385)/21)**2<1)
      ellipse(x,y,.35,.3,"rgba(151,86,80,.16)");
  }

  // Fine whiskers, paw creases and a few crumbs on the tabletop.
  ctx.lineCap="round";
  for(const [x,y,side] of [[99,330,-1],[145,330,1],[366,330,-1],[414,330,1]]) {
    for(let i=0;i<4;i++){
      path(`M ${x} ${y+i*2} Q ${x+side*12} ${y+i*3-2} ${x+side*23} ${y+i*4-6}`,
        null,"rgba(238,232,204,.55)",.4);
    }
  }
  for(const x of [83,93,146,156,347,357,416,426])
    path(`M ${x} 463 Q ${x-1} 468 ${x} 471`,null,"rgba(90,73,48,.3)",.8);
  for(let i=0;i<18;i++){
    const x=range(62,449), y=range(480,492), r=range(.45,1.6);
    ellipse(x+.5,y+1,r*1.3,r*.5,"rgba(93,61,30,.15)");
    ellipse(x,y,r,r*.65,rand()<.25?"#6b432a":"#b98b4d");
  }
  const vignette=ctx.createRadialGradient(256,245,180,256,245,365);
  vignette.addColorStop(0,"rgba(55,36,17,0)");
  vignette.addColorStop(1,"rgba(55,36,17,.12)");
  ctx.fillStyle=vignette;
  ctx.fillRect(0,0,512,512);
}