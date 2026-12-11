/* Service worker: guarda o app inteiro no celular para funcionar sem internet.
   Ao mudar QUALQUER arquivo do app, aumente a VERSAO abaixo (ex.: v3 -> v4) antes de subir para o GitHub:
   assim o celular baixa a versão nova na próxima abertura com internet. */
const VERSAO = 'rumo-ao-banco-v3';
const ARQUIVOS = [
  './', './index.html', './estilo.css', './app.js', './manifest.webmanifest',
  './icones/icone-192.png', './icones/icone-512.png', './icones/icone-maskable-512.png',
  './icones/apple-touch-icon.png', './icones/favicon.png',
  './conteudo/base.js',
  './conteudo/portugues.js', './conteudo/matematica.js', './conteudo/bancarios.js', './conteudo/atualidades.js',
  './conteudo/informatica.js', './conteudo/vendas.js', './conteudo/probabilidade.js', './conteudo/ingles.js',
  './conteudo/etica.js', './conteudo/digitais.js',
  './conteudo/aulas/portugues.js', './conteudo/aulas/matematica.js', './conteudo/aulas/bancarios.js',
  './conteudo/aulas/atualidades.js', './conteudo/aulas/informatica.js', './conteudo/aulas/vendas.js',
  './conteudo/aulas/probabilidade.js', './conteudo/aulas/ingles.js', './conteudo/aulas/etica.js',
  './conteudo/aulas/digitais.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(chaves => Promise.all(chaves.filter(k => k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* Responde do cache (rápido e offline); se houver internet, atualiza o cache em segundo plano. */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(caches.open(VERSAO).then(async cache => {
    const salvo = await cache.match(e.request, { ignoreSearch: true });
    const daRede = fetch(e.request).then(r => {
      if (r && r.ok) cache.put(e.request, r.clone());
      return r;
    }).catch(() => null);
    if (salvo) { e.waitUntil(daRede); return salvo; }
    const r = await daRede;
    return r || (e.request.mode === 'navigate' ? cache.match('./index.html') : Response.error());
  }));
});
