#!/usr/bin/env python3
"""Extrai sinais individuais de original/referencia/sinais.pdf a 600 ppp, sem a legenda.

O PDF não tem texto extraível: o código de cada sinal é lido à vista. Esta ferramenta só
detecta os sinais na página, numera-os, e corta os que o utilizador escolher.

Uso:
  python3 tools/extrair_sinais_pdf.py listar PAGINA [--dil N]
      --dil 2 = modo fino, para páginas densas (os sinais ficam separados das legendas).
      Renderiza a página, detecta os blocos e grava uma folha de pré-visualização numerada
      em /tmp/sinais_pdf/pPAGINA_folha.png (e imprime os blocos numerados).
  python3 tools/extrair_sinais_pdf.py cortar PAGINA IDX[,IDX...] DESTINO.png [--juntar]
      Corta o(s) bloco(s) IDX. Com mais de um e --juntar, cola-os lado a lado num só ficheiro.
  python3 tools/extrair_sinais_pdf.py caixa PAGINA x0,y0,x1,y1 DESTINO.png
      Corte manual, em píxeis a 600 ppp (para quando a legenda toca no sinal).

Dependências: pdftoppm (poppler), Pillow, numpy, scipy.
"""
import os
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

PDF = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "original", "referencia", "sinais.pdf")
TMP = "/tmp/sinais_pdf"
DPI = 600
ESCALA = 8          # detecção feita a 75 ppp (600 / 8)
LIMIAR = 235        # abaixo disto, o pixel conta como "tinta"
DILATAR = 7         # junta as partes do mesmo sinal, sem juntar o sinal à legenda
MARGEM = 24         # margem branca à volta do corte, em píxeis a 600 ppp
ALTURA_MIN = 30     # blocos mais baixos que isto (a 75 ppp) são texto/legenda
FOLGA_MIN = 3       # intervalo em branco mínimo (a 75 ppp) entre o sinal e a legenda
DENSIDADE_TEXTO = 0.30  # fracção de tinta abaixo da qual o conteúdo é só texto


def renderizar(pagina):
    os.makedirs(TMP, exist_ok=True)
    destino = os.path.join(TMP, f"p{pagina}")
    png = destino + ".png"
    if not os.path.exists(png):
        subprocess.run(["pdftoppm", "-r", str(DPI), "-f", str(pagina), "-l", str(pagina), "-png", "-singlefile", PDF, destino], check=True)
    return Image.open(png).convert("RGB")


def blocos(img, dil=DILATAR):
    pequeno = img.resize((img.width // ESCALA, img.height // ESCALA), Image.LANCZOS)
    tinta = np.array(pequeno.convert("L")) < LIMIAR
    junto = ndimage.binary_dilation(tinta, iterations=dil)
    rotulos, n = ndimage.label(junto)
    saida = []
    for i, sl in enumerate(ndimage.find_objects(rotulos), start=1):
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        # recolhe o contorno real da tinta (sem a dilatação)
        sub = tinta[y0:y1, x0:x1] & (rotulos[y0:y1, x0:x1] == i)
        ys, xs = np.where(sub)
        if len(ys) == 0:
            continue
        y0r, y1r, x0r, x1r = y0 + ys.min(), y0 + ys.max() + 1, x0 + xs.min(), x0 + xs.max() + 1
        if dil < 5:
            saida.append((x0 * ESCALA, y0 * ESCALA, x1 * ESCALA, y1 * ESCALA))
            continue
        # tira a legenda: corta no primeiro intervalo em branco, na parte de baixo do bloco, a seguir
        # ao qual só há texto (pouca tinta por linha)
        linhas = sub.any(axis=1)[ys.min():ys.max() + 1]
        corpo = sub[ys.min():ys.max() + 1]
        n = len(linhas)
        melhor = None
        r = 0
        while r < n and melhor is None:
            if not linhas[r]:
                f = r
                while r < n and not linhas[r]:
                    r += 1
                if f >= n * 0.4 and r < n and (r - f) >= FOLGA_MIN and corpo[r:].mean() < DENSIDADE_TEXTO:
                    melhor = (f, r)
            else:
                r += 1
        if melhor:
            y1r = y0r + melhor[0]
            sub2 = tinta[y0r:y1r, x0:x1] & (rotulos[y0r:y1r, x0:x1] == i)
            cols = np.where(sub2.any(axis=0))[0]
            if len(cols):
                x0r, x1r = x0 + cols.min(), x0 + cols.max() + 1
        if (y1r - y0r) < ALTURA_MIN:
            continue
        saida.append((x0r * ESCALA, y0r * ESCALA, x1r * ESCALA, y1r * ESCALA))
    # descarta peças contidas noutro bloco (por exemplo, os carros dentro do círculo E8)
    saida = [b for b in saida if not any(o is not b and o[0] <= b[0] and o[1] <= b[1] and o[2] >= b[2] and o[3] >= b[3] for o in saida)]
    # ordem de leitura: por linhas (tolerância vertical) e depois da esquerda para a direita
    saida.sort(key=lambda b: (round(b[1] / 400), b[0]))
    return saida


def listar(pagina, dil=DILATAR):
    img = renderizar(pagina)
    bs = blocos(img, dil)
    folha = img.resize((img.width // ESCALA * 2, img.height // ESCALA * 2), Image.LANCZOS)
    d = ImageDraw.Draw(folha)
    for i, (x0, y0, x1, y1) in enumerate(bs):
        k = 2 / ESCALA
        d.rectangle((x0 * k, y0 * k, x1 * k, y1 * k), outline=(0, 160, 0), width=2)
        d.rectangle((x0 * k, y0 * k, x0 * k + 30, y0 * k + 20), fill=(0, 120, 0))
        d.text((x0 * k + 4, y0 * k + 4), str(i), fill=(255, 255, 255))
    caminho = os.path.join(TMP, f"p{pagina}_folha{'_fino' if dil < 5 else ''}.png")
    folha.save(caminho)
    print(f"página {pagina}: {img.width}x{img.height} px a {DPI} ppp, {len(bs)} blocos; folha: {caminho}")
    for i, b in enumerate(bs):
        print(f"  [{i:>2}] x={b[0]:>5} y={b[1]:>5} largura={b[2]-b[0]:>4} altura={b[3]-b[1]:>4}")


def cortar(pagina, indices, destino, juntar, dil=DILATAR):
    img = renderizar(pagina)
    bs = blocos(img, dil)
    pedaços = []
    for i in indices:
        x0, y0, x1, y1 = bs[i]
        pedaços.append(img.crop((max(0, x0 - MARGEM), max(0, y0 - MARGEM), min(img.width, x1 + MARGEM), min(img.height, y1 + MARGEM))))
    if len(pedaços) > 1 and juntar:
        folga = 60
        w = sum(p.width for p in pedaços) + folga * (len(pedaços) - 1)
        h = max(p.height for p in pedaços)
        saida = Image.new("RGB", (w, h), "white")
        x = 0
        for p in pedaços:
            saida.paste(p, (x, (h - p.height) // 2))
            x += p.width + folga
        pedaços = [saida]
    for k, p in enumerate(pedaços):
        alvo = destino if len(pedaços) == 1 else destino.replace(".png", f"-{k + 1}.png")
        p.save(alvo, dpi=(DPI, DPI), optimize=True)
        print(f"gravado: {alvo} ({p.width}x{p.height})")


if __name__ == "__main__":
    DIL = int(sys.argv[sys.argv.index("--dil") + 1]) if "--dil" in sys.argv else DILATAR
    if len(sys.argv) >= 3 and sys.argv[1] == "listar":
        listar(int(sys.argv[2]), DIL)
    elif len(sys.argv) >= 5 and sys.argv[1] == "caixa":
        x0, y0, x1, y1 = [int(v) for v in sys.argv[3].split(",")]
        im = renderizar(int(sys.argv[2]))
        im.crop((max(0, x0 - MARGEM), max(0, y0 - MARGEM), min(im.width, x1 + MARGEM), min(im.height, y1 + MARGEM))).save(sys.argv[4], dpi=(DPI, DPI), optimize=True)
        print("gravado:", sys.argv[4])
    elif len(sys.argv) >= 5 and sys.argv[1] == "cortar":
        cortar(int(sys.argv[2]), [int(x) for x in sys.argv[3].split(",")], sys.argv[4], "--juntar" in sys.argv, DIL)
    else:
        print(__doc__)
        sys.exit(1)
