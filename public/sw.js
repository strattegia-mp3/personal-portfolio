/*
 * Cleanup worker for visitors who still have a service worker registered by
 * an older deployment. The current site does not use offline caching.
 */
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.registration.unregister());
});
