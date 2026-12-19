// 화면 파일과 그림만 저장해 두고, 시트 데이터는 항상 새로 받아옵니다.
const CACHE = 'nagatn-hub-v1';
const FILES = ['./', './index.html', './config.js', './manifest.json',
  './img/logo.png', './img/leather.jpg', './img/icon-192.png', './img/icon-512.png',
  './img/m-closed.jpg', './img/m-open.jpg', './img/d-closed.jpg', './img/d-open.jpg', './img/e-closed.jpg', './img/e-open.jpg',
  './img/briefing-0.png', './img/briefing-1.png', './img/briefing-2.png',
  './img/organize-0.png', './img/organize-1.png', './img/organize-7.png',
  './img/search-0.png', './img/search-4.png', './img/search-5.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  // 화면 파일은 새 버전 우선, 실패하면 저장본
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(cc => cc.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
