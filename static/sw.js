// Ondari: minimal service worker so the phone can install the app. Always uses the network:
// everything lives on your laptop, nothing is cached on the phone. When the laptop can't be reached,
// it shows a page explaining why and keeps trying.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

function offlinePage(reason) {
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ondari</title><style>
body{font:16px system-ui,sans-serif;background:#12131c;color:#e9eaf5;margin:0;display:flex;min-height:100vh;align-items:center;justify-content:center}
.c{background:#1c1e2b;padding:24px;border-radius:16px;width:min(400px,90vw)}h1{font-size:20px;margin:6px 0 12px}
li{margin:8px 0;color:#c9cbe0}li b{color:#fff}p{color:#a5a8c2;font-size:14px}
button{width:100%;font-size:17px;padding:12px;border-radius:10px;border:0;background:#6d5ef5;color:#fff;font-weight:600;margin-top:12px}
.s{font-size:13px;color:#8a8da8;text-align:center;margin-top:10px}</style></head><body><div class="c">
<div style="font-size:34px">📡</div><h1 id="h"></h1><ul id="l"></ul>
<button onclick="location.reload()" id="b"></button><div class="s" id="s"></div></div><script>
const es=/^es/i.test(navigator.language||''), reason=${JSON.stringify(reason)};
const T=es?{h:"No se puede llegar a tu computadora",b:"Intentar de nuevo",s:"Reintentando solo cada 15 segundos…",
off:"<b>Tu teléfono no tiene internet.</b> Conéctate a Wi-Fi o datos.",
app:"<b>Ondari no está abierto en la laptop.</b> Ábrelo (o pide a alguien en casa que lo abra).",
ts:"<b>Tailscale está apagado en el teléfono.</b> Abre la app de Tailscale y actívalo.",
sleep:"<b>La laptop está dormida o apagada.</b> Enciéndela o despiértala, y conéctala a la corriente.",
tsl:"<b>Tailscale está apagado en la laptop.</b>"}
:{h:"Can't reach your computer",b:"Try again",s:"Trying again by itself every 15 seconds…",
off:"<b>Your phone has no internet.</b> Connect to Wi-Fi or mobile data.",
app:"<b>Ondari isn't open on the laptop.</b> Open it (or ask someone at home to).",
ts:"<b>Tailscale is off on this phone.</b> Open the Tailscale app and turn it on.",
sleep:"<b>The laptop is asleep or off.</b> Wake it or turn it on, and keep it plugged in.",
tsl:"<b>Tailscale is off on the laptop.</b>"};
const items=!navigator.onLine?["off"]:reason==="app"?["app"]:["ts","sleep","app","tsl"];
document.getElementById('h').textContent=T.h;document.getElementById('b').textContent=T.b;document.getElementById('s').textContent=T.s;
document.getElementById('l').innerHTML=items.map(k=>"<li>"+T[k]+"</li>").join("");
setInterval(()=>fetch(location.href,{cache:"no-store"}).then(r=>{if(r.ok||r.status===302||r.redirected)location.reload()}).catch(()=>{}),15000);
addEventListener("online",()=>location.reload());
</script></body></html>`;
  return new Response(html, {status: 200, headers: {"content-type": "text/html; charset=utf-8", "cache-control": "no-store"}});
}

self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).then(r => {
    // Tailscale answers 502/504 itself when the laptop is reachable but Ondari isn't running.
    if (r.status === 502 || r.status === 503 || r.status === 504) return offlinePage("app");
    return r;
  }).catch(() => offlinePage("network")));
});
