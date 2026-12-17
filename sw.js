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
  './conteudo/aulas/digitais.js',
  './conteudo/simulados/caixa2024.js',
  './conteudo/simulados/bb2023.js', './conteudo/simulados/img/bb2023_q41.png'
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

/* ---------- lembrete das 18h ----------
   O servidor manda um push SEM conteúdo. Aqui o celular lê o progresso (espelhado pelo app no IndexedDB)
   e decide: meta feita -> parabéns com a sequência; meta não feita -> lembrete com quanto falta. */
function lerResumo() {
  return new Promise(ok => {
    try {
      const req = indexedDB.open('rumoaobanco', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('kv');
      req.onsuccess = () => {
        try {
          const db = req.result, g = db.transaction('kv').objectStore('kv').get('resumo');
          g.onsuccess = () => { ok(g.result || null); db.close(); };
          g.onerror = () => { ok(null); db.close(); };
        } catch (e) { ok(null); }
      };
      req.onerror = () => ok(null);
    } catch (e) { ok(null); }
  });
}
function chaveDia(d) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
async function textoDoLembrete() {
  const r = await lerResumo();
  const hoje = chaveDia(new Date()), ontem = chaveDia(new Date(Date.now() - 86400000));
  const meta = (r && r.meta) || 100, xp = (r && r.dias && r.dias[hoje]) || 0;
  const seq = r && (r.ultimoDia === hoje || r.ultimoDia === ontem) ? (r.streak || 0) : 0;
  if (xp >= meta) return {
    titulo: 'Meta de hoje feita ✅',
    corpo: seq > 1 ? 'Sequência de ' + seq + ' dias. Amanhã tem mais! 🔥' : 'Mandou bem! Amanhã tem mais. 🔥' };
  const falta = meta - xp;
  return {
    titulo: xp > 0 ? 'Falta pouco para a meta! 🎯' : 'Bora bater a meta de hoje? 🎯',
    corpo: 'Faltam ' + falta + ' XP.' + (seq > 0 ? ' Não deixe a sequência de ' + seq + ' dias acabar!' : ' Só 3 questões já ajudam. 🐢') };
}
self.addEventListener('push', e => {
  e.waitUntil(textoDoLembrete().then(t => self.registration.showNotification(t.titulo, {
    body: t.corpo, icon: 'icones/icone-192.png', badge: 'icones/favicon.png',
    tag: 'lembrete-meta', renotify: true, data: { url: './index.html' }
  })));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(lista => {
    for (const c of lista) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./index.html');
  }));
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
