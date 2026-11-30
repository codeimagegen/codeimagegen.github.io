async function render(stage) {
  stage.innerHTML = "";
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  canvas.style.borderRadius = "18px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const W = 512, H = 512;
  const path = (d) => {
    const p = new Path2D(d);
    ctx.fill(p);
    return p;
  };
  const stroke = (d, color, width) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke(new Path2D(d));
  };
  const ellipse = (x, y, rx, ry, fill, strokeColor, sw = 1) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (strokeColor) ctx.strokeStyle = strokeColor, ctx.lineWidth = sw, ctx.stroke();
  };
  const radial = (x, y, r, inner, outer) => {
    const g = ctx.createRadialGradient(x - r * .25, y - r * .3, r * .08, x, y, r);
    g.addColorStop(0, inner);
    g.addColorStop(1, outer);
    return g;
  };
  const line = (x1, y1, x2, y2, color, width) => {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  };

  // background
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, "#f9efd7");
  bg.addColorStop(.58, "#f5dec0");
  bg.addColorStop(1, "#eac49c");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // soft decorative spots
  ctx.globalAlpha = .18;
  ellipse(72, 80, 37, 20, "#fff9e9");
  ellipse(442, 92, 47, 27, "#fff8e5");
  ellipse(454, 388, 53, 22, "#c98d62");
  ellipse(55, 400, 48, 25, "#fff4dc");
  ctx.globalAlpha = 1;

  // tabletop / lower glow
  const floor = ctx.createLinearGradient(0, 350, 0, 512);
  floor.addColorStop(0, "rgba(208,144,95,0)");
  floor.addColorStop(1, "rgba(181,103,64,.34)");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 330, 512, 182);

  // giant cookie shadow
  ellipse(259, 387, 191, 44, "rgba(94,48,24,.25)");
  ellipse(259, 380, 174, 29, "rgba(87,39,20,.17)");

  // Cookie irregular outer edge
  const cookiePath = `
    M126 257
    C109 235 116 210 128 191
    C121 169 139 151 158 142
    C165 119 191 113 211 114
    C226 95 252 99 267 110
    C288 96 315 108 324 124
    C350 119 369 137 374 156
    C399 161 407 184 400 202
    C420 220 413 245 399 258
    C411 281 395 304 379 313
    C379 337 355 354 335 352
    C318 373 290 369 276 357
    C255 372 230 365 220 350
    C196 358 177 341 175 323
    C150 323 133 302 140 280
    C124 274 120 267 126 257 Z`;
  ctx.save();
  ctx.shadowColor = "rgba(84,41,20,.4)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = radial(254, 219, 165, "#edbd72", "#ae5d2d");
  path(cookiePath);
  ctx.restore();

  // cookie interior baked ring
  ctx.globalAlpha = .58;
  stroke(`M143 251 C126 214 146 172 182 148 C219 123 284 120 333 145 C371 164 390 204 381 243 C376 279 345 321 303 334 C258 349 202 328 169 298 C151 282 145 266 143 251`, "#c97739", 7);
  ctx.globalAlpha = 1;

  // cookie toasted patches
  ctx.globalAlpha = .16;
  ellipse(197, 158, 35, 17, "#7f3b1c");
  ellipse(338, 195, 41, 22, "#8d421d");
  ellipse(187, 277, 29, 18, "#8c421e");
  ellipse(312, 302, 43, 18, "#8c421e");
  ellipse(255, 128, 25, 13, "#fff2bb");
  ctx.globalAlpha = 1;

  // chocolate chips
  const chips = [
    [171,202,10,-.2],[218,144,9,.2],[278,151,10,-.1],[334,169,11,.4],
    [359,227,9,-.2],[315,245,12,.4],[253,202,10,-.4],[205,232,12,.15],
    [169,271,9,.3],[230,302,11,-.2],[285,323,10,.25],[348,286,9,-.3],
    [143,242,8,.2],[300,118,8,.4]
  ];
  chips.forEach(([x,y,r,a]) => {
    ctx.save();
    ctx.translate(x,y); ctx.rotate(a);
    ctx.shadowColor = "rgba(66,26,12,.3)";
    ctx.shadowBlur = 2; ctx.shadowOffsetY = 2;
    ellipse(0, 0, r, r*.75, radial(-2,-2,r,"#78411f","#3c1c11"));
    ctx.restore();
    ctx.globalAlpha=.3; ellipse(x-r*.2,y-r*.25,r*.35,r*.2,"#d99a5d"); ctx.globalAlpha=1;
  });

  // cookie crumbs
  [[104,321,4],[405,325,5],[95,300,3],[421,280,3],[113,156,3],[396,145,4]].forEach(([x,y,r]) =>
    ellipse(x,y,r,r*.8,"#bd7038")
  );

  // foreground animal cast shadow
  ellipse(257, 462, 211, 39, "rgba(71,36,27,.24)");

  // LEFT DOG body
  ctx.save();
  ctx.shadowColor = "rgba(76,39,24,.22)";
  ctx.shadowBlur = 10; ctx.shadowOffsetY = 5;
  ellipse(121, 415, 90, 78, radial(96,390,90,"#dca05e","#985127"));
  ctx.restore();

  // left dog ears behind head
  path(`M53 309 C26 300 12 322 20 359 C26 388 50 404 72 383 C88 367 88 329 72 316 Z`);
  ctx.fillStyle = radial(45,334,48,"#a55531","#62311e");
  path(`M53 309 C26 300 12 322 20 359 C26 388 50 404 72 383 C88 367 88 329 72 316 Z`);
  stroke(`M53 309 C26 300 12 322 20 359 C26 388 50 404 72 383 C88 367 88 329 72 316 Z`, "#6d341e", 3);

  ctx.fillStyle = radial(175,327,58,"#a75b31","#66351f");
  path(`M163 308 C189 291 211 310 205 340 C200 370 179 391 159 375 C143 361 145 324 163 308 Z`);
  stroke(`M163 308 C189 291 211 310 205 340 C200 370 179 391 159 375 C143 361 145 324 163 308 Z`, "#6d341e", 3);

  // dog head
  ctx.fillStyle = radial(108,333,78,"#f0bd75","#ad6133");
  path(`M62 323 C68 284 103 266 137 278 C166 288 184 319 176 355
    C171 388 150 410 116 411 C82 411 54 383 55 350 C55 338 57 329 62 323 Z`);
  stroke(`M62 323 C68 284 103 266 137 278 C166 288 184 319 176 355
    C171 388 150 410 116 411 C82 411 54 383 55 350 C55 338 57 329 62 323 Z`, "#783d24", 3);

  // dog blaze
  ctx.globalAlpha=.35;
  path(`M105 283 C119 279 131 285 135 300 C138 319 129 330 122 338
       C114 331 105 322 104 307 C103 295 103 288 105 283 Z`);
  ctx.fillStyle="#fff0c5";
  path(`M105 283 C119 279 131 285 135 300 C138 319 129 330 122 338
       C114 331 105 322 104 307 C103 295 103 288 105 283 Z`);
  ctx.globalAlpha=1;

  // dog muzzle
  ellipse(119, 362, 40, 28, radial(108,350,42,"#f7d59f","#cc8247"));
  ellipse(99, 357, 21, 18, "#efbd7c");
  ellipse(139, 357, 22, 18, "#efbd7c");
  // eyes
  ellipse(88, 331, 10, 12, "#3b2118");
  ellipse(148, 331, 10, 12, "#3b2118");
  ellipse(85, 327, 3, 4, "#fff8db");
  ellipse(145, 327, 3, 4, "#fff8db");
  // nose and mouth
  ellipse(119, 354, 13, 9, radial(115,351,15,"#4c2a22","#191313"));
  line(119, 361, 119, 371, "#49261e", 2.4);
  ctx.beginPath(); ctx.arc(119, 367, 15, .12, Math.PI-.12); ctx.strokeStyle="#49261e";ctx.lineWidth=2.3;ctx.stroke();
  // collar
  ctx.save();
  ctx.beginPath(); ctx.arc(116,390,48,.15,2.9); ctx.strokeStyle="#2e8c9a"; ctx.lineWidth=9; ctx.stroke();
  ellipse(117, 430, 7, 8, "#f4c33c", "#925f22", 1.4);
  ctx.restore();

  // RIGHT DOG body
  ctx.save();
  ctx.shadowColor="rgba(66,36,25,.22)";ctx.shadowBlur=9;ctx.shadowOffsetY=5;
  ellipse(397, 422, 88, 72, radial(374,395,100,"#f7e6c4","#bd895d"));
  ctx.restore();

  // right dog ears
  ctx.fillStyle=radial(444,307,53,"#b56d3c","#6d3925");
  path(`M416 303 C423 271 454 265 472 288 C488 309 484 355 462 370
    C444 382 428 363 426 343 C424 326 412 316 416 303 Z`);
  stroke(`M416 303 C423 271 454 265 472 288 C488 309 484 355 462 370
    C444 382 428 363 426 343 C424 326 412 316 416 303 Z`, "#6b3924", 3);
  ctx.fillStyle=radial(341,318,48,"#ba7241","#6f3b26");
  path(`M347 310 C329 280 299 290 297 317 C295 344 311 371 334 373
    C356 375 365 352 360 334 C357 322 353 315 347 310 Z`);
  stroke(`M347 310 C329 280 299 290 297 317 C295 344 311 371 334 373
    C356 375 365 352 360 334 C357 322 353 315 347 310 Z`, "#6b3924", 3);

  // right dog head
  ctx.fillStyle=radial(391,327,78,"#fff6df","#d7aa7d");
  path(`M338 325 C346 286 379 270 413 278 C447 285 469 315 465 350
    C460 388 435 412 400 411 C365 410 337 389 332 357 C330 346 332 334 338 325 Z`);
  stroke(`M338 325 C346 286 379 270 413 278 C447 285 469 315 465 350
    C460 388 435 412 400 411 C365 410 337 389 332 357 C330 346 332 334 338 325 Z`, "#79452b", 3);

  // brown patches
  ctx.fillStyle="#b66839";
  path(`M350 309 C366 282 393 279 403 296 C411 310 400 330 385 334
  C370 337 354 329 350 309 Z`);
  path(`M428 351 C450 340 465 351 457 371 C451 389 432 396 417 384
  C406 374 414 358 428 351 Z`);
  // muzzle
  ellipse(400, 364, 39, 27, radial(390,352,43,"#fff5da","#dfb17d"));
  ellipse(381, 360, 21, 17, "#f6dfb4");
  ellipse(419, 360, 21, 17, "#f6dfb4");
  // eyes
  ellipse(367, 335, 10, 12, "#352019");
  ellipse(428, 334, 10, 12, "#352019");
  ellipse(364, 331, 3, 4, "#fff");
  ellipse(425, 330, 3, 4, "#fff");
  // snout
  ellipse(400, 356, 13, 9, radial(397,352,14,"#4b2a20","#171212"));
  line(400,363,400,372,"#482820",2.4);
  ctx.beginPath();ctx.arc(400,368,15,.14,Math.PI-.14);ctx.strokeStyle="#482820";ctx.lineWidth=2.3;ctx.stroke();
  // collar
  ctx.beginPath();ctx.arc(399,391,47,.15,2.94);ctx.strokeStyle="#d55045";ctx.lineWidth=9;ctx.stroke();
  ellipse(400,430,7,8,"#f6c441","#9b6424",1.3);

  // CENTRAL PIG body, overlays dogs
  ctx.save();
  ctx.shadowColor="rgba(77,37,33,.24)";ctx.shadowBlur=11;ctx.shadowOffsetY=6;
  ellipse(257, 437, 76, 61, radial(240,410,83,"#f7a6a0","#bd5f68"));
  ctx.restore();

  // pig ears
  ctx.fillStyle=radial(218,316,42,"#f79793","#bd5964");
  path(`M227 338 C201 322 196 291 213 280 C232 270 248 294 246 326 Z`);
  stroke(`M227 338 C201 322 196 291 213 280 C232 270 248 294 246 326 Z`, "#974b57", 3);
  ctx.fillStyle=radial(295,314,42,"#f89794","#bb5862");
  path(`M283 325 C282 294 299 272 318 282 C336 292 332 322 307 339 Z`);
  stroke(`M283 325 C282 294 299 272 318 282 C336 292 332 322 307 339 Z`, "#974b57", 3);
  ctx.globalAlpha=.55;
  ellipse(219,301,11,15,"#de6f75");
  ellipse(309,302,11,15,"#de6f75");
  ctx.globalAlpha=1;

  // pig head
  ctx.fillStyle=radial(253,342,77,"#ffb9af","#d66c73");
  path(`M212 337 C216 301 243 286 270 291 C302 296 322 319 319 354
    C316 390 294 413 262 414 C227 414 200 392 201 359 C201 350 205 342 212 337 Z`);
  stroke(`M212 337 C216 301 243 286 270 291 C302 296 322 319 319 354
    C316 390 294 413 262 414 C227 414 200 392 201 359 C201 350 205 342 212 337 Z`, "#9c4d59", 3);

  // pig cheeks
  ctx.globalAlpha=.27;
  ellipse(220,365,21,15,"#d65464");
  ellipse(298,365,21,15,"#d65464");
  ctx.globalAlpha=1;

  // pig eyes
  ellipse(232,337,8,10,"#42242a");
  ellipse(285,337,8,10,"#42242a");
  ellipse(230,334,2.6,3.5,"#fff8e8");
  ellipse(283,334,2.6,3.5,"#fff8e8");

  // pig snout
  ellipse(258,365,33,24, radial(252,358,35,"#f8898c","#c85968"), "#9d4a58", 2);
  ellipse(247,364,5.5,7,"#873f51");
  ellipse(269,364,5.5,7,"#873f51");
  ctx.beginPath();ctx.arc(258,386,13,3.35,6.05);ctx.strokeStyle="#843f4e";ctx.lineWidth=2.4;ctx.stroke();

  // little pig hooves
  ellipse(227, 474, 17, 11, "#a74f59");
  ellipse(286, 474, 17, 11, "#a74f59");
  line(225,470,225,478,"#793d47",1.5);
  line(288,470,288,478,"#793d47",1.5);

  // warm highlights
  ctx.globalAlpha=.22;
  ellipse(238,319,18,10,"#fff8e9");
  ellipse(83,302,16,9,"#fff8e9");
  ellipse(373,301,18,10,"#fff");
  ctx.globalAlpha=1;

  // foreground crumbs
  [[169,477,4],[327,478,3],[150,460,2.5],[350,456,4],[188,492,2]].forEach(([x,y,r]) => {
    ellipse(x,y,r,r*.75,"#ae6232");
  });
}