/* Vice Replay app layer (studio/siteapp.py): service worker, update prompt, install, offline notice, app bar. */
(function(){var d=document,es=(d.documentElement.lang||"").indexOf("es")===0,N=navigator,W=window;
var T=es?{upd:"Hay una versión nueva de Vice Replay.",go:"Actualizar",later:"Después",close:"Cerrar",off:"Sin conexión: estás viendo una copia guardada.",
inst:"Instalar la app",instd:"Abre Vice Replay como una app: el mapa y tu progreso a un toque.",ios:"En iPhone o iPad: toca Compartir y luego «Agregar a pantalla de inicio».",
iosb:"La app puede empezar vacía: primero descarga una copia en la página Progreso y después impórtala en la app.",cont:"Continuar",contt:". Se guarda en tu navegador, sin cuenta, con copia de seguridad.",f1:"encontrado",f:"encontrados",s1:"guardado",s:"guardados",find:"Buscar",
nav:"Navegación de la app",back:"Atrás",home:"Inicio",map:"Mapa",prog:"Progreso",H:"/es/",M:"/es/guias/mapa-gta-6/",P:"/es/progreso/"}
:{upd:"A new version of Vice Replay is ready.",go:"Update",later:"Later",close:"Close",off:"You're offline: this is a saved copy.",
inst:"Install the app",instd:"Open Vice Replay like an app: the map and your progress one tap away.",ios:"On iPhone or iPad: tap Share, then “Add to Home Screen”.",
iosb:"The app may start empty: first download a backup on the Progress page, then import it in the app.",cont:"Continue",f1:"found",f:"found",s1:"saved",s:"saved",find:"Search",
nav:"App navigation",back:"Back",home:"Home",map:"Map",prog:"Progress",H:"/",M:"/guides/gta-6-map-leonida-places/",P:"/progress/"};
var css=".vr-bar{position:fixed;left:0;right:0;bottom:0;z-index:1100;display:flex;flex-wrap:nowrap;gap:0;margin:0;justify-content:space-around;background:#0d0717;border-top:1px solid #3a2a55;padding:4px 4px calc(4px + env(safe-area-inset-bottom))}"
+".vr-bar a,.vr-bar button{flex:1;min-height:48px;display:flex;align-items:center;justify-content:center;color:#f4ecff;background:none;border:0;font-family:inherit;font-weight:700;font-size:14px;line-height:1.2;text-decoration:none;cursor:pointer}"
+".vr-bar [aria-current]{color:#00e5d2}body.vr-app{padding-bottom:calc(64px + env(safe-area-inset-bottom))}"
+".vr-toast{position:fixed;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:1200;max-width:520px;margin:0 auto;background:#1c1030;color:#f4ecff;border:2px solid #ff1f8e;border-radius:14px;padding:12px 14px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;box-shadow:0 6px 24px rgba(0,0,0,.5)}"
+"body.vr-app .vr-toast{bottom:calc(76px + env(safe-area-inset-bottom))}.vr-toast span{flex:1 1 200px}.vr-toast button,.vr-inst button{min-height:44px;padding:8px 16px;border-radius:999px;border:2px solid #00e5d2;background:transparent;color:#00e5d2;font-family:inherit;font-weight:700;font-size:15px;line-height:1;cursor:pointer}"
+"@media(forced-colors:active){.vr-bar [aria-current]{border-top:3px solid Highlight}}.vr-toast button.go{background:#d6006f;border-color:#d6006f;color:#fff}.vr-inst{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin:0 0 16px}.vr-inst small{color:#c9b8e6}.vr-cont,.hbtn small.vr-cont{color:#00e5d2;font-weight:700}li .vr-cont{padding:12px 0}";
function style(){if(d.getElementById("vr-app-css"))return;var s=d.createElement("style");s.id="vr-app-css";s.textContent=css;d.head.appendChild(s)}
function ev(n){try{if(localStorage.getItem("vr-no-count")||sessionStorage.getItem("vr-ev-"+n))return;sessionStorage.setItem("vr-ev-"+n,"1")}catch(e){return}
var f=d.createElement("iframe");f.src="/e/"+n+"/";f.hidden=true;f.tabIndex=-1;f.title="";f.setAttribute("aria-hidden","true");d.body.appendChild(f);
setTimeout(function(){if(f.parentNode)f.parentNode.removeChild(f)},8000)}
function toast(msg,go,fn,no){style();var old=d.querySelector(".vr-toast");if(old)old.remove();var t=d.createElement("div");t.className="vr-toast";t.setAttribute("role","status");
var s=d.createElement("span");t.appendChild(s);function btn(x,c,f){var b=d.createElement("button");b.type="button";b.className=c;b.textContent=x;b.onclick=function(){t.remove();if(f)f()};t.appendChild(b)}
if(go){btn(go,"go",fn);btn(T.later,"",no)}else btn(T.close,"");d.body.appendChild(t);setTimeout(function(){s.textContent=msg},50)}
var app=(W.matchMedia&&W.matchMedia("(display-mode: standalone)").matches)||N.standalone===true;
function bar(){style();d.body.classList.add("vr-app");var n=d.createElement("nav");n.className="vr-bar";n.setAttribute("aria-label",T.nav);
var b=d.createElement("button");b.type="button";b.textContent="← "+T.back;b.onclick=function(){if(history.length>1)history.back();else location.href=T.H};n.appendChild(b);
[[T.home,T.H],[T.find,T.H+"#vs"],[T.map,T.M],[T.prog,T.P]].forEach(function(x){var a=d.createElement("a");a.href=x[1];a.textContent=x[0];if(x[0]===T.find)a.onclick=function(e){if(location.pathname===T.H&&find())e.preventDefault()};if(location.pathname===x[1])a.setAttribute("aria-current","page");n.appendChild(a)});d.body.appendChild(n)}
function find(){var v=d.getElementById("vs");if(!v)return false;v.scrollIntoView({block:"start"});v.focus({preventScroll:true});return true}
function held(k){try{var v=JSON.parse(localStorage.getItem(k));return v&&typeof v==="object"?(Array.isArray(v)?v:Object.keys(v)).length:0}catch(e){return 0}}
function cont(){var a=location.pathname===T.H&&d.querySelector('.hact a[href="'+T.P+'"] small,main li a[href="'+T.P+'"]');if(!a)return;var f=held("vr-map-found"),s=held("vr-map-saved"),on=a.className==="vr-cont";
if(!f&&!s&&!on)return;style();var box=a.parentNode,l=[];if(!on){box.style.boxSizing="border-box";box.style.minHeight=box.getBoundingClientRect().height+"px";a._was=box.innerHTML}
if(!f&&!s){box.innerHTML=a._was;return}if(f)l.push(f+" "+(f===1?T.f1:T.f));if(s)l.push(s+" "+(s===1?T.s1:T.s));a.className="vr-cont";a.textContent=T.cont+": "+l.join(" · ");var x=a.nextSibling;if(x&&T.contt)x.nodeValue=T.contt}
function menu(){try{return d.querySelector(".sheet:popover-open")}catch(e){return null}}
function shut(){var m=menu();if(m)m.hidePopover()}
W.addEventListener("pagehide",shut);W.addEventListener("pageshow",function(e){if(e.persisted)shut()});
d.addEventListener("focusin",function(e){var m=menu();if(m&&!m.contains(e.target)&&e.target.matches(":focus-visible"))shut()});
d.addEventListener("keydown",function(e){var m=e.key==="Escape"&&menu();if(m)setTimeout(function(){var b=d.querySelector('[popovertarget="'+m.id+'"]');if(!menu()&&d.activeElement===d.body&&b)b.focus()},0)});
var here=[T.H,T.P].indexOf(location.pathname)>-1,prompt=null;
function spot(){var m=d.querySelector("main .lede")||d.querySelector(".hrow")||d.querySelector("main h1");return m}
function offer(node){if(app||!here||d.querySelector(".vr-inst"))return;var at=spot();if(!at)return;style();var w=d.createElement("div");w.className="vr-inst";w.appendChild(node);
var s=d.createElement("small");s.textContent=T.instd;w.appendChild(s);at.parentNode.insertBefore(w,at.nextSibling)}
W.addEventListener("beforeinstallprompt",function(e){if(!here)return;e.preventDefault();prompt=e;var b=d.createElement("button");b.type="button";b.textContent="📲 "+T.inst;
b.onclick=function(){if(!prompt)return;prompt.prompt();prompt.userChoice.then(function(){prompt=null;var w=d.querySelector(".vr-inst");if(w)w.remove()})};offer(b)});
W.addEventListener("appinstalled",function(){ev("install");var w=d.querySelector(".vr-inst");if(w)w.remove()});
function start(){try{if(sessionStorage.getItem("vr-ans")){sessionStorage.removeItem("vr-ans");ev("answer")}}catch(e){}
if(app){bar();ev("standalone")}else if(here&&(/iphone|ipad|ipod/i.test(N.userAgent)||(/Macintosh/.test(N.userAgent)&&N.maxTouchPoints>1))&&!W.MSStream&&!("onbeforeinstallprompt" in W)){var s=d.createElement("span");
s.textContent="📲 "+T.ios+(held("vr-map-found")||held("vr-map-saved")||held("vr-track-vehicles")?" "+T.iosb:"");offer(s)}
cont();W.addEventListener("pageshow",function(e){if(e.persisted)cont()});if(location.hash==="#vs")find();
function off(){if(!d.querySelector(".vr-toast .go"))toast(T.off)}if(N.onLine===false)off();W.addEventListener("offline",off);
W.addEventListener("online",function(){var t=d.querySelector(".vr-toast");if(t&&!t.querySelector(".go"))t.remove()});
if(!("serviceWorker" in N))return;var asked=false,first=!N.serviceWorker.controller,LATER="vr-upd-later";
function quiet(on){try{if(on===undefined)return sessionStorage.getItem(LATER);if(on)sessionStorage.setItem(LATER,"1");else sessionStorage.removeItem(LATER)}catch(e){return null}}
function keepFirst(){if(!W.caches)return;caches.open("vr-pages-v1").then(function(c){return c.add(location.origin+location.pathname)})["catch"](function(){});
performance.getEntriesByType("resource").forEach(function(r){var u=new URL(r.name);if(u.origin===location.origin&&/\.(?:js|css|json|webp|avif|png|jpe?g|svg|woff2)$/i.test(u.pathname))fetch(r.name)["catch"](function(){})})}
N.serviceWorker.register("/sw.js").then(function(reg){function ask(w){toast(T.upd,T.go,function(){asked=true;w.postMessage("vr-update")},function(){quiet(true)})}
if(reg.waiting&&N.serviceWorker.controller&&!quiet())ask(reg.waiting);reg.addEventListener("updatefound",function(){var w=reg.installing;if(w)w.addEventListener("statechange",function(){
if(w.state==="installed"&&N.serviceWorker.controller){quiet(false);ask(w)}})})})["catch"](function(){});
N.serviceWorker.addEventListener("controllerchange",function(){if(asked){asked=false;location.reload()}else{var g=d.querySelector(".vr-toast .go");if(g)g.parentNode.remove();if(first){first=false;keepFirst()}}})}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",start);else start()})();
