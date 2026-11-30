async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#d9d8d5";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

  svg.innerHTML = `
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fbfbfa"/>
      <stop offset=".58" stop-color="#f0f0ee"/>
      <stop offset="1" stop-color="#d9d9d6"/>
    </linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d7d7d4"/>
      <stop offset=".48" stop-color="#c1c2c0"/>
      <stop offset="1" stop-color="#a5a6a4"/>
    </linearGradient>
    <linearGradient id="sinkBasin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset=".45" stop-color="#e9ebea"/>
      <stop offset=".82" stop-color="#c9cccb"/>
      <stop offset="1" stop-color="#f7f7f5"/>
    </linearGradient>
    <linearGradient id="counter" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset=".55" stop-color="#eeeeec"/>
      <stop offset="1" stop-color="#c8cbc9"/>
    </linearGradient>
    <linearGradient id="tub" x1="0" y1="0" x2=".8" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset=".3" stop-color="#f8f8f7"/>
      <stop offset=".72" stop-color="#d9dbda"/>
      <stop offset="1" stop-color="#b5b8b7"/>
    </linearGradient>
    <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#777c7d"/>
      <stop offset=".2" stop-color="#f9fbfa"/>
      <stop offset=".44" stop-color="#9b9fa0"/>
      <stop offset=".67" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#626768"/>
    </linearGradient>
    <radialGradient id="water">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".98"/>
      <stop offset=".75" stop-color="#edf2f0" stop-opacity=".72"/>
      <stop offset="1" stop-color="#c5d0cf" stop-opacity=".3"/>
    </radialGradient>
    <pattern id="tile" width="104" height="61" patternUnits="userSpaceOnUse">
      <path d="M0 .5H104M.5 0V61M103.5 0V61" fill="none" stroke="#8e918f" stroke-opacity=".25" stroke-width=".8"/>
      <path d="M12 11L86 13M3 44L74 48" stroke="#fff" stroke-opacity=".19" stroke-width="1"/>
    </pattern>
    <filter id="blur12"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="blur5"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="7"/>
      <feOffset dx="3" dy="8"/>
      <feComponentTransfer><feFuncA type="linear" slope=".27"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="soft">
      <feGaussianBlur stdDeviation="2.3"/>
    </filter>
  </defs>

  <rect width="512" height="512" fill="url(#wall)"/>
  <path d="M0 322H512V512H0Z" fill="url(#floor)"/>
  <path d="M0 322H512" stroke="#c4c5c2" stroke-width="2"/>
  <path d="M0 322H512V512H0Z" fill="url(#tile)" opacity=".7"/>

  <path d="M22 0H105L166 322H0Z" fill="#e8e8e5" opacity=".3"/>
  <path d="M126 0V322" stroke="#c8c9c6" stroke-opacity=".25" stroke-width="2"/>
  <path d="M395 0V322" stroke="#c3c5c3" stroke-opacity=".32" stroke-width="2"/>
  <path d="M414 0H512L512 322H414Z" fill="#c6c8c5" opacity=".14"/>

  <!-- natural window and light -->
  <rect x="35" y="42" width="95" height="151" rx="2" fill="#ffffff" opacity=".72"/>
  <rect x="40" y="47" width="85" height="141" fill="#b9d0d1"/>
  <path d="M40 101H125M82.5 47V188" stroke="#f8f8f5" stroke-width="4"/>
  <path d="M42 52C56 96 53 126 43 161M51 51C69 85 73 119 54 179M103 49C91 92 100 139 84 178" fill="none" stroke="#e6f2ee" stroke-width="8" opacity=".38"/>
  <path d="M0 245C88 210 167 247 235 237" fill="none" stroke="#fff" stroke-opacity=".42" stroke-width="10" filter="url(#blur5)"/>
  <ellipse cx="82" cy="397" rx="92" ry="24" fill="#fff" opacity=".16" filter="url(#blur12)"/>

  <!-- wall art -->
  <g filter="url(#shadow)">
    <rect x="169" y="54" width="62" height="66" rx="2" fill="#d9dad8"/>
    <rect x="173" y="58" width="54" height="58" fill="#e7e3d9"/>
    <path d="M174 111Q191 83 203 106Q215 91 227 111V126H174Z" fill="#d3ddd5"/>
    <path d="M181 113Q191 98 199 105Q208 96 222 110" fill="none" stroke="#f9faf8" stroke-width="3" opacity=".8"/>
    <rect x="246" y="70" width="45" height="32" fill="#e4e6e3"/>
    <circle cx="268" cy="86" r="13" fill="#d4ddd8"/>
    <path d="M259 88Q268 68 278 87Q284 91 288 88" fill="none" stroke="#f9faf8" stroke-width="2"/>
  </g>
  <g fill="#a7adab" opacity=".8">
    <circle cx="290" cy="92" r="2"/><circle cx="294" cy="84" r="1.5"/><circle cx="287" cy="101" r="1.3"/>
  </g>

  <!-- freestanding tub -->
  <g filter="url(#shadow)">
    <ellipse cx="286" cy="302" rx="139" ry="19" fill="#7e8584" opacity=".25" filter="url(#blur5)"/>
    <path d="M145 214Q148 204 164 202H389Q407 204 410 215L400 286Q396 302 379 306H176Q157 302 154 286Z" fill="url(#tub)" stroke="#c0c4c3" stroke-width="1.5"/>
    <path d="M143 211Q145 198 162 194H383Q402 196 406 210Q403 220 386 222H164Q150 220 143 211Z" fill="url(#sinkBasin)" stroke="#c1c5c4"/>
    <ellipse cx="275" cy="207" rx="119" ry="15" fill="#d9dddc"/>
    <ellipse cx="275" cy="204" rx="116" ry="12.5" fill="url(#water)" stroke="#fff" stroke-opacity=".8"/>
    <path d="M157 233Q276 250 397 231" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
    <path d="M159 254Q280 271 398 252M164 278Q280 294 390 275" fill="none" stroke="#c0c4c3" stroke-opacity=".55"/>
    <path d="M163 204Q274 190 392 204" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/>
    <rect x="181" y="306" width="210" height="11" rx="5" fill="url(#counter)" opacity=".92"/>
    <ellipse cx="254" cy="324" rx="103" ry="10" fill="#b6bab9" opacity=".24"/>
    <rect x="317" y="273" width="28" height="56" rx="8" fill="url(#chrome)"/>
    <path d="M330 283V315" stroke="#555b5b" stroke-width="2"/>
    <path d="M319 316Q330 308 341 316L340 329H320Z" fill="url(#chrome)"/>
    <circle cx="343" cy="204" r="7" fill="url(#chrome)" stroke="#646969"/>
    <path d="M147 300Q169 315 191 312" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/>
  </g>

  <!-- sink vanity -->
  <g filter="url(#shadow)">
    <path d="M393 230Q400 219 413 218H497Q509 219 512 229V309H382V240Q382 233 393 230Z" fill="#dedfdf"/>
    <path d="M388 231Q400 224 414 225H497Q508 226 512 234V271H386V240Q386 233 388 231Z" fill="url(#counter)"/>
    <path d="M388 268Q454 278 511 266V286Q454 296 388 285Z" fill="#f6f6f3" stroke="#c3c6c4"/>
    <path d="M389 239Q453 248 511 239" fill="none" stroke="#fff" stroke-width="4"/>
    <ellipse cx="455" cy="251" rx="67" ry="14" fill="#aeb4b3" opacity=".24"/>
    <path d="M398 239Q454 247 511 239V265Q453 272 398 265Z" fill="url(#sinkBasin)" stroke="#c5c8c7"/>
    <ellipse cx="455" cy="248" rx="57" ry="10" fill="#d8dddc"/>
    <ellipse cx="454" cy="246" rx="51" ry="8" fill="url(#water)" stroke="#fff" stroke-opacity=".8"/>
    <path d="M410 261Q453 270 499 261" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
    <path d="M433 246V274" stroke="url(#chrome)" stroke-width="5"/>
    <path d="M437 275Q452 280 469 275" fill="none" stroke="url(#chrome)" stroke-width="5"/>
    <circle cx="451" cy="253" r="6" fill="url(#chrome)"/>
    <path d="M390 298Q455 306 510 298" fill="none" stroke="#a9adaa" stroke-width="2" opacity=".7"/>
    <path d="M389 302L389 371M510 302L510 371" stroke="#b5b9b7" stroke-width="8"/>
    <path d="M382 369H518" stroke="#d9dbd9" stroke-width="7"/>
    <path d="M393 360H507" stroke="#aeb2b0" stroke-width="3" opacity=".6"/>
  </g>

  <!-- small plant -->
  <g transform="translate(353 184)" filter="url(#shadow)">
    <rect x="-4" y="5" width="13" height="54" rx="3" fill="#d9dbd8"/>
    <ellipse cx="2.5" cy="5" rx="12" ry="4" fill="#b5bab8"/>
    <path d="M2 13Q-14 -1 -10 -16M2 15Q-2 -5 4 -18M2 15Q12 -6 19 -11M2 18Q20 1 29 1M2 12Q-8 0 -16 -6" fill="none" stroke="#6f917b" stroke-width="4" stroke-linecap="round"/>
    <path d="M0 16Q15 3 30 5Q17 20 2 20Z" fill="#83a48b"/>
  </g>

  <path d="M28 478H484" stroke="#929593" stroke-opacity=".25"/>
  `;

  stage.appendChild(svg);
}