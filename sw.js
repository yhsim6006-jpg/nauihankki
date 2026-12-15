// 컷플랜 서비스 워커: 처음 한 번 받아 두고 인터넷 없이도 열리게 해요.
const CACHE = "cutplan-6e54ce843d";
const FILES = ["./", "./fonts/pretendardvariable.css", "./fonts/woff2/PretendardVariable.woff2", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./index.html", "./manifest.webmanifest"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => (k.startsWith("cutplan-") || k.startsWith("nauihankki-")) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  // 새 버전 확인 요청은 받아 둔 것 말고 항상 인터넷에서 가져와요
  if (url.searchParams.has("upd")) return;
  if (req.mode === "navigate") {
    // 페이지는 인터넷이 되면 새 버전을, 안 되면 받아 둔 것을 보여 줘요
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put("./index.html", copy)); return r; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  // 나머지 파일(글자 읽는 도구 포함)은 받아 둔 게 있으면 그걸, 없으면 받아서 보관해요
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
