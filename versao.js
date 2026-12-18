/* VERSÃO DO APP – é a ÚNICA coisa a mudar quando publicar alterações:
   1) aumente o "numero" e atualize a "data";
   2) acrescente NO INÍCIO de "historico" um item com o mesmo número, a data e as novidades (frases curtas).
   O histórico serve para a janela "O que há de novo" separar as novidades de cada versão
   quando alguém pula mais de uma versão de uma vez.
   O que fica entre as chaves { } precisa continuar no formato JSON (aspas duplas, vírgulas entre os itens).
   O app instalado compara este número com o do site; o sw.js usa o mesmo número no nome do cache. */
self.APP_VERSAO = {"numero": "1.7.3", "data": "2026-12-17",
 "novidades": ["Corrige a atualização que não funcionava para quem vinha da versão 1.7 ou anterior: o app ficava preso na versão antiga"],
 "historico": [
  {"numero": "1.7.3", "data": "2026-12-17", "novidades": ["Corrige a atualização que não funcionava para quem vinha da versão 1.7 ou anterior: o app ficava preso na versão antiga"]},
  {"numero": "1.7.2", "data": "2026-12-17", "novidades": ["Textos-base do BB: agora também é um botão só, que baixa o caderno oficial, salva uma cópia no celular e já importa"]},
  {"numero": "1.7.1", "data": "2026-12-17", "novidades": ["“Agora não” na atualização agora vale de verdade: o app continua na versão que você usa até tocar em Atualizar, mesmo fechando e abrindo", "Textos-base da Caixa: um botão só baixa o caderno oficial, salva uma cópia no celular e já importa", "Textos-base do BB: o link agora abre o PDF oficial da Cesgranrio (2 toques: baixar e escolher o arquivo)"]},
  {"numero": "1.7", "data": "2026-12-17", "novidades": ["Novo simulado: Banco do Brasil 2023 – Escriturário (Agente Comercial), 70 questões da Cesgranrio, com os pesos da prova (total de 100 pontos)", "Resultado do BB por microrregião (com a cidade de cada uma), usando as notas oficiais dos 6.363 classificados", "Simulados agora calculam a nota com o peso de cada questão e aplicam a regra de eliminação de cada edital (no BB, zerar uma disciplina elimina)"]},
  {"numero": "1.6.1", "data": "2026-12-17", "novidades": ["Correção: gabarito do simulado da Caixa 2024 nas questões 27 a 60 (estava com o gabarito de outro tipo de caderno). As notas dos simulados já feitos são recalculadas sozinhas."]},
  {"numero": "1.6", "data": "2026-12-17", "novidades": ["Simulado da prova real: Caixa 2024 – Técnico Bancário Novo (60 questões da Cesgranrio), sem correção até tocar em Finalizar", "Resultado com nota, situação (aprovado, lista de espera ou reprovado) e posição, calculadas com as notas oficiais dos classificados, por polo", "Detalhes por matéria e questão a questão, com o gabarito oficial", "Programar reforço: próximas aulas e mais questões dos assuntos em que você foi pior", "Textos de Português e Inglês: importe o caderno oficial uma vez e eles aparecem dentro das questões"]},
  {"numero": "1.5", "data": "2026-12-17", "novidades": ["Tutorial abre de novo, uma vez, quando uma atualização mudar o próprio tutorial", "Questões sem repetição: primeiro as que você nunca fez, depois as que errou e por último as que acertou; as respondidas há pouco ficam para depois", "Toque no 🍅: painel do foco com tempos, explicação e \"não mostrar novamente\" (também em ☰ > Foco)", "Gesto de voltar do celular volta à tela anterior e fecha menus e janelas, em vez de sair do app"]},
  {"numero": "1.4", "data": "2026-12-17", "novidades": ["Janela \"O que há de novo\" maior, separada por versão, que só fecha quando você tocar em fechar", "Aviso de atualização disponível com os botões Atualizar e Agora não", "Página Meu perfil: nível, XP que falta, sequência e quanto tempo falta para a meta do dia reiniciar (toque no \"Nv\" do topo ou em ☰ > Meu perfil)", "Tutorial novo: onde tocar para cada coisa e o que significa cada ícone do topo"]},
  {"numero": "1.3", "data": "2026-12-11", "novidades": ["Lembrete da meta todo dia às 18h (ative no convite da tela inicial ou no menu ☰)", "Notificação de teste no menu ☰"]},
  {"numero": "1.2", "data": "2026-12-11", "novidades": ["Questões revisadas: sem pistas na crase nem alternativa certa sempre mais longa", "Avisos do menu aparecem por cima", "Perguntas rápidas das aulas com ordem embaralhada"]},
  {"numero": "1.1", "data": "2026-12-11", "novidades": ["Botão \"Checar atualizações\" no menu ☰", "Tutorial em cartões e tamanho da letra no menu"]},
  {"numero": "1.0", "data": "2026-12-10", "novidades": ["Primeira versão: 10 matérias, 17 micro-aulas, 158 questões, XP, revisão dos erros e pomodoro", "App instalável no celular e funcionando sem internet"]}
 ]};
