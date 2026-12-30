const V="pb-51da01b786",T="pbm-39c2128f5b",F=["./", "app.css", "app.js", "data/a.js", "data/b1.js", "data/b2.js", "data/b3.js", "data/b4.js", "data/lisans.js", "data/mi.js", "g/bayrakK.webp", "g/in-ext.woff2", "g/in.woff2", "kur.js", "manifest.webmanifest", "on.js", "simge/192.png", "simge/32.png", "simge/512.png", "simge/apple-180.png", "simge/maske-512.png", "sitemap.xml"];
const al=u=>new Request(u,{cache:'reload'});
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(al))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=await caches.keys();let L=[];
  for(const x of k)if(x.startsWith('pbm-')&&x!==T){L.push(...(await(await caches.open(x)).keys()).map(r=>r.url));await caches.delete(x)}else if(x.startsWith('pb-')&&x!==V)await caches.delete(x);
  await self.clients.claim();if(L.length){const c=await caches.open(T);(async()=>{for(const u of L)try{await c.add(al(u))}catch{}})()}})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;const m=u.pathname.includes('/data/m/'),ana=r.mode==='navigate'&&/^\/(index\.html)?$/.test(u.pathname);if(r.mode==='navigate'&&!ana)return e.respondWith(fetch(r).catch(()=>Response.redirect('/',302)));
  e.respondWith((async()=>{const c=await caches.open(m?T:V),z=await c.match(ana?'./':r,{ignoreSearch:true});if(z)return z;const y=await fetch(r);if(m&&y.ok)await c.put(r,y.clone());return y})())});
