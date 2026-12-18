/* Rumo ao Banco – app de estudos (offline). Progresso salvo no localStorage do navegador. */
(function () {
'use strict';

const KEY = 'rumoaobanco_v1';
const DIA = 86400000;
const INTERVALOS = [0, 1, 3, 7, 15, 30];          // dias até rever, por "caixa" (revisão espaçada)
const META_OPCOES = [50, 100, 150, 250];
const MATS = window.CONTEUDO.materias;
const app = document.getElementById('app');

/* ---------- índice das questões ---------- */
const QIDX = {};
MATS.forEach(m => m.topicos.forEach(t => t.questoes.forEach((q, i) => {
  QIDX[m.id + '.' + t.id + '.' + i] = { m, t, q, id: m.id + '.' + t.id + '.' + i };
})));
const matPorId = id => MATS.find(m => m.id === id);

/* ---------- estado salvo ---------- */
function padrao() {
  return { xp: 0, dias: {}, ultimoDia: null, streak: 0, melhorStreak: 0, aulas: {}, q: {}, conq: {},
    resp: 0, certas: 0, melhorCombo: 0, pomos: 0, revAcertos: 0,
    cfg: { som: true, foco: 15, pausa: 5, meta: 100, fonte: 'm' } };
}
let S;
try { S = Object.assign(padrao(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = padrao(); }
S.cfg = Object.assign(padrao().cfg, S.cfg || {});
const salvar = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} espelhar(); };

/* Espelho do progresso no IndexedDB: o service worker não lê o localStorage, mas lê o IndexedDB.
   É assim que, no push das 18h, o celular sabe se a meta do dia já foi feita. Fica só no aparelho. */
let espelhoTimer = null;
function espelhar() {
  clearTimeout(espelhoTimer);
  espelhoTimer = setTimeout(() => {
    if (!window.indexedDB) return;
    const dias = {};
    Object.keys(S.dias || {}).sort().slice(-3).forEach(d => { dias[d] = S.dias[d]; });
    const resumo = { dias, meta: S.cfg.meta, streak: S.streak, ultimoDia: S.ultimoDia, atualizado: Date.now() };
    try {
      const req = indexedDB.open('rumoaobanco', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('kv');
      req.onsuccess = () => { try { const db = req.result; db.transaction('kv', 'readwrite').objectStore('kv').put(resumo, 'resumo'); db.close(); } catch (e) {} };
    } catch (e) {}
  }, 300);
}

function chaveDia(d) {
  d = d || new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
const hoje = () => chaveDia();
const ontem = () => chaveDia(new Date(Date.now() - DIA));

/* ---------- níveis ---------- */
const TITULOS = ['Calouro', 'Candidato', 'Concurseiro', 'Focado', 'Estrategista', 'Aprovável',
  'Quase lá', 'Aprovado!', 'Gerente de Agência', 'Lenda do Edital'];
const xpDoNivel = n => 50 * n * (n - 1);          // Nv1 = 0, Nv2 = 100, Nv3 = 300, Nv4 = 600...
function nivel(xp) { let n = 1; while (xpDoNivel(n + 1) <= xp) n++; return n; }
const titulo = n => TITULOS[Math.min(n - 1, TITULOS.length - 1)];

/* ---------- sons (WebAudio, sem arquivos) ---------- */
let actx = null;
function tom(freq, ini, dur, tipo, vol) {
  if (!S.cfg.som) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = tipo || 'sine'; o.frequency.value = freq;
    const t0 = actx.currentTime + ini;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.15, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  } catch (e) {}
}
const som = {
  acerto: () => { tom(660, 0, .15); tom(990, .1, .25); },
  erro: () => { tom(220, 0, .3, 'triangle', .12); },
  nivel: () => { [523, 659, 784, 1046].forEach((f, i) => tom(f, i * .12, .3)); },
  conquista: () => { [784, 988, 1175].forEach((f, i) => tom(f, i * .1, .35, 'triangle')); },
  pomo: () => { [0, .35, .7].forEach(t => tom(880, t, .25, 'square', .08)); }
};

/* ---------- efeitos visuais ---------- */
function toast(html, ouro) {
  const el = document.createElement('div');
  el.className = 'toast' + (ouro ? ' ouro' : '');
  el.innerHTML = html;
  document.getElementById('toasts').appendChild(el);
  setTimeout(() => { el.style.transition = 'opacity .4s'; el.style.opacity = 0; }, 3800);
  setTimeout(() => el.remove(), 4300);
}
function xpFlutuante(n, x, y) {
  const el = document.createElement('div');
  el.className = 'xpfloat'; el.textContent = '+' + n + ' XP';
  el.style.left = (x || innerWidth / 2) + 'px'; el.style.top = (y || innerHeight / 2) + 'px';
  document.body.appendChild(el); setTimeout(() => el.remove(), 1200);
}
const cv = document.getElementById('confete'), cx = cv.getContext('2d');
function confete(qtd) {
  cv.width = innerWidth; cv.height = innerHeight;
  const cores = ['#7c5cff', '#00d1a0', '#fbbf24', '#ef4444', '#4f8cff', '#ff6bd6'];
  const ps = Array.from({ length: qtd || 140 }, () => ({
    x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight / 3,
    vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 4, r: Math.random() * 6 + 4,
    c: cores[Math.floor(Math.random() * cores.length)], a: Math.random() * 6
  }));
  let f = 0;
  (function passo() {
    cx.clearRect(0, 0, cv.width, cv.height);
    ps.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += .35; p.a += .2;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c;
      cx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); cx.restore();
    });
    if (++f < 110) requestAnimationFrame(passo); else cx.clearRect(0, 0, cv.width, cv.height);
  })();
}

/* ---------- XP, sequência, meta ---------- */
function registrarDia() {
  const d = hoje();
  if (S.ultimoDia === d) return;
  S.streak = (S.ultimoDia === ontem()) ? S.streak + 1 : 1;
  S.ultimoDia = d;
  S.melhorStreak = Math.max(S.melhorStreak, S.streak);
  if (S.streak > 1) toast('🔥 <b>' + S.streak + ' dias seguidos!</b> Continue assim.');
}
function ganharXP(n, ev) {
  registrarDia();
  const antes = nivel(S.xp), metaAntes = (S.dias[hoje()] || 0) >= S.cfg.meta;
  S.xp += n;
  S.dias[hoje()] = (S.dias[hoje()] || 0) + n;
  if (ev) xpFlutuante(n, ev.clientX, ev.clientY - 20);
  const depois = nivel(S.xp);
  if (depois > antes) {
    som.nivel(); confete(180);
    toast('⬆️ <b>Nível ' + depois + '!</b> Agora você é <b>' + titulo(depois) + '</b>.', true);
  }
  if (!metaAntes && S.dias[hoje()] >= S.cfg.meta) {
    confete(120); toast('🎯 <b>Meta do dia batida!</b> Qualquer coisa a mais é bônus.', true);
    conquistar('meta');
  }
  checarConquistas();
  salvar(); topo();
}

/* ---------- conquistas ---------- */
const CONQ = [
  ['aula1', '📖', 'Primeira aula', 'Concluiu a primeira micro-aula'],
  ['q1', '✍️', 'Quebrou o gelo', 'Respondeu a primeira questão'],
  ['combo5', '🔥', 'Pegando fogo', '5 acertos seguidos'],
  ['combo10', '☄️', 'Imparável', '10 acertos seguidos'],
  ['perfeito', '💯', 'Gabaritou', 'Acertou todas numa sessão de 10'],
  ['streak3', '📅', 'Três dias', 'Estudou 3 dias seguidos'],
  ['streak7', '🗓️', 'Uma semana', 'Estudou 7 dias seguidos'],
  ['streak30', '🏆', 'Um mês!', 'Estudou 30 dias seguidos'],
  ['q50', '🎒', '50 questões', 'Respondeu 50 questões'],
  ['q150', '📚', '150 questões', 'Respondeu 150 questões'],
  ['pomo1', '🍅', 'Primeiro pomodoro', 'Completou um ciclo de foco'],
  ['pomo10', '🧠', 'Foco de aço', 'Completou 10 pomodoros'],
  ['rev10', '🔁', 'Aprendeu com os erros', 'Acertou 10 questões na revisão'],
  ['meta', '🎯', 'Meta batida', 'Bateu a meta de XP de um dia'],
  ['todas', '🧭', 'Explorador do edital', 'Fez uma aula de cada matéria'],
  ['nivel5', '⭐', 'Nível 5', 'Chegou ao nível 5'],
  ['sem_desculpa', '🐢', 'Sem desculpa', 'Fez o modo "só 3 questões" num dia difícil']
];
function conquistar(id) {
  if (S.conq[id]) return;
  const c = CONQ.find(x => x[0] === id); if (!c) return;
  S.conq[id] = hoje(); salvar();
  som.conquista();
  toast('🏅 <b>Conquista:</b> ' + c[1] + ' ' + c[2] + '<br><span class="peq">' + c[3] + '</span>', true);
}
function checarConquistas() {
  if (S.resp >= 1) conquistar('q1');
  if (S.resp >= 50) conquistar('q50');
  if (S.resp >= 150) conquistar('q150');
  if (S.melhorCombo >= 5) conquistar('combo5');
  if (S.melhorCombo >= 10) conquistar('combo10');
  if (S.streak >= 3) conquistar('streak3');
  if (S.streak >= 7) conquistar('streak7');
  if (S.streak >= 30) conquistar('streak30');
  if (S.pomos >= 1) conquistar('pomo1');
  if (S.pomos >= 10) conquistar('pomo10');
  if (S.revAcertos >= 10) conquistar('rev10');
  if (nivel(S.xp) >= 5) conquistar('nivel5');
  if (Object.keys(S.aulas).length) conquistar('aula1');
  if (MATS.every(m => m.topicos.some(t => S.aulas[m.id + '.' + t.id]))) conquistar('todas');
}

/* ---------- progresso ---------- */
const dominada = id => S.q[id] && S.q[id].box >= 3;
function progMateria(m) {
  let tot = 0, ok = 0, aulas = 0;
  m.topicos.forEach(t => {
    tot += 1 + t.questoes.length;
    if (S.aulas[m.id + '.' + t.id]) { ok++; aulas++; }
    t.questoes.forEach((q, i) => { if (dominada(m.id + '.' + t.id + '.' + i)) ok++; });
  });
  return { pct: tot ? Math.round(100 * ok / tot) : 0, aulas, totalAulas: m.topicos.length };
}
function pendentesRevisao() {
  const agora = Date.now();
  return Object.keys(S.q).filter(id => QIDX[id] && S.q[id].erros > 0 && S.q[id].due <= agora)
    .sort((a, b) => S.q[a].box - S.q[b].box || S.q[a].due - S.q[b].due);
}
function proximaAula() {
  if (S.reforco && S.reforco.fila) {                     // reforço programado num simulado: aulas dos pontos fracos primeiro
    const k = S.reforco.fila.find(k => !S.reforco.feitas.includes(k));
    if (k) { const [mid, tid] = k.split('.'), m = matPorId(mid), t = m && m.topicos.find(x => x.id === tid); if (t) return { m, t, reforco: true }; }
  }
  for (const m of MATS) for (const t of m.topicos) if (!S.aulas[m.id + '.' + t.id]) return { m, t };
  return null;
}

/* ---------- topo ---------- */
function topo() {
  const n = nivel(S.xp), a = xpDoNivel(n), b = xpDoNivel(n + 1);
  document.getElementById('nivelTxt').innerHTML = 'Nv ' + n + '<span class="titnv"> · ' + titulo(n) + '</span>';
  document.getElementById('xpFill').style.width = Math.round(100 * (S.xp - a) / (b - a)) + '%';
  document.getElementById('xpTxt').textContent = S.xp + ' / ' + b + ' XP';
  const viva = S.ultimoDia === hoje() || S.ultimoDia === ontem();
  document.getElementById('streakTxt').textContent = viva ? S.streak : 0;
  document.getElementById('metaTxt').textContent = Math.min(S.dias[hoje()] || 0, 9999) + '/' + S.cfg.meta;
  document.documentElement.classList.toggle('fonte-p', S.cfg.fonte === 'p');
  document.documentElement.classList.toggle('fonte-g', S.cfg.fonte === 'g');
}

/* ---------- utilidades ---------- */
const embaralhar = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const LETRAS = 'ABCDE';
let teclas = null;                      // handler de teclado da tela atual
let teclasOverlay = null;               // handler do menu/tutorial quando abertos (têm prioridade)
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (teclasOverlay) { teclasOverlay(e); return; }
  if (teclas) teclas(e);
});
let timerTela = null;                   // relógio de uma tela (ex.: contagem da meta no perfil); para ao trocar de tela
function tela(html) { teclas = null; if (timerTela) { clearInterval(timerTela); timerTela = null; } app.innerHTML = html; window.scrollTo(0, 0); }

/* ---------- gesto/botão "voltar" do celular: navega dentro do app ----------
   Cada tela registra uma entrada no histórico do navegador. Voltar = tela anterior; com o menu, o tutorial ou uma
   janela abertos, voltar fecha a janela. Só na tela inicial o "voltar" sai do app (comportamento normal do Android).
   pilha[i] = {k: nome da tela, f: função que a desenha}; f null = aula/questões (ao voltar, pula para a tela de baixo). */
const pilha = [{ k: 'inicio', f: () => telaInicio() }];
let voltando = false, buscando = 0, contAtv = 0;
try { history.replaceState({ nav: 1 }, ''); } catch (e) {}
function marcarTela(k, f) {
  if (voltando) return;
  const idx = pilha.findIndex(x => x.k === k);
  if (idx >= 0) {                                   // tela que já está na pilha: volta até ela ("subir" no app)
    pilha[idx].f = f;
    if (idx === pilha.length - 1) return;
    pilha.length = idx + 1;
  } else pilha.push({ k, f });
  try { history.pushState({ nav: pilha.length }, ''); } catch (e) {}
}
const marcarAtividade = () => marcarTela('atv' + (++contAtv), null);
window.addEventListener('popstate', e => {
  const p = (e.state && e.state.nav) || 1;
  if (!ov.hidden) { fecharOverlay(true); return; }                       // voltar fecha menu/tutorial/janela
  if (p > pilha.length || (p === pilha.length && !buscando)) { history.back(); return; }   // entradas antigas ou repetidas
  buscando = 0;
  pilha.length = p;
  while (pilha.length > 1 && !pilha[pilha.length - 1].f) pilha.pop();   // aula/questões: volta para a tela de onde veio
  if (pilha.length < p) { buscando = pilha.length; history.back(); return; }
  voltando = true;
  try { pilha[pilha.length - 1].f(); } finally { voltando = false; }
});
const pesoTags = m => (m.pesos.BB ? '<span class="tag bb">BB: ' + m.pesos.BB + ' questões</span>' : '') +
  (m.pesos.Caixa ? '<span class="tag cx">Caixa: ' + m.pesos.Caixa + ' questões</span>' : '');
const FRASES_OK = ['Mandou bem!', 'Isso aí! 🎉', 'Certíssimo!', 'Boa! Mais uma no bolso.', 'Afiado(a)!', 'Perfeito!'];
const FRASES_NO = ['Errar aqui é bem melhor que na prova. Ela volta na revisão 😉', 'Quase! Leia a explicação e segue o jogo.',
  'Tudo bem: agora você não esquece mais.', 'Faz parte. O importante é entender o porquê.'];
const sorteia = a => a[Math.floor(Math.random() * a.length)];

/* ================= TELAS ================= */

function telaInicio() {
  marcarTela('inicio', () => telaInicio());
  const rev = pendentesRevisao().length, prox = proximaAula();
  const xpHoje = S.dias[hoje()] || 0, pct = Math.min(100, Math.round(100 * xpHoje / S.cfg.meta));
  const h = new Date().getHours(), oi = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  const msgMeta = xpHoje === 0 ? 'Comece com qualquer coisa pequena. 3 questões já contam!' :
    pct >= 100 ? 'Meta batida! 🎉 Agora é bônus.' : 'Faltam ' + (S.cfg.meta - xpHoje) + ' XP para a meta de hoje.';
  tela(`
  <div class="painel boasvindas">
    <div><h1>${oi}! 👋</h1><div class="peq">${msgMeta}</div></div>
    <div class="meta"><div class="linha" style="justify-content:space-between"><span>🎯 Meta de hoje</span><b>${xpHoje}/${S.cfg.meta} XP</b></div>
      <div class="barra"><i style="width:${pct}%"></i></div></div>
  </div>
  <div class="botoes">
    <button class="grande destaque" id="b10"><span class="t">⚡ 10 questões rápidas</span><span class="d">Mistura de matérias, ~8 min</span></button>
    <button class="grande verde" id="bRev" ${rev ? '' : 'disabled'}><span class="t">🔁 Revisar erros (${rev})</span><span class="d">${rev ? 'Questões que você errou e estão no ponto de rever' : 'Nada para revisar agora'}</span></button>
    <button class="grande" id="b3"><span class="t">🐢 Só 3 questões</span><span class="d">Para os dias sem vontade. Começar é o mais difícil.</span></button>
    ${prox ? `<button class="grande" id="bProx"><span class="t">${prox.reforco ? '🎯 Próxima aula (reforço)' : '▶ Próxima aula'}</span><span class="d">${prox.m.icone} ${prox.t.titulo} · ${prox.t.min} min</span></button>` : ''}
    <button class="grande" id="bSim"><span class="t">📝 Simulado da prova real</span><span class="d">Questões de verdade, nota e posição no fim</span></button>
  </div>
  ${S.reforco ? `<div class="aviso-reforco"><span>🎯 <b>Reforço ativo</b> (${S.reforco.origem}): ${S.reforco.materias.slice(0, 3).map(x => matPorId(x.m) ? matPorId(x.m).nome : x.m).join(', ')}${S.reforco.materias.length > 3 ? '…' : ''} · ${S.reforco.feitas.length}/${S.reforco.fila.length} aulas</span><button class="btn sec" id="bRefOff">Desligar</button></div>` : ''}
  <h2>Matérias do edital</h2>
  <div class="materias">
    ${MATS.map(m => { const p = progMateria(m); return `
      <button class="mat" data-m="${m.id}" style="--cor:${m.cor}">
        <div class="nome">${m.icone} ${m.nome}</div>
        <div class="tags">${pesoTags(m)}</div>
        <div class="barra"><i style="width:${p.pct}%"></i></div>
        <div class="peq">${p.pct}% · ${p.aulas}/${p.totalAulas} aulas</div>
      </button>`; }).join('')}
  </div>
  <div class="peq" style="margin-top:8px">Questões por matéria nos últimos editais: Banco do Brasil 2023 (Escriturário – Agente Comercial) e Caixa 2024 (Técnico Bancário Novo), ambos da Cesgranrio. Confira sempre o edital novo quando sair.</div>
  <div class="rodape">
    <button class="btn sec" id="bConq">🏅 Conquistas (${Object.keys(S.conq).length}/${CONQ.length})</button>
    <button class="btn sec" id="bEst">📊 Estatísticas</button>
    <button class="btn sec" id="bCfg">⚙️ Ajustes e backup</button>
    <button class="btn verde" id="bInstalar" ${pedidoInstalar ? '' : 'hidden'}>📲 Instalar app</button>
  </div>`);
  document.getElementById('bInstalar').onclick = instalar;
  if (typeof novaVersao !== 'undefined' && novaVersao) marcarNovidade();
  if (typeof avisoAtualizPendente !== 'undefined' && avisoAtualizPendente && novaVersao) janelaAtualizacao(novaVersao, false);  // aviso que esperou a aula/questão acabar
  if (typeof avisoLembrete === 'function' && localStorage.getItem('rumoaobanco_tutorial_visto')) avisoLembrete();
  document.getElementById('b10').onclick = () => quizRapido(10, '10 questões rápidas');
  document.getElementById('b3').onclick = () => quizRapido(3, 'Só 3 questões', { semDesculpa: true });
  document.getElementById('bSim').onclick = telaSimulados;
  const bro = document.getElementById('bRefOff'); if (bro) bro.onclick = () => { S.reforco = null; salvar(); toast('Reforço desligado. As sugestões voltam ao normal.'); telaInicio(); };
  if (rev) document.getElementById('bRev').onclick = () => iniciarQuiz(pendentesRevisao().slice(0, 10), 'Revisão dos erros', { revisao: true });
  if (prox) document.getElementById('bProx').onclick = () => telaAula(prox.m.id, prox.t.id);
  app.querySelectorAll('.mat').forEach(b => b.onclick = () => telaMateria(b.dataset.m));
  document.getElementById('bConq').onclick = telaConquistas;
  document.getElementById('bEst').onclick = telaEstatisticas;
  document.getElementById('bCfg').onclick = telaAjustes;
}

function telaMateria(mid) {
  marcarTela('mat:' + mid, () => telaMateria(mid));
  const m = matPorId(mid), p = progMateria(m);
  tela(`
  <button class="btn sec" id="voltar">← Início</button>
  <div class="painel" style="margin-top:12px;border-left:8px solid ${m.cor}">
    <h1>${m.icone} ${m.nome}</h1>
    <div class="tags">${pesoTags(m)}</div>
    <div class="barra"><i style="width:${p.pct}%"></i></div>
    <div class="peq">${p.pct}% dominado · uma questão conta como dominada depois de acertar algumas vezes, com intervalos</div>
    ${m.resumo ? `<p class="peq">${m.resumo}</p>` : ''}
    <div class="linha" style="margin-top:10px"><button class="btn" id="b10m">⚡ 10 questões desta matéria</button></div>
  </div>
  ${m.topicos.map(t => {
    const ids = t.questoes.map((q, i) => m.id + '.' + t.id + '.' + i);
    const dom = ids.filter(dominada).length, vistas = ids.filter(id => S.q[id]).length;
    const feita = S.aulas[m.id + '.' + t.id];
    return `<div class="topico">
      <div class="info"><div class="tt">${feita ? '<span class="feito">✓</span> ' : ''}${t.titulo}</div>
        <div class="peq">⏱ ${t.min} min de aula · ${t.questoes.length} questões · vistas ${vistas} · dominadas ${dom}</div>
        <div class="barra" style="margin-top:6px;height:7px"><i style="width:${Math.round(100 * dom / ids.length)}%"></i></div></div>
      <button class="btn ${feita ? 'sec' : ''}" data-aula="${t.id}">${feita ? 'Rever aula' : '📖 Aula'}</button>
      <button class="btn ${feita ? '' : 'sec'}" data-q="${t.id}">✍️ Questões</button>
    </div>`; }).join('')}`);
  document.getElementById('voltar').onclick = telaInicio;
  document.getElementById('b10m').onclick = () => iniciarQuiz(selecionar(10, mid), m.nome, { voltar: mid });
  app.querySelectorAll('[data-aula]').forEach(b => b.onclick = () => telaAula(mid, b.dataset.aula));
  app.querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
    const t = m.topicos.find(x => x.id === b.dataset.q);
    // inéditas, depois erradas, depois acertadas; as respondidas agora há pouco vão para o fim
    const ids = ordenarPrioridade(t.questoes.map((q, i) => m.id + '.' + t.id + '.' + i));
    iniciarQuiz(ids, t.titulo, { voltar: mid });
  });
}

/* Escolhe as questões, nesta ordem de prioridade:
   1) inéditas (primeiro as de aulas já feitas), 2) as que você errou da última vez (as mais antigas antes),
   3) as que você acertou (as menos firmes e mais antigas antes, para revisar).
   Respondidas há menos de RECENTE só entram se não houver outras (e as mais antigas primeiro). */
const RECENTE = 2 * 3600 * 1000;
function ordenarPrioridade(ids) {
  const agora = Date.now(), st = id => S.q[id];
  const recente = id => st(id) && st(id).ts && agora - st(id).ts < RECENTE;
  const ts = id => (st(id) && st(id).ts) || 0;
  const aulaFeita = id => !!S.aulas[QIDX[id].m.id + '.' + QIDX[id].t.id];
  const ineditas = embaralhar(ids.filter(id => !st(id)));
  const g1 = ineditas.filter(aulaFeita), g2 = ineditas.filter(id => !aulaFeita(id));
  const g3 = ids.filter(id => st(id) && !recente(id) && st(id).box === 0).sort((a, b) => ts(a) - ts(b));
  const g4 = embaralhar(ids.filter(id => st(id) && !recente(id) && st(id).box > 0)).sort((a, b) => st(a).box - st(b).box || ts(a) - ts(b));
  const g5 = ids.filter(recente).sort((a, b) => ts(a) - ts(b));
  return [...g1, ...g2, ...g3, ...g4, ...g5];
}
function selecionar(n, mid, base) {
  const todos = base || Object.keys(QIDX).filter(id => !mid || QIDX[id].m.id === mid);
  if (!mid && S.reforco && S.reforco.materias && S.reforco.materias.length) {
    // reforço: ~60% das questões das matérias fracas do simulado (mais das piores), o resto da mistura normal
    const nRef = Math.round(n * 0.6), ws = S.reforco.materias.map(x => ({ m: x.m, w: Math.max(5, 100 - x.pct) }));
    const W = ws.reduce((a, x) => a + x.w, 0), out = [];
    ws.forEach(x => { const k = Math.max(1, Math.round(nRef * x.w / W)); out.push(...ordenarPrioridade(todos.filter(id => QIDX[id].m.id === x.m)).slice(0, k)); });
    const ref = out.slice(0, nRef);
    for (const id of ordenarPrioridade(todos)) { if (ref.length >= n) break; if (!ref.includes(id)) ref.push(id); }
    return embaralhar(ref);
  }
  return embaralhar(ordenarPrioridade(todos).slice(0, n));
}

/* Modos rápidos ("10 questões rápidas" e "Só 3 questões"): só questões de aulas já concluídas,
   mais as já respondidas antes (a revisão espaçada continua entrando). Faltando questões, leva à próxima aula. */
function idsLiberados() {
  return Object.keys(QIDX).filter(id => S.aulas[QIDX[id].m.id + '.' + QIDX[id].t.id] || S.q[id]);
}
function quizRapido(n, nome, op) {
  const pool = idsLiberados();
  if (pool.length >= n) { iniciarQuiz(selecionar(n, null, pool), nome, op); return; }
  const prox = proximaAula(), irAula = prox && { txt: '▶ Ir para a próxima aula', cls: 'verde', acao: () => telaAula(prox.m.id, prox.t.id) };
  const qual = prox ? `<p class="peq">Próxima aula: <b>${prox.m.icone} ${prox.m.nome} · ${prox.t.titulo}</b></p>` : '';
  if (!pool.length) abrirJanela({ icone: '📚', titulo: 'Primeiro, uma aula rapidinha',
    corpo: '<p>As questões rápidas usam só o conteúdo das aulas que você já viu. Assim você responde sabendo do que se trata, sem chute.</p>'
      + '<p>Faça a primeira aula (leva uns 5 minutos) e as questões dela já ficam liberadas. 💪</p>' + qual,
    botoes: [{ txt: 'Agora não', cls: 'sec' }, irAula].filter(Boolean) });
  else abrirJanela({ icone: '📚', titulo: 'Poucas questões liberadas',
    corpo: `<p>Das aulas que você já viu, há <b>${pool.length} ${pool.length === 1 ? 'questão' : 'questões'}</b> por enquanto (o modo pede ${n}).</p>`
      + '<p>Dá para fazer essas agora ou ver mais uma aula para liberar outras.</p>' + qual,
    botoes: [{ txt: `Fazer ${pool.length === 1 ? 'a questão' : 'as ' + pool.length}`, cls: 'sec', acao: () => iniciarQuiz(selecionar(pool.length, null, pool), nome, op) }, irAula].filter(Boolean) });
}

/* ---------- aula em cartões ---------- */
function telaAula(mid, tid) {
  marcarAtividade();
  const m = matPorId(mid), t = m.topicos.find(x => x.id === tid);
  let i = 0;
  const ini = Date.now();
  function render() {
    const c = t.aula[i], ultimo = i === t.aula.length - 1;
    let corpo;
    if (typeof c === 'string') corpo = c;
    else corpo = `<h3>⚡ Checagem rápida</h3><p>${c.check}</p>` + embaralhar(c.ops.map((o, k) => k)).map((k, pos) =>
      `<button class="alt" data-k="${k}"><span class="l">${LETRAS[pos]}</span><span class="c">${c.ops[k]}</span></button>`).join('') +
      '<div id="chkFb"></div>';
    tela(`<div class="aula">
      <div class="linha" style="justify-content:space-between"><button class="btn sec" id="sair">✕ Sair</button>
        <span class="peq">${m.icone} ${m.nome} · ${t.titulo} · cartão ${i + 1}/${t.aula.length}</span></div>
      <div class="pontos">${t.aula.map((x, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="cartao">${corpo}</div>
      <div class="navaula">
        <button class="btn sec" id="ant" ${i ? '' : 'style="visibility:hidden"'}>← Voltar</button>
        <button class="btn ${ultimo ? 'verde' : ''}" id="prox">${ultimo ? '✓ Concluir aula (+20 XP) e ir para as questões' : 'Próximo →'}</button>
      </div>
      <div class="dica-tecla">Teclas: ← → para navegar · Enter avança</div></div>`);
    document.getElementById('sair').onclick = () => telaMateria(mid);
    document.getElementById('ant').onclick = () => { if (i) { i--; render(); } };
    document.getElementById('prox').onclick = avancar;
    if (typeof c !== 'string') app.querySelectorAll('.alt').forEach(b => b.onclick = () => {
      const k = +b.dataset.k;
      app.querySelectorAll('.alt').forEach(x => { x.disabled = true; if (+x.dataset.k === c.c) x.classList.add('certa'); });
      if (k !== c.c) { b.classList.add('errada'); som.erro(); } else som.acerto();
      document.getElementById('chkFb').innerHTML = `<div class="feedback ${k === c.c ? 'bom' : 'ruim'}">${k === c.c ? '✅ Isso!' : '❌ Não foi dessa vez.'} ${c.exp || ''}</div>`;
    });
    teclas = e => {
      const pos = 'ABCDE'.indexOf(e.key.toUpperCase());
      const alts = app.querySelectorAll('.alt:not([disabled])');
      if (e.key.length === 1 && pos >= 0 && pos < alts.length) { alts[pos].click(); return; }
      if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); avancar(); }
      else if (e.key === 'ArrowLeft' && i) { i--; render(); }
    };
  }
  function avancar() {
    if (i < t.aula.length - 1) { i++; render(); return; }
    const k = m.id + '.' + t.id, primeira = !S.aulas[k];
    S.aulas[k] = { data: hoje(), seg: Math.round((Date.now() - ini) / 1000) };
    if (S.reforco && S.reforco.fila && S.reforco.fila.includes(k) && !S.reforco.feitas.includes(k)) S.reforco.feitas.push(k);
    if (primeira) { ganharXP(20); confete(90); } else { salvar(); }
    const ids = ordenarPrioridade(t.questoes.map((q, j) => m.id + '.' + t.id + '.' + j));
    iniciarQuiz(ids, t.titulo, { voltar: mid, posAula: true });
  }
  render();
}

/* ---------- quiz ---------- */
function iniciarQuiz(ids, nome, op) {
  op = op || {};
  if (!ids.length) { toast('Nenhuma questão disponível aqui.'); return; }
  marcarAtividade();
  const sess = { ids, i: 0, certas: 0, xp: 0, combo: 0, erros: [] };
  function render() {
    const { m, t, q, id } = QIDX[sess.ids[sess.i]];
    const ordem = embaralhar([0, 1, 2, 3, 4].slice(0, q.a.length));
    let respondida = false;
    tela(`<div class="quiz">
      <div class="qtopo"><button class="btn sec" id="sair">✕ Sair</button>
        <span>${nome} · questão ${sess.i + 1}/${sess.ids.length}</span>
        <span class="combo">${sess.combo >= 2 ? '🔥 combo x' + sess.combo : ''}</span>
        <span>⭐ +${sess.xp} XP</span></div>
      <div class="barra" style="margin-top:10px"><i style="width:${Math.round(100 * sess.i / sess.ids.length)}%"></i></div>
      <div class="enun"><span class="origem">${m.icone} ${m.nome} · ${t.titulo}${S.q[id] && S.q[id].erros ? ' · 🔁 você já errou esta' : ''}</span>${q.q}</div>
      ${ordem.map((k, pos) => `<button class="alt" data-k="${k}"><span class="l">${LETRAS[pos]}</span><span class="c">${q.a[k]}<span class="exp" hidden></span></span></button>`).join('')}
      <div id="fb"></div>
      <div class="dica-tecla">Teclas: A–E ou 1–5 para responder · Enter para a próxima</div></div>`);
    document.getElementById('sair').onclick = () => fim(true);
    const botoes = [...app.querySelectorAll('.alt')];
    function responder(k, ev) {
      if (respondida) return; respondida = true;
      const certo = k === q.c;
      botoes.forEach(b => {
        b.disabled = true;
        const kk = +b.dataset.k;
        if (kk === q.c) b.classList.add('certa');
        if (kk === k && !certo) b.classList.add('errada');
        const ex = b.querySelector('.exp');            // comentário só entra na tela depois da resposta
        ex.innerHTML = q.e ? q.e[kk] : '';
        ex.hidden = false;
      });
      // revisão espaçada
      const st = S.q[id] || { box: 0, due: 0, acertos: 0, erros: 0 };
      if (certo) { st.acertos++; st.box = S.q[id] ? Math.min(st.box + 1, 5) : 2; }
      else { st.erros++; st.box = 0; }
      // errou: volta para "Revisar erros" daqui a 1 h (e não na hora); acertou: intervalos crescentes
      st.due = st.box ? Date.now() + INTERVALOS[st.box] * DIA - 3 * 3600000 : Date.now() + 3600000;
      st.ult = hoje(); st.ts = Date.now();
      S.q[id] = st; S.resp++;
      let ganho;
      if (certo) {
        S.certas++; sess.certas++; sess.combo++;
        S.melhorCombo = Math.max(S.melhorCombo, sess.combo);
        ganho = 10 + (sess.combo >= 3 ? 5 : 0) + (op.revisao ? 2 : 0);
        if (op.revisao) S.revAcertos++;
        som.acerto();
        if (sess.combo === 5 || sess.combo === 10) confete(80);
      } else {
        sess.combo = 0; sess.erros.push(id); ganho = 2; som.erro();
      }
      sess.xp += ganho;
      const r = (ev && ev.currentTarget) ? ev.currentTarget.getBoundingClientRect() : null;
      ganharXP(ganho, r ? { clientX: r.right - 120, clientY: r.top } : null);
      const ultima = sess.i === sess.ids.length - 1;
      document.getElementById('fb').innerHTML = `<div class="feedback ${certo ? 'bom' : 'ruim'}">
        ${certo ? '✅ ' + sorteia(FRASES_OK) + (sess.combo >= 3 ? ' 🔥 combo x' + sess.combo + ' (+5 XP)' : '') : '❌ ' + sorteia(FRASES_NO)}
        <div class="peq" style="color:#ddd;font-weight:400;margin-top:4px">Leia o comentário embaixo de cada alternativa.</div></div>
        <div class="linha" style="justify-content:flex-end"><button class="btn" id="seg">${ultima ? 'Ver resultado →' : 'Próxima →'}</button></div>`;
      document.getElementById('seg').onclick = proxima;
      document.getElementById('seg').focus({ preventScroll: true });
      document.getElementById('fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      const xpTopo = app.querySelector('.qtopo span:last-child'); if (xpTopo) xpTopo.textContent = '⭐ +' + sess.xp + ' XP';
    }
    botoes.forEach(b => b.onclick = ev => responder(+b.dataset.k, ev));
    teclas = e => {
      const k = e.key.toUpperCase();
      let pos = LETRAS.indexOf(k); if (pos < 0 && '12345'.includes(k)) pos = +k - 1;
      if (!respondida && pos >= 0 && pos < botoes.length && k.length === 1) { botoes[pos].click(); return; }
      if (respondida && e.key === 'Enter') { e.preventDefault(); proxima(); }
    };
  }
  function proxima() { if (sess.i < sess.ids.length - 1) { sess.i++; render(); } else fim(false); }
  function fim(saiu) {
    const feitas = saiu ? sess.i + (app.querySelector('.alt[disabled]') ? 1 : 0) : sess.ids.length;
    if (!feitas) { op.voltar ? telaMateria(op.voltar) : telaInicio(); return; }
    if (!saiu) {
      ganharXP(15);
      sess.xp += 15;
      if (op.semDesculpa) conquistar('sem_desculpa');
      if (sess.ids.length >= 10 && sess.certas === sess.ids.length) conquistar('perfeito');
    }
    const pct = Math.round(100 * sess.certas / feitas);
    if (pct >= 70) confete(160);
    const msg = pct === 100 ? 'Gabaritou! 💯' : pct >= 70 ? 'Muito bom! 💪' : pct >= 40 ? 'Bom treino. Os erros já estão na sua revisão.' : 'Dia de aprender. Os erros voltam na revisão para fixar.';
    tela(`<div class="painel resultado">
      <div class="peq">${nome}${saiu ? ' (interrompido)' : ''}</div>
      <div class="grandao">${sess.certas}/${feitas}</div>
      <h2 style="margin-top:0">${msg}</h2>
      <p>⭐ <b>+${sess.xp} XP</b> nesta sessão ${saiu ? '' : '(inclui +15 de bônus por terminar)'} · 🔥 melhor combo geral: ${S.melhorCombo}</p>
      ${op.posAula ? '<p class="peq">Aula concluída! As questões que você errou vão aparecer de novo na revisão nos próximos dias.</p>' : ''}
      <div class="linha" style="justify-content:center;margin-top:14px">
        <button class="btn" id="mais">⚡ Mais 10 rápidas</button>
        ${pendentesRevisao().length ? `<button class="btn verde" id="rev">🔁 Revisar erros (${pendentesRevisao().length})</button>` : ''}
        ${op.voltar ? '<button class="btn sec" id="mat">↩ Voltar à matéria</button>' : ''}
        <button class="btn sec" id="ini">🏠 Início</button>
      </div>
      <p class="peq" style="margin-top:16px">Dica TDAH: levante, beba água e respire 1 minuto antes da próxima rodada. 💧</p>
    </div>`);
    document.getElementById('mais').onclick = () => op.voltar ? iniciarQuiz(selecionar(10, op.voltar), matPorId(op.voltar).nome, { voltar: op.voltar }) : quizRapido(10, '10 questões rápidas');
    const br = document.getElementById('rev'); if (br) br.onclick = () => iniciarQuiz(pendentesRevisao().slice(0, 10), 'Revisão dos erros', { revisao: true });
    const bm = document.getElementById('mat'); if (bm) bm.onclick = () => telaMateria(op.voltar);
    document.getElementById('ini').onclick = telaInicio;
    teclas = e => { if (e.key === 'Enter') document.getElementById('mais').click(); };
  }
  render();
}

/* ================= SIMULADOS: provas reais (1.6) =================
   Dados em conteudo/simulados/<id>.js (SIMULADOS.push). Durante o simulado não aparece se acertou;
   só no fim, depois de tocar em "Finalizar". Os textos-base de terceiros (Português/Inglês) não vêm no app:
   a pessoa importa o caderno oficial 1 vez e o app extrai esses textos no próprio aparelho (pdf.js). */
const SIMS = window.SIMULADOS || [];
const simPorId = id => SIMS.find(p => p.id === id);
function simEstado(id) { S.simulados = S.simulados || {}; return S.simulados[id] = S.simulados[id] || { tentativas: [], atual: null }; }
const KEY_TEXTOS = id => 'rumoaobanco_textos_' + id;
const textosDe = id => { try { return JSON.parse(localStorage.getItem(KEY_TEXTOS(id)) || '{}'); } catch (e) { return {}; } };
const pctDe = (a, b) => b ? Math.round(100 * a / b) : 0;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const hms = s => [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60].map((v, i) => i ? String(v).padStart(2, '0') : v).join(':');
const textosProntos = p => Object.keys(p.textos || {}).every(k => textosDe(p.id)[k]);

function telaSimulados() {
  marcarTela('sims', () => telaSimulados());
  tela(`<button class="btn sec" id="voltar">← Início</button><h1>📝 Simulados: provas reais</h1>
    <p class="peq">As questões de verdade de provas anteriores, na ordem do caderno. Durante o simulado você não vê se acertou: o resultado só aparece no fim, quando tocar em <b>Finalizar</b>. Dá para pausar e continuar depois.</p>
    ${SIMS.map(p => {
      const st = simEstado(p.id), nTx = Object.keys(p.textos || {}).length, ok = textosProntos(p);
      return `<div class="painel sim-card">
        <h2 style="margin-top:0">${p.nome}</h2>
        <div class="peq">${p.banca} · aplicada em ${dataBR(p.data)} · ${p.questoes.length} questões · tempo oficial: ${Math.round(p.tempoMin / 60)} h (com a redação)</div>
        <div class="sim-notas">${st.tentativas.length
          ? '<b>Suas notas:</b> ' + st.tentativas.slice(-5).reverse().map(t => { const r = corrigirSim(p, t.respostas), sit = situacaoSim(p, r, poloSim(p)).curta;   // sempre recalculado com o gabarito atual
              return `<span class="tag nota">${dataBR(t.data)}: <b>${r.acertos}/${p.questoes.length}</b>${r.pontosTot !== p.questoes.length ? ' · ' + fmtPts(r.pontos) + ' pts' : ''} (${pctDe(r.pontos, r.pontosTot)}%) · ${sit}</span>`; }).join('')
          : '<span class="peq">Ainda não feita.</span>'}</div>
        ${nTx ? `<div class="sim-textos">${ok ? '✅ Textos-base de Português e Inglês prontos neste aparelho.' : '📄 Para as questões de Português e Inglês, importe os textos-base (só 1 vez).'}
          <button class="btn sec" data-imp="${p.id}">${ok ? 'Reimportar' : '📥 Importar textos-base'}</button></div>` : ''}
        <div class="linha" style="margin-top:10px">
          ${st.atual ? `<button class="btn" data-cont="${p.id}">▶ Continuar (questão ${Math.min(st.atual.i + 1, p.questoes.length)}/${p.questoes.length})</button><button class="btn sec" data-novo="${p.id}">↺ Recomeçar</button>`
                     : `<button class="btn" data-novo="${p.id}">▶ Começar simulado</button>`}
          ${st.tentativas.length ? `<button class="btn sec" data-ult="${p.id}">📈 Último resultado</button>` : ''}</div>
        <p class="peq credito">${p.credito}</p></div>`; }).join('')}`);
  document.getElementById('voltar').onclick = telaInicio;
  app.querySelectorAll('[data-imp]').forEach(b => b.onclick = () => janelaImportar(b.dataset.imp, () => telaSimulados()));
  app.querySelectorAll('[data-cont]').forEach(b => b.onclick = () => iniciarSimulado(b.dataset.cont, false));
  app.querySelectorAll('[data-ult]').forEach(b => b.onclick = () => { const st = simEstado(b.dataset.ult); telaResultadoSim(b.dataset.ult, st.tentativas.length - 1); });
  app.querySelectorAll('[data-novo]').forEach(b => b.onclick = () => {
    const id = b.dataset.novo, p = simPorId(id), st = simEstado(id);
    const comecar = () => iniciarSimulado(id, true);
    const checarTextos = () => {
      if (Object.keys(p.textos || {}).length && !textosProntos(p)) abrirJanela({ icone: '📄', titulo: 'Textos-base de Português e Inglês', tipo: 'janela',
        corpo: '<p>As questões 1 a 10 dependem de dois textos (um em português e um em inglês). Importe o caderno oficial uma vez e eles aparecem dentro das próprias questões.</p><p class="peq">Dá para importar depois também: a questão mostra um botão para isso.</p>',
        botoes: [{ txt: 'Começar sem eles', cls: 'sec', acao: comecar }, { txt: '📥 Importar agora', cls: 'verde', acao: () => janelaImportar(id, comecar) }] });
      else comecar();
    };
    if (st.atual) abrirJanela({ icone: '↺', titulo: 'Recomeçar o simulado?', corpo: '<p>As respostas do simulado em andamento serão apagadas (as notas dos simulados já finalizados continuam).</p>',
      botoes: [{ txt: 'Cancelar', cls: 'sec' }, { txt: 'Recomeçar', cls: 'verde', acao: checarTextos }] });
    else checarTextos();
  });
}

/* ---------- importar os textos-base do caderno oficial (fica só no aparelho) ---------- */
function janelaImportar(id, depois) {
  const p = simPorId(id);
  abrirJanela({ icone: '📥', titulo: 'Importar textos-base', tipo: 'janela',
    corpo: (p.baixaPeloApp ? `<p>Um toque: o app baixa o caderno oficial da prova, salva uma cópia no celular e já importa os textos.</p>
      <button class="btn verde" id="impBaixar" style="width:100%">⬇️ Baixar e importar o caderno</button>`
      : `<p>O site da banca não deixa o app baixar o caderno sozinho, então são 2 toques:</p>
      <p><b>1.</b> <a class="btn verde" href="${p.caderno}" target="_blank" rel="noopener" style="display:inline-flex;color:inherit;text-decoration:none">⬇️ Baixar o caderno oficial</a></p>
      <p class="peq">Abre o PDF no site da banca. Se ele aparecer na tela em vez de baixar, toque em ⋮ (ou no ícone ⬇️) e em <b>Baixar</b>: ele vai para a pasta Downloads. Depois volte para o app.</p>
      <p><b>2.</b> Escolha o arquivo baixado:</p>`) + `
      <p class="peq" style="margin-top:10px">${p.baixaPeloApp ? 'Já tem o PDF no celular? ' : ''}<label class="btn sec" style="cursor:pointer;display:inline-flex;margin-top:6px">📂 Escolher o PDF<input type="file" id="impPdf" accept="application/pdf,.pdf"></label></p>
      <p id="impStatus" class="peq">O app lê só os textos-base (${Object.values(p.textos).map(t => '“' + t.titulo + '”').join(' e ')}) e guarda neste aparelho. O PDF não é guardado.</p>
      <details class="colar"><summary>Não tem o PDF? Colar os textos à mão</summary>
        ${Object.entries(p.textos).map(([k, t]) => `<p class="peq"><b>${t.titulo}</b> (página ${t.pagina} do caderno)</p><textarea class="codigo" data-colar="${k}" placeholder="Cole aqui o texto completo"></textarea>`).join('')}
        <button class="btn sec" id="impColar">Salvar textos colados</button></details>`,
    botoes: [{ txt: 'Fechar', cls: 'sec' }],
    aoAbrir: () => {
      const stt = document.getElementById('impStatus'), btn = document.getElementById('impBaixar') || {};
      const importar = async (f, extra = '') => {
        stt.innerHTML = '⏳ Lendo o caderno…';
        const textos = await extrairTextos(p, f);
        localStorage.setItem(KEY_TEXTOS(id), JSON.stringify(textos));
        stt.innerHTML = '<span class="ok">✅ Textos-base importados!' + extra + '</span>';
        toast('✅ Textos-base importados. Eles aparecem dentro das questões de Português e Inglês.');
        setTimeout(() => { fecharOverlay(); if (depois) depois(); }, extra ? 2200 : 700);
      };
      const falha = err => { stt.innerHTML = '<span class="no">❌ ' + esc(err.message || 'Não consegui ler esse PDF.') + '</span>'; btn.disabled = false; };
      document.getElementById('impPdf').onchange = e => { const f = e.target.files[0]; if (f) importar(f).catch(falha); };
      btn.onclick = async () => {
        const nome = 'Caderno ' + p.nome.replace(/[\\/:*?"<>|]/g, '-') + '.pdf';
        let destino = null;
        if (window.showSaveFilePicker) {                // abre a janela "salvar como" do aparelho (precisa ser logo no toque)
          try { destino = await window.showSaveFilePicker({ suggestedName: nome, types: [{ description: 'PDF', accept: { 'application/pdf': ['.pdf'] } }] }); }
          catch (e) { if (e.name === 'AbortError') return; destino = null; }
        }
        btn.disabled = true; stt.innerHTML = '⏳ Baixando o caderno oficial…';
        try {
          const blob = await baixarCaderno(p);
          let extra = '';
          if (destino) { const w = await destino.createWritable(); await w.write(blob); await w.close(); extra = ' Cópia salva onde você escolheu.'; }
          else {
            const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome;
            document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
            extra = ' Cópia salva nos Downloads do celular.';
          }
          await importar(blob, extra);
        } catch (err) { falha(err); }
      };
      document.getElementById('impColar').onclick = () => {
        const textos = textosDe(id);
        ov.querySelectorAll('[data-colar]').forEach(ta => {
          const v = ta.value.trim(); if (v.length > 200) textos[ta.dataset.colar] = v.split(/\n\s*\n|\n(?=\s)/).map(par => '<p>' + esc(par.replace(/\s+/g, ' ').trim()) + '</p>').join('');
        });
        localStorage.setItem(KEY_TEXTOS(id), JSON.stringify(textos));
        toast(textosProntos(p) ? '✅ Textos salvos.' : 'Salvei o que foi colado. Falta pelo menos um dos textos.');
        fecharOverlay(); if (depois) depois();
      };
    } });
}
async function baixarCaderno(p) {
  let r;
  try { r = await fetch(LEMBRETE_API + '/caderno?p=' + encodeURIComponent(p.id), { cache: 'no-store' }); }
  catch (e) { throw new Error('Sem conexão com a internet para baixar o caderno.'); }
  if (!r.ok) throw new Error('Não consegui baixar o caderno agora. Tente de novo mais tarde ou use “Escolher o PDF”.');
  const blob = await r.blob();
  if (blob.size < 50000) throw new Error('O arquivo baixado não é o caderno. Tente de novo mais tarde.');
  return new Blob([blob], { type: 'application/pdf' });
}
async function extrairTextos(p, arquivo) {
  const pdfjs = await import('./lib/pdfjs/pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = 'lib/pdfjs/pdf.worker.min.mjs';
  const doc = await pdfjs.getDocument({ data: await arquivo.arrayBuffer() }).promise;
  const res = {};
  for (const [k, t] of Object.entries(p.textos)) {
    const linhas = [];
    for (const r of t.regioes) {
      if (r.pag > doc.numPages) throw new Error('Este PDF não parece ser o caderno desta prova.');
      const pg = await doc.getPage(r.pag), alt = pg.getViewport({ scale: 1 }).height, tc = await pg.getTextContent();
      for (const it of tc.items) {
        if (!it.str || !it.str.trim()) continue;
        const x = it.transform[4], tam = Math.abs(it.transform[3]) || it.height, y = alt - it.transform[5] - tam;   // topo do texto
        if (x < r.x0 || x > r.x1 || y < r.y0 || y > r.y1) continue;
        if (/^\d+$/.test(it.str.trim()) && tam < 9) continue;                                          // números das linhas
        linhas.push({ x, y: Math.round(y * 2) / 2, s: it.str, w: it.width, tam, col: r });
      }
    }
    // agrupa por linha (mesma altura) e ordena: coluna/região, depois de cima para baixo, depois esquerda para direita
    const reg = t.regioes;
    linhas.sort((a, b) => reg.indexOf(a.col) - reg.indexOf(b.col) || a.y - b.y || a.x - b.x);
    const ls = [];
    for (const it of linhas) {
      const ult = ls[ls.length - 1];
      if (ult && ult.col === it.col && Math.abs(ult.y - it.y) < 3) {
        const fimAnt = ult.xf, gap = it.x - fimAnt;
        ult.t += (gap > 1.2 && !ult.t.endsWith(' ') && !it.s.startsWith(' ') ? ' ' : '') + it.s; ult.xf = it.x + it.w;
      } else ls.push({ col: it.col, y: it.y, x: it.x, xf: it.x + it.w, t: it.s, tam: it.tam });
    }
    const todo = ls.map(l => l.t).join(' ');
    if (!todo.replace(/\s+/g, ' ').includes(t.confere)) throw new Error('Este PDF não parece ser o caderno certo (' + p.nome + ').');
    // monta parágrafos: recuo na 1ª linha = parágrafo novo; letras pequenas = fonte/referência
    const xMin = {}; ls.forEach(l => { const c = reg.indexOf(l.col); xMin[c] = Math.min(xMin[c] ?? 1e9, l.x); });
    const pars = []; let atual = null, titulo = true;
    for (const l of ls) {
      const c = reg.indexOf(l.col), recuo = l.x - xMin[c] > 6, pequena = l.tam < 9;
      const txt = l.t.trim();
      if (titulo) {                                     // pula o título (já aparece no cabeçalho do quadro)
        const norm = s => s.toLowerCase().replace(/[^a-zà-ú0-9]/g, '');
        if (norm(t.titulo).includes(norm(txt))) continue;
        titulo = false;
      }
      const tipo = pequena ? 'fonte' : 'p';
      if (!atual || (recuo && tipo === 'p') || atual.tipo !== tipo) { atual = { tipo, t: '' }; pars.push(atual); }
      if (atual.t.endsWith('\u00ad')) atual.t = atual.t.slice(0, -1) + txt;
      else if (atual.t.endsWith('-') && txt.startsWith('-')) atual.t += txt.slice(1);          // hífen repetido na quebra (ex.: endereço)
      else if (/[A-Za-zÀ-ÿ]-$/.test(atual.t) && /^[a-zà-ÿ]/.test(txt)) atual.t = atual.t.slice(0, -1) + txt;   // hifenização da quebra de linha
      else if (/:\/\/$/.test(atual.t)) atual.t += txt;                                          // https:// + resto do endereço
      else if (/\/-$/.test(atual.t) || /[A-Za-z0-9]-$/.test(atual.t) && /^[a-z0-9]/.test(txt)) atual.t += txt;       // endereço partido
      else atual.t += (atual.t ? ' ' : '') + txt;
    }
    res[k] = pars.map(pp => pp.tipo === 'fonte' ? '<p class="tb-fonte">' + esc(pp.t.replace(/\u00ad/g, '')) + '</p>' : '<p>' + esc(pp.t.replace(/\u00ad/g, '')) + '</p>').join('');
  }
  return res;
}

/* ---------- fazendo o simulado ---------- */
function iniciarSimulado(id, novo) {
  const p = simPorId(id), st = simEstado(id);
  if (novo || !st.atual) { st.atual = { resp: Array(p.questoes.length).fill(null), i: 0, seg: 0 }; salvar(); }
  marcarAtividade();
  const a = st.atual, total = p.questoes.length;
  let t0 = Date.now();
  const somar = () => { a.seg += Math.round((Date.now() - t0) / 1000); t0 = Date.now(); salvar(); };
  const relogio = () => { const el = document.getElementById('relogio'); if (el) el.textContent = '⏱ ' + hms(a.seg + Math.round((Date.now() - t0) / 1000)); };
  const respondidas = () => a.resp.filter(x => x !== null).length;
  function blocoTexto(k) {
    const t = p.textos[k], tx = textosDe(id)[k];
    if (tx) return `<details class="texto-base" ${a.textoFechado ? '' : 'open'}><summary>📄 Texto-base: <b>${t.titulo}</b></summary><div class="tb-corpo">${tx}</div></details>`;
    return `<div class="texto-base falta">📄 Esta questão usa o texto <b>“${t.titulo}”</b>, que ainda não foi importado neste aparelho. <button class="btn sec" id="impQ">📥 Importar textos-base</button></div>`;
  }
  function render() {
    if (a.i >= total) { telaFim(); return; }
    const q = p.questoes[a.i], disc = p.disciplinas.find(d => q.n >= d.de && q.n <= d.ate);
    tela(`<div class="quiz sim">
      <div class="qtopo"><button class="btn sec" id="sair">⏸ Pausar</button>
        <span>${p.nome} · <b>${q.n}</b>/${total}</span><span id="relogio">⏱</span></div>
      <div class="barra" style="margin-top:10px"><i style="width:${pctDe(respondidas(), total)}%"></i></div>
      <div class="peq" style="margin-top:4px">${respondidas()} de ${total} respondidas · sem correção até o fim</div>
      <div class="enun"><span class="origem">${disc.nome}</span>${q.texto ? blocoTexto(q.texto) : ''}<div class="sim-q">${q.q}</div></div>
      ${q.a.map((alt, k) => `<button class="alt ${a.resp[a.i] === k ? 'marcada' : ''}" data-k="${k}"><span class="l">${LETRAS[k]}</span><span class="c">${alt}</span></button>`).join('')}
      <div class="sim-nav"><button class="btn sec" id="ant" ${a.i ? '' : 'disabled'}>← Anterior</button>
        <button class="btn sec" id="mapa">▦ Questões</button>
        <button class="btn sec" id="pular">${a.i === total - 1 ? 'Ir para o fim →' : 'Pular →'}</button></div>
      <p class="peq credito">${p.credito}</p></div>`);
    relogio(); timerTela = setInterval(relogio, 1000);
    document.getElementById('sair').onclick = () => { somar(); toast('⏸ Simulado pausado. Continue em 📝 Simulados quando quiser.'); telaSimulados(); };
    document.getElementById('ant').onclick = () => { a.i--; somar(); render(); };
    document.getElementById('pular').onclick = () => { a.i++; somar(); render(); };
    document.getElementById('mapa').onclick = mapa;
    const iq = document.getElementById('impQ'); if (iq) iq.onclick = () => janelaImportar(id, render);
    const det = app.querySelector('details.texto-base'); if (det) det.ontoggle = () => { a.textoFechado = !det.open; };
    app.querySelectorAll('.alt').forEach(b => b.onclick = () => {
      const k = +b.dataset.k;
      a.resp[a.i] = k; somar();
      app.querySelectorAll('.alt').forEach(x => x.classList.toggle('marcada', x === b));
      setTimeout(() => { if (app.querySelector('.sim')) { a.i++; render(); } }, 260);      // responde e já passa para a próxima
    });
    teclas = e => {
      const pos = 'ABCDE'.indexOf(e.key.toUpperCase());
      if (e.key.length === 1 && pos >= 0) { const b = app.querySelectorAll('.alt')[pos]; if (b) b.click(); }
      else if (e.key === 'ArrowRight') document.getElementById('pular').click();
      else if (e.key === 'ArrowLeft' && a.i) document.getElementById('ant').click();
    };
  }
  function mapa() {
    abrirJanela({ icone: '▦', titulo: 'Questões do simulado', tipo: 'janela',
      corpo: `<p class="peq">Toque num número para ir até a questão. Verde = respondida; com contorno = a atual.</p>
        ${p.disciplinas.map(d => `<div class="mapa-disc"><div class="peq"><b>${d.nome}</b></div><div class="mapa">${
          Array.from({ length: d.ate - d.de + 1 }, (x, j) => d.de + j).map(n => `<button class="mq ${a.resp[n - 1] !== null ? 'feita' : ''} ${n - 1 === a.i ? 'atual' : ''}" data-ir="${n - 1}">${n}</button>`).join('')}</div></div>`).join('')}
        <p>${respondidas()} de ${total} respondidas.</p>`,
      botoes: [{ txt: 'Fechar', cls: 'sec' }, { txt: '✅ Ir para o fim / finalizar', cls: 'verde', acao: () => { a.i = total; somar(); render(); } }],
      aoAbrir: () => ov.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => { a.i = +b.dataset.ir; fecharOverlay(); somar(); render(); }) });
  }
  function telaFim() {
    const branco = a.resp.map((x, i) => x === null ? i + 1 : null).filter(Boolean);
    tela(`<div class="painel resultado">
      <h1>🏁 Fim do caderno</h1>
      <p>Você respondeu <b>${total - branco.length}</b> de ${total} questões.</p>
      ${branco.length ? `<p class="aviso-txt">Em branco (${branco.length}): ${branco.map(n => `<button class="mq" data-ir="${n - 1}">${n}</button>`).join(' ')}</p><p class="peq">Questão em branco conta como errada.</p>` : '<p class="ok">Nenhuma em branco. 👏</p>'}
      <div class="linha" style="justify-content:center;margin-top:12px">
        <button class="btn sec" id="voltarQ">← Voltar às questões</button>
        <button class="btn verde" id="finalizar">✅ Finalizar simulado</button></div>
      <p class="peq">O resultado só aparece depois de finalizar. Até lá, dá para revisar e trocar respostas.</p></div>`);
    document.getElementById('voltarQ').onclick = () => { a.i = total - 1; render(); };
    app.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => { a.i = +b.dataset.ir; render(); });
    document.getElementById('finalizar').onclick = () => {
      somar();
      const r = corrigirSim(p, a.resp), sit = situacaoSim(p, r, poloSim(p));
      st.tentativas.push({ data: hoje(), acertos: r.acertos, situacao: sit.curta, respostas: a.resp.slice(), seg: a.seg });
      st.atual = null;
      ganharXP(30 + r.acertos);                                       // terminar um simulado vale XP
      salvar();
      telaResultadoSim(id, st.tentativas.length - 1, true);
    };
  }
  render();
}

/* ---------- correção, situação e posição ---------- */
const fmtPts = v => (Math.round(v * 100) / 100).toString().replace('.', ',');
function corrigirSim(p, resp) {
  const w = q => q.p || 1;                                          // peso da questão (BB: 1,5 ou 1,0; Caixa: 1)
  const disc = p.disciplinas.map(d => ({ d: d.d, nome: d.nome, de: d.de, ate: d.ate, ac: 0, tot: d.ate - d.de + 1, pts: 0, ptsTot: 0 }));
  const blocos = p.blocos.map(b => ({ nome: b.nome, de: b.de, ate: b.ate, ac: 0, tot: b.ate - b.de + 1, pts: 0, ptsTot: 0 }));
  let acertos = 0, pontos = 0, pontosTot = 0;
  p.questoes.forEach((q, i) => {
    const d = disc.find(x => q.n >= x.de && q.n <= x.ate), b = blocos.find(x => q.n >= x.de && q.n <= x.ate);
    pontosTot += w(q); d.ptsTot += w(q); b.ptsTot += w(q);
    if (resp[i] !== q.c) return;
    acertos++; pontos += w(q); d.ac++; d.pts += w(q); b.ac++; b.pts += w(q);
  });
  const zerou = p.zeroElimina ? disc.filter(d => d.ac === 0).map(d => d.nome) : [];
  const elim = pontos < pontosTot / 2 || blocos.some(b => b.pts < b.ptsTot / 2) || zerou.length > 0;
  const motivo = pontos < pontosTot / 2 ? 'menos de 50% do total de pontos'
    : blocos.some(b => b.pts < b.ptsTot / 2) ? 'menos de 50% em ' + blocos.filter(b => b.pts < b.ptsTot / 2).map(b => b.nome).join(' e ')
    : zerou.length ? 'nota zero em ' + zerou.join(', ') : '';
  return { acertos, pontos, pontosTot, disc, blocos, elim, motivo };
}
function poloSim(p) { const i = (S.cfg.simPolo || {})[p.id]; return Number.isInteger(i) && p.classificacao.polos[i] ? i : -1; }
function situacaoSim(p, r, iPolo) {
  const c = p.classificacao, x = r.pontos;
  const mediana = arr => { const s = arr.filter(v => v != null).sort((a, b) => a - b); return s.length ? s[Math.floor(s.length / 2)] : null; };
  const polo = iPolo >= 0 ? c.polos[iPolo] : null;
  const cv = polo ? polo.cv : mediana(c.polos.map(q => q.cv)), cr = polo ? polo.cr : mediana(c.polos.map(q => q.cr));
  const hist = polo ? polo.h : c.nacional;
  const acima = Object.entries(hist).reduce((s, [nota, n]) => s + (+nota > x ? n : 0), 0);
  const empate = hist[String(x)] || 0, totalLista = Object.values(hist).reduce((s, n) => s + n, 0);
  const minLista = Math.min(...Object.keys(hist).map(Number));
  let curta, txt, cls;
  if (r.elim) { curta = 'eliminado'; cls = 'no'; txt = 'Eliminado(a) pelo edital: ' + r.motivo + '.'; }
  else if (cv != null && x >= cv) { curta = 'aprovado'; cls = 'ok'; txt = 'Aprovado(a) dentro das vagas.'; }
  else if (cr != null && x >= cr) { curta = 'lista de espera'; cls = 'aviso-txt'; txt = 'Lista de espera (cadastro reserva).'; }
  else { curta = 'reprovado'; cls = 'no'; txt = 'Reprovado(a): abaixo da nota de corte da lista.'; }
  const emp = empate ? ` (empatado com ${empate} ${empate === 1 ? 'pessoa que também fez' : 'pessoas que também fizeram'} ${fmtPts(x)} pontos; o desempate usa idade 60+ e depois os Conhecimentos Específicos)` : '';
  let posicao = x >= minLista ? `${acima + 1}º de ${totalLista} classificados${emp}`
                              : `abaixo da última nota da lista (${fmtPts(minLista)} pontos): ficaria fora dos ${totalLista} classificados`;
  if (r.elim) posicao = 'sem posição, porque eliminados não entram na lista. Só como referência: ' + (x >= minLista ? `com ${fmtPts(x)} pontos e sem a eliminação, seria o ${acima + 1}º de ${totalLista}` : `${fmtPts(x)} pontos ficariam abaixo da última nota da lista (${fmtPts(minLista)})`);
  return { curta, txt, cls, cv, cr, posicao, onde: polo ? polo.polo + ' (' + polo.uf + ')' : 'Brasil (mediana de ' + c.polos.length + ' ' + (p.rotuloPolos || 'polos') + ')' };
}

function telaResultadoSim(id, idx, novo) {
  marcarTela('simres', () => telaResultadoSim(id, idx));
  const p = simPorId(id), st = simEstado(id), tent = st.tentativas[idx];
  if (!tent) { telaSimulados(); return; }
  tent.acertos = corrigirSim(p, tent.respostas).acertos;            // recalcula (gabarito pode ter sido corrigido numa atualização)
  const r = corrigirSim(p, tent.respostas), iPolo = poloSim(p), sit = situacaoSim(p, r, iPolo), total = p.questoes.length;
  const nac = situacaoSim(p, r, -1);
  if (novo && sit.curta === 'aprovado') confete(160);
  tela(`<button class="btn sec" id="voltar">← Simulados</button>
    <div class="painel resultado">
      <div class="peq">${p.nome} · ${dataBR(tent.data)} · tempo ${hms(tent.seg || 0)}</div>
      <div class="grandao">${tent.acertos}/${total}</div>
      <h2 style="margin-top:0">${fmtPts(r.pontos)} de ${fmtPts(r.pontosTot)} pontos (${pctDe(r.pontos, r.pontosTot)}%)</h2>
      <div class="sim-blocos">${r.blocos.map(b => `<span class="tag ${b.pts >= b.ptsTot / 2 ? '' : 'ruim'}">${b.nome}: <b>${fmtPts(b.pts)}/${fmtPts(b.ptsTot)}</b> ${b.pts >= b.ptsTot / 2 ? '✓' : '✗ abaixo de 50%'}</span>`).join('')}</div>
    </div>
    <div class="painel">
      <h3 style="margin-top:0">Como você teria ficado</h3>
      <p class="linha">${p.rotuloPolo || 'Polo'}: <select id="polo"><option value="-1">Brasil (mediana)</option>${p.classificacao.polos.map((q, i) => `<option value="${i}" ${i === iPolo ? 'selected' : ''}>${q.uf} – ${q.polo}</option>`).join('')}</select></p>
      <p class="sit ${sit.cls}">${sit.curta === 'aprovado' ? '🎉 ' : sit.curta === 'lista de espera' ? '⏳ ' : '📌 '}${sit.txt}</p>
      <p>Nota de corte em ${sit.onde}: <b>${sit.cv != null ? fmtPts(sit.cv) : '–'}</b> pontos para as vagas e <b>${sit.cr != null ? fmtPts(sit.cr) : '–'}</b> para o cadastro reserva (ampla concorrência).</p>
      <p>Posição ${iPolo >= 0 ? (p.rotuloPolo ? 'na ' + p.rotuloPolo.toLowerCase() : 'no polo') : 'no Brasil'}: <b>${sit.posicao}</b>.</p>
      ${iPolo >= 0 ? `<p class="peq">No Brasil todo: ${nac.posicao}.</p>` : ''}
      <p class="peq">${p.regras} Posições calculadas com as notas dos ${p.classificacao.total} classificados (vagas + cadastro reserva) do resultado final oficial${p.classificacao.obs ? ', ' + p.classificacao.obs : ''}. Cotas (PcD e negros) têm listas próprias com cortes menores.</p>
    </div>
    <div class="linha" style="justify-content:center;margin-top:12px">
      <button class="btn" id="det">📊 Detalhes</button>
      <button class="btn verde" id="ref">🎯 Programar reforço</button></div>
    <div class="linha" style="justify-content:center;margin-top:10px"><button class="btn sec" id="ini">🏠 Início</button></div>`);
  document.getElementById('voltar').onclick = telaSimulados;
  document.getElementById('ini').onclick = telaInicio;
  document.getElementById('det').onclick = () => telaDetalhesSim(id, idx);
  document.getElementById('ref').onclick = () => programarReforco(id, idx);
  document.getElementById('polo').onchange = e => {
    S.cfg.simPolo = Object.assign({}, S.cfg.simPolo, { [id]: +e.target.value });
    tent.situacao = situacaoSim(p, r, +e.target.value).curta; salvar(); telaResultadoSim(id, idx);
  };
}

function telaDetalhesSim(id, idx) {
  marcarTela('simdet', () => telaDetalhesSim(id, idx));
  const p = simPorId(id), tent = simEstado(id).tentativas[idx], r = corrigirSim(p, tent.respostas);
  tela(`<button class="btn sec" id="voltar">← Resultado</button><h1>📊 Detalhes por matéria</h1>
    <div class="painel">${r.disc.map(d => `<div class="det-linha"><div class="linha" style="justify-content:space-between"><span>${d.nome}</span>
        <span><span class="ok">${d.ac} ✓</span> · <span class="no">${d.tot - d.ac} ✗</span> · ${pctDe(d.ac, d.tot)}%</span></div>
        <div class="barra" style="height:8px"><i style="width:${pctDe(d.ac, d.tot)}%"></i></div></div>`).join('')}</div>
    <h2>Questão a questão</h2>
    <p class="peq">Toque numa questão para ver o enunciado, a sua resposta e a correta.</p>
    <div class="painel det-grade">${p.questoes.map((q, i) => { const sua = tent.respostas[i], ok = sua === q.c;
      return `<button class="dq ${ok ? 'certa' : 'errada'}" data-q="${i}"><b>${q.n}</b><span>${sua === null ? '–' : LETRAS[sua]}${ok ? ' ✓' : ' → ' + LETRAS[q.c]}</span></button>`; }).join('')}</div>`);
  document.getElementById('voltar').onclick = () => telaResultadoSim(id, idx);
  app.querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
    const i = +b.dataset.q, q = p.questoes[i], sua = tent.respostas[i], tx = q.texto && textosDe(id)[q.texto];
    abrirJanela({ icone: sua === q.c ? '✅' : '❌', titulo: 'Questão ' + q.n, tipo: 'janela',
      corpo: `${tx ? `<details class="texto-base"><summary>📄 Texto-base: <b>${p.textos[q.texto].titulo}</b></summary><div class="tb-corpo">${tx}</div></details>` : ''}
        <div class="sim-q">${q.q}</div>
        ${q.a.map((alt, k) => `<div class="alt ${k === q.c ? 'certa' : ''} ${k === sua && sua !== q.c ? 'errada' : ''}"><span class="l">${LETRAS[k]}</span><span class="c">${alt}</span></div>`).join('')}
        <p class="peq">${sua === null ? 'Você deixou em branco.' : sua === q.c ? 'Você acertou.' : 'Você marcou ' + LETRAS[sua] + '; a correta é ' + LETRAS[q.c] + '.'} Gabarito oficial da banca.</p>`,
      botoes: [{ txt: 'Fechar', cls: 'sec' }] });
  });
}

/* ---------- programar reforço: próximas aulas e questões focadas nos pontos fracos ---------- */
function programarReforco(id, idx) {
  const p = simPorId(id), tent = simEstado(id).tentativas[idx];
  const mats = {}, tops = {};
  p.questoes.forEach((q, i) => {
    const ok = tent.respostas[i] === q.c;
    const m = mats[q.m] = mats[q.m] || { m: q.m, ac: 0, tot: 0 }; m.tot++; if (ok) m.ac++;
    if (q.t) { const k = q.m + '.' + q.t, t = tops[k] = tops[k] || { k, m: q.m, ac: 0, tot: 0 }; t.tot++; if (ok) t.ac++; }
  });
  const fracas = Object.values(mats).filter(m => m.ac < m.tot && matPorId(m.m)).map(m => Object.assign(m, { pct: pctDe(m.ac, m.tot) })).sort((a, b) => a.pct - b.pct);
  if (!fracas.length) { toast('🎉 Você acertou tudo: não há o que reforçar!', true); return; }
  const fila = [];
  for (const m of fracas) {
    const tm = Object.values(tops).filter(t => t.m === m.m && t.ac < t.tot).sort((a, b) => pctDe(a.ac, a.tot) - pctDe(b.ac, b.tot)).map(t => t.k);
    const todos = matPorId(m.m).topicos.map(t => m.m + '.' + t.id);
    (tm.length ? tm : todos).forEach(k => { if (!fila.includes(k) && QIDX_TOPICO(k)) fila.push(k); });
  }
  S.reforco = { origem: p.nome, data: Date.now(), materias: fracas.map(m => ({ m: m.m, pct: m.pct })), fila, feitas: [] };
  salvar();
  const nomes = fracas.slice(0, 4).map(m => matPorId(m.m).nome + ' (' + m.pct + '%)').join(', ');
  abrirJanela({ icone: '🎯', titulo: 'Reforço programado', tipo: 'janela',
    corpo: `<p>Com base neste simulado, o foco vai para: <b>${nomes}</b>${fracas.length > 4 ? ' e mais ' + (fracas.length - 4) : ''}.</p>
      <ul><li><b>Próxima aula</b> (tela inicial): vai sugerir, em ordem, as aulas desses assuntos, da menor nota para a maior (${fila.length} aulas).</li>
        <li><b>10 questões rápidas</b>: cerca de 6 em cada 10 serão dessas matérias, mais das que você foi pior.</li></ul>
      <p class="peq">Dá para desligar o reforço no aviso da tela inicial. Fazer outro simulado e programar de novo atualiza o foco.</p>`,
    botoes: [{ txt: 'Ok', cls: 'sec' }, { txt: '▶ Começar a 1ª aula', cls: 'verde', acao: () => { const pa = proximaAula(); if (pa) telaAula(pa.m.id, pa.t.id); } }] });
}
const QIDX_TOPICO = k => { const [mid, tid] = k.split('.'); const m = matPorId(mid); return m && m.topicos.find(t => t.id === tid); };


/* ---------- conquistas, estatísticas, ajustes ---------- */
/* ---------- Meu perfil: tudo o que o topo mostra, em detalhes ---------- */
const ICONES_NIVEL = ['🌱', '📘', '✏️', '🎯', '🧠', '💼', '🚀', '🏅', '🏦', '👑'];
function telaPerfil() {
  marcarTela('perfil', () => telaPerfil());
  const n = nivel(S.xp), a = xpDoNivel(n), b = xpDoNivel(n + 1);
  const pctNv = Math.round(100 * (S.xp - a) / (b - a)), falta = b - S.xp;
  const tituloProx = titulo(n + 1), mudaTitulo = tituloProx !== titulo(n);
  const viva = S.ultimoDia === hoje() || S.ultimoDia === ontem(), seq = viva ? S.streak : 0;
  const estudouHoje = S.ultimoDia === hoje();
  const xpHoje = S.dias[hoje()] || 0, pctMeta = Math.min(100, Math.round(100 * xpHoje / S.cfg.meta));
  const diasEstudados = Object.keys(S.dias).filter(d => S.dias[d] > 0).length;
  const aulasTot = MATS.reduce((s, m) => s + m.topicos.length, 0), aulasFeitas = Object.keys(S.aulas).length;
  const dom = Object.keys(S.q).filter(dominada).length, qTot = Object.keys(QIDX).length;
  const status = estudouHoje ? '<span class="ok">✅ Você já estudou hoje: a sequência está garantida.</span>'
    : seq > 0 ? '<span class="aviso-txt">⚠️ Estude hoje (qualquer XP vale) para a sequência não voltar a zero.</span>'
    : 'Ganhe qualquer XP hoje para começar uma sequência nova.';
  const trilha = Array.from({ length: Math.max(10, n + 1) }, (x, i) => i + 1).slice(0, Math.max(10, n + 1)).map(k =>
    `<div class="nv-item ${k < n ? 'passou' : k === n ? 'atual' : ''}"><span class="nv-ic">${ICONES_NIVEL[Math.min(k - 1, ICONES_NIVEL.length - 1)]}</span>
      <span class="nv-nome"><b>Nv ${k}</b> · ${titulo(k)}</span><span class="peq">${xpDoNivel(k)} XP</span>${k < n ? '<span class="ok">✓</span>' : k === n ? '<span class="tag">você</span>' : ''}</div>`).join('');
  tela(`<button class="btn sec" id="voltar">← Início</button><h1>👤 Meu perfil</h1>
    <div class="painel perfil-topo">
      <div class="perfil-ic">${ICONES_NIVEL[Math.min(n - 1, ICONES_NIVEL.length - 1)]}</div>
      <div style="flex:1;min-width:200px">
        <div class="peq">Nível ${n}</div><div class="perfil-titulo">${titulo(n)}</div>
        <div class="barra" style="margin:8px 0 4px"><i style="width:${pctNv}%"></i></div>
        <div class="peq"><b>${S.xp} XP</b> no total · faltam <b>${falta} XP</b> para o nível ${n + 1}${mudaTitulo ? ' (<b>' + tituloProx + '</b>)' : ''}</div>
      </div>
    </div>
    <div class="botoes">
      <div class="grande"><span class="t">🔥 ${seq} ${seq === 1 ? 'dia' : 'dias'}</span><span class="d">sequência atual · recorde: ${S.melhorStreak} ${S.melhorStreak === 1 ? 'dia' : 'dias'}</span></div>
      <div class="grande"><span class="t">🎯 ${xpHoje}/${S.cfg.meta} XP</span><span class="d">meta de hoje${pctMeta >= 100 ? ' · batida! 🎉' : ' · faltam ' + (S.cfg.meta - xpHoje) + ' XP'}</span>
        <div class="barra" style="margin-top:6px;height:8px"><i style="width:${pctMeta}%"></i></div></div>
    </div>
    <div class="painel">
      <p style="margin-top:0">${status}</p>
      <p style="margin-bottom:0">⏳ A meta do dia reinicia em <b id="pfCont">--:--:--</b> <span class="peq">(à meia-noite, no horário do aparelho)</span></p>
      <p class="peq" style="margin-bottom:0">A sequência conta os dias seguidos em que você ganhou qualquer XP. A meta é separada: é o XP que você quer fazer por dia (mude em ☰ > Ajustes).</p>
    </div>
    <h2>Seus números</h2>
    <div class="botoes perfil-num">
      <div class="grande"><span class="t">${diasEstudados}</span><span class="d">dias estudados no total</span></div>
      <div class="grande"><span class="t">${aulasFeitas}/${aulasTot}</span><span class="d">aulas concluídas</span></div>
      <div class="grande"><span class="t">${S.resp}</span><span class="d">questões respondidas · ${S.resp ? Math.round(100 * S.certas / S.resp) : 0}% de acerto</span></div>
      <div class="grande"><span class="t">${dom}/${qTot}</span><span class="d">questões dominadas (acertadas em revisões espaçadas)</span></div>
      <div class="grande"><span class="t">🔥 ${S.melhorCombo}</span><span class="d">melhor combo de acertos seguidos</span></div>
      <div class="grande"><span class="t">🍅 ${S.pomos}</span><span class="d">pomodoros completos</span></div>
      <div class="grande"><span class="t">🏅 ${Object.keys(S.conq).length}/${CONQ.length}</span><span class="d">conquistas</span></div>
      <div class="grande"><span class="t">${lembreteLigado() ? '🔔 ligado' : '🔕 desligado'}</span><span class="d">lembrete das 18h</span></div>
    </div>
    <h2>Como ganhar XP</h2>
    <div class="painel"><table class="t" style="width:100%;margin:0">
      <tr><td>Acertar uma questão</td><td><b>+10</b></td></tr><tr><td>Combo: a partir do 3º acerto seguido</td><td><b>+5</b> extra</td></tr>
      <tr><td>Acertar na revisão dos erros</td><td><b>+2</b> extra</td></tr><tr><td>Errar (tentar também conta!)</td><td><b>+2</b></td></tr>
      <tr><td>Terminar uma rodada de questões</td><td><b>+15</b></td></tr><tr><td>Concluir uma aula pela 1ª vez</td><td><b>+20</b></td></tr>
      <tr><td>Completar um pomodoro 🍅</td><td><b>+10</b></td></tr></table></div>
    <h2>Trilha de níveis</h2>
    <div class="painel nv-trilha">${trilha}</div>
    <div class="linha" style="margin-top:14px"><button class="btn sec" id="pfConq">🏅 Ver conquistas</button><button class="btn sec" id="pfEst">📊 Ver estatísticas</button></div>`);
  document.getElementById('voltar').onclick = telaInicio;
  document.getElementById('pfConq').onclick = telaConquistas;
  document.getElementById('pfEst').onclick = telaEstatisticas;
  const dia0 = hoje();
  const contar = () => {
    const el = document.getElementById('pfCont'); if (!el) return;
    if (hoje() !== dia0) { telaPerfil(); return; }             // virou o dia com a página aberta: atualiza tudo
    const agora = new Date(), meia = new Date(agora); meia.setHours(24, 0, 0, 0);
    const s = Math.max(0, Math.floor((meia - agora) / 1000));
    el.textContent = [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60].map(v => String(v).padStart(2, '0')).join(':');
  };
  contar(); timerTela = setInterval(contar, 1000);
}

function telaConquistas() {
  marcarTela('conq', () => telaConquistas());
  tela(`<button class="btn sec" id="voltar">← Início</button><h1>🏅 Conquistas</h1>
    <div class="conqs">${CONQ.map(c => `<div class="conq ${S.conq[c[0]] ? 'tem' : ''}"><div class="ic">${c[1]}</div><b>${c[2]}</b><div class="peq">${c[3]}${S.conq[c[0]] ? ' · ' + S.conq[c[0]].split('-').reverse().join('/') : ''}</div></div>`).join('')}</div>`);
  document.getElementById('voltar').onclick = telaInicio;
}

function telaEstatisticas() {
  marcarTela('est', () => telaEstatisticas());
  const dias = [];
  const base = new Date(); base.setHours(12, 0, 0, 0);
  const inicio = new Date(base.getTime() - 34 * DIA);
  inicio.setTime(inicio.getTime() - inicio.getDay() * DIA);      // começa num domingo
  for (let d = new Date(inicio); d <= base; d = new Date(d.getTime() + DIA)) dias.push(chaveDia(d));
  const porMat = MATS.map(m => {
    let r = 0, c = 0;
    Object.keys(S.q).forEach(id => { if (QIDX[id] && QIDX[id].m.id === m.id) { r += S.q[id].acertos + S.q[id].erros; c += S.q[id].acertos; } });
    return { m, r, c };
  });
  tela(`<button class="btn sec" id="voltar">← Início</button><h1>📊 Estatísticas</h1>
    <div class="botoes">
      <div class="grande"><span class="t">${S.resp}</span><span class="d">respostas no total</span></div>
      <div class="grande"><span class="t">${S.resp ? Math.round(100 * S.certas / S.resp) : 0}%</span><span class="d">de acerto geral</span></div>
      <div class="grande"><span class="t">${S.melhorStreak} dias</span><span class="d">melhor sequência</span></div>
      <div class="grande"><span class="t">${S.pomos} 🍅</span><span class="d">pomodoros completos</span></div>
    </div>
    <h2>Últimas semanas</h2>
    <div class="painel"><div class="cal">${dias.map(d => { const x = S.dias[d] || 0; return `<i title="${d.split('-').reverse().join('/')}: ${x} XP" class="${x >= S.cfg.meta ? 'n3' : x >= S.cfg.meta / 2 ? 'n2' : x ? 'n1' : ''} ${d === hoje() ? 'hoje' : ''}"></i>`; }).join('')}</div>
    <div class="peq" style="margin-top:8px">Cada quadrado é um dia (dom → sáb). Verde = meta batida.</div></div>
    <h2>Acerto por matéria</h2>
    <div class="painel">${porMat.map(p => `<div style="margin:8px 0"><div class="linha" style="justify-content:space-between"><span>${p.m.icone} ${p.m.nome}</span><span class="peq">${p.r ? Math.round(100 * p.c / p.r) + '% de ' + p.r : 'sem respostas'}</span></div>
      <div class="barra" style="height:8px"><i style="width:${p.r ? Math.round(100 * p.c / p.r) : 0}%"></i></div></div>`).join('')}
    <div class="peq">Matéria com acerto baixo = faça a aula de novo e depois as 10 questões dela.</div></div>`);
  document.getElementById('voltar').onclick = telaInicio;
}

function telaAjustes() {
  marcarTela('cfg', () => telaAjustes());
  const opc = (lista, atual, suf) => lista.map(v => `<option value="${v}" ${v === atual ? 'selected' : ''}>${v}${suf}</option>`).join('');
  tela(`<button class="btn sec" id="voltar">← Início</button><h1>⚙️ Ajustes e backup</h1>
    <div class="painel">
      <p class="linha">🍅 Foco: <select id="cFoco">${opc([10, 15, 20, 25, 30], S.cfg.foco, ' min')}</select>
        &nbsp; Pausa: <select id="cPausa">${opc([3, 5, 10], S.cfg.pausa, ' min')}</select></p>
      <p class="peq">Para TDAH, blocos de 10–15 min costumam funcionar melhor que os 25 min clássicos. Aumente aos poucos. <a href="#" id="cFocoInfo">Como funciona o foco?</a></p>
      <p class="linha">🎯 Meta diária: <select id="cMeta">${opc(META_OPCOES, S.cfg.meta, ' XP')}</select></p>
      <p class="peq">100 XP ≈ uma rodada de 10 questões bem feita, ou uma aula + algumas questões. Meta pequena e diária vence meta grande e abandonada.</p>
    </div>
    <h2 id="secBackup">Backup do progresso</h2>
    <div class="painel">
      <p class="peq">O progresso fica salvo neste aparelho, neste navegador. Para não perder, ou para levar do PC para o celular (e vice-versa), use um dos jeitos abaixo.</p>
      <p><b>Jeito 1 – arquivo</b></p>
      <div class="linha"><button class="btn" id="exp">💾 Salvar backup (arquivo)</button>
        ${navigator.canShare ? '<button class="btn" id="shr">📤 Enviar backup (WhatsApp, e-mail…)</button>' : ''}
        <label class="btn sec" style="cursor:pointer">📂 Restaurar de um arquivo<input type="file" id="imp"></label></div>
      <p class="peq">No celular, o arquivo salvo vai para a pasta Downloads. Para restaurar, toque em "Restaurar de um arquivo" e escolha o .json.</p>
      <p style="margin-top:14px"><b>Jeito 2 – código de texto</b> (bom para mandar para si mesmo no WhatsApp ou e-mail)</p>
      <div class="linha"><button class="btn sec" id="copiar">📋 Copiar código do progresso</button></div>
      <textarea class="codigo" id="codigo" placeholder="Cole aqui o código copiado no outro aparelho e toque em Restaurar do código"></textarea>
      <div class="linha"><button class="btn sec" id="colar">♻️ Restaurar do código</button>
        <button class="btn sec" id="zerar" style="background:#4c1d1d">🗑 Zerar tudo</button></div>
      <p class="peq">Restaurar substitui o progresso deste aparelho pelo do backup.</p>
    </div>`);
  function restaurar(txt) {
    try {
      const d = JSON.parse(txt.trim()); if (typeof d.xp !== 'number') throw 0;
      if (S.resp > 0 && !confirm('Substituir o progresso deste aparelho (' + S.xp + ' XP) pelo do backup (' + d.xp + ' XP)?')) return;
      S = Object.assign(padrao(), d); S.cfg = Object.assign(padrao().cfg, d.cfg || {}); salvar(); topo();
      toast('✅ Backup restaurado! ' + S.xp + ' XP.'); telaInicio();
    } catch (err) { toast('❌ Backup inválido. Confira se copiou o código inteiro.'); }
  }
  const nomeBackup = () => 'backup-estudos-' + hoje() + '.json';
  const shr = document.getElementById('shr');
  if (shr) shr.onclick = () => {
    const f = new File([JSON.stringify(S)], nomeBackup(), { type: 'application/json' });
    if (navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: 'Backup Rumo ao Banco' }).catch(() => {});
    else toast('Este aparelho não envia arquivos assim. Use "Salvar backup" ou o código de texto.');
  };
  document.getElementById('copiar').onclick = () => {
    const txt = JSON.stringify(S), ta = document.getElementById('codigo');
    ta.value = txt;
    const ok = () => toast('📋 Código copiado! Cole no outro aparelho, em Ajustes > Restaurar do código.');
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(ok, () => { ta.select(); document.execCommand('copy'); ok(); });
    else { ta.select(); document.execCommand('copy'); ok(); }
  };
  document.getElementById('colar').onclick = () => restaurar(document.getElementById('codigo').value);
  document.getElementById('voltar').onclick = telaInicio;
  document.getElementById('cFoco').onchange = e => { S.cfg.foco = +e.target.value; salvar(); pomoZerar(); };
  document.getElementById('cPausa').onchange = e => { S.cfg.pausa = +e.target.value; salvar(); };
  document.getElementById('cFocoInfo').onclick = e => { e.preventDefault(); abrirPainelFoco(); };
  document.getElementById('cMeta').onchange = e => { S.cfg.meta = +e.target.value; salvar(); topo(); };
  document.getElementById('exp').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }));
    a.download = nomeBackup(); document.body.appendChild(a); a.click(); a.remove();
    toast('💾 Backup salvo na pasta Downloads.');
  };
  document.getElementById('imp').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(restaurar);
  };
  document.getElementById('zerar').onclick = () => {
    if (confirm('Apagar TODO o progresso (XP, conquistas, revisões)?') && confirm('Tem certeza mesmo? Não dá para desfazer (a não ser com um backup).')) {
      S = padrao(); salvar(); topo(); telaInicio();
    }
  };
}

/* ---------- pomodoro ---------- */
const P = { fase: 'foco', resta: S.cfg.foco * 60, timer: null };
function pomoTxt() {
  const el = document.getElementById('pomo');
  document.getElementById('pomoTxt').textContent = String(Math.floor(P.resta / 60)).padStart(2, '0') + ':' + String(P.resta % 60).padStart(2, '0');
  el.className = 'pomo' + (P.timer ? ' ' + P.fase : '');
  el.title = (P.fase === 'foco' ? 'Foco' : 'Pausa') + (P.timer ? ' rodando – clique para pausar' : ' – clique para iniciar');
}
function pomoZerar() { clearInterval(P.timer); P.timer = null; P.fase = 'foco'; P.resta = S.cfg.foco * 60; pomoTxt(); }
/* conta pelo relógio (P.fim), e não por tiques: no celular, com a tela apagada, os tiques atrasam */
function pomoTique() {
  P.resta = Math.max(0, Math.ceil((P.fim - Date.now()) / 1000));
  if (P.resta <= 0) {
    som.pomo();
    if (P.fase === 'foco') {
      S.pomos++; salvar(); ganharXP(10);
      P.fase = 'pausa'; P.resta = S.cfg.pausa * 60; P.fim = Date.now() + P.resta * 1000;
      toast('🍅 <b>Foco concluído! +10 XP</b><br>Pausa de ' + S.cfg.pausa + ' min: levante, beba água, alongue. Nada de celular 😉', true);
      if (document.hidden && 'Notification' in window && Notification.permission === 'granted' && 'serviceWorker' in navigator)
        navigator.serviceWorker.ready.then(r => r.showNotification('🍅 Foco concluído! +10 XP', { body: 'Hora da pausa de ' + S.cfg.pausa + ' min.', icon: 'icones/icone-192.png', tag: 'foco' })).catch(() => {});
    } else {
      P.fase = 'foco'; P.resta = S.cfg.foco * 60;
      clearInterval(P.timer); P.timer = null;
      toast('⏰ <b>Fim da pausa!</b> Clique no 🍅 quando estiver pronto(a) para o próximo bloco.');
    }
  }
  pomoTxt();
}
function alternarFoco() {
  if (P.timer) { clearInterval(P.timer); P.timer = null; }
  else { P.fim = Date.now() + P.resta * 1000; P.timer = setInterval(pomoTique, 1000); if (P.fase === 'foco' && P.resta === S.cfg.foco * 60) toast('🍅 Foco de ' + S.cfg.foco + ' min começou. Uma coisa de cada vez!'); }
  pomoTxt();
}
/* toque no 🍅: abre o painel do foco (explicação + tempos), até a pessoa marcar "não mostrar novamente" */
document.getElementById('pomoBtn').onclick = () => { if (S.cfg.focoInfoOculto) alternarFoco(); else abrirPainelFoco(); };
function abrirPainelFoco() {
  if (!ov.hidden && ov.dataset.tipo === 'menu') fecharOverlay();
  const rodando = !!P.timer;
  const opc = (lista, atual) => lista.map(v => `<option value="${v}" ${v === atual ? 'selected' : ''}>${v} min</option>`).join('');
  const mmss = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  abrirJanela({ icone: '🍅', titulo: 'Modo foco (pomodoro)', tipo: 'foco',
    corpo: `<div class="foco-cfg">
        <label>Foco <select id="fFoco">${opc([10, 15, 20, 25, 30], S.cfg.foco)}</select></label>
        <label>Pausa <select id="fPausa">${opc([3, 5, 10], S.cfg.pausa)}</select></label>
      </div>
      ${rodando || P.resta !== S.cfg.foco * 60 ? `<p class="peq">Agora: <b>${P.fase === 'foco' ? 'foco' : 'pausa'}</b>${rodando ? ' rodando' : ' pausado'}, faltam <b>${mmss(P.resta)}</b>. Mudar o tempo do foco zera o bloco atual.</p>` : ''}
      <h3>O que é</h3>
      <p>O pomodoro divide o estudo em <b>blocos curtos de foco total</b>, com uma <b>pausa</b> entre eles. Saber que o bloco tem hora para acabar facilita começar e manter a atenção. Para TDAH, 10–15 min costumam funcionar melhor que os 25 min clássicos: aumente aos poucos.</p>
      <h3>Como funciona aqui</h3>
      <ol><li>Toque em <b>Começar foco</b>: o 🍅 do topo fica vermelho e mostra o tempo que falta.</li>
        <li>Estude só isso até o tempo acabar. Precisa parar? Toque no 🍅 para pausar; o ↺ zera.</li>
        <li>No fim: um som, <b>+10 XP</b> e começa a pausa (🍅 verde). Levante, beba água, alongue.</li>
        <li>Acabou a pausa: toque no 🍅 para o próximo bloco.</li></ol>
      <h3>No celular</h3>
      <p>O app <b>não muda nada no seu celular</b>: não desliga notificações, não bloqueia outros apps e não mexe no volume. O tempo continua contando com a tela apagada ou em outro app, mas o som só toca com o app aberto (se as notificações do app estiverem permitidas, o fim do foco também pode chegar como notificação). Quer silêncio total? Ligue o "Não perturbe" do Android (barra de notificações) antes de começar.</p>
      <label class="chk"><input type="checkbox" id="fOcultar" ${S.cfg.focoInfoOculto ? 'checked' : ''}> Não mostrar novamente ao tocar no 🍅 (o toque passa a começar e pausar direto)</label>
      <p class="peq" style="margin-top:4px">Você ainda poderá ver e mudar estas configurações em ☰ > <b>Foco (pomodoro)</b> ou em ☰ > <b>Ajustes</b>.</p>`,
    botoes: [{ txt: 'Fechar', cls: 'sec' }, { txt: rodando ? '⏸ Pausar foco' : (P.resta !== S.cfg.foco * 60 || P.fase !== 'foco' ? '▶ Continuar' : '▶ Começar foco'), cls: 'verde', acao: alternarFoco }],
    aoAbrir: () => {
      document.getElementById('fFoco').onchange = e => { S.cfg.foco = +e.target.value; salvar(); pomoZerar(); };
      document.getElementById('fPausa').onchange = e => { S.cfg.pausa = +e.target.value; salvar(); };
      document.getElementById('fOcultar').onchange = e => {
        S.cfg.focoInfoOculto = e.target.checked; salvar();
        toast(e.target.checked ? 'Ok! O 🍅 agora começa e pausa direto. Este painel fica em ☰ > Foco (pomodoro).' : 'O painel volta a aparecer ao tocar no 🍅.');
      };
    } });
}
document.getElementById('pomoReset').onclick = pomoZerar;
document.getElementById('btnInicio').onclick = () => { fecharOverlay(); telaInicio(); };
document.getElementById('menuBtn').onclick = abrirMenu;
['nivelBox', 'streakChip', 'metaChip'].forEach(id => {      // nível, sequência e meta do topo abrem o perfil
  const el = document.getElementById(id);
  el.setAttribute('role', 'button'); el.tabIndex = 0; el.classList.add('clicavel');
  el.onclick = () => { fecharOverlay(); telaPerfil(); };
  el.onkeydown = e => { if (e.key === 'Enter') el.onclick(); };
});

/* ---------- camada por cima: menu e tutorial ---------- */
const ov = document.getElementById('overlay');
function abrirOverlay(html, teclasFn) {
  const novo = ov.hidden;
  ov.innerHTML = html; ov.hidden = false; ov.scrollTop = 0;
  teclasOverlay = teclasFn || (e => { if (e.key === 'Escape') fecharOverlay(); });
  // entrada no histórico: o gesto de voltar fecha a janela em vez de sair do app
  if (novo && !(history.state && history.state.ov)) { try { history.pushState({ nav: pilha.length, ov: 1 }, ''); } catch (e) {} }
}
const filaJanelas = [];                       // janelas que esperam o menu/tutorial fechar para aparecer
function fecharOverlay(peloVoltar) {
  if (ov.hidden) return;
  const tipo = ov.dataset.tipo;
  ov.hidden = true; ov.innerHTML = ''; teclasOverlay = null;
  if (tipo === 'tutorial') { try { localStorage.setItem(TUT_KEY, TUT_VERSAO); } catch (e) {} }
  // fechado por botão: a entrada da janela vira uma entrada comum (o "voltar" seguinte a pula)
  if (!peloVoltar && history.state && history.state.ov) { try { history.replaceState({ nav: history.state.nav }, ''); } catch (e) {} }
  if (filaJanelas.length) setTimeout(() => { if (ov.hidden && filaJanelas.length) filaJanelas.shift()(); }, 250);
}
ov.addEventListener('click', e => { if (e.target === ov && ov.dataset.tipo === 'menu') fecharOverlay(); });
/* janela (caixa de diálogo) por cima de tudo; só fecha pelos botões ou pelo ✕ */
function abrirJanela({ icone, titulo, corpo, botoes, tipo, aoAbrir }) {
  const mostrar = () => {
    ov.dataset.tipo = tipo || 'janela';
    abrirOverlay(`<div class="folha janela" role="dialog" aria-modal="true" aria-labelledby="jTit">
      <div class="cab"><h2 id="jTit">${icone ? icone + ' ' : ''}${titulo}</h2><button class="btn sec" id="jFechar" aria-label="Fechar">✕</button></div>
      <div class="janela-corpo">${corpo}</div>
      <div class="janela-botoes">${(botoes || []).map((b, i) => `<button class="btn ${b.cls || 'sec'}" data-jb="${i}">${b.txt}</button>`).join('')}</div></div>`);
    document.getElementById('jFechar').onclick = () => fecharOverlay();
    ov.querySelectorAll('[data-jb]').forEach(el => el.onclick = () => {
      const b = botoes[+el.dataset.jb];
      fecharOverlay();
      if (b.acao) b.acao();
    });
    if (aoAbrir) aoAbrir();
  };
  if (ov.hidden) mostrar(); else filaJanelas.push(mostrar);
}

function abrirMenu() {
  const f = S.cfg.fonte;
  ov.dataset.tipo = 'menu';
  abrirOverlay(`<div class="folha">
    <div class="cab"><h2>☰ Menu</h2><button class="btn sec" id="mFechar" aria-label="Fechar">✕</button></div>
    <p style="margin:.2em 0 .4em"><b>Tamanho da letra</b></p>
    <div class="seg"><button class="aP ${f === 'p' ? 'on' : ''}" data-f="p">A pequena</button><button class="aM ${f === 'm' ? 'on' : ''}" data-f="m">A média</button><button class="aG ${f === 'g' ? 'on' : ''}" data-f="g">A grande</button></div>
    <div class="menulista">
      <button class="btn sec" id="mPerfil">👤 Meu perfil (nível, XP, sequência, meta)</button>
      <button class="btn sec" id="mSim">📝 Simulados (provas reais)</button>
      <button class="btn sec" id="mFoco">🍅 Foco (pomodoro): tempos e como funciona</button>
      <button class="btn sec" id="mTut">📖 Ver tutorial</button>
      <button class="btn sec" id="mCfg">⚙️ Ajustes (pomodoro, meta diária)</button>
      <button class="btn sec" id="mBkp">💾 Backup do progresso (PC ↔ celular)</button>
      <button class="btn sec" id="mEst">📊 Estatísticas</button>
      <button class="btn sec" id="mConq">🏅 Conquistas</button>
      <button class="btn sec" id="mSom">${S.cfg.som ? '🔊 Som: ligado' : '🔇 Som: desligado'}</button>
      <button class="btn ${lembreteLigado() ? 'sec' : 'verde'}" id="mLemb">${lembreteLigado() ? '🔔 Lembrete das 18h: ligado (tocar para desligar)' : '🔕 Lembrete das 18h: desligado (tocar para ligar)'}</button>
      ${lembreteLigado() ? '<button class="btn sec" id="mLembTeste">📨 Enviar notificação de teste</button>' : ''}
      ${pedidoInstalar ? '<button class="btn verde" id="mInst">📲 Instalar app</button>' : ''}
      <button class="btn ${novaVersao ? 'verde' : 'sec'}" id="mAtu">${novaVersao ? '🔄 Atualizar para a versão ' + novaVersao.numero : '🔄 Checar atualizações'}</button>
    </div>
    <div class="peq" style="margin-top:12px;text-align:center">Versão ${VERSAO_APP.numero}${VERSAO_APP.data ? ' · ' + dataBR(VERSAO_APP.data) : ''}</div></div>`);
  document.getElementById('mAtu').onclick = () => {
    if (novaVersao) { atualizarAgora(novaVersao); return; }
    const b = document.getElementById('mAtu'); b.textContent = '⏳ Checando…'; b.disabled = true;
    checarAtualizacoes(true).finally(() => { if (document.getElementById('mAtu') === b) { b.disabled = false; b.textContent = novaVersao ? '🔄 Atualizar para a versão ' + novaVersao.numero : '🔄 Checar atualizações'; } });
  };
  document.getElementById('mFechar').onclick = () => fecharOverlay();
  ov.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { S.cfg.fonte = b.dataset.f; salvar(); topo(); abrirMenu(); });
  document.getElementById('mTut').onclick = () => abrirTutorial();
  document.getElementById('mPerfil').onclick = () => { fecharOverlay(); telaPerfil(); };
  document.getElementById('mFoco').onclick = () => abrirPainelFoco();
  document.getElementById('mSim').onclick = () => { fecharOverlay(); telaSimulados(); };
  document.getElementById('mCfg').onclick = () => { fecharOverlay(); telaAjustes(); };
  document.getElementById('mBkp').onclick = () => { fecharOverlay(); telaAjustes(); const p = document.getElementById('secBackup'); if (p) p.scrollIntoView(); };
  document.getElementById('mEst').onclick = () => { fecharOverlay(); telaEstatisticas(); };
  document.getElementById('mConq').onclick = () => { fecharOverlay(); telaConquistas(); };
  document.getElementById('mSom').onclick = () => { S.cfg.som = !S.cfg.som; salvar(); abrirMenu(); };
  document.getElementById('mLemb').onclick = async () => {
    const b = document.getElementById('mLemb'); b.disabled = true; b.textContent = '⏳ Um instante…';
    if (lembreteLigado()) await desativarLembrete(); else await ativarLembrete();
    if (!ov.hidden && ov.dataset.tipo === 'menu') abrirMenu();
  };
  const mt = document.getElementById('mLembTeste'); if (mt) mt.onclick = testarLembrete;
  const mi = document.getElementById('mInst'); if (mi) mi.onclick = () => { fecharOverlay(); instalar(); };
}

const TUT_KEY = 'rumoaobanco_tutorial_visto';
const TUT_VERSAO = '1.6';     // aumente (= número da versão do app) quando o tutorial mudar: ele reabre 1 vez para todos
const TUTORIAL = [
  ['👋', 'Bem-vindo(a) ao Rumo ao Banco!', `<p>Aqui você estuda para <b>Técnico Bancário</b> (BB e Caixa) em doses curtas: micro-aulas, questões no estilo da Cesgranrio e recompensas a cada passo.</p>
    <p>Este tutorial mostra <b>onde tocar</b> para cada coisa e o que significa cada ícone. Leva 1 minuto.</p>
    <p class="peq">Dá para rever quando quiser em <span class="ic-demo">☰</span> > <b>Ver tutorial</b>. Deslize para os lados ou use os botões.</p>`],
  ['🧭', 'A barra do topo', `<ul class="lista-ic">
    <li><span class="ic-demo">🏦</span> volta para a <b>tela inicial</b>, de qualquer lugar.</li>
    <li><span class="ic-demo">Nv 1 <i class="mini-barra"></i></span> seu <b>nível</b>; a barrinha enche com o XP. <b>Toque nele</b> para abrir o <b>Meu perfil</b>, com todos os detalhes.</li>
    <li><span class="ic-demo">🔥 3</span> <b>sequência</b>: quantos dias seguidos você estudou (qualquer XP vale). Ficou um dia inteiro sem estudar, volta a zero.</li>
    <li><span class="ic-demo">🎯 40/100</span> <b>meta do dia</b>: XP de hoje / XP que você quer fazer por dia. Reinicia à meia-noite.</li>
    <li><span class="ic-demo">🍅 15:00</span> <b>foco (pomodoro)</b>: toque para abrir o painel do foco, com os tempos, a explicação e o botão de começar. Lá dá para marcar "não mostrar novamente": aí o 🍅 começa e pausa direto. <span class="ic-demo">↺</span> zera.</li>
    <li><span class="ic-demo">☰</span> <b>menu</b> com todo o resto (veja o cartão 5).</li></ul>`],
  ['🏠', 'A tela inicial', `<ul class="lista-ic">
    <li><span class="ic-demo">⚡</span> <b>10 questões rápidas</b>: mistura das matérias das aulas que você já viu. Vêm primeiro as que você nunca fez, depois as que errou e por último as que acertou (para revisar). As que você acabou de responder ficam para depois.</li>
    <li><span class="ic-demo">🔁</span> <b>Revisar erros</b>: as questões que você errou voltam aqui depois de 1, 3, 7, 15 e 30 dias.</li>
    <li><span class="ic-demo">🐢</span> <b>Só 3 questões</b>: para os dias sem vontade. Começar é o mais difícil.</li>
    <li><span class="ic-demo">▶</span> <b>Próxima aula</b>: continua de onde você parou (com reforço programado, vira <span class="ic-demo">🎯</span> e sugere os seus pontos fracos).</li>
    <li><span class="ic-demo">📝</span> <b>Simulado da prova real</b>: as questões de verdade de uma prova anterior, sem correção até você tocar em Finalizar. No fim: nota, posição, detalhes por matéria e o botão de programar reforço.</li>
    <li><b>Matérias</b>: toque numa matéria para ver os tópicos; em cada um há <span class="ic-demo">📖 Aula</span> e <span class="ic-demo">✍️ Questões</span>. A barra mostra o quanto você já domina.</li></ul>`],
  ['✍️', 'Aulas e questões', `<ul class="lista-ic">
    <li><b>Na aula:</b> toque em <span class="ic-demo">Próximo →</span> (ou deslize) para passar os cartões. No meio há uma <b>checagem rápida</b>.</li>
    <li><b>Nas questões:</b> toque na alternativa. Ela fica <span class="ok">verde</span> ou <span class="no">vermelha</span> e aparece o <b>porquê de cada alternativa</b> embaixo. Depois, <span class="ic-demo">Próxima →</span>.</li>
    <li><span class="ic-demo">✕ Sair</span> a qualquer momento: o que você já respondeu fica salvo.</li>
    <li><b>Voltar:</b> o gesto de voltar do celular (deslizar da borda) ou o botão voltar levam à tela anterior e fecham menus e janelas. Só na tela inicial ele sai do app.</li>
    <li>No computador: as teclas A–E respondem e Enter passa para a próxima.</li></ul>`],
  ['☰', 'Onde mudar cada coisa', `<table class="t tut-tab">
    <tr><th>Quero…</th><th>Onde tocar</th></tr>
    <tr><td>ver nível, XP que falta, sequência e quando a meta reinicia</td><td>no <b>Nv</b> do topo, ou ☰ > <b>Meu perfil</b></td></tr>
    <tr><td>mudar o tamanho da letra</td><td>☰ > <b>Tamanho da letra</b></td></tr>
    <tr><td>ligar/desligar o som</td><td>☰ > <b>Som</b></td></tr>
    <tr><td>mudar o tempo do foco (pomodoro) e ver como ele funciona</td><td>no <b>🍅</b> do topo, ou ☰ > <b>Foco (pomodoro)</b></td></tr>
    <tr><td>mudar a meta do dia</td><td>☰ > <b>Ajustes</b></td></tr>
    <tr><td>levar o progresso para outro aparelho</td><td>☰ > <b>Backup do progresso</b></td></tr>
    <tr><td>ver meu acerto por matéria</td><td>☰ > <b>Estatísticas</b></td></tr>
    <tr><td>ver minhas medalhas</td><td>☰ > <b>Conquistas</b></td></tr>
    <tr><td>ligar/desligar o lembrete das 18h</td><td>☰ > <b>Lembrete das 18h</b></td></tr>
    <tr><td>atualizar o app</td><td>☰ > <b>Checar atualizações</b></td></tr>
    <tr><td>fazer um simulado da prova real</td><td>tela inicial > <b>📝 Simulado</b>, ou ☰ > <b>Simulados</b></td></tr>
    <tr><td>rever este tutorial</td><td>☰ > <b>Ver tutorial</b></td></tr></table>`],
  ['⭐', 'Como ganhar XP', `<table class="t tut-tab">
    <tr><td>Acertar uma questão</td><td><b>+10</b> (a partir do 3º acerto seguido, <b>+5</b> de combo)</td></tr>
    <tr><td>Errar</td><td><b>+2</b> (tentar também conta!)</td></tr>
    <tr><td>Terminar uma rodada</td><td><b>+15</b></td></tr>
    <tr><td>Concluir uma aula nova</td><td><b>+20</b></td></tr>
    <tr><td>Completar um pomodoro</td><td><b>+10</b></td></tr></table>
    <p>O XP sobe o seu <b>nível</b> (com títulos novos) e enche a <b>meta do dia</b>. Bater a meta todo dia e manter a <b>sequência 🔥</b> é o que mais ajuda a criar o hábito.</p>`],
  ['📲', 'No celular e o lembrete', `<ul class="lista-ic"><li><b>Instalar:</b> no Android, abra o endereço do app no <b>Chrome</b> > menu <b>⋮</b> > <b>Instalar app</b>. Ele funciona sem internet.</li>
    <li><b>Lembrete das 18h:</b> se a meta do dia ainda não estiver feita, chega um lembrete; se já estiver, um parabéns.</li></ul>
    <div id="tutLembrete"></div>
    <p>Bons estudos! 💜</p>`]
];
function abrirTutorial(mudou) {
  let i = 0;
  ov.dataset.tipo = 'tutorial';
  const fim = () => { try { localStorage.setItem(TUT_KEY, TUT_VERSAO); } catch (e) {} fecharOverlay(); };
  const ir = d => { const n = i + d; if (n < 0) return; if (n >= TUTORIAL.length) { fim(); return; } i = n; render(); };
  function render() {
    const [ic, tit, txt] = TUTORIAL[i], ultimo = i === TUTORIAL.length - 1;
    abrirOverlay(`<div class="folha tut" id="tut">
      <div class="ilus">${ic}</div><h2>${tit}</h2>${mudou && i === 0 ? '<p class="aviso-novo">📢 O tutorial mudou nesta versão. Vale dar uma olhada: é rapidinho e não aparece de novo sozinho.</p>' : ''}<div class="txt">${txt}</div>
      <div class="bolinhas">${TUTORIAL.map((x, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="tutnav"><button class="pular" id="tPular">${ultimo ? '' : 'Pular'}</button>
        <div class="linha"><button class="btn sec" id="tAnt" ${i ? '' : 'style="visibility:hidden"'}>← Anterior</button>
        <button class="btn ${ultimo ? 'verde' : ''}" id="tProx">${ultimo ? 'Começar! 🚀' : 'Próximo →'}</button></div></div>
      <div class="peq" style="margin-top:8px">${i + 1} de ${TUTORIAL.length} · deslize para os lados</div></div>`,
      e => { if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); ir(1); } else if (e.key === 'ArrowLeft') ir(-1); else if (e.key === 'Escape') fim(); });
    const tl = document.getElementById('tutLembrete');      // último cartão: convite para o lembrete das 18h
    if (tl && pushSuportado()) {
      tl.innerHTML = lembreteLigado()
        ? '<p class="ok">🔔 Lembrete das 18h ativado.</p>'
        : '<button class="btn verde" id="tAtivarLemb" style="width:100%;margin:6px 0 10px">🔔 Ativar lembrete das 18h</button>' +
          '<p class="peq" style="margin-top:0">Todo dia às 18h: se a meta ainda não estiver feita, um lembrete; se já estiver, um parabéns. Desliga quando quiser no menu ☰.</p>';
      const bt = document.getElementById('tAtivarLemb');
      if (bt) bt.onclick = async () => { bt.disabled = true; bt.textContent = '⏳ Ativando…'; await ativarLembrete(); if (document.getElementById('tutLembrete')) render(); };
    }
    document.getElementById('tPular').onclick = fim;
    document.getElementById('tAnt').onclick = () => ir(-1);
    document.getElementById('tProx').onclick = () => ir(1);
    const el = document.getElementById('tut');
    let x0 = null;                                   // deslizar com o dedo
    el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', e => {
      if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) ir(dx < 0 ? 1 : -1);
    });
  }
  render();
}

document.addEventListener('visibilitychange', () => { if (!document.hidden && P.timer) pomoTique(); });

/* ---------- app instalável (PWA): só funciona em http/https, não em file:// ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  // updateViaCache 'none': ao procurar atualização, sw.js e versao.js vêm sempre do site, nunca do cache do navegador
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {}));
}

/* ---------- versão e atualizações ---------- */
const VERSAO_APP = window.APP_VERSAO || { numero: '?', data: '', novidades: [] };
const KEY_BKP_ATUALIZ = 'rumoaobanco_backup_antes_da_atualizacao';
const dataBR = d => d ? d.split('-').reverse().join('/') : '';
let novaVersao = null;                        // versão publicada, se for diferente da instalada

async function versaoPublicada() {
  const r = await fetch('versao.js?nc=' + Date.now(), { cache: 'no-store' });   // ?nc= faz o service worker ir ao site
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const t = await r.text();
  const ini = t.indexOf('{', t.indexOf('APP_VERSAO'));       // os dados vêm depois de "APP_VERSAO =" (o comentário também tem chaves)
  return JSON.parse(t.slice(ini, t.lastIndexOf('}') + 1));
}
function marcarNovidade() {
  document.getElementById('menuBtn').classList.toggle('tem-novidade', !!novaVersao);
  const velho = document.getElementById('avisoVersao'); if (velho) velho.remove();
  const ini = app.querySelector('.boasvindas');            // aviso discreto só na tela inicial
  if (novaVersao && ini) {
    const b = document.createElement('button');
    b.id = 'avisoVersao'; b.className = 'aviso-versao';
    b.innerHTML = '🔄 Versão ' + novaVersao.numero + ' disponível · <b>toque para atualizar</b>';
    b.onclick = () => atualizarAgora(novaVersao);
    ini.parentNode.insertBefore(b, ini);
  }
}
/* compara "1.10" x "1.9" pelo número de cada parte */
function cmpVer(a, b) {
  const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d; }
  return 0;
}
/* versões do histórico entre "de" (exclusive) e "ate" (inclusive), da mais nova para a mais antiga */
function versoesEntre(info, de, ate) {
  const hist = (info && info.historico && info.historico.length) ? info.historico
    : [{ numero: info.numero, data: info.data, novidades: info.novidades || [] }];
  return hist.filter(v => (!de || cmpVer(v.numero, de) > 0) && cmpVer(v.numero, ate) <= 0)
    .sort((a, b) => cmpVer(b.numero, a.numero));
}
const htmlVersoes = lista => lista.map(v => `<div class="versao-bloco">
    <h3>Versão ${v.numero}${v.data ? ' <span class="peq">· ' + dataBR(v.data) + '</span>' : ''}</h3>
    <ul>${(v.novidades || []).map(n => '<li>' + n + '</li>').join('')}</ul></div>`).join('');

let atualizDispensada = null; try { atualizDispensada = sessionStorage.getItem('rumoaobanco_atualiz_dispensada'); } catch (e) {}
const emAtividade = () => !!app.querySelector('.quiz, .aula');      // no meio de uma aula/questão: o aviso espera
let avisoAtualizPendente = false;
function janelaAtualizacao(pub, manual) {
  if (!manual && (atualizDispensada === pub.numero)) return;         // "Agora não" nesta sessão: só a bolinha e o aviso
  if (!manual && emAtividade()) { avisoAtualizPendente = true; return; }
  avisoAtualizPendente = false;
  if (!ov.hidden && ov.dataset.tipo === 'menu') fecharOverlay();      // veio do menu: fecha o menu e mostra a janela
  const lista = versoesEntre(pub, VERSAO_APP.numero, pub.numero);
  abrirJanela({ icone: '🔄', titulo: 'Atualização disponível', tipo: 'atualizacao',
    corpo: `<p>A versão <b>${pub.numero}</b> já está disponível. Você está na ${VERSAO_APP.numero}.</p>
      ${lista.length ? '<p class="peq" style="margin-bottom:4px">O que muda:</p>' + htmlVersoes(lista) : ''}
      <p class="peq">Seu progresso continua salvo: a atualização só troca os arquivos do app (e antes ainda guarda uma cópia de segurança).</p>`,
    botoes: [
      { txt: 'Agora não', cls: 'sec', acao: () => { atualizDispensada = pub.numero; try { sessionStorage.setItem('rumoaobanco_atualiz_dispensada', pub.numero); } catch (e) {} toast('Tudo bem! Dá para atualizar depois pelo aviso na tela inicial ou em ☰ > Atualizar.'); } },
      { txt: '🔄 Atualizar agora', cls: 'verde', acao: () => atualizarAgora(pub) }
    ] });
}
let ultimaChecagem = 0;
async function checarAtualizacoes(manual) {
  if (!location.protocol.startsWith('http')) {
    if (manual) toast('Esta é a cópia do PC aberta pelo arquivo. A atualização funciona no app instalado pelo endereço do site.');
    return;
  }
  if (!navigator.onLine) { if (manual) toast('📡 Sem internet agora. Conecte e tente de novo. (O app continua funcionando offline.)'); return; }
  ultimaChecagem = Date.now();
  let pub;
  try { pub = await versaoPublicada(); }
  catch (e) { if (manual) toast('📡 Não consegui falar com o site agora. Tente de novo daqui a pouco.'); return; }
  if (cmpVer(pub.numero, VERSAO_APP.numero) <= 0) {
    novaVersao = null; marcarNovidade();
    if (manual) toast('✅ Você já está na versão mais recente (' + VERSAO_APP.numero + ').');
    return;
  }
  novaVersao = pub; marcarNovidade();
  janelaAtualizacao(pub, manual);
}
/* detecção automática: ao abrir, a cada 30 min com o app aberto e ao voltar para o app (no máx. 1 vez a cada 10 min) */
setInterval(() => { if (!document.hidden) checarAtualizacoes(false); }, 30 * 60 * 1000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && Date.now() - ultimaChecagem > 10 * 60 * 1000) checarAtualizacoes(false);
});
async function atualizarAgora(pub) {
  // 1) backup de segurança do progresso (o localStorage NÃO é apagado na atualização; isto é só garantia extra)
  salvar();
  try { localStorage.setItem(KEY_BKP_ATUALIZ, JSON.stringify({ de: VERSAO_APP.numero, para: pub.numero, quando: new Date().toISOString(), progresso: localStorage.getItem(KEY) })); } catch (e) {}
  try { sessionStorage.setItem('rumoaobanco_atualizando_de', VERSAO_APP.numero); } catch (e) {}
  fecharOverlay();
  toast('🔄 Atualizando para a versão ' + pub.numero + '… (seu progresso fica salvo)');
  let recarregou = false;
  const recarregar = () => { if (!recarregou) { recarregou = true; location.reload(); } };
  // 2) o service worker baixa a versão nova em segundo plano e só passa a abri-la quando recebe 'aplicar'
  const aplicar = sw => new Promise(ok => {
    const canal = new MessageChannel(); canal.port1.onmessage = ev => ok(ev.data || {});
    sw.postMessage({ tipo: 'aplicar', versao: pub.numero }, [canal.port2]); setTimeout(() => ok({}), 4000);
  });
  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        try { await reg.update(); } catch (e) {}
        for (let i = 0; i < 28 && !recarregou; i++) {           // espera o service worker da versão nova ficar ativo (até ~14 s)
          if (reg.waiting) reg.waiting.postMessage({ tipo: 'pular' });
          if (reg.active && (await aplicar(reg.active)).ok) { recarregar(); return; }
          await new Promise(r => setTimeout(r, 500));
        }
      }
    } catch (e) {}
  }
  // 3) plano B: se em 15 s o novo service worker não assumir, apaga só os caches do app e recarrega do site
  setTimeout(async () => {
    if (recarregou) return;
    try { const ks = await caches.keys(); await Promise.all(ks.filter(k => k.startsWith('rumo-ao-banco-')).map(k => caches.delete(k))); } catch (e) {}
    recarregar();
  }, 15000);
}
/* ---------- lembrete diário das 18h (push) ---------- */
const LEMBRETE_API = 'https://estudos-lembrete.rumoaobanco.workers.dev';
const VAPID_PUBLICA = 'BBzDxtZFudNONhvC_Um2eimgGo6R8y3bzhPxUMH4D3K6XNfsfXNIbTSHGXKPphIvFZ177p8alhcAOiszhQ_PH4g';
const KEY_LEMBRETE = 'rumoaobanco_lembrete';          // {ativo, perguntado, endpoint, enviado}
const lembreteEstado = () => { try { return JSON.parse(localStorage.getItem(KEY_LEMBRETE) || '{}'); } catch (e) { return {}; } };
const lembreteGuardar = o => { try { localStorage.setItem(KEY_LEMBRETE, JSON.stringify(Object.assign(lembreteEstado(), o))); } catch (e) {} };
const pushSuportado = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window &&
  (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost');
const lembreteLigado = () => lembreteEstado().ativo && pushSuportado() && Notification.permission === 'granted';
function b64ParaBytes(b64) {
  const s = atob(b64.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - b64.length % 4) % 4));
  return Uint8Array.from(s, c => c.charCodeAt(0));
}
async function inscreverAparelho() {
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (sub && sub.options && sub.options.applicationServerKey) {     // se a chave do servidor mudou, refaz a inscrição
    const atual = new Uint8Array(sub.options.applicationServerKey), nova = b64ParaBytes(VAPID_PUBLICA);
    if (atual.length !== nova.length || atual.some((b, i) => b !== nova[i])) { await sub.unsubscribe(); sub = null; }
  }
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ParaBytes(VAPID_PUBLICA) });
  const r = await fetch(LEMBRETE_API + '/inscrever', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ endpoint: sub.endpoint }) });
  if (!r.ok) throw new Error('servidor ' + r.status);
  lembreteGuardar({ ativo: true, perguntado: true, endpoint: sub.endpoint, enviado: hoje() });
}
async function ativarLembrete() {
  if (!pushSuportado()) { toast('Este navegador não aceita as notificações do app. No Android, use o Chrome; no iPhone, instale o app na Tela de Início antes.'); return false; }
  lembreteGuardar({ perguntado: true });
  const perm = await Notification.requestPermission();          // precisa vir de um toque do usuário
  if (perm !== 'granted') {
    toast(perm === 'denied' ? '🔕 As notificações estão bloqueadas para o app. Para liberar: no Chrome, ⋮ > Configurações > Configurações do site > Notificações.' : 'Lembrete não ativado. Dá para ligar depois no menu ☰.');
    return false;
  }
  try {
    await inscreverAparelho();
    toast('🔔 <b>Lembrete das 18h ativado!</b><br>Se a meta do dia ainda não estiver feita, eu te lembro. Se já estiver, vem um parabéns. 😉', true);
    return true;
  } catch (e) {
    toast('📡 Não consegui ativar agora (sem internet?). Tente de novo pelo menu ☰.');
    return false;
  }
}
async function desativarLembrete() {
  try {
    const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription();
    if (sub) {
      fetch(LEMBRETE_API + '/cancelar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ endpoint: sub.endpoint }) }).catch(() => {});
      await sub.unsubscribe();
    }
  } catch (e) {}
  lembreteGuardar({ ativo: false, perguntado: true, endpoint: null });
  toast('🔕 Lembrete das 18h desligado. Dá para religar no menu ☰.');
}
async function testarLembrete() {
  try {
    const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription();
    if (!sub) { toast('Ative o lembrete antes de testar.'); return; }
    const r = await fetch(LEMBRETE_API + '/teste', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ endpoint: sub.endpoint }) });
    const d = await r.json().catch(() => ({}));
    if (r.status === 429) toast('⏳ Espere 1 minuto entre um teste e outro.');
    else if (r.status === 404) { await inscreverAparelho(); toast('Reinscrevi este aparelho. Tente o teste de novo em 1 minuto.'); }
    else if (d.ok) toast('📨 Notificação de teste enviada! Deve chegar em alguns segundos (com o texto de hoje).');
    else toast('Não consegui enviar o teste agora (código ' + (d.status || r.status) + ').');
  } catch (e) { toast('📡 Sem conexão com o servidor do lembrete agora.'); }
}
async function manterLembrete() {                 // ao abrir: renova a inscrição se ela mudou ou se faz 7+ dias
  const st = lembreteEstado();
  if (!st.ativo || !pushSuportado() || Notification.permission !== 'granted' || !navigator.onLine) return;
  try {
    const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription();
    const antigo = !st.enviado || (Date.now() - new Date(st.enviado + 'T12:00:00').getTime()) > 7 * DIA;
    if (!sub || sub.endpoint !== st.endpoint || antigo) await inscreverAparelho();
  } catch (e) {}
}
function avisoLembrete() {                        // para quem já tinha visto o tutorial: convite discreto na tela inicial
  const st = lembreteEstado(), ini = app.querySelector('.boasvindas');
  if (!ini || st.perguntado || st.ativo || !pushSuportado() || document.getElementById('avisoLembrete')) return;
  const d = document.createElement('div');
  d.id = 'avisoLembrete'; d.className = 'aviso-lembrete';
  d.innerHTML = '<span>🔔 <b>Novo:</b> lembrete da meta todo dia às 18h</span><span class="linha"><button class="btn verde" id="alAtivar">Ativar</button><button class="btn sec" id="alNao">Agora não</button></span>';
  ini.parentNode.insertBefore(d, ini.nextSibling);
  document.getElementById('alAtivar').onclick = async () => { d.remove(); await ativarLembrete(); };
  document.getElementById('alNao').onclick = () => { lembreteGuardar({ perguntado: true }); d.remove(); toast('Tudo bem! Fica no menu ☰ se quiser depois.'); };
}

/* Roda ao abrir. Compara a versão que está rodando com a última que este aparelho já viu:
   se mudou (pelo botão Atualizar ou sozinha, em segundo plano), mostra "O que há de novo" com as novidades
   de CADA versão nova, separadas. A janela só fecha quando a pessoa toca em fechar. */
const KEY_VERSAO_VISTA = 'rumoaobanco_versao_vista';
function avisarSeAtualizou(tutorialJaVisto) {
  let tentou = null, vista = null;
  try { tentou = sessionStorage.getItem('rumoaobanco_atualizando_de'); sessionStorage.removeItem('rumoaobanco_atualizando_de'); } catch (e) {}
  try { vista = localStorage.getItem(KEY_VERSAO_VISTA); } catch (e) {}
  // aparelhos que vieram da 1.3 ou anteriores ainda não guardavam a versão vista
  if (!vista) vista = tentou || ((tutorialJaVisto || S.resp > 0) ? '1.3' : VERSAO_APP.numero);
  try { localStorage.setItem(KEY_VERSAO_VISTA, VERSAO_APP.numero); } catch (e) {}
  if (tentou && tentou === VERSAO_APP.numero) {
    toast('Não consegui atualizar agora. Tente ☰ > "Checar atualizações" de novo com uma internet melhor.');
    return;
  }
  if (cmpVer(VERSAO_APP.numero, vista) <= 0) return;
  const lista = versoesEntre(VERSAO_APP, vista, VERSAO_APP.numero);
  if (!lista.length) return;
  abrirJanela({ icone: '✨', titulo: 'O que há de novo', tipo: 'novidades',
    corpo: `<p><b>Atualizado para a versão ${VERSAO_APP.numero}!</b> Seu progresso continua aqui.</p>
      ${lista.length > 1 ? '<p class="peq">Você pulou ' + lista.length + ' versões de uma vez; aqui está o que cada uma trouxe:</p>' : ''}
      ${htmlVersoes(lista)}`,
    botoes: [{ txt: 'Entendi 👍', cls: 'verde' }] });
}
let pedidoInstalar = null;                 // Chrome/Android: guarda o convite para mostrar o botão "Instalar"
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); pedidoInstalar = e;
  const b = document.getElementById('bInstalar'); if (b) b.hidden = false;
});
window.addEventListener('appinstalled', () => { pedidoInstalar = null; toast('📲 App instalado! Procure o ícone "Rumo ao Banco".'); });
function instalar() {
  if (!pedidoInstalar) return;
  pedidoInstalar.prompt();
  pedidoInstalar.userChoice.finally(() => { pedidoInstalar = null; const b = document.getElementById('bInstalar'); if (b) b.hidden = true; });
}

/* ---------- início ---------- */
topo(); pomoTxt(); telaInicio();
let tutMarca = null; try { tutMarca = localStorage.getItem(TUT_KEY); } catch (e) {}
const tutVisto = !!tutMarca;
if (tutMarca !== TUT_VERSAO) abrirTutorial(tutVisto);   // 1ª abertura, ou o tutorial mudou nesta versão: abre mais 1 vez
avisarSeAtualizou(tutVisto);
espelhar();                                          // garante o espelho do progresso para o lembrete
setTimeout(() => checarAtualizacoes(false), 2500);   // checagem silenciosa: só avisa, nunca atualiza sozinho
setTimeout(manterLembrete, 4000);                    // renova a inscrição do lembrete, se ligado
if (S.ultimoDia && S.ultimoDia !== hoje() && S.ultimoDia !== ontem() && S.streak > 1)
  setTimeout(() => toast('Sua sequência zerou, mas tudo bem: hoje é o dia 1 de uma nova. 💜'), 600);
})();
