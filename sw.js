// Scope-specific cache: independent GitHub Pages repositories cannot delete each other's assets.
const PREFIX='bangunpro:'+self.registration.scope+':',CACHE=PREFIX+'2.2.0-firebase-config.1';
const ASSETS=['./','./index.html','./style.css','./js/app.js','./js/architecture.js','./js/architecture-ui.js','./js/recovery.js','./js/planning.js','./js/workspace.js','./js/walkthrough.js','./js/cloud.js','./js/firebase-config.js','./js/rab-engine.js','./js/smart-rab.js','./js/report.js','./js/xlsx.js','./js/model.js','./js/designer.js','./js/plan.js','./js/storage.js','./js/view3d.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
const known=new Set(ASSETS.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(p=>new Request(p,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data?.type==='ACTIVATE_UPDATE')e.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!known.has(e.request.url)&&e.request.mode!=='navigate')return;if(!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(CACHE).then(async c=>{const match=await c.match(e.request);if(match)return match;if(e.request.mode==='navigate')return await c.match('./index.html')||fetch(e.request);return fetch(e.request);}));});
