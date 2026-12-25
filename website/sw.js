/* CSE-66 Semester 5 Study Hub — offline app shell.
   Caches only this site's own files (no third-party data, no tracking).
   Reading content is already inside assets/study-hub-data.js, so all 158 topics
   work offline; original PDFs/slides in the course folders are NOT pre-cached. */
const CACHE = "sem5hub-v152-20261226";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./404.html",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/apple-touch-icon.png",
  "./assets/study-hub.css?v=152",
  "./assets/auth-illustration.svg?v=147",
  "./assets/study-hub-data.js?v=128",
  "../assets/flashcards-data.js?v=65",
  "./assets/study-hub-extras.js?v=65",
  "./assets/study-hub-blog-data.js?v=119",
  "./assets/study-hub-blog-data-2.js?v=119",
  "./assets/study-hub-blog-exam-pack.js?v=116",
  "./assets/study-hub-blog-diagrams.js?v=116",
  "./assets/eee-lab-kit.js?v=72",
  "./assets/oop-tracing-data.js?v=105",
  "./assets/oop-lab-kit.js?v=128",
  "./assets/dbms-lab-kit.js?v=128",
  "./assets/exam-weapons.js?v=72",
  "./assets/reading-notes-diagrams.js?v=135",
  "./assets/reading-notes-data.js?v=135",
  "./assets/study-hub.js?v=152",
  "./assets/firebase-config.js?v=150",
  "./assets/firebase-sync.js?v=150"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("sem5hub-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // cross-origin (fonts, links): browser default

  // Navigations: network first so updates show up, fall back to cached shell / 404.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")).then((hit) => hit || caches.match("./404.html")))
    );
    return;
  }

  // Own assets: network-first so edits show immediately on reload, cache fallback when offline.
  if (url.pathname.includes("/assets/")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
          return res;
        })
        .catch(() => caches.match(req))
    );
  }
});
