/* Vice Replay quick jump: made by studio/quickjump.py, don't edit here */
(function () {
"use strict";
var d = document;
if (!window.HTMLDialogElement || !d.body) return;
var L = "es", K = ["guide", "spot", "place", "vehicle", "answer"], D = null, P = null;
var T = {"name":"Buscar en Vice Replay","ph":"¿A dónde vas?","close":"Cerrar","keys":"Buscar (tecla /)","guide":"Guías","map":"En el mapa","vehicle":"Vehículos","answer":"Respuestas rápidas","upd":"actualizado el","wait":"Cargando la lista…","one":"1 resultado","many":"{n} resultados","top":"Los {n} mejores resultados","none":"No hay nada aquí para “{q}”. Prueba con menos palabras o mira en:","off":"No tienes conexión y la búsqueda todavía no está guardada en este dispositivo. Las páginas que ya abriste siguen funcionando.","err":"La búsqueda no carga en este momento. Estas páginas sí funcionan:","tip":["Se abre con ","/"," en cualquier página. ","↑"," ","↓"," para moverte, ","Enter"," para abrir."],"else":[{"u":"/es/guias/mapa-gta-6/","t":"El mapa y su propia búsqueda"},{"u":"/es/guias/","t":"Todas las guías"}]}, TOOLS = [{"u":"/es/guias/mapa-gta-6/","t":"Mapa de GTA 6","m":"Todos los lugares que marcamos"},{"u":"/es/progreso/","t":"Tu progreso","m":"Lo que ya encontraste"},{"u":"/es/noche/","t":"Reloj nocturno","m":"Qué sale a la hora de tu juego"},{"u":"/es/guias/trucos-gta-6/","t":"Buscador de trucos","m":"Un código, en toda la pantalla"},{"u":"/es/ayuda/","t":"Ayuda de consola y PC","m":"Sonido, controles, monitores"},{"u":"/es/equipo/","t":"Equipo","m":"Qué comprar y qué no hace falta"}];
var VRF = {MIN_TYPO: 5, e1: function (a, b) {
if (a === b) return true;
var la = a.length, lb = b.length;
if (la - lb > 1 || lb - la > 1) return false;
var i = 0;
while (i < la && i < lb && a.charAt(i) === b.charAt(i)) i++;
if (la === lb) {
if (a.slice(i + 1) === b.slice(i + 1)) return true;
return a.charAt(i) === b.charAt(i + 1) && a.charAt(i + 1) === b.charAt(i) && a.slice(i + 2) === b.slice(i + 2);
}
return la > lb ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}};
var SYN={coche:"carro",coches:"carro",auto:"carro",autos:"carro",carros:"carro",vehiculo:"carro",vehiculos:"carro",car:"carro",cars:"carro",vehicle:"carro",vehicles:"carro",
garaje:"cochera",garajes:"cochera",cocheras:"cochera",garage:"cochera",garages:"cochera",truco:"cheat",trucos:"cheat",cheats:"cheat",codes:"cheat",dinero:"money",plata:"money",
transferir:"pasar",transferencia:"pasar",transfiere:"pasar",trasladar:"pasar",migrar:"pasar",mudar:"pasar"};
var STOP={gta:1,"6":1,vi:1,the:1,a:1,de:1,la:1,el:1,en:1,los:1,las:1,in:1,of:1,to:1,how:1,where:1,donde:1,como:1,is:1,y:1,and:1,un:1,una:1};
function n(s){return(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9$]+/g," ")}
function W(s){return n(s).split(" ").filter(Boolean).map(function(w){return SYN[w]||w})}
function IW(s){var o=[];n(s).split(" ").filter(Boolean).forEach(function(w){o.push(w);if(SYN[w])o.push(SYN[w])});return o}
var KW={answer:"answer answers respuesta respuestas faq",guide:"guide guides guia guias",spot:"map mapa spot spots lugar lugares",place:"map mapa place places zona zonas",vehicle:"vehicle vehiculo"};
function e1(a,c){return VRF.e1(a,c)}
function load(){if(D)return Promise.resolve(D);if(!P)P=fetch("/js/search-"+L+".json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){var G={};j.items.forEach(function(x){if(x[0]==="guide")G[x[3]]=x[2]});D=j.items.filter(function(x){return K.indexOf(x[0])>-1}).map(function(x){var c=x[1]||G[x[3].split("#")[0]]||"";return{k:x[0],c:c,t:x[2],u:x[3],a:x[0]==="answer"?x[4]:"",d:x[5]||"",tw:IW(x[2]),w:IW(c+" "+x[4]+" "+(KW[x[0]]||""))}});return D});return P}
function sc(it,q){var s=0;for(var i=0;i<q.length;i++){var t=q[i],m=0,a,w;for(a=0;a<it.tw.length;a++){w=it.tw[a];if(w===t)m=Math.max(m,5);else if(w.indexOf(t)===0)m=Math.max(m,4);else if(t.length>=VRF.MIN_TYPO&&e1(w,t))m=Math.max(m,3)}
if(m<3)for(a=0;a<it.w.length;a++){w=it.w[a];if(w===t||w.indexOf(t)===0)m=Math.max(m,2);else if(t.length>=VRF.MIN_TYPO&&e1(w,t))m=Math.max(m,1)}if(!m)return 0;s+=m}return s}
function own(it,v){var t=" "+n(it.t),s=0;n(v).split(" ").forEach(function(w){if(w&&!STOP[w]&&t.indexOf(" "+w)>=0)s+=.5});return s}
function ok(k,f){return f==="all"||(f==="map"?(k==="spot"||k==="place"):k===f)}
function ask(v){return W(v).filter(function(w){return !STOP[w]})}
function find(d,v,f){var q=ask(v),na=0;return d.map(function(it){return{it:it,s:sc(it,q)}}).filter(function(x){return x.s>0&&ok(x.it.k,f)}).sort(function(x,y){return y.s+own(y.it,v)-x.s-own(x.it,v)})
.filter(function(x){return x.it.k!=="answer"||f==="answer"||++na<=4}).slice(0,12)}
function cut(a){var c=a.lastIndexOf(" ",170);return a.length>180?a.slice(0,c>0?c:170)+"…":a}
var btn = d.querySelector(".vrj"), dlg, input, say, list, from, timer, turn = 0, away = false;
function el(tag, cls, text) {
var e = d.createElement(tag);
if (cls) e.className = cls;
if (text) e.textContent = text;
return e;
}
function tell(text) { if (say.textContent !== text) say.textContent = text; }
function rows(items, cls) {
var ul = el("ul", cls);
items.forEach(function (x) {
var li = el("li"), a = el("a");
a.href = x.u;
a.appendChild(el("b", "", x.t));
if (x.a) a.appendChild(el("span", "", x.a));
if (x.m) a.appendChild(el("small", "", x.m));
if (x.ans) a.setAttribute("data-ans", "");
li.appendChild(a);
ul.appendChild(li);
});
list.appendChild(ul);
}
function tools() { list.textContent = ""; list.scrollTop = 0; rows(TOOLS, "vrj-go"); }
function show(found) {
var order = [], by = {};
found.forEach(function (x) {
var it = x.it, k = it.k === "place" || it.k === "spot" ? "map" : it.k;
if (!by[k]) { by[k] = []; order.push(k); }
by[k].push({u: it.u, t: it.t, a: it.a && cut(it.a), m: [it.c !== T[k] && it.c, it.d && T.upd + " " + it.d].filter(Boolean).join(", "), ans: !!it.a});
});
list.textContent = "";
list.scrollTop = 0;
order.forEach(function (k) { list.appendChild(el("h2", "", T[k])); rows(by[k]); });
list.querySelector("a").className = "vrj-1";
}
function look() {
var v = input.value, my = ++turn;
timer = clearTimeout(timer);
if (!ask(v).length) {
tools();
tell("");
return load().then(function () { return 0; }, failed);
}
if (!D) tell(T.wait);
return load().then(function (all) {
if (my !== turn) return 0;
var r = find(all, v, "all");
if (r.length) { show(r); tell(r.length === 1 ? T.one : (r.length < 12 ? T.many : T.top).replace("{n}", r.length)); }
else { list.textContent = ""; rows(T.else); tell(T.none.replace("{q}", v.trim())); }
return r.length;
}, failed);
function failed() {
P = null;
if (my === turn) { tools(); tell(navigator.onLine === false ? T.off : T.err); }
return 0;
}
}
function leave(a) {
var url = a.href, here = url === location.href && a.hash;
if (a.hasAttribute("data-ans")) try { sessionStorage.setItem("vr-ans", "1"); } catch (e) { /* private window */ }
away = true;
dlg.close();
history.replaceState(null, "");
location.replace(url);
if (here) dispatchEvent(new Event("hashchange"));
}
function links() { return [].slice.call(list.querySelectorAll("a")); }
function keys(e) {
var on = d.activeElement, all = links(), i = all.indexOf(on), mod = e.ctrlKey || e.metaKey;
if (e.isComposing) return;
if (mod && e.key.toLowerCase() === "k") { e.preventDefault(); input.select(); input.focus(); return; }
if (mod || e.altKey) return;
if (e.key === "ArrowDown" && timer && on === input) {
e.preventDefault();
look().then(function () { var a = links()[0]; if (a && dlg.open) a.focus(); });
return;
}
if (e.key === "ArrowDown" || e.key === "ArrowUp") {
i += e.key === "ArrowDown" ? 1 : -1;
if (i < -1 || !all.length) return;
e.preventDefault();
if (i < 0) input.focus(); else if (all[i]) all[i].focus();
} else if (e.key === "Enter" && on === input) {
e.preventDefault();
look().then(function (n) { if (n && dlg.open) leave(links()[0]); });
} else if (i >= 0 && (e.key === "Backspace" || (e.key.length === 1 && e.key !== " "))) input.focus();
}
function fit() { dlg.style.setProperty("--vrj-h", window.visualViewport.height + "px"); }
function build() {
var css = el("style", "", ".vrj-d{position:fixed;inset:0 0 auto;width:100%;max-width:640px;max-height:var(--vrj-h,100dvh);margin:0 auto;padding:0;border:solid #3a2357;border-width:0 0 1px;overflow:hidden;background:#0d0717;color:#f4eefc;font:16px/1.35 var(--body,sans-serif)}.vrj-d[open]{display:flex;flex-direction:column}.vrj-d::backdrop{background:#05020bcc}.vrj-d *{box-sizing:border-box;margin:0}.vrj-top{display:flex;flex:none;padding-top:env(safe-area-inset-top,0);border-bottom:3px solid #ff1f8e}.vrj-top input{flex:1;min-width:0;height:64px;padding:0 0 0 16px;border:0;outline:0;background:none;color:#f4eefc;caret-color:#ff1f8e;font:400 28px/1.3 var(--display,sans-serif)}.vrj-top input::placeholder{color:#b7a9cf;opacity:1}.vrj-top button{padding:0 16px;border:0;background:none;color:#00e5d2;font:700 15px var(--body,sans-serif);cursor:pointer}.vrj-top button:focus-visible{outline:2px solid #00e5d2;outline-offset:-4px}.vrj-say,.vrj-tip{flex:none;overflow-wrap:anywhere;padding:10px 16px 0;color:#b7a9cf;font-size:14px}.vrj-say:empty{padding:0}.vrj-list{overflow-y:auto;overscroll-behavior:contain;padding:8px 0 calc(12px + env(safe-area-inset-bottom,0px))}.vrj-list h2{margin:12px 16px 2px;color:#00e5d2;font:700 14px/1.4 var(--body,sans-serif);letter-spacing:0;text-transform:none}.vrj-list h2::before{content:none}.vrj-list ul,.vrj-list li{gap:0;padding:0;list-style:none}.vrj-list a{display:block;min-height:44px;padding:9px 16px;color:#f4eefc;text-decoration:none;outline:2px solid transparent;outline-offset:-2px;overflow-wrap:anywhere}.vrj-list b,.vrj-list span,.vrj-list small{display:block}.vrj-list span{margin:3px 0;font-size:15px;line-height:1.45}.vrj-list small{color:#b7a9cf;font-size:13px}.vrj-list small::first-letter{text-transform:uppercase}.vrj-list a:hover,.vrj-d:has(input:focus) .vrj-1{background:#21123a}.vrj-list a:focus{background:#d6006f}.vrj-list a:focus small{color:#fff}.vrj-tip{display:none}@media(min-width:600px) and (min-height:481px){.vrj-d{top:9vh;max-height:min(78vh,calc(var(--vrj-h,100vh) - 10vh));border-width:1px;border-radius:14px}}@media(min-width:600px){.vrj-go{display:grid;grid-template-columns:1fr 1fr}}@media(hover:hover) and (pointer:fine) and (min-height:481px){.vrj-tip{display:block;padding:10px 16px;border-top:1px solid #3a2357}.vrj-tip kbd{padding:0 6px;border:1px solid;border-radius:5px;color:#f4eefc;font:inherit}}@media(pointer:coarse){html:has(.vrj-d[open]){overflow:hidden}}@media(prefers-reduced-motion:no-preference){.vrj-d[open]{animation:vrj .16s ease-out}@keyframes vrj{from{transform:translateY(-14px);opacity:0}}}"), top = el("form", "vrj-top"), x = el("button", "", T.close), tip = el("p", "vrj-tip"), down = false;
d.head.appendChild(css);
dlg = el("dialog", "vrj-d");
dlg.setAttribute("aria-label", T.name);
top.setAttribute("role", "search");
input = el("input");
input.type = "text";
input.placeholder = T.ph;
input.setAttribute("aria-label", T.name);
["autocomplete", "autocorrect", "autocapitalize"].forEach(function (k) { input.setAttribute(k, "off"); });
input.spellcheck = false;
input.setAttribute("enterkeyhint", "go");
x.type = "button";
say = el("p", "vrj-say");
say.setAttribute("role", "status");
list = el("div", "vrj-list");
T.tip.forEach(function (w, i) { tip.appendChild(i % 2 ? el("kbd", "", w) : d.createTextNode(w)); });
top.appendChild(input);
top.appendChild(x);
[top, say, list, tip].forEach(function (e) { dlg.appendChild(e); });
d.body.appendChild(dlg);
top.addEventListener("submit", function (e) { e.preventDefault(); });
x.addEventListener("click", function () { dlg.close(); });
input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(look, 120); });
dlg.addEventListener("keydown", keys);
dlg.addEventListener("pointerdown", function (e) { down = e.target === dlg; });
dlg.addEventListener("click", function (e) {
var a = e.target.closest("a");
if (a) { if (!e.button && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) { e.preventDefault(); leave(a); } }
else if (down && e.target === dlg) dlg.close();
});
dlg.addEventListener("close", function () {
clearTimeout(timer);
turn++;
if (away) return;
if (from) from.focus({preventScroll: true});
if (history.state && history.state.vrj) history.back();
});
if (window.visualViewport) { window.visualViewport.addEventListener("resize", fit); fit(); }
}
function open(kept) {
if (!dlg) build();
if (dlg.open) return;
from = d.activeElement && d.activeElement !== d.body ? d.activeElement : btn;
away = false;
if (kept !== true) history.pushState({vrj: 1}, "");
input.value = "";
dlg.showModal();
input.focus();
look();
}
function busy(t) {
return d.querySelector("dialog[open],.vrfull") || d.fullscreenElement || (t && t.closest && t.closest(
"input:not([type=checkbox]):not([type=radio]),textarea,select,[contenteditable],[role=slider],#vrmap,.ct"));
}
addEventListener("popstate", function (e) {
var on = e.state && e.state.vrj;
if (dlg && dlg.open) { if (!on) dlg.close(); } else if (on) open(true);
});
d.addEventListener("keydown", function (e) {
var mod = e.ctrlKey || e.metaKey, k = e.key;
if (e.defaultPrevented || e.repeat || e.isComposing || e.altKey || !k) return;
if (!(mod ? k.toLowerCase() === "k" && !e.shiftKey : k === "/") || busy(e.target)) return;
e.preventDefault();
open();
});
if (btn) {
btn.setAttribute("role", "button");
btn.setAttribute("aria-haspopup", "dialog");
if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
btn.setAttribute("aria-keyshortcuts", "/ Control+K Meta+K");
btn.title = T.keys;
}
btn.addEventListener("click", function (e) {
if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
e.preventDefault();
btn.focus({preventScroll: true});
open();
});
btn.addEventListener("keydown", function (e) { if (e.key === " ") { e.preventDefault(); open(); } });
}
if (history.state && history.state.vrj) open(true);
})();
