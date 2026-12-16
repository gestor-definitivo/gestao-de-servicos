// Gestor Definitivo — casca do aplicativo instalável.
// Só guarda a casca (páginas e imagens). Os dados vêm sempre do servidor,
// então o painel nunca mostra SS velha por causa do cache.
const CACHE = "gestor-definitivo-v1";
const CASCA = ["./", "./index.html", "./editar.html", "./favicon.png", "./icon-192.png", "./icon-512.png", "./login-arte.webp", "./manifest.webmanifest"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CASCA)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return; // servidor de dados: sempre rede
  e.respondWith(
    fetch(e.request).then((resp) => {
      const copia = resp.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copia));
      return resp;
    }).catch(() => caches.match(e.request))
  );
});
