materia({
  id: 'portugues', nome: 'Língua Portuguesa', icone: '📝', cor: '#4f8cff',
  pesos: { BB: 10, Caixa: 5 },
  resumo: 'A Cesgranrio cobra muita interpretação de texto e gramática aplicada: crase, concordância, regência, pontuação e conectivos.',
  topicos: [
  {
    id: 'crase', titulo: 'Crase sem medo', min: 4,
    aula: [],   // a aula fica em conteudo/aulas/portugues.js
    questoes: [
      { q: 'Assinale a frase em que o acento grave (crase) está empregado corretamente.',
        a: ['O cliente chegou à agência às 10h.', 'O gerente começou à atender os clientes.', 'Entreguei o documento à ele.', 'O empréstimo será pago à prazo.', 'Fiquei frente à frente com o diretor.'], c: 0,
        e: ['Correta: "chegar a" + "a agência" (ao banco) e hora determinada (às 10h).', 'Antes de verbo (atender) não há crase.', 'Antes de pronome pessoal (ele) não há crase – e "ele" é masculino.', '"Prazo" é masculino: pagar a prazo.', 'Palavras repetidas (frente a frente) não levam crase.'] },
      { q: 'Em "Refiro-me ___ proposta enviada ___ cinco dias, e não ___ que chegou ontem", as lacunas são preenchidas, respectivamente, por:',
        a: ['à – há – àquela', 'a – à – aquela', 'à – a – aquela', 'a – há – àquela', 'à – à – àquela'], c: 0,
        e: ['Correta: referir-se A + A proposta = à; tempo passado = há; referir-se A + AQUELA = àquela.', '"Referir-se a" exige preposição e "proposta" aceita artigo: é "à". Tempo passado é "há".', 'Tempo decorrido se escreve com "há" (verbo haver). E "referir-se a aquela" vira "àquela".', 'Falta a crase em "à proposta" (refiro-me ao pedido → à proposta).', '"À cinco dias" está errado: tempo passado é "há cinco dias".'] },
      { q: 'O acento indicativo de crase é OBRIGATÓRIO em:',
        a: ['Saímos às pressas da reunião.', 'Entreguei o relatório à minha supervisora.', 'Fui até à porta do cofre.', 'Mandei um e-mail à Carla.', 'Ela se dirigiu a pessoas na fila.'], c: 0,
        e: ['Correta: "às pressas" é locução adverbial feminina – crase obrigatória.', 'O acento está certo, mas é facultativo: antes de possessivo feminino tanto faz (a/à minha supervisora).', 'O acento está certo, mas é facultativo: depois de "até" tanto faz (até a/à porta).', 'O acento está certo, mas é facultativo: antes de nome próprio feminino de pessoa tanto faz.', '"a" no singular antes de palavra no plural (pessoas): não há crase.'] },
      { q: 'Qual frase NÃO deve receber acento grave no "a" destacado: "Vou A ___"?',
        a: ['Vou A Roma no próximo mês.', 'Vou A Bahia nas férias.', 'Vou A agência central.', 'Vou A reunião das 15h.', 'Vou A praia no domingo.'], c: 0,
        e: ['Correta: "volto DE Roma" → sem artigo → sem crase ("vou A, volto DE, crase pra quê?").', '"Volto DA Bahia" → tem artigo → "à Bahia".', 'Agência aceita artigo (vou ao banco → à agência).', 'Reunião aceita artigo: vou à reunião.', '"Volto da praia" → à praia.'] },
      { q: 'Assinale a opção em que o uso da crase está INCORRETO.',
        a: ['O atendimento vai das 10h às 16h.', 'Ele é sensível à crítica.', 'Fizemos um bife à milanesa.', 'Atendemos à todos com prioridade.', 'Àquela altura, o caixa já havia fechado.'], c: 3,
        e: ['Correto: horas determinadas, com "das… às".', 'Correto: "sensível a" + "a crítica".', 'Correto: "à moda milanesa" – crase mesmo com "moda" oculta.', 'INCORRETO (é a resposta): "todos" é pronome masculino/plural, não aceita artigo "a".', 'Correto: preposição "a" + pronome "aquela" = àquela.'] },
      { q: 'Em "O cliente fez a solicitação ___ uma atendente ___ três horas da tarde", as lacunas ficam corretas com:',
        a: ['a – às', 'à – às', 'a – as', 'à – as', 'há – às'], c: 0,
        e: ['Correta: antes do artigo indefinido "uma" não há crase; hora determinada leva crase (às três horas).', 'Não há crase antes de "uma" (artigo indefinido não se junta com o artigo "a").', 'Hora determinada exige crase: às três horas.', 'Erra as duas lacunas.', '"Há" é do verbo haver (tempo passado), não cabe aqui.'] },
      { q: 'O sinal de crase foi usado de acordo com a norma-padrão em:',
        a: ['Ficou cara à cara com o problema.', 'Daqui à duas semanas sai o resultado.', 'Pediu informações à atendente do caixa.', 'Estou disposto à colaborar.', 'Ele se referiu à Vossa Senhoria.'], c: 2,
        e: ['Palavras repetidas: cara a cara, sem crase.', 'Tempo futuro e numeral: "daqui a duas semanas", sem crase.', 'Correta: pedir algo A alguém + A atendente → à atendente (ao atendente).', 'Antes de verbo não há crase.', 'Pronome de tratamento "Vossa Senhoria" não admite artigo: sem crase.'] },
      { q: 'Em qual alternativa a crase é facultativa?',
        a: ['Chegamos à conclusão certa.', 'Voltarei à noite.', 'Obedeça às normas internas.', 'Dirigiu-se à sua mesa.', 'A reunião será às 9h.'], c: 3,
        e: ['Obrigatória: "chegar a" + "a conclusão".', 'Obrigatória: locução "à noite".', 'Obrigatória: "obedecer a" + "as normas".', 'Correta: antes de pronome possessivo feminino (sua) a crase é facultativa.', 'Obrigatória: hora determinada.'] },
      { q: 'Assinale a frase CORRETA quanto ao acento grave.',
        a: ['Este curso de ensino à distância é ótimo.', 'O gerente deu início à reunião.', 'Ela fez o pagamento à vista e à prazo.', 'Começou à trabalhar no banco.', 'Fiz uma pergunta à alguém da equipe.'], c: 1,
        e: ['Tradicionalmente "a distância" sem determinação fica sem crase; a banca costuma considerar errado.', 'Correta: "dar início a" + "a reunião".', '"Prazo" é masculino: a prazo.', 'Antes de verbo não há crase.', 'Antes do pronome indefinido "alguém" não há crase.'] },
      { q: 'A frase "Os clientes devem estar atentos ___ regras de segurança e ___ tentativas de golpe" é completada corretamente por:',
        a: ['às – às', 'as – as', 'à – à', 'as – às', 'a – à'], c: 0,
        e: ['Correta: "atentos a" + "as regras" e "as tentativas" → às, às.', 'Falta a preposição exigida por "atentos a".', 'Singular "à" não concorda com palavras no plural.', 'Os dois termos dependem de "atentos a": crase nos dois.', 'Não concorda em número.'] }
    ]
  },
  {
    id: 'concordancia', titulo: 'Concordância verbal: as pegadinhas', min: 5,
    aula: [],   // a aula fica em conteudo/aulas/portugues.js
    questoes: [
      { q: 'Assinale a frase que segue a norma-padrão quanto à concordância verbal.',
        a: ['Haviam várias propostas sobre a mesa.', 'Fazem três meses que abri a conta.', 'Devem haver alternativas mais baratas.', 'Existem várias formas de investir.', 'Houveram muitos saques no fim de semana.'], c: 3,
        e: ['"Haver" = existir é impessoal: "Havia várias propostas".', '"Fazer" indicando tempo é impessoal: "Faz três meses".', 'O auxiliar fica no singular junto com "haver": "Deve haver alternativas".', 'Correta: "existir" é pessoal e concorda com o sujeito "várias formas".', '"Houve muitos saques" – singular.'] },
      { q: 'Em qual frase o verbo deveria estar no PLURAL?',
        a: ['Precisa-se de caixas experientes.', 'Vende-se apartamentos no centro.', 'Trata-se de questões complexas.', 'Confia-se em bons profissionais.', 'Assiste-se a muitos filmes aqui.'], c: 1,
        e: ['"Precisar de" tem preposição: SE indeterminador, singular.', 'Correta: "vender" é transitivo direto, SE apassivador → "Vendem-se apartamentos" (apartamentos são vendidos).', '"Tratar-se de": singular sempre.', '"Confiar em" tem preposição: singular.', '"Assistir a" tem preposição: singular.'] },
      { q: '"___ mais de um erro no relatório, mas ___ dois dias que ninguém revisa." Complete:',
        a: ['Houve – faz', 'Houveram – fazem', 'Houve – fazem', 'Houveram – faz', 'Houveram – faziam'], c: 0,
        e: ['Correta: "haver" = existir e "fazer" = tempo decorrido são impessoais: singular.', 'Os dois verbos são impessoais: singular.', '"Fazer" com tempo também fica no singular.', '"Haver" = existir não vai ao plural.', 'Os dois estão errados.'] },
      { q: 'Marque a concordância INCORRETA.',
        a: ['Mais de um funcionário faltou.', 'A maioria dos clientes preferiu o aplicativo.', 'O diretor e o gerente aprovaram o crédito.', 'Faltava dois documentos para abrir a conta.', 'Fui eu que conferi o caixa.'], c: 3,
        e: ['Correta: "mais de um" pede singular.', 'Correta: coletivo partitivo admite singular ou plural.', 'Correta: sujeito composto antes do verbo → plural.', 'INCORRETA (resposta): o sujeito é "dois documentos" (posposto) → "Faltavam dois documentos".', 'Correta: com "que", o verbo concorda com o antecedente "eu".'] },
      { q: 'Assinale a frase correta.',
        a: ['Aluga-se salas comerciais.', 'Consertam-se celulares.', 'Precisam-se de vendedores.', 'Tratam-se de casos isolados.', 'Necessitam-se de recursos.'], c: 1,
        e: ['"Alugam-se salas" (salas são alugadas).', 'Correta: voz passiva sintética, concorda com "celulares".', 'Com preposição (precisar DE) fica no singular: "Precisa-se de".', '"Trata-se de" – sempre singular.', '"Necessita-se de" – singular, há preposição.'] },
      { q: 'Em "___ de ser feitas novas contratações, pois ___ problemas no atendimento", o preenchimento correto é:',
        a: ['Hão – há', 'Há – hão', 'Hão – hão', 'Há – há', 'Hão – houveram'], c: 0,
        e: ['Correta: "haver de" (= ter de) é pessoal e concorda com "novas contratações" → "hão de"; "haver" = existir → "há".', '"Há de ser feitas" erra a concordância com o sujeito plural; "hão problemas" erra o impessoal.', '"Haver" = existir não vai ao plural.', '"Haver de" + infinitivo concorda com o sujeito plural.', '"Houveram" está errado.'] },
      { q: 'Qual frase apresenta ERRO de concordância?',
        a: ['Podem existir falhas no sistema.', 'Pode haver falhas no sistema.', 'Devem ocorrer mudanças no edital.', 'Vão haver mudanças no edital.', 'Deve haver mudanças no edital.'], c: 3,
        e: ['Correta: "existir" é pessoal; o auxiliar vai ao plural.', 'Correta: "haver" impessoal, auxiliar no singular.', 'Correta: "ocorrer" concorda com "mudanças".', 'ERRADA (resposta): com "haver" = existir o auxiliar também fica no singular → "Vai haver".', 'Correta.'] },
      { q: '"Os Estados Unidos ___ a taxa de juros, e o Brasil ___ atento." Complete corretamente:',
        a: ['elevaram – ficou', 'elevou – ficou', 'elevaram – ficaram', 'elevou – ficaram', 'elevava – ficavam'], c: 0,
        e: ['Correta: nome próprio no plural com artigo plural ("Os Estados Unidos") → verbo no plural; "o Brasil" → singular.', 'Com o artigo "os", o verbo vai ao plural.', '"O Brasil" é singular.', 'Inverte as duas concordâncias.', 'Erra a segunda concordância.'] },
      { q: 'Assinale a frase em que a concordância está correta.',
        a: ['Sobrou poucas vagas no curso.', 'É necessário paciência.', 'Bastava duas assinaturas.', 'Chegou os novos cartões.', 'Ocorreu muitos problemas.'], c: 1,
        e: ['Sujeito posposto: "Sobraram poucas vagas".', 'Correta: "é necessário" fica invariável quando o substantivo vem sem artigo/determinante.', '"Bastavam duas assinaturas".', '"Chegaram os novos cartões".', '"Ocorreram muitos problemas".'] },
      { q: 'Em "Cerca de mil clientes ___ ao novo aplicativo; ___-se as críticas recebidas", o correto é:',
        a: ['aderiram – analisaram', 'aderiu – analisou', 'aderiram – analisou', 'aderiu – analisaram', 'aderiram – analisa'], c: 0,
        e: ['Correta: "cerca de mil clientes" → plural; "analisaram-se as críticas" (as críticas foram analisadas) → plural.', 'O sujeito "cerca de mil clientes" é plural.', 'Voz passiva sintética concorda com "as críticas": analisaram-se.', 'Inverte as duas concordâncias.', '"Analisa-se as críticas" erra a passiva.'] }
    ]
  }
  ]
});
