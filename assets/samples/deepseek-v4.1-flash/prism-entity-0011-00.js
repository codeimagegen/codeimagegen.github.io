async function render(stage) {
  stage.innerHTML = `
<style>
  #bunnyRoot {
    transform-box: fill-box;
    transform-origin: center bottom;
    animation: bunnyBreathe 5.5s ease-in-out infinite;
  }
  @keyframes bunnyBreathe {
    0%, 100% { transform: translateY(0) scale(1, 1); }
    50%      { transform: translateY(-2px) scale(0.997, 1.008); }
  }
</style>

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" style="display:block">
  <defs>
    <!-- BACKGROUND -->
    <radialGradient id="bgGrad" cx="50%" cy="35%" r="80%">
      <stop offset="0%"   stop-color="#fffdfc"/>
      <stop offset="50%"  stop-color="#f8f1eb"/>
      <stop offset="100%" stop-color="#e6d9cf"/>
    </radialGradient>

    <radialGradient id="groundShadow" cx="50%" cy="50%" r="50%">
      <stop offset="0%"   stop-color="#9c7b6b" stop-opacity="0.42"/>
      <stop offset="50%"  stop-color="#9c7b6b" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#9c7b6b" stop-opacity="0"/>
    </radialGradient>

    <!-- PLUSH FUR GRADIENTS -->
    <radialGradient id="furBody" cx="34%" cy="20%" r="92%">
      <stop offset="0%"   stop-color="#fef1ee"/>
      <stop offset="28%"  stop-color="#fbe1dd"/>
      <stop offset="60%"  stop-color="#f2cdc8"/>
      <stop offset="85%"  stop-color="#e2b4af"/>
      <stop offset="100%" stop-color="#d2a09b"/>
    </radialGradient>

    <radialGradient id="furHead" cx="36%" cy="22%" r="86%">
      <stop offset="0%"   stop-color="#fff5f2"/>
      <stop offset="30%"  stop-color="#fbe3df"/>
      <stop offset="62%"  stop-color="#f3cfca"/>
      <stop offset="86%"  stop-color="#e3b7b2"/>
      <stop offset="100%" stop-color="#d5a49f"/>
    </radialGradient>

    <radialGradient id="furLimb" cx="38%" cy="22%" r="88%">
      <stop offset="0%"   stop-color="#fdece9"/>
      <stop offset="45%"  stop-color="#f4d1cc"/>
      <stop offset="100%" stop-color="#dcaea9"/>
    </radialGradient>

    <linearGradient id="furEar" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0%"   stop-color="#fce7e3"/>
      <stop offset="50%"  stop-color="#f4d2cd"/>
      <stop offset="100%" stop-color="#e2b3ae"/>
    </linearGradient>

    <linearGradient id="innerEar" x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0%"   stop-color="#eec0bb"/>
      <stop offset="65%"  stop-color="#e4aeaa"/>
      <stop offset="100%" stop-color="#d99f9b"/>
    </linearGradient>

    <radialGradient id="blush" cx="50%" cy="50%" r="50%">
      <stop offset="0%"   stop-color="#ea9a96" stop-opacity="0.80"/>
      <stop offset="55%"  stop-color="#ea9a96" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#ea9a96" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="muzzleGrad" cx="50%" cy="45%" r="55%">
      <stop offset="0%"   stop-color="#fff7f4" stop-opacity="0.90"/>
      <stop offset="60%"  stop-color="#fff2ef" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#fff2ef" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="headHi" cx="50%" cy="50%" r="50%">
      <stop offset="0%"   stop-color="#ffffff" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="softShade" cx="50%" cy="50%" r="50%">
      <stop offset="0%"   stop-color="#c58c87" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#c58c87" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="vignette" cx="50%" cy="45%" r="72%">
      <stop offset="55%"  stop-color="#5a4638" stop-opacity="0"/>
      <stop offset="100%" stop-color="#5a4638" stop-opacity="0.20"/>
    </radialGradient>

    <linearGradient id="warmLight" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%"   stop-color="#fff4e6" stop-opacity="0.35"/>
      <stop offset="45%"  stop-color="#fff4e6" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#fff4e6" stop-opacity="0"/>
    </linearGradient>

    <!-- PLUSH SHAPE DEFINITIONS -->
    <path id="earPath" d="M0 0 C -30 6 -37 56 -33 101 C -29 143 -24 166 0 170
                          C  24 166 29 143 33 101 C 37 56 30 6 0 0 Z"/>

    <ellipse id="headShape" cx="256" cy="203" rx="90" ry="86"/>

    <path id="bodyShape" d="M256 234 C208 234 176 268 171 318
                           C166 372 194 424 256 426
                           C318 424 346 372 341 318
                           C336 268 304 234 256 234 Z"/>

    <ellipse id="footL" cx="214" cy="412" rx="42" ry="27" transform="rotate(-6 214 412)"/>
    <ellipse id="footR" cx="298" cy="412" rx="42" ry="27" transform="rotate(6 298 412)"/>

    <ellipse id="armL" cx="164" cy="348" rx="24" ry="44" transform="rotate(10 164 348)"/>
    <ellipse id="armR" cx="348" cy="348" rx="24" ry="44" transform="rotate(-10 348 348)"/>

    <!-- FILTERS -->
    <filter id="fuzz" x="-14%" y="-14%" width="128%" height="128%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="7"
                         xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="0.7"/>
    </filter>

    <filter id="grain" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4"
                    seed="19" stitchTiles="stitch" result="t"/>
      <feColorMatrix in="t" type="saturate" values="0"/>
    </filter>

    <filter id="mottle" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2"
                    seed="3" stitchTiles="stitch" result="t"/>
      <feColorMatrix in="t" type="saturate" values="0"/>
    </filter>

    <!-- CLIPS -->
    <clipPath id="bunnyClip">
      <use href="#bodyShape"/>
      <use href="#footL"/><use href="#footR"/>
      <use href="#armL"/><use href="#armR"/>
      <g transform="translate(226,130) rotate(-20)"><use href="#earPath"/></g>
      <g transform="translate(286,130) rotate(20)"><use href="#earPath"/></g>
      <use href="#headShape"/>
    </clipPath>

    <clipPath id="headClip"><use href="#headShape"/></clipPath>
    <clipPath id="bodyClip"><use href="#bodyShape"/></clipPath>
  </defs>

  <!-- BACKDROP -->
  <rect width="512" height="512" fill="url(#bgGrad)"/>
  <ellipse cx="256" cy="452" rx="168" ry="34" fill="url(#groundShadow)"/>

  <g id="bunnyRoot">

    <!-- ================= SOFT PLUSH SILHOUETTE ================= -->
    <g filter="url(#fuzz)">

      <!-- BODY -->
      <use href="#bodyShape" fill="url(#furBody)"/>
      <g clip-path="url(#bodyClip)">
        <ellipse cx="256" cy="446" rx="128" ry="74" fill="url(#softShade)"/>
        <ellipse cx="212" cy="272" rx="70" ry="46" fill="url(#headHi)" opacity="0.55"/>
      </g>

      <!-- FEET -->
      <use href="#footL" fill="url(#furLimb)"/>
      <use href="#footR" fill="url(#furLimb)"/>
      <ellipse cx="214" cy="416" rx="26" ry="15" fill="#fdeeeb" opacity="0.30" transform="rotate(-6 214 412)"/>
      <ellipse cx="298" cy="416" rx="26" ry="15" fill="#fdeeeb" opacity="0.30" transform="rotate(6 298 412)"/>

      <!-- ARMS -->
      <use href="#armL" fill="url(#furLimb)"/>
      <use href="#armR" fill="url(#furLimb)"/>
      <ellipse cx="164" cy="374" rx="13" ry="19" fill="#fbe6e2" opacity="0.35" transform="rotate(10 164 348)"/>
      <ellipse cx="348" cy="374" rx="13" ry="19" fill="#fbe6e2" opacity="0.35" transform="rotate(-10 348 348)"/>

      <!-- EARS -->
      <g transform="translate(226,130) rotate(-20)">
        <use href="#earPath" fill="url(#furEar)"/>
        <use href="#earPath" fill="url(#innerEar)" transform="translate(0,20) scale(0.6)"/>
        <use href="#earPath" fill="none" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2"
             transform="translate(4,10) scale(0.86)"/>
      </g>
      <g transform="translate(286,130) rotate(20)">
        <use href="#earPath" fill="url(#furEar)"/>
        <use href="#earPath" fill="url(#innerEar)" transform="translate(0,20) scale(0.6)"/>
        <use href="#earPath" fill="none" stroke="#ffffff" stroke-opacity="0.20" stroke-width="2"
             transform="translate(-4,10) scale(0.86)"/>
      </g>

      <!-- HEAD -->
      <use href="#headShape" fill="url(#furHead)"/>
      <g clip-path="url(#headClip)">
        <ellipse cx="210" cy="150" rx="60" ry="44" fill="url(#headHi)"/>
        <ellipse cx="256" cy="294" rx="108" ry="54" fill="url(#softShade)"/>
        <ellipse cx="330" cy="250" rx="52" ry="52" fill="url(#softShade)" opacity="0.55"/>
      </g>

    </g>

    <!-- ================= GENTLE FACE ================= -->
    <g id="face">
      <!-- soft muzzle -->
      <ellipse cx="256" cy="236" rx="50" ry="37" fill="url(#muzzleGrad)"/>

      <!-- blush cheeks -->
      <ellipse cx="205" cy="238" rx="31" ry="19" fill="url(#blush)"/>
      <ellipse cx="307" cy="238" rx="31" ry="19" fill="url(#blush)"/>

      <!-- eyes -->
      <ellipse cx="224" cy="201" rx="7.6" ry="9.8" fill="#453533"/>
      <ellipse cx="288" cy="201" rx="7.6" ry="9.8" fill="#453533"/>
      <ellipse cx="221.6" cy="197.4" rx="2.5" ry="2.9" fill="#ffffff" opacity="0.88"/>
      <ellipse cx="285.6" cy="197.4" rx="2.5" ry="2.9" fill="#ffffff" opacity="0.88"/>
      <ellipse cx="226.4" cy="205.5" rx="1.4" ry="1.6" fill="#ffffff" opacity="0.30"/>
      <ellipse cx="290.4" cy="205.5" rx="1.4" ry="1.6" fill="#ffffff" opacity="0.30"/>

      <!-- nose -->
      <path d="M256 221 C261 221 265 224 264 228 C263 232 258 236 256 237
               C254 236 249 232 248 228 C247 224 251 221 256 221 Z"
            fill="#cf918d"/>
      <path d="M255 222.5 C258 222.2 261 223.6 262 226"
            stroke="#f8d4d0" stroke-width="1.7" fill="none" stroke-linecap="round" opacity="0.85"/>

      <!-- little smile -->
      <path d="M256 237 L256 242
               M256 242 C251 248 244 247 242 241
               M256 242 C261 248 268 247 270 241"
            stroke="#c4837f" stroke-width="2.4" fill="none" stroke-linecap="round"/>

      <!-- chin highlight -->
      <ellipse cx="256" cy="258" rx="22" ry="9" fill="#ffffff" opacity="0.16"/>
    </g>

    <!-- ================= PLUSH TEXTURE ================= -->
    <g clip-path="url(#bunnyClip)" style="mix-blend-mode:soft-light">
      <rect width="512" height="512" filter="url(#grain)" opacity="0.55"/>
      <rect width="512" height="512" filter="url(#mottle)" opacity="0.45"/>
    </g>

  </g>

  <!-- ================= LIGHTING ================= -->
  <rect width="512" height="512" fill="url(#warmLight)" pointer-events="none"/>
  <rect width="512" height="512" fill="url(#vignette)" pointer-events="none"/>
</svg>`;
}