async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="Two dogs and a pig in front of a giant cookie">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#9fd9f4"/>
        <stop offset=".7" stop-color="#d9f2ee"/>
        <stop offset="1" stop-color="#b8df9e"/>
      </linearGradient>
      <radialGradient id="cookie" cx=".42" cy=".35">
        <stop stop-color="#f7ca73"/>
        <stop offset=".68" stop-color="#d9963e"/>
        <stop offset="1" stop-color="#a9632b"/>
      </radialGradient>
      <linearGradient id="pigSkin" x2="0" y2="1">
        <stop stop-color="#ffc1b0"/>
        <stop offset=".55" stop-color="#ed958b"/>
        <stop offset="1" stop-color="#c96e70"/>
      </linearGradient>
      <linearGradient id="goldfur" x2="0" y2="1">
        <stop stop-color="#c98945"/>
        <stop offset=".55" stop-color="#9c5b2c"/>
        <stop offset="1" stop-color="#67381e"/>
      </linearGradient>
      <linearGradient id="creamfur" x2="0" y2="1">
        <stop stop-color="#f1d4a0"/>
        <stop offset=".55" stop-color="#c79459"/>
        <stop offset="1" stop-color="#80502d"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2"/>
      </filter>
      <pattern id="cookieSpeck" width="43" height="37" patternUnits="userSpaceOnUse">
        <circle cx="8" cy="10" r="2" fill="#9d5b2d" opacity=".38"/>
        <circle cx="31" cy="27" r="1.7" fill="#8e4f28" opacity=".4"/>
        <circle cx="19" cy="33" r="1.2" fill="#fff0b0" opacity=".35"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <path d="M0 370 Q80 325 156 365 T304 355 T512 344 V512 H0Z" fill="#91c77d"/>
    <path d="M0 414 Q95 378 192 411 T385 398 T512 405 V512 H0Z" fill="#70ae69"/>
    <ellipse cx="256" cy="448" rx="224" ry="35" fill="#477756" opacity=".26" filter="url(#shadow)"/>

    <!-- giant cookie -->
    <circle cx="256" cy="207" r="174" fill="#754125" opacity=".22" filter="url(#soft)"/>
    <circle cx="256" cy="193" r="173" fill="url(#cookie)" stroke="#8b5029" stroke-width="7"/>
    <circle cx="256" cy="193" r="166" fill="url(#cookieSpeck)" opacity=".55"/>
    <path d="M105 119 Q158 52 240 44 Q337 34 400 108" fill="none" stroke="#ffe3a0" stroke-width="13" opacity=".3" stroke-linecap="round"/>
    <g fill="#6d351f">
      <ellipse cx="153" cy="112" rx="18" ry="12" transform="rotate(-28 153 112)"/>
      <ellipse cx="224" cy="79" rx="16" ry="11" transform="rotate(17 224 79)"/>
      <ellipse cx="305" cy="91" rx="20" ry="13" transform="rotate(-12 305 91)"/>
      <ellipse cx="363" cy="151" rx="17" ry="11" transform="rotate(29 363 151)"/>
      <ellipse cx="128" cy="207" rx="20" ry="13" transform="rotate(13 128 207)"/>
      <ellipse cx="211" cy="179" rx="18" ry="12" transform="rotate(-25 211 179)"/>
      <ellipse cx="287" cy="166" rx="17" ry="12" transform="rotate(19 287 166)"/>
      <ellipse cx="349" cy="240" rx="20" ry="13" transform="rotate(-18 349 240)"/>
      <ellipse cx="207" cy="285" rx="18" ry="12" transform="rotate(25 207 285)"/>
      <ellipse cx="278" cy="320" rx="18" ry="11" transform="rotate(-14 278 320)"/>
    </g>
    <g fill="#f7d184" opacity=".75">
      <circle cx="184" cy="143" r="4"/><circle cx="270" cy="119" r="4"/>
      <circle cx="326" cy="199" r="4"/><circle cx="161" cy="258" r="4"/>
      <circle cx="251" cy="235" r="4"/>
    </g>

    <!-- rear dog left -->
    <g>
      <ellipse cx="137" cy="385" rx="72" ry="17" fill="#477756" opacity=".28" filter="url(#soft)"/>
      <path d="M92 335 Q71 312 78 277 Q83 249 109 255 Q132 263 142 289 L157 334Z" fill="url(#goldfur)" stroke="#63381f" stroke-width="4"/>
      <path d="M83 278 Q60 244 80 230 Q105 219 126 245 L120 270Z" fill="#86502d" stroke="#63381f" stroke-width="4"/>
      <path d="M119 247 Q140 218 164 240 Q178 254 154 279 L132 282Z" fill="#9b602f" stroke="#63381f" stroke-width="4"/>
      <ellipse cx="112" cy="280" rx="39" ry="34" fill="url(#goldfur)" stroke="#63381f" stroke-width="4"/>
      <path d="M84 300 Q93 328 126 332 L151 311 Q150 346 126 355 Q93 347 79 319Z" fill="#8d5229"/>
      <ellipse cx="113" cy="300" rx="23" ry="16" fill="#f2c28d"/>
      <ellipse cx="108" cy="277" rx="5" ry="7" fill="#211713"/><ellipse cx="132" cy="274" rx="5" ry="7" fill="#211713"/>
      <circle cx="110" cy="275" r="1.8" fill="white"/><circle cx="134" cy="272" r="1.8" fill="white"/>
      <ellipse cx="119" cy="296" rx="8" ry="6" fill="#321b17"/>
      <path d="M119 302 Q111 311 102 306 M119 302 Q127 311 137 304" fill="none" stroke="#4d211b" stroke-width="3" stroke-linecap="round"/>
      <path d="M88 338 L86 392 Q91 402 104 397 L108 344 M137 340 L143 393 Q149 402 161 395 L157 336" fill="url(#goldfur)" stroke="#63381f" stroke-width="4"/>
      <path d="M145 309 Q183 292 190 317 Q191 336 166 334" fill="none" stroke="#63381f" stroke-width="9" stroke-linecap="round"/>
      <path d="M143 308 Q180 294 187 315" fill="none" stroke="#bd7c3e" stroke-width="5" stroke-linecap="round"/>
    </g>

    <!-- rear dog right -->
    <g>
      <ellipse cx="382" cy="388" rx="75" ry="17" fill="#477756" opacity=".28" filter="url(#soft)"/>
      <path d="M344 337 Q326 306 336 274 Q346 248 370 258 Q394 269 403 300 L415 337Z" fill="url(#creamfur)" stroke="#704229" stroke-width="4"/>
      <path d="M342 282 Q316 252 331 231 Q350 212 373 245 L367 269Z" fill="#9b663d" stroke="#704229" stroke-width="4"/>
      <path d="M375 251 Q399 225 421 248 Q435 266 407 285 L386 280Z" fill="#a87545" stroke="#704229" stroke-width="4"/>
      <ellipse cx="374" cy="282" rx="40" ry="34" fill="url(#creamfur)" stroke="#704229" stroke-width="4"/>
      <path d="M348 303 Q358 331 389 333 L414 310 Q412 346 387 355 Q355 348 341 320Z" fill="#b8844f"/>
      <ellipse cx="375" cy="302" rx="24" ry="16" fill="#f7d7a4"/>
      <ellipse cx="360" cy="278" rx="5" ry="7" fill="#211713"/><ellipse cx="385" cy="276" rx="5" ry="7" fill="#211713"/>
      <circle cx="362" cy="276" r="1.8" fill="white"/><circle cx="387" cy="274" r="1.8" fill="white"/>
      <ellipse cx="373" cy="299" rx="8" ry="6" fill="#321b17"/>
      <path d="M373 305 Q365 313 356 308 M373 305 Q382 314 392 306" fill="none" stroke="#4d211b" stroke-width="3" stroke-linecap="round"/>
      <path d="M351 341 L349 393 Q354 402 366 397 L370 344 M399 340 L407 393 Q412 402 424 394 L418 336" fill="url(#creamfur)" stroke="#704229" stroke-width="4"/>
      <path d="M406 309 Q443 294 449 319 Q450 337 425 336" fill="none" stroke="#704229" stroke-width="9" stroke-linecap="round"/>
      <path d="M406 308 Q440 296 447 316" fill="none" stroke="#d29b5f" stroke-width="5" stroke-linecap="round"/>
    </g>

    <!-- pig in front -->
    <g>
      <ellipse cx="258" cy="429" rx="110" ry="22" fill="#477756" opacity=".3" filter="url(#soft)"/>
      <ellipse cx="257" cy="365" rx="80" ry="72" fill="url(#pigSkin)" stroke="#a85e64" stroke-width="5"/>
      <path d="M200 329 Q184 287 207 274 Q233 268 249 305" fill="#df857e" stroke="#a85e64" stroke-width="5"/>
      <path d="M314 310 Q332 272 356 285 Q374 300 344 337" fill="#df857e" stroke="#a85e64" stroke-width="5"/>
      <path d="M208 290 Q199 282 211 280 Q229 282 240 303" fill="#ffb3a5" opacity=".7"/>
      <path d="M329 299 Q341 286 350 292 Q356 302 341 319" fill="#ffb3a5" opacity=".7"/>
      <ellipse cx="256" cy="382" rx="53" ry="39" fill="#f4aaa0" stroke="#b76b70" stroke-width="4"/>
      <ellipse cx="232" cy="367" rx="8" ry="11" fill="#542d31"/><ellipse cx="280" cy="367" rx="8" ry="11" fill="#542d31"/>
      <circle cx="234" cy="364" r="3" fill="#fff"/><circle cx="282" cy="364" r="3" fill="#fff"/>
      <ellipse cx="256" cy="392" rx="34" ry="23" fill="#ef9c92" stroke="#bd7070" stroke-width="3"/>
      <ellipse cx="245" cy="392" rx="7" ry="10" fill="#9f5b61"/><ellipse cx="268" cy="392" rx="7" ry="10" fill="#9f5b61"/>
      <path d="M235 407 Q256 423 278 407" fill="none" stroke="#a9575c" stroke-width="4" stroke-linecap="round"/>
      <path d="M195 385 Q166 393 169 417 Q173 433 193 420 L208 401" fill="url(#pigSkin)" stroke="#a85e64" stroke-width="5"/>
      <path d="M316 385 Q346 393 343 417 Q339 433 319 420 L303 401" fill="url(#pigSkin)" stroke="#a85e64" stroke-width="5"/>
      <path d="M190 419 Q179 440 198 447 Q217 449 220 430" fill="#df857e" stroke="#a85e64" stroke-width="5"/>
      <path d="M303 430 Q306 449 325 447 Q344 440 333 419" fill="#df857e" stroke="#a85e64" stroke-width="5"/>
      <path d="M201 350 Q216 340 229 348 M284 348 Q299 340 311 351" fill="none" stroke="#b96a70" stroke-width="4" stroke-linecap="round"/>
      <path d="M221 334 Q230 323 242 332 M271 332 Q283 323 293 335" fill="none" stroke="#9c555b" stroke-width="4" stroke-linecap="round"/>
    </g>

    <!-- foreground grass accents -->
    <g stroke="#4c965b" stroke-width="4" stroke-linecap="round" opacity=".8">
      <path d="M35 466 l7-22 M45 467 l15-19 M467 469 l-5-25 M477 468 l12-18"/>
      <path d="M72 454 l-3-17 M440 457 l8-20"/>
    </g>
  </svg>`;
}