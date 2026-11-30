async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;overflow:hidden;background:#91afbb;width:512px;height:512px";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);

  let seed = 19271;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const path = d => new Path2D(d);
  function shape(d, fill, stroke, width = 1) {
    const p = path(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p); }
    return p;
  }
  function grad(x, y, X, Y, stops) {
    const g = c.createLinearGradient(x, y, X, Y);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }
  function line(d, color, width) {
    c.lineCap = "round"; c.lineJoin = "round";
    shape(d, null, color, width);
  }
  function metal(d, g, amount = 700) {
    const p = shape(d, g);
    c.save(); c.clip(p);
    for (let i = 0; i < amount; i++) {
      const x = 166 + rand() * 182, y = 74 + rand() * 331;
      c.fillStyle = rand() > .52 ? `rgba(184,214,171,${rand() * .18})` : `rgba(15,61,51,${rand() * .16})`;
      c.fillRect(x, y, .4 + rand() * 1.4, .5 + rand() * 2.7);
    }
    c.restore();
    return p;
  }

  c.fillStyle = grad(0, 0, 390, 512, [[0, "#6f9ba9"], [.43, "#b3c9c9"], [1, "#eee2c0"]]);
  c.fillRect(0, 0, 512, 512);
  let sun = c.createRadialGradient(52, 172, 0, 70, 182, 310);
  sun.addColorStop(0, "#fff2d17a"); sun.addColorStop(.4, "#fff0d12a"); sun.addColorStop(1, "#fff0d100");
  c.fillStyle = sun; c.fillRect(0, 0, 512, 512);
  // Soft, wind-stretched clouds.
  for (let i = 0; i < 44; i++) {
    let x = rand() * 640 - 65, y = 30 + rand() * 330, w = 35 + rand() * 115;
    c.save(); c.translate(x, y); c.scale(w, 8 + rand() * 19);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, "rgba(255,249,226,.17)");
    g.addColorStop(.5, "rgba(255,249,230,.08)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore();
  }

  // A distant, hazy harbor horizon.
  c.fillStyle = "#829b9b";
  c.fillRect(0, 432, 512, 80);
  c.fillStyle = "#8a9d98";
  for (let x = 0; x < 512;) {
    const w = 4 + rand() * 11, h = 3 + rand() * 17;
    c.fillRect(x, 433 - h, w, h); x += w + 2 + rand() * 6;
  }
  c.fillStyle = grad(0, 437, 0, 512, [[0, "#9eb2ad"], [1, "#627f80"]]);
  c.fillRect(0, 438, 512, 74);
  for (let i = 0; i < 250; i++) {
    c.fillStyle = rand() > .5 ? "#cbd0b74a" : "#405e6425";
    c.fillRect(rand() * 512, 440 + rand() * 72, 3 + rand() * 27, .45);
  }
  shape("M0 491 Q77 471 139 474 L188 464 L338 465 Q414 474 512 490 L512 512 L0 512Z", "#4d6050");
  for (let i = 0; i < 180; i++) {
    c.fillStyle = ["#384f43", "#576751", "#6a7457"][i % 3];
    c.beginPath(); c.ellipse(rand() * 512, 483 + rand() * 23, 3 + rand() * 6, 2 + rand() * 4, 0, 0, 7); c.fill();
  }

  // Massive limestone pedestal, seen slightly from below.
  shape("M190 433 L317 432 L336 512 L166 512Z", grad(170, 0, 337, 0, [[0,"#b4a58b"],[.32,"#d3c5a8"],[.75,"#c3b293"],[1,"#8d8873"]]));
  shape("M303 438 L317 432 L336 512 L309 512Z", "#918e78");
  shape("M183 429 L316 428 L323 439 L179 440Z", "#d1c5ab");
  shape("M183 429 L183 434 L317 434 L316 428Z", "#b3a58c");
  shape("M197 403 L303 402 L314 428 L187 429Z", grad(190,0,311,0,[[0,"#beb194"],[.4,"#dfd2b6"],[1,"#a29c83"]]));
  shape("M193 397 L306 397 L308 405 L192 406Z", "#d3c8af");
  shape("M194 405 L305 404 L304 408 L195 409Z", "#837f6c");
  shape("M208 410 L292 410 L296 426 L203 427Z", "#928d78");
  for (let x = 209; x < 290; x += 11) {
    shape(`M${x} 411 L${x + 5} 411 L${x + 6} 424 L${x - 1} 424Z`, "#bfb79c");
  }
  c.save();
  c.clip(path("M190 440 L316 439 L336 512 L166 512Z"));
  for (let y = 447; y < 512; y += 12) {
    line(`M170 ${y} L331 ${y - 1}`, "#8f887151", .7);
    for (let x = 178 + ((y % 24) ? 0 : 15); x < 332; x += 28)
      line(`M${x} ${y} L${x - 2} ${y + 12}`, "#938a7044", .6);
  }
  for (let i = 0; i < 2000; i++) {
    c.fillStyle = rand() > .5 ? "#fff1d213" : "#494c3e13";
    c.fillRect(165 + rand() * 175, 439 + rand() * 73, .5 + rand(), .5 + rand());
  }
  c.restore();

  const bronze = grad(195, 180, 317, 250, [[0,"#8eb59a"],[.22,"#749c85"],[.48,"#5e8e78"],[.72,"#487765"],[1,"#365f54"]]);
  const lightMetal = grad(180, 100, 225, 128, [[0,"#afc7a2"],[.4,"#80a78d"],[.75,"#5c8c76"],[1,"#345e50"]]);

  // Raised right arm and its wind-folded sleeve.
  metal("M235 191 Q223 184 215 170 L203 142 L198 119 L187 116 L190 143 Q190 162 198 181 L208 211 L227 224 L245 207Z", lightMetal);
  shape("M194 131 Q194 160 205 179 L218 202 L227 202 L211 174 L201 142Z", "#4e7d68");
  line("M191 137 Q195 166 211 187 L220 197", "#b1c8a1", 2);
  line("M203 156 L215 180 L227 191", "#315e50", 2);
  metal("M213 179 Q227 180 244 189 L254 205 L234 233 L210 213 L204 198Z", bronze);
  line("M213 184 Q218 204 235 217", "#a2bda0", 2.1);
  line("M208 195 Q218 218 235 225", "#365f52", 2.7);
  line("M221 188 L234 205 L244 207", "#91b298", 1.6);

  // Flowing robe; broad shapes first, then individual ridges and seams.
  metal("M242 185 Q254 179 272 186 L292 198 Q306 208 308 234 L300 276 L304 320 L317 380 L310 393 Q279 400 250 395 L224 398 L210 390 L221 344 L223 300 L226 267 L221 232Z", bronze, 4300);
  shape("M244 199 Q238 228 237 252 L245 292 L234 358 L222 389 L234 394 L252 341 L260 297 L250 258 L259 217Z", "#7da68d");
  shape("M273 193 L277 233 L267 272 L278 303 L270 351 L263 392 L279 395 L289 352 L290 308 L279 271 L288 234 L286 203Z", "#3b6c5c");
  shape("M294 282 Q292 327 306 381 L311 390 L300 391 L287 357 L283 319Z", "#315e51");
  shape("M229 281 L231 317 L220 363 L215 387 L224 391 L237 347 L239 302Z", "#3e715e");
  shape("M253 304 L245 365 L238 393 L250 394 L260 353 L264 324Z", "#426f5d");
  shape("M280 326 L278 366 L272 391 L279 390 L286 356Z", "#8bab91");
  shape("M291 313 L296 348 L300 374 L306 389 L299 388 L288 351Z", "#71967c");
  const folds = [
    ["M244 204 Q234 229 236 254 Q240 278 247 291", "#b0c3a0", 2.3],
    ["M249 210 Q241 236 247 259 L259 288", "#375f51", 2.1],
    ["M258 207 Q255 240 260 252", "#a0b89a", 1.6],
    ["M229 246 Q229 267 237 289", "#a4bd9c", 1.6],
    ["M231 292 Q234 325 222 370 L218 387", "#a5be9d", 1.9],
    ["M243 307 Q239 352 228 383", "#244f45", 1.7],
    ["M257 303 Q251 361 242 387", "#a2bb99", 2.2],
    ["M265 311 Q269 343 257 389", "#244f44", 2.3],
    ["M270 320 L264 374", "#8aad91", 1.3],
    ["M285 317 Q287 351 278 388", "#254f44", 2.2],
    ["M293 341 L304 384", "#a4ba97", 1.5],
    ["M225 390 Q253 384 264 392 Q291 386 310 391", "#234b42", 1.5]
  ];
  folds.forEach(f => line(...f));
  // The diagonal mantle across the chest.
  metal("M239 188 Q255 198 285 214 L291 231 Q269 223 249 212 L230 207Z", grad(240,190,267,229,[[0,"#a8c0a0"],[.5,"#729b82"],[1,"#426f5b"]]));
  line("M235 196 Q257 213 285 223", "#b3c6a4", 1.5);
  line("M235 203 Q261 222 288 230", "#315e50", 2);

  // Neck, hair, and face.
  metal("M250 157 L249 182 L240 190 Q252 202 271 198 L278 189 L267 178 L268 157Z", bronze);
  shape("M255 164 L254 183 L266 190 L271 187 L264 174 L265 161Z", "#315e50");
  line("M251 175 L251 187 L260 192", "#b1c3a0", 1.6);
  metal("M245 140 Q246 126 262 125 Q280 127 282 145 L276 173 L267 184 L251 176 L244 160Z", grad(245,141,281,153,[[0,"#91b194"],[.5,"#668e77"],[1,"#2e5a4f"]]));
  shape("M248 143 Q253 137 268 140 L271 154 L268 171 L262 179 L252 173 L247 160Z", grad(246,143,273,158,[[0,"#b3c4a0"],[.42,"#91ad8e"],[1,"#608872"]]));
  shape("M270 139 Q282 145 276 167 L270 178 L269 167 L272 155Z", "#2d574a");
  line("M274 145 Q280 154 272 170", "#82a58a", 1.5);
  line("M277 143 Q285 157 277 175", "#486f5b", 2);
  shape("M248 150 L254 148 L258 151 L253 151Z", "#436751");
  shape("M262 150 L267 148 L270 151 L264 152Z", "#3c604e");
  line("M250 151 L254 151", "#263e35", .65);
  line("M263 151 L267 151", "#283f35", .65);
  shape("M258 151 L256 161 L260 163 L263 161 L260 159 L260 151Z", "#64866a");
  line("M257 152 L256 160 L259 161", "#c2ccaa", 1);
  line("M255 167 Q259 165 264 167", "#45654f", 1.1);
  line("M256 169 L262 170", "#b1bea0", .7);
  shape("M253 173 Q259 177 265 173 L261 178Z", "#7a997c");

  // Seven rays of the diadem.
  const spikes = [
    "M245 137 L222 117 L248 129Z",
    "M247 129 L234 98 L254 124Z",
    "M254 125 L252 88 L262 123Z",
    "M262 124 L273 91 L270 129Z",
    "M270 128 L293 105 L276 135Z",
    "M276 135 L308 123 L279 142Z",
    "M243 143 L216 137 L244 136Z"
  ];
  spikes.forEach((d, i) => {
    shape(d, i < 3 ? "#81a98b" : "#527e68", "#406d58", .65);
  });
  line("M253 91 L257 122", "#c1cba7", .9);
  line("M235 100 L250 125", "#b9c7a0", .8);
  metal("M242 137 Q257 123 274 134 L280 144 L275 148 Q260 136 246 146Z", grad(244,130,280,147,[[0,"#b3c4a0"],[.5,"#83a488"],[1,"#527c64"]]));
  line("M244 137 Q259 127 274 137", "#c0ccaa", 1.3);
  for (let i = 0; i < 7; i++) {
    let x = 247 + i * 4.2, y = 135 + Math.pow((i - 2.6) / 2.8, 2) * 4;
    shape(`M${x} ${y} l2 -.2 l.5 5 l-2 .2Z`, "#345a49");
  }

  // Tablet tucked into the left arm.
  metal("M282 220 L308 210 L321 266 L291 278Z", grad(282,230,320,250,[[0,"#a2b79a"],[.15,"#789d83"],[.9,"#5f886f"],[1,"#345f4e"]]), 500);
  shape("M307 210 L311 213 L324 267 L321 270 L308 215Z", "#345c4e");
  line("M283 221 L307 212 L319 264", "#b4c4a2", 1.3);
  c.save(); c.translate(292, 231); c.rotate(-.235);
  c.textAlign = "center"; c.fillStyle = "#395e4d";
  c.font = "3.7px Georgia,serif";
  c.fillText("JULY IV", 5, 0);
  c.fillText("MDCCLXXVI", 5, 6);
  c.restore();
  // Bent forearm and gripping fingers.
  metal("M303 279 Q319 276 326 260 L322 240 L315 236 L309 243 L313 253 Q304 260 293 261 L284 272Z", bronze);
  line("M294 269 Q311 271 319 257", "#a5bd9b", 2);
  shape("M313 245 L308 233 Q308 230 311 231 L315 238 L313 227 Q313 224 316 227 L319 238 L319 230 Q321 228 322 232 L325 245 L322 251 L316 251Z", "#89a78a");
  line("M316 235 L319 244 M320 236 L322 245 M311 237 L314 245", "#436b56", .8);

  // Torch hand and handle.
  shape("M185 93 L193 93 L195 122 L188 123Z", "#385f50");
  metal("M187 121 L183 114 L183 103 Q183 100 186 102 L188 109 L188 100 Q189 97 192 100 L195 108 L197 116 L194 125Z", lightMetal);
  line("M186 105 L189 114 M189 102 L192 113 M192 103 L195 114", "#3d6854", .9);
  line("M186 118 L190 122", "#c3ceaa", 1.1);
  shape("M181 92 L197 92 L195 98 L184 98Z", "#4c7560");
  shape("M176 81 L202 81 L197 92 L182 92Z", grad(176,0,203,0,[[0,"#aec09a"],[.4,"#769b7c"],[1,"#3d6551"]]));
  line("M178 84 L200 84 M182 90 L197 90", "#c0c8a1", 1);
  shape("M176 79 L202 79 L203 82 L175 82Z", "#58795e");
  for (let x = 179; x < 202; x += 4) line(`M${x} 80 L${x} 87`, "#3b5c48", .8);
  // Gilded flame, catching the sun rather than emitting light.
  shape("M179 77 Q173 68 181 59 Q187 53 186 43 Q199 51 195 61 Q205 62 201 70 L196 78Z",
    grad(176,52,201,73,[[0,"#f5dc91"],[.35,"#e6c26c"],[.63,"#b88b3c"],[1,"#785c32"]]));
  shape("M181 74 Q178 67 185 60 Q191 54 188 49 Q197 57 189 65 Q186 69 187 76Z", "#ffe4a0");
  line("M191 74 Q199 68 196 64", "#edcc79", 1.6);
  shape("M179 77 L198 77 L198 80 L180 80Z", "#a68c50");

  // Copper seams, small weathered scars and the foot below the hem.
  line("M223 371 L232 372 M246 354 L253 355 M284 366 L290 365 M238 235 L244 237", "#274f453f", .6);
  shape("M236 392 Q244 389 251 393 L255 397 L236 398 L229 396Z", "#46735f");
  line("M234 396 L251 396", "#98ae8d", 1);

  // Fine photographic grain unifies stone, sky and oxidized metal.
  const grain = document.createElement("canvas");
  grain.width = grain.height = 512;
  const gc = grain.getContext("2d");
  const pixels = gc.createImageData(512, 512);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const v = rand() > .5 ? 255 : 20;
    pixels.data[i] = v; pixels.data[i + 1] = v; pixels.data[i + 2] = v;
    pixels.data[i + 3] = Math.floor(rand() * 11);
  }
  gc.putImageData(pixels, 0, 0);
  c.drawImage(grain, 0, 0);
  const vignette = c.createRadialGradient(255, 228, 155, 256, 256, 355);
  vignette.addColorStop(0, "rgba(23,42,40,0)");
  vignette.addColorStop(1, "rgba(23,42,40,.16)");
  c.fillStyle = vignette; c.fillRect(0, 0, 512, 512);
}