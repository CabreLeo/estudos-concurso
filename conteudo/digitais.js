materia({
  id: 'digitais', nome: 'Comportamentos Digitais e Ágil', icone: '🚀', cor: '#8b5cf6',
  pesos: { BB: 0, Caixa: 5 },
  resumo: 'Na Caixa: "Conhecimentos e Comportamentos Digitais" (5). Métodos ágeis, Scrum, design thinking, mindset de crescimento, OKR.',
  topicos: [
  {
    id: 'agil', titulo: 'Ágil, Scrum e design thinking', min: 5,
    aula: [],   // a aula fica em conteudo/aulas/digitais.js
    questoes: [
      { q: 'Segundo o Manifesto Ágil, valoriza-se mais:',
        a: ['responder a mudanças do que seguir um plano', 'documentação abrangente do que software em funcionamento', 'processos e ferramentas do que indivíduos e interações', 'negociação de contratos do que colaboração com o cliente', 'seguir um plano do que responder a mudanças'], c: 0,
        e: ['Correta.', 'Invertido.', 'Invertido.', 'Invertido.', 'Invertido.'] },
      { q: 'No Scrum, a Daily Scrum tem duração máxima de:',
        a: ['15 minutos', '1 hora', '30 minutos', '4 horas', '1 dia'], c: 0,
        e: ['Correta.', 'Não.', 'Não.', 'Não.', 'Não.'] },
      { q: 'O papel do Scrum responsável por facilitar o processo e ajudar a remover impedimentos é o:',
        a: ['Scrum Master', 'Product Owner', 'cliente', 'gerente de projeto', 'patrocinador'], c: 0,
        e: ['Correta.', 'O PO cuida do valor e do backlog.', 'Não é papel do Scrum.', 'O Scrum não tem esse papel.', 'Não é papel do Scrum.'] },
      { q: 'No Scrum, a Sprint tem duração de:',
        a: ['até um mês', 'exatamente seis meses', 'um ano', 'duração livre, sem limite', 'apenas um dia'], c: 0,
        e: ['Correta (normalmente 1 a 4 semanas).', 'Não.', 'Não.', 'Há limite: um mês.', 'Não.'] },
      { q: 'A primeira etapa do design thinking, em que se busca entender profundamente o usuário, é a:',
        a: ['empatia (imersão)', 'prototipação', 'teste', 'ideação', 'implementação'], c: 0,
        e: ['Correta.', 'Vem depois.', 'É uma das últimas.', 'Vem depois da definição do problema.', 'Não é etapa clássica.'] },
      { q: 'O mindset de crescimento, segundo Carol Dweck, é a crença de que:',
        a: ['as habilidades podem ser desenvolvidas com esforço, prática e aprendizado', 'o talento é inato e fixo, então cada um deve focar no que já faz bem', 'errar deve ser evitado a qualquer custo, pois revela falta de capacidade', 'só pessoas naturalmente inteligentes conseguem aprender coisas complexas', 'o feedback deve ser evitado, pois atrapalha a confiança de quem é avaliado'], c: 0,
        e: ['Correta.', 'Isso é o mindset fixo.', 'No mindset de crescimento o erro é aprendizado.', 'Não.', 'Feedback é visto como oportunidade.'] },
      { q: 'Na metodologia OKR, os Key Results devem ser:',
        a: ['mensuráveis', 'vagos e inspiradores', 'iguais ao objetivo', 'secretos', 'definidos só ao fim do ano'], c: 0,
        e: ['Correta: medem o avanço rumo ao objetivo.', 'Isso caracteriza o Objetivo, não os KRs.', 'Não.', 'OKRs costumam ser transparentes.', 'São definidos no início do ciclo.'] },
      { q: 'Na Sprint Retrospective, o time Scrum:',
        a: ['analisa como foi a sprint e planeja melhorias no próprio modo de trabalhar', 'apresenta o incremento aos stakeholders e coleta feedback sobre o produto', 'define o objetivo e seleciona os itens do backlog para a próxima sprint', 'faz a reunião diária de 15 minutos para acompanhar o progresso do time', 'negocia com o cliente o contrato e o escopo fechado do projeto'], c: 0,
        e: ['Correta.', 'Isso é a Sprint Review.', 'Isso é a Sprint Planning.', 'Isso é a Daily.', 'Não.'] }
    ]
  }
  ]
});
