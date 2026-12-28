const C='entreno-v4';
const FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","fonts/oswald-latin.woff2","videos/abd.mp4","videos/adu.mp4","videos/banca.mp4","videos/cajon.mp4","videos/curl.mp4","videos/dbug.mp4","videos/dom.mp4","videos/ext.mp4","videos/face.mp4","videos/gem.mp4","videos/hip.mp4","videos/hom.mp4","videos/incl.mp4","videos/isq.mp4","videos/jal.mp4","videos/lat.mp4","videos/pall.mp4","videos/plan.mp4","videos/plat.mp4","videos/pren.mp4","videos/rdl.mp4","videos/rdl1.mp4","videos/remS.mp4","videos/remo.mp4","videos/slr.mp4","videos/tri.mp4","videos/martillo.mp4","videos/frances.mp4","videos/tke.mp4","videos/pren1.mp4","videos/pared.mp4"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function ranged(req,res){
  const range=req.headers.get('range');if(!range)return res;
  const buf=await res.arrayBuffer();const m=/bytes=(\d*)-(\d*)/.exec(range);
  const size=buf.byteLength;let s=m&&m[1]?parseInt(m[1]):0;let e=m&&m[2]?parseInt(m[2]):size-1;e=Math.min(e,size-1);
  return new Response(buf.slice(s,e+1),{status:206,headers:{'Content-Type':'video/mp4','Content-Range':'bytes '+s+'-'+e+'/'+size,'Content-Length':String(e-s+1),'Accept-Ranges':'bytes'}});
}
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const key=new Request(u.pathname.endsWith('/')?u.pathname:u.href.split('#')[0].split('?')[0]);
    const hit=await caches.match(key,{ignoreSearch:true});
    if(hit)return u.pathname.endsWith('.mp4')?ranged(e.request,hit):hit;
    try{return await fetch(e.request)}catch(err){return caches.match('index.html')}
  })());
});
