let en = false,
  opening = false;
const lang = document.querySelector("#lang"),
  statusLine = document.querySelector("#status");
const text = (cn, us) => (en ? us : cn);
lang.onclick = () => {
  en = !en;
  document.documentElement.lang = text("zh-CN", "en");
  for (const node of document.querySelectorAll("[data-en]")) {
    node.dataset.zh ??= node.textContent;
    node.textContent = text(node.dataset.zh, node.dataset.en);
  }
  lang.textContent = text("English", "简体中文");
};
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function current(worker) {
  if (!worker) return Promise.resolve(false);
  return new Promise((resolve) => {
    const c = new MessageChannel();
    const done = (result) => {
      clearTimeout(timer);
      c.port1.close();
      resolve(result);
    };
    const timer = setTimeout(() => done(false), 500);
    c.port1.onmessage = (e) => done(e.data === "1.3.0");
    worker.postMessage("studio-version", [c.port2]);
  });
}
async function launchLocal(link) {
  if (!("serviceWorker" in navigator)) return location.assign(link.href);
  const scope = new URL("./", link.href).href;
  const reg = await navigator.serviceWorker.getRegistration(scope);
  if (!reg || reg.scope !== scope || (await current(reg.active)))
    return location.assign(link.href);
  statusLine.textContent = text(
    "正在更新旧版离线资源，请稍候。项目和会话会保留。",
    "Updating offline files. Your projects and sessions will be kept.",
  );
  if (!reg.installing) await reg.update();
  const end = Date.now() + 100000;
  let sent = false;
  while (Date.now() < end) {
    if (reg.waiting && !sent) {
      if (!(await current(reg.waiting))) throw Error("Unexpected version");
      reg.waiting?.postMessage("studio-activate");
      sent = true;
    }
    if (!reg.installing && !reg.waiting && reg.active?.state === "activated") {
      if (await current(reg.active)) return location.assign(link.href);
      throw Error("Old version");
    }
    await wait(200);
  }
  throw Error("Timeout");
}
for (const a of document.querySelectorAll(".launch"))
  a.onclick = async (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    if (opening) return;
    opening = true;
    try {
      await launchLocal(a);
    } catch {
      statusLine.textContent = text(
        "更新未完成。请保存工作，关闭该应用的其他窗口，联网后重试。无需清除站点数据。",
        "Save work, close other windows for this app and try again online. Keep your site data.",
      );
    } finally {
      opening = false;
    }
  };
