aula('matfin', 'porcentagem', 8, [
  `<h3>🎯 O que você vai dominar</h3><p>Porcentagem é a base de toda a Matemática Financeira: juros, descontos, inflação e rentabilidade são porcentagem aplicada. Você vai aprender a usar o <b>fator multiplicador</b>, que resolve 90% das questões com uma conta só.</p><p>📝 Pegue papel e caneta: fazer as contas junto fixa muito mais.</p>`,
  `<h3>1. O que é x%</h3><p><b>x% = x/100</b>. Escreva sempre em decimal: 20% = 0,20 · 5% = 0,05 · 0,5% = 0,005 · 150% = 1,5.</p>
   <p>A palavra <b>"de"</b> significa <b>multiplicar</b>: 20% de 350 = 0,20 × 350 = <b>70</b>.</p>
   <div class="macete">💡 Cálculo mental: 10% = anda a vírgula uma casa (10% de 350 = 35). 1% = duas casas (3,5). Monte o resto: 15% = 35 + 17,5 = 52,5.</div>`,
  `<h3>2. Porcentagem de porcentagem</h3><p>"30% de 40% de 500" = multiplique tudo: 0,30 × 0,40 × 500 = 0,12 × 500 = <b>60</b>.</p>
   <p>Ou seja: 30% de 40% = <b>12%</b> (e não 70%!).</p>
   <div class="ex">Exemplo: 60% dos clientes têm cartão; desses, 25% usam o rotativo. Que fração do total usa o rotativo?<br>0,60 × 0,25 = 0,15 → <b>15%</b> dos clientes.</div>`,
  `<h3>3. Fator multiplicador</h3><table class="t"><tr><th>Operação</th><th>Fator</th><th>Exemplo com R$ 200</th></tr>
   <tr><td>aumento de 15%</td><td>1,15</td><td>200 × 1,15 = 230</td></tr><tr><td>desconto de 15%</td><td>0,85</td><td>200 × 0,85 = 170</td></tr>
   <tr><td>aumento de 100%</td><td>2</td><td>400 (dobra)</td></tr><tr><td>desconto de 100%</td><td>0</td><td>zero</td></tr></table>
   <p>Regra: <b>aumento → 1 + taxa</b> · <b>desconto → 1 − taxa</b>.</p>`,
  `<h3>4. Achar o valor original (conta inversa)</h3><p>Se o valor final = original × fator, então <b>original = final ÷ fator</b>.</p>
   <div class="ex">Depois de um desconto de 25%, custa R$ 360. Original?<br>P × 0,75 = 360 → P = 360 ÷ 0,75 = <b>R$ 480</b></div>
   <div class="ex">Com aumento de 20%, a tarifa foi para R$ 30. Antes?<br>30 ÷ 1,2 = <b>R$ 25</b></div>
   <p>🚩 Erro típico: tirar 25% de 360 (= 270). O desconto foi sobre o original, não sobre o final.</p>`,
  { check: 'Um produto teve desconto de 20% e passou a custar R$ 400. Qual era o preço original?', ops: ['R$ 480', 'R$ 500', 'R$ 320'], c: 1, exp: 'P × 0,80 = 400 → P = 400 ÷ 0,8 = 500.' },
  `<h3>5. Variação percentual</h3><p style="text-align:center"><b>variação = (novo − antigo) ÷ antigo</b></p>
   <div class="ex">De R$ 80 para R$ 100: 20 ÷ 80 = <b>+25%</b><br>De R$ 100 para R$ 80: 20 ÷ 100 = <b>−20%</b><br>De R$ 50 para R$ 40: 10 ÷ 50 = <b>−20%</b></div>
   <p>A mesma diferença em reais dá porcentagens diferentes conforme a <b>base</b>. Divida sempre pelo valor de <b>antes</b>.</p>
   <p>"Bateu 120% da meta" = vendeu 1,2 × meta (passou 20%).</p>`,
  `<h3>6. Aumentos e descontos sucessivos</h3><p>Multiplique os fatores, <b>nunca some as taxas</b>.</p>
   <div class="ex">+20% e +30%: 1,2 × 1,3 = 1,56 → <b>+56%</b><br>+10% e −10%: 1,1 × 0,9 = 0,99 → <b>−1%</b><br>−20% e −20%: 0,8 × 0,8 = 0,64 → <b>−36%</b> (e não −40%)</div>
   <div class="macete">💡 Atalho para dois aumentos a% e b%: total = a + b + (a·b)/100. Ex.: 20 + 30 + 6 = 56%.</div>`,
  `<h3>7. Inflação e ganho real</h3><p>Taxa real é o quanto você ganhou <b>acima da inflação</b>. Divida os fatores:</p>
   <p style="text-align:center"><b>(1 + real) = (1 + aparente) ÷ (1 + inflação)</b></p>
   <div class="ex">Salário +8%, inflação 5%: 1,08 ÷ 1,05 = 1,0286 → real ≈ <b>2,86%</b><br>Rendeu 10%, inflação 4%: 1,10 ÷ 1,04 ≈ 1,0577 → ≈ <b>5,77%</b></div>
   <p>Subtrair (8 − 5 = 3%) é só aproximação; a banca coloca o 3% como alternativa errada.</p>`,
  `<h3>8. Pegadinhas da Cesgranrio</h3><ul>
   <li>🚩 Somar aumentos sucessivos (20% + 30% = 50%).</li><li>🚩 Achar que +10% e −10% se anulam.</li>
   <li>🚩 Calcular a variação dividindo pelo valor novo.</li><li>🚩 Tirar o desconto do preço final para achar o original.</li>
   <li>🚩 Subtrair a inflação em vez de dividir.</li><li>🚩 Confundir "aumentou 125%" com "passou a ser 125% do valor" (o primeiro é × 2,25; o segundo, × 1,25).</li></ul>`,
  { check: 'Duas quedas seguidas de 10% equivalem a uma queda de:', ops: ['20%', '19%', '21%'], c: 1, exp: '0,9 × 0,9 = 0,81 → queda de 19%.' },
  `<h3>✅ Resumo para revisar</h3><p>1️⃣ x% = x/100; "de" = multiplicar.<br>2️⃣ Aumento: × (1 + i). Desconto: × (1 − i).<br>3️⃣ Original = final ÷ fator.<br>4️⃣ Variação = diferença ÷ valor ANTIGO.<br>5️⃣ Sucessivos: multiplique os fatores.<br>6️⃣ Ganho real: divida os fatores (1 + aparente)/(1 + inflação).</p><p>Partiu questões! ✏️</p>`
]);

aula('matfin', 'jurossimples', 9, [
  `<h3>🎯 O que você vai dominar</h3><p>Juros simples aparecem em empréstimos curtos, atrasos de contas e no <b>desconto de títulos</b>. Você vai aprender uma fórmula só e as variações que a banca cobra: achar capital, taxa, tempo, montante e desconto.</p>`,
  `<h3>1. Vocabulário</h3><ul><li><b>C (capital)</b>: valor inicial aplicado ou emprestado. Também chamado de principal ou valor presente.</li>
   <li><b>i (taxa)</b>: o "preço" do dinheiro por período (3% ao mês = 0,03).</li><li><b>t ou n (tempo)</b>: quantos períodos.</li>
   <li><b>J (juros)</b>: o rendimento ou custo. <b>M (montante)</b>: C + J, o total ao final.</li></ul>
   <p style="text-align:center;font-size:1.25rem"><b>J = C · i · t</b> &nbsp;·&nbsp; <b>M = C · (1 + i · t)</b></p>`,
  `<h3>2. Por que "simples"?</h3><p>Os juros de cada período são calculados <b>sempre sobre o capital inicial</b>. O juro de cada mês é igual.</p>
   <table class="t"><tr><th>Mês</th><th>Juro do mês</th><th>Montante</th></tr><tr><td>0</td><td>–</td><td>2.000</td></tr><tr><td>1</td><td>60</td><td>2.060</td></tr><tr><td>2</td><td>60</td><td>2.120</td></tr><tr><td>5</td><td>60</td><td>2.300</td></tr></table>
   <p class="peq">R$ 2.000 a 3% a.m. O montante cresce em <b>progressão aritmética</b> (linha reta).</p>`,
  `<h3>3. Unidades: taxa e tempo juntos</h3><p>Taxa e tempo precisam estar na <b>mesma unidade</b>. No regime simples, a conversão é proporcional (divide ou multiplica):</p>
   <div class="ex">24% a.a. = 2% a.m. · 18% a.a. = 1,5% a.m. = 3% a.b. = 4,5% a.t. = 9% a.s.<br>Tempo: 1 ano = 12 meses = 6 bimestres = 4 trimestres = 2 semestres.</div>
   <div class="ex">R$ 1.200 a 24% a.a. por 3 meses → 2% a.m. × 3 = 6% → J = <b>R$ 72</b></div>`,
  `<h3>4. Exemplos resolvidos (isolando a incógnita)</h3><div class="ex"><b>Capital:</b> que capital rende R$ 600 em 8 meses a 2,5% a.m.?<br>600 = C × 0,025 × 8 = 0,2·C → C = <b>3.000</b></div>
   <div class="ex"><b>Taxa:</b> R$ 4.000 viraram R$ 4.800 em 10 meses.<br>J = 800 = 4.000 × i × 10 → i = 800/40.000 = <b>2% a.m.</b></div>
   <div class="ex"><b>Tempo:</b> R$ 3.000 a 2% a.m. rendem R$ 360 em quanto tempo?<br>360 = 3.000 × 0,02 × t = 60t → t = <b>6 meses</b></div>`,
  { check: 'R$ 5.000 a 2% a.m., juros simples, por 10 meses. Montante?', ops: ['R$ 6.000', 'R$ 1.000', 'R$ 5.100'], c: 0, exp: 'J = 5.000 × 0,02 × 10 = 1.000; M = 5.000 + 1.000 = 6.000. (R$ 1.000 são só os juros.)' },
  `<h3>5. Dobrar, triplicar, quadruplicar</h3><p>Montante = k vezes o capital → juros = (k − 1) vezes o capital.</p>
   <table class="t"><tr><th>Objetivo</th><th>Juros</th><th>Condição</th></tr><tr><td>dobrar</td><td>J = C</td><td>i·t = 1</td></tr><tr><td>triplicar</td><td>J = 2C</td><td>i·t = 2</td></tr><tr><td>quadruplicar</td><td>J = 3C</td><td>i·t = 3</td></tr></table>
   <div class="ex">A 5% a.m. dobra em 1/0,05 = <b>20 meses</b>. A 10% a.m. triplica em 2/0,10 = <b>20 meses</b>.</div>`,
  `<h3>6. Desconto comercial simples ("por fora")</h3><p>Antecipar um título (duplicata, nota promissória, cheque pré): o banco paga hoje menos que o valor de face.</p>
   <ul><li><b>N</b> = valor nominal (de face, no vencimento) · <b>A</b> = valor atual (o que se recebe hoje) · <b>D</b> = desconto</li></ul>
   <p style="text-align:center"><b>D = N · i · t</b> &nbsp;·&nbsp; <b>A = N − D = N(1 − i·t)</b></p>
   <div class="ex">N = 10.000, 3 meses antes, 2% a.m.: D = 600 → A = <b>9.400</b></div>
   <p>É o desconto <b>bancário</b> – o mais usado na prática e o mais cobrado.</p>`,
  `<h3>7. Desconto racional simples ("por dentro")</h3><p>Aqui a taxa incide sobre o <b>valor atual</b>, como se fosse juros simples ao contrário:</p>
   <p style="text-align:center"><b>A = N ÷ (1 + i·t)</b></p>
   <div class="ex">N = 10.000, 3 meses, 2% a.m.: A = 10.000 ÷ 1,06 ≈ <b>9.433,96</b> (desconto ≈ 566,04)</div>
   <p>O desconto comercial é sempre <b>maior</b> que o racional (para mesma taxa e prazo). Leia o enunciado: "comercial/bancário/por fora" ou "racional/por dentro".</p>`,
  `<h3>8. Pegadinhas da Cesgranrio</h3><ul>
   <li>🚩 Pedir <b>juros</b> e você marcar o <b>montante</b> (e vice-versa) – sempre há as duas alternativas.</li>
   <li>🚩 Taxa anual com tempo em meses (converta!).</li><li>🚩 Usar porcentagem inteira na conta (3 em vez de 0,03).</li>
   <li>🚩 Pôr como alternativa o resultado de juros <b>compostos</b> (ex.: tempo de dobrar a 5% compostos ≈ 14 meses).</li>
   <li>🚩 Trocar desconto comercial por racional.</li>
   <li>🚩 Afirmar que juros simples crescem em PG ou que são usados na poupança (é PA; poupança = compostos).</li></ul>`,
  { check: 'Um título de R$ 5.000 é descontado 2 meses antes, desconto comercial simples de 3% a.m. Quanto se recebe?', ops: ['R$ 4.700', 'R$ 4.850', 'R$ 300'], c: 0, exp: 'D = 5.000 × 0,03 × 2 = 300 → A = 5.000 − 300 = 4.700.' },
  `<h3>✅ Resumo para revisar</h3><p>1️⃣ J = C·i·t · M = C + J. Juro igual todo período (PA).<br>2️⃣ Taxa e tempo na mesma unidade; conversão proporcional.<br>3️⃣ Isolar: C = J/(i·t), i = J/(C·t), t = J/(C·i).<br>4️⃣ Dobrar: i·t = 1; triplicar: i·t = 2.<br>5️⃣ Desconto comercial: D = N·i·t (sobre o nominal). Racional: A = N/(1 + i·t).</p><p>Agora é com você! 🧠</p>`
]);

aula('matfin', 'juroscompostos', 10, [
  `<h3>🎯 O que você vai dominar</h3><p>Juros compostos são o regime da vida real: poupança, CDB, financiamentos, cartão de crédito. A banca fornece as potências (ex.: 1,05² = 1,1025), então o desafio não é a conta, é <b>montar</b> certo.</p>`,
  `<h3>1. Juros sobre juros</h3><p>A cada período, os juros são <b>incorporados</b> ao capital e passam a render também.</p>
   <table class="t"><tr><th>Mês</th><th>Conta</th><th>Montante</th><th>Juro do mês</th></tr>
   <tr><td>1</td><td>1.000 × 1,1</td><td>1.100</td><td>100</td></tr><tr><td>2</td><td>1.100 × 1,1</td><td>1.210</td><td>110</td></tr><tr><td>3</td><td>1.210 × 1,1</td><td>1.331</td><td>121</td></tr></table>
   <p style="text-align:center;font-size:1.25rem"><b>M = C · (1 + i)ⁿ</b> &nbsp;·&nbsp; <b>J = M − C</b></p>
   <p>Crescimento em <b>progressão geométrica</b> (curva exponencial).</p>`,
  `<h3>2. Exemplos resolvidos</h3><div class="ex">R$ 2.000 a 5% a.m. por 3 meses (1,05³ = 1,157625): M = 2.000 × 1,157625 = <b>R$ 2.315,25</b></div>
   <div class="ex">R$ 10.000 a 10% a.m. por 3 meses (1,1³ = 1,331): M = 13.310 → <b>J = R$ 3.310</b></div>
   <div class="ex">R$ 5.000 a 20% a.a. por 2 anos: 1,2² = 1,44 → M = 7.200 → <b>J = R$ 2.200</b> (no simples seriam 2.000)</div>`,
  `<h3>3. Trazer para o presente (valor atual)</h3><p>Para descobrir o capital (ou o valor de hoje de um valor futuro), <b>divida</b>:</p>
   <p style="text-align:center"><b>C = M ÷ (1 + i)ⁿ</b></p>
   <div class="ex">Quanto aplicar hoje para ter R$ 4.410 em 2 meses a 5% a.m.? 4.410 ÷ 1,1025 = <b>R$ 4.000</b></div>
   <p>Isso também é o <b>desconto racional composto</b>: um título de R$ 11.025 que vence em 2 meses, a 5% a.m., vale hoje 11.025 ÷ 1,1025 = <b>R$ 10.000</b>.</p>`,
  { check: 'R$ 1.000 a 10% a.m., compostos, por 2 meses. Montante?', ops: ['R$ 1.200', 'R$ 1.210', 'R$ 1.100'], c: 1, exp: '1.000 × 1,1² = 1.000 × 1,21 = 1.210. R$ 1.200 seria juros simples.' },
  `<h3>4. Taxas equivalentes</h3><p>No regime composto <b>não se divide a taxa</b>. Taxas equivalentes produzem o mesmo montante no mesmo prazo:</p>
   <p style="text-align:center"><b>(1 + i_maior) = (1 + i_menor)ᵏ</b></p>
   <div class="ex">10% a.m. → bimestre: 1,1² = 1,21 → <b>21% a.b.</b> (e não 20%)<br>2% a.m. → trimestre: 1,02³ ≈ 1,0612 → ≈ <b>6,12% a.t.</b></div>`,
  `<h3>5. Taxa nominal × taxa efetiva</h3><p><b>Nominal</b>: período da taxa ≠ período de capitalização. Ex.: "12% ao ano, capitalizados mensalmente".</p>
   <p>Passo 1: divida a nominal pelo número de capitalizações → <b>1% a.m. efetiva</b>.<br>Passo 2: se pedir a efetiva anual, eleve: 1,01¹² ≈ 1,1268 → <b>≈ 12,68% a.a.</b></p>
   <div class="macete">💡 A efetiva é sempre MAIOR que a nominal (quando há mais de uma capitalização no período).</div>`,
  `<h3>6. Simples × composto – quem rende mais?</h3><table class="t"><tr><th>Prazo</th><th>Maior montante</th></tr><tr><td>n &lt; 1 período</td><td>Simples</td></tr><tr><td>n = 1</td><td>Iguais</td></tr><tr><td>n &gt; 1</td><td>Composto</td></tr></table>
   <p>Por isso, em atrasos de poucos dias, alguns contratos usam juros simples "pro rata".</p>`,
  `<h3>7. Taxa real com juros compostos</h3><p style="text-align:center"><b>(1 + nominal) = (1 + real) · (1 + inflação)</b></p>
   <div class="ex">Rendeu 12%, inflação 4%: 1,12 ÷ 1,04 ≈ 1,0769 → real ≈ <b>7,69%</b><br>Para ganho real de 5% com inflação de 4%, a aplicação precisa render 1,05 × 1,04 = 1,092 → <b>9,2%</b></div>`,
  `<h3>8. Pegadinhas da Cesgranrio</h3><ul>
   <li>🚩 Alternativa com o resultado em juros <b>simples</b> (1.200 em vez de 1.210).</li><li>🚩 Pedir <b>juros</b> e haver o <b>montante</b> nas opções.</li>
   <li>🚩 Dividir taxa composta como se fosse proporcional (10% a.m. ≠ 20% a.b.).</li><li>🚩 Confundir nominal com efetiva.</li>
   <li>🚩 Subtrair inflação em vez de dividir.</li><li>🚩 Esquecer de usar a potência fornecida no enunciado e se perder em conta longa.</li></ul>`,
  { check: 'Taxa de 12% a.a. capitalizada mensalmente. A taxa efetiva mensal é:', ops: ['1% a.m.', '12% a.m.', '0,95% a.m.'], c: 0, exp: 'Nominal ÷ número de capitalizações: 12 ÷ 12 = 1% a.m. efetiva. (A efetiva ANUAL seria ≈ 12,68%.)' },
  `<h3>✅ Resumo para revisar</h3><p>1️⃣ M = C·(1 + i)ⁿ e J = M − C (PG, juros sobre juros).<br>2️⃣ Valor atual: C = M ÷ (1 + i)ⁿ (também é o desconto racional composto).<br>3️⃣ Equivalentes: eleve, não divida (1,1² = 1,21).<br>4️⃣ Nominal → divida para achar a efetiva do período; efetiva anual &gt; nominal.<br>5️⃣ n &lt; 1: simples rende mais; n &gt; 1: composto.<br>6️⃣ Taxa real: divida os fatores.</p><p>Bora para as questões! 🔥</p>`
]);
