// Service worker: guarda o app para funcionar sem internet.
// Ao publicar uma versão nova do index.html, aumente o número em VERSAO.
const VERSAO = 'corretor-v2';
const ARQUIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => {
    const rede = fetch(e.request).then((r) => {
      if (r && r.ok && new URL(e.request.url).origin === location.origin) caches.open(VERSAO).then((c) => c.put(e.request, r.clone()));
      return r;
    }).catch(() => hit);
    return hit || rede;
  }));
});
