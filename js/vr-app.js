/* Vice Replay app layer (studio/siteapp.py): service worker, update prompt, install, offline notice, app bar. */
(function(){var d=document,es=(d.documentElement.lang||"").indexOf("es")===0,N=navigator,W=window;
var T=es?{upd:"Hay una versión nueva de Vice Replay.",go:"Actualizar",later:"Después",off:"Sin conexión: estás viendo una copia guardada.",
inst:"Instalar la app",instd:"Abre Vice Replay como una app: el mapa y tu progreso a un toque.",ios:"En iPhone: toca Compartir y luego «Agregar a pantalla de inicio».",
nav:"Navegación de la app",back:"Atrás",home:"Inicio",map:"Mapa",prog:"Progreso",H:"/es/",M:"/es/guias/mapa-gta-6/",P:"/es/progreso/"}
:{upd:"A new version of Vice Replay is ready.",go:"Update",later:"Later",off:"You're offline: this is a saved copy.",
inst:"Install the app",instd:"Open Vice Replay like an app: the map and your progress one tap away.",ios:"On iPhone: tap Share, then “Add to Home Screen”.",
nav:"App navigation",back:"Back",home:"Home",map:"Map",prog:"Progress",H:"/",M:"/guides/gta-6-map-leonida-places/",P:"/progress/"};
var css=".vr-bar{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;flex-wrap:nowrap;gap:0;margin:0;justify-content:space-around;background:#0d0717;border-top:1px solid #3a2a55;padding:4px 4px calc(4px + env(safe-area-inset-bottom))}"
+".vr-bar a,.vr-bar button{flex:1;min-height:48px;display:flex;align-items:center;justify-content:center;color:#f4ecff;background:none;border:0;font-family:inherit;font-weight:700;font-size:14px;line-height:1.2;text-decoration:none;cursor:pointer}"
+".vr-bar [aria-current]{color:#00e5d2}body.vr-app{padding-bottom:calc(64px + env(safe-area-inset-bottom))}"
+".vr-toast{position:fixed;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:60;max-width:520px;margin:0 auto;background:#1c1030;color:#f4ecff;border:2px solid #ff1f8e;border-radius:14px;padding:12px 14px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;box-shadow:0 6px 24px rgba(0,0,0,.5)}"
+"body.vr-app .vr-toast{bottom:calc(76px + env(safe-area-inset-bottom))}.vr-toast span{flex:1 1 200px}.vr-toast button,.vr-inst button{min-height:44px;padding:8px 16px;border-radius:999px;border:2px solid #00e5d2;background:transparent;color:#00e5d2;font-family:inherit;font-weight:700;font-size:15px;line-height:1;cursor:pointer}"
+".vr-toast button.go{background:#d6006f;border-color:#d6006f;color:#fff}.vr-inst{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin:0 0 16px}.vr-inst small{color:#c9b8e6}";
function style(){if(d.getElementById("vr-app-css"))return;var s=d.createElement("style");s.id="vr-app-css";s.textContent=css;d.head.appendChild(s)}
function ev(n){try{if(localStorage.getItem("vr-no-count")||sessionStorage.getItem("vr-ev-"+n))return;sessionStorage.setItem("vr-ev-"+n,"1")}catch(e){return}
var f=d.createElement("iframe");f.src="/e/"+n+"/";f.hidden=true;f.tabIndex=-1;f.title="";f.setAttribute("aria-hidden","true");d.body.appendChild(f);
setTimeout(function(){if(f.parentNode)f.parentNode.removeChild(f)},8000)}
function toast(msg,go,fn){style();var old=d.querySelector(".vr-toast");if(old)old.remove();var t=d.createElement("div");t.className="vr-toast";t.setAttribute("role","status");
var s=d.createElement("span");s.textContent=msg;t.appendChild(s);if(go){var b=d.createElement("button");b.type="button";b.className="go";b.textContent=go;b.onclick=function(){t.remove();fn()};t.appendChild(b);
var l=d.createElement("button");l.type="button";l.textContent=T.later;l.onclick=function(){t.remove()};t.appendChild(l)}d.body.appendChild(t)}
var app=(W.matchMedia&&W.matchMedia("(display-mode: standalone)").matches)||N.standalone===true;
function bar(){style();d.body.classList.add("vr-app");var n=d.createElement("nav");n.className="vr-bar";n.setAttribute("aria-label",T.nav);
var b=d.createElement("button");b.type="button";b.textContent="← "+T.back;b.onclick=function(){if(history.length>1)history.back();else location.href=T.H};n.appendChild(b);
[[T.home,T.H],[T.map,T.M],[T.prog,T.P]].forEach(function(x){var a=d.createElement("a");a.href=x[1];a.textContent=x[0];if(location.pathname===x[1])a.setAttribute("aria-current","page");n.appendChild(a)});d.body.appendChild(n)}
var here=[T.H,T.P].indexOf(location.pathname)>-1,prompt=null;
function spot(){var m=d.querySelector("main .lede")||d.querySelector(".hrow")||d.querySelector("main h1");return m}
function offer(node){if(app||!here||d.querySelector(".vr-inst"))return;var at=spot();if(!at)return;style();var w=d.createElement("div");w.className="vr-inst";w.appendChild(node);
var s=d.createElement("small");s.textContent=T.instd;w.appendChild(s);at.parentNode.insertBefore(w,at.nextSibling)}
W.addEventListener("beforeinstallprompt",function(e){if(!here)return;e.preventDefault();prompt=e;var b=d.createElement("button");b.type="button";b.textContent="📲 "+T.inst;
b.onclick=function(){if(!prompt)return;prompt.prompt();prompt.userChoice.then(function(){prompt=null;var w=d.querySelector(".vr-inst");if(w)w.remove()})};offer(b)});
W.addEventListener("appinstalled",function(){ev("install");var w=d.querySelector(".vr-inst");if(w)w.remove()});
function start(){try{if(sessionStorage.getItem("vr-ans")){sessionStorage.removeItem("vr-ans");ev("answer")}}catch(e){}
if(app){bar();ev("standalone")}else if(here&&/iphone|ipad|ipod/i.test(N.userAgent)&&!W.MSStream&&!("onbeforeinstallprompt" in W)){var s=d.createElement("span");s.textContent="📲 "+T.ios;offer(s)}
if(N.onLine===false)toast(T.off);W.addEventListener("offline",function(){toast(T.off)});
if(!("serviceWorker" in N))return;var asked=false;
N.serviceWorker.register("/sw.js").then(function(reg){function ask(w){toast(T.upd,T.go,function(){asked=true;w.postMessage("vr-update")})}
if(reg.waiting&&N.serviceWorker.controller)ask(reg.waiting);reg.addEventListener("updatefound",function(){var w=reg.installing;if(w)w.addEventListener("statechange",function(){
if(w.state==="installed"&&N.serviceWorker.controller)ask(w)})})})["catch"](function(){});
N.serviceWorker.addEventListener("controllerchange",function(){if(asked){asked=false;location.reload()}})}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",start);else start()})();
