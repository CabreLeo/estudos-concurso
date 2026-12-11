materia({
  id: 'vendas', nome: 'Vendas, Negociação e Atendimento', icone: '🤝', cor: '#ec4899',
  pesos: { BB: 15, Caixa: 10 },
  resumo: 'No BB: "Vendas e Negociação" (15). Na Caixa: "Atendimento Bancário" (10), com mais normas (CDC, atendimento prioritário, ouvidoria).',
  topicos: [
  {
    id: 'tecnicas', titulo: 'Técnicas de vendas e negociação', min: 5,
    aula: [],   // a aula fica em conteudo/aulas/vendas.js
    questoes: [
      { q: 'Na venda consultiva, a etapa em que o vendedor faz perguntas para identificar as necessidades do cliente é a:',
        a: ['sondagem', 'prospecção', 'pós-venda', 'fechamento', 'pré-abordagem'], c: 0,
        e: ['Correta.', 'Prospecção é encontrar potenciais clientes.', 'Pós-venda é o acompanhamento depois da venda.', 'Fechamento é concretizar.', 'Pré-abordagem é se preparar antes do contato.'] },
      { q: 'No modelo AIDA, a sequência correta é:',
        a: ['Atenção, Interesse, Desejo e Ação', 'Abordagem, Informação, Decisão e Acordo', 'Atendimento, Interesse, Demonstração e Avaliação', 'Ação, Interesse, Desejo e Atenção', 'Análise, Ideia, Desenvolvimento e Ação'], c: 0,
        e: ['Correta.', 'Não.', 'Não.', 'Ordem invertida.', 'Não.'] },
      { q: 'Um cliente que tem cartão de crédito básico recebe oferta para migrar para um cartão de categoria superior. Essa prática é:',
        a: ['up-selling', 'cross-selling', 'venda casada', 'telemarketing passivo', 'downsizing'], c: 0,
        e: ['Correta: versão superior do mesmo produto.', 'Cross-selling é produto complementar diferente.', 'Venda casada é condicionar um produto a outro (proibida).', 'Não.', 'Não.'] },
      { q: 'No método de negociação de Harvard, recomenda-se:',
        a: ['concentrar-se nos interesses, e não nas posições', 'manter-se firme na posição inicial a qualquer custo', 'tratar a pessoa e o problema como uma coisa só', 'evitar critérios objetivos', 'buscar vantagem para apenas um lado'], c: 0,
        e: ['Correta.', 'Isso é barganha posicional, criticada pelo método.', 'O método manda SEPARAR as pessoas do problema.', 'Recomenda critérios objetivos.', 'O foco é ganho mútuo.'] },
      { q: 'BATNA (ou MAPAN) significa:',
        a: ['a melhor alternativa disponível caso o acordo não seja fechado', 'o preço máximo que o comprador aceita', 'o primeiro valor oferecido na negociação', 'uma técnica de fechamento agressivo', 'o contrato final assinado'], c: 0,
        e: ['Correta: Best Alternative To a Negotiated Agreement.', 'Isso é o preço de reserva.', 'Isso é a âncora.', 'Não.', 'Não.'] },
      { q: 'No SPIN Selling, a pergunta "Como essa falta de reserva de emergência afeta seus planos para o próximo ano?" é do tipo:',
        a: ['Implicação', 'Situação', 'Problema', 'Necessidade de solução', 'Fechamento'], c: 0,
        e: ['Correta: explora as consequências do problema.', 'Situação levanta fatos ("Você tem reserva?").', 'Problema identifica a dificuldade ("Você sente falta de uma reserva?").', 'Necessidade de solução leva o cliente a ver o valor da solução ("Ajudaria ter…?").', 'Não faz parte do SPIN.'] },
      { q: 'O marketing de relacionamento tem como foco principal:',
        a: ['construir relações de longo prazo, fidelizando o cliente', 'realizar o maior número de vendas pontuais', 'reduzir o atendimento personalizado', 'concorrer apenas por preço', 'atrair só clientes novos'], c: 0,
        e: ['Correta.', 'Foco é relação, não transação.', 'É o contrário.', 'Não.', 'Reter clientes é central.'] },
      { q: 'Diante da objeção "Está muito caro", a melhor conduta do vendedor é:',
        a: ['ouvir, entender o motivo e mostrar o valor/benefício em relação ao custo', 'encerrar o atendimento', 'oferecer desconto imediato sem entender a objeção', 'insistir até o cliente aceitar', 'dizer que o cliente está errado'], c: 0,
        e: ['Correta.', 'Objeção é oportunidade, não fim.', 'Desconto precipitado reduz margem e não trata a causa.', 'Pressionar é antiético e afasta o cliente.', 'Confrontar prejudica a relação.'] },
      { q: 'O CRM (Customer Relationship Management) é utilizado para:',
        a: ['reunir informações do cliente e personalizar o relacionamento e as ofertas', 'controlar o estoque de cédulas', 'calcular impostos', 'fazer a contabilidade do banco', 'substituir todos os atendentes'], c: 0,
        e: ['Correta.', 'Não.', 'Não.', 'Não.', 'Não.'] },
      { q: 'Valor percebido pelo cliente pode ser entendido como:',
        a: ['a relação entre os benefícios percebidos e os custos (financeiros, de tempo e esforço) para obtê-los', 'apenas o preço do produto', 'o custo de produção do serviço', 'o lucro do banco', 'o valor da tarifa mensal'], c: 0,
        e: ['Correta.', 'Preço é só um dos custos.', 'Não é a visão do cliente.', 'Não.', 'Não.'] }
    ]
  },
  {
    id: 'atendimento', titulo: 'Atendimento: CDC, prioridade e ouvidoria', min: 5,
    aula: [],   // a aula fica em conteudo/aulas/vendas.js
    questoes: [
      { q: 'Condicionar a concessão de um empréstimo à contratação de um seguro do próprio banco é:',
        a: ['venda casada, prática abusiva proibida pelo CDC', 'cross-selling permitido', 'up-selling', 'prática recomendada de fidelização', 'permitido, se o seguro for barato'], c: 0,
        e: ['Correta (art. 39, I, do CDC).', 'Cross-selling é OFERECER o produto complementar, sem obrigar.', 'Não.', 'É abusiva.', 'O preço não muda a ilegalidade.'] },
      { q: 'O direito de arrependimento previsto no CDC, para contratações fora do estabelecimento, pode ser exercido em até:',
        a: ['7 dias', '15 dias', '30 dias', '48 horas', '90 dias'], c: 0,
        e: ['Correta (art. 49).', 'Não.', '30 dias é prazo para reclamar de vício em produto não durável.', 'Não.', '90 dias é prazo para vício em produto durável.'] },
      { q: 'Segundo a Lei 10.048/2000, têm atendimento prioritário, entre outros:',
        a: ['pessoas com deficiência, idosos com 60 anos ou mais, gestantes, lactantes e pessoas com crianças de colo', 'apenas idosos com mais de 80 anos', 'apenas clientes de alta renda', 'todos os clientes com conta há mais de 10 anos', 'somente servidores públicos'], c: 0,
        e: ['Correta (a lei também inclui obesos).', 'A partir de 60 anos; os 80+ têm prioridade especial.', 'Não.', 'Não.', 'Não.'] },
      { q: 'Segundo o Estatuto da Pessoa Idosa, a prioridade especial, à frente dos demais idosos, é assegurada aos maiores de:',
        a: ['80 anos', '65 anos', '70 anos', '75 anos', '90 anos'], c: 0,
        e: ['Correta.', 'Não.', 'Não.', 'Não.', 'Não.'] },
      { q: 'Quanto à ouvidoria das instituições financeiras, é correto afirmar que:',
        a: ['atua como última instância de atendimento dentro da instituição, com prazo de resposta de até 10 dias úteis', 'deve ser procurada antes do SAC', 'pode cobrar pelo atendimento', 'responde em até 30 dias corridos', 'só atende pessoas jurídicas'], c: 0,
        e: ['Correta (Res. CMN 4.860/2020).', 'Primeiro o atendimento primário/SAC.', 'É gratuita.', 'O prazo é de 10 dias úteis.', 'Atende todos os clientes e usuários.'] },
      { q: 'O Código de Defesa do Consumidor aplica-se às instituições financeiras?',
        a: ['Sim, conforme entendimento consolidado na Súmula 297 do STJ', 'Não, bancos seguem apenas as normas do Banco Central', 'Só a bancos públicos', 'Só a operações de cartão de crédito', 'Só a clientes pessoa jurídica'], c: 0,
        e: ['Correta.', 'Aplica-se o CDC, além das normas do CMN/BC.', 'Vale para todos.', 'Vale para os serviços bancários em geral.', 'Vale para consumidores (em regra, PF).'] },
      { q: 'Um cliente com transtorno do espectro autista (TEA) chega à agência. Ele:',
        a: ['tem direito a atendimento prioritário, pois a lei o equipara à pessoa com deficiência', 'só tem prioridade se tiver mais de 60 anos', 'não tem direito a prioridade', 'deve agendar horário especial obrigatoriamente', 'só pode ser atendido por telefone'], c: 0,
        e: ['Correta (Lei 12.764/2012).', 'A idade não importa.', 'Tem direito.', 'Não há essa obrigação.', 'Não.'] },
      { q: 'Antes de recomendar um investimento, o funcionário deve verificar se o produto é adequado ao perfil do cliente. Esse processo é chamado de:',
        a: ['suitability (análise de perfil do investidor)', 'compliance', 'cross-selling', 'benchmarking', 'rating'], c: 0,
        e: ['Correta.', 'Compliance é conformidade com normas em geral.', 'Venda complementar.', 'Comparação com referências de mercado.', 'Classificação de risco de crédito.'] },
      { q: 'É exemplo de conduta adequada no atendimento bancário:',
        a: ['informar de forma clara as taxas, tarifas e o custo efetivo total antes da contratação', 'omitir as tarifas para facilitar a venda', 'oferecer o produto mais caro a todos', 'usar termos técnicos para impressionar', 'prometer rentabilidade garantida em ações'], c: 0,
        e: ['Correta: dever de informação (CDC e normas do CMN).', 'Fere o dever de informação.', 'Fere a adequação ao perfil.', 'Prejudica a compreensão.', 'Renda variável não tem rentabilidade garantida.'] },
      { q: 'Se a reclamação não for resolvida nem pela ouvidoria do banco, o cliente pode recorrer, por exemplo:',
        a: ['ao Banco Central (registro de reclamação), ao Procon ou ao consumidor.gov.br', 'somente ao gerente da agência', 'à CVM, em qualquer caso', 'à Receita Federal', 'não há outra alternativa'], c: 0,
        e: ['Correta.', 'O gerente é o atendimento primário.', 'A CVM trata de mercado de valores mobiliários.', 'Não.', 'Há várias alternativas, inclusive judiciais.'] }
    ]
  }
  ]
});
