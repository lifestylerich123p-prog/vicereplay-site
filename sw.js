/* Vice Replay service worker caa215b0cf (studio/siteapp.py) */
var V="caa215b0cf",SHELL="vr-shell-"+V,PAGES="vr-pages-v1",FILES="vr-files-v1",MAXP=40,MAXF=150;
var TILES="vr-tiles-v1",MAXT=250,SKIN="vr-skin-v1",MAXS=6,WAIT=8000;
var HOMES=/^\/(?:es\/)?(?:progress\/|progreso\/|guides\/gta-6-map-leonida-places\/|guias\/mapa-gta-6\/)?$/;
var PRE=["/offline/","/icons/icon-192.png","/favicon.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(SHELL).then(function(c){return c.addAll(PRE)}))});
self.addEventListener("message",function(e){if(e.data==="vr-update")self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){
return k.indexOf("vr-shell-")===0&&k!==SHELL}).map(function(k){return caches["delete"](k)}))}).then(function(){return self.clients.claim()}))});
function key(u){return u.origin+u.pathname}
function path(k){return new URL(k.url).pathname}
function savedText(){return caches.open(PAGES).then(function(c){return c.keys().then(function(ks){return Promise.all(ks.map(function(k){return c.match(k).then(function(r){return r?r.text():""})}))})}).then(function(l){return l.join(" ")})}
function trim(name,max){return caches.open(name).then(function(c){return c.keys().then(function(ks){var x=ks.length-max;if(x<=0)return;
if(name===PAGES)ks=ks.filter(function(k){return!HOMES.test(path(k))});if(name===FILES)ks=ks.filter(function(k){return!/\.(?:js|css|json|woff2)$/.test(path(k))});ks=ks.slice(0,x);
return(name===SKIN?savedText():Promise.resolve("")).then(function(t){return Promise.all(ks.filter(function(k){return t.indexOf(path(k))<0}).map(function(k){return c["delete"](k)}))})})})}
function keep(name,max,k,res){if(!res||!res.ok||res.type!=="basic"||res.redirected||res.status!==200)return;
var cc=res.headers.get("Cache-Control")||"";if(/no-store/.test(cc))return;var copy=res.clone();
caches.open(name).then(function(c){return c.put(k,copy)}).then(function(){return trim(name,max)})["catch"](function(){})}
function oldPage(u){return caches.match(key(u),{cacheName:PAGES}).then(function(hit){
return hit||(/\/$|\.[a-z0-9]+$/i.test(u.pathname)?hit:caches.match(key(u)+"/",{cacheName:PAGES}))})}
function tile(u){return /^\/img\/map\//.test(u.pathname)}
function oldFile(u){return caches.match(key(u),{cacheName:tile(u)?TILES:FILES}).then(function(hit){return hit||(tile(u)?caches.match(key(u),{cacheName:FILES}):hit)})}
function page(req,u){return fetch(req).then(function(res){keep(PAGES,MAXP,key(u),res);
return res.status<500?res:oldPage(u).then(function(hit){return hit||res})})["catch"](function(){
return oldPage(u).then(function(hit){return hit||caches.match("/offline/")}).then(function(hit){
return hit||new Response("Offline",{status:503,headers:{"Content-Type":"text/plain"}})})})}
function netFirst(req,u){return fetch(req).then(function(res){keep(tile(u)?TILES:FILES,tile(u)?MAXT:MAXF,key(u),res);
return res.status<500?res:oldFile(u).then(function(hit){return hit||res})})["catch"](function(err){
return oldFile(u).then(function(hit){if(hit)return hit;throw err})})}
function unlessSilent(net,old,u){return new Promise(function(ok,no){var t=setTimeout(function(){old(u).then(function(hit){if(hit)ok(hit)})["catch"](function(){})},WAIT);
net.then(function(r){clearTimeout(t);ok(r)},function(x){clearTimeout(t);no(x)})})}
function cacheFirst(req,u){var s=/^\/skin\//.test(u.pathname),n=s?SKIN:FILES;return caches.match(key(u),{cacheName:n}).then(function(hit){return hit||fetch(req).then(function(res){
keep(n,s?MAXS:MAXF,key(u),res);return res})})}
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);
if(u.origin!==self.location.origin)return;if(/^\/(?:e|v)\//.test(u.pathname)||u.pathname==="/sw.js")return;
if(r.headers.get("range")||/\.(?:mp4|webm|mov|m4v|mp3)$/i.test(u.pathname))return;
if(r.mode==="navigate"){e.respondWith(unlessSilent(page(r,u),oldPage,u));return}
if(/^\/(?:fonts|icons|skin)\//.test(u.pathname)){e.respondWith(cacheFirst(r,u));return}
if(/\.(?:js|css|json|png|jpe?g|webp|avif|svg|ico|woff2?)$/i.test(u.pathname))e.respondWith(unlessSilent(netFirst(r,u),oldFile,u))});
