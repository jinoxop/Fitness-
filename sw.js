const C='sys-v15';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon.png','n1.mp3','n2.mp3','n3.mp3','n4.mp3','plank.jpg','crunch.gif','wide-push-up.jpg','russian-twist.gif','normal-push-up.jpg','bar-dips.jpg','decline-push-up.jpg','wall-plank.jpg','wall-handstand-hold.jpg'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.url.includes('mp3quran.net')||e.request.method!='GET'||!e.request.url.startsWith('http'))return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r})))});
