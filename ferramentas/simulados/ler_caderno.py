"""Lê o caderno da Cesgranrio (PDF, dado não confiável) e gera JSON com as questões.
Textos-base de terceiros (jornal, revista) NÃO são copiados: só a referência e a página."""
import json, re, sys, pymupdf

pdf, saida, gabarito_txt = sys.argv[1], sys.argv[2], sys.argv[3]
doc = pymupdf.open(pdf)
MEIO = doc[3].rect.width / 2

def limpa(t):
    return t.replace('\t', ' ').replace(' ', ' ')

linhas = []   # (pagina, coluna, y, tipo, html)
for pn in range(3, len(doc)):          # questões começam na página 4
    pg = doc[pn]
    for b in pg.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            spans = [s for s in l['spans'] if s['text'].strip() or s['text'] == ' ']
            if not spans: continue
            x0, y0 = l['bbox'][0], l['bbox'][1]
            txt = ''.join(s['text'] for s in spans).strip()
            s0 = spans[0]
            if y0 > 770 or ('GABARITO 1' in txt) or txt.startswith('PROVA 1 - T') or txt == 'CAIXA ECONÔMICA FEDERAL' or txt == 'RASCUNHO':
                continue
            if 'TimesNewRoman' in s0['font'] and s0['size'] < 9 and txt.isdigit():
                continue                                   # numeração de linhas do texto-base
            col = 0 if x0 < MEIO - 5 else 1
            if s0['size'] >= 10.5 and s0['size'] < 11.5 and (s0['flags'] & 16) and txt.isdigit():
                tipo = 'num'
            elif s0['size'] >= 11.5 and (s0['flags'] & 16):
                tipo = 'secao'
            else:
                tipo = 'txt'
            html = ''
            for s in spans:
                t = limpa(s['text'])
                if (s['flags'] & 16) and tipo == 'txt' and t.strip():
                    html += '<b>' + t + '</b>'
                else:
                    html += t
            html = html.replace('</b><b>', '')
            linhas.append((pn + 1, col, y0, tipo, html, s0['size'], s0['flags']))

linhas.sort(key=lambda r: (r[0], r[1], r[2]))

# junta texto respeitando hifenização com hífen invisível (U+00AD)
def juntar(partes):
    out = ''
    for p in partes:
        p = p.rstrip()
        if not out: out = p; continue
        if out.endswith('­'): out = out[:-1] + p.lstrip()
        elif out.endswith('­</b>'): out = out[:-5] + p.lstrip().replace('<b>', '', 1) if p.lstrip().startswith('<b>') else out[:-5] + '</b>' + p.lstrip()
        else: out += ' ' + p.lstrip()
    return re.sub(r'\s+', ' ', out.replace('­', '')).strip()

questoes, secao, esperado = [], None, 1
textos = []                    # blocos de texto-base (só referência)
cur = None; bloco_txt = None
for pagina, col, y, tipo, html, size, flags in linhas:
    plain = re.sub('<[^>]+>', '', html).strip()
    if tipo == 'secao':
        if plain in ('CONHECIMENTOS BÁSICOS', 'CONHECIMENTOS ESPECÍFICOS'): continue
        secao = plain.title(); cur = None
        bloco_txt = {'secao': secao, 'pagina': pagina, 'linhas': []}; textos.append(bloco_txt)
        continue
    if tipo == 'num' and int(plain) == esperado:
        cur = {'n': esperado, 'secao': secao, 'pagina': pagina, 'col': col, 'y': y, 'enun': [], 'alts': [], 'texto': len(textos) - 1}
        questoes.append(cur); esperado += 1; bloco_txt = None
        continue
    if cur is None:
        if bloco_txt is not None: bloco_txt['linhas'].append(html)
        continue
    m = re.match(r'^\(([A-E])\)\s*(.*)$', plain)
    if m:
        cur['alts'].append([re.sub(r'^\(([A-E])\)\s*', '', html.replace('<b>(', '(').strip(), count=1)])
    elif cur['alts']:
        cur['alts'][-1].append(html)
    else:
        cur['enun'].append(html)

gab = dict(re.findall(r'^(\d+) - ([A-E])', open(gabarito_txt, encoding='utf-8').read(), re.M))
res = []
for q in questoes:
    res.append({'n': q['n'], 'secao': q['secao'], 'pagina': q['pagina'],
                'enunciado': juntar(q['enun']), 'alternativas': [juntar(a) for a in q['alts']],
                'gabarito': 'ABCDE'.index(gab[str(q['n'])]) if str(q['n']) in gab else None})
refs = []
for t in textos:
    if not t['linhas']: continue
    txt = juntar(t['linhas'])
    refs.append({'secao': t['secao'], 'pagina': t['pagina'], 'tamanho': len(txt), 'inicio': txt[:120], 'fim': txt[-260:]})
json.dump({'questoes': res, 'textos': refs}, open(saida, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(res), 'questões;', sum(1 for q in res if len(q['alternativas']) != 5), 'com nº de alternativas ≠ 5;', len(refs), 'blocos de texto antes de questões')
for t in refs: print(' texto:', t['secao'], 'p.', t['pagina'], t['tamanho'], 'caracteres')
