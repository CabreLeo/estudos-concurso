materia({
  id: 'ingles', nome: 'Língua Inglesa', icone: '🇬🇧', cor: '#ef4444',
  pesos: { BB: 5, Caixa: 5 },
  resumo: 'Cai interpretação de textos curtos (economia, tecnologia, bancos). Não precisa ser fluente: vocabulário, falsos cognatos e conectivos resolvem muito.',
  topicos: [
  {
    id: 'leitura', titulo: 'Leitura estratégica: cognatos, falsos amigos e conectivos', min: 4,
    aula: [],   // a aula fica em conteudo/aulas/ingles.js
    questoes: [
      { q: 'In the sentence "Actually, the bank did not raise its fees", the word "actually" means:',
        a: ['na verdade', 'atualmente', 'eventualmente', 'rapidamente', 'raramente'], c: 0,
        e: ['Correta.', 'Falso cognato: "atualmente" = currently / nowadays.', 'Não.', 'Não.', 'Não.'] },
      { q: '"The Central Bank decided to cut interest rates." The expression "interest rates" means:',
        a: ['taxas de juros', 'taxas de interesse', 'índices de inflação', 'tarifas bancárias', 'impostos'], c: 0,
        e: ['Correta.', 'Tradução literal errada no contexto econômico.', 'Inflação = inflation.', 'Tarifas = fees.', 'Impostos = taxes.'] },
      { q: '"Digital banking grew fast; ___, many branches were closed." The best connector to complete the sentence is:',
        a: ['as a result', 'although', 'unless', 'however', 'despite'], c: 0,
        e: ['Correta: consequência (por isso, agências fecharam).', 'Although = embora (não cabe depois de ";").', 'Unless = a menos que.', 'However = contraste, não consequência.', 'Despite = apesar de (pede substantivo).'] },
      { q: 'In "Customers can withdraw cash at any branch", the verb "withdraw" means:',
        a: ['sacar', 'depositar', 'transferir', 'investir', 'emprestar'], c: 0,
        e: ['Correta.', 'Depositar = deposit.', 'Transferir = transfer.', 'Investir = invest.', 'Emprestar = lend.'] },
      { q: 'The word "eventually" in "Eventually, the company paid its debts" can be translated as:',
        a: ['por fim', 'eventualmente', 'às vezes', 'nunca', 'imediatamente'], c: 0,
        e: ['Correta.', 'Falso cognato.', 'Às vezes = sometimes.', 'Nunca = never.', 'Imediatamente = immediately.'] },
      { q: '"Unless inflation falls, rates will stay high." This sentence means that rates will stay high:',
        a: ['if inflation does not fall', 'because inflation fell', 'even if inflation falls', 'only if inflation falls', 'although inflation fell'], c: 0,
        e: ['Correta: unless = a menos que = se não.', 'Não.', 'Não.', 'É o contrário.', 'Não.'] },
      { q: 'Which word is an example of contrast?',
        a: ['nevertheless', 'moreover', 'therefore', 'furthermore', 'thus'], c: 0,
        e: ['Correta: nevertheless = no entanto.', 'Adição.', 'Conclusão.', 'Adição.', 'Conclusão.'] },
      { q: '"The bank charges a monthly fee for this account." The word "fee" means:',
        a: ['tarifa', 'juro', 'lucro', 'multa', 'saldo'], c: 0,
        e: ['Correta.', 'Juro = interest.', 'Lucro = profit.', 'Multa = fine / penalty.', 'Saldo = balance.'] }
    ]
  }
  ]
});
