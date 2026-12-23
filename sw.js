const cacheName='gpl-preview-080-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icon.svg']))));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 const name=u.pathname.split('/').pop()||'index.html';
 if(!['index.html','manifest.webmanifest','icon.svg'].includes(name))return;
 e.respondWith(fetch(e.request).catch(async()=> (await caches.open(cacheName)).match('./'+name)))
});
