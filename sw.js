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

/* A versão nova é baixada em segundo plano, mas o app continua abrindo a versão ESCOLHIDA (a que a pessoa usa)
   até ela tocar em "Atualizar agora" (mensagem 'aplicar'). Assim "Agora não" vale mesmo fechando e abrindo o app. */
const ESCOLHA = PREFIXO + 'escolha';                // cache com {versao} = versão que o app deve abrir
const cmpVer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; };
const MIN_ESCOLHA = '1.7.1';                        // 1ª versão cuja página sabe pedir a troca ('aplicar')
async function versaoEscolhida() {
  const minha = self.APP_VERSAO.numero;
  try {
    const r = await (await caches.open(ESCOLHA)).match('escolha');
    if (r) {
      const v = (await r.json()).versao;
      // só segura uma versão antiga se a página dela souber pedir a troca; versões anteriores ficariam presas
      if (cmpVer(v, MIN_ESCOLHA) >= 0 && (await caches.has(PREFIXO + v))) return v;
    }
  } catch (e) {}
  // sem escolha válida (1ª instalação ou vindo de uma versão sem o "Agora não"): usa a versão nova direto
  await gravarEscolha(minha);
  return minha;
}
async function gravarEscolha(v) {
  await (await caches.open(ESCOLHA)).put('escolha', new Response(JSON.stringify({ versao: v }), { headers: { 'Content-Type': 'application/json' } }));
}
async function limparVelhas(manter) {
  const chaves = await caches.keys();
  await Promise.all(chaves.filter(k => k.startsWith(PREFIXO) && k !== ESCOLHA && !manter.includes(k)).map(k => caches.delete(k)));
}

/* instala a versão nova baixando tudo direto do site (cache: 'reload' ignora cópias velhas do navegador) */
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO)
    .then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

/* ao assumir, guarda a versão escolhida e a nova; apaga as outras (o progresso fica no localStorage e não é tocado) */
self.addEventListener('activate', e => {
  e.waitUntil(versaoEscolhida()
    .then(v => limparVelhas([VERSAO, PREFIXO + v]))
    .then(() => self.clients.claim()));
});

/* "Atualizar agora": passa a abrir a versão nova e apaga a antiga */
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.tipo === 'pular') { self.skipWaiting(); return; }
  if (d.tipo !== 'aplicar') return;
  const responder = r => { if (e.ports && e.ports[0]) e.ports[0].postMessage(r); };
  if (d.versao !== self.APP_VERSAO.numero) { responder({ ok: false, minha: self.APP_VERSAO.numero }); return; }
  e.waitUntil(gravarEscolha(VERSAO.slice(PREFIXO.length)).then(() => limparVelhas([VERSAO]))
    .then(() => responder({ ok: true }), () => responder({ ok: false })));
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
  if (url.pathname.endsWith('/reparo.html')) return;  // página de reparo: sempre do site, nunca do cache
  e.respondWith(versaoEscolhida().then(v => caches.open(PREFIXO + v)).then(async cache => {
    const salvo = await cache.match(e.request, { ignoreSearch: true });
    if (salvo) return salvo;
    try {
      const r = await fetch(e.request);
      if (r && r.ok) cache.put(url.origin + url.pathname, r.clone());   // guarda sem o ?r= (o app pede com ?r= único a cada abertura)
      return r;
    } catch (err) {
      return e.request.mode === 'navigate' ? (await cache.match('./index.html', { ignoreSearch: true })) : Response.error();
    }
  }));
});
