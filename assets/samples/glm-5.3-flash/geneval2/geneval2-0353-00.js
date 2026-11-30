<style>
  body{margin:0}
  #stage{width:512px;height:512px;position:relative;background:linear-gradient(#bfe6ff 0 60%,#8fce6e 60% 100%);overflow:hidden;font-family:sans-serif}
  .bear{position:absolute;width:70px;height:80px}
  .bear .ear{position:absolute;width:22px;height:22px;border-radius:50%;background:#7a5230;top:0}
  .bear .ear.l{left:4px}.bear .ear.r{right:4px}
  .bear .head{position:absolute;top:10px;left:5px;width:60px;height:55px;border-radius:50%;background:#8a6038}
  .bear .muzzle{position:absolute;top:38px;left:18px;width:34px;height:22px;border-radius:50%;background:#d9b384}
  .bear .eye{position:absolute;top:28px;width:7px;height:7px;border-radius:50%;background:#221a12}
  .bear .eye.l{left:18px}.bear .eye.r{left:45px}
  .bear .nose{position:absolute;top:42px;left:29px;width:12px;height:8px;border-radius:50%;background:#3a2a1a}
  .bear .body{position:absolute;top:58px;left:10px;width:50px;height:38px;border-radius:22px 22px 14px 14px;background:#8a6038}
  .car{position:absolute;width:110px;height:60px}
  .car .body{position:absolute;bottom:12px;left:0;width:110px;height:30px;border-radius:14px 18px 6px 6px;background:#f06fb0;box-shadow:inset 0 -6px 0 #d24f92}
  .car .cabin{position:absolute;bottom:38px;left:22px;width:60px;height:22px;border-radius:12px 14px 0 0;background:#f78fc1}
  .car .win{position:absolute;bottom:40px;left:27px;width:22px;height:16px;border-radius:6px 6px 0 0;background:#cfe9f7}
  .car .win2{left:53px}
  .car .wheel{position:absolute;bottom:0;width:22px;height:22px;border-radius:50%;background:#222}
  .car .wheel::after{content:'';position:absolute;inset:7px;border-radius:50%;background:#888}
  .car .wheel.f{left:14px}.car .wheel.b{right:14px}
  .car .light{position:absolute;bottom:24px;right:2px;width:8px;height:8px;border-radius:3px;background:#ffe9a8}
</style>
<div id="stage"></div>
<script>
async function render(stage){
  const bears=[80,160,240,320,400,480,560];
  bears.forEach((x,i)=>{
    const b=document.createElement('div');
    b.className='bear';
    b.style.left=(20+(i%4)*85)+'px';
    b.style.top=(70+Math.floor(i/4)*115)+'px';
    b.innerHTML='<div class="ear l"></div><div class="ear r"></div><div class="head"></div><div class="muzzle"></div><div class="eye l"></div><div class="eye r"></div><div class="nose"></div><div class="body"></div>';
    stage.appendChild(b);
  });
  const cars=[0,1,2,3];
  cars.forEach(i=>{
    const c=document.createElement('div');
    c.className='car';
    c.style.left=(300+(i%2)*115)+'px';
    c.style.top=(90+Math.floor(i/2)*130)+'px';
    c.innerHTML='<div class="body"></div><div class="cabin"></div><div class="win"></div><div class="win win2"></div><div class="wheel f"></div><div class="wheel b"></div><div class="light"></div>';
    stage.appendChild(c);
  });
}
render(document.getElementById('stage'));
</script>