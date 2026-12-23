/**
 * 法海津梁 PWA Service Worker
 * 快取核心介面與資料庫，讓 iPhone 與安卓平板啟動更快速、支援安裝至主畫面
 */

const CACHE_NAME = "dharma-platform-pwa-v101";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./podcast-data.js",
  "./quotes-108.js",
  "./i18n.js",
  "./library-data.js",
  "./library-en.js",
  "./lecture-data.js",
  "./lecture-en.js",
  "./en-data.js",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/emblem-dark.png",
  "./icons/emblem-light.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-first for HTML/JS/CSS so updates always appear promptly, fallback to cache offline
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
