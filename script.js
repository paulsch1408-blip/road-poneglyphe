// ROAD PONEGLYPHE : logique (version JP uniquement, wishlist + collection fusionnées)
(function(){
"use strict";
var $=function(i){return document.getElementById(i)};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var nm=function(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")};
var eur=function(v){return v==null||isNaN(v)?"—":Number(v).toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2})+" €"};
var fd=function(d){if(!d)return"";var p=d.split("-");return p[2]+"/"+p[1]+"/"+p[0]};
var today=function(){return new Date().toISOString().slice(0,10)};

// ----- Catalogue : on ne garde que les versions japonaises -----
var CATJP=CAT.filter(function(c){
  if(c.l&&String(c.l).toUpperCase()!=="JP")return false;
  var u=c.i||"";if(u.indexOf("data:")===0)return true;
  return !/_(EN|FR)[._]/i.test(u);
});
var M={};CATJP.forEach(function(c,i){c._o=i;M[c.id]=c});
var SETS=["Tous"].concat(CATJP.map(function(c){return c.s}).filter(function(v,i,a){return v&&a.indexOf(v)===i}));

// ----- État -----
// items[id] = {s:"w"|"o", a:timestamp ajout, p:[{d,p}] ventes eBay, bp:prix achat, bd:date achat}
var S={items:{},recent:[]},ref=null,unsub=null;
var V={tab:"pm",q:"",mf:"all",ms:"recent",cf:"all",cs:"def",set:"Tous",open:null};

function migrate(d){
  if(!d)return{items:{},recent:[]};
  if(d.v===2)return{items:d.items||{},recent:d.recent||[]};
  var it={},t=Date.now();
  function find(x){var id=x.cid||x.id;if(id&&M[id])return id;
    var n=nm(x.name||x.n),c=x.code||x.c;
    var f=CATJP.filter(function(k){return nm(k.n)===n&&(!c||k.c===c)})[0];return f?f.id:null}
  (d.cards||[]).forEach(function(x,i){var id=find(x);if(id)it[id]={s:"w",a:x.added||t-i*1000,p:x.prices||[]}});
  (d.owned||[]).forEach(function(x,i){var id=find(x);if(!id)return;var o=it[id]||{p:[]};
    o.s="o";o.a=o.a||t-i*1000;o.bp=x.p!=null?x.p:(x.price!=null?x.price:null);o.bd=x.d||x.date||"";it[id]=o});
  return{items:it,recent:d.recent||[]};
}
function pack(){return JSON.parse(JSON.stringify({v:2,items:S.items,recent:S.recent}))}
function apply(d){var m=migrate(d);S.items=m.items;S.recent=m.recent}

var toastT;
function toast(m){var t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){t.hidden=true},2200)}

function save(msg){
  render();if(msg)toast(msg);
  try{localStorage.setItem("op-wl",JSON.stringify(pack()))}catch(e){}
  if(ref)ref.set(pack()).then(function(){$("st").textContent="☁️ Synchronisé entre tes appareils."})
    .catch(function(){$("st").textContent="⚠️ Sauvegarde cloud impossible (copie gardée dans ce navigateur)"});
}

// ----- Firebase (inchangé côté config) -----
var FIREBASE_CONFIG={apiKey:"AIzaSyCC2uqbmJCLi_Nea3euOg9cK13YxPxxvhA",authDomain:"road-poneglyphe.firebaseapp.com",projectId:"road-poneglyphe",storageBucket:"road-poneglyphe.firebasestorage.app",messagingSenderId:"490334205810",appId:"1:490334205810:web:b8143500ed9e245d128feb"};
var OWNER="paul.sch1408@gmail.com",DOCPATH="data/wishlist";
function showLogin(m){$("st").textContent=m;$("lg").hidden=false}
function loadLocal(){var d=null;try{d=JSON.parse(localStorage.getItem("op-wl"))}catch(e){}if(d)apply(d);render()}
async function startCloud(u){
  $("lg").hidden=true;
  if(!u.email||u.email.toLowerCase()!==OWNER){showLogin("⛔ Ce compte n'est pas autorisé.");firebase.auth().signOut();return}
  ref=firebase.firestore().doc(DOCPATH);var d=null,cloud=false;
  try{var s=await ref.get();if(s.exists){d=s.data();cloud=true}}
  catch(e){ref=null;$("st").textContent="⚠️ Accès cloud refusé. Mode local.";loadLocal();return}
  if(!d)try{d=JSON.parse(localStorage.getItem("op-wl"))}catch(e){}
  if(d)apply(d);
  $("st").textContent="☁️ Synchronisé ("+u.email+")";render();
  if((!cloud&&d)||(d&&d.v!==2))ref.set(pack()).catch(function(){});
  if(unsub)unsub();
  unsub=ref.onSnapshot(function(s){if(s.metadata.hasPendingWrites||!s.exists)return;apply(s.data());render()},function(){});
}
function init(){
  try{firebase.initializeApp(FIREBASE_CONFIG)}catch(e){loadLocal();$("st").textContent="Données enregistrées dans ce navigateur uniquement.";return}
  $("lg").onclick=function(){var p=new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(p).catch(function(e){
      if(e&&(e.code==="auth/popup-blocked"||e.code==="auth/operation-not-supported-in-this-environment"))firebase.auth().signInWithRedirect(p);
      else $("st").textContent="⚠️ Connexion impossible : "+(e&&e.code||"erreur")})};
  loadLocal();showLogin("Connecte-toi avec Google pour synchroniser.");
  firebase.auth().onAuthStateChanged(function(u){if(u)startCloud(u);else{ref=null;if(unsub){unsub();unsub=null}showLogin("Connecte-toi avec Google pour synchroniser.")}});
}

// ----- Utilitaires cartes -----
function match(c,q){var h=nm(c.n+" "+c.c+" "+c.s),t=nm(q).split(/\s+/).filter(Boolean);return t.every(function(x){return h.indexOf(x)>-1})}
function sp(it){return(it.p||[]).slice().sort(function(a,b){return a.d<b.d?-1:1})}
function lp(it){var p=sp(it);return p.length?p[p.length-1].p:null}
function clean(n){return n.replace(/\s*\(version 2\)/i,"")}
function links(c){
  var base=clean(c.n)+" "+(c.c||"");
  var q=function(s){return encodeURIComponent(s).replace(/%20/g,"+")};
  return'<div class="lk">'+
   '<a target="_blank" rel="noopener" href="https://www.vinted.fr/catalog?search_text='+q(base+" japonaise")+'">Vinted</a>'+
   '<a target="_blank" rel="noopener" href="https://www.ebay.fr/sch/i.html?_nkw='+q(base+" japanese")+'">eBay</a>'+
   '<a target="_blank" rel="noopener" href="https://www.ebay.fr/sch/i.html?_nkw='+q(base+" japanese")+'&LH_Sold=1&LH_Complete=1">💰 Vendues</a>'+
   '<a target="_blank" rel="noopener" href="https://www.cardmarket.com/fr/OnePiece/Products/Search?searchString='+q(c.c||base)+'">Cardmarket</a>'+
   '<a target="_blank" rel="noopener" href="https://www.leboncoin.fr/recherche?text='+q(base+" jap")+'">leboncoin</a></div>';
}
function spark(ps){if(ps.length<2)return"";var v=ps.map(function(x){return x.p}),mn=Math.min.apply(0,v),mx=Math.max.apply(0,v),r=(mx-mn)||1;
  var pts=v.map(function(y,i){return(i/(v.length-1)*80).toFixed(1)+","+(20-(y-mn)/r*18-1).toFixed(1)}).join(" ");
  return'<svg width="80" height="20" style="vertical-align:middle"><polyline fill="none" stroke="currentColor" stroke-width="1.6" points="'+pts+'"/></svg>'}
function img(c,cls){return'<img loading="lazy" decoding="async" src="'+esc(c.i)+'" alt="'+esc(c.n)+'" data-z="'+c.id+'"'+(cls?' class="'+cls+'"':'')+'>'}

// ----- Actions -----
function setStatus(id,s){
  var it=S.items[id];
  if(!s){if(it&&it.s==="o"&&!confirm("Retirer « "+M[id].n+" » de ta collection ?"))return;delete S.items[id];V.open=null;save("Carte retirée");return}
  if(!it)it=S.items[id]={p:[]};
  it.s=s;it.a=Date.now();
  if(s==="o"){if(!it.bd)it.bd=today()}else{delete it.bp;delete it.bd}
  save(s==="o"?"✅ Ajoutée à ta collection":"🎯 Ajoutée à ta wishlist");
}
function acquire(id,price,date){
  var it=S.items[id]||(S.items[id]={p:[]});
  it.s="o";it.a=Date.now();it.bp=price===""||price==null?null:Number(price);it.bd=date||today();
  V.open=null;save("🎉 « "+M[id].n+" » rejoint ta collection !");
}

// ----- Rendu -----
function render(){renderStats();renderMine();renderCat()}
function counts(){var w=0,o=0,spent=0;Object.keys(S.items).forEach(function(k){if(!M[k])return;var it=S.items[k];
  if(it.s==="o"){o++;spent+=Number(it.bp)||0}else w++});return{w:w,o:o,spent:spent}}
function renderStats(){
  var n=counts(),pct=CATJP.length?Math.round(n.o/CATJP.length*100):0;
  $("mc").textContent="("+(n.w+n.o)+")";$("cc").textContent="("+CATJP.length+")";
  $("stats").innerHTML='<div class="sb"><b>'+n.o+'</b><small>possédées</small></div>'+
   '<div class="sb"><b>'+n.w+'</b><small>recherchées</small></div>'+
   '<div class="sb"><b>'+eur(n.spent)+'</b><small>dépensé</small></div>'+
   '<div class="prog" title="'+pct+'% du catalogue"><i style="width:'+pct+'%"></i></div>'+
   '<div class="mut" style="grid-column:1/-1;text-align:center">'+pct+' % du catalogue SP japonais complété</div>';
}
function renderMine(){
  var ids=Object.keys(S.items).filter(function(k){return M[k]&&(V.mf==="all"||S.items[k].s===V.mf)&&(!V.q||match(M[k],V.q))});
  var price=function(k){var it=S.items[k];return it.s==="o"&&it.bp!=null?it.bp:lp(it)};
  ids.sort(function(a,b){var A=M[a],B=M[b];
    if(V.ms==="az")return A.n.localeCompare(B.n,"fr");
    if(V.ms==="code")return(A.c||"").localeCompare(B.c||"");
    if(V.ms==="pa"||V.ms==="pd"){var u=price(a),v=price(b);if(u==null&&v==null)return 0;if(u==null)return 1;if(v==null)return-1;return V.ms==="pa"?u-v:v-u}
    if(S.items[a].s!==S.items[b].s&&V.mf==="all")return S.items[a].s==="w"?-1:1;
    return(S.items[b].a||0)-(S.items[a].a||0)});
  if(!ids.length){$("ml").innerHTML='<div class="empty">'+(V.q?"Aucune carte ne correspond à ta recherche.":"Rien ici pour l'instant.<br>Va dans le <b>🏴‍☠️ Catalogue</b> et touche 🎯 ou ✅ sur une carte.")+'</div>';return}
  $("ml").innerHTML=ids.map(function(k){
    var c=M[k],it=S.items[k],ps=sp(it),l=ps[ps.length-1],p=ps[ps.length-2],tr="";
    if(l&&p){var df=l.p-p.p,pc=p.p?df/p.p*100:0;tr=' <span class="'+(df>0?"up":"dn")+'">'+(df>0?"▲":"▼")+" "+Math.abs(pc).toFixed(0)+'%</span>'}
    var h='<div class="c '+it.s+'">'+img(c)+'<div class="b"><h3>'+esc(c.n)+'</h3><div class="mut">'+esc(c.c||"")+" · "+esc(c.s||"")+" · 🇯🇵</div>";
    if(it.s==="o"){
      h+='<div class="pr">✅ Acheté '+eur(it.bp)+(it.bd?' <span class="mut">le '+fd(it.bd)+'</span>':'')+'</div>';
      if(l)h+='<div class="mut">Dernière vente eBay : '+eur(l.p)+(it.bp!=null?' ('+(l.p>=it.bp?'<span class="dn">+':'<span class="up">')+eur(l.p-it.bp)+'</span>)':'')+'</div>';
      h+='<div class="act2"><button class="btn" data-a="edit" data-id="'+k+'">✏️ Modifier l\'achat</button><button class="btn" data-a="tow" data-id="'+k+'">↩︎ Remettre en wishlist</button><button class="btn del" data-a="del" data-id="'+k+'">🗑</button></div>';
    }else{
      h+='<div class="pr">Dernière vente : <b>'+(l?eur(l.p):"—")+'</b>'+tr+' '+spark(ps)+(l?' <span class="mut">'+fd(l.d)+'</span>':'')+'</div>'+links(c)+
        '<div class="act2"><button class="btn ok" data-a="buy" data-id="'+k+'">✅ Je l\'ai !</button><button class="btn" data-a="price" data-id="'+k+'">＋ Prix eBay</button><button class="btn del" data-a="del" data-id="'+k+'">🗑</button></div>';
    }
    if(V.open&&V.open.id===k){
      if(V.open.m==="price")h+='<div class="form"><input type="number" step="0.01" min="0" inputmode="decimal" placeholder="Prix vendu €" id="fp"><input type="date" id="fd" value="'+today()+'"><button class="btn ok" data-a="savep" data-id="'+k+'">Ajouter</button><button class="btn" data-a="cancel">Annuler</button></div>';
      else h+='<div class="form"><input type="number" step="0.01" min="0" inputmode="decimal" placeholder="Prix payé €" id="fp" value="'+(it.bp!=null?it.bp:"")+'"><input type="date" id="fd" value="'+(it.bd||today())+'"><button class="btn ok" data-a="saveb" data-id="'+k+'">Valider ✅</button><button class="btn" data-a="cancel">Annuler</button></div>';
    }
    return h+'</div></div>';
  }).join("");
  var f=$("fp");if(f)f.focus();
}
function renderCat(){
  $("chips").innerHTML=SETS.map(function(s){return'<button class="chip'+(s===V.set?" on":"")+'" data-s="'+esc(s)+'">'+esc(s)+'</button>'}).join("");
  var a=CATJP.filter(function(c){var it=S.items[c.id];
    if(V.set!=="Tous"&&c.s!==V.set)return false;
    if(V.cf==="miss"&&it&&it.s==="o")return false;
    if(V.cf==="own"&&!(it&&it.s==="o"))return false;
    return!V.q||match(c,V.q)});
  if(V.cs==="az")a.sort(function(x,y){return x.n.localeCompare(y.n,"fr")});
  else if(V.cs==="code")a.sort(function(x,y){return(x.c||"").localeCompare(y.c||"")});
  if(!a.length){$("cat").innerHTML='<div class="empty" style="grid-column:1/-1">Aucune carte.</div>';return}
  $("cat").innerHTML=a.map(function(c){var it=S.items[c.id],s=it?it.s:"";
    return'<div class="k '+s+'">'+(s?'<span class="bd '+s+'">'+(s==="o"?"✅ Possédée":"🎯 Wishlist")+'</span>':'')+img(c)+
     '<div class="nm">'+esc(c.n)+'</div><div class="cd">'+esc(c.c||"")+' · '+esc(c.s||"")+'</div>'+
     '<div class="ka"><button title="Wishlist" class="'+(s==="w"?"act":"")+'" data-a="w" data-id="'+c.id+'">🎯</button>'+
     '<button title="Je la possède" class="'+(s==="o"?"act":"")+'" data-a="o" data-id="'+c.id+'">✅</button></div></div>'}).join("");
}

// ----- Événements -----
document.querySelectorAll(".tab").forEach(function(b){b.onclick=function(){
  V.tab=b.dataset.t;document.querySelectorAll(".tab").forEach(function(x){x.classList.toggle("on",x===b)});
  $("pm").hidden=V.tab!=="pm";$("pc").hidden=V.tab!=="pc";window.scrollTo({top:0})}});
function seg(id,key){$(id).onclick=function(e){var b=e.target.closest("button");if(!b)return;V[key]=b.dataset.f;
  $(id).querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b)});render()}}
seg("mf","mf");seg("cf","cf");
$("ms").onchange=function(){V.ms=this.value;renderMine()};
$("cs").onchange=function(){V.cs=this.value;renderCat()};
$("chips").onclick=function(e){var b=e.target.closest(".chip");if(b){V.set=b.dataset.s;renderCat()}};
var qt;$("q").addEventListener("input",function(){var v=this.value;$("qx").hidden=!v;clearTimeout(qt);qt=setTimeout(function(){V.q=v.trim();render()},120)});
$("qx").onclick=function(){$("q").value="";V.q="";this.hidden=true;render();$("q").focus()};

$("cat").onclick=function(e){var b=e.target.closest("button[data-a]");
  if(b){var id=b.dataset.id,it=S.items[id];
    if(b.dataset.a==="o"){if(it&&it.s==="o")setStatus(id,null);else{acquire(id,it&&it.bp,today())}}
    else{if(it&&it.s==="w")setStatus(id,null);else if(it&&it.s==="o"){if(confirm("Repasser cette carte en wishlist ?"))setStatus(id,"w")}else setStatus(id,"w")}
    return}
  zoom(e)};
$("ml").onclick=function(e){var b=e.target.closest("button[data-a]");if(!b){zoom(e);return}
  var a=b.dataset.a,id=b.dataset.id;
  if(a==="buy"||a==="edit"){V.open={id:id,m:"buy"};renderMine()}
  else if(a==="price"){V.open={id:id,m:"price"};renderMine()}
  else if(a==="cancel"){V.open=null;renderMine()}
  else if(a==="saveb")acquire(id,$("fp").value,$("fd").value);
  else if(a==="savep"){var v=parseFloat($("fp").value);if(isNaN(v)){toast("Indique un prix");return}
    var it=S.items[id];it.p=(it.p||[]).concat([{d:$("fd").value||today(),p:v}]);V.open=null;save("Prix ajouté")}
  else if(a==="tow"){if(confirm("Remettre en wishlist ?"))setStatus(id,"w")}
  else if(a==="del"){if(confirm("Supprimer « "+M[id].n+" » ?")){delete S.items[id];V.open=null;save("Carte supprimée")}}};
$("ml").addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.tagName==="INPUT"){var b=e.target.parentNode.querySelector(".btn.ok");if(b)b.click()}});

function zoom(e){var i=e.target.closest("img[data-z]");if(!i)return;var z=document.createElement("div");z.id="zoom";
  z.innerHTML='<img src="'+esc(i.src)+'" alt="">';z.onclick=function(){z.remove()};document.body.appendChild(z)}
document.addEventListener("keydown",function(e){if(e.key==="Escape"){var z=$("zoom");if(z)z.remove()}});

// ----- Sauvegarde / restauration -----
$("bx").onclick=function(){var b=new Blob([JSON.stringify(pack(),null,1)],{type:"application/json"}),a=document.createElement("a");
  a.href=URL.createObjectURL(b);a.download="road-poneglyphe-"+today()+".json";a.click();toast("Sauvegarde téléchargée")};
$("br").onclick=function(){$("bf").click()};
$("bf").onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();
  r.onload=function(){try{var d=JSON.parse(r.result);if(!confirm("Remplacer tes données actuelles par cette sauvegarde ?"))return;apply(d);save("Données restaurées")}catch(e){toast("⚠️ Fichier invalide")}};
  r.readAsText(f);this.value=""};

init();
})();
