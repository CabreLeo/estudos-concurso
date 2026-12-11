/* Service worker: guarda o app inteiro no aparelho para funcionar sem internet.
   A versão vem de versao.js: para publicar mudanças, aumente o número lá (não precisa mexer aqui).
   Só mexa aqui se criar um ARQUIVO NOVO: inclua o caminho dele na lista ARQUIVOS. */
importScripts('versao.js');
const PREFIXO = 'rumo-ao-banco-';
const VERSAO = PREFIXO + self.APP_VERSAO.numero;
const ARQUIVOS = [
  './', './index.html', './estilo.css', './app.js', './versao.js', './manifest.webmanifest',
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

/* instala a versão nova baixando tudo direto do site (cache: 'reload' ignora cópias velhas do navegador) */
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO)
    .then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

/* ao assumir, apaga SÓ os caches de versões antigas do app (o progresso fica no localStorage e não é tocado) */
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(chaves => Promise.all(chaves.filter(k => k.startsWith(PREFIXO) && k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* responde do cache da versão instalada; o que não estiver lá vem da rede */
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.searchParams.has('nc')) return;           // "Checar atualizações": sempre direto do site
  e.respondWith(caches.open(VERSAO).then(async cache => {
    const salvo = await cache.match(e.request, { ignoreSearch: true });
    if (salvo) return salvo;
    try {
      const r = await fetch(e.request);
      if (r && r.ok) cache.put(e.request, r.clone());
      return r;
    } catch (err) {
      return e.request.mode === 'navigate' ? (await cache.match('./index.html')) : Response.error();
    }
  }));
});
