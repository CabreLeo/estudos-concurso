"""Monta conteudo/simulados/caixa2024.js a partir das questões extraídas (corrige formatação) e das
estatísticas anônimas de classificação. Textos-base de terceiros NÃO entram: só referência e região no PDF."""
import json, re, sys
SCR = sys.argv[1]; SAIDA = sys.argv[2]
q = json.load(open(SCR + '/caixa2024_q.json', encoding='utf-8'))['questoes']
cl = json.load(open(SCR + '/caixa2024_classificacao.json', encoding='utf-8'))

MATERIA = [(1, 5, 'portugues'), (6, 10, 'ingles'), (11, 15, 'matfin'), (16, 20, 'probest'), (21, 25, 'etica'),
           (26, 40, 'bancarios'), (41, 45, 'informatica'), (46, 50, 'digitais'), (51, 60, 'vendas')]
NOME_DISC = {'portugues': 'Língua Portuguesa', 'ingles': 'Língua Inglesa', 'matfin': 'Matemática Financeira',
             'probest': 'Noções de Probabilidade e Estatística', 'etica': 'Comportamentos Éticos e Compliance',
             'bancarios': 'Conhecimentos Bancários', 'informatica': 'Conhecimentos de Tecnologia da Informação e Comunicação',
             'digitais': 'Conhecimentos e Comportamentos Digitais', 'vendas': 'Atendimento Bancário'}
# tópico do app mais próximo (para o "programar reforço"); None = só a matéria
TOPICO = {5: 'crase', 11: 'jurossimples', 12: 'juroscompostos', 13: 'juroscompostos', 14: 'juroscompostos', 15: 'juroscompostos',
          16: 'medidas', 17: 'medidas', 18: 'probabilidade', 19: 'probabilidade', 20: 'medidas',
          21: 'pld_lgpd', 22: 'pld_lgpd', 23: 'pld_lgpd', 24: 'pld_lgpd', 25: 'pld_lgpd',
          26: 'produtos', 28: 'sfn', 29: 'sfn', 30: 'sfn', 31: 'sfn', 32: 'sfn', 33: 'sfn', 34: 'sfn', 35: 'sfn',
          37: 'sfn', 38: 'produtos', 39: 'produtos', 40: 'produtos', 42: 'seguranca', 41: 'seguranca',
          44: 'agil', 46: 'agil', 47: 'agil', 48: 'agil', 49: 'agil', 50: 'agil',
          51: 'tecnicas', 53: 'tecnicas', 54: 'tecnicas', 56: 'tecnicas', 52: 'atendimento', 55: 'atendimento',
          57: 'atendimento', 58: 'atendimento', 59: 'atendimento', 60: 'atendimento'}
# questões 27 (fintechs) e 36 (bitcoin) são de atualidades no app
TOPICO_MATERIA = {27: 'atualidades', 36: 'atualidades'}

def materia(n):
    for a, b, m in MATERIA:
        if a <= n <= b: return m

def fmt(t):
    t = re.sub(r'\b([1-9])a (?=\w)', r'\1ª ', t)
    t = re.sub(r'\b(Lei|Circular|Resolução|Decreto) no (?=\d)', r'\1 nº ', t)
    return t

out = []
for x in q:
    n = x['n']; en = fmt(x['enunciado']); alts = [fmt(a) for a in x['alternativas']]
    if n == 15:
        alts = [re.sub(r'\s*(Dado|1,056 = 1,34)\s*', ' ', a).strip() for a in alts]
        en += '<div class="dado">Dado: 1,05<sup>6</sup> = 1,34</div>'
    if n == 20:
        alts = [re.sub(r'\s*(Dado|2 1 414 = ,)\s*', ' ', a).strip() for a in alts]
        en += '<div class="dado">Dado: √2 = 1,414</div>'
    if n == 16:
        ini = en.index('Valor da carteira'); fim = en.index('A mediana')
        tab = ('<table class="t"><tr><th>Produto</th><th>Valor da carteira (em bilhões de reais)</th></tr>'
               '<tr><td>Comercial</td><td>31,9</td></tr><tr><td>FIES</td><td>51,7</td></tr><tr><td>Habitação</td><td>523,8</td></tr>'
               '<tr><td>Minha Casa Minha Vida (Faixa 1)</td><td>9,5</td></tr><tr><td>Rural</td><td>8,4</td></tr>'
               '<tr><td>Saneamento e Infraestrutura</td><td>95,4</td></tr></table>')
        en = en[:ini] + tab + en[fim:]
    if n == 44: en = re.sub(r' (P[1-5]):', r'<br><b>\1:</b>', en)
    if n == 49: en = re.sub(r' (1ª|2ª) Situação:', r'<br><b>\1 Situação:</b>', en)
    if n == 51: en = re.sub(r' \((i{1,3})\) ', r'<br>(\1) ', en)
    if n == 56: en = re.sub(r' (Cliente [PQ]):', r'<br><b>\1:</b>', en)
    m = TOPICO_MATERIA.get(n, materia(n))
    out.append({'n': n, 'd': materia(n), 'm': m, 't': TOPICO.get(n), 'q': en, 'a': alts, 'c': x['gabarito'],
                'texto': 'lp' if n <= 5 else ('en' if n <= 10 else None)})
assert all(len(o['a']) == 5 and o['c'] is not None for o in out) and len(out) == 60

polos = [{'uf': p['uf'], 'polo': p['polo'], 'cv': p['corteVaga'], 'cr': p['corteCR'], 'h': p['hist']} for p in cl['polos']]
prova = {
  'id': 'caixa2024', 'nome': 'Caixa 2024 – Técnico Bancário Novo',
  'banca': 'Fundação Cesgranrio', 'data': '2024-05-26', 'tempoMin': 240,
  'credito': 'Questões: Fundação Cesgranrio, Caixa Econômica Federal – Concurso Público Edital nº 01/2024/NM, Prova 1 – Técnico Bancário Novo, Gabarito 1, aplicada em 26/05/2024. Gabarito divulgado pela banca.',
  'caderno': 'https://arquivos.qconcursos.com/prova/arquivo_prova/109980/cesgranrio-2024-caixa-tecnico-bancario-novo-prova.pdf',
  'disciplinas': [{'d': m, 'nome': NOME_DISC[m], 'de': a, 'ate': b} for a, b, m in MATERIA],
  'blocos': [{'nome': 'Conhecimentos Básicos', 'de': 1, 'ate': 25}, {'nome': 'Conhecimentos Específicos', 'de': 26, 'ate': 60}],
  'regras': 'Edital 01/2024/NM, item 7.1.1.4: elimina quem fizer menos de 50% do total (30 pontos), menos de 50% em Conhecimentos Básicos (12,5) ou menos de 50% em Conhecimentos Específicos (17,5). A classificação usa só os pontos da prova objetiva, por polo.',
  'textos': {
    'lp': {'titulo': 'Transporte movido a energia limpa tem a necessidade de investimento para o combate às mudanças climáticas',
           'fonte': 'GONÇALVES, D. Revista Fórum Brasil de Gestão Ambiental. Disponível em: https://revistafbga.com.br/transporte-movido-a-energia-limpa/. Acesso em: 2 mar. 2024. Adaptado.',
           'pagina': 4, 'regioes': [{'pag': 4, 'x0': 40, 'x1': 297, 'y0': 125, 'y1': 775}, {'pag': 4, 'x0': 300, 'x1': 590, 'y0': 60, 'y1': 248}],
           'confere': 'Transporte movido a energia limpa'},
    'en': {'titulo': 'The new cost of living in New Mexico',
           'fonte': 'Available at: https://www.kob.com/new-mexico/the-new-cost-of-living-in-new-mexico/. Retrieved on: Mar 1, 2024. Adapted.',
           'pagina': 6, 'regioes': [{'pag': 6, 'x0': 40, 'x1': 297, 'y0': 96, 'y1': 775}],
           'confere': 'The new cost of living in New Mexico'}},
  'classificacao': {'fonte': 'Resultado final homologado (DOU de 06/08/2024, Edital nº 9/2024/NM), Técnico Bancário Novo, exceto polos do RS. Só estatísticas anônimas: notas dos classificados (vagas + cadastro reserva) por polo.',
                    'total': cl['totalClassificados'], 'nacional': cl['nacional'], 'polos': polos},
  'questoes': out}
js = '/* Prova real – ' + prova['credito'] + '\n   Gerado por script; não editar à mão. */\nSIMULADOS.push(' + json.dumps(prova, ensure_ascii=False, separators=(',', ':')) + ');\n'
open(SAIDA, 'w', encoding='utf-8', newline='\n').write(js)
print('ok', len(js) // 1024, 'KB')
