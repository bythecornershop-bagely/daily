'use strict'
// Exact allowlist of shell assets. Auth, destination and data never enter this cache.
const key='bagely-launcher-v4-'+self.registration.scope
const files=['./','./index.html','./style.css','./start.js','./manifest.webmanifest?v=4','./Rubik-Bold.woff2','./bagely-180.png','./bagely-192.png','./bagely-512.png','./bagely-maskable.png']
const paths=new Set(files.map(path=>new URL(path,self.registration.scope).href))
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('bagely-launcher-v2-'+self.registration.scope),caches.delete('bagely-launcher-v3-'+self.registration.scope)])))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!paths.has(req.url))return
 event.respondWith((async()=>{
  const cache=await caches.open(key)
  try{
   const r=await fetch(req,{cache:'no-store'})
   if(r.ok&&!r.redirected&&r.type==='basic'&&r.url===req.url)await cache.put(req,r.clone())
   return r
  }catch{
   return await cache.match(req)||Response.error()
  }
 })())
})
