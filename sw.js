// Service Worker：让网页可离线打开、可安装成桌面应用。
// 只缓存本站静态文件；翻译 API 请求（其它域名）一律放行，不缓存。
const CACHE = "wodefanyi-v1";
const ASSETS = ["翻译.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // API 调用直连，不经缓存
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
