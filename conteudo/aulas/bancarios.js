aula('bancarios', 'sfn', 10, [
  `<h3>🎯 O que você vai dominar</h3><p>O Sistema Financeiro Nacional (SFN) é o conjunto de órgãos e instituições que fazem o dinheiro circular entre quem <b>poupa</b> (superavitários) e quem <b>precisa</b> (deficitários). É o tema mais cobrado de Conhecimentos Bancários.</p>
   <p>Estratégia: decorar a <b>estrutura em camadas</b> e as <b>funções exclusivas</b> de cada órgão. A banca troca as funções entre eles.</p>`,
  `<h3>1. A estrutura em três camadas</h3><table class="t"><tr><th>Mercado</th><th>Normativo</th><th>Supervisor</th><th>Operadores</th></tr>
   <tr><td>Moeda, crédito, capitais e câmbio</td><td>CMN</td><td>BCB e CVM</td><td>bancos, cooperativas, corretoras, B3…</td></tr>
   <tr><td>Seguros privados</td><td>CNSP</td><td>Susep</td><td>seguradoras, previdência aberta, capitalização</td></tr>
   <tr><td>Previdência fechada</td><td>CNPC</td><td>Previc</td><td>fundos de pensão</td></tr></table>
   <div class="macete">💡 Normativo = faz as regras (não fiscaliza nem atende). Supervisor = fiscaliza e executa. Operador = lida com o público.</div>`,
  `<h3>2. CMN – Conselho Monetário Nacional</h3><ul><li>Órgão <b>máximo</b> do SFN, puramente <b>normativo</b>.</li>
   <li>Membros: <b>Ministro da Fazenda</b> (presidente), <b>Ministro do Planejamento e Orçamento</b> e <b>Presidente do Banco Central</b>. Reúne-se mensalmente.</li>
   <li>Funções: fixar a <b>meta de inflação</b>; regular constituição, funcionamento e fiscalização das instituições financeiras; estabelecer diretrizes das políticas monetária, cambial e creditícia; disciplinar o crédito; regular os compulsórios.</li></ul>
   <p>🚩 O CMN fixa a <b>meta de inflação</b>; quem define a <b>Selic</b> é o Copom.</p>`,
  `<h3>3. Banco Central do Brasil (BCB)</h3><p>Autarquia federal com <b>autonomia</b> (LC 179/2021: mandatos fixos para presidente e diretores). Missão: estabilidade do poder de compra da moeda e solidez do sistema financeiro.</p><ul>
   <li><b>Emitir</b> papel-moeda e moeda metálica (competência exclusiva; a Casa da Moeda só <b>fabrica</b>).</li>
   <li>Executar a política monetária: <b>compulsório</b>, <b>redesconto</b>, <b>open market</b> (compra e venda de títulos públicos).</li>
   <li><b>Autorizar o funcionamento</b> e <b>fiscalizar</b> instituições financeiras; decretar intervenção e liquidação extrajudicial.</li>
   <li>Administrar as <b>reservas internacionais</b> e controlar o capital estrangeiro.</li>
   <li>Gestor do Pix e do sistema de pagamentos (SPB).</li></ul>`,
  { check: 'Quem fixa a META DE INFLAÇÃO?', ops: ['Copom', 'CMN', 'Banco Central'], c: 1, exp: 'O CMN fixa a meta de inflação. O Copom (órgão do BC) define a Selic para cumprir essa meta.' },
  `<h3>4. Copom e a Selic</h3><ul><li>Comitê de Política Monetária, formado pelo presidente e diretores do BC.</li>
   <li>Define a <b>meta da taxa Selic</b> em <b>8 reuniões por ano</b> (cerca de 45 em 45 dias).</li>
   <li>A Selic é a taxa básica: referência dos títulos públicos e de todo o crédito.</li></ul>
   <div class="ex">Inflação alta → Copom <b>sobe</b> a Selic → crédito mais caro, poupar compensa → consumo desacelera → preços desaceleram.<br>Economia fraca e inflação controlada → Copom <b>corta</b> a Selic.</div>`,
  `<h3>5. CVM, Susep e Previc</h3><ul>
   <li><b>CVM</b>: autarquia vinculada ao Ministério da Fazenda. Fiscaliza o <b>mercado de valores mobiliários</b> (ações, debêntures, fundos de investimento, bolsa) e protege o investidor. Pune o <i>insider trading</i>.</li>
   <li><b>Susep</b>: fiscaliza <b>seguros</b>, <b>previdência aberta</b> (PGBL, VGBL), <b>capitalização</b> e resseguros.</li>
   <li><b>Previc</b>: fiscaliza a <b>previdência fechada</b> (fundos de pensão de empresas e categorias, ex.: Previ, Funcef).</li></ul>
   <p>🚩 A <b>B3</b> é operadora (a bolsa), não fiscalizadora.</p>`,
  `<h3>6. Instituições operadoras mais cobradas</h3><ul>
   <li><b>Banco comercial</b>: capta <b>depósito à vista</b> (conta corrente) → cria <b>moeda escritural</b>. Foco em crédito de curto prazo.</li>
   <li><b>Banco de investimento</b>: não capta à vista; financia capital de giro/fixo, estrutura emissões.</li>
   <li><b>Banco múltiplo</b>: no mínimo <b>2 carteiras</b>, sendo uma <b>comercial ou de investimento</b>.</li>
   <li><b>Caixa Econômica Federal</b>: empresa pública; FGTS, habitação, penhor, loterias, programas sociais.</li>
   <li><b>BNDES</b>: empresa pública, fomento de longo prazo. <b>Cooperativas de crédito</b>: dos próprios cooperados.</li>
   <li><b>Corretoras e distribuidoras</b>: intermediam títulos e valores mobiliários.</li></ul>`,
  `<h3>7. Política monetária – instrumentos do BC</h3><table class="t"><tr><th>Instrumento</th><th>Para conter inflação (contracionista)</th></tr>
   <tr><td>Compulsório</td><td>aumenta o percentual que os bancos depositam no BC</td></tr><tr><td>Redesconto</td><td>encarece/restringe empréstimos do BC aos bancos</td></tr>
   <tr><td>Open market</td><td>BC <b>vende</b> títulos públicos (enxuga dinheiro)</td></tr></table>
   <p>Expansionista é o contrário (reduz compulsório, compra títulos…).</p>`,
  `<h3>8. FGC – Fundo Garantidor de Créditos</h3><ul><li>Entidade privada, sem fins lucrativos, mantida pelas instituições associadas.</li>
   <li>Garante até <b>R$ 250 mil por CPF/CNPJ por instituição</b> (conglomerado), com teto global de <b>R$ 1 milhão a cada 4 anos</b>.</li>
   <li>Cobre: conta corrente, <b>poupança</b>, <b>CDB</b>, <b>LCI</b>, <b>LCA</b>, LC, letras hipotecárias.</li>
   <li><b>Não</b> cobre: fundos de investimento, ações, previdência, debêntures, títulos públicos.</li></ul>`,
  `<h3>9. Pegadinhas da Cesgranrio</h3><ul>
   <li>🚩 "A Casa da Moeda emite o real" → falso (emite = BC; fabrica = Casa da Moeda).</li>
   <li>🚩 "O CMN define a Selic" → falso (Copom). "O Copom fixa a meta de inflação" → falso (CMN).</li>
   <li>🚩 Trocar Susep (previdência aberta) com Previc (fechada).</li><li>🚩 "O CMN fiscaliza os bancos" → falso, fiscalizar é do BC.</li>
   <li>🚩 "Banco múltiplo precisa de carteira de câmbio" → falso.</li><li>🚩 "Fundos de investimento têm FGC" → falso.</li></ul>`,
  { check: 'Um fundo de pensão de funcionários de uma estatal é fiscalizado por:', ops: ['Susep', 'Previc', 'CVM'], c: 1, exp: 'Fundo de pensão = previdência complementar fechada → Previc (normas do CNPC). Previdência aberta (PGBL/VGBL) é Susep.' },
  `<h3>✅ Resumo para revisar</h3><p>1️⃣ CMN (Fazenda + Planejamento + BC): normas e meta de inflação.<br>2️⃣ BC: emite moeda, autoriza e fiscaliza bancos, compulsório, redesconto, open market, reservas.<br>3️⃣ Copom: Selic, 8 reuniões/ano.<br>4️⃣ CVM: valores mobiliários · Susep: seguros e previdência aberta · Previc: previdência fechada.<br>5️⃣ Banco comercial: depósito à vista; múltiplo: 2+ carteiras (uma comercial ou de investimento).<br>6️⃣ FGC: R$ 250 mil por CPF por instituição; não cobre fundos nem ações.</p>`
]);

aula('bancarios', 'produtos', 10, [
  `<h3>🎯 O que você vai dominar</h3><p>Produtos de <b>captação</b> (onde o cliente aplica), de <b>crédito</b> (onde o banco empresta) e as <b>garantias</b>. São temas que o técnico bancário usa todo dia e que a banca adora comparar (isento × tributado, aval × fiança, penhor × hipoteca).</p>`,
  `<h3>1. Caderneta de poupança</h3><ul><li>Isenta de <b>IR</b> para pessoa física; tem garantia do <b>FGC</b>; liquidez diária.</li>
   <li>Rendimento (depósitos desde maio/2012):<br>• Selic <b>acima de 8,5% a.a.</b> → <b>0,5% ao mês + TR</b><br>• Selic <b>até 8,5% a.a.</b> → <b>70% da Selic + TR</b></li>
   <li>Rende no <b>aniversário</b> (mensal); sacar antes perde o rendimento do período.</li>
   <li>Usa juros <b>compostos</b>; parte dos recursos financia a habitação.</li></ul>`,
  `<h3>2. CDB, LCI e LCA</h3><table class="t"><tr><th>Produto</th><th>Emissor/lastro</th><th>IR (PF)</th><th>FGC</th></tr>
   <tr><td>CDB</td><td>banco (capta para emprestar)</td><td>regressivo</td><td>sim</td></tr>
   <tr><td>LCI</td><td>banco, lastro em crédito imobiliário</td><td>isenta</td><td>sim</td></tr><tr><td>LCA</td><td>banco, lastro em crédito do agronegócio</td><td>isenta</td><td>sim</td></tr></table>
   <p>CDB pode ser <b>prefixado</b> (taxa definida), <b>pós-fixado</b> (% do CDI) ou <b>híbrido</b> (IPCA + taxa). Há IOF regressivo se o resgate for em menos de 30 dias.</p>`,
  `<h3>3. A tabela regressiva do IR</h3><table class="t"><tr><th>Prazo da aplicação</th><th>Alíquota sobre o rendimento</th></tr>
   <tr><td>até 180 dias</td><td>22,5%</td></tr><tr><td>de 181 a 360 dias</td><td>20%</td></tr><tr><td>de 361 a 720 dias</td><td>17,5%</td></tr><tr><td>acima de 720 dias</td><td>15%</td></tr></table>
   <div class="ex">CDB resgatado após 400 dias → 17,5%. Rendeu R$ 1.000 → IR de R$ 175.</div>
   <div class="macete">💡 22,5 → 20 → 17,5 → 15: cai 2,5 pontos a cada faixa. Vale para CDB, Tesouro Direto e fundos de renda fixa.</div>`,
  { check: 'Qual destes é ISENTO de IR para pessoa física?', ops: ['CDB', 'LCA', 'Tesouro Selic'], c: 1, exp: 'LCI, LCA e poupança são isentas para PF. CDB e Tesouro Direto seguem a tabela regressiva.' },
  `<h3>4. Produtos de crédito (pessoa física)</h3><ul>
   <li><b>Cheque especial</b> e <b>rotativo do cartão</b>: limite pré-aprovado, uso imediato, os juros mais altos do mercado.</li>
   <li><b>Crédito pessoal</b>: sem garantia específica. <b>Consignado</b>: parcela descontada em folha/benefício → risco baixo → juros menores.</li>
   <li><b>CDC</b> (Crédito Direto ao Consumidor): financia bens e serviços; o bem costuma ficar em alienação fiduciária.</li>
   <li><b>Financiamento imobiliário</b>: longo prazo, sistemas SAC ou Price, garantia por alienação fiduciária do imóvel.</li>
   <li><b>Leasing</b> (arrendamento mercantil): "aluguel com opção de compra" ao final.</li></ul>`,
  `<h3>5. Crédito para empresas e consórcio</h3><ul>
   <li><b>Desconto de títulos</b>: antecipa duplicatas/cheques a receber.</li><li><b>Conta garantida</b>: "cheque especial" da empresa.</li>
   <li><b>Capital de giro</b>: financia a operação do dia a dia. <b>Hot money</b>: empréstimo de curtíssimo prazo (dias) para cobrir caixa.</li>
   <li><b>Vendor</b>: banco financia a venda; <b>compror</b>: financia a compra.</li></ul>
   <p><b>Consórcio</b>: grupo que forma uma poupança comum; contemplação por <b>sorteio ou lance</b>; <b>sem juros</b>, com <b>taxa de administração</b>; administradoras fiscalizadas pelo <b>Banco Central</b>.</p>`,
  `<h3>6. Garantias pessoais (fidejussórias)</h3><table class="t"><tr><th></th><th>Aval</th><th>Fiança</th></tr>
   <tr><td>Onde</td><td>títulos de crédito (nota promissória, cheque, duplicata)</td><td>contratos</td></tr>
   <tr><td>Benefício de ordem</td><td>não (responde junto, solidário)</td><td>sim, em regra (cobrar primeiro o devedor), salvo renúncia</td></tr>
   <tr><td>Cônjuge</td><td colspan="2">ambos exigem, em regra, autorização do cônjuge (exceto no regime de separação absoluta)</td></tr></table>`,
  `<h3>7. Garantias reais</h3><ul>
   <li><b>Penhor</b>: bem <b>móvel</b>; em regra a posse vai para o credor (penhor de joias da Caixa). Exceções: penhor rural, industrial e de veículos – o bem fica com o devedor.</li>
   <li><b>Hipoteca</b>: <b>imóveis</b>, navios e aeronaves; o bem continua com o devedor; registrada em cartório.</li>
   <li><b>Alienação fiduciária</b>: a <b>propriedade</b> (resolúvel) vai para o credor até a quitação; o devedor fica com a posse e usa o bem. É a mais usada em veículos e imóveis financiados.</li>
   <li><b>Caução</b>: garantia sobre direitos e títulos (ex.: aplicação financeira caucionada).</li></ul>`,
  `<h3>8. Pegadinhas da Cesgranrio</h3><ul>
   <li>🚩 "O CDB é isento de IR" → falso. "A LCA tem IR regressivo" → falso.</li>
   <li>🚩 "Poupança rende 70% da Selic" com Selic alta → falso (é 0,5% a.m. + TR).</li>
   <li>🚩 Aval em contrato / fiança em título → invertido.</li><li>🚩 "Penhor é garantia pessoal" → falso, é real.</li>
   <li>🚩 "Consórcio cobra juros" ou "é fiscalizado pela CVM" → falso.</li><li>🚩 Hipoteca para bem móvel comum → falso (imóveis, navios, aeronaves).</li></ul>`,
  { check: 'Um empresário garante pessoalmente uma nota promissória da empresa. Ele é:', ops: ['fiador', 'avalista', 'credor pignoratício'], c: 1, exp: 'Garantia pessoal em título de crédito = aval → avalista. Credor pignoratício é quem recebe um penhor.' },
  `<h3>✅ Resumo para revisar</h3><p>1️⃣ Poupança: isenta, FGC, 0,5% a.m. + TR (Selic &gt; 8,5%) ou 70% Selic + TR.<br>2️⃣ CDB: IR regressivo (22,5 / 20 / 17,5 / 15). LCI/LCA: isentas. Todos com FGC.<br>3️⃣ Consignado: juros menores pelo desconto em folha. Consórcio: sem juros, taxa de administração, BC fiscaliza.<br>4️⃣ Aval = título, solidário. Fiança = contrato, benefício de ordem.<br>5️⃣ Penhor = móvel · Hipoteca = imóvel/navio/avião · Alienação fiduciária = propriedade ao credor.</p>`
]);
