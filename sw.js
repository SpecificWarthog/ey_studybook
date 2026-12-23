/* Bump VERSION when changing app files. Relative URLs support project pages. */
const VERSION='v1';
const PREFIX='ey-studybook:'+new URL(self.registration.scope).pathname+':';
const CACHE=PREFIX+VERSION;
const ROOT=self.registration.scope;
const files=['./','./index.html','./style.css','./data.js','./local-data.js','./app.js','./pwa.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
const urls=files.map(path=>new URL(path,ROOT).href);
const shell=new URL('./index.html',ROOT).href;
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||!url.href.startsWith(ROOT))return;
  if(req.mode==='navigate'){
    if(url.pathname!==new URL(ROOT).pathname&&url.pathname!==new URL(shell).pathname)return;
    event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(shell))||fetch(req)));
    return;
  }
  url.search='';url.hash='';
  if(!urls.includes(url.href))return;
  event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(url.href))||fetch(req)));
});
