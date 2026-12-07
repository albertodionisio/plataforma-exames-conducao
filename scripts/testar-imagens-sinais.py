#!/usr/bin/env python3
"""Garante que nenhuma imagem de sinal usada nos exames está cortada ou em falta.

Regra: o contorno do sinal tem de caber inteiro na imagem. Se houver pixéis escuros
colados a qualquer borda (2 px), o sinal está cortado e o teste falha.
Excepção documentada: D62 (recorte próprio feito em CSS).
"""
import re
import sys
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
EXCEPCOES = {"D62-sinal-pdf-600dpi.png"}
erros = []
usadas = set()
for f in sorted((RAIZ / "data" / "exames").glob("exame*.js")):
    for m in re.finditer(r'"src"\s*:\s*"([^"]+)"', f.read_text(encoding="utf-8")):
        usadas.add(m.group(1))
verificadas = 0
for rel in sorted(usadas):
    caminho = RAIZ / rel.lstrip("/")
    if not caminho.exists():
        erros.append(f"em falta: {rel}")
        continue
    if caminho.suffix.lower() not in (".png", ".jpg", ".jpeg") or "/sinais/" not in rel:
        continue
    if caminho.name in EXCEPCOES:
        continue
    im = Image.open(caminho).convert("L")
    w, h = im.size
    verificadas += 1
    if min(w, h) < 200:
        erros.append(f"{rel}: demasiado pequena ({w}x{h})")
    bordas = {"topo": im.crop((0, 0, w, 2)), "fundo": im.crop((0, h - 2, w, h)),
              "esquerda": im.crop((0, 0, 2, h)), "direita": im.crop((w - 2, 0, w, h))}
    for nome, b in bordas.items():
        if b.getextrema()[0] < 200:
            erros.append(f"{rel}: sinal cortado na borda {nome}")
print(f"{verificadas} imagens de sinais verificadas, {len(usadas)} referências.")
if erros:
    print("\n".join(erros))
    sys.exit(1)
print("OK: nenhuma imagem de sinal cortada ou em falta.")
