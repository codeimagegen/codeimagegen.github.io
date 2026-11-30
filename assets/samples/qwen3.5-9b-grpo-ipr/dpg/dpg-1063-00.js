async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#e9e9e7";

  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fafaf8"/>
        <stop offset="1" stop-color="#ededeb"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#dededb"/>
        <stop offset="1" stop-color="#c9cbc9"/>
      </linearGradient>
      <linearGradient id="tub" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".45" stop-color="#f4f5f5"/>
        <stop offset="1" stop-color="#cdd1d0"/>
      </linearGradient>
      <linearGradient id="tubInner" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fafdfb"/>
        <stop offset=".65" stop-color="#e5e9e8"/>
        <stop offset="1" stop-color="#b9bfbd"/>
      </linearGradient>
      <linearGradient id="sinkBasin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f9ffff"/>
        <stop offset=".55" stop-color="#dbe2e1"/>
        <stop offset="1" stop-color="#aeb8b8"/>
      </linearGradient>
      <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#7e898b"/>
        <stop offset=".18" stop-color="#f9ffff"/>
        <stop offset=".38" stop-color="#a9b3b4"/>
        <stop offset=".55" stop-color="#ffffff"/>
        <stop offset=".8" stop-color="#707a7c"/>
        <stop offset="1" stop-color="#dce3e3"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="3"/>
      </filter>
      <pattern id="tiles" width="72" height="38" patternUnits="userSpaceOnUse">
        <path d="M0 0H72M0 0V38M72 0V38" fill="none" stroke="#b9bdbc" stroke-width="1"/>
        <path d="M11 9l9 10M55 1l8 9M27 33l8 9" stroke="#ffffff" stroke-opacity=".22" stroke-width="1"/>
      </pattern>
    </defs>

    <!-- room shell -->
    <rect width="512" height="512" fill="url(#wall)"/>
    <path d="M0 331H512V512H0Z" fill="url(#floor)"/>
    <path d="M0 331H512" stroke="#d3d5d2" stroke-width="2"/>
    <path d="M0 373H512M0 418H512M0 470H512" stroke="#b9bbb9" stroke-width="1"/>
    <path d="M0 331h512" stroke="#c8cbc8" stroke-width="1"/>

    <!-- floor tile perspective -->
    <path d="M0 350l120 74M0 375l105 70M0 407l133 88M126 331l-35 78M247 331l-4 94M372 331l-68 111M488 331l-56 119"
          stroke="#b5b8b5" stroke-width="1" opacity=".48"/>

    <!-- window and daylight -->
    <rect x="35" y="53" width="130" height="151" rx="2" fill="#dbe5e5" opacity=".48"/>
    <rect x="40" y="58" width="120" height="141" rx="2" fill="#f9ffff" opacity=".56"/>
    <path d="M35 164h130M75 53v151" stroke="#d8e1df" stroke-width="3"/>
    <path d="M38 71c43-16 76-12 118-2v46H38z" fill="#fff" opacity=".16"/>
    <path d="M38 183l118-21v33L38 217z" fill="#fff" opacity=".12"/>
    <rect x="31" y="14" width="10" height="201" fill="#e6e8e6"/>
    <rect x="166" y="14" width="10" height="201" fill="#e6e8e6"/>

    <!-- wall light -->
    <rect x="218" y="58" width="52" height="65" rx="5" fill="#f9ffff" opacity=".65"/>
    <path d="M218 65h52v44h-52z" fill="#fff" opacity=".48"/>

    <!-- artwork -->
    <rect x="273" y="91" width="74" height="78" rx="2" fill="#d4d8d5" opacity=".8"/>
    <rect x="278" y="96" width="64" height="68" fill="#f5f6f2"/>
    <path d="M284 151c15-25 28-13 37-28 10 17 17 20 24-1v47h-61z" fill="#e9eeee"/>
    <circle cx="307" cy="128" r="5" fill="#d9ded9"/>
    <circle cx="341" cy="135" r="4" fill="#d9ded9"/>

    <!-- towel -->
    <path d="M178 211h29l-5 66h-26z" fill="#e3e7e4"/>
    <path d="M178 229h29" stroke="#ffffff" stroke-width="3"/>
    <path d="M173 211h38" stroke="#d5dade" stroke-width="2"/>

    <!-- floor shadow under bathroom -->
    <ellipse cx="269" cy="442" rx="205" ry="31" fill="#7b8381" opacity=".22" filter="url(#shadow)"/>

    <!-- freestanding tub shadow -->
    <ellipse cx="257" cy="389" rx="137" ry="32" fill="#8e9693" opacity=".28" filter="url(#soft)"/>

    <!-- tub body -->
    <path d="M139 287c5-32 47-48 117-48h113c28 0 46 14 49 31l22 132c2 18-18 31-44 31H181c-27 0-46-14-44-31z"
          fill="url(#tub)" stroke="#c4c9c7" stroke-width="2"/>
    <path d="M151 292c8-23 40-36 109-36h92c25 0 41 8 49 23l19 103c2 13-12 23-29 23H190c-21 0-34-10-34-23z"
          fill="#fff" opacity=".55"/>

    <!-- tub upper rim -->
    <path d="M133 270c4-47 48-69 132-69h93c47 0 75 24 79 63l-13 29c-9-12-28-18-56-18H203c-29 0-57 8-70 22z"
          fill="url(#tub)" stroke="#d5d9d7" stroke-width="2"/>
    <ellipse cx="269" cy="253" rx="126" ry="32" fill="#f8faf8" stroke="#c9cecd" stroke-width="2"/>
    <ellipse cx="269" cy="252" rx="112" ry="24" fill="url(#tubInner)" stroke="#fff" stroke-width="4"/>

    <!-- tub interior water line and highlights -->
    <path d="M160 251c35-13 157-18 220 1" fill="none" stroke="#ffffff" stroke-width="4" opacity=".8"/>
    <path d="M177 264c54 13 139 16 202 1" fill="none" stroke="#bdc5c4" stroke-width="2" opacity=".45"/>

    <!-- faucet behind tub -->
    <path d="M326 238v-40" stroke="#9ba6a6" stroke-width="6"/>
    <path d="M326 198l-25-18" stroke="url(#chrome)" stroke-width="7" stroke-linecap="round"/>
    <path d="M300 180c-2-18 5-31 18-37" fill="none" stroke="#eef5f4" stroke-width="8" stroke-linecap="round"/>
    <path d="M315 145h19" stroke="url(#chrome)" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="336" cy="198" rx="14" ry="7" fill="url(#chrome)" stroke="#899393"/>
    <circle cx="328" cy="197" r="3" fill="#eef8f7"/>

    <!-- tub feet -->
    <path d="M163 371h20v47h-20z" fill="#c0c6c4"/>
    <path d="M395 371h20v47h-20z" fill="#c0c6c4"/>
    <path d="M165 416h17M397 416h17" stroke="#8f9897" stroke-width="3"/>

    <!-- chrome tub details -->
    <ellipse cx="326" cy="286" rx="13" ry="6" fill="#aeb8b8" stroke="#f8ffff" stroke-width="2"/>
    <circle cx="194" cy="330" r="5" fill="#aab3b2"/>

    <!-- vanity shadow -->
    <ellipse cx="390" cy="449" rx="82" ry="17" fill="#78807e" opacity=".22" filter="url(#soft)"/>

    <!-- vanity cabinet -->
    <path d="M337 335h121l-10 103H348z" fill="#f7f8f6" stroke="#d5d9d7" stroke-width="2"/>
    <path d="M350 348h95v61h-95z" fill="#e4e8e6" stroke="#d1d6d4" stroke-width="2"/>
    <path d="M350 409h95v39h-95z" fill="#f4f6f4" stroke="#d5d9d7" stroke-width="2"/>
    <path d="M363 334v107M439 334v107" stroke="#d2d7d5" stroke-width="1"/>
    <circle cx="394" cy="381" r="2" fill="#aab4b3"/>

    <!-- countertop -->
    <path d="M325 329h143v13H325z" fill="#fdfefe" stroke="#d4d9d7" stroke-width="2"/>
    <path d="M330 336h133" stroke="#ffffff" stroke-width="3" opacity=".8"/>

    <!-- sink basin -->
    <path d="M351 345c2-12 12-19 25-19h38c14 0 24 7 25 19v10c0 8-6 13-13 13h-49c-8 0-13-5-13-13z"
          fill="url(#sinkBasin)" stroke="#c6cecd" stroke-width="2"/>
    <path d="M362 344c7 9 29 11 49 0" fill="none" stroke="#ffffff" stroke-width="3" opacity=".75"/>

    <!-- sink faucet -->
    <path d="M391 337v-23" stroke="#aab4b4" stroke-width="5"/>
    <path d="M391 315c-8-5-8-21 2-27 7-4 16-1 17 7 1 8-4 14-11 16l4 17z"
          fill="url(#chrome)" stroke="#a0abab" stroke-width="1"/>
    <ellipse cx="391" cy="316" rx="7" ry="4" fill="#faffff"/>
    <path d="M370 323h43" stroke="#d5dcda" stroke-width="2"/>

    <!-- mirror above sink -->
    <rect x="348" y="192" width="99" height="120" rx="4" fill="#dfe6e4" stroke="#f8faf8" stroke-width="5"/>
    <rect x="354" y="198" width="87" height="108" fill="#e9efed"/>
    <path d="M356 225c26-26 53-24 84-4" fill="none" stroke="#fff" stroke-width="7" opacity=".2"/>
    <path d="M365 244c13-8 23-8 36-5" fill="none" stroke="#d3dccc" stroke-width="3" opacity=".7"/>

    <!-- soap and accessories -->
    <rect x="322" y="291" width="19" height="10" rx="3" fill="#f3f5f1"/>
    <circle cx="329" cy="288" r="3" fill="#b8c3bf"/>
    <path d="M444 304c7-12 14-11 18 0-6 8-13 8-18 0z" fill="#e9efec"/>
    <path d="M454 296v-15" stroke="#c5cecc" stroke-width="2"/>

    <!-- plants in corner -->
    <path d="M31 399h24v48H31z" fill="#c8c9c1"/>
    <path d="M41 355c-12-19-9-33 2-42M43 359c-1-26 10-37 21-42M38 362c-17-16-24-24-24-36M48 363c14-16 24-22 32-29"
          fill="none" stroke="#6f8978" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="29" cy="319" rx="15" ry="7" transform="rotate(-30 29 319)" fill="#a7c59e"/>
    <ellipse cx="59" cy="325" rx="16" ry="7" transform="rotate(28 59 325)" fill="#c3d4aa"/>
    <ellipse cx="39" cy="347" rx="17" ry="8" transform="rotate(-18 39 347)" fill="#a6bf92"/>
    <ellipse cx="68" cy="344" rx="17" ry="8" transform="rotate(30 68 344)" fill="#b7ceaa"/>

    <!-- subtle light accents -->
    <path d="M0 332H512" stroke="#ffffff" stroke-opacity=".45" stroke-width="2"/>
    <path d="M119 0v330" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>
  </svg>`;
}