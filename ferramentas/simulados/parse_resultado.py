# Lê o resultado (texto não confiável) e gera SÓ estatísticas anônimas por polo: notas da ampla concorrência
# nas vagas e no cadastro reserva. Inscrições servem só para tirar duplicatas e não são gravadas.
import re, json, sys, collections
txt = open(sys.argv[1], encoding='utf-8').read()
txt = re.sub(r'\s+', ' ', txt)
cab = re.compile(r'(\d+) TÉCNICO BANCÁRIO NOVO(.{0,40}?) / ([A-Z]{2})-\s?(.+?) / ((?:AC|PCD|PPP)(?:/(?:PCD|PPP))*)( - CADASTRO RESERVA)?:')
ms = list(cab.finditer(txt))
i_vagas = txt.index('CLASSIFICADOS - VAGAS')
i_cr = re.search(r'CADASTRO RESERVA (?=\d+ TÉCNICO)', txt[i_vagas:]).start() + i_vagas
print('seções:', i_vagas, i_cr)
polos = collections.OrderedDict()
vistos = {}   # inscrição -> (polo, nota) para contagem nacional sem duplicar
for i, m in enumerate(ms):
    if 'TECNOLOGIA' in m.group(2): continue            # só o Técnico Bancário Novo (não TI)
    uf, polo, cota, cr = m.group(3), m.group(4).strip(), m.group(5), bool(m.group(6)) or m.start() > i_cr
    seg = txt[m.end(): ms[i + 1].start() if i + 1 < len(ms) else len(txt)]
    regs = re.findall(r'(\d{10});\s*(\d{1,2},\d)', seg)
    k = uf + '|' + polo
    p = polos.setdefault(k, {'uf': uf, 'polo': polo, 'vagaAC': [], 'crAC': [], 'todos': {}})
    for insc, nota in regs:
        n = float(nota.replace(',', '.'))
        p['todos'][insc] = n
        vistos[insc] = n
        if cota == 'AC': (p['crAC'] if cr else p['vagaAC']).append(n)
saida = []
for k, p in polos.items():
    notas = sorted(p['todos'].values(), reverse=True)
    hist = collections.Counter(int(round(x)) for x in notas)
    saida.append({'uf': p['uf'], 'polo': p['polo'].title(),
                  'corteVaga': min(p['vagaAC']) if p['vagaAC'] else None,
                  'corteCR': min(p['crAC']) if p['crAC'] else None,
                  'nVaga': len(p['vagaAC']), 'nCR': len(p['crAC']), 'nTotal': len(notas),
                  'hist': {str(s): c for s, c in sorted(hist.items(), reverse=True)}})
nac = collections.Counter(int(round(x)) for x in vistos.values())
json.dump({'polos': saida, 'nacional': {str(s): c for s, c in sorted(nac.items(), reverse=True)}, 'totalClassificados': len(vistos)},
          open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)
print('polos', len(saida), 'classificados TBN', len(vistos))
for p in saida[:6]: print(p['uf'], p['polo'], 'corte vaga', p['corteVaga'], 'corte CR', p['corteCR'], 'n', p['nVaga'], p['nCR'], p['nTotal'])
semcorte = [p['polo'] for p in saida if p['corteVaga'] is None]
print('polos sem corte de vaga AC:', len(semcorte), semcorte[:5])
