const CACHE_NAME = "campuseats-shell-v1";
const STATIC_SHELL = ["/", "/index.html", "/manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(STATIC_SHELL);

      try {
        const response = await fetch("/index.html", { cache: "no-store" });
        const html = await response.text();
        const matches = [
          ...html.matchAll(/(?:src|href)=["'](\/assets\/[^"']+)["']/g),
        ];
        const hashedAssets = [...new Set(matches.map((m) => m[1]))];
        if (hashedAssets.length > 0) {
          await cache.addAll(hashedAssets);
        }
      } catch (err) {
        console.warn("[SW] Failed to precache hashed assets:", err);
      }

      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes("//")) return;

  const isPageRequest =
    request.mode === "navigate" ||
    request.headers.get("accept")?.includes("text/html");

  if (isPageRequest) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put("/index.html", copy));
          }
          return response;
        })
        .catch(async () => {
          const cachedIndex = await caches.match("/index.html", {
            ignoreVary: true,
          });
          return cachedIndex || caches.match("/", { ignoreVary: true });
        }),
    );
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreVary: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok && url.pathname.startsWith("/assets/")) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    }),
  );
});
