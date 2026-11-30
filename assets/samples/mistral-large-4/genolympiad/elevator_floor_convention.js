async function render(stage) {
  stage.style.cssText = 'position:relative;width:512px;height:512px;overflow:hidden;background:radial-gradient(circle at 50% 32%,#d8d2c8 0%,#9b958c 58%,#5c5751 100%);font-family:Arial,Helvetica,sans-serif;';

  const vignette = document.createElement('div');
  vignette.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,rgba(0,0,0,0) 52%,rgba(0,0,0,.42) 100%);pointer-events:none;';
  stage.appendChild(vignette);

  const panel = document.createElement('div');
  panel.style.cssText = 'position:absolute;left:34px;top:4px;width:444px;height:504px;border-radius:18px;' +
    'background:repeating-linear-gradient(90deg,rgba(255,255,255,.075) 0 1px,rgba(0,0,0,.055) 1px 2px),linear-gradient(135deg,#eef0f3 0%,#b8bcc3 26%,#f4f5f7 48%,#878d96 78%,#c9ccd2 100%);' +
    'box-shadow:0 22px 48px rgba(0,0,0,.62),inset 0 1px 0 rgba(255,255,255,.75),inset 0 -3px 8px rgba(0,0,0,.38),inset 0 0 0 1px rgba(60,65,72,.55);';
  stage.appendChild(panel);

  const shine = document.createElement('div');
  shine.style.cssText = 'position:absolute;inset:0;border-radius:18px;background:linear-gradient(112deg,rgba(255,255,255,0) 34%,rgba(255,255,255,.20) 47%,rgba(255,255,255,.04) 55%,rgba(255,255,255,0) 66%);pointer-events:none;';
  panel.appendChild(shine);

  function screw(x, y, rot) {
    const s = document.createElement('div');
    s.style.cssText = 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:18px;height:18px;border-radius:50%;' +
      'background:radial-gradient(circle at 35% 30%,#ffffff 0%,#c7cbd1 38%,#6f757e 78%,#3f454d 100%);' +
      'box-shadow:inset 0 -2px 3px rgba(0,0,0,.55),0 1px 2px rgba(255,255,255,.35);';
    const slot = document.createElement('div');
    slot.style.cssText = 'position:absolute;left:2px;right:2px;top:8px;height:2px;background:#2c3138;border-radius:2px;transform:rotate(' + rot + 'deg);box-shadow:0 1px 0 rgba(255,255,255,.35);';
    s.appendChild(slot);
    panel.appendChild(s);
  }
  screw(18, 18, 24);
  screw(408, 18, -38);
  screw(18, 468, 67);
  screw(408, 468, -12);

  const strip = document.createElement('div');
  strip.style.cssText = 'position:absolute;left:150px;top:24px;width:144px;height:8px;border-radius:5px;background:linear-gradient(180deg,rgba(0,0,0,.22),rgba(255,255,255,.35));box-shadow:inset 0 1px 2px rgba(0,0,0,.35);';
  panel.appendChild(strip);

  const well = document.createElement('div');
  well.style.cssText = 'position:absolute;left:0;right:0;top:46px;bottom:58px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;';
  panel.appendChild(well);

  const floorsDescending = [16, 15, 14, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
  for (const n of floorsDescending) {
    const b = document.createElement('div');
    b.style.cssText = 'width:23px;height:23px;border-radius:50%;flex:0 0 auto;display:flex;align-items:center;justify-content:center;' +
      'background:radial-gradient(circle at 34% 28%,#ffffff 0%,#d6dade 34%,#9aa0a9 68%,#5f656e 100%);' +
      'border:1px solid #555b64;' +
      'box-shadow:inset 0 2px 3px rgba(255,255,255,.85),inset 0 -3px 5px rgba(0,0,0,.42),0 2px 4px rgba(0,0,0,.5),0 0 0 2px rgba(35,39,45,.28);';
    const label = document.createElement('span');
    label.textContent = String(n);
    label.style.cssText = 'font-weight:700;color:#151b23;font-size:' + (n > 9 ? '10px' : '11.5px') + ';line-height:1;text-shadow:0 1px 0 rgba(255,255,255,.38);letter-spacing:-.2px;';
    b.appendChild(label);
    well.appendChild(b);
  }

  const caption = document.createElement('div');
  caption.textContent = 'United States';
  caption.style.cssText = 'position:absolute;left:0;right:0;bottom:20px;text-align:center;font-size:14px;font-weight:600;letter-spacing:2.5px;color:#3f454d;text-shadow:0 1px 0 rgba(255,255,255,.5),0 -1px 1px rgba(0,0,0,.25);';
  panel.appendChild(caption);
}