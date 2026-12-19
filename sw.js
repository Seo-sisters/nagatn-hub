// 화면 파일과 그림만 저장해 두고, 시트 데이터는 항상 새로 받아옵니다.
const CACHE = 'nagatn-hub-v3';
const FILES = ["./", "./index.html", "./config.js", "./manifest.json", "./img/briefing-0.png", "./img/briefing-1.png", "./img/briefing-2.png", "./img/briefing-3.png", "./img/briefing-4.png", "./img/briefing-5.png", "./img/briefing-6.png", "./img/briefing-7.png", "./img/d-closed.jpg", "./img/d-open.jpg", "./img/e-closed.jpg", "./img/e-open.jpg", "./img/icon-192.png", "./img/icon-512.png", "./img/leather.jpg", "./img/logo.png", "./img/m-closed.jpg", "./img/m-open.jpg", "./img/mug-0.png", "./img/mug-1.png", "./img/mug-2.png", "./img/note-0.png", "./img/note-1.png", "./img/note-2.png", "./img/organize-0.png", "./img/organize-1.png", "./img/organize-2.png", "./img/organize-3.png", "./img/organize-4.png", "./img/organize-5.png", "./img/organize-6.png", "./img/organize-7.png", "./img/organize-8.png", "./img/plant-0.png", "./img/plant-1.png", "./img/plant-2.png", "./img/plant-3.png", "./img/plant-4.png", "./img/plant-5.png", "./img/plant-wilt.png", "./img/screen-cal.png", "./img/search-0.png", "./img/search-1.png", "./img/search-2.png", "./img/search-3.png", "./img/search-4.png", "./img/search-5.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  // 화면 파일은 새 버전 우선, 실패하면 저장본
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(cc => cc.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
