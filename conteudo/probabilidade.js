materia({
  id: 'probest', nome: 'Probabilidade e Estatística', icone: '🎲', cor: '#14b8a6',
  pesos: { BB: 0, Caixa: 5 },
  resumo: 'Cobrada na Caixa (Noções de Probabilidade e Estatística). Medidas de posição/dispersão e probabilidade básica dão a maioria das questões.',
  topicos: [
  {
    id: 'medidas', titulo: 'Média, mediana e moda', min: 4,
    aula: [],   // a aula fica em conteudo/aulas/probabilidade.js
    questoes: [
      { q: 'A média aritmética de 4, 8, 6, 10 e 2 é:',
        a: ['6', '5', '7', '8', '30'], c: 0,
        e: ['Correta: 30 ÷ 5 = 6.', 'Não.', 'Não.', 'Não.', '30 é a soma.'] },
      { q: 'A mediana do conjunto {7, 1, 9, 3, 5} é:',
        a: ['5', '9', '7', '3', '25'], c: 0,
        e: ['Correta: ordenado 1, 3, 5, 7, 9.', 'Não ordenou e pegou o 3º da lista original.', 'Não.', 'Não.', '25 é a soma.'] },
      { q: 'A mediana de {2, 4, 6, 8} é:',
        a: ['5', '4', '6', '4 e 6', '20'], c: 0,
        e: ['Correta: quantidade par → média dos dois centrais (4 + 6) ÷ 2.', 'É um dos centrais, não a mediana.', 'É um dos centrais.', 'A mediana é um único valor.', 'Soma.'] },
      { q: 'A moda do conjunto {1, 2, 2, 3, 3, 3, 4} é:',
        a: ['3', '2', '2,57', '4', 'não há moda'], c: 0,
        e: ['Correta: aparece 3 vezes.', 'Aparece 2 vezes.', 'É a média aproximada (18 ÷ 7).', 'Aparece uma vez.', 'Há moda, sim.'] },
      { q: 'A média de 5 números é 8. Acrescentando o número 14, a nova média passa a ser:',
        a: ['9', '11', '8,5', '10', '22'], c: 0,
        e: ['Correta: soma 40 + 14 = 54; 54 ÷ 6 = 9.', 'Fez (8 + 14) ÷ 2: erro clássico.', 'Não.', 'Não.', 'Não.'] },
      { q: 'A amplitude do conjunto {3, 9, 4, 12, 7} é:',
        a: ['9', '12', '7', '5', '35'], c: 0,
        e: ['Correta: 12 − 3.', 'É o maior valor.', 'É a média.', 'Não.', 'Soma.'] },
      { q: 'Um aluno tirou 6 numa prova de peso 2 e 9 numa prova de peso 1. Sua média ponderada é:',
        a: ['7', '7,5', '8', '6,5', '5'], c: 0,
        e: ['Correta: (12 + 9) ÷ 3.', '7,5 é a média simples.', 'Inverteu os pesos: (6 + 18) ÷ 3 = 8.', 'Não.', 'Não.'] },
      { q: 'Se somarmos 5 a todos os valores de um conjunto de dados:',
        a: ['a média aumenta 5 e o desvio padrão não se altera', 'a média e o desvio padrão aumentam 5', 'a média não muda e o desvio padrão aumenta 5', 'nada muda', 'o desvio padrão é multiplicado por 5'], c: 0,
        e: ['Correta: a distância entre os dados continua igual.', 'O desvio padrão não muda com soma de constante.', 'Invertido.', 'A média muda.', 'Isso aconteceria multiplicando os dados por 5.'] }
    ]
  },
  {
    id: 'probabilidade', titulo: 'Probabilidade básica', min: 4,
    aula: [],   // a aula fica em conteudo/aulas/probabilidade.js
    questoes: [
      { q: 'Lançando-se um dado comum, a probabilidade de sair um número par é:',
        a: ['1/2', '1/3', '1/6', '2/3', '1/4'], c: 0,
        e: ['Correta: 3 de 6.', 'Seria 2 casos de 6.', 'Seria 1 caso.', 'Seria 4 casos.', 'Não.'] },
      { q: 'Lançando-se duas moedas, a probabilidade de saírem duas caras é:',
        a: ['1/4', '1/2', '1/3', '3/4', '1'], c: 0,
        e: ['Correta: ½ · ½.', 'Isso é para uma moeda só.', 'Erro de contar só 3 casos (CC, KK, CK).', 'É a chance de "pelo menos uma coroa".', 'Não.'] },
      { q: 'Uma urna tem 3 bolas vermelhas e 2 azuis. Retirando-se uma bola ao acaso, a probabilidade de ser azul é:',
        a: ['2/5', '3/5', '2/3', '1/2', '1/5'], c: 0,
        e: ['Correta.', 'É a chance de vermelha.', 'Dividiu azuis por vermelhas.', 'Não.', 'Não.'] },
      { q: 'Da mesma urna (3 vermelhas, 2 azuis), retiram-se duas bolas, SEM reposição. A probabilidade de as duas serem vermelhas é:',
        a: ['3/10', '9/25', '3/5', '1/2', '6/25'], c: 0,
        e: ['Correta: 3/5 · 2/4 = 6/20.', 'Seria COM reposição.', 'Só a primeira retirada.', 'Não.', 'Não.'] },
      { q: 'A probabilidade de chover amanhã é 0,3. A probabilidade de NÃO chover é:',
        a: ['0,7', '0,3', '0,03', '1,3', '0,5'], c: 0,
        e: ['Correta: 1 − 0,3.', 'Não.', 'Não.', 'Probabilidade não passa de 1.', 'Não.'] },
      { q: 'Lançando-se dois dados, a probabilidade de a soma ser 7 é:',
        a: ['1/6', '7/36', '1/12', '1/36', '5/36'], c: 0,
        e: ['Correta: 6 de 36.', 'Não.', 'Não.', 'Seria um único par.', 'É a chance da soma 6 ou 8.'] },
      { q: 'A e B são independentes, com P(A) = 0,5 e P(B) = 0,4. Então P(A e B) é:',
        a: ['0,2', '0,9', '0,1', '0,45', '0,7'], c: 0,
        e: ['Correta: 0,5 · 0,4.', 'Somou.', 'Não.', 'Não.', 'É P(A ou B).'] },
      { q: 'Com P(A) = 0,5, P(B) = 0,4 e P(A e B) = 0,2, a probabilidade de A ou B é:',
        a: ['0,7', '0,9', '0,2', '1,1', '0,5'], c: 0,
        e: ['Correta: 0,5 + 0,4 − 0,2.', 'Esqueceu de tirar a interseção.', 'É a interseção.', 'Passa de 1: impossível.', 'Não.'] }
    ]
  }
  ]
});
