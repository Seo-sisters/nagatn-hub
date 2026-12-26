// 화면 파일과 3D 라이브러리만 저장해 두고, 시트 데이터는 항상 새로 받아옵니다.
const CACHE = 'nagatn-hub-v10';
const FILES = ['./', './index.html', './config.js', './manifest.json', './icon-192.png', './icon-512.png'];
const LIB = 'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.min.js';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all([...FILES, LIB].map(f => c.add(f).catch(() => {}))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('nagatn-hub-') && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.url === LIB) { e.respondWith(caches.match(LIB).then(r => r || fetch(e.request))); return; }
  if (new URL(e.request.url).origin !== location.origin) return;
  // 화면 파일은 새 버전 우선, 실패하면 저장본
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(cc => cc.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
