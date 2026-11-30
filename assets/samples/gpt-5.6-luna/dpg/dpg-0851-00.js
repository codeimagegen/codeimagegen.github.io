async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#eee;";
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

  svg.innerHTML = `
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fafafa"/>
      <stop offset=".5" stop-color="#e7e7e5"/>
      <stop offset="1" stop-color="#d5d6d3"/>
    </linearGradient>
    <linearGradient id="door" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#064f2a"/>
      <stop offset=".2" stop-color="#087b3c"/>
      <stop offset=".52" stop-color="#0b9b4b"/>
      <stop offset=".8" stop-color="#08753a"/>
      <stop offset="1" stop-color="#043e24"/>
    </linearGradient>
    <linearGradient id="doorEdge" x1="0" x2="1">
      <stop stop-color="#032c1a"/>
      <stop offset=".45" stop-color="#075d31"/>
      <stop offset="1" stop-color="#021d12"/>
    </linearGradient>
    <linearGradient id="blackMetal" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#070908"/>
      <stop offset=".35" stop-color="#2c302d"/>
      <stop offset=".52" stop-color="#080a09"/>
      <stop offset=".8" stop-color="#161918"/>
      <stop offset="1" stop-color="#000"/>
    </linearGradient>
    <linearGradient id="rubber" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#040505"/>
      <stop offset=".48" stop-color="#242523"/>
      <stop offset=".65" stop-color="#050606"/>
      <stop offset="1" stop-color="#000"/>
    </linearGradient>
    <linearGradient id="leather" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#5b3823"/>
      <stop offset=".35" stop-color="#8b5a36"/>
      <stop offset=".7" stop-color="#4a2a19"/>
      <stop offset="1" stop-color="#24150e"/>
    </linearGradient>
    <filter id="grain" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="8" result="n"/>
      <feColorMatrix in="n" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .12 0"/>
      <feBlend in="SourceGraphic" mode="multiply"/>
    </filter>
    <filter id="soft">
      <feGaussianBlur stdDeviation="5"/>
    </filter>
    <filter id="shadow">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
    <pattern id="speckle" width="30" height="30" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="8" r="1" fill="#777" opacity=".12"/>
      <circle cx="18" cy="22" r="1.4" fill="#999" opacity=".1"/>
      <path d="M8 26l7-2" stroke="#777" opacity=".08"/>
    </pattern>
  </defs>

  <rect width="512" height="512" fill="url(#wall)"/>
  <rect width="512" height="420" fill="url(#speckle)" opacity=".85"/>

  <!-- dirty white urban wall -->
  <g opacity=".19" fill="#747674" filter="url(#soft)">
    <path d="M26 0C37 94 12 141 33 214s-9 120 4 205h17c-9-100 18-128 0-222S63 63 51 0z"/>
    <path d="M112 0c-4 69 12 114-5 188s18 132 1 223h12c21-111-5-148 11-228S126 52 128 0z"/>
    <path d="M464 0c-17 78 2 132-14 199s14 136-3 226h18c17-105-8-146 8-228S481 67 488 0z"/>
  </g>
  <g fill="none" stroke-linecap="round">
    <path d="M72 4c-8 67 10 111-2 177s9 109-7 174" stroke="#9b9c98" stroke-width="9" opacity=".12"/>
    <path d="M150 8c16 74-7 121 9 197s-14 117 3 190" stroke="#70736d" stroke-width="5" opacity=".11"/>
    <path d="M20 249c28-9 53-5 75-16M18 258c23-5 52-3 82-14M438 214c24-6 47-3 70-13" stroke="#6d706c" stroke-width="4" opacity=".18"/>
    <path d="M3 330c40-17 73-9 106-22M9 339c34-11 64-9 91-18" stroke="#797b77" stroke-width="5" opacity=".15"/>
  </g>
  <path d="M0 404H512V512H0z" fill="#a9aaa6"/>
  <path d="M0 419C112 395 211 430 321 414s141-10 191-24v122H0z" fill="#767873" opacity=".45"/>
  <path d="M0 450c110-19 214 7 319-9s145-13 193-24v95H0z" fill="#656762" opacity=".28"/>
  <path d="M0 467l512-49M30 512l482-73M167 512l345-49" stroke="#d1d1cd" opacity=".2" stroke-width="3"/>

  <!-- door recess and frame -->
  <rect x="174" y="25" width="209" height="386" rx="2" fill="#5a5d58" opacity=".35" filter="url(#shadow)"/>
  <rect x="179" y="23" width="190" height="389" fill="#18221d"/>
  <rect x="185" y="29" width="178" height="378" fill="url(#door)" stroke="#021f12" stroke-width="3"/>
  <path d="M192 35h164v365H192z" fill="none" stroke="#27a95a" opacity=".24" stroke-width="2"/>
  <path d="M194 41h7v349h-7zM348 35h8v365h-8z" fill="#00180e" opacity=".32"/>
  <!-- door panels -->
  <g fill="none" stroke="#04351e" stroke-width="5">
    <rect x="207" y="57" width="135" height="139" rx="1"/>
    <rect x="207" y="215" width="135" height="145" rx="1"/>
  </g>
  <g fill="none" stroke="#39ae62" stroke-width="2" opacity=".3">
    <rect x="212" y="62" width="125" height="129"/>
    <rect x="212" y="220" width="125" height="135"/>
  </g>
  <path d="M190 395h164" stroke="#001b0e" stroke-width="8"/>
  <path d="M188 401h170" stroke="#8b928b" stroke-width="3" opacity=".3"/>
  <!-- door hardware -->
  <circle cx="322" cy="217" r="10" fill="#111512" stroke="#879084" stroke-width="2"/>
  <circle cx="322" cy="217" r="5" fill="#c7c9b9"/>
  <path d="M326 216l20-2" stroke="#161b17" stroke-width="5" stroke-linecap="round"/>
  <path d="M204 27v370" stroke="#b4bab0" opacity=".2" stroke-width="3"/>

  <!-- grime around threshold -->
  <g opacity=".25" fill="#4d504b">
    <path d="M146 408h247l-8 11H136z"/>
    <path d="M158 393l18-2 8 17-20 2zM369 397l18-4 11 15-22 5z"/>
  </g>

  <!-- bicycle cast shadow -->
  <ellipse cx="355" cy="447" rx="151" ry="22" fill="#252725" opacity=".5" filter="url(#soft)"/>

  <!-- wheels -->
  <g fill="none">
    <circle cx="274" cy="370" r="66" stroke="#090a09" stroke-width="12"/>
    <circle cx="274" cy="370" r="58" stroke="#444744" stroke-width="2"/>
    <circle cx="431" cy="370" r="66" stroke="#090a09" stroke-width="12"/>
    <circle cx="431" cy="370" r="58" stroke="#444744" stroke-width="2"/>
    <circle cx="274" cy="370" r="3.8" fill="#c2c4bd" stroke="#171918" stroke-width="3"/>
    <circle cx="431" cy="370" r="3.8" fill="#c2c4bd" stroke="#171918" stroke-width="3"/>
  </g>
  <!-- spokes -->
  <g stroke="#9c9f98" stroke-width="1" opacity=".65">
    <path d="M274 312v116M216 370h116M233 329l82 82M233 411l82-82M431 312v116M373 370h116M390 329l82 82M390 411l82-82"/>
    <path d="M274 314l-30 108M274 314l30 108M218 370l111 0M431 314l-30 108M431 314l30 108M375 370l112 0"/>
  </g>
  <g fill="none" stroke="#050606" stroke-width="3">
    <circle cx="274" cy="370" r="63"/>
    <circle cx="431" cy="370" r="63"/>
  </g>

  <!-- bicycle frame -->
  <g fill="none" stroke="url(#blackMetal)" stroke-linecap="round" stroke-linejoin="round">
    <path d="M274 370L328 264L390 370L274 370Z" stroke-width="9"/>
    <path d="M328 264L390 370" stroke-width="8"/>
    <path d="M328 264L360 366" stroke-width="8"/>
    <path d="M328 264L304 250" stroke-width="8"/>
    <path d="M390 370l41 0" stroke-width="7"/>
    <path d="M328 264l-15-25" stroke-width="7"/>
    <path d="M313 239l-13 0" stroke-width="7"/>
  </g>
  <!-- crank and chain -->
  <circle cx="360" cy="370" r="16" fill="#171a18" stroke="#777a72" stroke-width="3"/>
  <circle cx="360" cy="370" r="5" fill="#b7b8af"/>
  <path d="M274 370H360" fill="none" stroke="#777a72" stroke-width="2" opacity=".7"/>
  <path d="M358 370l-18 20M358 370l19 17" stroke="#141716" stroke-width="5"/>
  <path d="M335 390h-18M377 387h17" stroke="#090a09" stroke-width="5" stroke-linecap="round"/>
  <!-- fork -->
  <path d="M390 370l35-102M398 371l35-102" fill="none" stroke="#111412" stroke-width="7"/>
  <path d="M424 268l9-9" stroke="#747870" stroke-width="4"/>
  <!-- handlebars -->
  <path d="M425 270c9-19 4-31-8-40l-14-13" fill="none" stroke="#101311" stroke-width="7"/>
  <path d="M403 216c-8-7-18-7-23-1" fill="none" stroke="#111311" stroke-width="8" stroke-linecap="round"/>
  <path d="M398 212l-15-10" stroke="#050606" stroke-width="12" stroke-linecap="round"/>
  <path d="M396 211l-14-9" stroke="#555a54" stroke-width="2" opacity=".6"/>

  <!-- seat post and worn leather saddle -->
  <path d="M313 240l-7 35" stroke="#101311" stroke-width="7"/>
  <path d="M292 239c12-8 35-9 48 1l8 9c-18 8-45 7-64-1z" fill="url(#leather)" stroke="#24160e" stroke-width="3"/>
  <path d="M294 242c14-5 30-5 45 1M299 248c11 3 28 3 41-1" fill="none" stroke="#b37a4a" opacity=".45" stroke-width="2"/>
  <path d="M303 236l-3-9M331 237l4-9" stroke="#25211b" stroke-width="4"/>
  <!-- pedal highlights and small details -->
  <circle cx="274" cy="370" r="8" fill="none" stroke="#777a73" stroke-width="2"/>
  <path d="M254 302l12-4M456 305l11-5" stroke="#d0d1ca" stroke-width="2" opacity=".5"/>
  <path d="M193 399h163" stroke="#6d746b" stroke-width="2" opacity=".6"/>

  <!-- overall atmospheric grime -->
  <rect width="512" height="512" fill="url(#speckle)" opacity=".18"/>
  `;
  stage.appendChild(svg);
}