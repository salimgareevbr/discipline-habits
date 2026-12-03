const CACHE = 'discipline-v6';
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.png",
  "./icon512.png",
  "./samurai-jack.png",
  "./v4/",
  "./v4/index.html",
  "./v4/manifest.json",
  "./v4/samurai-jack.png",
  "./rank-01-student.png",
  "./rank-02-wanderer.png",
  "./rank-03-ronin.png",
  "./rank-04-warrior.png",
  "./rank-05-samurai.png",
  "./rank-06-senior-samurai.png",
  "./rank-07-path-keeper.png",
  "./rank-08-master.png",
  "./rank-09-legend.png",
  "./v4/rank-01-student.png",
  "./v4/rank-02-wanderer.png",
  "./v4/rank-03-ronin.png",
  "./v4/rank-04-warrior.png",
  "./v4/rank-05-samurai.png",
  "./v4/rank-06-senior-samurai.png",
  "./v4/rank-07-path-keeper.png",
  "./v4/rank-08-master.png",
  "./v4/rank-09-legend.png"
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('discipline-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (request.mode !== 'navigate') return (await cache.match(request)) || fetch(request);
    try {
      const response = await fetch(request, { cache: 'no-cache' });
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch {
      return (await cache.match(request)) || (await cache.match(request, { ignoreSearch: true })) || Response.error();
    }
  })());
});
