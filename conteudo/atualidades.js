materia({
  id: 'atualidades', nome: 'Atualidades do Mercado Financeiro', icone: '📰', cor: '#06b6d4',
  pesos: { BB: 5, Caixa: 0 },
  resumo: 'No BB é matéria própria; na Caixa esses temas (Pix, Open Finance, fintechs, criptoativos) entram em Conhecimentos Bancários. Acompanhe as notícias do Banco Central.',
  topicos: [
  {
    id: 'pix', titulo: 'Pix, Open Finance, fintechs e criptoativos', min: 5,
    aula: [],   // a aula fica em conteudo/aulas/atualidades.js
    questoes: [
      { q: 'Sobre o Pix, é correto afirmar que:',
        a: ['foi criado pelo Banco Central e permite transferências instantâneas a qualquer hora, todos os dias', 'foi criado pela Febraban e funciona apenas em dias úteis, das 6h às 22h, como a TED', 'é uma criptomoeda emitida pelo Banco Central, com registro das operações em blockchain', 'só pode ser feito entre contas do mesmo banco, por isso não tem custo para o cliente', 'exige o número da agência e da conta do recebedor em todas as operações realizadas'], c: 0,
        e: ['Correta.', 'Foi criado pelo Banco Central e funciona 24/7, inclusive feriados (há limites noturnos de segurança, mas o serviço não para).', 'Pix é meio de pagamento, não moeda.', 'Funciona entre quaisquer instituições participantes.', 'Basta a chave (ou QR Code); agência/conta é opcional.'] },
      { q: 'Uma pessoa física pode cadastrar, por conta, até quantas chaves Pix?',
        a: ['5', '1', '3', '10', '20'], c: 0,
        e: ['Correta: 5 por conta para pessoa física.', 'Pode ter mais de uma.', 'Não confere.', 'Não confere.', '20 é o limite para pessoa jurídica.'] },
      { q: 'O Mecanismo Especial de Devolução (MED) do Pix serve para:',
        a: ['facilitar a devolução de valores em casos de fraude ou de falha operacional', 'permitir que o cliente receba troco em dinheiro ao pagar compras no comércio', 'estornar automaticamente qualquer Pix em até 24 horas, sem análise da instituição', 'definir as tarifas que as pessoas jurídicas pagam para receber transferências', 'agendar pagamentos recorrentes, como contas de consumo e assinaturas mensais'], c: 0,
        e: ['Correta.', 'Isso é o Pix Troco.', 'Não há estorno automático de qualquer Pix.', 'Não tem relação com tarifas.', 'Isso é o Pix Automático/agendado.'] },
      { q: 'No Open Finance, o compartilhamento de dados entre instituições:',
        a: ['depende do consentimento do cliente, que pode revogá-lo', 'é obrigatório para todos os correntistas a partir da abertura da conta', 'é decidido pelo Banco Central, que analisa cada pedido caso a caso', 'abrange apenas os dados de cartão de crédito e de cheque especial', 'é vedado para instituições de pagamento e para cooperativas de crédito'], c: 0,
        e: ['Correta.', 'É voluntário.', 'O BC regula o sistema, mas quem decide é o cliente.', 'Abrange dados cadastrais, transacionais, de crédito, investimentos etc.', 'Instituições de pagamento também participam.'] },
      { q: 'A fintech que realiza operações de empréstimo exclusivamente com recursos próprios é a:',
        a: ['Sociedade de Crédito Direto (SCD)', 'Sociedade de Empréstimo entre Pessoas (SEP)', 'Cooperativa de crédito', 'Sociedade corretora', 'Instituição de pagamento'], c: 0,
        e: ['Correta.', 'A SEP faz a intermediação P2P (dinheiro de investidores para tomadores).', 'Cooperativa não é fintech por definição e capta dos cooperados.', 'Corretora intermedeia títulos.', 'Instituição de pagamento faz pagamentos/contas, não concede crédito com capital próprio como atividade-fim.'] },
      { q: 'A modalidade de fintech que funciona como plataforma "peer-to-peer" (P2P), aproximando credores e devedores, é a:',
        a: ['SEP', 'SCD', 'banco digital múltiplo', 'administradora de consórcio', 'bolsa de valores'], c: 0,
        e: ['Correta: Sociedade de Empréstimo entre Pessoas.', 'SCD usa capital próprio.', 'Não é o caso.', 'Consórcio é outra coisa.', 'Bolsa negocia valores mobiliários.'] },
      { q: 'Sobre os criptoativos no Brasil, é correto afirmar que:',
        a: ['não são moeda de curso legal e não contam com garantia do FGC', 'são emitidos e garantidos pelo Banco Central, como o próprio real', 'têm cobertura do FGC até R$ 250 mil por CPF, como a poupança', 'são proibidos no país desde a aprovação do marco legal de 2022', 'já substituíram o real em parte dos pagamentos feitos pelo governo'], c: 0,
        e: ['Correta.', 'Criptoativos privados não são emitidos pelo BC.', 'Não há garantia do FGC.', 'Não são proibidos; há marco legal (Lei 14.478/2022).', 'Falso.'] },
      { q: 'O Drex é:',
        a: ['um projeto do Banco Central de plataforma para o real em formato digital', 'uma criptomoeda privada lançada em conjunto pelos maiores bancos do país', 'o novo nome do Pix, adotado depois da criação do Pix Automático', 'um fundo garantidor que protege investidores em criptoativos até R$ 250 mil', 'uma fintech de crédito criada pelo Banco Central para pequenos negócios'], c: 0,
        e: ['Correta.', 'É projeto oficial do BC, não privado.', 'Pix e Drex são coisas diferentes.', 'Não existe essa função.', 'Não.'] },
      { q: 'O Pix Automático foi criado para:',
        a: ['pagamentos recorrentes, como contas e assinaturas, com autorização prévia do pagador', 'devolver valores ao pagador em caso de golpe, depois da análise da instituição', 'permitir que o cliente saque dinheiro em espécie nos caixas de lojas e mercados', 'converter automaticamente o saldo em reais para criptoativos escolhidos', 'permitir fazer Pix mesmo sem conexão com a internet, por mensagem de texto'], c: 0,
        e: ['Correta.', 'Isso é o MED.', 'Isso é o Pix Saque.', 'Não.', 'Não.'] },
      { q: 'Um dos principais objetivos do Open Finance é:',
        a: ['aumentar a concorrência e permitir ofertas mais adequadas ao cliente', 'centralizar todas as contas de cada cliente em um único banco escolhido por ele', 'acabar com o sigilo bancário, tornando públicos os dados das operações', 'substituir o Pix por um sistema de pagamentos mais moderno e integrado', 'reduzir o número de fintechs, concentrando o mercado nos grandes bancos'], c: 0,
        e: ['Correta.', 'É o oposto: facilita usar várias instituições.', 'O compartilhamento é consentido; o sigilo continua.', 'São iniciativas complementares (o Open Finance permite iniciar Pix por outros apps).', 'Ao contrário, favorece novos entrantes.'] }
    ]
  }
  ]
});
