async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#d3d0cb;position:relative";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1536;
  canvas.style.cssText = "width:512px;height:512px;display:block";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(3, 3);

  let seed = 137;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const path = s => new Path2D(s);
  function fill(s, color, stroke, width = 1) {
    c.fillStyle = color;
    const p = typeof s === "string" ? path(s) : s;
    c.fill(p);
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke(p);
    }
  }
  function linear(x1, y1, x2, y2, stops) {
    const g = c.createLinearGradient(x1, y1, x2, y2);
    stops.forEach(([p, color]) => g.addColorStop(p, color));
    return g;
  }
  function radial(x, y, r, stops, x2 = x, y2 = y) {
    const g = c.createRadialGradient(x, y, 0, x2, y2, r);
    stops.forEach(([p, color]) => g.addColorStop(p, color));
    return g;
  }
  function ellipse(x, y, rx, ry, color, rotation = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  function line(s, color, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.stroke(path(s));
  }
  function text(t, x, y, size, color = "#deded9", weight = "400", align = "center") {
    c.font = `${weight} ${size}px Arial, Helvetica, sans-serif`;
    c.fillStyle = color;
    c.textAlign = align;
    c.fillText(t, x, y);
  }
  function shadow(x, y, rx, ry, alpha) {
    c.save();
    c.translate(x, y);
    c.scale(rx, ry);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(13,12,11,${alpha})`);
    g.addColorStop(.45, `rgba(20,18,16,${alpha * .55})`);
    g.addColorStop(1, "rgba(20,18,16,0)");
    c.fillStyle = g;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }

  c.fillStyle = linear(0, 0, 510, 512, [
    [0, "#eeede9"], [.45, "#dedcd6"], [1, "#bdbab4"]
  ]);
  c.fillRect(0, 0, 512, 512);
  c.fillStyle = radial(181, 137, 400, [[0, "rgba(255,255,255,.24)"], [1, "rgba(255,255,255,0)"]]);
  c.fillRect(0, 0, 512, 512);
  shadow(292, 446, 205, 43, .25);
  shadow(352, 438, 113, 22, .38);
  shadow(178, 443, 99, 19, .65);

  // The three visible planes of the matte presentation carton.
  fill("M282 110 L318 91 L456 105 L420 124 Z",
    linear(286, 93, 435, 125, [[0, "#333532"], [.55, "#252724"], [1, "#161917"]]));
  fill("M420 124 L456 105 L456 426 L420 448 Z",
    linear(420, 125, 457, 125, [[0, "#111412"], [.45, "#242723"], [1, "#161a16"]]));
  fill("M282 110 L420 124 L420 448 L282 430 Z",
    linear(282, 120, 425, 410, [[0, "#242725"], [.35, "#171a18"], [.8, "#181b18"], [1, "#101310"]]));
  line("M283 110 L420 124 L455 105", "#535650", .65);
  line("M420 125 L420 447", "#4a4c45", .65);
  line("M455 107 L455 425 L422 446", "rgba(139,141,126,.2)", .65);
  line("M284 111 L284 429", "rgba(126,129,117,.16)", .7);
  line("M286 427 L417 444", "#30342c", 1);
  line("M305 98 L442 112", "#171b16", .7);

  c.save();
  c.transform(1, 14 / 138, 0, 1, 282, 110);
  text("BE@RBRICK", 68, 34, 18, "#e0e0d5", "900");
  text("™", 126, 25, 5, "#dddcd2", "bold");
  text("15th Anniversary", 69, 55, 11.3, "#d3d4ca", "400");
  line("M20 68 L118 68", "#777c6e", .4);

  // Fine, single-color technical bear graphic printed on the front.
  c.save();
  c.translate(35, 87);
  c.scale(.72, .72);
  const ink = "#b9bdb0";
  line("M20 32 C8 30 5 20 8 11 C12 1 26 1 31 11 C43 7 60 7 72 12 C79 0 93 5 96 15 C99 25 91 33 83 33 C87 43 87 58 80 66 C74 73 65 76 51 76 C36 76 23 73 17 64 C11 55 13 41 20 32 Z", ink, 1.2);
  line("M39 76 L39 84 L65 84 L65 76 M32 86 Q51 81 73 86 L78 141 Q52 148 27 141 Z", ink, 1.2);
  line("M30 87 C20 84 14 91 12 99 L5 126 L19 131 L29 105 M73 87 C83 84 89 90 91 99 L98 127 L84 132 L75 106", ink, 1.2);
  line("M5 127 L3 139 C0 146 4 156 11 158 L15 150 L10 145 L14 137 L20 140 L20 132 M85 132 L84 140 L90 137 L94 145 L89 150 L94 158 C102 155 105 146 100 140 L98 128", ink, 1.2);
  line("M27 143 L27 159 L76 159 L78 143 M28 161 L26 199 Q24 206 28 209 L47 209 L48 161 M55 161 L56 209 L77 209 Q80 205 77 198 L76 160 M27 193 L47 193 M56 193 L77 193 M27 199 L47 199 M57 199 L77 199", ink, 1.2);
  line("M11 118 L22 122 M82 122 L95 118", ink, 1);
  text("BE@RBRICK", 53, 110, 8.4, ink, "bold");
  text("15th", 53, 123, 9, ink);
  text("Anniversary", 53, 133, 5.4, ink);
  c.restore();

  text("Puckele Odes Buicking • Mealibs", 69, 266, 5.65, "#b9bdb1");
  text("Cimenes de Baimares • Choff Morissy.", 69, 276, 5.15, "#b9bdb1");
  text("BE@RBRICK 15th ANNIVERSARY", 69, 296, 4.6, "#909788", "bold");
  text("MEDICOM TOY", 69, 306, 5.4, "#a5ab9d", "bold");
  c.restore();

  c.save();
  c.transform(1, -.56, 0, 1, 428, 148);
  text("BE@RBRICK", 10, 0, 4.8, "#959b8c", "bold");
  c.restore();

  // Fine paper grain, restricted to the package.
  c.save();
  c.clip(path("M282 110 L318 91 L456 105 L456 426 L420 448 L282 430 Z"));
  for (let i = 0; i < 15000; i++) {
    const v = rand() > .5 ? 220 : 0;
    c.fillStyle = `rgba(${v},${v},${v},${rand() * .035})`;
    c.fillRect(282 + rand() * 175, 91 + rand() * 357, .35, .35);
  }
  c.restore();

  // Glossy vinyl figure: rear arms and joints.
  const leftArm = "M117 231 C106 227 97 237 94 251 L83 294 C81 302 86 308 96 310 L111 310 C117 306 121 295 123 282 L131 248 Z";
  fill(leftArm, linear(81, 260, 130, 276, [
    [0, "#090b0c"], [.18, "#333638"], [.32, "#181b1d"], [.67, "#080a0b"], [1, "#020303"]
  ]), "#101213", .6);
  ellipse(116, 242, 16, 20, radial(108, 231, 34, [[0, "#3b3e40"], [.36, "#171a1c"], [1, "#030506"]]), -.23);
  line("M97 287 Q107 293 116 292", "#515355", .65);

  fill("M226 230 C239 228 249 237 253 251 L265 292 C268 302 260 310 249 312 L235 308 L219 252 Z",
    linear(220, 260, 266, 260, [[0, "#020405"], [.35, "#090b0d"], [.72, "#282b2d"], [1, "#090b0c"]]), "#0d0e0f", .7);
  ellipse(232, 243, 17, 21, radial(225, 231, 34, [[0, "#303335"], [.45, "#121416"], [1, "#020304"]]), .2);
  line("M238 294 Q250 295 262 289", "#484a4b", .65);

  // Hip assembly, legs, and flat-soled articulated feet.
  fill("M128 319 Q175 309 223 319 L225 344 Q215 360 179 361 Q142 360 127 346 Z",
    linear(128, 320, 226, 345, [[0, "#272a2b"], [.2, "#111416"], [.65, "#050708"], [1, "#191c1d"]]));
  ellipse(150, 347, 23, 17, linear(128, 333, 168, 361, [[0, "#282b2c"], [.5, "#0c0e0f"], [1, "#030405"]]));
  ellipse(204, 348, 23, 17, linear(182, 335, 226, 358, [[0, "#171a1b"], [.8, "#080a0b"], [1, "#25282a"]]));

  fill("M128 351 Q148 358 172 352 L172 414 Q171 426 163 430 L125 429 Q119 423 121 409 Z",
    linear(120, 380, 174, 380, [[0, "#080a0b"], [.13, "#303436"], [.28, "#181b1d"], [.65, "#090c0e"], [1, "#020405"]]), "#070909", .7);
  fill("M183 353 Q206 358 224 350 L232 411 Q233 425 224 431 L187 432 Q181 428 181 417 Z",
    linear(180, 380, 233, 380, [[0, "#020405"], [.2, "#111416"], [.66, "#1e2224"], [.85, "#303335"], [1, "#060809"]]), "#070909", .7);

  fill("M122 409 Q143 414 170 410 L171 434 Q169 441 158 442 L124 440 Q116 439 116 431 L117 419 Z",
    linear(119, 410, 158, 445, [[0, "#323638"], [.28, "#161a1c"], [.66, "#0b0d0f"], [1, "#020405"]]), "#0b0d0e", .8);
  fill("M183 411 Q205 416 230 410 L239 428 Q242 439 229 442 L194 444 Q182 443 181 436 Z",
    linear(183, 413, 232, 443, [[0, "#202426"], [.35, "#303436"], [.66, "#101315"], [1, "#020405"]]), "#080a0b", .8);
  line("M118 433 Q141 439 169 435", "#343739", .6);
  line("M184 437 Q213 441 237 434", "#36393a", .6);
  line("M125 406 Q146 411 170 407 M184 408 Q207 413 229 407", "#010202", 1.4);
  line("M128 364 L124 397", "rgba(133,142,146,.16)", 1.5);
  line("M224 364 L229 400", "rgba(144,151,152,.12)", 1.2);

  // Squared, gently tapered body.
  const torso = "M132 223 Q174 214 216 224 C223 237 223 256 225 273 L232 322 Q229 333 216 336 Q177 343 134 334 Q122 331 122 321 L128 271 C130 251 128 237 132 223 Z";
  fill(torso, linear(122, 270, 232, 273, [
    [0, "#101315"], [.08, "#333638"], [.21, "#181b1d"], [.43, "#0b0e10"], [.75, "#080a0b"], [.93, "#191c1e"], [1, "#050708"]
  ]), "#090b0c", .7);
  c.save();
  c.clip(path(torso));
  c.fillStyle = radial(145, 230, 98, [[0, "rgba(110,118,123,.11)"], [1, "rgba(110,118,123,0)"]]);
  c.fillRect(120, 218, 115, 125);
  line("M133 230 Q130 275 125 317", "rgba(151,159,161,.19)", 1.2);
  line("M218 240 L227 316", "rgba(145,149,151,.08)", 1);
  c.restore();
  line("M126 325 Q174 337 228 326", "#3b3d3e", .6);
  ellipse(176, 220, 28, 10, linear(149, 212, 202, 226, [[0, "#444748"], [.3, "#16191a"], [1, "#030405"]]));
  line("M153 219 Q177 226 199 219", "#555758", .5);

  // Both mitten-like grip hands have genuine open cutouts.
  fill("M85 301 Q97 305 109 307 L111 319 Q117 328 111 339 L104 347 L96 342 L102 332 L99 326 L92 325 L88 333 L92 341 L85 346 Q73 339 74 327 L78 313 Z",
    linear(76, 314, 113, 337, [[0, "#404447"], [.27, "#1a1d20"], [.58, "#090c0d"], [1, "#020405"]]), "#080a0b", .8);
  line("M81 314 Q77 329 82 335", "#656b6e", 1);
  line("M90 322 L99 323 L104 331", "#42474a", .8);
  fill("M242 307 Q252 310 264 302 L271 313 Q279 326 272 339 L263 347 L256 341 L262 332 L259 325 L252 327 L252 336 L246 342 Q236 333 239 323 Z",
    linear(238, 323, 275, 325, [[0, "#040607"], [.35, "#111517"], [.75, "#303538"], [1, "#090b0d"]]), "#080a0b", .8);
  line("M266 314 Q274 325 269 335", "#606568", .9);
  line("M251 325 L258 322 L263 331", "#4c5255", .7);

  // Round ears, with restrained studio softbox reflections.
  ellipse(123, 106, 25, 28, radial(113, 90, 46, [[0, "#727677"], [.14, "#3a3d3f"], [.4, "#131718"], [.74, "#07090a"], [1, "#020304"]]), -.22);
  ellipse(220, 106, 25, 28, radial(211, 91, 43, [[0, "#575c5d"], [.22, "#292d2e"], [.55, "#0a0d0f"], [1, "#020304"]]), .22);
  ellipse(123, 106, 16.8, 19.5, radial(130, 115, 35, [[0, "#1d2021"], [.53, "#06090a"], [.8, "#111516"], [1, "#5c6061"]]), -.22);
  ellipse(220, 106, 17, 19, radial(224, 114, 31, [[0, "#1a1d1e"], [.56, "#050708"], [1, "#474d4f"]]), .22);
  line("M101 103 Q102 85 117 81", "rgba(224,230,228,.32)", 1.1);
  line("M208 82 Q227 77 238 96", "rgba(219,226,226,.22)", .9);

  const head = "M119 118 C131 108 151 106 173 107 C199 106 222 110 234 127 C245 143 246 166 242 182 C238 202 221 214 198 218 C174 223 145 219 126 209 C109 200 101 184 102 163 C102 143 106 128 119 118 Z";
  fill(head, linear(102, 152, 245, 171, [
    [0, "#131718"], [.07, "#373c3e"], [.2, "#1c2022"], [.4, "#101315"], [.65, "#080a0c"], [.88, "#07090a"], [1, "#1a1e20"]
  ]), "#141718", .7);
  c.save();
  c.clip(path(head));
  c.fillStyle = radial(151, 115, 97, [[0, "rgba(159,168,170,.22)"], [.3, "rgba(105,115,121,.08)"], [1, "rgba(90,100,105,0)"]]);
  c.fillRect(100, 105, 148, 117);
  c.fillStyle = radial(239, 171, 52, [[0, "rgba(121,130,134,.15)"], [.5, "rgba(80,86,90,.05)"], [1, "rgba(0,0,0,0)"]]);
  c.fillRect(200, 122, 48, 98);
  line("M112 143 C110 156 110 175 117 187", "rgba(189,197,198,.19)", 3);
  line("M116 135 C122 119 148 113 167 113", "rgba(192,199,199,.20)", 1.6);
  line("M124 204 Q173 227 216 208", "rgba(118,126,129,.16)", .9);
  c.restore();

  // Pad-printed silver-white anniversary graphics on the chest.
  c.save();
  c.translate(176, 0);
  c.transform(1, .018, -.015, 1, 0, 0);
  text("BE@RBRICK", 0, 255, 14.8, "#e0e2de", "900");
  text("™", 47, 246, 4.3, "#d8dad7", "bold");
  text("15th Anniversary", 0, 273, 10.6, "#dedfd9");
  text("Puckele Odes Buicking • Mealibs", 0, 294, 4.85, "#c4c8c2");
  text("Cimenes de Baimares", 0, 303, 5, "#c4c8c2");
  text("• Choff Morissy.", 0, 311, 5, "#c4c8c2");
  text("MEDICOM TOY", 0, 323, 4.2, "#8e9693", "bold");
  c.restore();

  // Subpixel surface variation and soft photographic grain.
  c.save();
  c.clip(path(head));
  for (let i = 0; i < 3500; i++) {
    c.fillStyle = `rgba(188,199,202,${rand() * .025})`;
    c.fillRect(102 + rand() * 144, 108 + rand() * 114, .35, .35);
  }
  c.restore();

  for (let i = 0; i < 36000; i++) {
    const light = rand() > .5;
    c.fillStyle = light ? "rgba(255,255,247,.025)" : "rgba(24,24,22,.022)";
    c.fillRect(rand() * 512, rand() * 512, .32 + rand() * .35, .32 + rand() * .35);
  }

  c.fillStyle = radial(259, 238, 355, [
    [0, "rgba(0,0,0,0)"], [.7, "rgba(0,0,0,0)"], [1, "rgba(38,32,24,.11)"]
  ]);
  c.fillRect(0, 0, 512, 512);
}