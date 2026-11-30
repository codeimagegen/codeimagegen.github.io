async function render(stage) {
  stage.innerHTML = `
    <svg viewBox="0 0 512 512" width="100%" height="100%"
      xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Two purple lions with two guitars">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#100925"/>
          <stop offset=".5" stop-color="#271044"/>
          <stop offset="1" stop-color="#090713"/>
        </linearGradient>
        <radialGradient id="spot" cx=".5" cy="0" r=".82">
          <stop offset="0" stop-color="#dba7ff" stop-opacity=".32"/>
          <stop offset=".65" stop-color="#8f54e8" stop-opacity=".08"/>
          <stop offset="1" stop-color="#000" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="mane1" cx=".45" cy=".35" r=".7">
          <stop offset="0" stop-color="#9e5be0"/>
          <stop offset=".6" stop-color="#602a9f"/>
          <stop offset="1" stop-color="#321251"/>
        </radialGradient>
        <radialGradient id="mane2" cx=".45" cy=".32" r=".72">
          <stop offset="0" stop-color="#b366ea"/>
          <stop offset=".6" stop-color="#7031ad"/>
          <stop offset="1" stop-color="#381454"/>
        </radialGradient>
        <linearGradient id="fur1" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#b77bf0"/>
          <stop offset=".48" stop-color="#8750c4"/>
          <stop offset="1" stop-color="#573083"/>
        </linearGradient>
        <linearGradient id="fur2" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#c98af3"/>
          <stop offset=".5" stop-color="#9557c8"/>
          <stop offset="1" stop-color="#5c347e"/>
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#fff0a5"/>
          <stop offset=".35" stop-color="#e6b647"/>
          <stop offset="1" stop-color="#8c5415"/>
        </linearGradient>
        <linearGradient id="redGuitar" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#ffb03b"/>
          <stop offset=".35" stop-color="#e94a34"/>
          <stop offset=".75" stop-color="#8c153d"/>
          <stop offset="1" stop-color="#460d2a"/>
        </linearGradient>
        <linearGradient id="blueGuitar" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#63efe2"/>
          <stop offset=".35" stop-color="#20a9bd"/>
          <stop offset=".75" stop-color="#246091"/>
          <stop offset="1" stop-color="#18284e"/>
        </linearGradient>
        <linearGradient id="neck" x1="0" y1="0" x2="1" y2="0">
          <stop stop-color="#5b2b1a"/>
          <stop offset=".5" stop-color="#a96032"/>
          <stop offset="1" stop-color="#472013"/>
        </linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="7"/>
          <feOffset dy="8"/>
          <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0"/>
          <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <pattern id="floorLines" width="40" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 20H40" stroke="#b26bff" stroke-opacity=".13"/>
        </pattern>
      </defs>

      <!-- Concert setting -->
      <rect width="512" height="512" fill="url(#bg)"/>
      <rect width="512" height="430" fill="url(#spot)"/>
      <path d="M73 0 176 414H18L42 0Z" fill="#b05dff" opacity=".055"/>
      <path d="M438 0 338 414h157L471 0Z" fill="#d078ff" opacity=".055"/>
      <g fill="#efceff" filter="url(#softGlow)">
        <circle cx="74" cy="72" r="3" opacity=".7"/>
        <circle cx="165" cy="42" r="2" opacity=".55"/>
        <circle cx="272" cy="72" r="2.5" opacity=".65"/>
        <circle cx="427" cy="53" r="3" opacity=".7"/>
        <circle cx="464" cy="127" r="2" opacity=".45"/>
        <circle cx="35" cy="164" r="2" opacity=".5"/>
      </g>
      <ellipse cx="256" cy="461" rx="235" ry="39" fill="#04030a"/>
      <ellipse cx="256" cy="453" rx="226" ry="30" fill="url(#floorLines)"/>

      <!-- Left lion tail -->
      <path d="M105 362C44 352 40 421 81 426c21 3 29-14 20-28"
        fill="none" stroke="#7650a9" stroke-width="18" stroke-linecap="round"/>
      <path d="M87 394c-13-3-25 8-24 21 2 17 27 22 38 4 7-11 0-22-14-25Z"
        fill="#452268"/>

      <!-- Left lion -->
      <g filter="url(#shadow)">
        <ellipse cx="162" cy="363" rx="69" ry="92" fill="url(#fur1)"/>
        <ellipse cx="162" cy="410" rx="57" ry="52" fill="#7543a7"/>
        <ellipse cx="116" cy="438" rx="28" ry="20" fill="#9b68cc"/>
        <ellipse cx="207" cy="438" rx="28" ry="20" fill="#9b68cc"/>
        <path d="M94 216c-27-15-38 20-17 40l31-13Z" fill="#663293"/>
        <path d="M230 216c27-15 38 20 17 40l-31-13Z" fill="#663293"/>
        <path d="M91 221c-11-5-15 10-5 20l16-7Z" fill="#d59aeb"/>
        <path d="M233 221c11-5 15 10 5 20l-16-7Z" fill="#d59aeb"/>

        <!-- mane silhouette -->
        <path d="M161 177c16-12 31 1 36 14 19-8 34 6 34 23 20 1 30 20 22 36
          17 11 17 35 2 46 10 18-2 38-21 40-2 19-22 30-39 22
          -11 16-34 17-46 2-17 11-39 1-41-18-20 3-34-15-28-33
          -18-8-23-31-8-44-12-15-4-36 14-41-4-19 13-36 31-34
          6-18 27-25 42-13 10-14 29-14 41 0Z" fill="url(#mane1)"/>

        <!-- face -->
        <ellipse cx="162" cy="267" rx="61" ry="70" fill="url(#fur1)"/>
        <path d="M111 256c12-24 29-39 51-43 23 5 41 19 52 43-10-12-25-20-42-22
          -7 10-13 10-20 0-17 2-31 10-41 22Z" fill="#c294ed" opacity=".38"/>
        <path d="M124 254q15-13 30 1-15 12-30-1Z" fill="#24152f"/>
        <path d="M170 255q15-14 31-1-15 13-31 1Z" fill="#24152f"/>
        <ellipse cx="141" cy="253" rx="4" ry="6" fill="#efcf56"/>
        <ellipse cx="185" cy="253" rx="4" ry="6" fill="#efcf56"/>
        <circle cx="142" cy="251" r="1.6" fill="#fff"/>
        <circle cx="186" cy="251" r="1.6" fill="#fff"/>
        <path d="M120 239q18-14 35-3M169 236q18-11 35 3" fill="none"
          stroke="#49216b" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="162" cy="291" rx="38" ry="29" fill="#d8a7df"/>
        <ellipse cx="162" cy="280" rx="14" ry="10" fill="#321634"/>
        <path d="M162 289v9m0 0q-13 12-25 1m25-1q13 12 25 1"
          fill="none" stroke="#54234f" stroke-width="3" stroke-linecap="round"/>
        <path d="M143 307q19 13 38 0" fill="none" stroke="#7a3767" stroke-width="2"/>
        <g stroke="#eac9f1" stroke-width="1.4" opacity=".7">
          <path d="M131 288 98 281M131 295 95 297M192 288l34-8M191 295l36 3"/>
        </g>
      </g>

      <!-- Right lion tail -->
      <path d="M407 363c60-33 78 29 46 52-16 12-35 5-37-13"
        fill="none" stroke="#8052a8" stroke-width="18" stroke-linecap="round"/>
      <path d="M431 390c14-6 28 2 30 15 3 17-19 28-34 14-9-9-8-22 4-29Z"
        fill="#4d2866"/>

      <!-- Right lion -->
      <g filter="url(#shadow)">
        <ellipse cx="352" cy="361" rx="70" ry="94" fill="url(#fur2)"/>
        <ellipse cx="352" cy="412" rx="58" ry="52" fill="#8050a9"/>
        <ellipse cx="306" cy="439" rx="29" ry="20" fill="#ab77cf"/>
        <ellipse cx="398" cy="439" rx="29" ry="20" fill="#ab77cf"/>
        <path d="M283 214c-27-15-38 20-17 40l31-13Z" fill="#71399a"/>
        <path d="M420 214c27-15 38 20 17 40l-31-13Z" fill="#71399a"/>
        <path d="M280 219c-11-5-15 10-5 20l16-7Z" fill="#dc9dec"/>
        <path d="M423 219c11-5 15 10 5 20l-16-7Z" fill="#dc9dec"/>

        <path d="M351 174c16-11 32 1 37 15 18-9 34 5 35 22 20 1 30 20 22 37
          17 11 17 34 2 46 10 18-2 38-21 40-3 19-22 30-39 22
          -12 16-34 17-47 2-16 11-38 1-41-18-20 3-34-15-28-34
          -18-7-23-30-8-43-11-16-4-36 14-41-4-19 13-36 31-34
          7-18 27-25 42-13 10-14 29-14 41 0Z" fill="url(#mane2)"/>

        <ellipse cx="352" cy="265" rx="61" ry="70" fill="url(#fur2)"/>
        <path d="M301 254c13-24 29-39 51-43 23 5 41 19 52 43-10-12-25-20-42-22
          -7 10-13 10-20 0-17 2-31 10-41 22Z" fill="#d2a4ee" opacity=".4"/>
        <path d="M314 252q15-13 30 1-15 12-30-1Z" fill="#251630"/>
        <path d="M360 253q15-14 31-1-15 13-31 1Z" fill="#251630"/>
        <ellipse cx="331" cy="251" rx="4" ry="6" fill="#efcf56"/>
        <ellipse cx="375" cy="251" rx="4" ry="6" fill="#efcf56"/>
        <circle cx="332" cy="249" r="1.6" fill="#fff"/>
        <circle cx="376" cy="249" r="1.6" fill="#fff"/>
        <path d="M310 237q18-14 35-3M359 234q18-11 35 3" fill="none"
          stroke="#54246e" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="352" cy="289" rx="38" ry="29" fill="#dfadde"/>
        <ellipse cx="352" cy="278" rx="14" ry="10" fill="#321634"/>
        <path d="M352 287v9m0 0q-13 12-25 1m25-1q13 12 25 1"
          fill="none" stroke="#54234f" stroke-width="3" stroke-linecap="round"/>
        <path d="M333 305q19 13 38 0" fill="none" stroke="#7a3767" stroke-width="2"/>
        <g stroke="#efd0f1" stroke-width="1.4" opacity=".7">
          <path d="M321 286 287 279M321 293l-36 2M382 286l34-8M381 293l36 3"/>
        </g>
      </g>

      <!-- Left guitar, angled across lion -->
      <g transform="rotate(-15 168 357)" filter="url(#shadow)">
        <rect x="178" y="149" width="18" height="209" rx="6" fill="url(#neck)"/>
        <rect x="181" y="157" width="12" height="197" fill="#33211e"/>
        <g stroke="#dcb66e" stroke-width="2">
          <path d="M181 181h12M181 205h12M181 229h12M181 253h12M181 277h12M181 301h12M181 325h12"/>
        </g>
        <path d="M174 153q13-23 27 0l-2 25h-27Z" fill="#6d241d" stroke="#da7e42" stroke-width="2"/>
        <g fill="url(#gold)">
          <circle cx="175" cy="158" r="4"/><circle cx="200" cy="158" r="4"/>
          <circle cx="174" cy="170" r="4"/><circle cx="200" cy="170" r="4"/>
        </g>
        <path d="M186 323c-23-22-56-8-55 21-29 17-25 63 8 77 20 32 69 27 81-9
          28-18 20-61-10-69 2-25-9-35-24-20Z"
          fill="url(#redGuitar)" stroke="#ffb85c" stroke-width="3"/>
        <path d="M186 330c-14-9-31-1-30 16-18 11-17 42 4 51 13 18 39 14 47-7
          17-12 11-36-8-40 1-13-4-20-13-20Z" fill="#4e0f2d" opacity=".3"/>
        <circle cx="186" cy="363" r="18" fill="#1c101b" stroke="#f1be68" stroke-width="4"/>
        <circle cx="186" cy="363" r="10" fill="#07060a"/>
        <rect x="169" y="395" width="35" height="8" rx="3" fill="#3b1d18"/>
        <g stroke="#f8e2b0" stroke-width=".9">
          <path d="M184 153v245M187 153v245M190 153v245"/>
        </g>
        <path d="M143 352q18-12 36 0" fill="none" stroke="#ffca72" stroke-width="3" opacity=".8"/>
      </g>

      <!-- Left paws gripping guitar -->
      <g fill="#a66fd2" stroke="#63318c" stroke-width="2">
        <ellipse cx="184" cy="334" rx="22" ry="17" transform="rotate(-18 184 334)"/>
        <ellipse cx="142" cy="376" rx="24" ry="18" transform="rotate(-10 142 376)"/>
      </g>
      <g stroke="#61307f" stroke-width="2" fill="none">
        <path d="M173 330q10 8 20 1M131 372q11 9 23 1"/>
      </g>

      <!-- Right guitar -->
      <g transform="rotate(14 342 356)" filter="url(#shadow)">
        <rect x="316" y="151" width="18" height="208" rx="6" fill="url(#neck)"/>
        <rect x="319" y="158" width="12" height="198" fill="#282126"/>
        <g stroke="#dcb66e" stroke-width="2">
          <path d="M319 182h12M319 206h12M319 230h12M319 254h12M319 278h12M319 302h12M319 326h12"/>
        </g>
        <path d="M312 154q13-23 27 0l-2 25h-27Z" fill="#153f55" stroke="#69d5cf" stroke-width="2"/>
        <g fill="url(#gold)">
          <circle cx="313" cy="159" r="4"/><circle cx="338" cy="159" r="4"/>
          <circle cx="312" cy="171" r="4"/><circle cx="338" cy="171" r="4"/>
        </g>
        <path d="M324 324c-23-22-56-8-55 21-29 17-25 63 8 77 20 32 69 27 81-9
          28-18 20-61-10-69 2-25-9-35-24-20Z"
          fill="url(#blueGuitar)" stroke="#75f2e2" stroke-width="3"/>
        <path d="M324 331c-14-9-31-1-30 16-18 11-17 42 4 51 13 18 39 14 47-7
          17-12 11-36-8-40 1-13-4-20-13-20Z" fill="#10274b" opacity=".35"/>
        <circle cx="324" cy="364" r="18" fill="#101721" stroke="#d9c873" stroke-width="4"/>
        <circle cx="324" cy="364" r="10" fill="#05080d"/>
        <rect x="307" y="396" width="35" height="8" rx="3" fill="#302018"/>
        <g stroke="#f8e2b0" stroke-width=".9">
          <path d="M322 154v245M325 154v245M328 154v245"/>
        </g>
        <path d="M281 353q18-12 36 0" fill="none" stroke="#a0fff2" stroke-width="3" opacity=".8"/>
      </g>

      <!-- Right paws gripping guitar -->
      <g fill="#b17bd3" stroke="#703d91" stroke-width="2">
        <ellipse cx="328" cy="333" rx="22" ry="17" transform="rotate(17 328 333)"/>
        <ellipse cx="370" cy="376" rx="24" ry="18" transform="rotate(10 370 376)"/>
      </g>
      <g stroke="#6d3b86" stroke-width="2" fill="none">
        <path d="M317 330q10 8 20 1M359 372q11 9 23 1"/>
      </g>

      <!-- Foreground shine and shadows -->
      <ellipse cx="157" cy="463" rx="89" ry="15" fill="#8c45cb" opacity=".12"/>
      <ellipse cx="355" cy="463" rx="89" ry="15" fill="#8c45cb" opacity=".12"/>
      <path d="M40 474q216 15 432 0" fill="none" stroke="#c17aff" stroke-opacity=".18"/>
    </svg>
  `;

  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    background: "#0b0717"
  });
}