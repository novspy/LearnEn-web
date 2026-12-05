importScripts("./assets/version.js");

const scope = new URL(self.registration.scope);
const cachePrefix = `learn-en:${scope.pathname}:`;
const cacheName = `${cachePrefix}${globalThis.LEARN_EN_VERSION}`;
const entry = new URL("index.html", scope).href;
const files = new Set([
  "index.html",
  "manifest.webmanifest",
  "assets/styles.css",
  "assets/version.js",
  "assets/app.js",
  "assets/icons.js",
  "assets/primary-practice.js",
  "assets/curriculum-1a.js",
  "assets/curriculum-1b.js",
  "assets/curriculum-2a.js",
  "assets/curriculum-2b.js",
  "assets/curriculum-3a.js",
  "assets/curriculum-3b.js",
  "assets/curriculum-4a.js",
  "assets/curriculum-4b.js",
  "assets/curriculum-5a.js",
  "assets/exam-bank-5a.js",
  "assets/curriculum-5b.js",
  "assets/exam-bank-5b.js",
  "assets/curriculum.js",
  "assets/curriculum-lower.js",
  "assets/exam-bank.js",
  "assets/exam-bank-lower.js",
  "assets/curriculum-7a.js",
  "assets/curriculum-7b.js",
  "assets/curriculum-8a.js",
  "assets/curriculum-8b.js",
  "assets/curriculum-9a.js",
  "assets/curriculum-9b.js",
  "assets/practice.js",
  "assets/paper-grading.js",
  "assets/papers.js",
  "assets/paper-ui.js",
  "assets/star-rewards.js",
  "assets/star-rewards-ui.js",
  "assets/star-rewards.css",
  "assets/rewards/game-10.png",
  "assets/rewards/game-15.png",
  "assets/rewards/game-20.png",
  "assets/rewards/mixue.png",
  "assets/rewards/fried-chicken.png",
  "assets/rewards/hairy-crab.png",
  "assets/answer-sounds.js",
  "assets/hero.webp",
  "assets/icon-180.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/icon-maskable-512.png",
].map((path) => new URL(path, scope).href));

async function downloadAsset(url) {
  // Static hosts may serve the directory URL directly and redirect index.html to it.
  const response = await fetch(url === entry ? scope.href : url, {
    cache: "reload", credentials: "same-origin", redirect: "error",
  });
  if (!response.ok) throw new Error("下载失败：" + url);

  // A private host can return its HTML login page with a 200 status.
  const type = response.headers.get("Content-Type") || "";
  if (url === entry) {
    const html = await response.clone().text();
    if (!html.includes('id="semester-picker"') || !html.includes('src="./assets/app.js"')
      || !html.includes('src="./assets/papers.js"') || !html.includes('data-nav="papers"')
      || !html.includes('src="./assets/star-rewards.js"') || !html.includes('src="./assets/curriculum-9b.js"')
      || !html.includes('name="apple-mobile-web-app-title" content="英语刷题王"')) {
      throw new Error("学习首页尚未加载");
    }
  } else if (/html/i.test(type)) {
    throw new Error("学习资源返回了网页：" + url);
  }
  if (url === new URL("assets/version.js", scope).href) {
    const script = await response.clone().text();
    const version = script.match(/\bLEARN_EN_VERSION\s*=\s*["']([^"']+)["']/);
    if (version?.[1] !== globalThis.LEARN_EN_VERSION) throw new Error("学习资源版本已变化");
  }
  return response;
}

async function cacheComplete(cache) {
  const stored = new Set((await cache.keys()).map((request) => request.url));
  return [...files].every((url) => stored.has(url));
}

let pendingDownload;
async function ensureCache() {
  const cache = await caches.open(cacheName);
  if (await cacheComplete(cache)) return;
  if (!pendingDownload) {
    pendingDownload = (async () => {
      // Drain each response immediately so HTTP/1.1 connections can serve the next asset.
      const results = await Promise.allSettled([...files].map(async (url) => {
        const response = await downloadAsset(url);
        await cache.put(url, response);
      }));
      const failure = results.find((result) => result.status === "rejected");
      if (failure) throw failure.reason;
    })().finally(() => { pendingDownload = null; });
  }
  await pendingDownload;
}

self.addEventListener("install", (event) => {
  event.waitUntil(ensureCache().then(() => self.skipWaiting()));
});

self.addEventListener("message", (event) => {
  if (event.data?.type !== "check-offline-cache") return;
  event.waitUntil((async () => {
    let ready = true;
    try {
      await ensureCache();
    } catch {
      ready = false;
    }
    event.source?.postMessage({ type: "offline-cache", version: globalThis.LEARN_EN_VERSION, ready });
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith(cachePrefix) && key !== cacheName)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  url.search = "";
  url.hash = "";
  const target = url.href === scope.href && event.request.mode === "navigate" ? entry : url.href;
  if (!files.has(target)) return;

  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(target);
    return cached || fetch(event.request);
  })());
});
