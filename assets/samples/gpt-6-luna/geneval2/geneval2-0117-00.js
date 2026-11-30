async function render(stage) {
  stage.replaceChildren();

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "A lion leaping over a sparkling dog");
  svg.style.display = "block";
  svg.style.width = "100%";
  svg.style.height = "100%";

  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#b8d8df"/>
        <stop offset=".58" stop-color="#f6dfb7"/>
        <stop offset="1" stop-color="#f2c98e"/>
      </linearGradient>
      <linearGradient id="lionBody" x1="0" y1="0" x2=".8" y2="1">
        <stop stop-color="#e8b75e"/>
        <stop offset=".55" stop-color="#c98737"/>
        <stop offset="1" stop-color="#a95f28"/>
      </linearGradient>
      <radialGradient id="mane" cx=".38" cy=".3" r=".8">
        <stop stop-color="#c77a27"/>
        <stop offset=".55" stop-color="#8d451e"/>
        <stop offset="1" stop-color="#5c2c19"/>
      </radialGradient>
      <linearGradient id="maneLight" x2=".8" y2="1">
        <stop stop-color="#e39a3c"/>
        <stop offset="1" stop-color="#9c4e1d"/>
      </linearGradient>
      <linearGradient id="cream" x2="0" y2="1">
        <stop stop-color="#fff0c8"/>
        <stop offset="1" stop-color="#d9a967"/>
      </linearGradient>
      <linearGradient id="dogCoat" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#fff5d9"/>
        <stop offset=".55" stop-color="#dfb979"/>
        <stop offset="1" stop-color="#b67b45"/>
      </linearGradient>
      <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
      <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="3" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="414" cy="91" r="39" fill="#fff4cc" opacity=".68"/>
    <circle cx="414" cy="91" r="53" fill="#fff2c8" opacity=".17"/>
    <path d="M0 253 Q89 202 178 246 T350 237 T512 217 V385 H0Z" fill="#b4bd85" opacity=".55"/>
    <path d="M0 294 Q92 251 184 284 T370 271 T512 278 V420 H0Z" fill="#8caa72" opacity=".72"/>
    <path d="M0 351 Q103 321 211 345 T420 327 T512 338 V512 H0Z" fill="#748d5d"/>
    <path d="M0 390 Q128 366 245 388 T512 372 V512 H0Z" fill="#60794e"/>
    <ellipse cx="250" cy="431" rx="167" ry="18" fill="#334631" opacity=".24" filter="url(#softShadow)"/>

    <!-- distant grasses -->
    <g fill="none" stroke="#637b4b" stroke-width="2" opacity=".65">
      <path d="M22 385q-8-28-15-34m15 34q3-23 14-31m-14 31q-4-16-16-20"/>
      <path d="M469 376q-4-25-16-33m16 33q8-24 22-27m-22 27q0-18-13-23"/>
      <path d="M77 366q-3-18-12-24m12 24q6-19 17-23"/>
      <path d="M435 358q-2-17-11-24m11 24q7-18 17-20"/>
    </g>

    <!-- lion's flying shadow -->
    <ellipse cx="224" cy="303" rx="120" ry="12" fill="#4c553b" opacity=".16" filter="url(#softShadow)"/>

    <!-- tail -->
    <path d="M176 193 C139 188 117 158 88 165 C67 170 66 190 79 197
             C91 204 102 194 97 185" fill="none" stroke="#b97835" stroke-width="11" stroke-linecap="round"/>
    <path d="M81 166 Q61 161 54 176 Q59 193 77 198 Q89 190 81 166Z" fill="#4b291d"/>
    <path d="M67 174q9 4 12 14" fill="none" stroke="#744027" stroke-width="3"/>

    <!-- rear legs -->
    <path d="M177 190 C151 190 139 206 124 221 L94 231 Q83 235 88 246
             Q93 254 104 250 L143 240 Q162 235 182 218Z"
          fill="url(#lionBody)" stroke="#8b5428" stroke-width="2"/>
    <path d="M99 229 Q86 227 79 236 Q77 243 87 249 L108 249 Q116 243 109 235Z"
          fill="#8d552c"/>
    <path d="M190 197 C169 210 159 226 147 243 L132 266 Q127 275 137 280
             Q146 283 153 274 L177 251 Q194 235 205 218Z"
          fill="#c98739" stroke="#8b5428" stroke-width="2"/>
    <path d="M138 262 Q126 265 123 276 Q126 285 138 285 L155 278 Q160 269 151 264Z"
          fill="#8d552c"/>

    <!-- airborne body -->
    <path d="M157 164
             C177 145 207 142 232 151
             C251 157 272 162 291 163
             C304 165 310 180 300 195
             C287 216 256 230 225 229
             C198 228 174 218 154 204
             C142 195 145 176 157 164Z"
          fill="url(#lionBody)" stroke="#885126" stroke-width="2"/>
    <path d="M169 168 C191 156 215 157 237 166 C218 175 210 190 207 212
             C190 210 173 201 161 190Z" fill="#f0c875" opacity=".63"/>
    <path d="M206 222 Q224 229 242 222" fill="none" stroke="#8f5429" stroke-width="2" opacity=".65"/>
    <g fill="none" stroke="#f0c779" stroke-width="2" opacity=".45">
      <path d="M174 177q13 8 23 7"/>
      <path d="M180 190q12 8 22 9"/>
      <path d="M235 169q17 6 28 4"/>
      <path d="M230 218q14-2 25-10"/>
    </g>

    <!-- extended forelegs -->
    <path d="M274 166 C291 151 306 132 319 116
             Q330 104 340 111 Q347 118 339 129
             L315 158 Q303 176 291 190Z"
          fill="url(#lionBody)" stroke="#895126" stroke-width="2"/>
    <path d="M333 112 Q346 104 356 112 L365 123 Q365 131 354 132
             L337 128 Q329 121 333 112Z" fill="#c38437" stroke="#895126" stroke-width="2"/>
    <path d="M283 180 C301 187 315 199 327 212
             L344 228 Q351 237 342 244 Q334 249 326 241
             L302 224 Q285 212 273 201Z"
          fill="#d79a46" stroke="#895126" stroke-width="2"/>
    <path d="M337 228 Q350 226 357 235 Q359 244 348 248 L332 245 Q325 238 330 232Z"
          fill="#8f552b"/>
    <path d="M350 116l7 7m-11-2 7 7" stroke="#f3d08b" stroke-width="2" stroke-linecap="round"/>

    <!-- mane silhouette -->
    <path d="M287 114
      Q296 94 313 96 Q320 78 338 88 Q351 76 364 91
      Q384 88 389 107 Q407 117 398 135 Q414 149 400 165
      Q408 184 391 194 Q390 214 370 216 Q360 233 343 224
      Q327 238 312 222 Q294 227 286 209 Q267 204 272 185
      Q258 171 270 154 Q260 137 276 126 Q273 116 287 114Z"
      fill="url(#mane)" stroke="#5b301b" stroke-width="3"/>
    <!-- mane locks -->
    <g fill="none" stroke="#d58a37" stroke-width="4" stroke-linecap="round" opacity=".72">
      <path d="M286 122q12 6 21 1"/>
      <path d="M278 143q12 8 24 5"/>
      <path d="M277 168q13 6 25 1"/>
      <path d="M285 191q12 3 23-5"/>
      <path d="M303 207q11-3 17-13"/>
      <path d="M306 106q10 8 19 5"/>
      <path d="M331 96q7 10 15 13"/>
      <path d="M359 101q-1 13-9 19"/>
      <path d="M383 120q-10 8-18 7"/>
      <path d="M391 151q-13 4-20-2"/>
      <path d="M389 179q-11-7-19-14"/>
      <path d="M369 207q-3-12-12-18"/>
      <path d="M339 218q2-12-5-19"/>
    </g>
    <g fill="none" stroke="#4f2919" stroke-width="3" stroke-linecap="round" opacity=".8">
      <path d="M296 107l-7 10"/>
      <path d="M275 133l9 4"/>
      <path d="M273 178l10-1"/>
      <path d="M294 211l7-9"/>
      <path d="M380 101l-3 11"/>
      <path d="M402 151l-11 2"/>
      <path d="M383 199l-9-8"/>
      <path d="M350 226l-2-12"/>
    </g>

    <!-- face -->
    <path d="M307 125 Q320 104 344 108 Q365 111 375 132
             Q379 151 369 169 Q358 190 339 192
             Q320 188 310 171 Q301 151 307 125Z"
          fill="url(#cream)" stroke="#713c20" stroke-width="2"/>
    <path d="M306 125 Q313 112 327 110 Q324 126 315 137Z" fill="#4e291d"/>
    <path d="M360 112 Q374 119 377 136 Q366 135 358 128Z" fill="#4e291d"/>
    <path d="M316 143 Q324 135 333 142 Q330 150 322 151Z" fill="#4d321e"/>
    <path d="M345 140 Q354 134 361 142 Q359 150 350 150Z" fill="#4d321e"/>
    <circle cx="326" cy="144" r="2.3" fill="#f7dc9a"/>
    <circle cx="354" cy="142" r="2.3" fill="#f7dc9a"/>
    <path d="M333 156 Q340 149 348 156 Q346 165 339 166 Q333 164 333 156Z" fill="#493027"/>
    <path d="M339 164 Q335 173 326 173 M340 164 Q346 173 355 170"
          fill="none" stroke="#71442b" stroke-width="2" stroke-linecap="round"/>
    <path d="M318 157q-8 1-13-3m13 8q-9 4-13 1m51-7q8 0 12-5m-13 12q8 3 12 0"
          fill="none" stroke="#8d6849" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M320 118q10-6 18-2m9-2q9 0 14 6"
          fill="none" stroke="#f6d99b" stroke-width="3" stroke-linecap="round"/>

    <!-- dog on the ground -->
    <ellipse cx="252" cy="408" rx="47" ry="8" fill="#374833" opacity=".28"/>
    <path d="M229 367 C226 353 232 342 244 340
             C257 337 274 344 278 357 L282 389
             Q281 398 272 399 L267 378 L249 379 L246 398
             Q237 402 232 395Z"
          fill="url(#dogCoat)" stroke="#94673e" stroke-width="2"/>
    <path d="M238 352 Q223 349 219 364 Q217 376 229 378 L239 367Z"
          fill="#9b5d39" stroke="#78482f" stroke-width="2"/>
    <path d="M266 350 Q278 345 283 357 Q287 370 277 375 L269 365Z"
          fill="#a66a40" stroke="#78482f" stroke-width="2"/>
    <path d="M232 345 Q235 330 250 329 Q266 329 273 344
             Q278 358 270 369 Q261 380 247 375 Q231 370 232 345Z"
          fill="url(#dogCoat)" stroke="#94673e" stroke-width="2"/>
    <path d="M236 341 Q226 329 231 320 Q244 321 248 337Z" fill="#875034" stroke="#71432c" stroke-width="2"/>
    <path d="M260 337 Q266 320 279 322 Q282 337 269 346Z" fill="#875034" stroke="#71432c" stroke-width="2"/>
    <path d="M235 349 Q241 345 246 350 Q246 355 240 356Z" fill="#49382c"/>
    <path d="M258 350 Q264 345 268 350 Q268 355 262 356Z" fill="#49382c"/>
    <circle cx="243" cy="350" r="1.7" fill="#fff0cb"/>
    <circle cx="264" cy="350" r="1.7" fill="#fff0cb"/>
    <ellipse cx="253" cy="361" rx="6" ry="4" fill="#49352d"/>
    <path d="M253 365q-2 7-9 6m9-6q3 7 9 5" fill="none" stroke="#704d37" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M231 373 Q248 383 274 374 L274 382 Q253 392 231 381Z" fill="#6f8b70"/>
    <path d="M250 382l5 7 5-7" fill="#e5c35d" stroke="#7d6835" stroke-width="1"/>
    <path d="M239 392l-1 9m29-10 2 9" stroke="#95633d" stroke-width="3" stroke-linecap="round"/>

    <!-- sparkling light around the dog -->
    <g fill="#fff8ce" stroke="#fff8ce" filter="url(#glow)">
      <path d="M193 355 l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/>
      <path d="M296 343 l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5Z"/>
      <path d="M207 391 l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>
      <path d="M288 391 l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>
      <path d="M249 310 l2.5 8 8 2.5-8 2.5-2.5 8-2.5-8-8-2.5 8-2.5Z"/>
    </g>
    <g fill="none" stroke="#fff2b6" stroke-width="1.6" opacity=".9">
      <path d="M183 333v10m-5-5h10"/>
      <path d="M312 372v9m-4.5-4.5h9"/>
      <path d="M222 315v7m-3.5-3.5h7"/>
      <path d="M276 316v6m-3-3h6"/>
      <path d="M184 383v6m-3-3h6"/>
    </g>

    <!-- foreground blades -->
    <g fill="none" stroke="#9db16c" stroke-width="2" stroke-linecap="round">
      <path d="M40 438q5-22 1-35m-1 35q12-20 18-22m-18 22q-10-13-19-15"/>
      <path d="M453 430q-2-22 5-34m-5 34q-11-17-19-20m19 20q11-13 19-14"/>
      <path d="M102 450q1-15 9-24m-9 24q-8-13-16-15"/>
      <path d="M399 446q-4-16-11-23m11 23q8-14 17-17"/>
    </g>
  `;

  stage.appendChild(svg);
}