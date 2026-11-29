#!/usr/bin/env python3
"""GER-031 — gera as 69 páginas dos Sinais de Trânsito como imagens WebP leves.

O leitor dos Sinais mostra estas imagens (carregamento por página, sem PDF.js), por isso
abre de imediato em qualquer telemóvel. O PDF original continua intacto e é o ficheiro
descarregado pelo botão de download.
Requer: pdftoppm (poppler) e Pillow.
Uso: python3 scripts/gerar-paginas-sinais.py original/referencia/sinais.pdf public/documentos/sinais
"""
import glob, os, subprocess, sys, tempfile
from PIL import Image

def main(pdf, destino):
    os.makedirs(destino, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(["pdftoppm", "-r", "150", "-png", pdf, os.path.join(tmp, "p")], check=True)
        paginas = sorted(glob.glob(os.path.join(tmp, "p-*.png")))
        for i, ficheiro in enumerate(paginas, 1):
            Image.open(ficheiro).convert("RGB").save(
                os.path.join(destino, "pagina-%02d.webp" % i), "WEBP", quality=75, method=6)
    print("Páginas geradas:", len(paginas))

if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    main(sys.argv[1], sys.argv[2])
