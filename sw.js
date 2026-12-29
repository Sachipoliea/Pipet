// önce internet (güncellemeler hemen gelsin), internet yoksa önbellek
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.headers.has('range'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.status===200){const k=r.clone();caches.open('kk').then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)));
});
