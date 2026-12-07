/* Vice Replay service worker c9d0e064f4 (studio/siteapp.py) */
var V="c9d0e064f4",SHELL="vr-shell-"+V,PAGES="vr-pages-v1",FILES="vr-files-v1",MAXP=40,MAXF=150;
var PRE=["/offline/","/icons/icon-192.png","/favicon.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(SHELL).then(function(c){return c.addAll(PRE)}))});
self.addEventListener("message",function(e){if(e.data==="vr-update")self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){
return k.indexOf("vr-shell-")===0&&k!==SHELL}).map(function(k){return caches["delete"](k)}))}).then(function(){return self.clients.claim()}))});
function key(u){return u.origin+u.pathname}
function trim(name,max){return caches.open(name).then(function(c){return c.keys().then(function(ks){var x=ks.length-max;
return Promise.all(ks.slice(0,x>0?x:0).map(function(k){return c["delete"](k)}))})})}
function keep(name,max,k,res){if(!res||!res.ok||res.type!=="basic"||res.redirected||res.status!==200)return;
var cc=res.headers.get("Cache-Control")||"";if(/no-store/.test(cc))return;var copy=res.clone();
caches.open(name).then(function(c){return c.put(k,copy)}).then(function(){return trim(name,max)})["catch"](function(){})}
function page(req,u){return fetch(req).then(function(res){keep(PAGES,MAXP,key(u),res);return res})["catch"](function(){
return caches.match(key(u),{cacheName:PAGES}).then(function(hit){return hit||caches.match("/offline/")}).then(function(hit){
return hit||new Response("Offline",{status:503,headers:{"Content-Type":"text/plain"}})})})}
function netFirst(req,u){return fetch(req).then(function(res){keep(FILES,MAXF,key(u),res);return res})["catch"](function(err){
return caches.match(key(u),{cacheName:FILES}).then(function(hit){if(hit)return hit;throw err})})}
function cacheFirst(req,u){return caches.match(key(u),{cacheName:FILES}).then(function(hit){return hit||fetch(req).then(function(res){
keep(FILES,MAXF,key(u),res);return res})})}
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);
if(u.origin!==self.location.origin)return;if(/^\/(?:e|v)\//.test(u.pathname)||u.pathname==="/sw.js")return;
if(r.headers.get("range")||/\.(?:mp4|webm|mov|m4v|mp3)$/i.test(u.pathname))return;
if(r.mode==="navigate"){e.respondWith(page(r,u));return}
if(/^\/(?:fonts|icons)\//.test(u.pathname)){e.respondWith(cacheFirst(r,u));return}
if(/\.(?:js|css|json|png|jpe?g|webp|avif|svg|ico|woff2?)$/i.test(u.pathname))e.respondWith(netFirst(r,u))});
