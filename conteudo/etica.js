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
        a: ['ocultação (estratificação)', 'colocação (introdução)', 'integração (reinserção)', 'conversão (troca de moeda)', 'arrecadação (captação)'], c: 0,
        e: ['Correta.', 'Colocação é a entrada no sistema.', 'Integração é o retorno à economia formal.', 'Não é uma das fases clássicas.', 'Não.'] },
      { q: 'Ao identificar uma operação suspeita de lavagem de dinheiro, o funcionário do banco deve:',
        a: ['comunicar pelos canais internos para que a instituição informe o COAF, sem avisar o cliente', 'avisar o cliente de que a operação será comunicada ao COAF, para que ele possa se explicar', 'recusar-se a atender o cliente e chamar a polícia imediatamente, sem registrar a operação', 'não fazer nada, pois qualquer comunicação da operação quebraria o sigilo bancário do cliente', 'comunicar diretamente à imprensa, para dar transparência ao caso e alertar outros bancos'], c: 0,
        e: ['Correta.', 'É proibido alertar o cliente.', 'O procedimento é a comunicação, não a ação por conta própria.', 'Comunicar indícios de crime às autoridades não é quebra de sigilo (LC 105/2001).', 'Ilegal: quebra o sigilo e prejudica a investigação.'] },
      { q: 'Segundo a LC 105/2001, NÃO constitui violação do sigilo bancário:',
        a: ['a revelação de informações sigilosas com o consentimento expresso dos interessados', 'informar o saldo de um cliente a um parente dele que chegou à agência sem procuração', 'divulgar os extratos de clientes em público, desde que sem o nome completo deles', 'contar a um amigo de confiança as compras feitas no cartão por um cliente famoso', 'passar dados do cliente a empresas parceiras de marketing sem a autorização dele'], c: 0,
        e: ['Correta.', 'Viola o sigilo: sem consentimento ou procuração, o parente não tem acesso.', 'Viola: o extrato continua identificável e sigiloso.', 'Viola o sigilo, seja o cliente famoso ou não.', 'Viola o sigilo e a LGPD.'] },
      { q: 'De acordo com a LGPD, é exemplo de dado pessoal sensível:',
        a: ['dado biométrico (como a impressão digital)', 'nome completo (como consta no RG)', 'endereço de e-mail pessoal do cliente', 'número da conta corrente e da agência', 'profissão e renda mensal declarada'], c: 0,
        e: ['Correta.', 'É dado pessoal, mas não sensível.', 'Pessoal, não sensível.', 'Pessoal (e protegido por sigilo), mas não está na lista de sensíveis.', 'Pessoal, não sensível.'] },
      { q: 'Na LGPD, a quem compete decidir sobre o tratamento de dados pessoais?',
        a: ['ao controlador', 'ao operador', 'ao encarregado', 'ao titular', 'à ANPD'], c: 0,
        e: ['Correta.', 'O operador trata em nome do controlador.', 'O encarregado é o canal de comunicação.', 'O titular é a pessoa a quem os dados se referem.', 'A ANPD fiscaliza.'] },
      { q: 'Sobre o consentimento na LGPD, é correto afirmar que:',
        a: ['é uma das bases legais para o tratamento de dados, mas não a única', 'é a única base legal admitida para qualquer tratamento de dados', 'não pode ser revogado depois de dado, para dar segurança ao controlador', 'é dispensável em qualquer situação, bastando o legítimo interesse', 'só vale se dado verbalmente e gravado pela central de atendimento'], c: 0,
        e: ['Correta: há outras, como cumprimento de obrigação legal e execução de contrato.', 'Há dez bases legais.', 'O titular pode revogar.', 'Não: quando é a base usada, é necessário.', 'Deve ser livre, informado e inequívoco; não precisa ser verbal.'] },
      { q: 'A Lei 12.846/2013 (Lei Anticorrupção) prevê a responsabilização:',
        a: ['objetiva de pessoas jurídicas por atos lesivos à administração pública', 'subjetiva dos servidores públicos que causarem dano à administração', 'exclusivamente criminal das pessoas físicas que praticarem corrupção', 'dos bancos por lavagem de dinheiro vindo de crimes contra o governo', 'de clientes inadimplentes com dívidas junto a bancos públicos'], c: 0,
        e: ['Correta: responsabilidade civil e administrativa, objetiva, das empresas.', 'O foco são as pessoas jurídicas.', 'Não é lei penal de pessoa física.', 'Lavagem é a Lei 9.613/1998.', 'Não.'] }
    ]
  }
  ]
});
