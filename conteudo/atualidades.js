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
        a: ['foi criado pelo Banco Central e permite transferências instantâneas 24 horas por dia, todos os dias', 'funciona apenas em dias úteis, das 6h às 22h', 'é uma criptomoeda emitida pelo Banco Central', 'só pode ser feito entre contas do mesmo banco', 'exige o número da agência e da conta em todas as operações'], c: 0,
        e: ['Correta.', 'Funciona 24/7, inclusive feriados (há limites noturnos de segurança, mas o serviço não para).', 'Pix é meio de pagamento, não moeda.', 'Funciona entre quaisquer instituições participantes.', 'Basta a chave (ou QR Code); agência/conta é opcional.'] },
      { q: 'Uma pessoa física pode cadastrar, por conta, até quantas chaves Pix?',
        a: ['5', '1', '3', '10', '20'], c: 0,
        e: ['Correta: 5 por conta para pessoa física.', 'Pode ter mais de uma.', 'Não confere.', 'Não confere.', '20 é o limite para pessoa jurídica.'] },
      { q: 'O Mecanismo Especial de Devolução (MED) do Pix serve para:',
        a: ['facilitar a devolução de valores em casos de fraude ou falha operacional', 'devolver o troco em compras no comércio', 'estornar automaticamente qualquer Pix em até 24 horas', 'cobrar tarifas de pessoas jurídicas', 'agendar pagamentos recorrentes'], c: 0,
        e: ['Correta.', 'Isso é o Pix Troco.', 'Não há estorno automático de qualquer Pix.', 'Não tem relação com tarifas.', 'Isso é o Pix Automático/agendado.'] },
      { q: 'No Open Finance, o compartilhamento de dados entre instituições:',
        a: ['depende do consentimento do cliente, que pode revogá-lo', 'é obrigatório para todos os correntistas', 'é decidido pelo Banco Central caso a caso', 'abrange apenas dados de cartão de crédito', 'é vedado para instituições de pagamento'], c: 0,
        e: ['Correta.', 'É voluntário.', 'O BC regula o sistema, mas quem decide é o cliente.', 'Abrange dados cadastrais, transacionais, de crédito, investimentos etc.', 'Instituições de pagamento também participam.'] },
      { q: 'A fintech que realiza operações de empréstimo exclusivamente com recursos próprios é a:',
        a: ['Sociedade de Crédito Direto (SCD)', 'Sociedade de Empréstimo entre Pessoas (SEP)', 'Cooperativa de crédito', 'Sociedade corretora', 'Instituição de pagamento'], c: 0,
        e: ['Correta.', 'A SEP faz a intermediação P2P (dinheiro de investidores para tomadores).', 'Cooperativa não é fintech por definição e capta dos cooperados.', 'Corretora intermedeia títulos.', 'Instituição de pagamento faz pagamentos/contas, não concede crédito com capital próprio como atividade-fim.'] },
      { q: 'A modalidade de fintech que funciona como plataforma "peer-to-peer" (P2P), aproximando credores e devedores, é a:',
        a: ['SEP', 'SCD', 'banco digital múltiplo', 'administradora de consórcio', 'bolsa de valores'], c: 0,
        e: ['Correta: Sociedade de Empréstimo entre Pessoas.', 'SCD usa capital próprio.', 'Não é o caso.', 'Consórcio é outra coisa.', 'Bolsa negocia valores mobiliários.'] },
      { q: 'Sobre os criptoativos no Brasil, é correto afirmar que:',
        a: ['não são moeda de curso legal e não contam com garantia do FGC', 'são emitidos e garantidos pelo Banco Central', 'têm cobertura do FGC até R$ 250 mil', 'são proibidos no país', 'substituíram o real em pagamentos governamentais'], c: 0,
        e: ['Correta.', 'Criptoativos privados não são emitidos pelo BC.', 'Não há garantia do FGC.', 'Não são proibidos; há marco legal (Lei 14.478/2022).', 'Falso.'] },
      { q: 'O Drex é:',
        a: ['um projeto do Banco Central de infraestrutura para o real em formato digital/tokenizado', 'uma criptomoeda privada lançada por bancos', 'o novo nome do Pix', 'um fundo garantidor de criptoativos', 'uma fintech de crédito'], c: 0,
        e: ['Correta.', 'É projeto oficial do BC, não privado.', 'Pix e Drex são coisas diferentes.', 'Não existe essa função.', 'Não.'] },
      { q: 'O Pix Automático foi criado para:',
        a: ['pagamentos recorrentes, como contas de consumo e assinaturas, com autorização prévia do pagador', 'devolver valores em caso de golpe', 'sacar dinheiro no comércio', 'converter reais em criptoativos', 'permitir Pix sem internet'], c: 0,
        e: ['Correta.', 'Isso é o MED.', 'Isso é o Pix Saque.', 'Não.', 'Não.'] },
      { q: 'Um dos principais objetivos do Open Finance é:',
        a: ['aumentar a concorrência e permitir ofertas de produtos mais adequadas ao cliente', 'centralizar todas as contas em um único banco', 'acabar com o sigilo bancário', 'substituir o Pix', 'eliminar as fintechs'], c: 0,
        e: ['Correta.', 'É o oposto: facilita usar várias instituições.', 'O compartilhamento é consentido; o sigilo continua.', 'São iniciativas complementares (o Open Finance permite iniciar Pix por outros apps).', 'Ao contrário, favorece novos entrantes.'] }
    ]
  }
  ]
});
