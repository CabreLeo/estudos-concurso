materia({
  id: 'bancarios', nome: 'Conhecimentos Bancários', icone: '🏛️', cor: '#22c55e',
  pesos: { BB: 10, Caixa: 15 },
  resumo: 'Sistema Financeiro Nacional, produtos e serviços bancários, garantias e política monetária. Na Caixa é a matéria de maior peso.',
  topicos: [
  {
    id: 'sfn', titulo: 'Sistema Financeiro Nacional: quem manda em quem', min: 5,
    aula: [],   // a aula fica em conteudo/aulas/bancarios.js
    questoes: [
      { q: 'O órgão máximo do Sistema Financeiro Nacional, de caráter exclusivamente normativo, é o(a):',
        a: ['Conselho Monetário Nacional', 'Banco Central do Brasil', 'Comissão de Valores Mobiliários', 'Comitê de Política Monetária', 'Federação Brasileira de Bancos'], c: 0,
        e: ['Correta: o CMN é o órgão normativo máximo.', 'O BC é supervisor/executor, não o órgão máximo.', 'A CVM é supervisora do mercado de capitais.', 'O Copom pertence ao BC e define a Selic.', 'A Febraban é uma associação privada, não integra o SFN como órgão.'] },
      { q: 'Compõem o Conselho Monetário Nacional:',
        a: ['Ministro da Fazenda, Ministro do Planejamento e Presidente do Banco Central', 'Presidente da República, Ministro da Fazenda e Presidente do Banco Central', 'Presidente do Banco Central, Presidente da CVM e Ministro da Fazenda', 'Ministro da Fazenda, Presidente do BNDES e Presidente da Caixa Econômica', 'Presidente e diretores do Banco Central, reunidos em colegiado'], c: 0,
        e: ['Correta: são três membros (o do Planejamento é o Ministro do Planejamento e Orçamento); o Ministro da Fazenda preside.', 'O Presidente da República não integra o CMN.', 'A CVM não faz parte do CMN.', 'BNDES e Caixa são operadores, não normatizam.', 'Presidente e diretores do BC formam o Copom, e não o CMN.'] },
      { q: 'A competência para EMITIR papel-moeda e moeda metálica pertence ao(à):',
        a: ['Banco Central do Brasil', 'Casa da Moeda do Brasil', 'Conselho Monetário Nacional', 'Tesouro Nacional', 'Banco do Brasil'], c: 0,
        e: ['Correta: emissão é competência exclusiva do BC.', 'A Casa da Moeda fabrica, mas não emite.', 'O CMN autoriza/regula, mas quem emite é o BC.', 'O Tesouro emite títulos públicos, não moeda.', 'O BB é um banco operador.'] },
      { q: 'A fiscalização do mercado de valores mobiliários (ações, debêntures, fundos de investimento) cabe à:',
        a: ['CVM', 'Susep', 'Previc', 'CMN', 'B3'], c: 0,
        e: ['Correta.', 'A Susep fiscaliza seguros, previdência aberta e capitalização.', 'A Previc fiscaliza os fundos de pensão (previdência fechada).', 'O CMN normatiza; não fiscaliza diretamente.', 'A B3 é a bolsa (operadora), não o órgão fiscalizador.'] },
      { q: 'A meta para a taxa Selic é definida pelo(a):',
        a: ['Copom', 'CMN', 'Tesouro Nacional', 'Congresso Nacional', 'CVM'], c: 0,
        e: ['Correta: o Comitê de Política Monetária do BC define a meta da Selic.', 'O CMN define a META DE INFLAÇÃO, não a Selic.', 'O Tesouro administra a dívida pública.', 'O Congresso não define juros.', 'A CVM fiscaliza o mercado de capitais.'] },
      { q: 'Os fundos de pensão (entidades fechadas de previdência complementar) são supervisionados pela:',
        a: ['Previc', 'Susep', 'CVM', 'ANS', 'Receita Federal'], c: 0,
        e: ['Correta: Previc, sob normas do CNPC.', 'Susep cuida da previdência ABERTA (PGBL, VGBL) e seguros.', 'CVM cuida de valores mobiliários.', 'ANS regula planos de saúde (fora do SFN).', 'Não é atribuição da Receita.'] },
      { q: 'A instituição financeira que tem como característica captar depósitos à vista, criando a chamada moeda escritural, é o(a):',
        a: ['banco comercial', 'banco de investimento', 'sociedade corretora', 'agência de fomento', 'sociedade de crédito imobiliário'], c: 0,
        e: ['Correta: o depósito à vista (conta corrente) é típico do banco comercial (e da carteira comercial dos múltiplos).', 'Banco de investimento não capta depósito à vista.', 'Corretora intermedeia títulos e valores.', 'Agência de fomento não capta recursos do público.', 'Capta poupança/letras para habitação, não depósito à vista.'] },
      { q: 'Um banco múltiplo deve possuir, no mínimo:',
        a: ['duas carteiras, sendo uma delas comercial ou de investimento', 'três carteiras, sendo todas elas obrigatoriamente comerciais', 'uma única carteira, desde que seja a de crédito imobiliário', 'duas carteiras, sendo obrigatória a carteira de câmbio', 'quatro carteiras quaisquer, autorizadas pelo Banco Central'], c: 0,
        e: ['Correta: regra do banco múltiplo.', 'O mínimo é duas, e não precisam ser comerciais.', 'Uma carteira só não caracteriza banco múltiplo.', 'Câmbio não é exigência.', 'Não há exigência de quatro.'] },
      { q: 'Sobre o Fundo Garantidor de Créditos (FGC), é correto afirmar que garante:',
        a: ['até R$ 250 mil por CPF/CNPJ por instituição, em produtos como poupança, CDB e LCI', 'qualquer valor aplicado em ações e debêntures negociadas na bolsa de valores', 'até R$ 1 milhão por conta corrente, sem limite de instituições por cliente', 'apenas depósitos à vista e poupança mantidos em bancos públicos federais', 'fundos de investimento e planos de previdência aberta, até R$ 250 mil'], c: 0,
        e: ['Correta (vale também para LCA; há ainda um teto global de R$ 1 milhão a cada 4 anos por CPF/CNPJ).', 'Ações e debêntures não têm garantia do FGC.', 'O limite é R$ 250 mil por instituição; R$ 1 milhão é o teto global a cada 4 anos.', 'Vale para instituições associadas, públicas e privadas, e para outros produtos (CDB, LCI, LCA).', 'Fundos de investimento e previdência NÃO têm cobertura do FGC, nem dentro do limite.'] },
      { q: 'Uma das funções do Banco Central é:',
        a: ['receber os recolhimentos compulsórios dos bancos', 'fixar a meta de inflação que guiará a economia', 'fiscalizar as seguradoras e as resseguradoras', 'fabricar as cédulas e as moedas de real', 'arrecadar e fiscalizar os tributos federais'], c: 0,
        e: ['Correta: o compulsório é instrumento de política monetária executado pelo BC.', 'Quem fixa a meta de inflação é o CMN.', 'Seguradoras: Susep.', 'Fabricar é da Casa da Moeda.', 'Tributos: Receita Federal.'] }
    ]
  },
  {
    id: 'produtos', titulo: 'Produtos bancários e garantias', min: 5,
    aula: [],   // a aula fica em conteudo/aulas/bancarios.js
    questoes: [
      { q: 'Para uma pessoa física, são isentos de imposto de renda os rendimentos de:',
        a: ['poupança, LCI e LCA', 'CDB e poupança', 'CDB, LCI e LCA', 'fundos de renda fixa e poupança', 'Tesouro Direto e LCA'], c: 0,
        e: ['Correta.', 'O CDB tem IR regressivo.', 'O CDB tem IR.', 'Fundos de renda fixa têm IR (e come-cotas).', 'Tesouro Direto tem IR regressivo.'] },
      { q: 'Um investidor resgatou um CDB depois de 400 dias. A alíquota de IR sobre o rendimento é de:',
        a: ['17,5%', '22,5%', '20%', '15%', 'isento'], c: 0,
        e: ['Correta: de 361 a 720 dias → 17,5%.', 'Até 180 dias.', 'De 181 a 360 dias.', 'Acima de 720 dias.', 'CDB não é isento.'] },
      { q: 'Com a taxa Selic acima de 8,5% ao ano, a caderneta de poupança rende:',
        a: ['0,5% ao mês + TR', '70% da Selic + TR', '100% do CDI', '0,5% ao ano + TR', 'IPCA + 6% ao ano'], c: 0,
        e: ['Correta.', 'Essa regra vale quando a Selic está em 8,5% a.a. ou menos.', 'Não é a regra da poupança.', 'É ao MÊS, não ao ano.', 'Não é a regra da poupança.'] },
      { q: 'A garantia pessoal prestada em títulos de crédito, como a nota promissória, é chamada de:',
        a: ['aval', 'fiança', 'hipoteca', 'penhor', 'caução de direitos'], c: 0,
        e: ['Correta.', 'Fiança é garantia pessoal em CONTRATOS.', 'Hipoteca é garantia real sobre imóveis.', 'Penhor é garantia real sobre bens móveis.', 'Caução é garantia real sobre direitos/títulos.'] },
      { q: 'Sobre a fiança, é correto afirmar que:',
        a: ['o fiador tem, em regra, o benefício de ordem: pode exigir que primeiro se cobre o devedor', 'só pode ser dada em títulos de crédito, como a nota promissória e o cheque', 'é uma garantia real, pois vincula um bem do fiador ao pagamento da dívida', 'o fiador nunca pode renunciar ao benefício de ordem, por ser direito irrenunciável', 'dispensa contrato escrito, podendo ser presumida pelo comportamento das partes'], c: 0,
        e: ['Correta.', 'Títulos de crédito usam aval; fiança é em contratos.', 'É garantia PESSOAL.', 'O fiador pode renunciar (cláusula comum em contratos bancários).', 'A fiança se dá por escrito.'] },
      { q: 'O penhor de joias, muito conhecido na Caixa, é exemplo de garantia:',
        a: ['real, sobre bem móvel', 'pessoal, sobre bem móvel', 'real, sobre bem imóvel', 'fidejussória', 'por alienação fiduciária'], c: 0,
        e: ['Correta.', 'Penhor é garantia REAL (um bem garante).', 'Bem imóvel = hipoteca.', 'Fidejussória = pessoal (aval, fiança).', 'Na alienação fiduciária a propriedade é transferida ao credor; no penhor, não.'] },
      { q: 'No financiamento de um automóvel, a garantia mais comum, em que a propriedade fica com o credor até a quitação e o devedor usa o bem, é a:',
        a: ['alienação fiduciária', 'hipoteca', 'fiança', 'penhor mercantil', 'aval'], c: 0,
        e: ['Correta.', 'Hipoteca é para imóveis (e navios/aeronaves) e não transfere a propriedade.', 'Fiança é pessoal.', 'Não é a garantia típica de veículos financiados.', 'Aval é pessoal, em títulos.'] },
      { q: 'O crédito consignado costuma ter juros menores porque:',
        a: ['as parcelas são descontadas direto da folha ou do benefício, reduzindo o risco', 'é integralmente subsidiado pelo Tesouro Nacional, que paga parte dos juros', 'não tem incidência de IOF em nenhuma hipótese, o que reduz o custo total', 'é garantido pelo FGC, que cobre a dívida se o cliente deixar de pagar', 'é exclusivo de bancos públicos, que operam com taxas tabeladas pelo governo'], c: 0,
        e: ['Correta: menor inadimplência → menor taxa.', 'Não é, em regra, subsidiado.', 'Há IOF em operações de crédito.', 'O FGC protege depositantes, não empréstimos.', 'Bancos privados também oferecem.'] },
      { q: 'Sobre o consórcio, é correto afirmar:',
        a: ['não há cobrança de juros, mas sim de taxa de administração', 'é fiscalizado pela CVM, por ser uma forma de investimento coletivo', 'o bem é entregue a todos os participantes já no primeiro mês', 'é um investimento com garantia do FGC até o limite de R$ 250 mil', 'é exclusivo para a compra de imóveis residenciais e comerciais'], c: 0,
        e: ['Correta.', 'Quem fiscaliza as administradoras de consórcio é o Banco Central.', 'A contemplação ocorre por sorteio ou lance ao longo do plano.', 'Não tem garantia do FGC.', 'Há consórcio de veículos, serviços etc.'] },
      { q: 'A operação em que o banco antecipa a uma empresa o valor de duplicatas a receber, cobrando juros pelo prazo, é o(a):',
        a: ['desconto de títulos', 'hot money', 'leasing', 'consórcio', 'CDC'], c: 0,
        e: ['Correta.', 'Hot money é empréstimo de curtíssimo prazo para capital de giro, sem antecipar recebíveis.', 'Leasing é arrendamento mercantil.', 'Consórcio é autofinanciamento em grupo.', 'CDC financia bens para pessoa física/jurídica.'] }
    ]
  }
  ]
});
