async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="Four birds on top of a kangaroo and seven penguins">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8fc8e8"/>
        <stop offset=".65" stop-color="#d8edf0"/>
        <stop offset="1" stop-color="#f4e8cf"/>
      </linearGradient>
      <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#b5b58e"/>
        <stop offset="1" stop-color="#667254"/>
      </linearGradient>
      <linearGradient id="fur" x1=".2" y1="0" x2=".8" y2="1">
        <stop stop-color="#b98258"/>
        <stop offset=".45" stop-color="#875738"/>
        <stop offset="1" stop-color="#513422"/>
      </linearGradient>
      <linearGradient id="belly" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#e2b98e"/>
        <stop offset="1" stop-color="#a97450"/>
      </linearGradient>
      <linearGradient id="blackFeather" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#26343b"/>
        <stop offset=".55" stop-color="#0f171d"/>
        <stop offset="1" stop-color="#05090c"/>
      </linearGradient>
      <linearGradient id="whiteBelly" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#fff"/>
        <stop offset="1" stop-color="#d4d8d1"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="4"/>
        <feOffset dy="5"/>
        <feComponentTransfer><feFuncA type="linear" slope=".3"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft"><feGaussianBlur stdDeviation="10"/></filter>

      <g id="bird">
        <ellipse cx="0" cy="17" rx="22" ry="15" fill="#405a61"/>
        <path d="M-12 17 Q-20 0 -11-8 Q-2-1 7 14Z" fill="#263e48"/>
        <path d="M-1 8 Q8-6 19-10 Q20 6 10 17Z" fill="#6f8990"/>
        <circle cx="18" cy="3" r="10" fill="#718e91"/>
        <path d="M26 4 L39 8 L26 11Z" fill="#c58b43"/>
        <circle cx="21" cy="0" r="2.3" fill="#101719"/>
        <path d="M-3 30 l-3 9 M7 29 l2 9" stroke="#b47a3c" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M-8 39 q5-4 10 0 M5 39 q5-4 10 0" fill="none" stroke="#b47a3c" stroke-width="2" stroke-linecap="round"/>
        <path d="M-12 14 Q0 24 13 16" fill="none" stroke="#9bb0ac" stroke-width="2" opacity=".55"/>
      </g>

      <g id="penguin">
        <ellipse cx="0" cy="3" rx="25" ry="39" fill="url(#blackFeather)"/>
        <ellipse cx="0" cy="11" rx="15.5" ry="28" fill="url(#whiteBelly)"/>
        <path d="M-19-8 Q-34 2 -28 22 Q-19 18 -13 7Z" fill="#151f25"/>
        <path d="M19-8 Q34 2 28 22 Q19 18 13 7Z" fill="#151f25"/>
        <path d="M-12-14 Q0-24 12-14 L10 2 Q0 9-10 2Z" fill="#0b1115"/>
        <ellipse cx="0" cy="-22" rx="15" ry="15" fill="#111b20"/>
        <path d="M-10-23 Q0-29 10-23 L8-13 Q0-9-8-13Z" fill="#f0f1e8"/>
        <path d="M-3-18 L10-15 L-2-11Z" fill="#e29b43"/>
        <circle cx="-5" cy="-22" r="2" fill="#07090b"/>
        <circle cx="5" cy="-22" r="2" fill="#07090b"/>
        <path d="M-13 39 q10-8 20 0 M13 39 q10-8 20 0" fill="none" stroke="#d49443" stroke-width="5" stroke-linecap="round"/>
        <path d="M-8 19 Q0 24 8 19" fill="none" stroke="#b9c2bd" stroke-width="1.5"/>
      </g>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <ellipse cx="92" cy="92" rx="65" ry="20" fill="#fff" opacity=".28" filter="url(#soft)"/>
    <ellipse cx="425" cy="145" rx="76" ry="24" fill="#fff" opacity=".22" filter="url(#soft)"/>
    <path d="M0 275 Q85 238 160 270 T320 263 T512 248 V512 H0Z" fill="url(#ground)"/>
    <path d="M0 348 Q120 315 238 350 T512 330" fill="none" stroke="#d2c796" stroke-width="3" opacity=".35"/>
    <g fill="#566648" opacity=".7">
      <path d="M30 335 l8-32 5 29 13-19-5 27Z"/><path d="M464 337 l7-35 5 29 12-17-4 27Z"/>
      <path d="M88 326 l6-24 6 22 8-14-2 21Z"/><path d="M414 320 l7-27 5 23 10-15-3 23Z"/>
    </g>

    <ellipse cx="259" cy="431" rx="113" ry="22" fill="#364235" opacity=".35" filter="url(#soft)"/>

    <!-- kangaroo -->
    <g filter="url(#shadow)">
      <path d="M250 385 Q208 368 184 332 Q163 300 174 274 Q185 250 215 254 Q246 258 264 292 Q278 320 287 349 Q297 376 284 397Z" fill="url(#fur)"/>
      <path d="M216 274 Q207 300 228 326 Q249 350 278 345 Q263 298 238 267Z" fill="url(#belly)" opacity=".9"/>
      <path d="M181 302 Q151 285 136 263 Q123 244 132 229 Q143 216 158 228 Q176 242 193 266Z" fill="url(#fur)"/>
      <path d="M137 235 Q118 224 111 207 Q105 192 115 181 Q126 171 141 181 Q156 192 160 211 Q164 228 151 240Z" fill="url(#fur)"/>
      <path d="M116 186 Q98 167 103 150 Q107 137 119 143 L133 162Z" fill="#70462d"/>
      <path d="M139 180 Q144 157 157 151 Q168 150 165 164 L155 188Z" fill="#70462d"/>
      <path d="M126 187 Q143 181 154 193 Q149 207 134 204Z" fill="#d3a47c"/>
      <circle cx="143" cy="190" r="3.5" fill="#17120f"/>
      <path d="M112 183 Q120 178 127 183" stroke="#3c261d" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M204 357 Q181 393 150 413 Q136 423 145 434 Q157 444 173 428 L235 379Z" fill="url(#fur)"/>
      <path d="M264 358 Q270 397 286 423 Q294 437 282 443 Q269 447 258 430 L230 378Z" fill="url(#fur)"/>
      <path d="M144 429 Q160 417 177 428 Q181 437 169 441 L142 442 Q132 438 144 429Z" fill="#4b3022"/>
      <path d="M259 428 Q278 416 292 432 Q296 441 284 444 L259 441 Q250 436 259 428Z" fill="#4b3022"/>
      <path d="M238 267 Q218 250 220 229 L229 203 Q236 191 245 202 L247 235 Q252 250 263 264Z" fill="url(#fur)"/>
      <path d="M225 207 L216 183 Q214 174 221 171 Q229 171 233 180 L240 205Z" fill="#70462d"/>
      <path d="M242 203 L249 178 Q252 168 259 173 Q265 179 260 189 L254 211Z" fill="#70462d"/>
      <path d="M248 204 Q256 188 264 190 Q270 194 264 207Z" fill="#d0a078"/>
      <circle cx="254" cy="193" r="3" fill="#16110e"/>
      <path d="M275 306 Q300 286 319 266 Q328 257 335 265 Q338 274 328 286 Q304 313 283 327Z" fill="url(#fur)"/>
      <path d="M315 268 Q331 250 341 235 Q346 228 352 234 Q357 241 350 252 L333 278Z" fill="#754a31"/>
      <path d="M198 284 Q179 292 165 307" fill="none" stroke="#d4a27a" stroke-width="5" opacity=".45" stroke-linecap="round"/>
      <path d="M206 329 Q231 345 260 342" fill="none" stroke="#e0b18a" stroke-width="4" opacity=".4" stroke-linecap="round"/>
    </g>

    <!-- four birds perched on the kangaroo -->
    <g transform="translate(221 196) scale(.72) rotate(-8)"><use href="#bird"/></g>
    <g transform="translate(250 188) scale(.68) rotate(8)"><use href="#bird"/></g>
    <g transform="translate(280 200) scale(.7) rotate(-4)"><use href="#bird"/></g>
    <g transform="translate(302 222) scale(.62) rotate(12)"><use href="#bird"/></g>

    <!-- seven penguins -->
    <g transform="translate(78 408) scale(.82)"><use href="#penguin"/></g>
    <g transform="translate(130 433) scale(.94)"><use href="#penguin"/></g>
    <g transform="translate(188 412) scale(.78)"><use href="#penguin"/></g>
    <g transform="translate(238 440) scale(1.02)"><use href="#penguin"/></g>
    <g transform="translate(302 412) scale(.86)"><use href="#penguin"/></g>
    <g transform="translate(361 438) scale(.97)"><use href="#penguin"/></g>
    <g transform="translate(426 410) scale(.82)"><use href="#penguin"/></g>

    <path d="M0 474 Q100 457 194 476 T380 470 T512 474 V512 H0Z" fill="#596b50" opacity=".55"/>
    <g fill="#d6d1a2" opacity=".6">
      <circle cx="25" cy="468" r="2"/><circle cx="48" cy="488" r="1.5"/><circle cx="333" cy="486" r="2"/><circle cx="481" cy="466" r="1.5"/>
    </g>
  </svg>`;
}