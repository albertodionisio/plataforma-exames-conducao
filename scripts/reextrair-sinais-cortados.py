#!/usr/bin/env python3
"""Volta a extrair, do PDF oficial dos sinais, recortes de sinais que ficaram cortados.

Para cada imagem indicada, localiza-a numa das 69 páginas (por correspondência
de imagem), cresce a região até ao contorno completo do sinal (componente ligado,
sem a legenda por baixo) e volta a renderizar a partir do PDF a 600 DPI.
Não redesenha nem recolore nada.

Uso: python3 scripts/reextrair-sinais-cortados.py PDF PASTA_PAGINAS_160DPI lista.txt [--aplicar]
  PASTA_PAGINAS_160DPI: páginas em escala de cinzentos a 160 DPI (pdftoppm -r 160 -gray -png).
"""
import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np

DPI_PAG = 160
DPI_OUT = 600
K = DPI_OUT / DPI_PAG
PAD = 4  # pixéis (a 160 DPI) à volta do sinal; pequeno para não apanhar a legenda


def carregar_paginas(pasta):
    pags = {}
    for f in sorted(Path(pasta).glob("p-*.png")):
        n = int(f.stem.split("-")[1])
        pags[n] = cv2.imread(str(f), cv2.IMREAD_GRAYSCALE)
    return pags


def localizar(crop_path, pags):
    img = cv2.imread(str(crop_path), cv2.IMREAD_GRAYSCALE)
    t = cv2.resize(img, None, fx=1 / K, fy=1 / K, interpolation=cv2.INTER_AREA)
    melhor = (-1, None, None)
    for n, pg in pags.items():
        if t.shape[0] >= pg.shape[0] or t.shape[1] >= pg.shape[1]:
            continue
        r = cv2.matchTemplate(pg, t, cv2.TM_CCOEFF_NORMED)
        _, mx, _, loc = cv2.minMaxLoc(r)
        if mx > melhor[0]:
            melhor = (mx, n, (loc[0], loc[1], t.shape[1], t.shape[0]))
    return melhor


def caixa_completa(pg, caixa):
    x, y, w, h = caixa
    H, W = pg.shape
    mascara = (pg < 235).astype(np.uint8)
    mascara = cv2.dilate(mascara, np.ones((3, 3), np.uint8))
    n, rot, stats, _ = cv2.connectedComponentsWithStats(mascara, connectivity=8)
    reg = rot[y:y + h, x:x + w]
    ids, cont = np.unique(reg[reg > 0], return_counts=True)
    if len(ids) == 0:
        return None
    i = ids[np.argmax(cont)]
    x0, y0 = stats[i][0], stats[i][1]
    x1, y1 = x0 + stats[i][2], y0 + stats[i][3]
    # Junta peças pequenas (contorno fino, pormenores) totalmente contidas perto do sinal;
    # a legenda por baixo sai fora desse limite e fica de fora.
    m = 2
    for j in range(1, n):
        if j == i:
            continue
        a, b, c, d = stats[j][0], stats[j][1], stats[j][2], stats[j][3]
        if a >= x0 - m and b >= y0 - m and a + c <= x1 + m and b + d <= y1 + m:
            x0, y0, x1, y1 = min(x0, a), min(y0, b), max(x1, a + c), max(y1, b + d)
    x0, y0 = max(0, x0 - PAD), max(0, y0 - PAD)
    x1, y1 = min(W, x1 + PAD), min(H, y1 + PAD)
    return int(x0), int(y0), int(x1 - x0), int(y1 - y0)


def renderizar(pdf, pagina, caixa, destino):
    x, y, w, h = [int(round(v * K)) for v in caixa]
    base = str(destino.with_suffix(""))
    subprocess.run(["pdftoppm", "-r", str(DPI_OUT), "-f", str(pagina), "-l", str(pagina),
                    "-x", str(x), "-y", str(y), "-W", str(w), "-H", str(h), "-png", "-singlefile",
                    str(pdf), base], check=True)


def main():
    pdf, pasta, lista = sys.argv[1], sys.argv[2], sys.argv[3]
    aplicar = "--aplicar" in sys.argv
    pags = carregar_paginas(pasta)
    for linha in Path(lista).read_text().split():
        f = Path(linha)
        score, pagina, caixa = localizar(f, pags)
        if score < 0.85:
            print(f"?? {f.name}: correspondência fraca ({score:.2f}) — rever à mão")
            continue
        nova = caixa_completa(pags[pagina], caixa)
        if nova is None:
            print(f"?? {f.name}: sem componente")
            continue
        print(f"OK {f.name}: pág {pagina} caixa {nova} (score {score:.2f})")
        if aplicar:
            renderizar(pdf, pagina, nova, f)


if __name__ == "__main__":
    main()
