async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const chairs = [12, 186, 360].map((x, i) => `
    <g transform="translate(${x} ${i === 1 ? 326 : 320})">
      <!-- legs -->
      <path d="M17 104 L21 151 L31 151 L34 104 M107 104 L111 151 L121 151 L124 104"
            fill="url(#wood)" stroke="#493023" stroke-width="3" stroke-linejoin="round"/>
      <path d="M23 139 L115 139" stroke="#493023" stroke-width="4" opacity=".8"/>
      <!-- chair back -->
      <path d="M9 10 Q9 0 20 0 H120 Q131 0 131 11 V82 Q131 94 119 94 H21 Q9 94 9 82 Z"
            fill="url(#stripe)" stroke="#53382c" stroke-width="5"/>
      <path d="M17 12 Q17 8 23 8 H117 Q123 8 123 13 V77 Q123 84 117 84 H23 Q17 84 17 77 Z"
            fill="none" stroke="#f3dfb6" stroke-width="2" opacity=".78"/>
      <!-- arms -->
      <path d="M8 78 Q0 78 0 89 V111 Q0 121 12 121 H31 V100 H23 V91 Q23 86 18 85 Z"
            fill="url(#stripe)" stroke="#53382c" stroke-width="4" stroke-linejoin="round"/>
      <path d="M132 78 Q140 78 140 89 V111 Q140 121 128 121 H109 V100 H117 V91 Q117 86 122 85 Z"
            fill="url(#stripe)" stroke="#53382c" stroke-width="4" stroke-linejoin="round"/>
      <!-- seat -->
      <path d="M22 88 Q22 82 30 82 H110 Q118 82 118 89 V111 Q118 118 110 118 H30 Q22 118 22 111 Z"
            fill="url(#stripe)" stroke="#53382c" stroke-width="4"/>
      <path d="M29 90 H111 M29 110 H111" stroke="#f5e7c8" stroke-width="1.5" opacity=".7"/>
      <circle cx="16" cy="15" r="2" fill="#e7c58b"/>
      <circle cx="124" cy="15" r="2" fill="#e7c58b"/>
    </g>
  `).join("");

  const maneLocks = Array.from({ length: 22 }, (_, i) => {
    const a = (i * 360) / 22;
    return `<path transform="rotate(${a} 256 174)"
      d="M244 128 Q256 112 268 128 Q277 145 270 174 Q265 192 256 199 Q247 192 242 174 Q235 145 244 128Z"
      fill="${i % 3 === 0 ? "url(#maneLight)" : "url(#mane)" }"
      stroke="#78401f" stroke-width="1.5" opacity=".9"/>`;
  }).join("");

  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A lion behind three striped chairs">
    <defs>
      <linearGradient id="wall" x2="0" y2="1">
        <stop stop-color="#d9c9ac"/><stop offset="1" stop-color="#b49b7b"/>
      </linearGradient>
      <linearGradient id="floor" x2="0" y2="1">
        <stop stop-color="#9a7757"/><stop offset="1" stop-color="#594334"/>
      </linearGradient>
      <radialGradient id="mane" cx=".43" cy=".34" r=".76">
        <stop stop-color="#c77a31"/><stop offset=".52" stop-color="#9a4e22"/><stop offset="1" stop-color="#63351e"/>
      </radialGradient>
      <linearGradient id="maneLight" x2="1" y2="1">
        <stop stop-color="#e3a34d"/><stop offset=".55" stop-color="#ad5b25"/><stop offset="1" stop-color="#71391d"/>
      </linearGradient>
      <radialGradient id="face" cx=".38" cy=".28" r=".82">
        <stop stop-color="#e5b66f"/><stop offset=".62" stop-color="#c9853d"/><stop offset="1" stop-color="#9b572c"/>
      </radialGradient>
      <linearGradient id="body" x2="0" y2="1">
        <stop stop-color="#d5a05c"/><stop offset=".55" stop-color="#bb7b3d"/><stop offset="1" stop-color="#88502c"/>
      </linearGradient>
      <linearGradient id="wood" x2="1" y2="0">
        <stop stop-color="#593b2a"/><stop offset=".5" stop-color="#936342"/><stop offset="1" stop-color="#4d3224"/>
      </linearGradient>
      <linearGradient id="stripe" x2="1" y2="0">
        <stop stop-color="#8d342b"/><stop offset=".34" stop-color="#a94737"/>
        <stop offset=".35" stop-color="#e9d7b2"/><stop offset=".66" stop-color="#f0dfbf"/>
        <stop offset=".67" stop-color="#8d342b"/><stop offset="1" stop-color="#a94737"/>
      </linearGradient>
      <pattern id="stripePattern" width="36" height="36" patternUnits="userSpaceOnUse">
        <rect width="12" height="36" fill="#9b3e32"/>
        <rect x="12" width="12" height="36" fill="#ead9b7"/>
        <rect x="24" width="12" height="36" fill="#b26a47"/>
      </pattern>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
      <clipPath id="backClip">
        <path d="M9 10 Q9 0 20 0 H120 Q131 0 131 11 V82 Q131 94 119 94 H21 Q9 94 9 82Z"/>
      </clipPath>
      <clipPath id="seatClip">
        <path d="M22 88 Q22 82 30 82 H110 Q118 82 118 89 V111 Q118 118 110 118 H30 Q22 118 22 111Z"/>
      </clipPath>
    </defs>

    <!-- quiet, warmly lit interior -->
    <rect width="512" height="512" fill="url(#wall)"/>
    <path d="M0 0 H512 V48 Q382 76 255 51 Q119 25 0 58Z" fill="#eadfc9" opacity=".32"/>
    <rect y="395" width="512" height="117" fill="url(#floor)"/>
    <path d="M0 398 H512" stroke="#6f5540" stroke-width="5" opacity=".6"/>
    <path d="M30 464 H482 M70 420 H442" stroke="#c29a6b" stroke-width="1" opacity=".22"/>
    <ellipse cx="258" cy="442" rx="188" ry="26" fill="#302218" opacity=".33" filter="url(#shadow)"/>

    <!-- lion's body and tail -->
    <path d="M212 243 Q185 258 179 296 Q172 329 184 367 Q192 395 217 408
             L295 408 Q323 389 329 354 Q337 316 316 277 Q302 250 282 240Z"
          fill="url(#body)" stroke="#754528" stroke-width="3"/>
    <path d="M198 281 Q178 301 181 341 Q183 373 202 397 L224 401 Q213 370 216 341 Q220 306 226 280Z"
          fill="#d29a55" opacity=".7"/>
    <path d="M311 281 Q331 307 325 345 Q321 375 302 398 L282 402 Q293 372 289 341 Q285 307 278 280Z"
          fill="#a86535" opacity=".72"/>
    <path d="M201 376 Q191 399 194 429 Q195 443 209 444 Q222 443 220 431 L218 400
             M286 378 Q300 399 299 429 Q299 443 285 444 Q273 442 276 430 L278 399"
          fill="url(#body)" stroke="#754528" stroke-width="3"/>
    <path d="M190 440 Q203 446 221 439 M276 439 Q290 446 304 439"
          stroke="#4f3323" stroke-width="4" stroke-linecap="round"/>
    <path d="M190 286 Q151 293 146 326 Q143 350 166 352 Q181 353 183 341"
          fill="none" stroke="#b9793e" stroke-width="9" stroke-linecap="round"/>
    <path d="M148 328 Q133 323 133 337 Q133 350 150 350"
          fill="none" stroke="#70401f" stroke-width="8" stroke-linecap="round"/>

    <!-- mane silhouette and layered locks -->
    <ellipse cx="256" cy="174" rx="105" ry="112" fill="url(#mane)" stroke="#62341e" stroke-width="4"/>
    ${maneLocks}
    <ellipse cx="256" cy="175" rx="77" ry="91" fill="url(#maneLight)" opacity=".9"/>
    <path d="M190 141 Q200 102 230 88 M314 139 Q303 102 278 89"
          fill="none" stroke="#e3a04d" stroke-width="5" stroke-linecap="round" opacity=".45"/>
    <path d="M176 184 Q183 231 218 258 M336 183 Q329 230 294 258"
          fill="none" stroke="#63351e" stroke-width="5" opacity=".65"/>

    <!-- ears -->
    <path d="M195 117 Q174 83 159 103 Q154 126 185 143Z" fill="#9d572d" stroke="#67371f" stroke-width="4"/>
    <path d="M317 117 Q338 83 353 103 Q358 126 327 143Z" fill="#9d572d" stroke="#67371f" stroke-width="4"/>
    <path d="M174 111 Q181 106 190 126 M338 111 Q331 106 322 126"
          fill="none" stroke="#d69a68" stroke-width="5" stroke-linecap="round"/>

    <!-- face -->
    <path d="M207 112 Q225 91 256 95 Q287 91 305 112
             Q319 143 310 184 Q303 220 281 240 Q268 252 256 253
             Q244 252 231 240 Q209 220 202 184 Q193 143 207 112Z"
          fill="url(#face)" stroke="#754324" stroke-width="3"/>
    <path d="M213 134 Q226 122 241 133" fill="none" stroke="#754125" stroke-width="6" stroke-linecap="round"/>
    <path d="M271 133 Q286 122 299 134" fill="none" stroke="#754125" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="228" cy="147" rx="10" ry="7" fill="#2f261b"/>
    <ellipse cx="284" cy="147" rx="10" ry="7" fill="#2f261b"/>
    <ellipse cx="229" cy="146" rx="2.5" ry="3" fill="#e8c879"/>
    <ellipse cx="285" cy="146" rx="2.5" ry="3" fill="#e8c879"/>
    <path d="M219 160 Q228 166 237 160 M275 160 Q284 166 293 160"
          fill="none" stroke="#7d4528" stroke-width="2" opacity=".65"/>
    <path d="M256 159 Q250 179 238 188 Q256 197 274 188 Q262 178 256 159Z"
          fill="#503126" stroke="#6a3925" stroke-width="2"/>
    <path d="M256 195 Q255 210 244 214 M256 195 Q257 210 268 214"
          fill="none" stroke="#633522" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="239" cy="202" rx="19" ry="15" fill="#e5bd83"/>
    <ellipse cx="273" cy="202" rx="19" ry="15" fill="#e5bd83"/>
    <path d="M220 201 Q231 193 246 202 M266 202 Q281 193 292 201"
          fill="none" stroke="#a96842" stroke-width="2" opacity=".7"/>
    <path d="M244 220 Q256 226 268 220" fill="none" stroke="#3f2920" stroke-width="3" stroke-linecap="round"/>
    <g fill="#4e3828" opacity=".75">
      <circle cx="224" cy="196" r="1.5"/><circle cx="231" cy="192" r="1.3"/><circle cx="238" cy="195" r="1.2"/>
      <circle cx="274" cy="195" r="1.2"/><circle cx="281" cy="192" r="1.3"/><circle cx="288" cy="196" r="1.5"/>
    </g>
    <path d="M215 178 Q197 175 190 181 M215 185 Q197 187 191 193 M297 178 Q315 175 322 181 M297 185 Q315 187 321 193"
          fill="none" stroke="#e4ca9c" stroke-width="1.5" opacity=".8"/>

    <!-- three upholstered striped chairs -->
    ${chairs}
    <rect width="512" height="512" fill="url(#stripePattern)" opacity="0"/>
    <path d="M0 0 H512 V512 H0Z" fill="none" stroke="#71563e" stroke-width="8" opacity=".25"/>
  </svg>`;
}