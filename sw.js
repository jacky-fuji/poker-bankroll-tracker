/* Poker Bankroll Tracker — Service Worker
   アプリ本体（HTML / manifest / アイコン）をキャッシュし、オフラインでも開けるようにする。
   データ本体は localStorage に保存されるため、ここでは扱わない。 */
const CACHE = 'poker-bankroll-v1';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // ページ遷移はネットワーク優先（新しい版を取りに行き、失敗したらキャッシュ）
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put('../index.html', copy));
          return res;
        })
        .catch(() => caches.match('../index.html'))
    );
    return;
  }
  // それ以外のアセットはキャッシュ優先
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((cache) => cache.put(req, copy));
      return res;
    }))
  );
});
