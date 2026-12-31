// LOGIQUE DU SITE (ce qui se passe quand tu cliques, cherches, ajoutes...)
// Le catalogue (CAT) vient du fichier data.js, chargé juste avant celui-ci.
(function(){
var M={};CAT.forEach(function(c){M[c.id]=c});
var S={cards:[],recent:[],owned:[]},ref=null,qs="",set="Tous",ws="recent",cs="def";var EB='<span class="eb"><i style="color:#e53238">e</i><i style="color:#0064d2">b</i><i style="color:#f5af02">a</i><i style="color:#86b817">y</i></span>';var CK='<svg class="ck" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10" fill="#2eb85c"/><path d="M5.5 10.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';var FL={JP:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/></svg>',FR:'<svg viewBox="0 0 30 20"><rect width="10" height="20" fill="#002395"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ed2939"/></svg>',EN:'<svg viewBox="0 0 60 30" preserveAspectRatio="none"><rect width="60" height="30" fill="#012169"/><path d="M0 0L60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" stroke-width="2"/><path d="M30 0V30M0 15H60" stroke="#fff" stroke-width="10"/><path d="M30 0V30M0 15H60" stroke="#C8102E" stroke-width="6"/></svg>'};function lp(c){var p=(c.prices||[]).slice().sort(function(a,b){return a.d<b.d?-1:1});return p.length?p[p.length-1].p:null}function wsorted(){var a=S.cards.slice();if(ws==="az")a.sort(function(x,y){return x.name.localeCompare(y.name,"fr")});else if(ws==="pa"||ws==="pd")a.sort(function(x,y){var u=lp(x),v=lp(y);if(u===null&&v===null)return 0;if(u===null)return 1;if(v===null)return -1;return ws==="pa"?u-v:v-u});return a}
var $=function(i){return document.getElementById(i)};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var nm=function(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")};
var eur=function(v){return v.toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2})+" €"};
var fd=function(d){var p=d.split("-");return p[2]+"/"+p[1]+"/"+p[0]};
var today=function(){return new Date().toISOString().slice(0,10)};
function match(c,q){var h=nm(c.n+" "+c.c),t=nm(q).split(/\s+/).filter(Boolean);return t.every(function(x){return h.indexOf(x)>-1})}

// ===== SYNCHRO FIREBASE (Firestore) =====
var FIREBASE_CONFIG={apiKey:"AIzaSyCC2uqbmJCLi_Nea3euOg9cK13YxPxxvhA",authDomain:"road-poneglyphe.firebaseapp.com",projectId:"road-poneglyphe",storageBucket:"road-poneglyphe.firebasestorage.app",messagingSenderId:"490334205810",appId:"1:490334205810:web:b8143500ed9e245d128feb"};
function pack(){return JSON.parse(JSON.stringify({cards:S.cards,recent:S.recent,owned:S.owned}))}
function apply(d){S.cards=JSON.parse(JSON.stringify(d.cards||[]));S.recent=JSON.parse(JSON.stringify(d.recent||[]));S.owned=JSON.parse(JSON.stringify(d.owned||[]))}
function save(){render();
  try{localStorage.setItem("op-wl",JSON.stringify(S))}catch(e){}
  if(ref)ref.set(pack()).then(function(){$("st").textContent="☁️ Synchronisé entre tes appareils."}).catch(function(){$("st").textContent="⚠️ Sauvegarde cloud impossible (copie gardée dans ce navigateur)"})}
var OWNER="paul.sch1408@gmail.com",DOCPATH="data/wishlist",unsub=null;
function showLogin(msg){$("st").textContent=msg;$("lg").hidden=false}
function loadLocal(){var d=null;try{d=JSON.parse(localStorage.getItem("op-wl"))}catch(e){}if(d)apply(d);render()}
async function startCloud(user){
  $("lg").hidden=true;
  if(!user.email||user.email.toLowerCase()!==OWNER){showLogin("⛔ Ce compte n'est pas autorisé. Connecte-toi avec le bon compte Google.");firebase.auth().signOut();return}
  ref=firebase.firestore().doc(DOCPATH);
  var d=null,cloud=false;
  try{var s=await ref.get();if(s.exists){d=s.data();cloud=true}}
  catch(e){ref=null;$("st").textContent="⚠️ Accès cloud refusé (vérifie les règles Firestore). Mode local.";loadLocal();return}
  if(!d)try{d=JSON.parse(localStorage.getItem("op-wl"))}catch(e){}
  if(d)apply(d);
  $("st").textContent="☁️ Synchronisé entre tes appareils ("+user.email+").";
  render();
  if(!cloud&&d)ref.set(pack()).catch(function(){});
  if(unsub)unsub();
  unsub=ref.onSnapshot(function(s){if(s.metadata.hasPendingWrites||!s.exists)return;apply(s.data());render()},function(){});
}
async function init(){
  try{firebase.initializeApp(FIREBASE_CONFIG)}catch(e){loadLocal();$("st").textContent="Données enregistrées dans ce navigateur uniquement.";return}
  $("lg").onclick=function(){
    var p=new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(p).catch(function(e){
      if(e&&(e.code==="auth/popup-blocked"||e.code==="auth/operation-not-supported-in-this-environment"))firebase.auth().signInWithRedirect(p);
      else $("st").textContent="⚠️ Connexion impossible : "+(e&&e.code||"erreur")});
  };
  loadLocal();
  showLogin("Connecte-toi avec Google pour synchroniser ta wishlist.");
  firebase.auth().onAuthStateChanged(function(u){
    if(u)startCloud(u);
    else{ref=null;if(unsub){unsub();unsub=null}showLogin("Connecte-toi avec Google pour synchroniser ta wishlist.")}
  });
}
// ===== FIN SYNCHRO =====

function addRecent(t){t=t.trim();if(!t)return;S.recent=[t].concat(S.recent.filter(function(x){return x!==t})).slice(0,4);save()}
function sugg(list,recent){
  var g=$("sg");if(!list.length){g.hidden=true;return}
  g.innerHTML=list.map(function(x,i){return recent?'<div data-r="'+esc(x)+'">🕘 '+esc(x)+'</div>':'<div data-i="'+x.id+'"><img src="'+x.i+'" alt=""><span>'+esc(x.n)+'<br><small>'+esc(x.c||"code ?")+'</small></span></div>'}).join("");
  g.hidden=false;
}
$("q").addEventListener("input",function(){qs=this.value;$("qx").hidden=!qs;if(!qs.trim()){$("sg").hidden=true}else sugg(CAT.filter(function(c){return match(c,qs)}).slice(0,8),false);renderCat()});
$("q").addEventListener("dblclick",function(){sugg(S.recent,true)});
$("q").addEventListener("keydown",function(e){if(e.key==="Enter"){addRecent(this.value);$("sg").hidden=true}});
$("sg").addEventListener("mousedown",function(e){
  var d=e.target.closest("div");if(!d)return;e.preventDefault();
  var t=d.dataset.r||(M[d.dataset.i]||{}).n;if(!t)return;
  $("q").value=t;qs=t;$("qx").hidden=false;$("sg").hidden=true;addRecent(t);renderCat();
});
document.addEventListener("click",function(e){if(!e.target.closest("#sw"))$("sg").hidden=true});

function spark(ps){if(ps.length<2)return"";var v=ps.map(function(x){return x.p}),mn=Math.min.apply(0,v),mx=Math.max.apply(0,v),r=(mx-mn)||1;
  return'<svg viewBox="0 0 300 44" preserveAspectRatio="none"><polyline fill="none" stroke="var(--ac)" stroke-width="2" vector-effect="non-scaling-stroke" points="'+v.map(function(y,i){return(i/(v.length-1)*296+2).toFixed(1)+","+(40-(y-mn)/r*36).toFixed(1)}).join(" ")+'"/></svg>'}
function links(c){var q=encodeURIComponent(c.name.replace(/\s*\(version 2\)/,"")+" "+(c.code||"")+" psa 10").replace(/%20/g,"+");
  return'<a class="l" target="_blank" rel="noopener" href="https://www.vinted.fr/catalog?search_text='+q+'"><span class="bv">Vinted</span></a> <a class="l" target="_blank" rel="noopener" href="https://www.ebay.fr/sch/i.html?_nkw='+q+'">'+EB+'</a> <a class="l" target="_blank" rel="noopener" href="https://www.ebay.fr/sch/i.html?_nkw='+q+'&LH_Sold=1&LH_Complete=1" title="Ventes terminées">'+EB+'<span class="mb">💰</span>'+CK+'</a> <a class="l" target="_blank" rel="noopener" href="https://www.leboncoin.fr/recherche?text='+q+'"><span class="bl">leboncoin</span></a>'}
function render(){
  renderOwned();
  var W=$("wl");$("wc").textContent="("+S.cards.length+")";
  W.innerHTML=S.cards.length?wsorted().map(function(c){
    var ps=(c.prices||[]).slice().sort(function(a,b){return a.d<b.d?-1:1}),l=ps[ps.length-1],p=ps[ps.length-2],cur="—",dl="";
    if(l){cur=eur(l.p);if(p){var df=l.p-p.p,pc=p.p?df/p.p*100:0;dl='<div class="'+(df>0?"up":df<0?"dn":"mut")+'" style="font-size:12px">'+(df>0?"▲ +":df<0?"▼ ":"= ")+eur(df).replace("-","−")+" ("+(pc>0?"+":"")+pc.toFixed(1)+"%)</div>"}}
    var hit=l&&c.target&&l.p<=c.target?'<span class="tag o">🎯 sous ta cible</span>':"";
    var im=M[c.cat]?'<img src="'+M[c.cat].i+'" alt="">':"";
    var hist=ps.slice().reverse().map(function(x){return'<div class="h"><span>'+fd(x.d)+'</span><span>'+eur(x.p)+'</span></div>'}).join("");
    return'<div class="c">'+im+'<div class="b"><div class="top"><div><p class="name">'+esc(c.name)+'</p><span class="tag">PSA 10</span>'+hit+'<span class="note">'+esc(c.code||"")+'</span></div><div class="px"><b>'+cur+'</b>'+dl+'</div></div>'+spark(ps)+
    '<div class="row">'+["JP","FR","EN"].map(function(x){return'<button class="fl'+((c.lang||"JP")===x?" on":"")+'" data-a="lang" data-i="'+c.id+'" data-v="'+x+'" title="'+x+'">'+FL[x]+'</button>'}).join("")+'<input type="number" step="0.01" min="0" inputmode="decimal" placeholder="Dernière vente eBay €" id="p'+c.id+'"><button data-a="price" data-i="'+c.id+'">OK</button><button class="g" data-a="del" data-i="'+c.id+'" style="font-size:24px;padding:6px 12px;line-height:1">🗑</button></div>'+
    '<div class="row">'+links(c)+'</div>'+(ps.length?'<details><summary>Historique ('+ps.length+')</summary>'+hist+'</details>':"")+'</div></div>'}).join(""):'<div class="empty">Ta wishlist est vide : ajoute des cartes depuis le catalogue ci-dessous.</div>';
  renderCat();
}
function renderOwned(){
  $("oc").textContent="("+S.owned.length+")";
  var total=0;
  S.owned.forEach(function(c){total+=Number(c.price)||0});
$("ot").innerHTML=S.owned.length?'<p class="name">Total investi ('+S.owned.length+' cartes) : '+eur(total)+'</p>':"";
  $("ol").innerHTML=S.owned.length?S.owned.map(function(c){
    var im=M[c.cat]?'<img src="'+M[c.cat].i+'" alt="">':"";
    var dt=c.date?"Acheté le "+fd(c.date):"Date inconnue";
    return'<div class="c">'+im+'<div class="b"><div class="top"><div><p class="name">'+esc(c.name)+'</p><span class="tag">PSA 10</span><span class="note">'+esc(c.code||"")+'</span></div><div class="px"><b>'+eur(Number(c.price)||0)+'</b><div class="mut" style="font-size:12px">'+dt+'</div></div></div></div></div>'}).join(""):'<div class="empty">Ta collection est vide pour le moment.</div>';
}
function renderCat(){
  var sets=["Tous","OP","ST","EB"];var grp=function(c){return c.c?c.c.replace(/[0-9-].*/,""):"Sans code"};
  $("chips").innerHTML=sets.map(function(s){return'<button class="chip'+(s===set?" on":"")+'" data-s="'+s+'">'+s+'</button>'}).join("");
  var L=CAT.filter(function(c){return(set==="Tous"||grp(c)===set)&&(!qs.trim()||match(c,qs))});if(cs==="az")L.sort(function(x,y){return x.n.localeCompare(y.n,"fr")});else if(cs==="code")L.sort(function(x,y){return(x.c||"~").localeCompare(y.c||"~")});
  var inW={};S.cards.forEach(function(c){if(c.cat)inW[c.cat]=1});
  $("cc").textContent="("+L.length+")";
  $("cat").innerHTML=L.map(function(c){return'<div class="k"><img src="'+c.i+'" alt="" loading="lazy"><b>'+esc(c.n)+'</b><span class="note">'+esc(c.c||"code ?")+'</span><button data-add="'+c.id+'"'+(inW[c.id]?' class="g"':"")+'>'+(inW[c.id]?"✓ 🗑":"+ Wishlist")+'</button></div>'}).join("")+
  (!L.length&&qs.trim()?'<div class="empty" style="grid-column:1/-1">Aucune carte trouvée.<br><button data-custom="1">Ajouter « '+esc(qs.trim())+' » à la main</button></div>':"");
}
$("chips").onclick=function(e){var b=e.target.closest("[data-s]");if(b){set=b.dataset.s;renderCat()}};
$("cat").onclick=function(e){var b=e.target.closest("button");if(!b||b.disabled)return;
  if(b.dataset.add){var c=M[b.dataset.add];if(S.cards.some(function(x){return x.cat===c.id})){S.cards=S.cards.filter(function(x){return x.cat!==c.id});save();return}S.cards.unshift({id:"w"+Date.now(),cat:c.id,name:c.n,code:c.c,set:c.s,lang:"JP",target:0,prices:[]});save()}
  else if(b.dataset.custom){S.cards.unshift({id:"w"+Date.now(),name:qs.trim(),code:"",set:"",lang:"JP",target:0,prices:[]});addRecent(qs);}};
$("wl").onchange=function(e){var t=e.target,c=S.cards.filter(function(x){return x.id===t.dataset.i})[0];if(!c)return;
  if(t.dataset.a==="lang"){c.lang=t.value;save()}else if(t.dataset.a==="target"){c.target=parseFloat(t.value)||0;save()}};
$("wl").onclick=function(e){var b=e.target.closest("button");if(!b)return;var id=b.dataset.i,c=S.cards.filter(function(x){return x.id===id})[0];if(!c)return;
  if(b.dataset.a==="price"){var v=parseFloat($("p"+id).value.replace(",","."));if(isNaN(v)||v<0)return;var t=today(),ex=c.prices.filter(function(x){return x.d===t})[0];if(ex)ex.p=v;else c.prices.push({d:t,p:v});save()}
  else if(b.dataset.a==="lang"){c.lang=b.dataset.v;save()}else if(b.dataset.a==="del"){S.cards=S.cards.filter(function(x){return x.id!==id});save()}};
$("qx").onclick=function(){$("q").value="";qs="";$("sg").hidden=true;this.hidden=true;renderCat();$("q").focus()};
$("ws").onchange=function(){ws=this.value;render()};$("cs").onchange=function(){cs=this.value;renderCat()};
document.querySelector(".tabs").onclick=function(e){var b=e.target.closest("[data-t]");if(!b)return;
  ["pw","pc","po"].forEach(function(id){$(id).hidden=(id!==b.dataset.t)});
  document.querySelectorAll(".tab").forEach(function(t){t.classList.toggle("on",t===b)})};
$("bx").onclick=function(){
  var data=JSON.stringify({cards:S.cards,recent:S.recent,owned:S.owned},null,2);
  var blob=new Blob([data],{type:"application/json"});
  var a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="onepiece-"+today()+".json";
  a.click();
};
$("br").onclick=function(){$("bf").click()};
$("bf").onchange=function(){
  var f=this.files[0];if(!f)return;
  var r=new FileReader();
  r.onload=function(){
    try{
      var d=JSON.parse(r.result);
      if(!Array.isArray(d.cards))throw new Error("format");
      if(!confirm("Remplacer ta wishlist actuelle par celle de ce fichier ?"))return;
      S.cards=d.cards;S.recent=d.recent||[];
      S.owned=d.owned||[];
      save();
    }catch(e){alert("Fichier non valide.")}
  };
  r.readAsText(f);
  this.value="";
};
$("os").innerHTML=CAT.map(function(c){return'<option value="'+c.id+'">'+esc(c.n)+' — '+esc(c.c||"code ?")+'</option>'}).join("");
$("od").value=today();
$("oa").onclick=function(){
  var c=M[$("os").value];
  var p=parseFloat($("op").value.replace(",","."));
  if(!c||isNaN(p)||p<=0)return;
  S.owned.unshift({id:"o"+Date.now(),cat:c.id,name:c.n,code:c.c,price:p,date:$("od").value||today()});
  $("op").value="";
  save();
};
init();
})();
