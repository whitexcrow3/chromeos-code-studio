const KEY = "codex-4c9c81de50aefd",
  ASSETS = ["128.png","16.png","192.png","32.png","48.png","512.png","NOTICE.txt","app.js","emscripten-module.wasm","index.html","manifest.webmanifest","micropython.mjs","micropython.wasm","part-4KSZ4WGF.js","part-5BS6JBIY.js","part-5NQU27DO.js","part-63XGEEFH.js","part-6KICZXHN.js","part-7YJW43RQ.js","part-APBRGFAW.js","part-BAD3GSII.js","part-CCUDTKCU.js","part-CMCZJ6NV.js","part-CVKWYF5N.js","part-D4ZB2CM5.js","part-DU7AT47O.js","part-F3QVE73L.js","part-G7CKHDVL.js","part-GD7HXXO3.js","part-I3NDGYCK.js","part-IPPMYXDQ.js","part-JGLBHERQ.js","part-JHB3MWMH.js","part-KMLTYGYV.js","part-KWL6LRSZ.js","part-LXNLBKAW.js","part-MO7UOTGQ.js","part-MV2OPXLD.js","part-N6CSBKRR.js","part-NX7ZVRJP.js","part-O2ZJSAUX.js","part-RF2CFGMS.js","part-SOODETRH.js","part-W7EXN7YT.js","part-WUGAL5ZF.js","part-X2IEPP44.js","part-YLDWE4KB.js","part-ZI2WXRON.js","runner.js","sql-wasm.wasm","style.css"];
self.addEventListener("install", (e) =>
  e.waitUntil(caches.open(KEY).then((c) => c.addAll(ASSETS))),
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
