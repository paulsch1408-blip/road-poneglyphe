// Garde une copie du site pour l'ouvrir sans connexion. Toujours la version en ligne d'abord.
var C="poneglyphe";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","style.css?v=22","script.js?v=22","data.js","banniere.jpg","titre.png","base_shop_v1.jpg"])}))});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
  var q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;
  e.respondWith(fetch(q.url,{cache:"no-cache"}).then(function(r){if(r.ok){var k=r.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(q.url,k)}))}return r})
    .catch(function(){return caches.match(q.url).then(function(r){return r||(q.mode==="navigate"?caches.match("./"):Response.error())})}));
});
