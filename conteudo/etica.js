materia({
  id: 'etica', nome: 'Ética, Compliance e LGPD', icone: '⚖️', cor: '#64748b',
  pesos: { BB: 0, Caixa: 5 },
  resumo: 'Na Caixa: "Comportamentos éticos e compliance" (5). Lavagem de dinheiro, sigilo bancário, LGPD e anticorrupção. No BB, lavagem de dinheiro costuma aparecer em Conhecimentos Bancários.',
  topicos: [
  {
    id: 'pld_lgpd', titulo: 'Lavagem de dinheiro, sigilo e LGPD', min: 5,
    aula: [],   // a aula fica em conteudo/aulas/etica.js
    questoes: [
      { q: 'As três fases clássicas da lavagem de dinheiro são, na ordem:',
        a: ['colocação, ocultação e integração', 'ocultação, colocação e integração', 'integração, ocultação e colocação', 'captação, aplicação e resgate', 'depósito, transferência e saque'], c: 0,
        e: ['Correta.', 'Ordem errada.', 'Ordem invertida.', 'Não são as fases.', 'Não.'] },
      { q: 'A fase da lavagem em que o criminoso faz várias transações para dificultar o rastreamento da origem dos recursos é a:',
        a: ['ocultação (estratificação)', 'colocação', 'integração', 'conversão', 'arrecadação'], c: 0,
        e: ['Correta.', 'Colocação é a entrada no sistema.', 'Integração é o retorno à economia formal.', 'Não é uma das fases clássicas.', 'Não.'] },
      { q: 'Ao identificar uma operação suspeita de lavagem de dinheiro, o funcionário do banco deve:',
        a: ['comunicar pelos canais internos para que a instituição informe o COAF, sem dar ciência ao cliente', 'avisar o cliente de que ele está sendo investigado', 'recusar-se a atender o cliente e chamar a polícia na hora', 'ignorar, pois quebraria o sigilo bancário', 'publicar o caso nas redes sociais'], c: 0,
        e: ['Correta.', 'É proibido alertar o cliente.', 'O procedimento é a comunicação, não a ação por conta própria.', 'Comunicar indícios de crime às autoridades não é quebra de sigilo (LC 105/2001).', 'Absurdo e ilegal.'] },
      { q: 'Segundo a LC 105/2001, NÃO constitui violação do sigilo bancário:',
        a: ['a revelação de informações sigilosas com o consentimento expresso dos interessados', 'contar o saldo de um cliente a um vizinho dele', 'divulgar extratos em público', 'informar a um amigo as compras de um cliente', 'passar dados do cliente a empresas de marketing sem autorização'], c: 0,
        e: ['Correta.', 'Viola o sigilo.', 'Viola.', 'Viola.', 'Viola o sigilo e a LGPD.'] },
      { q: 'De acordo com a LGPD, é exemplo de dado pessoal sensível:',
        a: ['dado biométrico (como a impressão digital)', 'nome completo', 'endereço de e-mail', 'número da conta corrente', 'profissão'], c: 0,
        e: ['Correta.', 'É dado pessoal, mas não sensível.', 'Pessoal, não sensível.', 'Pessoal (e protegido por sigilo), mas não está na lista de sensíveis.', 'Pessoal, não sensível.'] },
      { q: 'Na LGPD, a quem compete decidir sobre o tratamento de dados pessoais?',
        a: ['ao controlador', 'ao operador', 'ao encarregado', 'ao titular', 'à ANPD'], c: 0,
        e: ['Correta.', 'O operador trata em nome do controlador.', 'O encarregado é o canal de comunicação.', 'O titular é a pessoa a quem os dados se referem.', 'A ANPD fiscaliza.'] },
      { q: 'Sobre o consentimento na LGPD, é correto afirmar que:',
        a: ['é uma das bases legais para o tratamento de dados, mas não a única', 'é a única base legal admitida', 'não pode ser revogado', 'é dispensável em qualquer situação', 'só vale se dado verbalmente'], c: 0,
        e: ['Correta: há outras, como cumprimento de obrigação legal e execução de contrato.', 'Há dez bases legais.', 'O titular pode revogar.', 'Não: quando é a base usada, é necessário.', 'Deve ser livre, informado e inequívoco; não precisa ser verbal.'] },
      { q: 'A Lei 12.846/2013 (Lei Anticorrupção) prevê a responsabilização:',
        a: ['objetiva de pessoas jurídicas por atos lesivos à administração pública', 'apenas de servidores públicos', 'apenas criminal de pessoas físicas', 'de bancos por lavagem de dinheiro', 'de clientes inadimplentes'], c: 0,
        e: ['Correta: responsabilidade civil e administrativa, objetiva, das empresas.', 'O foco são as pessoas jurídicas.', 'Não é lei penal de pessoa física.', 'Lavagem é a Lei 9.613/1998.', 'Não.'] }
    ]
  }
  ]
});
