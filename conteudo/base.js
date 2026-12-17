/*
  BASE DO CONTEÚDO – como ampliar
  ---------------------------------
  Cada matéria fica num arquivo desta pasta e chama materia({...}).
  Para criar uma matéria nova: copie um arquivo, troque o id e inclua o <script> no index.html.
  Para criar um tópico novo: acrescente um objeto na lista "topicos" da matéria.

  Formato de um tópico:
  {
    id: 'crase',                 // único dentro da matéria (NÃO mude depois: o progresso salvo usa o id)
    titulo: 'Crase sem medo',
    min: 4,                      // duração estimada da micro-aula
    aula: [                      // cada item é um "cartão" da aula
      '<h3>Título</h3><p>texto em HTML</p>',
      { check: 'Pergunta rápida?', ops: ['op 1', 'op 2'], c: 0, exp: 'explicação' }
    ],
    questoes: [
      { q: 'enunciado', a: ['A', 'B', 'C', 'D', 'E'], c: 2,           // c = índice da correta (0 = A)
        e: ['por que A', 'por que B', 'por que C', 'por que D', 'por que E'] }
    ]
  }
  Classes úteis nos cartões: <div class="macete">, <div class="ex">, <span class="dest">, <span class="ok">, <span class="no">.
  As questões NÃO devem ter "todas as anteriores": a ordem das alternativas é embaralhada.
  Para não perder o progresso, nunca mude a ORDEM das questões já existentes: acrescente as novas no fim.
*/
/*
  AULAS (desde a v2): ficam em conteudo/aulas/<matéria>.js, separadas das questões:
    aula('portugues', 'crase', 8, [ cartões... ]);   // matéria, tópico, minutos, cartões
  Cartão "check" (pergunta rápida no meio da aula) – pode haver vários por aula.
  Boa prática: um cartão = uma ideia; terminar com "Pegadinhas da banca" e "Resumo".
*/
window.CONTEUDO = { materias: [] };
window.SIMULADOS = [];          // provas reais: conteudo/simulados/<id>.js (gerados por script, com crédito à banca)
const SIMULADOS = window.SIMULADOS;
function materia(m) { window.CONTEUDO.materias.push(m); }
function aula(mid, tid, min, cartoes) {
  const m = window.CONTEUDO.materias.find(x => x.id === mid);
  const t = m && m.topicos.find(x => x.id === tid);
  if (!t) { console.warn('aula sem tópico:', mid, tid); return; }
  t.min = min; t.aula = cartoes;
}
