async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    position: "relative",
    background: "#bde6f4"
  });

  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"
       role="img" aria-label="A cheerful woman in front of a yellow house holding BUY and RENT signs">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#a9ddf2"/>
        <stop offset=".72" stop-color="#eaf5ec"/>
        <stop offset="1" stop-color="#f8e4b4"/>
      </linearGradient>
      <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#83b95e"/>
        <stop offset="1" stop-color="#3f7138"/>
      </linearGradient>
      <linearGradient id="siding" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe895"/>
        <stop offset=".5" stop-color="#efc95b"/>
        <stop offset="1" stop-color="#dca83d"/>
      </linearGradient>
      <linearGradient id="roof" x1="0" y1="0" x2=".8" y2="1">
        <stop offset="0" stop-color="#665551"/>
        <stop offset=".52" stop-color="#413b3c"/>
        <stop offset="1" stop-color="#28292b"/>
      </linearGradient>
      <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f6c5a1"/>
        <stop offset=".54" stop-color="#dc956d"/>
        <stop offset="1" stop-color="#b9684e"/>
      </linearGradient>
      <linearGradient id="skinLight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffd5b4"/>
        <stop offset="1" stop-color="#d98e69"/>
      </linearGradient>
      <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#5a3024"/>
        <stop offset=".5" stop-color="#2a1717"/>
        <stop offset="1" stop-color="#130d10"/>
      </linearGradient>
      <linearGradient id="blazer" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#217f86"/>
        <stop offset=".52" stop-color="#12656f"/>
        <stop offset="1" stop-color="#08424f"/>
      </linearGradient>
      <linearGradient id="jeans" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#314d6a"/>
        <stop offset="1" stop-color="#17283d"/>
      </linearGradient>
      <linearGradient id="board" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="1" stop-color="#e9edf0"/>
      </linearGradient>
      <radialGradient id="faceGlow" cx=".38" cy=".25" r=".8">
        <stop offset="0" stop-color="#ffe0c2"/>
        <stop offset=".72" stop-color="#e4a078"/>
        <stop offset="1" stop-color="#bb7056"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#17261e" flood-opacity=".35"/>
      </filter>
      <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
        <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#17221c" flood-opacity=".35"/>
      </filter>
      <filter id="blur">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
      <clipPath id="houseClip">
        <path d="M61 182L255 61l198 120v181H61z"/>
      </clipPath>
    </defs>

    <!-- Atmosphere -->
    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="431" cy="69" r="46" fill="#fff6c7" opacity=".45" filter="url(#blur)"/>
    <g fill="#fff" opacity=".5">
      <ellipse cx="81" cy="70" rx="53" ry="15"/>
      <ellipse cx="125" cy="64" rx="37" ry="20"/>
      <ellipse cx="39" cy="65" rx="29" ry="13"/>
    </g>

    <!-- Distant trees -->
    <g opacity=".76" filter="url(#softShadow)">
      <rect x="17" y="143" width="8" height="136" fill="#65503a"/>
      <circle cx="23" cy="130" r="51" fill="#4c7e48"/>
      <circle cx="3" cy="158" r="39" fill="#5d9451"/>
      <circle cx="50" cy="161" r="36" fill="#3d733e"/>
      <rect x="480" y="130" width="9" height="147" fill="#62503e"/>
      <circle cx="486" cy="115" r="47" fill="#527f49"/>
      <circle cx="466" cy="145" r="37" fill="#679a55"/>
      <circle cx="508" cy="151" r="43" fill="#3f7240"/>
    </g>

    <!-- House -->
    <g filter="url(#shadow)">
      <path d="M46 190L254 50l213 138-18 25L254 91 63 214z" fill="url(#roof)"/>
      <path d="M79 177L254 70l178 108v192H79z" fill="url(#siding)"/>
      <g clip-path="url(#houseClip)" opacity=".28" stroke="#9b762f" stroke-width="2">
        <path d="M55 195H459M55 210H459M55 225H459M55 240H459M55 255H459M55 270H459M55 285H459M55 300H459M55 315H459M55 330H459M55 345H459"/>
      </g>

      <!-- Porch roof -->
      <path d="M95 266h324l17 24H78z" fill="#fff8dd"/>
      <path d="M78 290h358v11H78z" fill="#d6b96b"/>
      <rect x="94" y="298" width="16" height="72" fill="#f7edd2"/>
      <rect x="402" y="298" width="16" height="72" fill="#f7edd2"/>
      <path d="M89 367h340v14H89z" fill="#bfa06b"/>

      <!-- Upper window -->
      <rect x="219" y="118" width="74" height="81" rx="2" fill="#f5f0dd" stroke="#fff8e9" stroke-width="7"/>
      <rect x="228" y="127" width="56" height="63" fill="#7ca5b0"/>
      <path d="M256 127v63M228 158h56" stroke="#f7f0dc" stroke-width="4"/>
      <path d="M231 132c17 7 33 5 50-2" stroke="#bfe0e4" stroke-width="3" opacity=".5"/>

      <!-- Lower windows -->
      <g>
        <rect x="111" y="218" width="72" height="66" fill="#fbf3dc" stroke="#fff9e9" stroke-width="7"/>
        <rect x="120" y="227" width="54" height="48" fill="#749ba3"/>
        <path d="M147 227v48M120 251h54" stroke="#f7f0da" stroke-width="4"/>
        <path d="M123 232l45-2" stroke="#d8f0ef" stroke-width="3" opacity=".65"/>
      </g>
      <g>
        <rect x="329" y="218" width="72" height="66" fill="#fbf3dc" stroke="#fff9e9" stroke-width="7"/>
        <rect x="338" y="227" width="54" height="48" fill="#759ca4"/>
        <path d="M365 227v48M338 251h54" stroke="#f7f0da" stroke-width="4"/>
        <path d="M341 232l45-2" stroke="#d8f0ef" stroke-width="3" opacity=".65"/>
      </g>

      <!-- Door -->
      <rect x="220" y="247" width="75" height="123" rx="2" fill="#763e34" stroke="#f5e6c9" stroke-width="8"/>
      <rect x="232" y="260" width="51" height="42" fill="#81a6ad" stroke="#562d29" stroke-width="3"/>
      <path d="M257.5 260v42" stroke="#f0dfc3" stroke-width="3"/>
      <rect x="233" y="313" width="49" height="43" rx="2" fill="#864a3c" stroke="#66342e" stroke-width="2"/>
      <circle cx="276" cy="332" r="4" fill="#e5bc5e"/>
      <path d="M215 370h87v11h-87z" fill="#aa8a63"/>
    </g>

    <!-- Lawn and walk -->
    <path d="M0 350C113 323 181 352 260 341c100-14 176-7 252 15v156H0z" fill="url(#lawn)"/>
    <path d="M232 365h59l95 147H132z" fill="#c6b9a0"/>
    <path d="M242 365h39l61 147H177z" fill="#ddd1b8" opacity=".8"/>

    <!-- Bushes -->
    <g filter="url(#softShadow)">
      <g fill="#39743c">
        <circle cx="57" cy="343" r="28"/><circle cx="86" cy="338" r="35"/><circle cx="119" cy="347" r="29"/>
        <circle cx="405" cy="342" r="31"/><circle cx="439" cy="337" r="36"/><circle cx="474" cy="347" r="30"/>
      </g>
      <g fill="#6fa953">
        <circle cx="66" cy="333" r="17"/><circle cx="101" cy="329" r="19"/>
        <circle cx="417" cy="329" r="18"/><circle cx="457" cy="328" r="20"/>
      </g>
      <g fill="#f2e4e4">
        <circle cx="51" cy="333" r="3"/><circle cx="78" cy="322" r="3"/><circle cx="105" cy="342" r="3"/>
        <circle cx="415" cy="338" r="3"/><circle cx="445" cy="317" r="3"/><circle cx="473" cy="341" r="3"/>
      </g>
    </g>

    <!-- Ground shadows -->
    <ellipse cx="258" cy="493" rx="103" ry="15" fill="#17351f" opacity=".35" filter="url(#blur)"/>
    <ellipse cx="93" cy="449" rx="73" ry="10" fill="#17351f" opacity=".23"/>
    <ellipse cx="422" cy="449" rx="73" ry="10" fill="#17351f" opacity=".23"/>

    <!-- Sign handles behind hands -->
    <g stroke="#a16b39" stroke-width="11" stroke-linecap="round" filter="url(#softShadow)">
      <path d="M145 354l43 83"/>
      <path d="M367 354l-42 83"/>
    </g>
    <g stroke="#d69a56" stroke-width="3" opacity=".65">
      <path d="M143 353l43 82"/>
      <path d="M369 353l-42 82"/>
    </g>

    <!-- Sign boards -->
    <g filter="url(#shadow)">
      <g transform="rotate(-4 91 354)">
        <rect x="17" y="306" width="145" height="91" rx="8" fill="url(#board)" stroke="#176e74" stroke-width="7"/>
        <path d="M27 317h125" stroke="#fff" stroke-width="3" opacity=".9"/>
        <text x="89.5" y="371" text-anchor="middle"
              font-family="Arial, Helvetica, sans-serif" font-size="48" font-weight="900"
              letter-spacing="2" fill="#14727a">BUY</text>
        <circle cx="34" cy="323" r="4" fill="#f0b646"/>
      </g>
      <g transform="rotate(4 421 354)">
        <rect x="350" y="306" width="145" height="91" rx="8" fill="url(#board)" stroke="#c34f43" stroke-width="7"/>
        <path d="M360 317h125" stroke="#fff" stroke-width="3" opacity=".9"/>
        <text x="422.5" y="368" text-anchor="middle"
              font-family="Arial, Helvetica, sans-serif" font-size="40" font-weight="900"
              letter-spacing="1" fill="#c94d40">RENT</text>
        <circle cx="478" cy="323" r="4" fill="#f0b646"/>
      </g>
    </g>

    <!-- Woman -->
    <g filter="url(#softShadow)">
      <!-- Back hair -->
      <path d="M207 232c-20-18-25-49-14-78 10-28 32-42 65-42 36 0 61 20 67 51 5 29-2 54-21 75
               -7 7-10 17-10 32l-74 1c1-16-2-28-13-39z" fill="url(#hair)"/>
      <path d="M204 169c-14 26-8 57 10 74" fill="none" stroke="#73402b" stroke-width="7" opacity=".65"/>
      <path d="M307 164c12 26 5 59-11 78" fill="none" stroke="#6c3929" stroke-width="6" opacity=".5"/>

      <!-- Legs -->
      <path d="M226 395l36-1 3 101h-48z" fill="url(#jeans)"/>
      <path d="M262 394h37l14 101h-49z" fill="url(#jeans)"/>
      <path d="M259 401l5 94" stroke="#61748a" stroke-width="2" opacity=".55"/>
      <path d="M225 444c12 5 24 6 37 2M271 445c12 4 24 3 35-1" fill="none" stroke="#67809a" stroke-width="2" opacity=".4"/>
      <path d="M213 489h53v23h-62c-5-8-1-17 9-23z" fill="#342d2e"/>
      <path d="M264 489h50c13 5 17 13 14 23h-64z" fill="#342d2e"/>

      <!-- Torso / blazer -->
      <path d="M211 271c12-15 31-22 47-22 20 0 39 7 50 23 9 31 10 77-1 127-28 12-66 11-99-1-9-49-8-94 3-127z" fill="url(#blazer)"/>
      <path d="M245 256l14 38 16-38 16 13-18 45h-29l-20-45z" fill="#f7f3e9"/>
      <path d="M251 287h17l9 107-19 10-17-10z" fill="#e27b54"/>
      <path d="M211 273l36 47-15 77M306 274l-35 46 13 78" fill="none" stroke="#0b4e59" stroke-width="4"/>
      <path d="M249 320h19" stroke="#efefde" stroke-width="3"/>
      <circle cx="237" cy="341" r="3" fill="#d1bd86"/>
      <circle cx="282" cy="341" r="3" fill="#d1bd86"/>

      <!-- Arms -->
      <path d="M216 278c-16 9-25 27-32 45l-23 31 20 15 31-32 18-43z" fill="url(#blazer)"/>
      <path d="M300 278c18 8 27 26 34 44l22 31-20 16-31-32-18-43z" fill="url(#blazer)"/>
      <path d="M181 335c-5 7-13 15-20 20l19 15c8-6 14-13 20-21z" fill="url(#skin)"/>
      <path d="M334 335c5 7 13 15 21 20l-19 15c-8-6-15-13-21-21z" fill="url(#skin)"/>

      <!-- Neck -->
      <path d="M239 230l39-1 2 33c-7 13-33 14-43 0z" fill="url(#skinLight)"/>
      <path d="M240 239c12 10 26 9 38-1v10c-10 9-28 10-39 1z" fill="#b96f54" opacity=".45"/>

      <!-- Face -->
      <path d="M216 162c6-28 24-40 45-40 29 0 48 19 48 54 0 43-21 69-50 70-28 0-47-27-47-67 0-6 1-12 4-17z" fill="url(#faceGlow)"/>
      <ellipse cx="215" cy="184" rx="8" ry="14" fill="#d98f6b"/>
      <ellipse cx="307" cy="184" rx="8" ry="14" fill="#cf835f"/>

      <!-- Hairline and side curls -->
      <path d="M211 166c6-37 28-53 53-51 29 2 47 21 47 54-14-6-26-17-32-31-14 18-37 27-68 28z" fill="url(#hair)"/>
      <path d="M218 147c12-24 36-31 57-26" fill="none" stroke="#77412d" stroke-width="5" opacity=".55"/>
      <path d="M213 158c-11 22-9 51 4 72-17-10-24-32-21-54z" fill="#271416"/>
      <path d="M307 157c13 23 10 52-4 75 19-12 25-36 20-58z" fill="#211215"/>

      <!-- Brows -->
      <path d="M229 172c9-6 18-6 26-1M270 171c8-5 17-4 24 2" fill="none" stroke="#5b3026" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Eyes -->
      <path d="M230 181c7-6 17-5 23 1-7 5-16 5-23-1z" fill="#fff8ee"/>
      <ellipse cx="242" cy="181" rx="4.2" ry="4.8" fill="#4c6c62"/>
      <circle cx="242" cy="182" r="2.1" fill="#17231f"/>
      <circle cx="240.5" cy="179.5" r="1" fill="#fff"/>
      <path d="M270 182c7-6 17-5 23 1-7 5-16 5-23-1z" fill="#fff8ee"/>
      <ellipse cx="281" cy="182" rx="4.2" ry="4.8" fill="#4c6c62"/>
      <circle cx="281" cy="183" r="2.1" fill="#17231f"/>
      <circle cx="279.5" cy="180.5" r="1" fill="#fff"/>

      <!-- Nose -->
      <path d="M260 181c-1 10-4 18-7 23 5 3 10 3 15 0" fill="none" stroke="#b76d56" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Blush -->
      <ellipse cx="235" cy="202" rx="11" ry="6" fill="#e77f78" opacity=".25"/>
      <ellipse cx="287" cy="202" rx="11" ry="6" fill="#e77f78" opacity=".25"/>
      <!-- Smile -->
      <path d="M239 212c13 11 29 11 43-1-4 18-34 22-43 1z" fill="#8e3438"/>
      <path d="M242 213c11 5 25 5 36-1-3 6-31 9-36 1z" fill="#fff7ef"/>
      <path d="M248 226c8 2 16 1 23-2" fill="none" stroke="#ef8e8e" stroke-width="2"/>

      <!-- Earrings -->
      <circle cx="218" cy="201" r="4" fill="#f5d16d"/>
      <circle cx="303" cy="201" r="4" fill="#f5d16d"/>

      <!-- Hands gripping sign handles -->
      <g fill="url(#skinLight)">
        <path d="M159 350c5-5 12-4 17 0l11 10c4 5 2 14-4 18-6 3-12 0-16-5l-10-11c-4-4-3-9 2-12z"/>
        <path d="M353 350c-5-5-12-4-17 0l-11 10c-4 5-2 14 4 18 6 3 12 0 16-5l10-11c4-4 3-9-2-12z"/>
      </g>
      <path d="M163 356c7 2 13 8 17 15M349 356c-7 2-13 8-17 15" fill="none" stroke="#bb7357" stroke-width="1.5"/>

      <!-- Lapel pin -->
      <circle cx="295" cy="306" r="7" fill="#f3c352" stroke="#fff1ab" stroke-width="2"/>
      <path d="M292 306l2 2 4-5" fill="none" stroke="#80601c" stroke-width="1.4"/>
    </g>

    <!-- Foreground grass -->
    <g stroke-linecap="round">
      <path d="M19 512l7-29 5 29 13-37 0 37M77 512l-2-28 12 28 4-37 5 37
               M401 512l5-34 7 34 11-27 1 27M468 512l-2-37 10 37 9-29 1 29"
            stroke="#335f32" stroke-width="4" fill="none"/>
      <path d="M7 512l2-18 7 18M113 512l6-20 3 20M377 512l6-21 2 21M498 512l5-24 3 24"
            stroke="#73a34d" stroke-width="3" fill="none"/>
    </g>

    <!-- Warm photographic vignette -->
    <rect width="512" height="512" fill="none" stroke="#334138" stroke-width="20" opacity=".08"/>
  </svg>`;
}