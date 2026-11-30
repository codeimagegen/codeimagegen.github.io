async function render(stage) {
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#b9d9e7";

  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" role="img" aria-label="Berlin rooftop with a satellite dish aimed south and a compass rose">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop offset="0" stop-color="#83b9d2"/>
          <stop offset=".72" stop-color="#d9e8e7"/>
          <stop offset="1" stop-color="#f1e4ce"/>
        </linearGradient>
        <linearGradient id="roof" x2=".15" y2="1">
          <stop stop-color="#927c70"/>
          <stop offset=".38" stop-color="#75645e"/>
          <stop offset="1" stop-color="#4d4949"/>
        </linearGradient>
        <linearGradient id="dishFace" x1=".15" y1=".05" x2=".85" y2="1">
          <stop stop-color="#eef0ed"/>
          <stop offset=".4" stop-color="#aeb9b8"/>
          <stop offset=".8" stop-color="#657578"/>
          <stop offset="1" stop-color="#39494d"/>
        </linearGradient>
        <linearGradient id="dishRim" x2="0" y2="1">
          <stop stop-color="#f8faf7"/>
          <stop offset=".45" stop-color="#889798"/>
          <stop offset="1" stop-color="#3e5054"/>
        </linearGradient>
        <linearGradient id="metal" x2="1" y2="1">
          <stop stop-color="#e4e9e6"/>
          <stop offset=".45" stop-color="#7f8b8b"/>
          <stop offset="1" stop-color="#414b4c"/>
        </linearGradient>
        <radialGradient id="glass">
          <stop stop-color="#dff4f0"/>
          <stop offset=".6" stop-color="#79a8ad"/>
          <stop offset="1" stop-color="#37525b"/>
        </radialGradient>
        <filter id="shadow" x="-.5" y="-.5" width="2" height="2">
          <feGaussianBlur stdDeviation="4"/>
        </filter>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto">
          <path d="M0 0L8 4L0 8Z" fill="#c84831"/>
        </marker>
        <marker id="tinyArrow" markerWidth="7" markerHeight="7" refX="5.7" refY="3.5" orient="auto">
          <path d="M0 0L7 3.5L0 7Z" fill="#f9f4e8"/>
        </marker>
      </defs>

      <!-- Berlin sky and distant rooftops -->
      <rect width="512" height="512" fill="url(#sky)"/>
      <path d="M0 223 Q96 217 177 222T343 219T512 224V300H0Z" fill="#d7d1c4" opacity=".4"/>
      <g fill="#857e76" opacity=".75">
        <path d="M0 269V237h21v-19h9v19h15v32z"/>
        <path d="M51 269v-44h19v-13h5v13h23v44z"/>
        <path d="M104 269v-35h17v-18h8v18h21v35z"/>
        <path d="M150 269v-48h26v-13h7v13h15v48z"/>
        <path d="M365 269v-39h17v-20h7v20h19v39z"/>
        <path d="M410 269v-52h25v-12h7v12h19v52z"/>
        <path d="M466 269v-34h16v-17h7v17h23v34z"/>
      </g>
      <g fill="#c9c1b5" opacity=".85">
        <path d="M10 269v-25h8v25zm50 0v-30h8v30zm57 0v-22h8v22zm46 0v-34h8v34zm210 0v-25h8v25zm55 0v-36h8v36zm67 0v-20h8v20z"/>
      </g>
      <!-- Fernsehturm silhouette -->
      <g fill="#596a6c" opacity=".8">
        <path d="M279 269l9-80 3-18 3 18 9 80z"/>
        <ellipse cx="291" cy="166" rx="13" ry="7"/>
        <path d="M288 160l3-13 3 13zM290 147h2v-14h-2z"/>
      </g>
      <g stroke="#fff4dd" stroke-width="2" opacity=".42">
        <path d="M0 278H512"/>
        <path d="M28 253h5m19 6h5m95-15h5m252 9h5m50-16h5"/>
      </g>

      <!-- Roof plane -->
      <path d="M0 296L512 286V512H0Z" fill="url(#roof)"/>
      <path d="M0 296L512 286" stroke="#c6b8a4" stroke-width="5"/>
      <path d="M0 304L512 294" stroke="#514b49" stroke-width="2" opacity=".65"/>
      <g stroke="#d3c2aa" opacity=".18">
        <path d="M40 310L20 512M125 306L113 512M218 303L220 512M390 299L418 512"/>
        <path d="M0 374L512 354M0 438L512 415M0 488L512 468"/>
      </g>
      <g fill="#c3b39b" opacity=".35">
        <path d="M0 334l512-19v3L0 337zM0 409l512-20v3L0 412zM0 477l512-21v3L0 480z"/>
      </g>

      <!-- Roof access structure -->
      <path d="M46 296v-52l17-13h111l17 13v50z" fill="#b8ad9a" stroke="#665d56" stroke-width="2"/>
      <path d="M59 244l60-29 59 29z" fill="#5d5751"/>
      <path d="M76 296v-35h35v35z" fill="#536164"/>
      <path d="M80 265h27v31H80z" fill="#415358"/>
      <path d="M137 256h39v39h-39z" fill="#d0c5b2" stroke="#82766a" stroke-width="2"/>
      <path d="M144 263h25v25h-25z" fill="#8eaaa9"/>

      <!-- Dish cast shadow -->
      <ellipse cx="321" cy="357" rx="82" ry="15" fill="#252d30" opacity=".35" filter="url(#shadow)"/>

      <!-- Mount and mast -->
      <path d="M321 330L322 258" stroke="#3c4849" stroke-width="10" stroke-linecap="round"/>
      <path d="M321 329L322 260" stroke="url(#metal)" stroke-width="6" stroke-linecap="round"/>
      <path d="M290 331h62l-8 12h-47z" fill="#515958"/>
      <path d="M298 325h47v8h-47z" fill="#c4c7be" stroke="#566061" stroke-width="2"/>
      <path d="M304 328h5m27 0h5" stroke="#394344" stroke-width="2"/>
      <path d="M314 280l-19 47M329 280l20 47" stroke="#687575" stroke-width="4"/>

      <!-- Reflector: tilted upward, with its opening facing toward the south foreground -->
      <ellipse cx="322" cy="250" rx="68" ry="48" transform="rotate(-8 322 250)" fill="#344144" opacity=".75"/>
      <ellipse cx="319" cy="245" rx="67" ry="47" transform="rotate(-8 319 245)" fill="url(#dishRim)" stroke="#f0f1ec" stroke-width="3"/>
      <ellipse cx="319" cy="245" rx="58" ry="39" transform="rotate(-8 319 245)" fill="url(#dishFace)" stroke="#657477" stroke-width="1.5"/>
      <path d="M273 233Q309 205 365 225" fill="none" stroke="#f7f7ef" stroke-width="2" opacity=".6"/>
      <path d="M269 246Q314 224 369 242" fill="none" stroke="#e6ece8" stroke-width="1.4" opacity=".42"/>
      <path d="M279 263Q319 248 358 264" fill="none" stroke="#34474c" stroke-width="2" opacity=".48"/>

      <!-- Feed arm and receiver -->
      <path d="M319 275L319 257" stroke="#455355" stroke-width="4"/>
      <path d="M319 276L319 258" stroke="#d4d9d3" stroke-width="1.4"/>
      <path d="M311 257h16l-3 7h-10z" fill="#505f61" stroke="#d5ddd8" stroke-width="1"/>
      <circle cx="319" cy="260" r="3.5" fill="url(#glass)" stroke="#e1e5df" stroke-width="1"/>

      <!-- Small southward aim indicator on the reflector -->
      <path d="M319 263L319 288" fill="none" stroke="#fff8e9" stroke-width="3.5" stroke-linecap="round" marker-end="url(#tinyArrow)"/>
      <path d="M319 263L319 288" fill="none" stroke="#c84831" stroke-width="1.4" stroke-linecap="round"/>

      <!-- A matching ground-direction arrow, pointing toward the foreground -->
      <path d="M386 333L386 374" fill="none" stroke="#2d3332" stroke-width="7" opacity=".35"/>
      <path d="M383 329L383 368" fill="none" stroke="#f5ead6" stroke-width="3" marker-end="url(#arrow)"/>

      <!-- Rooftop fittings -->
      <path d="M220 326v-15h9v15m-14 0h19" fill="none" stroke="#4e5755" stroke-width="3"/>
      <path d="M421 321v-20h5v20m-9 0h14" fill="none" stroke="#4e5755" stroke-width="3"/>
      <g fill="#d4c8b5" opacity=".65">
        <circle cx="45" cy="352" r="2"/><circle cx="187" cy="389" r="1.8"/>
        <circle cx="466" cy="372" r="2"/><circle cx="279" cy="449" r="2"/>
      </g>

      <!-- Compass rose: north is up-screen, south is down-screen -->
      <g>
        <circle cx="443" cy="98" r="58" fill="#172b31" opacity=".16"/>
        <circle cx="440" cy="94" r="57" fill="#f4f0e5" fill-opacity=".94" stroke="#445459" stroke-width="2"/>
        <circle cx="440" cy="94" r="42" fill="none" stroke="#a7aaa1" stroke-width="1"/>
        <path d="M440 49L446 88L440 94L434 88Z" fill="#35484c"/>
        <path d="M440 139L434 100L440 94L446 100Z" fill="#c84831"/>
        <path d="M395 94L434 88L440 94L434 100Z" fill="#b9c1bb"/>
        <path d="M485 94L446 100L440 94L446 88Z" fill="#b9c1bb"/>
        <path d="M408 62L436 90M472 62L444 90M472 126L444 98M408 126L436 98" stroke="#929c98" stroke-width="2"/>
        <circle cx="440" cy="94" r="4" fill="#435457"/>
        <g fill="#26383d" font-family="Arial, sans-serif" font-size="10" font-weight="700" text-anchor="middle">
          <text x="440" y="31">N</text>
          <text x="485" y="48">NE</text>
          <text x="504" y="98">E</text>
          <text x="485" y="147">SE</text>
          <text x="440" y="164">S</text>
          <text x="395" y="147">SW</text>
          <text x="376" y="98">W</text>
          <text x="395" y="48">NW</text>
        </g>
      </g>
    </svg>
  `;
}