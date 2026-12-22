const C='budget-v1';
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||![location.host,'www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'].includes(u.host))return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-192.png','https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js','https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js','https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js'])))});
