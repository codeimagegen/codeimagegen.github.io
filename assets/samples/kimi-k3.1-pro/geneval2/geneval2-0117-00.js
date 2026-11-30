async function render(stage) {
  const canvas = document.createElement("canvas");
  const S = 3;
  canvas.width = canvas.height = 512 * S;
  canvas.style.width = canvas.style.height = "512px";
  canvas.style.display = "block";
  canvas.setAttribute("aria-label", "A lion leaping over a sparkling white dog in a golden savanna");
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 731942;
  const rnd = () => {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const pick = a => a[Math.floor(rnd() * a.length)];
  const path = (d, fill, stroke, width = 1) => {
    const p = d instanceof Path2D ? d : new Path2D(d);
    if (fill) { ctx.fillStyle = fill; ctx.fill(p); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(p); }
    return p;
  };
  const line = (d, color, width = 1) => path(d, null, color, width);
  const ellipse = (x, y, rx, ry, fill) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  };

  const sky = ctx.createLinearGradient(0, 0, 0, 355);
  sky.addColorStop(0, "#7899aa");
  sky.addColorStop(.43, "#b9bdba");
  sky.addColorStop(.76, "#e8c99c");
  sky.addColorStop(1, "#f5d79b");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  const sun = ctx.createRadialGradient(91, 100, 2, 91, 100, 145);
  sun.addColorStop(0, "rgba(255,250,214,.95)");
  sun.addColorStop(.12, "rgba(255,236,177,.52)");
  sun.addColorStop(.5, "rgba(255,218,158,.16)");
  sun.addColorStop(1, "rgba(255,215,150,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 270, 270);
  ellipse(91, 101, 24, 24, "rgba(255,246,207,.48)");

  ctx.save();
  ctx.filter = "blur(9px)";
  ellipse(333, 89, 82, 9, "rgba(244,236,215,.16)");
  ellipse(379, 113, 67, 7, "rgba(250,232,207,.12)");
  ellipse(166, 177, 98, 8, "rgba(255,229,193,.12)");
  ctx.restore();

  path("M0 291 C47 269 76 278 111 257 C150 232 178 264 211 258 C253 249 280 220 322 241 C356 258 383 244 414 253 C454 265 477 246 512 251 L512 355 L0 355 Z", "#7f8e82");
  path("M0 307 C54 290 100 305 145 282 C190 260 229 296 275 277 C319 258 354 286 398 275 C445 264 475 284 512 274 L512 360 L0 360 Z", "#96977a");
  path("M0 325 C68 302 110 326 166 306 C221 287 258 322 312 302 C361 284 402 313 447 298 C474 289 495 295 512 300 L512 370 L0 370 Z", "#aaa076");

  ctx.save();
  ctx.globalAlpha = .23;
  for (let i = 0; i < 90; i++) {
    const x = rnd() * 512, y = 278 + rnd() * 60;
    const h = 3 + rnd() * 12;
    line(`M${x} ${y} q${(rnd()-.5)*4} ${-h*.6} ${(rnd()-.5)*7} ${-h}`, pick(["#394d42", "#586049", "#6e694a"]), .7);
  }
  ctx.restore();

  const ground = ctx.createLinearGradient(0, 320, 0, 512);
  ground.addColorStop(0, "#b6a36c");
  ground.addColorStop(.43, "#96844f");
  ground.addColorStop(1, "#5e5734");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 327, 512, 185);

  const groundGlow = ctx.createRadialGradient(253, 351, 10, 253, 380, 260);
  groundGlow.addColorStop(0, "rgba(245,211,137,.32)");
  groundGlow.addColorStop(1, "rgba(91,75,38,0)");
  ctx.fillStyle = groundGlow;
  ctx.fillRect(0, 320, 512, 192);

  for (let i = 0; i < 520; i++) {
    const x = rnd() * 512;
    const y = 331 + Math.pow(rnd(), .72) * 177;
    const depth = (y - 320) / 192;
    const h = 2 + rnd() * (5 + depth * 18);
    const bend = (rnd() - .5) * (4 + depth * 7);
    ctx.globalAlpha = .15 + depth * .37;
    line(`M${x.toFixed(1)} ${y.toFixed(1)} q${(bend*.25).toFixed(1)} ${(-h*.55).toFixed(1)} ${bend.toFixed(1)} ${(-h).toFixed(1)}`,
      pick(["#d4bc72", "#c0a65d", "#756a38", "#4e5532", "#e0c681"]), .35 + depth * .65);
  }
  ctx.globalAlpha = 1;

  ctx.save();
  ctx.filter = "blur(7px)";
  ellipse(252, 407, 153, 16, "rgba(45,35,20,.25)");
  ctx.restore();
  ctx.save();
  ctx.filter = "blur(3px)";
  ellipse(253, 417, 68, 8, "rgba(41,35,25,.30)");
  ctx.restore();

  for (let i = 0; i < 48; i++) {
    const x = 90 + rnd() * 270, y = 374 + rnd() * 31;
    ellipse(x, y, .35 + rnd() * 1.2, .3 + rnd() * .7, `rgba(229,202,143,${.08 + rnd()*.2})`);
  }

  const fur = (p, box, count, palette, angle = 0, minLen = 2, maxLen = 7, alpha = .3) => {
    ctx.save();
    ctx.clip(p);
    for (let i = 0; i < count; i++) {
      const x = box[0] + rnd() * box[2];
      const y = box[1] + rnd() * box[3];
      const a = angle + (rnd() - .5) * .85;
      const l = minLen + rnd() * (maxLen - minLen);
      ctx.globalAlpha = alpha * (.35 + rnd() * .65);
      ctx.strokeStyle = pick(palette);
      ctx.lineWidth = .3 + rnd() * .65;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + Math.cos(a) * l * .45, y + Math.sin(a) * l * .45 - .5, x + Math.cos(a) * l, y + Math.sin(a) * l);
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  };

  const tailGrad = ctx.createLinearGradient(40, 130, 155, 207);
  tailGrad.addColorStop(0, "#9a5d28");
  tailGrad.addColorStop(.5, "#d69b46");
  tailGrad.addColorStop(1, "#b4742e");
  const tail = path("M151 181 C124 180 109 151 86 137 C66 125 48 130 40 145 C31 162 43 180 57 173 C64 169 62 160 56 158 C48 156 47 164 52 166 C43 166 43 153 51 146 C61 137 73 143 86 155 C106 174 116 198 146 203 Z", tailGrad, "#7b4a25", .8);
  fur(tail, [35, 125, 120, 82], 150, ["#f2c16c", "#875024", "#c18439"], .8, 2, 5, .35);
  const tuft = path("M42 142 C33 137 28 143 30 151 C23 156 29 165 37 164 C39 174 50 174 54 166 C62 163 60 153 53 150 C53 142 47 139 42 142 Z", "#493021");
  fur(tuft, [26, 138, 34, 36], 90, ["#2e211b", "#7b4a2a", "#a26632"], 1.4, 3, 8, .55);

  const farLion = ctx.createLinearGradient(0, 185, 0, 292);
  farLion.addColorStop(0, "#a96329");
  farLion.addColorStop(1, "#71401f");
  const farHind = path("M161 187 C145 197 130 214 114 226 C100 236 82 235 69 241 C58 246 60 255 73 259 C84 261 102 256 113 254 C130 250 142 239 154 229 L184 208 Z", farLion, "#734321", .8);
  fur(farHind, [60, 185, 125, 77], 170, ["#d79a4a", "#73411f", "#b87732"], 2.8, 2, 6, .35);
  path("M68 242 C72 246 72 253 75 258 M78 240 C82 245 82 253 84 258 M88 239 C92 244 92 251 94 256", null, "#5e391f", .65);

  const farFront = path("M299 176 C319 176 332 194 345 213 C358 231 380 237 401 237 C414 236 421 244 414 252 C405 260 384 254 371 253 C345 250 326 238 311 219 L284 196 Z", farLion, "#704020", .8);
  fur(farFront, [286, 176, 132, 83], 180, ["#d89a49", "#6c3c1e", "#b87330"], .7, 2, 6, .32);
  line("M399 238 C399 244 402 250 405 254 M407 238 C407 244 410 248 413 250", "#5b351e", .7);

  const bodyGrad = ctx.createLinearGradient(0, 139, 0, 232);
  bodyGrad.addColorStop(0, "#efbf66");
  bodyGrad.addColorStop(.28, "#dca14c");
  bodyGrad.addColorStop(.67, "#bd7a32");
  bodyGrad.addColorStop(1, "#865024");
  ctx.save();
  ctx.shadowColor = "rgba(46,29,16,.25)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 5;
  var body = path("M154 171 C187 145 247 137 293 150 C316 156 329 170 332 187 C336 205 318 220 291 226 C260 233 229 218 198 221 C171 224 147 225 133 208 C120 192 133 178 154 171 Z", bodyGrad, "#855126", 1);
  ctx.restore();
  fur(body, [127, 143, 208, 88], 1050, ["#f8d47e", "#e9b45b", "#9d5d29", "#73431f", "#c88739"], .03, 2, 8, .32);

  path("M144 202 C167 214 184 207 207 209 C239 211 261 224 291 217 C305 214 317 207 325 197 C319 216 301 225 278 227 C248 229 226 217 198 221 C172 224 150 222 138 211 Z", "rgba(238,181,91,.34)");
  line("M156 172 C189 151 242 145 282 153", "rgba(255,221,139,.58)", 1.5);
  line("M167 177 C151 185 147 197 153 207", "rgba(113,63,27,.42)", 1.1);
  line("M279 158 C295 169 299 184 294 199", "rgba(120,67,28,.36)", 1.2);
  line("M208 213 C221 207 238 208 250 214", "rgba(255,206,116,.25)", 1);

  const nearGrad = ctx.createLinearGradient(0, 198, 0, 299);
  nearGrad.addColorStop(0, "#d99a45");
  nearGrad.addColorStop(.55, "#bd7831");
  nearGrad.addColorStop(1, "#8a4d24");
  const nearHind = path("M174 201 C184 209 180 226 169 244 C160 259 148 273 133 279 L117 281 C105 283 103 292 115 297 C129 302 148 294 159 285 C178 270 194 249 204 227 L209 207 Z", nearGrad, "#7b4722", .9);
  fur(nearHind, [106, 200, 105, 100], 290, ["#edb65d", "#9b5928", "#6f3e20", "#cd8738"], 1.9, 2, 7, .4);
  path("M112 282 C117 286 116 293 118 297 M122 280 C127 285 126 293 128 297 M133 278 C137 283 137 290 138 294", null, "#64391e", .75);
  line("M154 269 C163 262 173 250 179 239", "rgba(245,190,99,.34)", 1.1);

  const nearFront = path("M307 186 C322 186 332 202 337 220 C342 239 351 255 367 264 L395 269 C408 270 412 280 401 286 C389 292 366 284 352 281 C329 274 314 257 305 239 C296 221 287 210 287 198 Z", nearGrad, "#784421", .9);
  fur(nearFront, [286, 186, 123, 103], 310, ["#f0ba61", "#a7622a", "#75401f", "#cc8738"], 1.15, 2, 7, .38);
  line("M393 270 C391 276 394 282 398 286 M402 271 C400 276 402 280 405 282 M383 267 C382 274 384 280 387 285", "#60371e", .75);
  line("M325 230 C330 247 342 262 356 269", "rgba(247,193,100,.38)", 1.1);

  const maneGrad = ctx.createRadialGradient(355, 139, 12, 340, 158, 79);
  maneGrad.addColorStop(0, "#a35c2b");
  maneGrad.addColorStop(.43, "#78401f");
  maneGrad.addColorStop(.78, "#4b2b1d");
  maneGrad.addColorStop(1, "#32221b");
  const mane = path("M306 104 C314 91 328 95 335 82 C347 89 355 78 365 90 C381 84 387 98 398 103 C397 117 414 121 407 135 C421 146 410 157 415 169 C403 177 409 193 394 198 C391 214 374 210 365 224 C351 218 341 231 329 218 C312 224 306 208 292 205 C295 188 278 181 285 167 C273 153 288 143 281 129 C296 121 292 109 306 104 Z", maneGrad, "#38251b", 1);

  ctx.save();
  ctx.clip(mane);
  for (let i = 0; i < 850; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 12 + rnd() * 62;
    const x = 346 + Math.cos(a) * r * .82;
    const y = 155 + Math.sin(a) * r;
    const len = 5 + rnd() * 13;
    ctx.globalAlpha = .14 + rnd() * .35;
    ctx.strokeStyle = pick(["#d08138", "#a95e2a", "#2b1d18", "#e09a48", "#5b301e"]);
    ctx.lineWidth = .45 + rnd() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x - Math.cos(a) * len * .35, y - Math.sin(a) * len * .35);
    ctx.quadraticCurveTo(x + Math.sin(a) * 2, y - Math.cos(a) * 2, x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalAlpha = 1;

  path("M302 126 C310 107 331 100 347 105 C326 118 318 141 322 161 C325 184 339 201 356 211 C332 213 309 199 300 178 C292 160 293 142 302 126 Z", "rgba(42,25,18,.30)");
  path("M309 111 C325 98 337 100 345 96 M292 139 C302 126 307 118 316 113 M296 185 C308 193 315 202 329 205 M367 211 C378 202 386 200 391 188", null, "rgba(221,133,55,.38)", 1.4);

  path("M369 115 C366 103 374 95 384 99 C394 103 395 114 389 122 Z", "#b87837", "#59331f", .9);
  path("M375 113 C374 105 380 103 385 106 C389 109 389 114 386 117 Z", "#63402e");
  path("M350 120 C339 114 339 102 348 97 C358 92 368 101 366 113 Z", "#c68a43", "#60371f", .9);
  path("M351 113 C345 109 346 103 351 101 C357 100 361 105 360 111 Z", "#704331");

  const faceGrad = ctx.createLinearGradient(348, 107, 399, 185);
  faceGrad.addColorStop(0, "#efbd68");
  faceGrad.addColorStop(.5, "#d69a4b");
  faceGrad.addColorStop(1, "#a86531");
  const face = path("M350 116 C361 104 381 105 391 116 C399 123 399 133 405 137 C414 139 424 141 428 149 C431 156 424 164 414 164 L405 164 C400 178 389 186 374 185 C357 184 344 173 341 157 C338 141 341 125 350 116 Z", faceGrad, "#6f4124", .85);
  fur(face, [340, 106, 89, 80], 290, ["#f8d382", "#bd7a39", "#8d522a", "#e6ac59"], .25, 1.5, 4.5, .3);

  path("M391 143 C400 137 411 140 416 146 C423 145 429 150 426 157 C423 164 413 166 404 162 C398 169 387 166 386 158 C385 152 387 147 391 143 Z", "#e9c084");
  path("M405 158 C411 161 419 160 425 156 C422 165 413 169 405 164 Z", "#c89562");
  path("M414 141 C420 140 427 143 429 148 C428 152 424 154 420 153 L414 148 Z", "#302721");
  ellipse(423, 145.5, 2.1, 1.1, "rgba(255,255,240,.36)");
  line("M425 156 C418 157 413 156 408 154 M416 161 C413 165 409 166 405 164", "#5a3827", .9);
  path("M376 129 C382 124 390 125 394 130 C389 130 383 132 378 134 Z", "#5c3922");
  path("M379 132 C383 129 389 129 391 132 C389 137 383 138 379 135 Z", "#241f19");
  ellipse(386, 132.5, 2.2, 2.7, "#b78335");
  ellipse(386.4, 132.3, .85, 2.1, "#171713");
  ellipse(387.2, 131.2, .7, .7, "#fff7d8");
  line("M375 125 C382 120 391 121 396 126", "#7b4b28", 1.5);
  line("M398 132 C401 137 401 141 399 145", "rgba(112,64,31,.55)", .8);
  line("M359 155 C362 168 371 176 382 178", "rgba(255,213,133,.34)", 1.1);

  const whiskers = [[408,149,442,143],[409,153,445,153],[407,157,440,165],[401,160,428,174]];
  ctx.globalAlpha = .58;
  for (const w of whiskers) line(`M${w[0]} ${w[1]} Q${(w[0]+w[2])/2} ${w[1]-2} ${w[2]} ${w[3]}`, "#f7e4bf", .55);
  ctx.globalAlpha = 1;
  for (const [x,y] of [[402,149],[406,151],[401,154],[407,156],[399,157]]) ellipse(x,y,.65,.55,"#6e4a33");

  path("M337 177 C345 183 349 192 347 204 C357 199 363 204 365 216 C374 207 383 207 391 203 C383 218 370 220 365 224 C351 218 341 231 329 218 C316 222 307 214 303 205 C318 203 326 191 337 177 Z", "rgba(71,36,23,.72)");
  for (let i = 0; i < 45; i++) {
    const x = 316 + rnd() * 65, y = 190 + rnd() * 25;
    line(`M${x} ${y-5} q${(rnd()-.5)*5} 6 ${(rnd()-.5)*7} ${8+rnd()*7}`, pick(["rgba(194,105,43,.5)","rgba(42,25,18,.65)","rgba(130,65,29,.6)"]), .7);
  }

  const dogFar = ctx.createLinearGradient(0, 370, 0, 420);
  dogFar.addColorStop(0, "#d8d5c5");
  dogFar.addColorStop(1, "#aaa998");
  path("M235 373 C244 375 248 383 244 395 L241 407 C250 409 251 415 244 418 L227 418 C220 416 222 411 228 407 L226 385 Z", dogFar, "#979889", .65);
  path("M277 369 C286 369 291 377 290 388 L293 407 C301 409 302 415 295 418 L280 418 C274 415 276 410 281 407 L275 386 Z", dogFar, "#979889", .65);

  const dogWhite = ctx.createLinearGradient(0, 320, 0, 410);
  dogWhite.addColorStop(0, "#fffdf0");
  dogWhite.addColorStop(.48, "#eeeade");
  dogWhite.addColorStop(1, "#bbbcaf");
  const dogTail = path("M217 354 C201 356 188 346 186 334 C183 323 190 316 198 320 C205 324 205 333 199 337 C195 340 191 336 193 332 C190 343 205 342 219 342 Z", dogWhite, "#aaa99a", .8);
  fur(dogTail, [184,317,39,40], 150, ["#ffffff", "#d2d1c4", "#b5b5a8"], -1.2, 2, 7, .55);

  path("M213 371 C223 369 231 376 229 387 L221 406 C229 409 229 415 222 418 L205 418 C198 414 202 409 208 406 L207 385 Z", dogWhite, "#a5a698", .7);
  path("M265 373 C275 371 282 379 280 390 L275 408 C284 410 284 416 277 419 L260 419 C253 415 257 410 262 407 L259 389 Z", dogWhite, "#a5a698", .7);

  const dogBody = path("M213 347 C228 335 254 334 275 342 C290 348 297 362 289 377 C282 389 265 392 247 388 L222 386 C207 383 198 371 201 359 C203 353 207 350 213 347 Z", dogWhite, "#a7a899", .8);
  fur(dogBody, [199,334,99,59], 530, ["#ffffff", "#fff9e8", "#c2c3b7", "#dad9cc", "#acafa3"], .05, 2, 7, .48);
  path("M210 351 C229 340 253 340 272 346", null, "rgba(255,255,250,.9)", 1.6);
  path("M207 374 C226 383 254 382 275 385 C260 393 235 387 221 386 C214 384 209 380 207 374 Z", "rgba(151,155,145,.17)");

  path("M297 316 C298 305 302 294 307 291 C313 297 316 309 315 321 Z", "#dedfd3", "#a7aa9d", .75);
  path("M303 312 L307 299 L311 315 Z", "#b7a9a0");
  const dogHead = path("M274 315 L275 296 C276 289 282 290 287 299 L293 310 C304 307 316 313 321 325 C330 329 335 338 331 346 C327 352 317 353 309 351 C302 362 286 364 275 355 C263 346 261 327 274 315 Z", dogWhite, "#9fa296", .85);
  fur(dogHead, [263,290,72,73], 390, ["#ffffff", "#fff8e9", "#c5c6ba", "#d9d8cb", "#aeb1a6"], .7, 1.5, 5.5, .48);
  path("M277 313 L279 298 L287 310 Z", "#c3aca4");
  line("M274 316 C280 312 286 311 292 313", "rgba(255,255,250,.8)", 1.4);

  path("M307 333 C316 329 326 332 330 338 C334 344 328 350 320 350 L307 348 C301 344 302 337 307 333 Z", "#f5f1e5");
  path("M325 333 C331 332 335 336 334 340 C332 344 327 344 323 341 C321 338 322 335 325 333 Z", "#292b29");
  ellipse(329, 335.3, 1.8, .9, "rgba(255,255,255,.55)");
  path("M301 323 C305 319 312 320 315 324 C311 324 307 326 303 328 Z", "#77786e");
  ellipse(308.5, 325.2, 3.1, 3.5, "#262b29");
  ellipse(309.4, 324.1, 1.05, 1.15, "#ffffff");
  line("M328 345 C323 347 318 346 315 344 M320 349 C317 352 313 352 310 350", "#68675e", .75);
  line("M296 337 C294 346 298 352 304 355", "rgba(163,161,147,.45)", .8);

  path("M271 347 C278 352 289 355 300 352 L302 359 C289 364 277 359 269 354 Z", "#267f8c", "#175968", .7);
  path("M273 348 C282 353 291 355 299 353", null, "#73d4d2", 1.2);
  path("M285 359 L290 359 L292 365 L287 370 L282 365 Z", "#e6b94f", "#9b7228", .65);
  ellipse(286, 362, 1.2, 1.2, "#fff4b0");

  for (const [x,y] of [[207,412],[214,412],[263,413],[270,413],[283,412],[290,412]]) {
    line(`M${x} ${y-3} q-1 2 0 4`, "#85887e", .55);
  }

  const edgeTufts = [
    [205,353,-5,-4],[213,346,-3,-6],[224,341,-1,-6],[238,338,1,-5],[252,339,2,-5],
    [269,342,3,-4],[283,349,5,-2],[290,360,5,1],[287,376,4,4],[275,385,2,5],
    [221,385,-2,5],[207,378,-5,3],[201,365,-5,0],[267,322,-5,-2],[266,333,-5,1],
    [271,348,-4,4],[282,359,-1,5],[298,357,2,5],[309,351,4,3],[321,324,4,-3]
  ];
  for (const [x,y,dx,dy] of edgeTufts) {
    line(`M${x-dx*.25} ${y-dy*.25} Q${x+dy*.3} ${y-dx*.2} ${x+dx} ${y+dy}`, "rgba(247,246,235,.9)", 1.15);
  }

  function sparkle(x, y, r, color = "#fff8c9", rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.8);
    glow.addColorStop(0, "rgba(255,250,210,.72)");
    glow.addColorStop(.25, "rgba(255,224,130,.24)");
    glow.addColorStop(1, "rgba(255,220,120,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(-r*3, -r*3, r*6, r*6);
    ctx.shadowColor = color;
    ctx.shadowBlur = r * .8;
    const p = new Path2D();
    p.moveTo(0, -r);
    p.bezierCurveTo(r*.12, -r*.22, r*.22, -r*.12, r, 0);
    p.bezierCurveTo(r*.22, r*.12, r*.12, r*.22, 0, r);
    p.bezierCurveTo(-r*.12, r*.22, -r*.22, r*.12, -r, 0);
    p.bezierCurveTo(-r*.22, -r*.12, -r*.12, -r*.22, 0, -r);
    ctx.fillStyle = color;
    ctx.fill(p);
    ellipse(0, 0, r*.12, r*.12, "#ffffff");
    ctx.restore();
  }

  ctx.save();
  for (let i = 0; i < 58; i++) {
    const a = rnd() * Math.PI * 2;
    const rr = .65 + rnd() * .4;
    const x = 258 + Math.cos(a) * 91 * rr;
    const y = 359 + Math.sin(a) * 70 * rr;
    const r = .45 + rnd() * 1.25;
    ctx.globalAlpha = .25 + rnd() * .65;
    ellipse(x, y, r, r, pick(["#fffbe0", "#ffe29a", "#ffffff", "#d7ffff"]));
  }
  ctx.restore();

  sparkle(190, 319, 8, "#fff4bc", .12);
  sparkle(251, 302, 6.5, "#ffffff", .2);
  sparkle(340, 315, 10, "#fff0a6", .08);
  sparkle(342, 376, 6.5, "#e5ffff", .3);
  sparkle(180, 385, 5.5, "#fff4b0", .15);
  sparkle(316, 283, 4.2, "#ffffff", .2);
  sparkle(224, 419, 4.4, "#ffe8a0", .1);
  sparkle(287, 365, 3.7, "#ffffff", .1);
  sparkle(362, 348, 3.4, "#fff7d0", .25);
  sparkle(204, 350, 3.2, "#ffffff", .1);

  ctx.save();
  const arc = ctx.createLinearGradient(170, 0, 350, 0);
  arc.addColorStop(0, "rgba(255,239,177,0)");
  arc.addColorStop(.5, "rgba(255,247,206,.42)");
  arc.addColorStop(1, "rgba(255,239,177,0)");
  line("M174 370 C177 318 219 286 267 287 C310 288 344 313 354 350", arc, .75);
  ctx.restore();

  for (let i = 0; i < 100; i++) {
    const x = rnd() * 512;
    const y = 449 + rnd() * 70;
    const h = 9 + rnd() * 31;
    const bend = (rnd() - .5) * 16;
    ctx.globalAlpha = .25 + rnd() * .45;
    line(`M${x} ${y} Q${x+bend*.1} ${y-h*.55} ${x+bend} ${y-h}`,
      pick(["#343f29", "#4c5030", "#72653a", "#aa8e4c", "#c2a15a"]), .65 + rnd() * 1.1);
  }
  ctx.globalAlpha = 1;

  const vignette = ctx.createRadialGradient(256, 240, 170, 256, 256, 375);
  vignette.addColorStop(0, "rgba(30,25,20,0)");
  vignette.addColorStop(.72, "rgba(30,25,20,.03)");
  vignette.addColorStop(1, "rgba(24,25,22,.25)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  for (let i = 0; i < 5500; i++) {
    const v = rnd() > .5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${.012 + rnd()*.018})`;
    ctx.fillRect(rnd()*512, rnd()*512, .55, .55);
  }
  ctx.restore();

  return canvas;
}