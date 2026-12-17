import sys, pymupdf
pdf, saida = sys.argv[1], sys.argv[2]
doc = pymupdf.open(pdf)
with open(saida, 'w', encoding='utf-8') as f:
    for i, p in enumerate(doc):
        f.write(f'\n===== PAGINA {i+1} =====\n')
        f.write(p.get_text())
        imgs = p.get_images()
        if imgs: f.write(f'\n[{len(imgs)} imagens na pagina]\n')
print(len(doc), 'paginas')
