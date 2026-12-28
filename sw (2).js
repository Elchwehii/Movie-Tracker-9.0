/* Harry’s Chamber service worker.
   Navigations go to the network first, so a new deploy is picked up on the next open; the saved shell is the
   offline fallback. Static assets are served from the cache and refreshed in the background. */
const C="mt-v41",A=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
const OK=["index.html","manifest.webmanifest","icon-192.png","icon-512.png"],base=u=>new URL(u,location.href).pathname.split("/").pop()||"index.html";
const clean=async r=>r.redirected?new Response(await r.blob(),{status:200,headers:{"content-type":r.headers.get("content-type")||"text/html"}}):r;
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>fetch(new Request(u,{cache:"reload"})).then(async r=>{if(r.ok)await c.put(u,await clean(r))}).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("mt-v")&&x!=C).map(x=>caches.delete(x)))).then(()=>caches.open(C).then(c=>c.keys().then(ks=>Promise.all(ks.filter(r=>!OK.includes(base(r.url))||new URL(r.url).search).map(r=>c.delete(r))))))
 .then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!="GET"||new URL(q.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),nav=q.mode=="navigate";
  if(nav){try{const r=await fetch(q);if(r&&r.ok&&r.type=="basic"){e.waitUntil(c.put("index.html",await clean(r.clone())));return r}}catch(_){}
   return(await c.match("index.html"))||(await c.match("./"))||Response.error()}
  const hit=await c.match(q,{ignoreSearch:true});
  const net=fetch(q).then(r=>{if(r.ok&&r.type=="basic"&&OK.includes(base(q.url)))c.put(q,r.clone());return r}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  return(await net)||Response.error()})())});
/* reminders: the page copies them into the "mt-data" cache; Chrome can wake this worker about once a day to check them */
const P=n=>String(n).padStart(2,"0"),T=()=>{const d=new Date();return d.getFullYear()+"-"+P(d.getMonth()+1)+"-"+P(d.getDate())};
const AD=(s,n)=>{const[y,m,d]=s.split("-").map(Number),x=new Date(y,m-1,d+n);return x.getFullYear()+"-"+P(x.getMonth()+1)+"-"+P(x.getDate())};
const DM=d=>+d.slice(8,10)+" "+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+d.slice(5,7)-1]+" "+d.slice(0,4);
async function daily(){const c=await caches.open("mt-data"),r=await c.match("/__rem");if(!r)return;const st=await r.json(),t=T();let ch=0;st.sent=st.sent||{};
 for(const id in st.rem){const q=st.rem[id];if(!q.d||q.d.length!=10)continue;for(const o of q.off){const k=id+":"+o+":"+q.d;
  if(t>=AD(q.d,-o)&&t<=AD(q.d,2)&&!st.sent[k]){st.sent[k]=1;ch=1;await self.registration.showNotification(q.n,{body:o==0?"Out today! 🎬":o==1?"Comes out tomorrow":"Out in "+o+" days ("+DM(q.d)+")",tag:k,icon:"icon-192.png",badge:"icon-192.png"})}}}
 if(ch)await c.put("/__rem",new Response(JSON.stringify(st),{headers:{"content-type":"application/json"}}))}
self.addEventListener("periodicsync",e=>{if(e.tag=="mt-daily")e.waitUntil(daily())});
self.addEventListener("push",e=>{let j={};try{j=e.data?e.data.json():{}}catch(x){try{j={notification:{body:e.data.text()}}}catch(y){j={}}}
 const n=j.notification||{},d=j.data||{},o={body:n.body||d.body||"",icon:"icon-192.png",badge:"icon-192.png",data:{url:d.url||(j.fcmOptions&&j.fcmOptions.link)||"./"}};
 if(d.id){o.tag=String(d.id);o.renotify=true}
 e.waitUntil(self.registration.showNotification(n.title||d.title||"Harry’s Chamber",o))});
self.addEventListener("notificationclick",e=>{const d=e.notification.data||{},u=d.url||"./";e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{const w=l.find(c=>c.url.indexOf(self.registration.scope)===0&&"navigate" in c);if(u!=="./"&&w)return w.focus().then(()=>w.navigate(new URL(u,self.registration.scope).href)).catch(()=>w.focus());return l.length?l[0].focus():self.clients.openWindow(new URL(u,self.registration.scope).href)}))});

