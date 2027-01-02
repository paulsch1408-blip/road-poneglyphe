// ROAD PONEGLYPHE : cartes japonaises PSA 10, wishlist + collection
(function(){
"use strict";
var $=function(i){return document.getElementById(i)};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var nm=function(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")};
var eur=function(v){return v==null||isNaN(v)?"—":Number(v).toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2})+" €"};
var fd=function(d){return d?String(d).split("-").reverse().join("/"):""};
var today=function(){return new Date().toISOString().slice(0,10)};
var PX="https://optcg-api.arjunbansal-ai.workers.dev/images/";
function imgURL(id){return PX+encodeURIComponent(id)}
function pxu(u){var m=/cardlist\/card\/([A-Za-z0-9_]+)\.png/.exec(u||"");return m?imgURL(m[1]):u}
function codeOf(c){return ((c&&(c.f||c.c))||"").replace(/_p\d+$/,"").trim()}
function isCardCode(x){return /^(OP|EB|PRB|ST)\d+-\d+$/.test(x||"")}
var OFFI="https://www.onepiece-cardgame.com/images/cardlist/card/";
var LINKS=1,urlOf=function(u){return LINKS?'<a target="_blank" rel="noopener" href="'+esc(u)+'">'+esc(u)+'</a>':esc(u)};
var OF={};try{OF=JSON.parse(localStorage.getItem("op-officiel"))||{}}catch(e){}
function saveOF(){try{localStorage.setItem("op-officiel",JSON.stringify(OF))}catch(e){}}
var num=function(v){var n=parseFloat(String(v==null?"":v).replace(",","."));return isNaN(n)||n<0?null:n};
var copy=function(o){return JSON.parse(JSON.stringify(o))};

var NAMES={1:"Romance Dawn",2:"Paramount War",3:"Pillars of Strength",4:"Kingdoms of Intrigue",5:"Awakening of the New Era",6:"Wings of the Captain",7:"500 Years in the Future",8:"Two Legends",9:"Emperors in the New World",10:"Royal Blood",11:"A Fist of Divine Speed",12:"Legacy of the Master",13:"Carrying on His Will",14:"The Azure Sea's Seven",15:"Adventure on Kami's Island",16:"The Time of Battle",17:"The World's Strongest Warriors",18:"The Dominance of God"};
var EXN={1:"Memorial Collection",2:"Anime 25th Collection",3:"Heroines Edition",4:"Egghead Crisis",5:"Heroines Edition vol. 2"};
function setNum(s){var m=/^(OP|EB|PRB|ST)-?(\d+)/.exec(s||"");return m?m[1]+"-"+("0"+m[2]).slice(-2):(s||"Autres")}
function setOrder(s){var m=/^([A-Z]+)-(\d+)$/.exec(s||"");return m?({OP:1,EB:2,PRB:3,ST:4}[m[1]]||9)*1000+ +m[2]:9999}
function setInfo(s){var m=/^([A-Z]+)-(\d+)$/.exec(s||""),n=m?+m[2]:0;
  var t=m?(m[1]==="OP"?(NAMES[n]||"Booster "+n):m[1]==="EB"?(EXN[n]||"Extra Booster "+n):m[1]==="PRB"?(n===1?"The Best":"The Best vol. "+n):"Starter Deck "+n):s;
  return{code:s||"Autres",name:t}}
var EXTRA=[

/* Romance Dawn (OP-01) : versions alternatives (alt art) */
["OP01-008_p1","Cavendish","A"],["OP01-013_p2","Sanji","A"],["OP01-016_p2","Nami","A"],["OP01-024_p1","Monkey.D.Luffy","A"],["OP01-025_p1","Roronoa Zoro","A"],["OP01-034_p1","Inuarashi","A"],["OP01-040_p1","Kin'emon","A"],["OP01-047_p1","Trafalgar Law","A"],["OP01-048_p1","Nekomamushi","A"],["OP01-051_p1","Eustass \"Captain\" Kid","A"],["OP01-064_p1","Alvida","A"],["OP01-067_p1","Crocodile","A"],["OP01-070_p1","Dracule Mihawk","A"],["OP01-073_p1","Donquixote Doflamingo","A"],["OP01-077_p1","Perona","A"],["OP01-078_p1","Boa Hancock","A"],["OP01-093_p1","Ulti","A"],["OP01-094_p1","Kaido","A"],["OP01-096_p1","King","A"],["OP01-097_p1","Queen","A"],["OP01-102_p1","Jack","A"],["OP01-109_p1","Who's.Who","A"],["OP01-120_p1","Shanks","A"],["OP01-120_p2","Shanks","A"],["OP01-121_p1","Yamato","A"],
["OP01-001_p2","Roronoa Zoro","L"],["OP01-002_p1","Trafalgar Law","L"],["OP01-003_p1","Monkey.D.Luffy","L"],["OP01-031_p1","Kouzuki Oden","L"],
["OP01-060_p1","Donquixote Doflamingo","L"],["OP01-061_p1","Kaido","L"],["OP01-062_p1","Crocodile","L"],["OP01-091_p1","King","L"],
["OP02-001_p1","Edward.Newgate","L"],["OP02-002_p1","Monkey.D.Garp","L"],["OP02-025_p1","Kin'emon","L"],["OP02-026_p1","Sanji","L"],
["OP02-049_p1","Emporio.Ivankov","L"],["OP02-071_p1","Magellan","L"],["OP02-072_p1","Zephyr","L"],["OP02-093_p1","Smoker","L"],
["OP03-001_p1","Portgas.D.Ace","L"],["OP03-021_p1","Kuro","L"],["OP03-022_p1","Arlong","L"],["OP03-040_p1","Nami","L"],
["OP03-058_p1","Iceburg","L"],["OP03-076_p1","Rob Lucci","L"],["OP03-077_p1","Charlotte Linlin","L"],["OP03-099_p1","Charlotte Katakuri","L"],
["OP04-001_p1","Nefeltari Vivi","L"],["OP04-019_p1","Donquixote Doflamingo","L"],["OP04-020_p1","Issho","L"],["OP04-039_p1","Rebecca","L"],
["OP04-040_p1","Queen","L"],["OP04-058_p1","Crocodile","L"],
["OP05-001_p1","Sabo","L"],["OP05-002_p1","Belo Betty","L"],["OP05-022_p1","Donquixote Rosinante","L"],["OP05-041_p1","Sakazuki","L"],
["OP05-060_p1","Monkey.D.Luffy","L"],["OP05-098_p1","Enel","L"],
["OP06-001_p1","Uta","L"],["OP06-020_p1","Hody Jones","L"],["OP06-021_p1","Perona","L"],["OP06-022_p1","Yamato","L"],
["OP06-042_p1","Vinsmoke Reiju","L"],["OP06-080_p1","Gecko Moria","L"],
["OP07-001_p1","Monkey.D.Dragon","L"],["OP07-019_p1","Jewelry Bonney","L"],["OP07-038_p1","Boa Hancock","L"],["OP07-059_p1","Foxy","L"],
["OP07-079_p1","Rob Lucci","L"],["OP07-097_p1","Vegapunk","L"],
["OP08-001_p1","Tony Tony.Chopper","L"],["OP08-002_p1","Marco","L"],["OP08-021_p1","Carrot","L"],["OP08-057_p1","King","L"],
["OP08-058_p1","Charlotte Pudding","L"],["OP08-098_p1","Kalgara","L"],
["OP09-001_p1","Shanks","L"],["OP09-022_p1","Lim","L"],["OP09-042_p1","Buggy","L"],["OP09-061_p1","Monkey.D.Luffy","L"],
["OP09-062_p1","Nico Robin","L"],["OP09-081_p1","Marshall.D.Teach","L"],
["OP10-001_p1","Smoker","L"],["OP10-002_p1","Caesar Clown","L"],["OP10-003_p1","Sugar","L"],["OP10-022_p1","Trafalgar Law","L"],
["OP10-042_p1","Usopp","L"],["OP10-099_p1","Eustass \"Captain\" Kid","L"],
["OP11-001_p1","Koby","L"],["OP11-021_p1","Jinbe","L"],["OP11-022_p1","Shirahoshi","L"],["OP11-040_p1","Monkey.D.Luffy","L"],
["OP11-041_p1","Nami","L"],["OP11-062_p1","Charlotte Katakuri","L"],
["OP12-001_p1","Silvers Rayleigh","L"],["OP12-020_p1","Roronoa Zoro","L"],["OP12-040_p1","Kuzan","L"],["OP12-041_p1","Sanji","L"],
["OP12-061_p1","Donquixote Rosinante","L"],["OP12-081_p1","Koala","L"],
["OP13-001_p2","Monkey.D.Luffy","L"],["OP13-002_p1","Portgas.D.Ace","L"],["OP13-003_p1","Gol.D.Roger","L"],["OP13-004_p1","Sabo","L"],
["OP13-079_p1","Imu","L"],["OP13-100_p1","Jewelry Bonney","L"],
["OP14-001_p1","Trafalgar Law","L"],["OP14-020_p1","Dracule Mihawk","L"],["OP14-040_p1","Jinbe","L"],["OP14-041_p1","Boa Hancock","L"],
["OP14-060_p1","Donquixote Doflamingo","L"],["OP14-079_p1","Crocodile","L"],["OP14-080_p1","Gecko Moria","L"],
["OP15-001_p1","Krieg","L"],["OP15-002_p1","Lucy","L"],["OP15-022_p1","Brook","L"],["OP15-039_p1","Rebecca","L"],
["OP15-058_p1","Enel","L"],["OP15-098_p1","Monkey.D.Luffy","L"],
["OP16-001_p1","Portgas.D.Ace","L"],["OP16-022_p1","Monkey.D.Luffy","L"],["OP16-041_p1","Buggy","L"],["OP16-060_p1","Sengoku","L"],
["OP16-079_p1","Yamato","L"],["OP16-080_p1","Marshall.D.Teach","L"],
["OP17-001_p1","Edward.Newgate","L"],["OP17-020_p1","Shanks","L"],["OP17-039_p1","Rocks.D.Xebec","L"],["OP17-058_p1","Kaido","L"],
["OP17-079_p1","Monkey.D.Luffy","L"],["OP17-079_p2","Monkey.D.Luffy","L"],["OP17-099_p1","Charlotte Linlin","L"],
["OP18-001_p1","Karoo","L"],["OP18-021_p1","Franky","L"],["OP18-022_p1","Monkey.D.Luffy","L"],["OP18-041_p1","Ms. All Sunday","L"],
["OP18-060_p1","Saint Gunko","L"],["OP18-060_p2","Saint Gunko","L"],["OP18-079_p1","Spandam","L"],
["EB01-001_p1","Kouzuki Oden","L"],["EB01-021_p1","Hannyabal","L"],["EB01-040_p1","Kyros","L"],
["EB03-001_p1","Nefeltari Vivi","L"],["EB03-001_p2","Nefeltari Vivi","L"],
["EB04-001_p1","Jewelry Bonney","L"],
["EB05-010_p1","Nico Robin","L"],["EB05-010_p2","Nico Robin","L"],["OP11-022_p2","Shirahoshi","L"],["OP11-041_p2","Nami","L"],
["OP13-100_p2","Jewelry Bonney","L"],["OP14-041_p2","Boa Hancock","L"],["OP15-039_p3","Rebecca","L"],
["PRB01-001_p1","Sanji","L"],["ST13-001_p1","Sabo","L"],["ST13-002_p1","Portgas.D.Ace","L"],["ST13-003_p1","Monkey.D.Luffy","L"],
["ST21-001_p1","Monkey.D.Luffy","L"],["ST22-001_p1","Ace & Newgate","L"],["ST29-001_p1","Monkey.D.Luffy","L"],["ST30-001_p1","Luffy & Ace","L"],
["ST37-001_p1","Monkey.D.Luffy","L"],["ST38-001_p1","Mr.0 (Crocodile)","L"],
/* Flagship Battle (tournois japonais) — gagnant / top 8 */
["ST01-001_p3","Monkey.D.Luffy","F","2022"],["ST01-006_p6","Tony Tony.Chopper","F","2022"],["ST04-005_p2","Queen","F","2023"],
["OP01-025_p4","Roronoa Zoro","F","2023"],["OP02-098_p3","Koby","F","2023"],["OP01-120_p4","Shanks","F","2023"],
["OP07-119_p2","Portgas.D.Ace","F","2023"],["ST07-010_p2","Charlotte Linlin","F","2023"],["OP01-094_p3","Kaido","F","2024"],
["OP06-093_p2","Perona","F","2024"],["OP01-070_p2","Dracule Mihawk","F","2024"],["EB01-012_p2","Cavendish","F","2024"],
["OP06-069_p2","Vinsmoke Reiju","F","2024"],["OP04-112_p2","Yamato","F","2024"],["OP08-084_p2","Jack","F","2024"],
["OP09-002_p2","Uta","F","2024"],["OP08-067_p2","Charlotte Pudding","F","2025"],["OP09-069_p2","Trafalgar Law","F","2025"],
["OP11-010_p2","Hibari","F","2025"],["OP11-119_p2","Koby","F","2025"],["OP12-031_p2","Tashigi","F","2025"],
["OP10-005_p2","Sanji","F","2025"],["OP13-108_p2","Jewelry Bonney","F","2026"],["OP12-020_p3","Roronoa Zoro","F","2026"],
["OP15-060_p2","Enel","F","2026"],["EB04-061_p2","Monkey.D.Luffy","F","2026"],["OP15-113_p2","Roronoa Zoro","F","2026"],
["OP16-032_p2","Boa Hancock","F","2026"],["OP17-027_p2","Benn.Beckman","F","2026"],["ST32-003_p1","Dracule Mihawk","F","2026"],
["OP17-048_p2","Shiki","F","2027"],["OP18-119_p3","Saint Shamrock","F","2027"]
];
CAT.forEach(function(c){if(!c.t)c.t="sp"});
var SPIMG={"c0": "EB01-057_p2", "c1": "OP06-119_p2", "c2": "ST18-005_p1", "c3": "OP05-119_p8", "c4": "OP07-085_p2", "c5": "ST16-004_p1", "c6": "OP09-005_p1", "c7": "OP05-119_p7", "c8": "OP05-100_p2", "c9": "OP01-016_p4", "c10": "OP01-121_p2", "c11": "OP02-120_p2", "c12": "OP04-044_p2", "c13": "OP03-092_p2", "c14": "ST02-007_p2", "c15": "OP02-013_p3", "c16": "OP03-112_p4", "c17": "ST06-006_p2", "c18": "ST04-005_p1", "c19": "ST03-004_p2", "c20": "OP04-119_p2", "c21": "OP05-067_p4", "c22": "OP05-093_p2", "c23": "OP08-106_p4", "c24": "OP07-051_p3", "c25": "OP07-015_p2", "c26": "EB01-003_p3", "c27": "OP06-093_p3", "c28": "OP07-046_p2", "c29": "OP10-065_p1", "c30": "OP12-030_p2", "c31": "OP14-112_p2", "c32": "ST14-003_p1", "c33": "ST15-002_p1", "c34": "ST12-012_p1", "c35": "ST18-001_p1", "c36": "EB01-056_p2", "c37": "OP07-021_p2", "c38": "OP01-035_p2", "c39": "OP01-073_p2", "c40": "OP03-078_p2", "c41": "OP06-101_p2", "c42": "OP05-074_p3", "c43": "OP03-003_p1", "c44": "OP03-008_p1", "c45": "OP03-114_p2", "c46": "OP05-091_p2", "c47": "OP04-064_p2", "c48": "OP04-024_p2", "c49": "OP05-051_p2", "c50": "OP09-051_p5"};;
CAT.forEach(function(c){if(c.i&&c.i.indexOf("data:")===0&&!OF[c.id]&&SPIMG[c.id]){c.io=c.i;c.i=imgURL(SPIMG[c.id])}});
var M={};CAT.forEach(function(c){if(OF[c.id])ofImg(c);M[c.id]=c});
var ids={};CAT.forEach(function(c){ids[c.id]=1});
EXTRA.forEach(function(x,i){
  var f=x[0],base=f.replace(/_p\d+$/,"");
  if(ids[f])return;
  var same=CAT.filter(function(c){return (c.f||c.c)===f})[0];if(same)return;
  var card={id:"e"+i,c:f,n:x[1],s:(ids[base]?M[base].s:setNum(base)),t:x[2]==="L"?"leader":x[2]==="A"?"alt":"flagship",H:x[3]||"",i:imgURL(f),io:"",o:null};
  if(ids[base]&&M[base]&&M[base].i&&M[base].i.indexOf("data:")!==0)card.io=M[base].i;
  CAT.push(card);M[card.id]=card;
});
CAT.forEach(function(c){M[c.id]=c;if(OF[c.id])applyOF(c,OF[c.id])});
function applyOF(c,o){if(!c.io)c.io=c.i||"";c.s=o.s;c.f=o.f;c.t=o.t;c.H=o.H||"";c.i=imgURL(o.f)}
function ofImg(c){if(OF[c.id])c.i=imgURL(OF[c.id].f)}
function SETS(){return["Tous"].concat(CAT.map(function(c){return c.s}).filter(function(v,i,a){return a.indexOf(v)===i}).sort(function(a,b){return setOrder(a)-setOrder(b)}))}
function refreshSets(){if(V.set!=="Tous"&&!CAT.some(function(c){return c.s===V.set}))V.set="Tous"}
// items[clé] : s "w"=cherchée / "o"=possédée, a=ajout, p=prix relevés, bp/bd=achat, mx=budget, cm=lien Cardmarket, x=carte hors catalogue
// Une clé "c12#2" désigne un autre exemplaire de la carte c12.
var S={items:{},recent:[]},ref=null,unsub=null,last="{}",saves=0;
var V={q:"",mf:"all",ms:"recent",cf:"all",cs:"def",tf:"all",set:"Tous",open:null};
var BASE={id:"base1",n:"Base Shop V1",c:"Base Shop",s:"Autres",t:"sp",i:"base_shop_v1.jpg",io:""};
CAT.push(BASE); M[BASE.id]=BASE;
function baseItem(){return {s:"o",a:1,p:[],bp:220,bd:"2027-01-02",ct:"",note:"séquentiel"}}
function addBase(){if(!S.items[BASE.id])S.items[BASE.id]=baseItem()}
function baseOnce(){var k="op-base-v1";if(isSet(k))return;addBase();markSet(k);
  try{localStorage.setItem("op-wl",JSON.stringify(pack()))}catch(e){}
  if(ref)ref.set(pack()).catch(function(){});}
function card(k){return M[k]||M[k.split("#")[0]]||(S.items[k]&&S.items[k].x)||(S.items[k.split("#")[0]]&&S.items[k.split("#")[0]].x)||null}

function migrate(d){
  if(d.v===2)return{items:copy(d.items||{}),recent:d.recent||[]};
  var it={},t=Date.now();
  function put(x,o){
    var id=x.cat&&M[x.cat]?x.cat:null;
    if(!id){var f=CAT.filter(function(k){return x.code&&k.c===x.code&&nm(k.n)===nm(x.name)})[0];if(f)id=f.id}
    if(!id){id="x"+(x.id||t);o.x={n:x.name||"Carte sans nom",c:x.code||"",s:x.set||"",i:""}}
    var k=id,n=2;while(it[k])k=id+"#"+n++;
    it[k]=o;
  }
  (d.owned||[]).forEach(function(x,i){put(x,{s:"o",a:t-i*1000,p:[],bp:num(x.price),bd:x.date||""})});
  (d.cards||[]).forEach(function(x,i){put(x,{s:"w",a:t-i*1000,p:copy(x.prices||[]),mx:num(x.target)||null})});
  return{items:it,recent:d.recent||[]};
}
function pack(){return copy({v:2,items:S.items,recent:S.recent})}
function apply(d){
  if(d.v!==2)try{localStorage.setItem("op-wl-ancien",JSON.stringify({cards:d.cards||[],recent:d.recent||[],owned:d.owned||[]}))}catch(e){}
  var m=migrate(d);S.items=m.items;S.recent=m.recent;last=JSON.stringify(S.items);$("toast").hidden=true}
var toastT;
function toast(m,prev){var t=$("toast");t.innerHTML=esc(m)+(prev?' <button type="button">↩︎ Annuler</button>':"");
  t.onclick=function(e){if(!prev||!e.target.closest("button"))return;S.items=JSON.parse(prev);V.open=null;save("Action annulée",true)};
  t.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){t.hidden=true},prev?7000:2500)}
function canon(o){return JSON.stringify(o,function(k,v){return v&&typeof v==="object"&&!Array.isArray(v)?Object.keys(v).sort().reduce(function(a,x){a[x]=v[x];return a},{}):v})}
function pending(v){try{if(v)localStorage.setItem("op-wl-attente","1");else localStorage.removeItem("op-wl-attente")}catch(e){}}
function isPending(){try{return localStorage.getItem("op-wl-attente")==="1"}catch(e){return false}}
function isSet(k){try{return localStorage.getItem(k)==="1"}catch(e){return false}}
function markSet(k){try{localStorage.setItem(k,"1")}catch(e){}}
function save(msg,noUndo){
  var prev=last,n=++saves;last=JSON.stringify(S.items);pending(true);
  render();if(msg)toast(msg,!noUndo&&prev!==last?prev:null);
  try{localStorage.setItem("op-wl",JSON.stringify(pack()))}catch(e){}
  if(ref)ref.set(pack()).then(function(){if(n===saves)pending(false);$("st").textContent="☁️ Synchronisé entre tes appareils."}).catch(function(){$("st").textContent="⚠️ Sauvegarde cloud impossible (copie gardée dans ce navigateur)"});
}

// ----- Connexion Google et synchronisation -----
var FIREBASE_CONFIG={apiKey:"AIzaSyCC2uqbmJCLi_Nea3euOg9cK13YxPxxvhA",authDomain:"road-poneglyphe.firebaseapp.com",projectId:"road-poneglyphe",storageBucket:"road-poneglyphe.firebasestorage.app",messagingSenderId:"490334205810",appId:"1:490334205810:web:b8143500ed9e245d128feb"};
var OWNER="paul.sch1408@gmail.com",DOCPATH="data/wishlist";
function showLogin(m){$("st").textContent=m;$("lg").hidden=false}
function readLocal(){try{return JSON.parse(localStorage.getItem("op-wl"))}catch(e){return null}}
function loadLocal(){var d=readLocal();if(d)apply(d);render();baseOnce()}
async function startCloud(u){
  $("lg").hidden=true;
  if(!u.email||u.email.toLowerCase()!==OWNER){showLogin("⛔ Ce compte n'est pas autorisé. Connecte-toi avec le bon compte Google.");firebase.auth().signOut();return}
  var r=firebase.firestore().doc(DOCPATH),d=null,cloud=false;
  try{var s=await r.get();if(s.exists){d=s.data();cloud=true}}
  catch(e){$("st").textContent="⚠️ Accès cloud refusé. Mode local.";loadLocal();return}
  var mine=readLocal(),push=false;
  if(cloud&&isPending()&&mine){if(canon(migrate(mine).items)!==canon(migrate(d).items)&&confirm("Cet appareil a des changements pas encore synchronisés.\n\nOK : les garder et les envoyer.\nAnnuler : reprendre la version en ligne.")){d=mine;push=true}else pending(false)}
  ref=r;if(!d)d=mine;if(d)apply(d);
  try{if(d)localStorage.setItem("op-wl",JSON.stringify(pack()))}catch(e){}
  $("st").textContent="☁️ Synchronisé ("+u.email+")";render();
  if(d&&(!cloud||push||d.v!==2))ref.set(pack()).then(function(){pending(false)}).catch(function(){$("st").textContent="⚠️ Sauvegarde cloud impossible"});
  if(unsub)unsub();
  unsub=ref.onSnapshot(function(s){if(s.metadata.hasPendingWrites||!s.exists)return;var n=s.data();apply(n);render()},function(){});
}
function init(){
  try{firebase.initializeApp(FIREBASE_CONFIG)}catch(e){loadLocal();$("st").textContent="Données enregistrées dans ce navigateur uniquement.";return}
  $("lg").onclick=function(){var p=new firebase.auth.GoogleAuthProvider();firebase.auth().signInWithPopup(p).catch(function(e){
    if(e&&(e.code==="auth/popup-blocked"||e.code==="auth/operation-not-supported-in-this-environment"))firebase.auth().signInWithRedirect(p);
    else $("st").textContent="⚠️ Connexion impossible : "+(e&&e.code||"erreur")})};
  loadLocal();showLogin("Connecte-toi avec Google pour synchroniser.");
  firebase.auth().onAuthStateChanged(function(u){if(u)startCloud(u);else{ref=null;if(unsub){unsub();unsub=null}showLogin("Connecte-toi avec Google pour synchroniser.")}});
}

// ----- Cartes -----
function match(c,q){var h=nm(c.n+" "+(c.f||c.c)+" "+c.s+" "+(c.t||"")).replace(/_p/g," p");return nm(q).split(/\s+/).filter(Boolean).every(function(x){return h.indexOf(x)>-1})}
function sp(it){return(it.p||[]).slice().sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:0})}
function lp(it){var p=sp(it);return p.length?p[p.length-1].p:null}
function clean(n){return n.replace(/\s*\([^)]*\)/g,"").replace(/"/g,"").replace(/\./g," ").trim()}
function links(c,it){
  var name=clean(c.n);
  var code=((c.f||c.c||"").replace(/_p\d+$/,"")||"").trim();
  var q=(name+(code?" "+code:"")+" psa 10").trim();
  var a=function(u,t){return'<a target="_blank" rel="noopener" href="'+esc(u)+'">'+t+'</a>'};
  var vinted="https://www.vinted.fr/catalog?search_text="+encodeURIComponent(q)+"&order=newest_first";
  var cm="https://www.cardmarket.com/fr/OnePiece/Products/Search?searchString="+encodeURIComponent(code||name);
  return'<div class="lk">'+a(vinted,"Vinted")+a(cm,"Cardmarket")+'</div>';
}
function spark(ps){if(ps.length<2)return"";var v=ps.map(function(x){return x.p}),mn=Math.min.apply(0,v),r=(Math.max.apply(0,v)-mn)||1;
  return'<svg width="80" height="20" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="1.6" points="'+v.map(function(y,i){return(i/(v.length-1)*80).toFixed(1)+","+(19-(y-mn)/r*18).toFixed(1)}).join(" ")+'"/></svg>'}
function cmpCode(a,b){var u=a.f||a.c||"",v=b.f||b.c||"";if(u.replace(/_p.*/,"")!==v.replace(/_p.*/,""))return u.localeCompare(v);return(+(/_p(\d+)/.exec(u)||[0,0])[1])-(+(/_p(\d+)/.exec(v)||[0,0])[1])}
function typeLbl(c){return({sp:"SP",leader:"Leader alt",flagship:"Flagship",alt:"Alt art"})[c.t]||""}
function img(c){var alt=esc(c.n.replace(/"/g,""));if(!c.i)return"";return'<img loading="lazy" decoding="async" src="'+esc(pxu(c.i))+'" alt="'+alt+'" data-o="'+esc(c.io||"")+'" onerror="if(this.dataset.fb)return;this.dataset.fb=1;if(this.dataset.o){this.src=this.dataset.o}else{this.classList.add(\'noimg\');this.alt=\'\'}">'}
function bigImg(c){var u=c.i||"";if(!u)return"";return'<img src="'+esc(pxu(u))+'" alt="'+esc(c.n.replace(/"/g,""))+'" data-z="1" decoding="sync" data-o="'+esc(c.io||"")+'" onerror="if(this.dataset.fb)return;this.dataset.fb=1;if(this.dataset.o){this.src=this.dataset.o}else{this.classList.add(\'noimg\');this.alt=\'\'}">'}
function wish(k){S.items[k]=Object.assign({p:[]},S.items[k],{s:"w",a:Date.now(),bp:null,bd:"",ct:""});save("🎯 Dans ta wishlist")}
function acquire(k,price,date,ct){var edit=S.items[k]&&S.items[k].s==="o",a0=edit&&S.items[k].a;S.items[k]=Object.assign({p:[]},S.items[k],{s:"o",a:Date.now(),bp:num(price),bd:date||today()});if(edit)S.items[k].a=a0;if(ct!=null)S.items[k].ct=ct;V.open=null;save(edit?"Achat modifié":"🎉 « "+card(k).n+" » est dans ta collection !")}
function remove(k){if(!confirm("Supprimer « "+card(k).n+" » de ta liste ?"))return;delete S.items[k];V.open=null;save("Carte supprimée")}

// ----- Affichage -----
function render(){renderStats();renderMine();renderCat()}
function renderStats(){
  var w=0,o=0,spent=0,has={};
  Object.keys(S.items).forEach(function(k){if(!card(k))return;var it=S.items[k];if(it.s==="o"){o++;spent+=Number(it.bp)||0;var bb=k.split("#")[0];if(M[bb])has[bb]=1}else w++});
  var pct=CAT.length?Math.round(Object.keys(has).length/CAT.length*100):0;
  $("mc").textContent="("+(w+o)+")";$("cc").textContent="("+CAT.length+")";
  $("stats").innerHTML='<div class="sb"><b>'+o+'</b><small>possédées</small></div><div class="sb"><b>'+w+'</b><small>recherchées</small></div><div class="sb"><b>'+eur(spent)+'</b><small>dépensés</small></div><div class="prog"><i style="width:'+pct+'%"></i></div><div class="mut" style="grid-column:1/-1;text-align:center">'+pct+' % du catalogue complété</div>';
  $("sets").innerHTML=SETS().slice(1).map(function(s){var a=CAT.filter(function(c){return c.s===s}),n=a.filter(function(c){return has[c.id]}).length;return{s:s,n:n,t:a.length}}).sort(function(a,b){return b.n/b.t-a.n/a.t}).map(function(x){
    return'<button type="button" class="set" data-s="'+esc(x.s)+'"><span>'+esc(x.s)+'</span><span class="prog"><i style="width:'+x.n/x.t*100+'%"></i></span><b>'+(x.n===x.t?"🏆 ":"")+x.n+"/"+x.t+'</b></button>'}).join("");
}
function btn(a,k,t,cl){return'<button type="button" class="btn '+(cl||"")+'" data-a="'+a+'" data-id="'+esc(k)+'">'+t+'</button>'}
function form(k,it){
  var m=V.open.m,price=function(l,v){return'<label>'+l+'<input type="number" step="0.01" min="0" inputmode="decimal" id="fp" value="'+(v!=null?v:"")+'"></label>'},date=function(v){return'<label>Date<input type="date" id="fd" value="'+esc(v)+'"></label>'};
  var h=m==="price"?price("Prix vu €")+date(today())+'<label>Site<select id="fs"><option>Cardmarket</option><option>Vinted</option></select></label>'+btn("savep",k,"Ajouter","ok")

   :price("Prix payé €",it.bp)+date(it.bd||today())+'<label>N° certificat PSA (facultatif)<input id="fc" inputmode="numeric" value="'+esc(it.ct)+'"></label>'+btn("saveb",k,"Valider ✅","ok");
  return'<div class="form">'+h+btn("cancel",k,"Annuler")+'</div>';
}
function openCard(k){
  var c=card(k),root=document.getElementById("card");if(!c||!root)return;
  var it=S.items[k]||{},l=lp(it),t=typeLbl(c);
  root.innerHTML='<div class="cwrap" role="dialog" aria-modal="true">'+
    '<div class="chead"><div><div class="ctitle">'+esc(c.n)+(c.H?' <span class="vl">'+esc(c.H)+'</span>':'')+'</div>'+
    '<div class="cmut">'+esc([c.f||c.c,"🇯🇵","PSA 10"].filter(Boolean).join(" · "))+'</div></div>'+
    '<button type="button" class="x" aria-label="Fermer">✕</button></div>'+
    '<div class="cbody">'+bigImg(c)+'</div>'+
    '<div class="cinfo">'+
      '<div class="crow"><span>Set</span><b>'+esc(c.s)+'</b><small>'+esc(setInfo(c.s).name)+'</small></div>'+
      '<div class="crow"><span>Type</span><b>'+esc(t||"SP")+'</b><small>'+esc(c.H||"Japan")+'</small></div>'+
      (l?'<div class="crow"><span>Prix</span><b>'+eur(l.p)+'</b><small>dernier relevé</small></div>':'')+
    '</div>'+
    '<div class="cactions">'+btn("zoom",k,"🔍 Agrandir")+btn("wish",k,S.items[k]&&S.items[k].s==="w"?"🎯 Retirer de la wishlist":"🎯 Wishlist")+btn("own",k,S.items[k]&&S.items[k].s==="o"?"✅ Possédée":"✅ Je l’ai","ok")+'</div>'+
    '<div class="craw"><button type="button" class="btn" data-a="link" data-id="'+esc(k)+'">🔗 Voir sur le site officiel</button></div>'+links(c,it)+'</div>';
  root.hidden=false;document.body.classList.add("modal");
  root.querySelector(".x").onclick=closeCard;
  root.querySelector('[data-a="link"]').onclick=function(){window.open('https://www.onepiece-cardgame.com/cardlist/?freewords='+encodeURIComponent((c.f||c.c).replace(/_p\d+$/,'')),'_blank','noopener')};
  root.querySelector('[data-a="zoom"]').onclick=function(){zoom(root.querySelector(".cbody img"))};
  root.querySelector('[data-a="wish"]').onclick=function(){closeCard();toggleFrom(k,"w")};
  root.querySelector('[data-a="own"]').onclick=function(){closeCard();toggleFrom(k,"o")};
  root.onclick=function(e){if(!e.target.closest(".cwrap"))closeCard()};
  root.querySelector(".cbody img").onclick=function(ev){ev.stopPropagation();if(this.dataset.fb&&!this.complete)return;zoom(this)};
}
function closeCard(){var root=document.getElementById("card");if(root)root.hidden=true;document.body.classList.remove("modal")}
function toggleFrom(id,a){var s=status(id),key=Object.keys(S.items).filter(function(k){return k.split("#")[0]===id&&S.items[k].s===s})[0]||id;
  if(s===a)remove(key);else if(a==="o")acquire(key,null,today());else if(!s||confirm("Tu possèdes déjà cette carte. La remettre en wishlist ?"))wish(key)}
function submitOwn(k){var p=prompt("Prix payé € (laisser vide si inconnu)","");if(p===null)return;var ct=prompt("N° certificat PSA (facultatif)","");if(ct===null)return;acquire(k,p,today(),ct.replace(/\D/g,""))}
function renderMine(){
  var I=S.items,price=function(k){return I[k].s==="o"&&I[k].bp!=null?I[k].bp:lp(I[k])};
  var ids=Object.keys(I).filter(function(k){var c=card(k);return c&&(V.mf==="all"||I[k].s===V.mf)&&(!V.q||match(c,V.q))});
  ids.sort(function(a,b){var A=card(a),B=card(b);
    if(V.ms==="az")return A.n.localeCompare(B.n,"fr");
    if(V.ms==="code")return cmpCode(A,B);
    if(V.ms==="pa"||V.ms==="pd"){var u=price(a),v=price(b);if(u==null||v==null)return u==null&&v==null?0:u==null?1:-1;return V.ms==="pa"?u-v:v-u}
    if(I[a].s!==I[b].s)return I[a].s==="w"?-1:1;return(I[b].a||0)-(I[a].a||0)});
  if(!ids.length){$("ml").innerHTML='<div class="empty">'+(V.q?"Aucune de tes cartes ne correspond.":"Rien ici pour l'instant.<br>Va dans le Catalogue et touche 🎯 sur une carte.")+'</div>';return}
  $("ml").innerHTML=ids.map(function(k){
    var c=card(k),it=I[k],ps=sp(it),l=ps[ps.length-1],p=ps[ps.length-2],tr="";
    if(l&&p&&p.p&&l.p!==p.p)tr=' <span class="'+(l.p>p.p?"up":"dn")+'">'+(l.p>p.p?"▲ ":"▼ ")+Math.abs((l.p-p.p)/p.p*100).toFixed(0)+'%</span> ';
    var meta=c.x?[c.c,c.s].filter(Boolean).join(" · "):[c.c,c.s,"🇯🇵","PSA 10"].filter(Boolean).join(" · ");
    var h='<div class="c '+it.s+'" data-k="'+esc(k)+'">'+img(c)+'<div class="b"><h3>'+esc(c.n)+'</h3><div class="mut">'+esc(meta)+'</div>';
    if(it.s==="o")h+='<div class="pr">✅ Acheté '+eur(it.bp)+(it.bd?' <span class="mut">le '+esc(fd(it.bd))+'</span>':'')+(it.note?' <span class="mut">· '+esc(it.note)+'</span>':'')+'</div>'+(l?'<div class="pr">Dernier prix : <b>'+eur(l.p)+'</b>'+(it.bp!=null?' <span class="'+(l.p<it.bp?"up":"dn")+'">('+(l.p>it.bp?"+":"")+eur(l.p-it.bp)+')</span>':'')+' '+spark(ps)+'</div>':'')+(it.ct?'<div class="lk"><a target="_blank" rel="noopener" href="https://www.psacard.com/cert/'+esc(it.ct)+'">🔎 Certificat PSA '+esc(it.ct)+'</a></div>':'')+'<div class="act2">'+btn("price",k,"＋ Prix")+btn("edit",k,"✏️ Modifier l'achat")+btn("tow",k,"↩︎ Remettre en wishlist")+btn("del",k,"🗑 Supprimer","del")+'</div>';
    else{
      h+='<div class="pr">Dernier prix : <b>'+(l?eur(l.p):"—")+'</b>'+tr+spark(ps)+(l?' <span class="mut">'+esc((l.s?l.s+" ":"")+fd(l.d))+'</span>':'')+'</div>'+links(c,it)+'<div class="act2">'+btn("buy",k,"✅ Je l'ai !","ok")+btn("price",k,"＋ Prix")+btn("del",k,"🗑 Supprimer","del")+'</div>'}
    return h+""+'</div></div>'}).join("");
}
function status(id){var s="";Object.keys(S.items).forEach(function(k){if(k.split("#")[0]===id&&s!=="o")s=S.items[k].s});return s}
function renderCat(){
  $("chips").innerHTML=SETS().map(function(s){return'<button type="button" class="chip'+(s===V.set?" on":"")+'" data-s="'+esc(s)+'">'+esc(s)+'</button>'}).join("");
  var a=CAT.filter(function(c){var s=status(c.id);return(V.set==="Tous"||c.s===V.set)&&!(V.cf==="miss"&&s==="o")&&!(V.cf==="own"&&s!=="o")&&!(V.tf&&V.tf!=="all"&&c.t!==V.tf)&&(!V.q||match(c,V.q))});
  if(V.cs==="az")a.sort(function(x,y){return x.n.localeCompare(y.n,"fr")});else if(V.cs==="code")a.sort(cmpCode);
  $("cat").innerHTML=a.map(function(c){var s=status(c.id);
    return'<div class="k '+s+'" data-k="'+c.id+'">'+(s?'<span class="bd '+s+'">'+(s==="o"?"✅":"🎯")+'</span>':'')+img(c)+
     '<div class="nm">'+esc(c.n)+(c.H?' <span class="vl">'+esc(c.H)+'</span>':'')+'</div>'+(c.t?'<div class="tg">'+esc(typeLbl(c))+'</div>':'')+
     '<div class="mut">'+esc((c.f||c.c||"?")+" · "+setInfo(c.s).name)+'</div>'+
     '<div class="ka"><button type="button" aria-label="Ajouter à ma wishlist" class="'+(s==="w"?"act":"")+'" data-a="w" data-id="'+c.id+'">🎯</button></div>'+
     ""+'</div>'}).join("")||'<div class="empty">Aucune carte trouvée.'+(V.q?'<br><br><button type="button" class="btn" data-a="custom">Ajouter « '+esc(V.q)+' » à ma wishlist</button>':'')+'</div>';
}
// ----- Classement officiel : lit le catalogue japonais officiel (champ 入手情報 = produit d'origine) -----
function parseOFF(html,code){
  var d=new DOMParser().parseFromString(html,"text/html"),out=[];
  d.querySelectorAll(".resultCol").forEach(function(x){
    var col=x.querySelector(".col-2")||x,num=((col.querySelector(".number")||{}).textContent||"").replace(/\s+/g,"");
    if(num!==code)return;
    var im=col.querySelector("img"),src=im?(im.getAttribute("src")||""):"",f=((/([A-Z0-9]+-\d+(?:_p\d+)?)\.png/i.exec(src)||[])[1])||"";
    var rk=((col.querySelector(".rarity")||{}).textContent||"").replace(/\s+/g,""),txt=((col.querySelector("dl")||col).textContent||"").replace(/\s+/g," ");
    var m=/【([A-Z]+-?\d+)】/.exec(txt);if(!m)return;
    var t=/SPカード|SPCARD/i.test(rk)?"sp":/LEADER/i.test(rk)?"leader":/FlagshipBattle/i.test(txt)?"flagship":"sp";
    out.push({f:f||code,s:setNum(m[1]),t:t,H:((txt.match(/FlagshipBattle([A-Za-z]+\d{4})/)||[])[1]||"")});
  });
  return out;
}
function accept(c,o){var w="";
  if(c.i&&c.i.indexOf("data:")!==0){var m=/([A-Z0-9]+-\d+(?:_p\d+)?)\.png/i.exec(c.i);if(m&&m[1]!==o.f)w="image actuelle "+m[1]+" ≠ "+o.f}
  if(w){console.warn("SKIP",c.id,c.c,c.n,w,o);return false}
  Object.assign(c,OF[c.id]={f:o.f,s:o.s,t:o.t,H:o.H});applyOF(c,OF[c.id]);return true}
var busy=false,idx=0;
async function syncAll(){
  if(busy)return;busy=true;
  try{for(;idx<CAT.length;idx++){var c=CAT[idx];if(OF[c.id])continue;
      var raw=c.c||"",code=raw.replace(/_p\d+$/,"");if(!/^(OP|EB|PRB|ST)\d+-\d+$/.test(code))continue;
      var h=await(await fetch("https://www.onepiece-cardgame.com/cardlist/?freewords="+encodeURIComponent(raw))).text(),rs=parseOFF(h,code);
      if(rs.length===1)accept(c,rs[0]);else if(rs.length===2&&rs[0].f===rs[1].f)accept(c,rs[0]);else if(rs.length)console.warn("AMBIGU",c.id,c.c,rs);
      if(idx%5===4){saveOF();refreshSets();render()}
      await new Promise(function(z){setTimeout(z,150)});
    }
  }catch(e){console.warn("sync arrêté",e)}
  saveOF();busy=false;refreshSets();render();
}
// ----- Clics -----
function tab(t){document.querySelectorAll(".tab").forEach(function(x){x.classList.toggle("on",x.dataset.t===t)});$("pm").hidden=t!=="pm";$("pc").hidden=t!=="pc";window.scrollTo(0,0)}
document.querySelectorAll(".tab").forEach(function(b){b.onclick=function(){tab(b.dataset.t)}});
["mf","cf"].forEach(function(id){$(id).onclick=function(e){var b=e.target.closest("button");if(!b)return;V[id]=b.dataset.f;$(id).querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b)});render()}});
$("ms").onchange=function(){V.ms=this.value;renderMine()};
$("cs").onchange=function(){V.cs=this.value;renderCat()};
var tf=document.getElementById("tf");if(tf)tf.onclick=function(e){var b=e.target.closest("button");if(!b)return;V.tf=b.dataset.f;this.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b)});renderCat()};
$("chips").onclick=function(e){var b=e.target.closest("button");if(b){V.set=b.dataset.s;renderCat()}};
$("sets").onclick=function(e){var b=e.target.closest("button");if(!b)return;V.set=b.dataset.s;V.cf="miss";$("cf").querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x.dataset.f==="miss")});clearTimeout(qt);V.q="";$("q").value="";$("qx").hidden=true;render();tab("pc")};
var qt;$("q").oninput=function(){var v=this.value;$("qx").hidden=!v;clearTimeout(qt);qt=setTimeout(function(){V.q=v.trim();render()},120)};
$("qx").onclick=function(){clearTimeout(qt);$("q").value="";V.q="";this.hidden=true;render();$("q").focus()};
$("cat").onclick=function(e){var b=e.target.closest("button");
  if(!b){var k=e.target.closest(".k");if(k)openCard(k.dataset.k);return}var a=b.dataset.a,id=b.dataset.id;
  if(a==="sync"){var c=CAT.filter(function(x){return x.id===id})[0],code=(c.c||"").replace(/_p\d+$/,"");delete OF[id];fetch("https://www.onepiece-cardgame.com/cardlist/?freewords="+encodeURIComponent(c.c)).then(function(r){return r.text()}).then(function(h){var rs=parseOFF(h,code);if(rs.length===1&&accept(c,rs[0])){toast("✅ "+rs[0].f+" · "+rs[0].s)}else if(rs.length>1&&rs[0].f===rs[1].f&&accept(c,rs[0])){toast("✅ "+rs[0].f+" · "+rs[0].s)}else toast("Plusieurs versions possibles : voir la console");refreshSets();render()}).catch(function(){toast("⚠️ Site officiel injoignable")});return}
  if(a==="custom"){var k="x"+Date.now();S.items[k]={s:"w",a:Date.now(),p:[],x:{n:V.q,c:"",s:"",i:""}};save("🎯 Carte ajoutée");return}
  if(a!=="w")return;
  var s=status(id),key=Object.keys(S.items).filter(function(k){return k.split("#")[0]===id&&S.items[k].s===s})[0]||id;
  if(s==="w")remove(key);
  else if(s==="o"){if(confirm("Tu possèdes déjà cette carte. La remettre en wishlist ?"))wish(key)}
  else wish(key)};
$("ml").onclick=function(e){var b=e.target.closest("button");
  if(!b){var k=e.target.closest(".c");if(k)openCard(k.dataset.k);return}
  var a=b.dataset.a,id=b.dataset.id,it=S.items[id];if(!it)return;
  if(a==="buy"||a==="edit"){var p=prompt((it.bp!=null?"Prix payé":"Prix payé €")+" (laisser vide si inconnu)",it.bp!=null?it.bp:"");if(p===null)return;var ct=prompt("N° certificat PSA (facultatif)",it.ct||"");acquire(id,p,it.bd||today(),ct==null?"":ct.replace(/\D/g,""));}
  else if(a==="price"){var v=prompt("Prix relevé € (Cardmarket / Vinted)",lp(it)!=null?lp(it):"");if(v===null)return;var n=num(v);if(n==null){toast("Prix invalide");return}it.p=(it.p||[]).concat([{d:today(),p:n,s:"Cardmarket"}]);save("Prix ajouté")}
  else if(a==="tow"){if(confirm("Remettre en wishlist ? Les infos d'achat seront effacées."))wish(id)}
  else if(a==="del")remove(id)
};
function zoom(i){if(!i)return;var z=document.createElement("div");z.id="zoom";z.innerHTML='<img src="'+esc(i.src)+'" alt="'+esc(i.alt)+'"><p class="zhint">Touche pour fermer</p>';z.onclick=function(){z.remove()};document.body.appendChild(z)}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&$("zoom"))$("zoom").remove()});

// ----- Sauvegarde / restauration -----
$("bx").onclick=function(){var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(pack(),null,1)],{type:"application/json"}));a.download="roadponeglyphe-"+today()+".json";a.click();toast("Sauvegarde téléchargée")};
$("br").onclick=function(){$("bf").click()};
$("bf").onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);if(!d||(d.v!==2&&!Array.isArray(d.cards)))throw 0;if(!confirm("Remplacer tes données actuelles par cette sauvegarde ?"))return;apply(d);save("Données restaurées")}catch(e){toast("⚠️ Fichier invalide")}};r.readAsText(f);this.value=""};
if(typeof navigator!=="undefined"&&"serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});
if(typeof navigator!=="undefined"&&"serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});
syncAll();
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeCard()});
init();
})();
