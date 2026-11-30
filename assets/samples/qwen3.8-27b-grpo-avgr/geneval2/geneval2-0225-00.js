async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d8f0ff"/>
        <stop offset="1" stop-color="#f8e6cf"/>
      </linearGradient>
      <radialGradient id="cookie" cx=".38" cy=".28" r=".78">
        <stop offset="0" stop-color="#f7c875"/>
        <stop offset=".7" stop-color="#d88b3b"/>
        <stop offset="1" stop-color="#a95d27"/>
      </radialGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#e7b46e"/>
        <stop offset="1" stop-color="#9c5b2d"/>
      </linearGradient>
      <linearGradient id="beige" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#f0c58b"/>
        <stop offset="1" stop-color="#b87543"/>
      </linearGradient>
      <linearGradient id="pink" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#ffb7b8"/>
        <stop offset="1" stop-color="#d66d78"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.8"/>
      </filter>
      <pattern id="fuzz" width="10" height="10" patternUnits="userSpaceOnUse">
        <path d="M1 5q2-3 4 0M6 7q2-3 4 0" stroke="#fff" stroke-opacity=".15" stroke-width="1" fill="none"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <circle cx="72" cy="78" r="26" fill="#fff" opacity=".28"/>
    <circle cx="449" cy="94" r="35" fill="#fff" opacity=".24"/>
    <ellipse cx="256" cy="464" rx="211" ry="26" fill="#855b43" opacity=".22" filter="url(#shadow)"/>

    <!-- giant cookie behind the animals -->
    <circle cx="256" cy="211" r="184" fill="#8d512b" opacity=".3" filter="url(#shadow)"/>
    <circle cx="256" cy="198" r="181" fill="url(#cookie)" stroke="#9e5a29" stroke-width="7"/>
    <circle cx="256" cy="198" r="166" fill="none" stroke="#ffd48a" stroke-opacity=".45" stroke-width="5"/>
    <g fill="#6e341f" opacity=".9">
      <ellipse cx="147" cy="105" rx="15" ry="10" transform="rotate(-25 147 105)"/>
      <ellipse cx="206" cy="75" rx="13" ry="9" transform="rotate(30 206 75)"/>
      <ellipse cx="291" cy="75" rx="16" ry="10" transform="rotate(-20 291 75)"/>
      <ellipse cx="363" cy="113" rx="14" ry="10" transform="rotate(35 363 113)"/>
      <ellipse cx="115" cy="196" rx="15" ry="10" transform="rotate(20 115 196)"/>
      <ellipse cx="180" cy="155" rx="12" ry="8"/>
      <ellipse cx="268" cy="145" rx="15" ry="9" transform="rotate(-28 268 145)"/>
      <ellipse cx="338" cy="184" rx="14" ry="9" transform="rotate(20 338 184)"/>
      <ellipse cx="392" cy="230" rx="13" ry="9" transform="rotate(-25 392 230)"/>
      <ellipse cx="153" cy="270" rx="15" ry="9" transform="rotate(-18 153 270)"/>
      <ellipse cx="245" cy="270" rx="12" ry="8" transform="rotate(24 245 270)"/>
      <ellipse cx="313" cy="288" rx="15" ry="9" transform="rotate(-25 313 288)"/>
    </g>
    <g fill="#f7c675" opacity=".45">
      <circle cx="128" cy="143" r="4"/><circle cx="228" cy="112" r="4"/>
      <circle cx="329" cy="139" r="4"/><circle cx="369" cy="247" r="4"/>
      <circle cx="191" cy="231" r="4"/><circle cx="282" cy="311" r="4"/>
    </g>

    <!-- left dog shadow -->
    <ellipse cx="137" cy="439" rx="80" ry="18" fill="#5c4034" opacity=".25" filter="url(#soft)"/>
    <!-- left dog body -->
    <path d="M75 329q20-28 65-26 47 1 62 39l-4 84H73q-10-39 2-97z" fill="url(#gold)" stroke="#70432d" stroke-width="5"/>
    <path d="M89 374q-18 17-23 45 17 7 31-12zM174 375q19 18 22 46-17 5-29-13z" fill="#9c5c35" stroke="#70432d" stroke-width="5"/>
    <path d="M99 330q39 15 80 0v47q-37 23-81 0z" fill="#f4d5a1" opacity=".72"/>
    <!-- left dog head -->
    <ellipse cx="139" cy="295" rx="69" ry="65" fill="url(#gold)" stroke="#70432d" stroke-width="5"/>
    <path d="M91 269q-4-60 28-65 24 14 24 54z" fill="#855035" stroke="#70432d" stroke-width="5"/>
    <path d="M177 257q7-49 38-47 17 30-4 75z" fill="#855035" stroke="#70432d" stroke-width="5"/>
    <ellipse cx="137" cy="306" rx="38" ry="29" fill="#f0c68d"/>
    <ellipse cx="116" cy="282" rx="10" ry="13" fill="#2c211d"/>
    <ellipse cx="164" cy="282" rx="10" ry="13" fill="#2c211d"/>
    <circle cx="119" cy="278" r="3.5" fill="#fff"/><circle cx="167" cy="278" r="3.5" fill="#fff"/>
    <ellipse cx="140" cy="302" rx="12" ry="8" fill="#39221c"/>
    <path d="M140 310q-8 17-24 9M140 310q8 17 24 9" fill="none" stroke="#633329" stroke-width="4" stroke-linecap="round"/>
    <path d="M81 292q-17 8-24 21M195 292q17 8 25 21" stroke="#6f3f2d" stroke-width="5" stroke-linecap="round"/>
    <path d="M86 319q-9 11-17 8M191 319q9 11 17 8" stroke="#f8c4a7" stroke-width="4" stroke-linecap="round"/>

    <!-- right dog shadow -->
    <ellipse cx="381" cy="442" rx="80" ry="18" fill="#5c4034" opacity=".25" filter="url(#soft)"/>
    <!-- right dog body -->
    <path d="M322 330q22-28 69-26 47 3 60 42l-5 82h-112z" fill="url(#beige)" stroke="#69422f" stroke-width="5"/>
    <path d="M329 366q-18 20-22 48 18 5 32-13zM419 366q18 20 22 48-17 5-30-13z" fill="#a66643" stroke="#69422f" stroke-width="5"/>
    <path d="M347 329q40 18 75 0v46q-36 24-76 0z" fill="#f6d8ae" opacity=".7"/>
    <!-- right dog head -->
    <ellipse cx="382" cy="293" rx="67" ry="64" fill="url(#beige)" stroke="#69422f" stroke-width="5"/>
    <path d="M337 266q-17-57 16-67 29 16 28 57z" fill="#78503c" stroke="#69422f" stroke-width="5"/>
    <path d="M405 258q6-52 39-52 15 29-5 70z" fill="#78503c" stroke="#69422f" stroke-width="5"/>
    <ellipse cx="382" cy="304" rx="37" ry="28" fill="#f0cba4"/>
    <ellipse cx="362" cy="280" rx="10" ry="13" fill="#2a201c"/>
    <ellipse cx="408" cy="280" rx="10" ry="13" fill="#2a201c"/>
    <circle cx="365" cy="276" r="3.5" fill="#fff"/><circle cx="411" cy="276" r="3.5" fill="#fff"/>
    <ellipse cx="385" cy="302" rx="12" ry="8" fill="#35211c"/>
    <path d="M385 310q-7 16-23 8M385 310q8 16 24 8" fill="none" stroke="#69362c" stroke-width="4" stroke-linecap="round"/>
    <path d="M330 290q-17 7-25 21M435 290q18 8 25 22" stroke="#754834" stroke-width="5" stroke-linecap="round"/>
    <path d="M333 319q-9 11-18 8M435 319q9 11 18 8" stroke="#f7c19e" stroke-width="4" stroke-linecap="round"/>

    <!-- pig foreground shadow -->
    <ellipse cx="257" cy="457" rx="85" ry="18" fill="#5e3c3a" opacity=".3" filter="url(#soft)"/>
    <!-- pig body -->
    <ellipse cx="256" cy="394" rx="67" ry="61" fill="url(#pink)" stroke="#8e4c59" stroke-width="5"/>
    <path d="M216 416q-9 27-2 51 16 5 27-10zM286 416q9 27 2 51-16 5-27-10z" fill="#c95e6b" stroke="#8e4c59" stroke-width="5"/>
    <!-- pig ears and head -->
    <path d="M207 348q-17-41 13-48 23 21 13 53z" fill="#ed8790" stroke="#8e4c59" stroke-width="5"/>
    <path d="M295 348q17-41-13-48-23 21-13 53z" fill="#ed8790" stroke="#8e4c59" stroke-width="5"/>
    <ellipse cx="256" cy="365" rx="57" ry="49" fill="url(#pink)" stroke="#8e4c59" stroke-width="5"/>
    <ellipse cx="235" cy="351" rx="8" ry="10" fill="#512d38"/>
    <ellipse cx="277" cy="351" rx="8" ry="10" fill="#512d38"/>
    <circle cx="237" cy="348" r="2.5" fill="#fff"/><circle cx="279" cy="348" r="2.5" fill="#fff"/>
    <ellipse cx="256" cy="379" rx="34" ry="25" fill="#ec8990" stroke="#a95362" stroke-width="3"/>
    <ellipse cx="244" cy="378" rx="7" ry="9" fill="#8e4c59"/>
    <ellipse cx="269" cy="378" rx="7" ry="9" fill="#8e4c59"/>
    <path d="M237 394q19 13 38 0" fill="none" stroke="#a95362" stroke-width="3" stroke-linecap="round"/>
    <path d="M210 380q-22 14-27-5M302 380q22 14 27-5" fill="none" stroke="#b95e6a" stroke-width="7" stroke-linecap="round"/>
    <path d="M214 408q-12 18-26 8M300 408q12 18 26 8" fill="none" stroke="#b95e6a" stroke-width="6" stroke-linecap="round"/>
    <path d="M223 366q-10-8-17-2M289 366q10-8 17-2" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}