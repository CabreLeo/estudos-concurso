/* Rumo ao Banco – servidor do lembrete diário (Cloudflare Worker, plano grátis).
   - Guarda SÓ o endereço de push de cada aparelho (endpoint) e a data de inscrição. Nada de nome, e-mail ou progresso.
   - Às 18h de Brasília (21:00 UTC) manda um push SEM conteúdo para cada aparelho; o próprio celular
     confere a meta do dia e decide o texto da notificação (lembrete ou parabéns).
   - A chave privada VAPID fica só como secret do Worker (VAPID_PRIVATE_JWK), nunca no código. */

const ORIGENS = ['https://cabreleo.github.io'];
const ORIGEM_TESTE = /^http:\/\/(127\.0\.0\.1|localhost):\d+$/;          // testes no PC
const SERVICOS_PUSH = [                                                  // só aceita endereços de serviços de push conhecidos
  /^https:\/\/fcm\.googleapis\.com\//, /^https:\/\/updates\.push\.services\.mozilla\.com\//,
  /^https:\/\/([a-z0-9-]+\.)*push\.apple\.com\//, /^https:\/\/([a-z0-9-]+\.)*notify\.windows\.com\//
];
const FATIAS = 10;          // o cron roda de 21:00 a 21:09; cada minuto envia uma fatia (limite de 50 envios por execução no plano grátis)
const MAX_POR_FATIA = 45;

function cors(req) {
  const o = req.headers.get('Origin') || '';
  const ok = ORIGENS.includes(o) || ORIGEM_TESTE.test(o);
  return ok ? { 'Access-Control-Allow-Origin': o, 'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' } : {};
}
const json = (req, obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', ...cors(req) } });

async function hash(txt) {
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
}
const chaveDe = async endpoint => 'sub:' + await hash(endpoint);
const fatiaDe = chave => parseInt(chave.slice(4, 8), 16) % FATIAS;
const hojeBR = () => new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10);

async function lerEndpoint(req) {
  if ((req.headers.get('Content-Type') || '').indexOf('application/json') < 0) return null;
  const txt = await req.text();
  if (txt.length > 4000) return null;
  let d; try { d = JSON.parse(txt); } catch (e) { return null; }
  const ep = d && typeof d.endpoint === 'string' ? d.endpoint : '';
  return ep.length < 1000 && SERVICOS_PUSH.some(r => r.test(ep)) ? ep : null;
}

/* ---------- Web Push sem conteúdo: só precisa da assinatura VAPID (JWT ES256) ---------- */
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function criarJwt(aud, env) {
  const jwk = JSON.parse(String(env.VAPID_PRIVATE_JWK || '').replace(/^﻿/, '').trim());
  const chave = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const parte = o => b64u(new TextEncoder().encode(JSON.stringify(o)));
  const corpo = parte({ typ: 'JWT', alg: 'ES256' }) + '.' + parte({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: env.VAPID_SUB });
  const ass = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, chave, new TextEncoder().encode(corpo));
  return corpo + '.' + b64u(ass);
}
async function enviarPush(endpoint, env, jwts) {
  const aud = new URL(endpoint).origin;
  try {
    if (!jwts[aud]) jwts[aud] = await criarJwt(aud, env);
  } catch (e) { console.log('VAPID inválida:', e.name); return -1; }      // -1 = problema na chave do servidor
  try {
    const r = await fetch(endpoint, { method: 'POST', headers: {
      TTL: '14400', Urgency: 'normal', 'Content-Length': '0',
      Authorization: 'vapid t=' + jwts[aud] + ', k=' + env.VAPID_PUBLIC } });
    return r.status;
  } catch (e) { return 0; }
}

/* Cadernos oficiais das provas dos simulados: o app baixa por aqui porque os sites não liberam CORS.
   1º procura uma cópia guardada no KV (chave "caderno:<id>": usada quando o site da banca bloqueia servidores,
   ex.: Cesgranrio/BB 2023 – cópia oficial baixada do site da banca); senão busca só nas URLs desta lista. */
const CADERNOS = {
  caixa2024: 'https://arquivos.qconcursos.com/prova/arquivo_prova/109980/cesgranrio-2024-caixa-tecnico-bancario-novo-prova.pdf'
};
async function caderno(req, env, id) {
  const pdf = { 'Content-Type': 'application/pdf', 'Cache-Control': 'public, max-age=86400', ...cors(req) };
  if (/^[a-z0-9]+$/.test(id || '')) {
    const guardado = await env.INSCRICOES.get('caderno:' + id, { type: 'arrayBuffer', cacheTtl: 86400 });
    if (guardado) return new Response(guardado, { headers: pdf });
  }
  const fonte = CADERNOS[id];
  if (!fonte) return json(req, { erro: 'prova desconhecida' }, 404);
  const r = await fetch(fonte, { cf: { cacheTtl: 86400, cacheEverything: true } });
  const tipo = r.headers.get('Content-Type') || '';
  if (!r.ok || !tipo.includes('pdf')) return json(req, { erro: 'o site da prova não respondeu com o PDF', status: r.status, tipo }, 502);
  return new Response(r.body, { headers: pdf });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req) });
    if (req.method === 'GET' && url.pathname === '/') return json(req, { ok: true, servico: 'lembrete Rumo ao Banco' });
    if (req.method === 'GET' && url.pathname === '/caderno') return caderno(req, env, url.searchParams.get('p'));
    if (req.method !== 'POST') return json(req, { erro: 'método' }, 405);

    const ep = await lerEndpoint(req);
    if (!ep) return json(req, { erro: 'inscrição inválida' }, 400);
    const chave = await chaveDe(ep);

    if (url.pathname === '/inscrever') {
      const atual = await env.INSCRICOES.getWithMetadata(chave);
      const meta = (atual && atual.metadata) || {};
      if (!atual || !atual.metadata) await env.INSCRICOES.put(chave, '', { metadata: { e: ep, d: hojeBR() } });
      return json(req, { ok: true, desde: meta.d || hojeBR() });
    }
    if (url.pathname === '/cancelar') {
      await env.INSCRICOES.delete(chave);
      return json(req, { ok: true });
    }
    if (url.pathname === '/teste') {                       // "Enviar notificação de teste": só para um aparelho já inscrito, 1 por minuto
      const atual = await env.INSCRICOES.getWithMetadata(chave);
      if (!atual || !atual.metadata) return json(req, { erro: 'aparelho não inscrito' }, 404);
      const m = atual.metadata;
      if (m.t && Date.now() - m.t < 60000) return json(req, { erro: 'aguarde 1 minuto entre testes' }, 429);
      await env.INSCRICOES.put(chave, '', { metadata: { e: m.e, d: m.d, t: Date.now() } });
      const st = await enviarPush(ep, env, {});
      if (st === 404 || st === 410) await env.INSCRICOES.delete(chave);
      return json(req, { ok: st >= 200 && st < 300, status: st }, st === -1 ? 500 : 200);
    }
    return json(req, { erro: 'rota' }, 404);
  },

  /* Cron: 21:00–21:09 UTC (18h de Brasília). Cada minuto cuida de uma fatia das inscrições. */
  async scheduled(evento, env, ctx) {
    const fatia = new Date(evento.scheduledTime).getUTCMinutes() % FATIAS;
    const alvo = [];
    let cursor;
    do {
      const pg = await env.INSCRICOES.list({ prefix: 'sub:', cursor });
      for (const k of pg.keys) if (fatiaDe(k.name) === fatia && k.metadata && k.metadata.e) alvo.push(k);
      cursor = pg.list_complete ? null : pg.cursor;
    } while (cursor && alvo.length < MAX_POR_FATIA);
    const jwts = {};
    await Promise.all(alvo.slice(0, MAX_POR_FATIA).map(async k => {
      const st = await enviarPush(k.metadata.e, env, jwts);
      if (st === 404 || st === 410) await env.INSCRICOES.delete(k.name);   // inscrição expirada ou cancelada no aparelho
    }));
  }
};
