aula('digitais', 'agil', 9, [
  `<h3>🎯 O que você vai dominar</h3><p>"Conhecimentos e Comportamentos Digitais" (Caixa) cobra o modo de trabalhar das empresas digitais: <b>métodos ágeis</b> (Manifesto, Scrum, Kanban), <b>design thinking</b>, <b>OKR</b> e comportamentos como <b>mindset de crescimento</b> e <b>intraempreendedorismo</b>.</p>`,
  `<h3>1. Manifesto Ágil (2001)</h3><p>"Estamos descobrindo maneiras melhores de desenvolver software…" Valorizamos:</p><ul>
   <li><b>Indivíduos e interações</b> mais que processos e ferramentas</li><li><b>Software em funcionamento</b> mais que documentação abrangente</li>
   <li><b>Colaboração com o cliente</b> mais que negociação de contratos</li><li><b>Responder a mudanças</b> mais que seguir um plano</li></ul>
   <p>"Mesmo havendo valor nos itens à direita, valorizamos mais os itens à esquerda." São também <b>12 princípios</b>: entregas frequentes, mudanças bem-vindas, equipes auto-organizadas, ritmo sustentável, simplicidade, reflexão para melhorar.</p>`,
  `<h3>2. Scrum – papéis (responsabilidades)</h3><table class="t"><tr><th>Papel</th><th>Responsável por</th></tr>
   <tr><td><b>Product Owner</b></td><td>maximizar o <b>valor</b> do produto; gerenciar e ordenar o <b>Product Backlog</b>; é uma pessoa, não um comitê</td></tr>
   <tr><td><b>Scrum Master</b></td><td>a eficácia do time; ensinar Scrum, <b>facilitar</b> e <b>remover impedimentos</b> (líder que serve)</td></tr>
   <tr><td><b>Developers</b></td><td>criar o <b>incremento</b> a cada Sprint; planejar o Sprint Backlog</td></tr></table>
   <p>O time Scrum é pequeno (geralmente 10 pessoas ou menos), multifuncional e autogerenciável.</p>`,
  `<h3>3. Scrum – eventos</h3><table class="t"><tr><th>Evento</th><th>Para quê</th><th>Duração máx. (Sprint de 1 mês)</th></tr>
   <tr><td><b>Sprint</b></td><td>contêiner dos eventos; gera um incremento</td><td>até 1 mês</td></tr><tr><td>Sprint Planning</td><td>definir o objetivo e o trabalho da Sprint</td><td>8 h</td></tr>
   <tr><td>Daily Scrum</td><td>inspecionar o progresso e adaptar o plano do dia</td><td><b>15 min</b></td></tr><tr><td>Sprint Review</td><td>mostrar o incremento aos stakeholders e adaptar o backlog</td><td>4 h</td></tr>
   <tr><td>Sprint Retrospective</td><td>melhorar o <b>processo</b>/a forma de trabalhar</td><td>3 h</td></tr></table>`,
  { check: 'Em qual evento o time discute como melhorar a própria forma de trabalhar?', ops: ['Sprint Review', 'Sprint Retrospective', 'Daily Scrum'], c: 1, exp: 'Retrospectiva = processo. Review = produto (incremento) com os stakeholders.' },
  `<h3>4. Scrum – artefatos e Kanban</h3><ul><li><b>Product Backlog</b>: lista ordenada de tudo o que pode ser feito no produto (compromisso: <b>Meta do Produto</b>).</li>
   <li><b>Sprint Backlog</b>: o que foi selecionado para a Sprint + plano (compromisso: <b>Meta da Sprint</b>).</li>
   <li><b>Incremento</b>: resultado utilizável (compromisso: <b>Definição de Pronto</b>).</li></ul>
   <p><b>Kanban</b>: quadro visual do fluxo (a fazer → fazendo → feito), com <b>limite de trabalho em progresso (WIP)</b> e foco no fluxo contínuo, sem sprints fixas.</p>`,
  `<h3>5. Design thinking</h3><p>Abordagem de inovação <b>centrada no ser humano</b>, que combina o desejável (pessoas), o viável (negócio) e o factível (tecnologia).</p>
   <table class="t"><tr><td>1. Empatia / imersão</td><td>entender profundamente o usuário (entrevistas, observação)</td></tr><tr><td>2. Definição</td><td>formular o problema certo</td></tr>
   <tr><td>3. Ideação</td><td>gerar muitas ideias (brainstorming), sem julgar</td></tr><tr><td>4. Prototipação</td><td>tornar a ideia tangível, rápido e barato</td></tr><tr><td>5. Teste</td><td>validar com usuários e iterar</td></tr></table>
   <p>Pensamento <b>divergente</b> (abrir opções) e <b>convergente</b> (escolher) se alternam.</p>`,
  `<h3>6. OKR, MVP e pensamento computacional</h3><ul><li><b>OKR</b>: <b>Objective</b> (qualitativo, inspirador, "aonde ir") + <b>Key Results</b> (2 a 5 resultados <b>mensuráveis</b>, "como saber que chegamos"). Ciclos curtos (trimestrais), transparentes, ambiciosos.</li>
   <li><b>MVP</b> (produto mínimo viável): a menor versão que permite aprender com usuários reais.</li>
   <li><b>Pensamento computacional</b>: decomposição, reconhecimento de padrões, abstração e algoritmos.</li></ul>`,
  `<h3>7. Comportamentos digitais</h3><ul><li><b>Mindset de crescimento</b> (Carol Dweck): habilidades se desenvolvem com esforço, estratégia e feedback; erro = aprendizado. O <b>mindset fixo</b> vê o talento como imutável e evita desafios.</li>
   <li><b>Intraempreendedorismo</b>: agir como empreendedor <b>dentro</b> da organização (propor e tocar inovações).</li>
   <li><b>Inteligência emocional</b> (Goleman): autoconsciência, autocontrole, motivação, empatia e habilidades sociais.</li>
   <li><b>Aprendizagem contínua</b> (<i>lifelong learning</i>), <b>gestão do tempo</b> e <b>ODS</b> (17 Objetivos de Desenvolvimento Sustentável da ONU).</li></ul>`,
  `<h3>8. Pegadinhas da Cesgranrio</h3><ul><li>🚩 Inverter os valores do Manifesto ("documentação mais que software").</li><li>🚩 Achar que o Manifesto descarta o lado direito (só valoriza menos).</li>
   <li>🚩 Trocar PO (valor/backlog) com Scrum Master (facilitador).</li><li>🚩 Review × Retrospective.</li><li>🚩 Daily com 1 hora; Sprint de 3 meses.</li>
   <li>🚩 Design thinking começando pela prototipação (começa pela empatia).</li><li>🚩 Key Results vagos (têm de ser mensuráveis).</li></ul>`,
  { check: '"Aumentar o NPS de 40 para 60 até março" é, num OKR, um exemplo de:', ops: ['Objective', 'Key Result', 'Product Backlog'], c: 1, exp: 'É mensurável (número e prazo): Key Result. O Objective seria algo como "Encantar nossos clientes".' },
  `<h3>✅ Resumo para revisar</h3><p>1️⃣ Manifesto: indivíduos, software funcionando, colaboração, responder a mudanças (valem MAIS).<br>2️⃣ Scrum: PO (valor/backlog), SM (facilita), Developers (incremento).<br>3️⃣ Eventos: Sprint ≤ 1 mês, Planning, Daily 15 min, Review (produto), Retro (processo).<br>4️⃣ Artefatos: Product Backlog, Sprint Backlog, Incremento. Kanban: fluxo + limite WIP.<br>5️⃣ Design thinking: empatia → definição → ideação → protótipo → teste.<br>6️⃣ OKR: objetivo qualitativo + KRs mensuráveis. Mindset de crescimento: habilidades se desenvolvem.</p>`
]);
