#!/usr/bin/env python3
"""GER-031 — gera a cópia leve do PDF «Sinais de Trânsito» para o leitor interno.

Porquê: ~99% do ficheiro original são desenhos vectoriais (os símbolos e as letras são
curvas); as imagens pesam menos de 60 KB. Por isso a compressão de imagens (Ghostscript
/ebook) quase não reduz o tamanho. Aqui reduz-se a precisão decimal das coordenadas dos
desenhos (1 casa decimal para valores >= 1, 2 para valores menores; diferença invisível
a 300 dpi) e o ficheiro é gravado linearizado, para a primeira página abrir cedo.

Uso: python3 scripts/optimizar-pdf-sinais.py <original.pdf> <saida.pdf>
O original nunca é alterado.
"""
import re
import sys

import pikepdf

NUMERO = re.compile(rb"-?\d+\.\d+")


def arredondar(m):
    valor = float(m.group(0))
    casas = 1 if abs(valor) >= 1 else 2
    texto = ("%.*f" % (casas, valor)).rstrip("0").rstrip(".")
    return b"0" if texto in ("", "-0") else texto.encode()


def main(origem, destino):
    pdf = pikepdf.open(origem)
    paginas = len(pdf.pages)
    vistos = set()
    for pagina in pdf.pages:
        conteudo = pagina.Contents
        for fluxo in (conteudo if isinstance(conteudo, pikepdf.Array) else [conteudo]):
            if fluxo.objgen in vistos:
                continue
            vistos.add(fluxo.objgen)
            dados = fluxo.read_bytes()
            if b"\nBI" in dados or b" BI " in dados:
                raise SystemExit("Imagem inline encontrada: não é seguro arredondar")
            fluxo.write(NUMERO.sub(arredondar, dados))
    pdf.save(destino, linearize=True,
             object_stream_mode=pikepdf.ObjectStreamMode.generate,
             compress_streams=True, recompress_flate=True)
    if len(pikepdf.open(destino).pages) != paginas:
        raise SystemExit("Número de páginas diferente do original")
    print("Páginas:", paginas)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    main(sys.argv[1], sys.argv[2])
