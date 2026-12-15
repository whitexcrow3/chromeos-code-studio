const KEY = "antigravity-771ad793bd0750",
  ASSETS = ["128.png","16.png","192.png","32.png","48.png","512.png","NOTICE.txt","app.js","emscripten-module.wasm","index.html","manifest.webmanifest","micropython.mjs","micropython.wasm","part-3FSDSL64.js","part-3IDS7K4M.js","part-4TS7E5U3.js","part-5BS6JBIY.js","part-5NQU27DO.js","part-6CL6TE2K.js","part-7YJW43RQ.js","part-ADED5A6T.js","part-AI3HRA7E.js","part-BZJS5QSV.js","part-C4GLQNWO.js","part-C5WIML35.js","part-CLXEVCWK.js","part-DUVD5TKB.js","part-EIL2PYYP.js","part-FDDAUQJM.js","part-GD7HXXO3.js","part-KITKEHOS.js","part-KWL6LRSZ.js","part-MMI37RQZ.js","part-MQYODZT3.js","part-MWEFAW5H.js","part-PETQTJPZ.js","part-PYBO2UBR.js","part-R4XJ7DFK.js","part-S527ADRF.js","part-SAH57GNU.js","part-TBCNDU4P.js","part-TS7OHH4C.js","part-VC6PTY7D.js","part-VUK46QSS.js","part-YHLQE4SN.js","part-YLDWE4KB.js","part-ZI2WXRON.js","part-ZIBB72O5.js","runner.js","sql-wasm.wasm","style.css"];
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
