aula('probest', 'medidas', 8, [
  `<h3>🎯 O que você vai dominar</h3><p>Estatística descritiva resume um conjunto de dados em poucos números. A Caixa cobra medidas de <b>posição</b> (média, mediana, moda) e de <b>dispersão</b> (amplitude, variância, desvio padrão), além de como elas reagem quando os dados mudam.</p>`,
  `<h3>1. Média aritmética</h3><p>Soma de todos os valores ÷ quantidade.</p>
   <div class="ex">4, 8, 6, 10, 2 → soma 30 → 30 ÷ 5 = <b>6</b></div>
   <p>A média é sensível a valores extremos: 2, 3, 3, 4, 88 → média 20, que não representa bem o grupo.</p>
   <div class="macete">💡 Média × quantidade = soma. Esse truque resolve as questões de "entrou/saiu um valor".</div>
   <div class="ex">Média de 5 números é 8 → soma 40. Entra o 14 → 54 ÷ 6 = <b>9</b>.</div>`,
  `<h3>2. Média ponderada</h3><p>Cada valor tem um peso: Σ(valor × peso) ÷ Σ(pesos).</p>
   <div class="ex">Prova 1 = 6 (peso 2), prova 2 = 9 (peso 1): (12 + 9) ÷ 3 = <b>7</b></div>
   <div class="ex">Tabela de frequências: 2 clientes com 1 produto, 3 clientes com 2 produtos → (2·1 + 3·2) ÷ 5 = 8/5 = <b>1,6 produto</b></div>`,
  `<h3>3. Mediana</h3><p>O valor <b>central</b> com os dados <b>em ordem</b>.</p><ul>
   <li>Quantidade ímpar: o do meio. 7, 1, 9, 3, 5 → 1, 3, 5, 7, 9 → <b>5</b>.</li>
   <li>Quantidade par: média dos dois centrais. 2, 4, 6, 8 → (4 + 6) ÷ 2 = <b>5</b>.</li>
   <li>Posição do centro: (n + 1) ÷ 2.</li></ul>
   <p>A mediana <b>não</b> é afetada por extremos (no exemplo 2, 3, 3, 4, 88, a mediana é 3).</p>`,
  { check: 'Qual a mediana de 9, 1, 7, 3, 5, 11?', ops: ['7', '6', '5'], c: 1, exp: 'Ordenando: 1, 3, 5, 7, 9, 11 (seis valores) → média dos centrais (5 + 7) ÷ 2 = 6.' },
  `<h3>4. Moda</h3><p>O valor que mais se repete.</p><ul><li>1, 2, 2, 3, 3, 3, 4 → moda <b>3</b>.</li>
   <li>Pode haver duas modas (<b>bimodal</b>) ou nenhuma (<b>amodal</b>, todos aparecem igual).</li><li>É a única medida que serve para dados qualitativos ("o produto mais vendido").</li></ul>`,
  `<h3>5. Medidas de dispersão</h3><ul><li><b>Amplitude</b> = maior − menor. 3, 9, 4, 12, 7 → 12 − 3 = <b>9</b>.</li>
   <li><b>Variância</b>: média dos quadrados dos desvios em relação à média.</li><li><b>Desvio padrão</b>: raiz quadrada da variância (mesma unidade dos dados).</li>
   <li><b>Coeficiente de variação</b>: desvio padrão ÷ média (dispersão relativa, em %).</li></ul>
   <div class="ex">Dados 2, 4, 6 → média 4 → desvios −2, 0, 2 → quadrados 4, 0, 4 → variância (populacional) 8/3 ≈ 2,67 → desvio ≈ 1,63.</div>`,
  `<h3>6. Transformações dos dados</h3><table class="t"><tr><th>Operação em todos os dados</th><th>Média</th><th>Desvio padrão</th><th>Variância</th></tr>
   <tr><td>somar k</td><td>+ k</td><td>não muda</td><td>não muda</td></tr><tr><td>multiplicar por k</td><td>× k</td><td>× k</td><td>× k²</td></tr></table>
   <div class="ex">Salários com aumento fixo de R$ 100 para todos: a média sobe 100, a dispersão não muda.<br>Aumento de 10% para todos: média e desvio padrão × 1,1.</div>`,
  `<h3>7. Pegadinhas da Cesgranrio</h3><ul><li>🚩 Calcular a mediana sem ordenar.</li><li>🚩 Quantidade par: pegar um dos centrais em vez da média dos dois.</li>
   <li>🚩 Nova média por (média antiga + novo valor) ÷ 2.</li><li>🚩 Somar constante e achar que o desvio padrão muda.</li><li>🚩 Esquecer que a variância é multiplicada por k² (e não por k).</li><li>🚩 Média ponderada calculada como simples.</li></ul>`,
  `<h3>✅ Resumo para revisar</h3><p>1️⃣ Média = soma ÷ n; soma = média × n.<br>2️⃣ Ponderada = Σ(valor·peso) ÷ Σpesos.<br>3️⃣ Mediana: ordene; ímpar = meio; par = média dos dois centrais.<br>4️⃣ Moda = mais frequente (pode ser bi ou amodal).<br>5️⃣ Amplitude = máx − mín; desvio = √variância; CV = desvio ÷ média.<br>6️⃣ +k: média muda, dispersão não. ×k: média e desvio × k, variância × k².</p>`
]);

aula('probest', 'probabilidade', 8, [
  `<h3>🎯 O que você vai dominar</h3><p>Probabilidade mede a chance de um evento. Na prova aparecem dados, moedas, urnas, sorteios de clientes e eventos combinados. Com três regras – <b>E</b>, <b>OU</b> e <b>NÃO</b> – você resolve quase tudo.</p>`,
  `<h3>1. Definição clássica (Laplace)</h3><p style="text-align:center"><b>P(A) = casos favoráveis ÷ casos possíveis</b> (todos igualmente prováveis)</p>
   <ul><li>Espaço amostral: todos os resultados possíveis. Dado: {1, 2, 3, 4, 5, 6}.</li><li>0 ≤ P ≤ 1 (0 = impossível, 1 = certo). Pode vir em fração, decimal ou %.</li></ul>
   <div class="ex">Dado, número par: 3/6 = <b>1/2</b>. Maior que 4: {5, 6} → 2/6 = <b>1/3</b>.<br>Urna com 3 vermelhas e 2 azuis: azul = <b>2/5</b>.</div>`,
  `<h3>2. Eventos complementares (NÃO)</h3><p style="text-align:center"><b>P(não A) = 1 − P(A)</b></p>
   <div class="ex">Chance de chover 0,3 → não chover 0,7.</div>
   <p><b>"Pelo menos um"</b> → calcule o contrário ("nenhum") e subtraia de 1.</p>
   <div class="ex">Três moedas: P(pelo menos uma cara) = 1 − P(nenhuma cara) = 1 − (½)³ = 1 − 1/8 = <b>7/8</b>.</div>`,
  `<h3>3. Regra do E (multiplicação)</h3><p>Eventos <b>independentes</b> (um não afeta o outro): <b>P(A e B) = P(A) · P(B)</b>.</p>
   <div class="ex">Duas moedas, duas caras: ½ · ½ = <b>¼</b>.<br>P(A) = 0,5 e P(B) = 0,4 independentes: P(A e B) = <b>0,2</b>.</div>
   <p>Eventos <b>dependentes</b> (sem reposição): a 2ª probabilidade muda.</p>
   <div class="ex">Urna 3V e 2A, tirar 2 vermelhas sem repor: 3/5 · 2/4 = 6/20 = <b>3/10</b>. Com reposição: 3/5 · 3/5 = <b>9/25</b>.</div>`,
  { check: 'Uma moeda e um dado são lançados. P(cara e número 6)?', ops: ['1/12', '1/8', '2/3'], c: 0, exp: 'Independentes: ½ · 1/6 = 1/12.' },
  `<h3>4. Regra do OU (adição)</h3><p style="text-align:center"><b>P(A ou B) = P(A) + P(B) − P(A e B)</b></p>
   <p>Subtrai-se a interseção para não contar duas vezes. Se A e B forem <b>mutuamente exclusivos</b> (não ocorrem juntos), P(A e B) = 0.</p>
   <div class="ex">P(A) = 0,5, P(B) = 0,4, P(A e B) = 0,2 → P(A ou B) = <b>0,7</b>.<br>Carta de baralho, ás ou copas: 4/52 + 13/52 − 1/52 = 16/52 = <b>4/13</b>.</div>`,
  `<h3>5. Dois dados – a tabela de 36</h3><p>Lançar dois dados gera 6 × 6 = <b>36</b> pares.</p><table class="t"><tr><th>Soma</th><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td></tr>
   <tr><th>Casos</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>1</td></tr></table>
   <p>Soma 7 é a mais provável: 6/36 = <b>1/6</b>. Soma 6 ou 8: 5/36.</p>`,
  `<h3>6. Probabilidade condicional (noção)</h3><p>P(A | B) = probabilidade de A <b>sabendo que</b> B ocorreu = P(A e B) ÷ P(B). Na prática: <b>reduza o espaço amostral</b> ao que se sabe.</p>
   <div class="ex">Sabendo que saiu número par no dado, qual a chance de ser 6? Espaço reduzido {2, 4, 6} → <b>1/3</b>.</div>`,
  `<h3>7. Pegadinhas da Cesgranrio</h3><ul><li>🚩 Somar quando é "E" (multiplicar) e vice-versa.</li><li>🚩 Esquecer de tirar a interseção no "OU".</li>
   <li>🚩 Contar 3 casos em duas moedas (CC, KK, CK) – são 4 (CK e KC são diferentes).</li><li>🚩 Ignorar o "sem reposição".</li><li>🚩 Probabilidade maior que 1 como alternativa.</li></ul>`,
  `<h3>✅ Resumo para revisar</h3><p>1️⃣ P = favoráveis ÷ possíveis.<br>2️⃣ NÃO: 1 − P. "Pelo menos um" = 1 − P(nenhum).<br>3️⃣ E (independentes): multiplica; sem reposição, a 2ª muda.<br>4️⃣ OU: soma − interseção.<br>5️⃣ Dois dados: 36 casos; soma 7 = 1/6.<br>6️⃣ Condicional: reduza o espaço amostral.</p>`
]);
