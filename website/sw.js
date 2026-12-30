/* Failtush — CSE-66 Semester 5 Study Hub — full offline-first PWA service worker (v316).
   Pre-caches the entire app shell, CSS, JS, all 224 reading notes, all 224 blog stories,
   all 640+ MCQs, flashcards, routines, and lab kits. Serves shell assets cache-first for
   instant offline boot, and caches viewed PDFs/slides/docs, KaTeX, Fonts & Firebase SDK. */
const CACHE = "sem5hub-v332-20261230";
const CDN_CACHE = "sem5hub-cdn-v1";
const MEDIA_CACHE = "sem5hub-media-v1";

const SHELL = [
  "./",
  "./index.html",
  "./manifest.json?v=331",
  "./assets/favicon.svg?v=306",
  "./404.html",
  "./assets/icon-192.png?v=306",
  "./assets/icon-512.png?v=306",
  "./assets/icon-maskable-192.png?v=306",
  "./assets/icon-maskable-512.png?v=306",
  "./assets/apple-touch-icon.png?v=306",
  "./assets/study-hub.css?v=332",
  "./assets/auth-illustration.svg?v=147",
  "./assets/study-hub-data.js?v=315",
  "../assets/flashcards-data.js?v=65",
  "./assets/study-hub-extras.js?v=195",
  "./assets/study-hub-blog-data.js?v=301",
  "./assets/study-hub-blog-data-2.js?v=220",
  "./assets/study-hub-blog-stories-extra.js?v=301",
  "./assets/study-hub-blog-enrich.js?v=204",
  "./assets/study-hub-blog-exam-pack.js?v=220",
  "./assets/study-hub-blog-chapters.js?v=301",
  "./assets/study-hub-blog-diagrams.js?v=116",
  "./assets/eee-lab-kit.js?v=72",
  "./assets/oop-tracing-data.js?v=105",
  "./assets/oop-lab-kit.js?v=128",
  "./assets/dbms-lab-kit.js?v=128",
  "./assets/exam-weapons.js?v=72",
  "./assets/reading-notes-diagrams.js?v=135",
  "./assets/reading-notes-data.js?v=303",
  "./assets/pyq-bank-data.js?v=301",
  "./assets/routine-sections.js?v=330",
  "./assets/study-hub.js?v=331",
  "./assets/firebase-config.js?v=150",
  "./assets/firebase-sync.js?v=330",
  "./assets/smart-hub.js?v=331"
];

const CDN_PRECACHE = [
  "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css",
  "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js",
  "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"
];

function fetchWithTimeout(req, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout")), ms);
    fetch(req, { cache: "no-store" })
      .then((res) => { clearTimeout(timer); resolve(res); })
      .catch((err) => { clearTimeout(timer); reject(err); });
  });
}

function matchCacheFallback(req) {
  return caches.match(req).then((hit) => hit || caches.match(req, { ignoreSearch: true }));
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE).then((c) =>
        Promise.all(
          SHELL.map((u) =>
            fetch(new Request(u, { cache: "reload" }))
              .then((r) => { if (r && r.ok) return c.put(u, r); })
              .catch(() => {})
          )
        )
      ),
      caches.open(CDN_CACHE).then((c) =>
        Promise.all(
          CDN_PRECACHE.map((u) =>
            fetch(u, { mode: "cors" })
              .then((r) => { if (r && r.ok) return c.put(u, r); })
              .catch(() => {})
          )
        )
      )
    ]).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("sem5hub-") && k !== CACHE && k !== CDN_CACHE && k !== MEDIA_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Cache KaTeX, Google Fonts, and Firebase SDK modules in CDN_CACHE for full offline rendering
  if (
    url.origin !== location.origin &&
    (url.hostname === "cdn.jsdelivr.net" ||
      url.hostname === "fonts.googleapis.com" ||
      url.hostname === "fonts.gstatic.com" ||
      url.hostname === "www.gstatic.com")
  ) {
    event.respondWith(
      caches.open(CDN_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          const net = fetch(req)
            .then((res) => {
              if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
              return res;
            })
            .catch(() => cached);
          return cached || net;
        })
      )
    );
    return;
  }

  if (url.origin !== location.origin) return;

  // Navigations: fast 2.5s network-first with instant offline cache fallback
  if (req.mode === "navigate") {
    event.respondWith(
      fetchWithTimeout(req, 2500)
        .then((res) => {
          if (res && res.ok) caches.open(CACHE).then((c) => c.put("./index.html", res.clone()));
          return res;
        })
        .catch(() =>
          matchCacheFallback(req)
            .then((hit) => hit || caches.match("./index.html"))
            .then((hit) => hit || caches.match("./"))
            .then((hit) => hit || caches.match("./404.html"))
        )
    );
    return;
  }

  // Own app shell assets (CSS, JS, SVGs, icons, manifest): cache-first for instant offline load
  if (url.pathname.includes("/assets/") || url.pathname.endsWith("/manifest.json")) {
    event.respondWith(
      caches.open(CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req)
            .then((res) => {
              if (res && res.ok) cache.put(req, res.clone());
              return res;
            })
            .catch(() => matchCacheFallback(req));
        })
      )
    );
    return;
  }

  // Course PDFs, slides, docs & images: cache-first in persistent MEDIA_CACHE so viewed PDFs work offline
  if (/\.(pdf|png|jpe?g|webp|svg|pptx?|docx?|txt|csv)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req)
            .then((res) => {
              if (res && res.ok) cache.put(req, res.clone());
              return res;
            })
            .catch(() => cache.match(req, { ignoreSearch: true }));
        })
      )
    );
  }
});

/* ===== v237: Cross-Platform Web Push (Android, iOS 16.4+ PWA & Desktop) ===== */
self.addEventListener("push", (event) => {
  let payload = {};
  if (event.data) {
    try { payload = event.data.json() || {}; }
    catch (_) { payload = { body: event.data.text() }; }
  }
  const title = payload.title || "Failtush";
  const options = {
    body: payload.body || "You have a new class or homework reminder.",
    icon: payload.icon || "./assets/icon-192.png",
    badge: payload.badge || "./assets/icon-192.png",
    tag: payload.tag || "failtush-reminder",
    renotify: !!payload.renotify,
    data: { url: payload.url || "./#classroutine" }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification && event.notification.data && event.notification.data.url) || "./#classroutine";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus().then((focused) => {
            if (focused && "navigate" in focused && targetUrl && !targetUrl.endsWith("#")) {
              try { return focused.navigate(targetUrl); } catch (_) { return focused; }
            }
            return focused;
          });
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
