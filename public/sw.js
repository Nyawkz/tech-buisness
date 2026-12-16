const CACHE_NAME = "tech-business-shell-v4";
const META_CACHE = "tech-business-meta";
const CURRENT_VERSION_KEY = new URL("__app_version__", self.registration.scope).href;
const PENDING_VERSION_KEY = new URL("__pending_app_version__", self.registration.scope).href;
const APP_ROOT_URL = new URL("./", self.registration.scope);
const APP_ROOT_PATH = APP_ROOT_URL.pathname;
const VERSION_URL = new URL("version.json", APP_ROOT_URL);
const APP_SHELL = [
  APP_ROOT_URL.href,
  new URL("manifest.json", APP_ROOT_URL).href,
  new URL("icon.svg", APP_ROOT_URL).href,
  VERSION_URL.href,
];

async function readStoredVersion(key = CURRENT_VERSION_KEY) {
  const cache = await caches.open(META_CACHE);
  const response = await cache.match(key);
  return response ? Number(await response.text()) : null;
}

async function writeStoredVersion(version, key = CURRENT_VERSION_KEY) {
  const cache = await caches.open(META_CACHE);
  await cache.put(key, new Response(String(version)));
}

async function notifyClients() {
  const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  for (const client of clients) client.postMessage({ type: "APP_UPDATE_AVAILABLE" });
}

async function checkForUpdate() {
  try {
    const response = await fetch(VERSION_URL.href, { cache: "no-store" });
    if (!response.ok) return;
    const data = await response.json();
    const serverVersion = Number(data.version);
    if (!Number.isInteger(serverVersion) || serverVersion < 1) return;

    const localVersion = await readStoredVersion();
    if (localVersion === null) {
      await writeStoredVersion(serverVersion);
      return;
    }
    if (serverVersion > localVersion) {
      await writeStoredVersion(serverVersion, PENDING_VERSION_KEY);
      await notifyClients();
    }
  } catch {
    // Offline: keep the locally cached version and continue running.
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await checkForUpdate();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const pendingVersion = await readStoredVersion(PENDING_VERSION_KEY);
    if (pendingVersion !== null) {
      await writeStoredVersion(pendingVersion);
      const meta = await caches.open(META_CACHE);
      await meta.delete(PENDING_VERSION_KEY);
    }
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith("tech-business-shell-") && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "CHECK_FOR_UPDATE") {
    event.waitUntil(checkForUpdate());
  }
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
  if (event.data?.type === "APPLY_UPDATE") {
    event.waitUntil((async () => {
      const pendingVersion = await readStoredVersion(PENDING_VERSION_KEY);
      if (pendingVersion !== null) {
        await writeStoredVersion(pendingVersion);
        const meta = await caches.open(META_CACHE);
        await meta.delete(PENDING_VERSION_KEY);
      }
      event.source?.postMessage({ type: "APP_UPDATE_APPLIED" });
    })());
  }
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
    url.href === new URL("icon.svg", APP_ROOT_URL).href ||
    url.href === VERSION_URL.href;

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
