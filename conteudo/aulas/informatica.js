aula('informatica', 'excel', 10, [
  `<h3>🎯 O que você vai dominar</h3><p>Excel é o assunto de informática mais cobrado em banco. A Cesgranrio mostra uma planilha (ou descreve uma) e pergunta o <b>resultado de uma fórmula</b> ou <b>o que acontece ao copiá-la</b>. Você vai aprender as regras que respondem quase todas essas questões.</p>`,
  `<h3>1. Anatomia de uma fórmula</h3><ul><li>Começa com <b>=</b> (também aceita + ou −).</li>
   <li>Célula = coluna + linha: <b>B3</b>. Intervalo com dois-pontos: <b>A1:A5</b> (de A1 até A5). Células avulsas com ponto e vírgula: <b>A1;A5</b> (A1 e A5).</li>
   <li>Intervalo retangular: <b>A1:B3</b> = 6 células (A1, A2, A3, B1, B2, B3).</li></ul>
   <div class="ex">=SOMA(A1:A4) → A1 + A2 + A3 + A4 · =SOMA(A1;A4) → A1 + A4</div>`,
  `<h3>2. Operadores e precedência</h3><table class="t"><tr><th>Ordem</th><th>Operador</th></tr><tr><td>1º</td><td>( ) parênteses</td></tr><tr><td>2º</td><td>− negação (ex.: −2)</td></tr><tr><td>3º</td><td>% porcentagem</td></tr><tr><td>4º</td><td>^ potência</td></tr><tr><td>5º</td><td>* e / (da esquerda para a direita)</td></tr><tr><td>6º</td><td>+ e −</td></tr><tr><td>7º</td><td>&amp; concatenação</td></tr><tr><td>8º</td><td>= &lt; &gt; &lt;= &gt;= &lt;&gt; comparação</td></tr></table>
   <div class="ex">=2+3*2^2 → 2^2 = 4 → 3*4 = 12 → <b>14</b> · =10/2*5 → 5*5 = <b>25</b> · =(2+3)*2 → <b>10</b></div>`,
  `<h3>3. Referências relativas e absolutas</h3><p>Ao copiar uma fórmula, as referências <b>se deslocam</b> na mesma direção e distância da cópia. O <b>$</b> trava o que vem logo depois dele.</p>
   <table class="t"><tr><th>Escrita</th><th>Coluna</th><th>Linha</th></tr><tr><td>A1</td><td>muda</td><td>muda</td></tr><tr><td>$A$1</td><td>fixa</td><td>fixa</td></tr><tr><td>$A1</td><td>fixa</td><td>muda</td></tr><tr><td>A$1</td><td>muda</td><td>fixa</td></tr></table>
   <div class="macete">💡 Tecla F4 alterna entre os quatro tipos de referência.</div>`,
  `<h3>4. Exemplo resolvido de cópia</h3><div class="ex">C1 contém <b>=A1+$B$1*B$2</b>. Copiar para <b>E3</b>.<br>Deslocamento: C → E = <b>+2 colunas</b>; 1 → 3 = <b>+2 linhas</b>.<br>A1 → <b>C3</b> · $B$1 → <b>$B$1</b> · B$2 → <b>D$2</b><br>Resultado: <b>=C3+$B$1*D$2</b></div>
   <p>Recortar e colar (Ctrl+X) <b>não</b> altera as referências; só copiar (Ctrl+C) altera.</p>`,
  { check: 'C1 tem =A1+$B$1. Copiando para D2, fica:', ops: ['=B2+$B$1', '=A2+$B$1', '=B2+$C$2'], c: 0, exp: '+1 coluna e +1 linha: A1 vira B2; $B$1 não muda.' },
  `<h3>5. Funções essenciais</h3><ul><li><b>SOMA, MÉDIA, MÁXIMO, MÍNIMO</b> – ignoram células vazias e textos.</li>
   <li><b>CONT.NÚM</b>: conta células com <b>números</b>. <b>CONT.VALORES</b>: conta células <b>não vazias</b> (qualquer conteúdo). <b>CONTAR.VAZIO</b>: conta as vazias.</li>
   <li><b>CONT.SE(intervalo; critério)</b>: =CONT.SE(B2:B20;"&gt;1000") conta valores acima de 1.000.</li>
   <li><b>SOMASE(intervalo; critério; intervalo_soma)</b>: =SOMASE(A2:A20;"Pix";C2:C20) soma os valores de C onde A é "Pix".</li>
   <li><b>ARRED(número; casas)</b>: =ARRED(2,567;2) → 2,57.</li></ul>`,
  `<h3>6. SE – a função lógica</h3><p><b>=SE(teste_lógico; valor_se_verdadeiro; valor_se_falso)</b></p>
   <div class="ex">=SE(B2>=7;"Aprovado";"Reprovado") com B2 = 6,5 → <b>Reprovado</b><br>=SE(C2&gt;5000;C2*0,1;0) → 10% de bônus se vendeu mais de 5.000</div>
   <p>Combina com <b>E( )</b> (todas verdadeiras) e <b>OU( )</b> (pelo menos uma): =SE(E(A1&gt;0;B1&gt;0);"ok";"revisar").</p>`,
  `<h3>7. PROCV e PROCH</h3><p><b>=PROCV(valor_procurado; matriz; nº_coluna; [procurar_intervalo])</b></p><ul>
   <li>Procura o valor na <b>primeira coluna</b> da matriz e devolve o valor da coluna indicada na mesma linha.</li>
   <li>Último argumento <b>0 ou FALSO</b> = correspondência <b>exata</b>; 1/VERDADEIRO ou omitido = aproximada (exige primeira coluna em ordem crescente).</li>
   <li>Não achou (exata) → <b>#N/D</b>.</li><li><b>PROCH</b> faz o mesmo procurando na <b>primeira linha</b>.</li></ul>
   <div class="ex">=PROCV(105;A2:C50;3;0) → acha o código 105 na coluna A e devolve o valor da coluna C.</div>`,
  `<h3>8. Mensagens de erro</h3><table class="t"><tr><th>Erro</th><th>Causa</th></tr><tr><td>#DIV/0!</td><td>divisão por zero ou por célula vazia</td></tr><tr><td>#N/D</td><td>valor não disponível (PROCV não achou)</td></tr><tr><td>#NOME?</td><td>nome de função/intervalo digitado errado</td></tr><tr><td>#REF!</td><td>referência inválida (célula ou coluna excluída)</td></tr><tr><td>#VALOR!</td><td>tipo de dado errado (texto numa soma com +)</td></tr><tr><td>#####</td><td>coluna estreita demais para o número/data (não é erro de fórmula)</td></tr></table>
   <p>Concatenação: <b>=A1&amp;" "&amp;B1</b> junta textos ("Banco" + " " + "Central").</p>`,
  `<h3>9. Pegadinhas da Cesgranrio</h3><ul>
   <li>🚩 Ignorar a precedência (somar antes de multiplicar).</li><li>🚩 Esquecer que * e / vão da esquerda para a direita.</li>
   <li>🚩 Mover o $ junto na cópia.</li><li>🚩 Confundir ":" com ";".</li><li>🚩 Trocar CONT.NÚM por CONT.VALORES.</li>
   <li>🚩 PROCV procurando em coluna que não é a primeira da matriz.</li><li>🚩 Achar que ##### é erro de fórmula.</li></ul>`,
  { check: 'Qual o resultado de =CONT.NÚM(A1:A4) se A1=10, A2="Pix", A3 vazia, A4=5?', ops: ['2', '3', '4'], c: 0, exp: 'CONT.NÚM conta só números: A1 e A4. CONT.VALORES daria 3 (A1, A2, A4).' },
  `<h3>✅ Resumo para revisar</h3><p>1️⃣ ":" intervalo, ";" separa.<br>2️⃣ Precedência: ( ) → % → ^ → * / → + − → &amp; → comparação.<br>3️⃣ Copiar desloca as referências; $ trava; recortar não muda.<br>4️⃣ CONT.NÚM (números), CONT.VALORES (não vazias), CONT.SE e SOMASE com critério.<br>5️⃣ SE(teste; V; F). PROCV busca na 1ª coluna; 0 = exata; #N/D se não achar.<br>6️⃣ Erros: #DIV/0!, #N/D, #NOME?, #REF!, #VALOR!; ##### = coluna estreita.</p>`
]);

aula('informatica', 'seguranca', 10, [
  `<h3>🎯 O que você vai dominar</h3><p>Banco é alvo nº 1 de golpes, então segurança da informação cai sempre: <b>princípios</b>, <b>tipos de malware</b>, <b>golpes</b> e <b>mecanismos de proteção</b>. A banca descreve um comportamento e pergunta o nome.</p>`,
  `<h3>1. Princípios da segurança</h3><table class="t"><tr><th>Princípio</th><th>Garante que…</th><th>Exemplo de violação</th></tr>
   <tr><td>Confidencialidade</td><td>só autorizados acessam</td><td>vazamento de senhas</td></tr><tr><td>Integridade</td><td>a informação não foi alterada indevidamente</td><td>alterar o valor de um boleto</td></tr>
   <tr><td>Disponibilidade</td><td>está acessível quando necessário</td><td>site fora do ar por ataque DDoS</td></tr><tr><td>Autenticidade</td><td>a origem/autor é quem diz ser</td><td>e-mail com remetente falso</td></tr>
   <tr><td>Não repúdio</td><td>o autor não pode negar a autoria</td><td>–</td></tr></table>
   <div class="macete">💡 "CID": Confidencialidade, Integridade, Disponibilidade (+ Autenticidade e não repúdio).</div>`,
  `<h3>2. Malwares – parte 1</h3><ul>
   <li><b>Vírus</b>: se anexa a um arquivo/programa <b>hospedeiro</b> e precisa ser <b>executado</b> para agir e se espalhar.</li>
   <li><b>Worm</b>: <b>autorreplicante</b>, se propaga sozinho pela rede explorando vulnerabilidades, sem hospedeiro; consome banda e recursos.</li>
   <li><b>Cavalo de Troia (trojan)</b>: programa aparentemente útil (jogo, "atualização") que executa funções maliciosas escondidas.</li>
   <li><b>Ransomware</b>: <b>criptografa</b> os dados ou bloqueia o equipamento e exige <b>resgate</b> (geralmente em cripto).</li></ul>`,
  `<h3>3. Malwares – parte 2</h3><ul>
   <li><b>Spyware</b>: monitora e envia informações do usuário. Subtipos: <b>keylogger</b> (captura o que é <b>digitado</b>), <b>screenlogger</b> (captura a <b>tela</b> e cliques – feito contra teclados virtuais), <b>adware</b> (exibe propaganda).</li>
   <li><b>Backdoor</b>: abre uma "porta dos fundos" para o invasor voltar ao sistema.</li>
   <li><b>Bot / botnet</b>: computador infectado controlado remotamente; a rede de bots é usada em ataques DDoS e spam.</li>
   <li><b>Rootkit</b>: conjunto de técnicas para <b>esconder</b> a presença do invasor e de outros malwares.</li></ul>`,
  { check: 'Um malware que se espalha sozinho pela rede, sem hospedeiro, é um:', ops: ['vírus', 'worm', 'trojan'], c: 1, exp: 'Worm = autorreplicação pela rede. Vírus precisa de hospedeiro; trojan se disfarça de programa legítimo.' },
  `<h3>4. Golpes e ataques</h3><ul>
   <li><b>Phishing</b>: mensagem/site falso que imita uma instituição para "pescar" dados. Variações: <b>smishing</b> (SMS), <b>vishing</b> (voz/ligação), <b>spear phishing</b> (direcionado a uma pessoa).</li>
   <li><b>Pharming</b>: redireciona para site falso mesmo digitando o endereço certo (envenenamento de DNS).</li>
   <li><b>Spoofing</b>: falsificar identidade (remetente de e-mail, número de telefone, IP).</li>
   <li><b>Engenharia social</b>: explorar a confiança e a pressa da vítima ("falsa central", "falso funcionário").</li>
   <li><b>DoS/DDoS</b>: sobrecarregar um serviço até tirá-lo do ar (ataca a <b>disponibilidade</b>).</li></ul>`,
  `<h3>5. Mecanismos de proteção</h3><ul>
   <li><b>Antivírus/antimalware</b>: detecta e remove códigos maliciosos.</li>
   <li><b>Firewall</b>: <b>filtra o tráfego</b> de rede por regras (bloqueia acessos); não remove vírus.</li>
   <li><b>Autenticação multifator (2FA/MFA)</b>: combina fatores de tipos diferentes – algo que você <b>sabe</b> (senha), <b>tem</b> (celular, token) e <b>é</b> (biometria).</li>
   <li><b>Atualizações</b>: corrigem vulnerabilidades exploradas por worms.</li>
   <li><b>VPN</b>: túnel criptografado sobre a internet. <b>HTTPS</b>: comunicação web criptografada (TLS).</li></ul>`,
  `<h3>6. Criptografia e assinatura digital</h3><ul>
   <li><b>Simétrica</b>: a <b>mesma chave</b> cifra e decifra (rápida; problema: compartilhar a chave). Ex.: AES.</li>
   <li><b>Assimétrica</b>: par de chaves – <b>pública</b> (divulgada) e <b>privada</b> (secreta). Ex.: RSA.</li>
   <li>Sigilo: cifra-se com a chave <b>pública do destinatário</b> (só ele abre com a privada).</li>
   <li><b>Assinatura digital</b>: gerada com a chave <b>privada do remetente</b> sobre o resumo (hash) da mensagem → garante <b>autenticidade, integridade e não repúdio</b> (não garante sigilo).</li>
   <li><b>Certificado digital</b>: documento eletrônico emitido por uma Autoridade Certificadora (ICP-Brasil) que vincula a chave pública a uma pessoa.</li></ul>`,
  `<h3>7. Backup</h3><table class="t"><tr><th>Tipo</th><th>Copia</th><th>Fazer</th><th>Restaurar</th></tr>
   <tr><td>Completo (normal)</td><td>tudo</td><td>lento</td><td>rápido (1 conjunto)</td></tr>
   <tr><td>Incremental</td><td>o que mudou desde o último backup de <b>qualquer tipo</b></td><td>mais rápido</td><td>mais lento (completo + todos os incrementais)</td></tr>
   <tr><td>Diferencial</td><td>o que mudou desde o último <b>completo</b></td><td>médio (cresce a cada dia)</td><td>completo + último diferencial</td></tr></table>
   <p>Regra 3-2-1: 3 cópias, 2 mídias diferentes, 1 fora do local (ex.: nuvem).</p>`,
  `<h3>8. Pegadinhas da Cesgranrio</h3><ul>
   <li>🚩 Trocar vírus (hospedeiro) por worm (autônomo).</li><li>🚩 "Firewall remove vírus" → falso.</li>
   <li>🚩 Keylogger × screenlogger (teclas × tela).</li><li>🚩 "Assinatura digital garante confidencialidade" → falso.</li>
   <li>🚩 "Assina-se com a chave pública" → falso (privada do remetente).</li><li>🚩 Incremental × diferencial (referência: qualquer backup × último completo).</li>
   <li>🚩 Usuário + senha não é 2FA (usuário não é fator).</li></ul>`,
  { check: 'Para garantir que só o destinatário leia a mensagem, ela deve ser cifrada com:', ops: ['a chave privada do remetente', 'a chave pública do destinatário', 'a chave pública do remetente'], c: 1, exp: 'Só o destinatário tem a chave privada correspondente, então só ele decifra. Assinar é com a privada do remetente.' },
  `<h3>✅ Resumo para revisar</h3><p>1️⃣ CID + autenticidade + não repúdio; DDoS = disponibilidade.<br>2️⃣ Vírus (hospedeiro), worm (sozinho na rede), trojan (disfarce), ransomware (resgate), keylogger/screenlogger, backdoor, botnet, rootkit.<br>3️⃣ Phishing, smishing, vishing, pharming (DNS), spoofing.<br>4️⃣ Firewall filtra tráfego; MFA = fatores diferentes.<br>5️⃣ Simétrica: 1 chave. Assimétrica: pública/privada. Assinatura: privada do remetente → autenticidade, integridade, não repúdio.<br>6️⃣ Backup incremental (desde qualquer) × diferencial (desde o completo).</p>`
]);
