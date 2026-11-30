async function render(stage) {
  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Chris Martin performing with an acoustic guitar at a concert">
      <defs>
        <linearGradient id="bg" x2="0" y2="1">
          <stop stop-color="#101526"/>
          <stop offset=".56" stop-color="#171725"/>
          <stop offset="1" stop-color="#090b12"/>
        </linearGradient>
        <linearGradient id="beam" x2=".2" y2="1">
          <stop stop-color="#ffe9b2" stop-opacity=".52"/>
          <stop offset="1" stop-color="#ffbd67" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="haze">
          <stop stop-color="#d8996e" stop-opacity=".42"/>
          <stop offset="1" stop-color="#8f4468" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="skin" x2=".75" y2="1">
          <stop stop-color="#f1c09c"/>
          <stop offset=".58" stop-color="#d79b79"/>
          <stop offset="1" stop-color="#9e6255"/>
        </linearGradient>
        <linearGradient id="jacket" x2=".9" y2="1">
          <stop stop-color="#34404b"/>
          <stop offset=".45" stop-color="#171f29"/>
          <stop offset="1" stop-color="#080d15"/>
        </linearGradient>
        <linearGradient id="wood" x2=".8" y2="1">
          <stop stop-color="#e7b878"/>
          <stop offset=".35" stop-color="#b96d39"/>
          <stop offset=".74" stop-color="#85452d"/>
          <stop offset="1" stop-color="#492b25"/>
        </linearGradient>
        <linearGradient id="neck" x2=".1" y2="1">
          <stop stop-color="#d7a56a"/>
          <stop offset=".4" stop-color="#79513c"/>
          <stop offset="1" stop-color="#3d2a26"/>
        </linearGradient>
        <radialGradient id="spot">
          <stop stop-color="#fff7dc" stop-opacity=".95"/>
          <stop offset=".22" stop-color="#ffd88e" stop-opacity=".38"/>
          <stop offset="1" stop-color="#ffc66b" stop-opacity="0"/>
        </radialGradient>
        <filter id="blur"><feGaussianBlur stdDeviation="18"/></filter>
        <filter id="soft"><feGaussianBlur stdDeviation="3"/></filter>
        <filter id="shadow" x="-.4" y="-.4" width="1.8" height="1.8">
          <feGaussianBlur in="SourceAlpha" stdDeviation="5"/>
          <feOffset dy="4"/>
          <feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer>
          <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <pattern id="grain" width="37" height="37" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="7" r=".7" fill="#fff" opacity=".16"/>
          <circle cx="26" cy="21" r=".6" fill="#fff" opacity=".1"/>
          <circle cx="14" cy="32" r=".5" fill="#ffd9a0" opacity=".13"/>
        </pattern>
      </defs>

      <rect width="512" height="512" fill="url(#bg)"/>
      <ellipse cx="271" cy="219" rx="240" ry="180" fill="url(#haze)" filter="url(#blur)"/>
      <path d="M39 0 203 0 269 290 163 293Z" fill="url(#beam)" opacity=".7"/>
      <path d="M384 0 472 0 341 304 273 299Z" fill="url(#beam)" opacity=".42"/>
      <ellipse cx="265" cy="180" rx="210" ry="145" fill="url(#spot)"/>
      <g opacity=".83">
        <circle cx="69" cy="72" r="5" fill="#fff2c7"/>
        <circle cx="69" cy="72" r="22" fill="#ffcf79" opacity=".25" filter="url(#soft)"/>
        <circle cx="440" cy="82" r="6" fill="#fff1cc"/>
        <circle cx="440" cy="82" r="24" fill="#ff9c67" opacity=".28" filter="url(#soft)"/>
        <circle cx="365" cy="48" r="4" fill="#e5dfff"/>
        <circle cx="157" cy="42" r="4" fill="#fff4da"/>
      </g>
      <path d="M0 340 Q78 320 150 346T290 339T512 344V512H0Z" fill="#11131b"/>
      <g fill="#090b11" opacity=".92">
        <path d="M0 399q12-26 24 0v-24q13-23 25 0v22q12-32 24 0v-18q15-29 28 0v28H0z"/>
        <path d="M380 411q10-25 22 0v-24q13-25 25 0v27q13-35 26 0v-20q15-28 28 0v37h-101z"/>
        <path d="M110 428q13-34 27 0v-25q12-25 25 0v34h-52z"/>
      </g>
      <g fill="#d9a970" opacity=".55">
        <circle cx="28" cy="384" r="2"/><circle cx="52" cy="371" r="2.3"/>
        <circle cx="96" cy="387" r="2"/><circle cx="429" cy="382" r="2.2"/>
        <circle cx="471" cy="393" r="2.5"/><circle cx="398" cy="365" r="2"/>
      </g>

      <!-- Drummer and kit, softened by stage haze -->
      <g opacity=".72">
        <path d="M67 236q14-23 29 0l8 45H61z" fill="#21252d"/>
        <ellipse cx="82" cy="216" rx="14" ry="17" fill="#bd886e"/>
        <path d="M68 212q1-20 17-20 16 2 15 18l-8-8-23 7z" fill="#19191b"/>
        <path d="M94 246l30 21M71 249l-22 18" stroke="#c69a78" stroke-width="5" stroke-linecap="round"/>
        <path d="M35 274h99v13H35z" fill="#79604d"/>
        <ellipse cx="82" cy="302" rx="41" ry="28" fill="#8a3029" stroke="#d1a66f" stroke-width="3"/>
        <ellipse cx="82" cy="302" rx="30" ry="20" fill="#171a20" stroke="#d6b47f" stroke-width="2"/>
        <path d="M45 282v52M120 282v52M40 334h90" stroke="#a88b68" stroke-width="3"/>
        <ellipse cx="42" cy="267" rx="24" ry="5" fill="#b5a47b"/>
        <path d="M20 267v40M64 267v40" stroke="#9c8868" stroke-width="2"/>
        <ellipse cx="126" cy="250" rx="23" ry="5" fill="#a99a79"/>
        <path d="M104 250v46M148 250v46" stroke="#95826a" stroke-width="2"/>
      </g>

      <!-- Microphone stand -->
      <path d="M196 175v273M196 448l-28 40M196 448l27 40" stroke="#171b20" stroke-width="4"/>
      <path d="M187 159q0-9 11-9h20q5 0 5 5v8h-36z" fill="#252a2f" stroke="#a6a49b" stroke-width="1.5"/>
      <path d="M188 159h34" stroke="#d8d4c8" stroke-width="2"/>
      <path d="M196 172l-5 8" stroke="#77736f" stroke-width="2"/>

      <!-- Singer's silhouette and clothing -->
      <g filter="url(#shadow)">
        <path d="M242 215q19-19 46-18 32 0 51 22l20 89-17 107-111 9-19-101z" fill="url(#jacket)"/>
        <path d="M249 215l28 20 17 54-26-8-23-35z" fill="#3d4851"/>
        <path d="M316 216l-24 20-15 48 24-8 27-37z" fill="#242e38"/>
        <path d="M271 224l17 18 17-19-7 46-13 19-15-21z" fill="#d9d5c9"/>
        <path d="M281 242l10 7-6 20-9-16z" fill="#8f4d42"/>
        <path d="M247 228q-18 11-32 26l-18-75q-1-10 8-12 9-1 13 9l27 45z" fill="url(#skin)"/>
        <path d="M205 181q-6-15-13-11-7 4-3 14l15 29 12-6z" fill="url(#skin)"/>
        <path d="M320 224q23 16 38 45l-12 17q-18-13-39-30l-9-20z" fill="url(#skin)"/>
        <path d="M347 270q8-8 15-3l14 11-6 11q-12 4-22-3l-8-7z" fill="url(#skin)"/>

        <!-- Neck and face -->
        <path d="M270 186l3 35q12 17 31 0l-3-42z" fill="url(#skin)"/>
        <path d="M251 139q3-36 39-39 34 2 40 37l-5 35q-7 27-28 34-21-3-36-24-12-18-10-43z" fill="url(#skin)"/>
        <path d="M250 145q-8-33 13-50 19-17 48-8 24 8 28 31l-12 14-7-20q-22 10-47 3l-15 32z" fill="#43332f"/>
        <path d="M251 117q10-28 37-32 29-3 43 20-23-12-47-5-18 6-33 17z" fill="#5b4034"/>
        <path d="M256 132q9-7 18-2" fill="none" stroke="#573a34" stroke-width="4" stroke-linecap="round"/>
        <path d="M300 129q10-5 18 2" fill="none" stroke="#573a34" stroke-width="4" stroke-linecap="round"/>
        <path d="M260 141q7-5 13 0" stroke="#252225" stroke-width="3" stroke-linecap="round"/>
        <path d="M302 141q7-5 13 0" stroke="#252225" stroke-width="3" stroke-linecap="round"/>
        <circle cx="267" cy="142" r="1.7" fill="#191719"/><circle cx="309" cy="142" r="1.7" fill="#191719"/>
        <path d="M289 140l-5 20q4 4 10 1" fill="none" stroke="#a96e5e" stroke-width="2" stroke-linecap="round"/>
        <path d="M275 169q13 11 28 0l-4 12q-12 10-22-1z" fill="#572a2b"/>
        <path d="M279 170q10 5 22 0" stroke="#f0d6c3" stroke-width="3" stroke-linecap="round"/>
        <path d="M253 155q-4 20 10 34M321 151q2 16-7 28" fill="none" stroke="#f5c7a4" stroke-width="3" opacity=".5"/>
      </g>

      <!-- Guitar strap -->
      <path d="M303 218L364 362" stroke="#9c7044" stroke-width="10" opacity=".9"/>
      <path d="M303 218L364 362" stroke="#d1aa70" stroke-width="2" opacity=".6"/>

      <!-- Acoustic guitar -->
      <g filter="url(#shadow)">
        <path d="M324 334q-11-25 8-39 18-13 40 1 14 9 17 27 19 3 23 22 4 19-13 32-2 24-26 32-26 9-45-8-19-17-8-41-10-9 4-26z" fill="url(#wood)" stroke="#e1b77b" stroke-width="3"/>
        <path d="M338 322q20-15 40 2M329 354q-4 20 13 34M390 361q-3 24-27 33" fill="none" stroke="#f2cd8f" stroke-width="2" opacity=".5"/>
        <circle cx="365" cy="355" r="14" fill="#3d2921" stroke="#edc47f" stroke-width="3"/>
        <circle cx="365" cy="355" r="9" fill="#171717"/>
        <path d="M350 344l-6-17M357 341l-2-19M375 343l4-17M382 348l10-12" stroke="#e8c98e" stroke-width="1.2" opacity=".75"/>
        <path d="M365 358L462 273" stroke="url(#neck)" stroke-width="18" stroke-linecap="round"/>
        <path d="M365 358L462 273" stroke="#d4ad76" stroke-width="2" opacity=".6"/>
        <path d="M452 264l19-16 12 13-19 17z" fill="#916542" stroke="#d7b17b" stroke-width="2"/>
        <path d="M464 260l8 8M458 266l8 8M468 254l8 8" stroke="#dbc18e" stroke-width="2"/>
        <path d="M357 349L459 260M361 353L463 264M365 357L467 268M369 361L471 272" stroke="#f4e4c5" stroke-width=".8" opacity=".9"/>
        <path d="M383 341l8 9M399 327l8 9M415 313l8 9M431 299l8 9M446 286l8 9" stroke="#211d1b" stroke-width="2"/>
        <path d="M343 373q17 10 36-1" fill="none" stroke="#eac98e" stroke-width="3" opacity=".7"/>
      </g>

      <!-- Hands on guitar -->
      <path d="M394 299q4-11 13-15l10-7q6-2 7 3l-7 8q13-7 17-4 3 3-4 8l-12 9q-8 7-19 8z" fill="url(#skin)" stroke="#9d6654" stroke-width="1"/>
      <path d="M329 328q-7 4-8 13-1 8 7 13l10 5q7 1 8-5l-6-7q9 5 12 1 2-3-4-8l-10-9z" fill="url(#skin)" stroke="#9d6654" stroke-width="1"/>
      <path d="M323 338l14 10M327 334l15 10" stroke="#f2c5a1" stroke-width="2" stroke-linecap="round"/>

      <!-- Jacket highlights and folds -->
      <path d="M237 253l15 26-7 58M322 259l-8 37 13 40M261 295l8 57M300 286l-4 54" fill="none" stroke="#64717b" stroke-width="2" opacity=".38"/>
      <path d="M256 385q34 13 73-1M251 399q33 10 72-1" fill="none" stroke="#58616a" stroke-width="2" opacity=".35"/>
      <path d="M265 239l14 15-8 10-13-18M306 239l-14 14 10 9 13-19" fill="#202832" stroke="#68737a" stroke-width="1"/>

      <!-- Audience hands and foreground stage silhouettes -->
      <g fill="#080a10">
        <path d="M142 512v-69q1-14 9-15 8 2 7 14l2 23 5-45q2-10 8-8 7 2 5 13l-2 33 7-26q4-8 9-4 5 3 1 13l-9 37v27z"/>
        <path d="M472 512v-71q-1-13-8-14-8 1-7 14l-1 21-7-39q-2-9-8-7-7 2-4 12l5 31-9-23q-4-7-9-3-4 4 0 13l11 37v29z"/>
      </g>
      <rect width="512" height="512" fill="url(#grain)" opacity=".32"/>
      <rect width="512" height="512" fill="none" stroke="#d8b88e" stroke-opacity=".12" stroke-width="2"/>
    </svg>`;
}