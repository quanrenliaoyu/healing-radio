/* User source deployment: only this app's static shell is cached.
   No audio/API proxy, no other origin cache deletion, no forced client reload. */
var CACHE='healing-radio-upload-intros-20261023-v2';
var ROOT=new URL('./',self.location.href).pathname;
var SHELL=[ROOT,ROOT+'index.html',ROOT+'manifest.webmanifest',ROOT+'icon-192.png',ROOT+'icon-512.png',ROOT+'apple-touch-icon.png',ROOT+'ratings-data-20261023v2.js',ROOT+'ratings-ui-20261023v2.js',ROOT+'ratings-20261023v2.css'];
var ALLOWED=new Set(SHELL);
self.addEventListener('install',function(event){event.waitUntil(caches.open(CACHE).then(function(cache){return cache.addAll(SHELL.map(function(path){return new Request(path,{cache:'reload'});}));}));});
self.addEventListener('activate',function(event){event.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(key){return key!==CACHE&&(key.indexOf('healing-radio-upload-')===0||key.indexOf('healing-radio-shell-')===0||key==='healing-radio-v1');}).map(function(key){return caches.delete(key);}));}));});
self.addEventListener('fetch',function(event){var req=event.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==self.location.origin||url.search||!ALLOWED.has(url.pathname)||req.destination==='audio'||req.headers.has('range'))return;event.respondWith(caches.open(CACHE).then(function(cache){return cache.match(url.pathname).then(function(hit){if(hit)return hit;return fetch(req).then(function(response){if(response.ok)cache.put(url.pathname,response.clone());return response;});});}));});

/* pwa-isolation-20261023-v1: activate after old app windows close; never reload an active player. */
