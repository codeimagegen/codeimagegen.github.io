async function render(stage) {
  stage.replaceChildren();
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#dcecf2";

  let seed = 7319;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const foliage = (cx, cy, rx, ry, count, colors) => {
    let s = "";
    for (let i = 0; i < count; i++) {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd());
      const x = cx + Math.cos(a) * rx * r;
      const y = cy + Math.sin(a) * ry * r;
      const w = 5 + rnd() * 10;
      const h = 3 + rnd() * 6;
      s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${w.toFixed(1)}" ry="${h.toFixed(1)}" fill="${colors[i % colors.length]}" transform="rotate(${(-35 + rnd() * 70).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }
    return s;
  };

  let roofLines = "";
  for (let y = 99; y < 213; y += 13) {
    roofLines += `<path d="M35 ${y}H477" stroke="#a8b1ad" stroke-opacity=".22" stroke-width="1.2"/>`;
    for (let x = 48 + ((y / 13) % 2) * 14; x < 470; x += 29) {
      roofLines += `<path d="M${x} ${y}v13" stroke="#263b40" stroke-opacity=".28" stroke-width="1"/>`;
    }
  }

  let siding = "";
  for (let y = 215; y < 358; y += 12) {
    siding += `<path d="M82 ${y}H431" stroke="#a9873c" stroke-opacity=".18" stroke-width="1"/><path d="M83 ${y + 1.5}H430" stroke="#fff8c8" stroke-opacity=".28" stroke-width=".8"/>`;
  }

  let grass = "";
  for (let i = 0; i < 155; i++) {
    const x = rnd() * 512;
    const y = 360 + rnd() * 150;
    const pathHalf = 26 + Math.max(0, y - 370) * 0.34;
    if (y > 374 && Math.abs(x - 256) < pathHalf) continue;
    const h = 2 + rnd() * 6;
    grass += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(-2 + rnd() * 4).toFixed(1)} ${(-h * .6).toFixed(1)} ${(-3 + rnd() * 6).toFixed(1)} ${(-h).toFixed(1)}" fill="none" stroke="${rnd() > .45 ? "#497a43" : "#80a956"}" stroke-opacity=".45" stroke-width=".9" stroke-linecap="round"/>`;
  }

  const leftBush = foliage(91, 348, 55, 28, 58, ["#315d39", "#3f7542", "#56884a", "#679753", "#294f34"]);
  const rightBush = foliage(422, 349, 53, 29, 58, ["#315d39", "#477c43", "#5e914e", "#709d55", "#294f34"]);
  const treeLeaves = foliage(25, 197, 54, 91, 72, ["#537d54", "#638d5c", "#416c4b", "#76986a"]);

  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="A cheerful woman holding BUY and RENT signs in front of a cozy yellow house" style="display:block;width:100%;height:100%">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8fc3df"/>
        <stop offset=".62" stop-color="#d8e8e5"/>
        <stop offset="1" stop-color="#f5e9c9"/>
      </linearGradient>
      <radialGradient id="sunGlow">
        <stop offset="0" stop-color="#fffbe2" stop-opacity=".95"/>
        <stop offset=".35" stop-color="#fff4c4" stop-opacity=".42"/>
        <stop offset="1" stop-color="#fff4c4" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8fac69"/>
        <stop offset=".55" stop-color="#6f9854"/>
        <stop offset="1" stop-color="#527b43"/>
      </linearGradient>
      <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe796"/>
        <stop offset=".5" stop-color="#efd178"/>
        <stop offset="1" stop-color="#d9b75f"/>
      </linearGradient>
      <linearGradient id="gable" x1="0" y1="0" x2=".8" y2="1">
        <stop offset="0" stop-color="#ffeb9e"/>
        <stop offset="1" stop-color="#e2c269"/>
      </linearGradient>
      <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#66777a"/>
        <stop offset=".55" stop-color="#465c61"/>
        <stop offset="1" stop-color="#31474d"/>
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#b9d8dc"/>
        <stop offset=".42" stop-color="#729da8"/>
        <stop offset=".48" stop-color="#d5e6df"/>
        <stop offset=".55" stop-color="#8eb1b6"/>
        <stop offset="1" stop-color="#557d89"/>
      </linearGradient>
      <linearGradient id="door" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#274f4a"/>
        <stop offset=".45" stop-color="#3e6b5e"/>
        <stop offset="1" stop-color="#244a46"/>
      </linearGradient>
      <linearGradient id="path" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c8bda5"/>
        <stop offset="1" stop-color="#a99d86"/>
      </linearGradient>
      <linearGradient id="skin" x1="0" y1="0" x2="1" y2=".8">
        <stop offset="0" stop-color="#ffd7b5"/>
        <stop offset=".52" stop-color="#efb38d"/>
        <stop offset="1" stop-color="#d98f70"/>
      </linearGradient>
      <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#5b3829"/>
        <stop offset=".42" stop-color="#35231f"/>
        <stop offset=".75" stop-color="#6b4130"/>
        <stop offset="1" stop-color="#2c2020"/>
      </linearGradient>
      <linearGradient id="jacket" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#438f87"/>
        <stop offset=".48" stop-color="#26746f"/>
        <stop offset="1" stop-color="#175653"/>
      </linearGradient>
      <linearGradient id="signFace" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fffef8"/>
        <stop offset="1" stop-color="#f1eadb"/>
      </linearGradient>
      <radialGradient id="vignette">
        <stop offset=".62" stop-color="#173b3b" stop-opacity="0"/>
        <stop offset="1" stop-color="#173b3b" stop-opacity=".15"/>
      </radialGradient>
      <filter id="houseShadow" x="-25%" y="-25%" width="150%" height="170%">
        <feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#263b35" flood-opacity=".28"/>
      </filter>
      <filter id="softShadow" x="-35%" y="-35%" width="170%" height="180%">
        <feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#173c38" flood-opacity=".3"/>
      </filter>
      <filter id="tinyShadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="2" stdDeviation="1.5" flood-color="#1a302d" flood-opacity=".28"/>
      </filter>
      <clipPath id="roofClip">
        <path d="M45 204L254 74L467 204L445 219L254 105L68 219Z"/>
      </clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="413" cy="65" r="91" fill="url(#sunGlow)"/>
    <circle cx="413" cy="65" r="25" fill="#fff8d9" opacity=".62"/>

    <g fill="#fff" opacity=".52">
      <ellipse cx="92" cy="80" rx="48" ry="13"/>
      <ellipse cx="69" cy="75" rx="25" ry="16"/>
      <ellipse cx="105" cy="67" rx="30" ry="23"/>
      <ellipse cx="133" cy="80" rx="28" ry="12"/>
    </g>
    <g fill="#fff" opacity=".35">
      <ellipse cx="379" cy="132" rx="48" ry="11"/>
      <ellipse cx="355" cy="127" rx="23" ry="15"/>
      <ellipse cx="390" cy="121" rx="29" ry="19"/>
      <ellipse cx="419" cy="133" rx="28" ry="10"/>
    </g>

    <path d="M0 300Q40 271 82 296Q120 259 166 292Q211 266 249 295Q298 260 340 293Q390 262 430 291Q474 265 512 288V366H0Z" fill="#6e8c69" opacity=".38"/>
    <path d="M0 320Q60 291 114 316Q177 284 231 315Q286 286 349 315Q421 281 512 313V374H0Z" fill="#587b58" opacity=".45"/>
    <rect y="326" width="512" height="186" fill="url(#lawn)"/>
    <ellipse cx="258" cy="370" rx="215" ry="25" fill="#334f39" opacity=".22"/>

    <path d="M16 326L24 184L34 326Z" fill="#6b5740" opacity=".72"/>
    <g opacity=".82">${treeLeaves}</g>

    <g filter="url(#houseShadow)">
      <path d="M328 158V91H365V181Z" fill="#a56f53"/>
      <path d="M324 91H369V84H324Z" fill="#70554a"/>
      <path d="M330 105H363M330 121H363M330 137H363M344 92V105M351 105V121M339 121V137M352 137V153" stroke="#d2a27c" stroke-width="2" opacity=".65"/>

      <rect x="77" y="195" width="358" height="169" rx="2" fill="url(#wall)"/>
      <path d="M80 199L254 91L432 199Z" fill="url(#gable)"/>
      <path d="M77 195H435V207H77Z" fill="#c7a654" opacity=".38"/>
      ${siding}

      <path d="M45 204L254 74L467 204L445 219L254 105L68 219Z" fill="url(#roof)" stroke="#293e43" stroke-width="2" stroke-linejoin="round"/>
      <g clip-path="url(#roofClip)">${roofLines}</g>
      <path d="M46 204L254 75L466 204" fill="none" stroke="#829093" stroke-width="4" stroke-linecap="round"/>
      <path d="M67 219L254 105L446 219" fill="none" stroke="#263d42" stroke-width="5" stroke-linecap="round"/>
      <path d="M73 217L254 108L440 217" fill="none" stroke="#879492" stroke-opacity=".42" stroke-width="1.4"/>

      <circle cx="255" cy="158" r="27" fill="#f7efd5" stroke="#c3a65e" stroke-width="2"/>
      <circle cx="255" cy="158" r="19.5" fill="url(#glass)" stroke="#fff9e8" stroke-width="3"/>
      <path d="M235.5 158H274.5M255 138.5V177.5" stroke="#f7f1df" stroke-width="3"/>
      <path d="M242 145Q252 139 264 143" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>

      <g filter="url(#tinyShadow)">
        <rect x="105" y="231" width="84" height="76" rx="2" fill="#fbf5df"/>
        <rect x="113" y="239" width="68" height="59" fill="url(#glass)" stroke="#d8cfb7" stroke-width="1"/>
        <path d="M147 239V298M113 268.5H181" stroke="#fff9e9" stroke-width="4"/>
        <path d="M115 241Q127 250 128 296H115ZM179 241Q166 250 166 296H179Z" fill="#f4dfb7" opacity=".8"/>
        <path d="M119 246L137 246L119 265Z" fill="#fff" opacity=".35"/>
        <rect x="101" y="305" width="92" height="7" rx="2" fill="#e9dfc4"/>
      </g>

      <g filter="url(#tinyShadow)">
        <rect x="323" y="231" width="84" height="76" rx="2" fill="#fbf5df"/>
        <rect x="331" y="239" width="68" height="59" fill="url(#glass)" stroke="#d8cfb7" stroke-width="1"/>
        <path d="M365 239V298M331 268.5H399" stroke="#fff9e9" stroke-width="4"/>
        <path d="M333 241Q345 250 346 296H333ZM397 241Q384 250 384 296H397Z" fill="#f4dfb7" opacity=".8"/>
        <path d="M337 246H355L337 265Z" fill="#fff" opacity=".35"/>
        <rect x="319" y="305" width="92" height="7" rx="2" fill="#e9dfc4"/>
      </g>

      <g>
        <path d="M105 307H190L184 326H112Z" fill="#7a5941"/>
        <path d="M108 307H187L184 313H111Z" fill="#9b7652"/>
        <path d="M322 307H408L401 326H329Z" fill="#7a5941"/>
        <path d="M325 307H405L402 313H328Z" fill="#9b7652"/>
        <g stroke="#3e703f" stroke-width="2">
          <path d="M120 309l-3-14M133 309l4-17M151 309l-1-16M173 309l5-15M337 309l-2-15M354 309l4-17M376 309l-1-17M392 309l4-13"/>
        </g>
        <g>
          <circle cx="116" cy="295" r="4" fill="#df776d"/><circle cx="120" cy="298" r="4" fill="#ed9681"/>
          <circle cx="138" cy="291" r="4" fill="#f2cf66"/><circle cx="134" cy="295" r="3.5" fill="#e9b94e"/>
          <circle cx="150" cy="293" r="4" fill="#d77587"/><circle cx="154" cy="296" r="3.5" fill="#ed9cac"/>
          <circle cx="178" cy="294" r="4" fill="#f0d16f"/><circle cx="173" cy="297" r="3.5" fill="#e88a72"/>
          <circle cx="335" cy="294" r="4" fill="#e58473"/><circle cx="339" cy="297" r="3.5" fill="#f0a184"/>
          <circle cx="358" cy="292" r="4" fill="#f0cf66"/><circle cx="354" cy="296" r="3.5" fill="#e5b84e"/>
          <circle cx="375" cy="292" r="4" fill="#d7778b"/><circle cx="379" cy="296" r="3.5" fill="#eda0ae"/>
          <circle cx="396" cy="296" r="4" fill="#f0ce62"/>
        </g>
      </g>

      <path d="M213 240H299L291 231H221Z" fill="#3c5151"/>
      <path d="M218 240H294V246H218Z" fill="#f2e6c7"/>
      <rect x="224" y="244" width="65" height="119" rx="2" fill="#f8efd8"/>
      <rect x="231" y="250" width="51" height="113" fill="url(#door)"/>
      <rect x="238" y="258" width="37" height="40" rx="1" fill="url(#glass)" stroke="#1f433f" stroke-width="2"/>
      <path d="M256.5 258V298M238 278H275" stroke="#d9e1d3" stroke-width="2"/>
      <rect x="239" y="308" width="35" height="20" rx="2" fill="none" stroke="#668577" stroke-width="1.5"/>
      <rect x="239" y="335" width="35" height="18" rx="2" fill="none" stroke="#668577" stroke-width="1.5"/>
      <circle cx="273" cy="316" r="3.2" fill="#e5bd5f"/>
      <circle cx="272.3" cy="315.3" r="1" fill="#fff0ad"/>

      <g>
        <path d="M304 258v23" stroke="#3d4540" stroke-width="2"/>
        <path d="M298 258H310L308 250H300Z" fill="#3b4541"/>
        <path d="M299 260H309L307 274H301Z" fill="#ffe6a0" stroke="#4e554b" stroke-width="1.5"/>
        <circle cx="304" cy="266" r="13" fill="#ffe9a8" opacity=".12"/>
      </g>
      <text x="207" y="278" font-family="Georgia,serif" font-size="11" fill="#6e634c" text-anchor="middle">24</text>

      <path d="M218 363H295L303 373H210Z" fill="#b7ab96"/>
      <path d="M208 373H305L313 382H200Z" fill="#9e9585"/>
      <path d="M218 363H295" stroke="#e1d6c0" stroke-width="2"/>
      <rect x="237" y="359" width="40" height="5" rx="1" fill="#5d5647"/>
      <text x="257" y="363" text-anchor="middle" font-family="Arial,sans-serif" font-size="3.4" letter-spacing=".6" fill="#d7c9a4">WELCOME</text>
      <path d="M78 357H435V366H78Z" fill="#a8956d"/>
      <path d="M79 357H434" stroke="#f3dda0" stroke-width="2"/>
    </g>

    <path d="M239 379H274L341 512H164Z" fill="url(#path)"/>
    <path d="M239 379L164 512M274 379L341 512" stroke="#ded2b8" stroke-opacity=".5" stroke-width="2"/>
    <path d="M218 411H295M203 442H309M185 480H326" stroke="#8f8677" stroke-opacity=".38" stroke-width="1.3"/>
    <path d="M249 381L225 512M267 381L291 512" stroke="#ddd1b9" stroke-opacity=".22" stroke-width="1"/>
    ${grass}

    <g>${leftBush}${rightBush}</g>
    <g fill="#f3d680">
      <circle cx="49" cy="352" r="3"/><circle cx="67" cy="337" r="2.7"/><circle cx="104" cy="356" r="3"/>
      <circle cx="399" cy="340" r="2.7"/><circle cx="439" cy="356" r="3"/><circle cx="458" cy="340" r="2.5"/>
    </g>
    <g fill="#dc8579">
      <circle cx="82" cy="355" r="3"/><circle cx="119" cy="340" r="2.6"/>
      <circle cx="417" cy="357" r="3"/><circle cx="451" cy="349" r="2.6"/>
    </g>

    <ellipse cx="256" cy="502" rx="89" ry="13" fill="#294936" opacity=".35"/>

    <!-- Woman -->
    <g filter="url(#softShadow)">
      <path d="M218 461L217 512H250L257 466L264 512H298L295 459Z" fill="#263c4b"/>
      <path d="M253 473L250 512M262 473L264 512" stroke="#152b38" stroke-width="2" opacity=".7"/>

      <path d="M221 292C214 263 224 238 247 232C275 224 295 246 292 278L298 333C300 348 286 359 269 347L256 339L239 348C222 355 211 338 218 318Z" fill="url(#hair)"/>
      <path d="M224 278C217 303 225 332 218 343M289 274C296 302 285 329 296 339" fill="none" stroke="#8a573c" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>
      <path d="M230 249C219 273 231 309 224 331M282 247C294 271 282 312 290 333" fill="none" stroke="#bd7950" stroke-opacity=".24" stroke-width="2"/>

      <path d="M230 349C211 351 196 369 181 387C171 398 160 400 148 396L143 411C165 419 186 410 200 395C213 381 221 376 236 374Z" fill="url(#jacket)"/>
      <path d="M282 349C301 351 316 369 331 387C341 398 352 400 364 396L369 411C347 419 326 410 312 395C299 381 291 376 276 374Z" fill="url(#jacket)"/>
      <path d="M224 357C205 365 194 385 181 396" fill="none" stroke="#75afa1" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>
      <path d="M288 357C307 365 318 385 331 396" fill="none" stroke="#75afa1" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>

      <path d="M241 311H271L273 343Q256 355 239 343Z" fill="url(#skin)"/>
      <path d="M242 318Q256 329 270 318V326Q256 337 242 326Z" fill="#c98167" opacity=".25"/>

      <path d="M230 339C215 346 207 369 208 402L211 475Q256 493 301 475L304 402C305 370 297 347 282 339L269 335H243Z" fill="url(#jacket)"/>
      <path d="M243 337L256 363L269 337L278 345L271 418H241L234 345Z" fill="#fff4df"/>
      <path d="M243 337L256 363L244 374L230 343Z" fill="#1d625e"/>
      <path d="M269 337L256 363L268 374L283 343Z" fill="#195b58"/>
      <path d="M244 338L256 361L268 338L264 383L256 393L248 382Z" fill="#f8e8d0"/>
      <path d="M256 393V477" stroke="#164e4c" stroke-width="1.5" opacity=".65"/>
      <circle cx="263" cy="408" r="2" fill="#d3b26d"/>
      <circle cx="263" cy="433" r="2" fill="#d3b26d"/>
      <path d="M217 446Q229 450 239 446M273 446Q284 450 296 446" fill="none" stroke="#6aa298" stroke-opacity=".48" stroke-width="1.5"/>
      <path d="M211 474Q256 484 301 474" fill="none" stroke="#123f40" stroke-width="3"/>

      <ellipse cx="225" cy="284" rx="7" ry="11" fill="#e7a17e"/>
      <ellipse cx="287" cy="284" rx="7" ry="11" fill="#d99172"/>
      <path d="M256 241C236 241 226 255 226 279C225 306 238 325 256 328C274 325 287 306 286 279C286 255 276 241 256 241Z" fill="url(#skin)"/>
      <ellipse cx="238" cy="298" rx="8" ry="4.5" fill="#e88f82" opacity=".22"/>
      <ellipse cx="275" cy="298" rx="8" ry="4.5" fill="#e88f82" opacity=".2"/>

      <path d="M223 278C219 252 231 232 254 231C279 229 292 247 290 277C282 268 280 255 278 248C266 260 247 264 228 260L226 285Z" fill="url(#hair)"/>
      <path d="M231 250C244 252 262 246 273 239M228 260C247 264 266 257 278 248" fill="none" stroke="#9b6241" stroke-opacity=".45" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M228 262C222 276 226 294 225 307M283 258C290 276 285 299 288 310" fill="none" stroke="#2b2020" stroke-width="5" stroke-linecap="round"/>

      <path d="M234 277Q241 272 248 277M264 277Q271 272 278 277" fill="none" stroke="#5a382d" stroke-width="2.1" stroke-linecap="round"/>
      <ellipse cx="242" cy="284" rx="6.2" ry="3.8" fill="#fff8e9"/>
      <ellipse cx="270" cy="284" rx="6.2" ry="3.8" fill="#fff8e9"/>
      <ellipse cx="242.5" cy="284" rx="2.6" ry="3" fill="#59452e"/>
      <ellipse cx="269.5" cy="284" rx="2.6" ry="3" fill="#59452e"/>
      <circle cx="242.7" cy="284.4" r="1.25" fill="#211f1d"/>
      <circle cx="269.7" cy="284.4" r="1.25" fill="#211f1d"/>
      <circle cx="241.7" cy="282.8" r=".75" fill="#fff"/>
      <circle cx="268.7" cy="282.8" r=".75" fill="#fff"/>
      <path d="M236 284Q242 288 248 284M264 284Q270 288 276 284" fill="none" stroke="#9c624f" stroke-width=".7" opacity=".7"/>
      <path d="M256 285Q252 295 255 298Q258 300 261 297" fill="none" stroke="#bd785f" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M241 305Q256 301 272 305Q269 320 256 321Q244 319 241 305Z" fill="#9d4b4a"/>
      <path d="M244 306Q256 304 269 306L267 311H246Z" fill="#fffaf0"/>
      <path d="M248 317Q256 312 265 317Q256 322 248 317Z" fill="#d87973"/>
      <path d="M246 324Q256 328 266 324" fill="none" stroke="#c37d64" stroke-width=".8" opacity=".65"/>
      <circle cx="222" cy="296" r="2.5" fill="#e7bd63"/>
      <circle cx="290" cy="296" r="2.5" fill="#e7bd63"/>
      <path d="M247 341Q256 348 265 341" fill="none" stroke="#d6b064" stroke-width="1.3"/>
      <circle cx="256" cy="347" r="2.2" fill="#e8c46f"/>
    </g>

    <!-- Sign posts -->
    <path d="M147 374V421" stroke="#806345" stroke-width="7" stroke-linecap="round"/>
    <path d="M147 374V421" stroke="#c49b67" stroke-width="3" stroke-linecap="round"/>
    <path d="M365 374V421" stroke="#806345" stroke-width="7" stroke-linecap="round"/>
    <path d="M365 374V421" stroke="#c49b67" stroke-width="3" stroke-linecap="round"/>

    <!-- BUY sign -->
    <g transform="rotate(-4 147 349)" filter="url(#softShadow)">
      <rect x="74" y="316" width="146" height="70" rx="5" fill="url(#signFace)" stroke="#d9ceb9" stroke-width="2"/>
      <path d="M79 316H215Q220 316 220 321V325H74V321Q74 316 79 316Z" fill="#c85e4e"/>
      <path d="M83 379H211" stroke="#d9cdb5" stroke-width="1"/>
      <text x="147" y="366" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="35" font-weight="800" letter-spacing="3" fill="#244b50">BUY</text>
    </g>

    <!-- RENT sign -->
    <g transform="rotate(4 365 349)" filter="url(#softShadow)">
      <rect x="292" y="316" width="146" height="70" rx="5" fill="url(#signFace)" stroke="#d9ceb9" stroke-width="2"/>
      <path d="M297 316H433Q438 316 438 321V325H292V321Q292 316 297 316Z" fill="#347f78"/>
      <path d="M301 379H429" stroke="#d9cdb5" stroke-width="1"/>
      <text x="365" y="366" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="33" font-weight="800" letter-spacing="2" fill="#244b50">RENT</text>
    </g>

    <!-- Hands gripping the posts -->
    <g filter="url(#tinyShadow)">
      <path d="M136 394Q143 389 151 392L157 398Q159 405 153 410Q144 414 137 408Q132 402 136 394Z" fill="url(#skin)"/>
      <path d="M376 394Q369 389 361 392L355 398Q353 405 359 410Q368 414 375 408Q380 402 376 394Z" fill="url(#skin)"/>
      <path d="M137 397Q145 400 154 398M137 402Q145 405 154 403M375 397Q367 400 358 398M375 402Q367 405 358 403" fill="none" stroke="#bd795f" stroke-width="1" stroke-linecap="round"/>
      <path d="M151 393Q155 392 158 396M361 393Q357 392 354 396" fill="none" stroke="#f8c7a2" stroke-width="2" stroke-linecap="round"/>
    </g>

    <g opacity=".8">
      <path d="M40 472q4-11 8 0M54 481q3-9 7 0M463 465q4-12 8 0M445 488q3-9 7 0" fill="none" stroke="#82a95c" stroke-width="2" stroke-linecap="round"/>
      <circle cx="45" cy="462" r="3" fill="#f1d77c"/>
      <circle cx="468" cy="454" r="3" fill="#ef9b88"/>
    </g>
    <rect width="512" height="512" fill="url(#vignette)" pointer-events="none"/>
  </svg>`;
}