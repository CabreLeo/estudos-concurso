materia({
  id: 'informatica', nome: 'Informática / Tecnologia', icone: '💻', cor: '#a855f7',
  pesos: { BB: 15, Caixa: 5 },
  resumo: 'No BB vale 15 questões (a matéria mais pesada junto com Vendas). Excel, segurança da informação, redes e noções de IA/dados são campeões.',
  topicos: [
  {
    id: 'excel', titulo: 'Excel: fórmulas que mais caem', min: 5,
    aula: [],   // a aula fica em conteudo/aulas/informatica.js
    questoes: [
      { q: 'No Excel, qual o resultado da fórmula =2+3*2^2 ?',
        a: ['14', '20', '50', '100', '11'], c: 0,
        e: ['Correta: potência primeiro (4), depois multiplicação (12), depois soma (14).', '(2+3)*... ignorou a ordem.', '(2+3*2)^2 = 64; não confere de qualquer forma.', '((2+3)*2)^2 = 100: ignora a precedência.', 'Não confere.'] },
      { q: 'A célula C1 contém =A1+$B$1. Ao copiar C1 para D2, a fórmula fica:',
        a: ['=B2+$B$1', '=A1+$B$1', '=B2+$C$2', '=A2+$B$1', '=B1+$B$2'], c: 0,
        e: ['Correta: A1 anda 1 coluna e 1 linha (B2); $B$1 é absoluta.', 'A parte relativa muda ao copiar.', '$B$1 não muda.', 'Também muda a coluna (A → B).', 'Não confere.'] },
      { q: 'A diferença entre =SOMA(A1:A4) e =SOMA(A1;A4) é que:',
        a: ['a primeira soma A1, A2, A3 e A4; a segunda soma apenas A1 e A4', 'as duas somam A1, A2, A3 e A4, pois ":" e ";" são equivalentes', 'a primeira soma apenas A1 e A4; a segunda soma A1, A2, A3 e A4', 'a primeira soma A1, A2, A3 e A4; a segunda retorna o erro #VALOR!', 'a primeira multiplica de A1 até A4; a segunda soma apenas A1 e A4'], c: 0,
        e: ['Correta: ":" = intervalo; ";" = células separadas.', 'Fazem coisas diferentes.', 'Invertido.', 'É válida.', 'SOMA soma.'] },
      { q: 'Para contar quantas células de A1:A20 estão preenchidas com qualquer conteúdo (texto ou número), usa-se:',
        a: ['=CONT.VALORES(A1:A20)', '=CONT.NÚM(A1:A20)', '=CONTAR.VAZIO(A1:A20)', '=SOMA(A1:A20)', '=CONT.SE(A1:A20)'], c: 0,
        e: ['Correta.', 'CONT.NÚM conta só números.', 'Conta as vazias.', 'SOMA soma os números.', 'CONT.SE precisa de critério e conta só o que o atende.'] },
      { q: 'A fórmula =SE(B2>=7;"Aprovado";"Reprovado"), com B2 = 6,5, retorna:',
        a: ['Reprovado', 'Aprovado', '#VALOR!', 'FALSO', '6,5'], c: 0,
        e: ['Correta: 6,5 não é ≥ 7 → retorna o valor_se_falso.', 'Seria se B2 ≥ 7.', 'Não há erro de tipo.', 'SE retorna o texto indicado, não FALSO.', 'Não.'] },
      { q: 'Ao usar PROCV para buscar um código que não existe na tabela, com correspondência exata, o Excel exibe:',
        a: ['#N/D', '#DIV/0!', '#REF!', '#NOME?', '0'], c: 0,
        e: ['Correta.', 'Divisão por zero.', 'Referência inválida.', 'Nome de função errado.', 'Não retorna zero.'] },
      { q: 'A função PROCV procura o valor desejado:',
        a: ['na primeira coluna da tabela indicada', 'na última coluna da tabela', 'na primeira linha da tabela', 'em qualquer coluna, automaticamente', 'apenas em outra planilha'], c: 0,
        e: ['Correta (para buscar na primeira LINHA existe o PROCH).', 'Não.', 'Isso é PROCH.', 'Não: só na primeira coluna.', 'Pode ser na mesma planilha.'] },
      { q: 'Se A1 = "Banco" e B1 = "Central", a fórmula =A1&" "&B1 retorna:',
        a: ['Banco Central', 'BancoCentral', '#VALOR!', 'A1 B1', '0'], c: 0,
        e: ['Correta: & concatena, e " " insere o espaço.', 'Faltaria o espaço.', 'Concatenar texto não dá erro.', 'Não.', 'Não.'] },
      { q: 'Na fórmula =$A1*B$2, ao copiá-la, ficam travadas:',
        a: ['a coluna A no primeiro termo e a linha 2 no segundo', 'as duas células inteiras, nos dois termos da fórmula', 'a linha 1 no primeiro termo e a coluna B no segundo', 'nada fica travado, pois falta o $ antes da linha e da coluna', 'apenas a célula B2 inteira, e o primeiro termo fica livre'], c: 0,
        e: ['Correta: o $ trava o que vem logo depois dele.', 'Seria $A$1 e $B$2.', 'Invertido.', 'Há travas parciais.', 'Não.'] },
      { q: 'A mensagem #DIV/0! aparece quando:',
        a: ['uma fórmula tenta dividir um número por zero ou por célula vazia', 'o nome da função foi digitado de forma errada na fórmula', 'a coluna é estreita demais para mostrar o número inteiro', 'a função PROCV não encontrou o valor procurado na tabela', 'há texto numa célula usada em uma soma com o operador +'], c: 0,
        e: ['Correta.', 'Isso gera #NOME?.', 'Isso mostra #####.', 'Isso gera #N/D.', 'Isso gera #VALOR!.'] }
    ]
  },
  {
    id: 'seguranca', titulo: 'Segurança da informação e golpes', min: 5,
    aula: [],   // a aula fica em conteudo/aulas/informatica.js
    questoes: [
      { q: 'O código malicioso que criptografa os dados do usuário e exige pagamento de resgate para liberá-los é o:',
        a: ['ransomware', 'spyware', 'worm', 'adware', 'keylogger'], c: 0,
        e: ['Correta.', 'Spyware espiona, não sequestra dados.', 'Worm se propaga pela rede.', 'Adware exibe propaganda.', 'Keylogger captura as teclas digitadas.'] },
      { q: 'Diferentemente do vírus, o worm:',
        a: ['propaga-se automaticamente pelas redes, sem precisar de um arquivo hospedeiro', 'precisa ser anexado a um arquivo e executado pelo usuário para se propagar', 'é inofensivo, pois apenas se copia sem alterar nem consumir recursos', 'só ataca celulares, explorando falhas dos aplicativos de mensagens', 'é um tipo de firewall que bloqueia o tráfego malicioso da rede'], c: 0,
        e: ['Correta.', 'Isso descreve o vírus.', 'Worms consomem recursos e abrem caminho para ataques.', 'Ataca qualquer sistema vulnerável.', 'Não.'] },
      { q: 'Um cliente recebe e-mail com a logo do banco pedindo que clique num link e "atualize sua senha". Trata-se de:',
        a: ['phishing', 'backup', 'firewall', 'criptografia', 'ransomware'], c: 0,
        e: ['Correta: mensagem falsa para capturar dados.', 'Não.', 'Firewall é proteção.', 'Criptografia é proteção.', 'Ransomware sequestra dados; o golpe aqui é a captura de senha.'] },
      { q: 'O ataque que deixa o site de um banco fora do ar, sobrecarregando-o com requisições, afeta principalmente qual princípio?',
        a: ['Disponibilidade', 'Confidencialidade', 'Integridade', 'Não repúdio', 'Autenticidade'], c: 0,
        e: ['Correta: ataque de negação de serviço (DoS/DDoS).', 'Não houve acesso indevido a dados.', 'Os dados não foram alterados.', 'Não.', 'Não.'] },
      { q: 'A assinatura digital garante:',
        a: ['autenticidade, integridade e não repúdio', 'apenas confidencialidade', 'disponibilidade do documento', 'que ninguém possa ler o documento', 'que o documento não tenha vírus'], c: 0,
        e: ['Correta.', 'Sigilo exige criptografar com a chave pública do destinatário; a assinatura sozinha não garante.', 'Não.', 'Não: a assinatura não esconde o conteúdo.', 'Não.'] },
      { q: 'Na criptografia assimétrica:',
        a: ['usa-se um par de chaves: uma pública e uma privada', 'usa-se uma única chave, compartilhada pelas duas partes', 'não há chaves: a segurança vem do algoritmo secreto', 'a chave privada deve ser divulgada a todos os contatos', 'só se usa senha numérica, trocada a cada nova mensagem'], c: 0,
        e: ['Correta.', 'Isso é a simétrica.', 'Não.', 'A privada é secreta; a pública é divulgada.', 'Não.'] },
      { q: 'O firewall tem como função principal:',
        a: ['controlar e filtrar o tráfego de rede segundo regras definidas', 'remover vírus de arquivos já infectados e colocá-los em quarentena', 'fazer backup automático dos arquivos alterados desde o último backup', 'criptografar o disco rígido para proteger os dados em caso de roubo', 'acelerar a conexão com a internet, guardando páginas em cache'], c: 0,
        e: ['Correta.', 'Isso é função do antivírus.', 'Não.', 'Não.', 'Não.'] },
      { q: 'O backup que copia apenas os arquivos alterados desde o último backup COMPLETO é o:',
        a: ['diferencial', 'incremental', 'completo', 'espelhado', 'em nuvem'], c: 0,
        e: ['Correta.', 'O incremental considera o último backup de QUALQUER tipo.', 'O completo copia tudo.', 'Espelhamento copia em tempo real.', 'Nuvem é local, não tipo.'] },
      { q: 'O programa que registra as teclas digitadas pelo usuário para capturar senhas é o:',
        a: ['keylogger', 'screenlogger', 'adware', 'worm', 'bot'], c: 0,
        e: ['Correta.', 'Screenlogger captura a tela/cliques.', 'Adware mostra anúncios.', 'Worm se propaga.', 'Bot é controlado remotamente.'] },
      { q: 'A autenticação de dois fatores combina, por exemplo:',
        a: ['uma senha (algo que você sabe) e um código no celular (algo que você tem)', 'duas senhas diferentes (as duas são algo que você sabe), digitadas em sequência', 'o nome de usuário (identificação) e a senha (algo que você sabe), juntos', 'dois endereços de e-mail diferentes, ambos cadastrados na mesma conta', 'a mesma senha digitada duas vezes, para confirmar que não houve erro'], c: 0,
        e: ['Correta: fatores de categorias diferentes.', 'Duas senhas são o mesmo fator (saber).', 'Usuário não é fator de autenticação.', 'Não.', 'Não.'] }
    ]
  }
  ]
});
