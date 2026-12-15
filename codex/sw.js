const KEY = "codex-bd35ed5beea99c",
  ASSETS = ["128.png","16.png","32.png","48.png","NOTICE.txt","app.js","emscripten-module.wasm","index.html","launcher-192.png","launcher-512.png","manifest.webmanifest","micropython.mjs","micropython.wasm","part-2V2COQNQ.js","part-3VLKFEG2.js","part-4KSZ4WGF.js","part-5NQU27DO.js","part-63XGEEFH.js","part-APBRGFAW.js","part-BAD3GSII.js","part-CMCZJ6NV.js","part-D4ZB2CM5.js","part-DOVDP3LM.js","part-F3QVE73L.js","part-FXQL5GRI.js","part-G3NV4XHV.js","part-I3NDGYCK.js","part-IFASAO6R.js","part-IPPMYXDQ.js","part-JHB3MWMH.js","part-KMLTYGYV.js","part-KOMISGDZ.js","part-LE63NZCY.js","part-LXNLBKAW.js","part-LZII5AWZ.js","part-MO7UOTGQ.js","part-N6CSBKRR.js","part-NX7ZVRJP.js","part-O2ZJSAUX.js","part-OO4OYIR3.js","part-QZIO2IPA.js","part-RCQNKZR5.js","part-RF2CFGMS.js","part-SOODETRH.js","part-TJXIBE2J.js","part-U2ZHISZ7.js","part-VXUMRVDI.js","part-WUGAL5ZF.js","part-X2IEPP44.js","part-XJ2GECUG.js","part-YLDWE4KB.js","runner.js","sql-wasm.wasm","style.css"];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(KEY)
      .then((c) =>
        c.addAll(
          ASSETS.map(
            (path) =>
              new Request(new URL(path, self.registration.scope), {
                cache: "reload",
              }),
          ),
        ),
      ),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      const prefix = KEY.split("-")[0] + "-";
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== KEY) await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || !u.href.startsWith(self.registration.scope))
    return;
  const path =
    u.href.slice(self.registration.scope.length).split("?")[0] || "index.html";
  if (ASSETS.includes(path))
    e.respondWith(
      caches
        .open(KEY)
        .then(async (c) => (await c.match(path)) || fetch(e.request)),
    );
});
