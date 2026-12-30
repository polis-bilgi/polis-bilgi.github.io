(()=>{
window.PWA=1;const tam=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
if('serviceWorker'in navigator&&location.protocol!=='file:'){
  const eski=!!navigator.serviceWorker.controller,t0=Date.now();let yeni=0;
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>{if(document.hidden){if(yeni)location.reload()}else r.update().catch(()=>{})})).catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!eski||yeni)return;yeni=1;if(Date.now()-t0<4000&&!location.hash.slice(1))location.reload()});
}
if(tam){setTimeout(async()=>{if(navigator.connection?.saveData||!navigator.serviceWorker?.controller||!window.MI)return;for(const l of MI.l){try{await fetch('data/m/'+l.k+'.js')}catch{return}await new Promise(r=>setTimeout(r,60))}},6000);return}
let sus=0;try{sus=+localStorage.getItem('pb-kur')||0}catch{}
if(Date.now()-sus<14*864e5)return;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),and=/Android/.test(navigator.userAgent);
if(!ios&&!and)return;
const st=document.createElement('style');st.textContent='#kur{position:fixed;left:12px;right:12px;bottom:calc(4.5rem + env(safe-area-inset-bottom));z-index:9;max-width:480px;margin:auto;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:12px;box-shadow:var(--sh2);padding:14px;display:flex;gap:12px;align-items:center;font-size:.875rem;line-height:1.45}#kur img{width:44px;height:44px;border-radius:10px;flex:none}#kur b{display:block;font-size:.9375rem}#kur div{flex:1}#kur .ek{background:var(--btn);color:#fff;font-weight:500;border-radius:8px;padding:0 16px;min-height:44px}#kur .kp{width:44px;height:44px;margin:-6px -8px -6px 0;text-align:center;font-size:24px;color:var(--soft);flex:none}';document.head.append(st);
const K=document.createElement('div');K.id='kur';K.setAttribute('role','region');K.setAttribute('aria-label','Telefona ekleme');
K.innerHTML='<img src="simge/192.png" alt=""><div><b>Telefonuna ekle</b><span></span></div><button class="ek" hidden>Ekle</button><button class="kp" aria-label="Kapat">×</button>';
K.querySelector('span').textContent=ios?'Paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokun.':'Tarayıcı menüsünden “Ana ekrana ekle”ye dokun.';
const kapat=()=>{K.remove();try{localStorage.setItem('pb-kur',Date.now())}catch{}},goster=()=>{K.hidden=!!location.hash.slice(1)};
K.querySelector('.kp').onclick=kapat;document.body.append(K);goster();addEventListener('hashchange',goster);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();const b=K.querySelector('.ek');b.hidden=false;K.querySelector('span').textContent='Tam ekran açılır, internetsiz çalışır.';b.onclick=async()=>{e.prompt();await e.userChoice;kapat()}});
addEventListener('appinstalled',kapat);
})();
