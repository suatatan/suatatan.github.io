'use strict';
const NAME='suatatan-youtube-universitesi-v1';
const FILES=['./','./index.html','./style.css','./app.js','./videos.json','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(NAME).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('suatatan-youtube-universitesi-')&&key!==NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
  const cache=await caches.open(NAME);
  try{
   const response=await fetch(req,{cache:'no-cache'});
   if(response.ok&&response.type==='basic'&&(FILES.includes(url.href)||req.mode==='navigate'))await cache.put(req,response.clone());
   return response;
  }catch{
   const hit=await cache.match(req);
   if(hit)return hit;
   if(req.mode==='navigate'){const shell=await cache.match(new URL('./',self.registration.scope).href);if(shell)return shell;}
   return new Response('Offline',{status:503});
  }
 })());
});
