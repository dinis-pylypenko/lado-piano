const prefix='lado-'+self.registration.scope+'-',name=prefix+'1';
self.addEventListener('install',e=>e.waitUntil(
 caches.open(name).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./192.png','./512.png'])).then(()=>self.skipWaiting())
));
self.addEventListener('activate',e=>e.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const cache=await caches.open(name);
 try{
 const response=await fetch(e.request);
 if(response.ok&&[self.registration.scope,self.registration.scope+'index.html'].includes(e.request.url))await cache.put(e.request,response.clone());
 return response;
 }catch(err){return (await cache.match(e.request,{ignoreSearch:true}))||Response.error()}
 })())
});
