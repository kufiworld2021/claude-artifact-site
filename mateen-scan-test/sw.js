/* 05/12/2026: test copy retired · this worker clears its caches and removes itself */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('mateen-scan-test')===0}).map(function(x){return caches.delete(x)}))}).then(function(){return self.registration.unregister()}).then(function(){return self.clients.matchAll()}).then(function(C){C.forEach(function(c){c.navigate('../mateen-scan/')})}))});
