async function render(stage) {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'width:512px;height:512px;position:relative;display:flex;align-items:center;justify-content:center;';
  stage.appendChild(wrap);

  // Panel plate
  const panel = document.createElement('div');
  panel.style.cssText = `width:190px;height:470px;border-radius:14px;position:relative;
    background:linear-gradient(160deg,#c9ced4 0%,#9aa0a8 40%,#7d838b 75%,#a8adb4 100%);
    box-shadow:0 10px 30px rgba(0,0,0,.7), inset 0 1px 2px rgba(255,255,255,.8), inset 0 -2px 4px rgba(0,0,0,.35);`;
  wrap.appendChild(panel);

  // inner recessed bezel
  const bezel = document.createElement('div');
  bezel.style.cssText = `position:absolute;top:38px;left:22px;right:22px;bottom:70px;border-radius:10px;
    background:linear-gradient(180deg,#55595f,#33363a);
    box-shadow: inset 0 3px 8px rgba(0,0,0,.7);`;
  panel.appendChild(bezel);

  // Buttons grid: lowest at bottom
  const numbers = [16,15,14,12,11,10,9,8,7,6,5,4,3,2,1];
  const btns = [];
  numbers.forEach((n) => {
    const holder = document.createElement('div');
    holder.style.cssText = 'display:flex;justify-content:center;';
    const b = document.createElement('div');
    b.className = 'flbtn';
    b.dataset.n = n;
    b.textContent = n;
    b.style.cssText = `width:52px;height:52px;border-radius:50%;margin:0 auto;
      display:flex;align-items:center;justify-content:center;
      font-family:'Helvetica Neue',Arial,sans-serif;font-weight:700;font-size:22px;color:#4b3c1e;
      background:radial-gradient(circle at 35% 30%, #fff3c4 0%, #ffd75e 45%, #c99a1e 100%);
      box-shadow:0 2px 4px rgba(0,0,0,.6), inset 0 2px 3px rgba(255,255,255,.7), inset 0 -3px 5px rgba(120,80,0,.5);
      cursor:pointer;user-select:none;`;
    b.addEventListener('mousedown', () => {
      b.style.boxShadow = 'inset 0 3px 6px rgba(0,0,0,.5)';
      b.style.filter = 'brightness(1.15)';
      b.style.transform = 'scale(.96)';
      b.style.background = 'radial-gradient(circle at 50% 50%, #fffbe0 0%, #ffe069 60%, #e0b030 100%)';
    });
    const up = () => {
      b.style.boxShadow = '0 2px 4px rgba(0,0,0,.6), inset 0 2px 3px rgba(255,255,255,.7), inset 0 -3px 5px rgba(120,80,0,.5)';
      b.style.filter = '';
      b.style.transform = '';
      b.style.background = 'radial-gradient(circle at 35% 30%, #fff3c4 0%, #ffd75e 45%, #c99a1e 100%)';
    };
    b.addEventListener('mouseup', up);
    b.addEventListener('mouseleave', up);
    holder.appendChild(b);
    bezel.appendChild(holder);
    btns.push(holder);
  });
  bezel.style.display = 'flex';
  bezel.style.flexDirection = 'column';
  bezel.style.justifyContent = 'space-evenly';
  bezel.style.padding = '4px 0';

  // Braille-ish dots + label plate
  const label = document.createElement('div');
  label.style.cssText = `position:absolute;bottom:12px;left:0;right:0;text-align:center;
    font-family:'Helvetica Neue',Arial,sans-serif;font-weight:800;font-size:13px;letter-spacing:2px;
    color:#3a3e44;text-shadow:0 1px 0 rgba(255,255,255,.6);`;
  label.textContent = 'UNITED STATES';
  panel.appendChild(label);

  const topLabel = document.createElement('div');
  topLabel.style.cssText = `position:absolute;top:10px;left:0;right:0;text-align:center;
    font-family:Arial,sans-serif;font-size:10px;letter-spacing:3px;color:#55595f;
    text-shadow:0 1px 0 rgba(255,255,255,.5);`;
  topLabel.textContent = 'ELEVATOR';
  panel.appendChild(topLabel);

  // ambient light highlight
  const sheen = document.createElement('div');
  sheen.style.cssText = `position:absolute;top:0;left:0;width:512px;height:512px;pointer-events:none;
    background:linear-gradient(115deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,0) 35%);`;
  wrap.appendChild(sheen);
}
render(document.getElementById('stage'));