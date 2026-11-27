// Service worker: answers GET api/console with the trace value in a response header,
// so it shows up in DevTools > Network > Response Headers even on static GitHub Pages hosting.
let trace = "";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "trace") trace = e.data.value;
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.pathname.endsWith("/api/console")) {
    e.respondWith(new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json", "X-Observatory-Trace": trace },
    }));
  }
});
