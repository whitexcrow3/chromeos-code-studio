const KEY = "antigravity-b5eac953f55abf",
  ASSETS = ["128.png","16.png","32.png","48.png","NOTICE.txt","app.js","emscripten-module.wasm","index.html","launcher-192.png","launcher-512.png","manifest.webmanifest","mark.png","micropython.mjs","micropython.wasm","part-2V2COQNQ.js","part-3FSDSL64.js","part-3IDS7K4M.js","part-4TS7E5U3.js","part-5NQU27DO.js","part-6CL6TE2K.js","part-ADED5A6T.js","part-C5WIML35.js","part-CLXEVCWK.js","part-CQIZKA6J.js","part-CVKDKWKF.js","part-DUVD5TKB.js","part-DWOLA6FZ.js","part-G3NV4XHV.js","part-G4F4PG4P.js","part-J5KOJUWI.js","part-KOMISGDZ.js","part-LE63NZCY.js","part-MMI37RQZ.js","part-MQYODZT3.js","part-MWEFAW5H.js","part-P4NWQSJQ.js","part-PWWTUMUK.js","part-PYBO2UBR.js","part-QZIO2IPA.js","part-R4XJ7DFK.js","part-S527ADRF.js","part-TBCNDU4P.js","part-TJXIBE2J.js","part-TS7OHH4C.js","part-VC6PTY7D.js","part-VUK46QSS.js","part-VXUMRVDI.js","part-WVULQ7NS.js","part-YHLQE4SN.js","part-YLDWE4KB.js","part-ZIBB72O5.js","runner.js","sql-wasm.wasm","style.css"];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches.open(KEY).then((c) =>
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
    u.pathname.slice(new URL(self.registration.scope).pathname.length) || "index.html";
  if (ASSETS.includes(path))
    e.respondWith(
      caches
        .open(KEY)
        .then(async (c) => (await c.match(path)) || fetch(e.request)),
    );
});

self.addEventListener("message", (event) => {
  if (event.data === "studio-version") event.ports[0]?.postMessage("1.3.0");
  if (event.data === "studio-activate") event.waitUntil(self.skipWaiting());
});
