async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#dce9f2";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop offset="0" stop-color="#9dbfd2"/>
      <stop offset=".52" stop-color="#dcebf2"/>
      <stop offset="1" stop-color="#f8fbfd"/>
    </linearGradient>
    <linearGradient id="snow" x2="0" y2="1">
      <stop stop-color="#ffffff"/>
      <stop offset=".65" stop-color="#e8f2f7"/>
      <stop offset="1" stop-color="#c6dce8"/>
    </linearGradient>
    <linearGradient id="fur" x2=".25" y2="1">
      <stop stop-color="#ffffff"/>
      <stop offset=".52" stop-color="#edf4f7"/>
      <stop offset="1" stop-color="#b9cbd5"/>
    </linearGradient>
    <linearGradient id="furShade" x2="0" y2="1">
      <stop stop-color="#dce9ee"/>
      <stop offset="1" stop-color="#8daab7"/>
    </linearGradient>
    <linearGradient id="earInner" x2="0" y2="1">
      <stop stop-color="#b9cbd3"/>
      <stop offset="1" stop-color="#718e9c"/>
    </linearGradient>
    <radialGradient id="nose">
      <stop offset="0" stop-color="#45535c"/>
      <stop offset=".65" stop-color="#18262d"/>
      <stop offset="1" stop-color="#080e13"/>
    </radialGradient>
    <filter id="blur20"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="blur5"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="shadow"><feGaussianBlur in="SourceAlpha" stdDeviation="8"/><feOffset dy="7"/><feComponentTransfer><feFuncA type="linear" slope=".25"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="1.3"/></filter>
    <pattern id="furLines" width="14" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
      <path d="M1 0L4 14M7 -3L10 11M13 -2L16 9" stroke="#9db3bd" stroke-width="1" opacity=".28"/>
      <path d="M3 0L6 14M10 0L13 13" stroke="#ffffff" stroke-width="1.3" opacity=".8"/>
    </pattern>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>
  <ellipse cx="390" cy="120" rx="88" ry="88" fill="#f6fcff" opacity=".34" filter="url(#blur20)"/>
  <path d="M0 238 Q85 180 170 225T340 212T512 190V325H0Z" fill="#d9e9ef" opacity=".7" filter="url(#blur5)"/>
  <path d="M0 286 Q105 240 210 279T395 262T512 250V512H0Z" fill="url(#snow)"/>
  <path d="M0 345 Q90 303 192 337T370 326T512 337V512H0Z" fill="#f8fcfe"/>
  <path d="M0 438 Q130 387 248 427T512 405V512H0Z" fill="#dcecf3"/>

  <g opacity=".6" fill="#fff">
    <circle cx="55" cy="88" r="2"/><circle cx="116" cy="151" r="2.5"/><circle cx="420" cy="72" r="2"/>
    <circle cx="470" cy="177" r="3"/><circle cx="29" cy="218" r="2"/><circle cx="360" cy="103" r="1.7"/>
    <circle cx="453" cy="280" r="2"/><circle cx="177" cy="76" r="2"/><circle cx="76" cy="302" r="1.7"/>
  </g>

  <ellipse cx="274" cy="453" rx="166" ry="33" fill="#7896a6" opacity=".22" filter="url(#blur5)"/>

  <!-- tail behind body -->
  <path d="M190 333 C131 302 77 316 63 365 C51 407 88 434 138 423
           C180 414 211 385 229 352Z"
        fill="url(#fur)" stroke="#8da8b4" stroke-width="2" filter="url(#shadow)"/>
  <path d="M82 365 C101 347 133 347 169 364 C143 373 123 390 119 410
           C91 409 78 393 82 365Z" fill="#c1d4dc"/>
  <path d="M69 385 Q102 402 137 390" fill="none" stroke="#f9fdfe" stroke-width="11" opacity=".8"/>
  <path d="M85 350 Q120 331 163 346" fill="none" stroke="url(#furLines)" stroke-width="16" opacity=".8"/>

  <!-- body -->
  <path d="M173 247 C214 218 295 219 345 258 C377 284 388 344 365 397
           C346 436 303 451 246 442 C197 434 158 402 151 352
           C146 310 151 273 173 247Z"
        fill="url(#fur)" stroke="#8da8b4" stroke-width="2" filter="url(#shadow)"/>
  <path d="M171 276 C198 243 245 241 279 251 C245 293 241 360 263 436
           C216 435 177 406 162 365 C153 334 157 299 171 276Z"
        fill="#fff" opacity=".45"/>
  <path d="M172 265 Q215 235 263 246 Q235 301 252 431 Q201 418 178 380 Q156 337 172 265Z"
        fill="url(#furLines)" opacity=".48"/>

  <!-- rear leg -->
  <path d="M288 385 C314 382 340 397 344 423 L350 454
           Q344 470 317 466 L291 457 Q276 443 279 416Z"
        fill="url(#furShade)" stroke="#87a0ac" stroke-width="2"/>
  <path d="M301 447 Q329 451 351 454 Q347 475 317 469 L292 461Z" fill="#eef6f9"/>

  <!-- front leg -->
  <path d="M206 364 C224 365 242 378 242 400 L236 452
           Q229 469 202 463 L183 454 Q176 442 184 422 L193 389Z"
        fill="url(#fur)" stroke="#8da8b4" stroke-width="2"/>
  <path d="M185 447 Q211 455 237 449 Q233 470 204 466 L182 457Z" fill="#d7e7ed"/>
  <path d="M192 388 Q213 403 236 394" fill="none" stroke="#ffffff" stroke-width="6" opacity=".65"/>

  <!-- neck ruff -->
  <path d="M145 245 Q170 203 224 210 Q251 238 266 277 Q234 309 186 295 Q153 284 145 245Z"
        fill="url(#fur)" stroke="#93adba" stroke-width="2"/>
  <path d="M158 250 Q181 226 214 230" fill="none" stroke="#fff" stroke-width="8" opacity=".7"/>

  <!-- head and muzzle -->
  <path d="M129 151 Q163 113 221 122 Q275 130 307 173
           L350 203 Q365 215 350 229 L306 245
           Q270 275 215 270 Q163 267 132 235 Q111 211 129 151Z"
        fill="url(#fur)" stroke="#809daa" stroke-width="2.2" filter="url(#shadow)"/>
  <path d="M145 168 Q176 139 217 145 Q181 173 170 229 Q142 222 128 205Z" fill="#fff" opacity=".54"/>
  <path d="M218 141 Q275 154 301 188 Q267 181 238 205 Q217 223 211 263
           Q170 257 153 232 Q174 193 218 141Z"
        fill="url(#furLines)" opacity=".42"/>

  <!-- ears -->
  <path d="M146 160 L145 67 Q151 45 168 61 L215 124Z"
        fill="url(#fur)" stroke="#7895a3" stroke-width="3"/>
  <path d="M218 124 L254 59 Q266 43 273 69 L278 176Z"
        fill="url(#fur)" stroke="#7895a3" stroke-width="3"/>
  <path d="M157 123 L157 79 L193 124Z" fill="url(#earInner)"/>
  <path d="M240 125 L260 78 L265 138Z" fill="url(#earInner)"/>
  <path d="M151 111 Q164 85 187 117" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/>

  <!-- face markings -->
  <path d="M132 203 Q165 177 190 194 Q175 219 153 230 Q136 224 132 203Z" fill="#d0e0e6"/>
  <path d="M211 188 Q243 164 272 184 Q255 202 233 213 Q219 218 207 211Z" fill="#c4d7df" opacity=".8"/>
  <path d="M159 173 Q178 158 196 166 Q177 177 163 190Z" fill="#7f9ba8" opacity=".48"/>
  <path d="M245 161 Q269 169 280 188 Q258 179 240 183Z" fill="#839da9" opacity=".45"/>

  <!-- eyes -->
  <ellipse cx="180" cy="188" rx="10" ry="13" fill="#18252c"/>
  <ellipse cx="246" cy="184" rx="10" ry="13" fill="#18252c"/>
  <ellipse cx="183" cy="185" rx="3.4" ry="4.8" fill="#f8ffff"/>
  <ellipse cx="249" cy="181" rx="3.4" ry="4.8" fill="#f8ffff"/>
  <path d="M166 174 Q181 164 195 173" fill="none" stroke="#768f9b" stroke-width="4" stroke-linecap="round"/>
  <path d="M232 170 Q247 161 260 171" fill="none" stroke="#768f9b" stroke-width="4" stroke-linecap="round"/>

  <!-- muzzle -->
  <path d="M194 210 Q216 199 242 210 Q266 221 274 239 Q263 263 232 266
           Q197 265 178 245 Q178 223 194 210Z" fill="#f5fafc" stroke="#a9bfca" stroke-width="1.5"/>
  <ellipse cx="239" cy="232" rx="18" ry="13" fill="url(#nose)"/>
  <ellipse cx="234" cy="228" rx="5" ry="3" fill="#82929a" opacity=".75"/>
  <path d="M238 243 Q237 254 225 260 M239 243 Q244 255 255 258" fill="none" stroke="#4d6470" stroke-width="2" stroke-linecap="round"/>
  <path d="M205 253 Q220 263 237 258" fill="none" stroke="#879da8" stroke-width="1.5"/>

  <!-- whiskers -->
  <g fill="none" stroke="#829aa7" stroke-width="1.2" opacity=".8">
    <path d="M207 239 Q169 231 137 216"/>
    <path d="M209 246 Q165 247 130 241"/>
    <path d="M211 252 Q174 261 143 274"/>
    <path d="M266 238 Q302 225 332 213"/>
    <path d="M267 246 Q309 245 343 238"/>
    <path d="M266 253 Q304 264 334 278"/>
  </g>

  <!-- foreground snow and fur highlights -->
  <g fill="none" stroke="#ffffff" stroke-linecap="round" opacity=".7">
    <path d="M116 430 Q164 408 207 418" stroke-width="5"/>
    <path d="M347 463 Q408 442 473 451" stroke-width="5"/>
    <path d="M30 476 Q73 461 111 468" stroke-width="3"/>
  </g>
  <g fill="#fff" opacity=".8">
    <circle cx="91" cy="103" r="2"/><circle cx="444" cy="126" r="2.5"/>
    <circle cx="389" cy="283" r="2"/><circle cx="59" cy="255" r="2.2"/>
    <circle cx="407" cy="191" r="1.5"/><circle cx="135" cy="56" r="1.5"/>
  </g>
  `;

  stage.appendChild(svg);
  await new Promise(resolve => requestAnimationFrame(resolve));
}