const CACHE_NAME = "tech-business-shell-v2";
const APP_ROOT_URL = new URL("./", self.registration.scope);
const APP_ROOT_PATH = APP_ROOT_URL.pathname;
const APP_SHELL = [
  APP_ROOT_URL.href,
  new URL("manifest.json", APP_ROOT_URL).href,
  new URL("icon.svg", APP_ROOT_URL).href,
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith("tech-business-") && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate" && url.pathname.startsWith(APP_ROOT_PATH)) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
          await cache.put(APP_ROOT_URL.href, response.clone());
        }
        return response;
      } catch {
        return (await caches.match(request)) ||
          (await caches.match(APP_ROOT_URL.href)) ||
          Response.error();
      }
    })());
    return;
  }

  const isAppAsset =
    url.pathname.startsWith(`${APP_ROOT_PATH}_next/static/`) ||
    url.href === new URL("manifest.json", APP_ROOT_URL).href ||
    url.href === new URL("icon.svg", APP_ROOT_URL).href;

  if (isAppAsset) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      if (cached) return cached;

      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch {
        return Response.error();
      }
    })());
  }
});
