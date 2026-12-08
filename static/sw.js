// Ondari: minimal service worker so the phone can install the app. Always uses the network:
// everything lives on your laptop, nothing is cached on the phone.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).catch(() => new Response(
      "<meta name=viewport content='width=device-width'><body style='font:16px system-ui;background:#12131c;color:#eee;padding:30px'>" +
      "<h2>Can't reach your laptop</h2><p>Check that the laptop is on and awake, Ondari is open, and Tailscale is connected on both devices.</p>" +
      "<button onclick='location.reload()' style='font-size:16px;padding:10px 16px'>Try again</button>",
      {headers: {"content-type": "text/html"}})));
  }
});
