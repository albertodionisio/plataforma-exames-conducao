#!/usr/bin/env python3
"""Audit and extract exact signal crops from the official 69-page PDF.

Page previews are rendered for human review. Signal crops are rendered directly
from the PDF at 600 DPI; no redraw, recolouring, or interpolation is applied.
Crop coordinates are measured on the 160-DPI page previews and converted back
to PDF points before rendering at the requested output DPI.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

import fitz
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "original" / "referencia" / "sinais.pdf"
OUT = ROOT / "artifacts" / "sinais-pdf"
SIGNAL_DIR = ROOT / "public" / "sinais"
PREVIEW_DPI = 160

# filename, physical PDF page, crop box in pixels on a 160-DPI page preview,
# code (None when the PDF prints no code), and exact PDF designation.
CROPS = [
    ("A1-sinal-pdf.png", 3, (60, 270, 370, 600), "A1", "Trabalhos na estrada"),
    ("A18-sinal-pdf.png", 4, (365, 20, 620, 290), "A18", "Visibilidade reduzida"),
    ("A37-sinal-pdf.png", 4, (75, 1560, 335, 1810), "A37", "Subida de inclinação acentuada"),
    ("A45-sinal-pdf.png", 5, (60, 340, 280, 590), "A45", "Travessia de peões"),
    ("A46-sinal-pdf.png", 5, (350, 345, 570, 590), "A46", "Passagem de peões"),
    ("A51-sinal-pdf.png", 5, (675, 640, 890, 890), "A51", "Ponte estreita"),
    ("D1-sinal-pdf.png", 21, (90, 110, 320, 360), "D1", "Sinalização luminosa"),
    ("D12-sinal-pdf.png", 21, (940, 610, 1220, 810), "D12", "Túnel"),
    ("D14-sinal-pdf.png", 21, (350, 1070, 610, 1350), "D14", "Descida de inclinação acentuada"),
    ("D27-sinal-pdf.png", 22, (650, 400, 900, 680), "D27", "Cruzamento com estrada sem prioridade"),
    ("D62-sinal-pdf.png", 24, (300, 60, 640, 350), "D62", "Visibilidade reduzida"),
    ("D63-sinal-pdf.png", 24, (650, 90, 925, 320), "D63", "Congestionamento de tráfego"),
    ("D64-sinal-pdf.png", 24, (950, 70, 1220, 255), "D64", "Cruzamento com trânsito nos dois sentidos"),
    ("D68-sinal-pdf.png", 24, (940, 335, 1220, 615), "D68", "Passagem de nível"),
    ("E3-sinal-pdf.png", 26, (650, 230, 920, 480), "E3", "Trânsito proibido a automóveis ligeiros"),
    ("E19-sinal-pdf.png", 27, (660, 140, 910, 450), "E19", "Trânsito proibido a veículos de peso por eixo superior a ... t"),
    ("E24-sinal-pdf.png", 27, (1010, 560, 1270, 760), "E24", "Proibição de sinais sonoros"),
    ("E36-sinal-pdf.png", 28, (950, 155, 1220, 430), "E36", "Trânsito proibido a veículos que transportam substâncias perigosas"),
    ("E37-sinal-pdf.png", 28, (40, 560, 350, 850), "E37", "Trânsito proibido a veículos de peso por eixo múltiplo superior a ... t"),
    ("E50-sinal-pdf.png", 29, (340, 180, 590, 450), "E50", "Estacionamento proibido"),
    ("E51-sinal-pdf.png", 29, (660, 180, 910, 470), "E51", "Paragem e estacionamento proibidos"),
    ("F13-sinal-pdf.png", 31, (125, 1420, 355, 1660), "F13", "Pista obrigatória para velocípedes e peões"),
    ("G1-sinal-pdf.png", 35, (80, 230, 220, 500), "G1", "Área reservada para autocarros"),
    ("G86-sinal-pdf.png", 39, (285, 160, 420, 345), "G86", "Via de sentido único"),
    ("G27-sinal-pdf.png", 36, (345, 200, 480, 345), "G27", "Parque de estacionamento para autocarros e autocarros médios"),
    ("sem-codigo-area-reservada-veiculos-dimensoes-anormais.png", 14, (318, 1450, 453, 1634), None, "Área reservada para veículos de dimensões anormais"),
    ("sem-codigo-area-reservada-autocarros-excursao.png", 14, (805, 1452, 942, 1635), None, "Área reservada para autocarros de excursão"),
    ("sem-codigo-parque-estacionamento-substancias-perigosas.png", 14, (85, 1445, 223, 1630), None, "Parque de estacionamento para veículos que transportam substâncias perigosas"),
    ("sem-codigo-parque-estacionamento-veiculos-policia.png", 14, (1025, 1452, 1165, 1635), None, "Parque de estacionamento para veículos da polícia"),
    ("sem-codigo-parque-estacionamento-pesados-mercadorias-10t.png", 14, (985, 1125, 1115, 1308), None, "Parque de estacionamento para automóveis pesados de mercadorias de peso total superior a 10 toneladas"),
    ("E28-proibicao-inversao-noite.png", 18, (530, 620, 850, 1060), "E28", "Proibição de inversão do sentido de marcha de noite (painel adicional)"),
    ("sem-codigo-limite-120-km-dia.png", 18, (880, 640, 1240, 1040), None, "Proibição de exceder a velocidade de 120 km/h durante o dia (sinal combinado)"),
]


# Confirmed DADOS-079 replacements. Separate names keep older shared assets intact.
# Exact vector-object bounds in PDF points: page, (x0, y0, x1, y1), code, designation.
DADOS079_CROPS = [
    ("A19-sinal-pdf-600dpi.png", 4, (300.08, 15.07, 424.61, 111.0), "A19", "Congestionamento de tráfego"),
    ("D79-sinal-pdf-600dpi.png", 24, (412.67, 638.91, 541.75, 746.12), "D79", "Local de passagem de nível sem guarda com duas ou mais vias"),
    ("E12-sinal-pdf-600dpi.png", 26, (422.34, 448.79, 547.54, 566.0), "E12", "Proibição de exceder a velocidade de 80 km/h"),
    ("G62-sinal-pdf-600dpi.png", 37, (151.83, 623.66, 208.52, 699.68), "G62", "Área reservada para veículos de emergência"),
    ("G63-sinal-pdf-600dpi.png", 37, (261.0, 623.0, 319.5, 700.0), "G63", "Parque de estacionamento para veículos de emergência"),
    ("E50-sinal-pdf-600dpi.png", 29, (165.18, 98.25, 290.39, 216.0), "E50", "Estacionamento proibido"),
    ("E37-sinal-pdf-600dpi.png", 28, (39.78, 263.12, 164.99, 388.33), "E37", "Proibição de veículos de peso por eixo múltiplo superior a 10 t"),
    ("A51-sinal-pdf-600dpi.png", 5, (291.38, 277.76, 416.58, 383.06), "A51", "Ponte estreita"),
    ("A18-sinal-pdf-600dpi.png", 4, (180.0, 9.0, 301.5, 112.5), "A18", "Visibilidade reduzida"),
    ("A37-sinal-pdf-600dpi.png", 4, (31.5, 697.5, 166.0, 796.5), "A37", "Subida de inclinação acentuada"),
    ("E19-sinal-pdf-600dpi.png", 27, (292.5, 33.75, 416.25, 144.0), "E19", "Trânsito proibido a veículos de peso por eixo superior a 2 t"),
    ("G26-sinal-pdf-600dpi.png", 36, (38.0, 120.0, 100.0, 198.0), "G26", "Área reservada para autocarros e autocarros médios"),
    ("A1-sinal-pdf-600dpi.png", 3, (31.5, 162.0, 171.0, 259.0), "A1", "Trabalhos na estrada"),
    ("A8-sinal-pdf-600dpi.png", 3, (427.5, 318.0, 562.5, 416.25), "A8", "Sinalização luminosa"),
    ("A46-sinal-pdf-600dpi.png", 5, (153.0, 153.0, 283.5, 249.5), "A46", "Passagem de peões"),
    ("E51-sinal-pdf-600dpi.png", 29, (292.5, 94.5, 416.25, 220.5), "E51", "Paragem e estacionamento proibidos"),
    ("D45-sinal-pdf-600dpi.png", 23, (36.0, 202.5, 157.5, 308.0), "D45", "Intersecção com sentido giratório"),
    ("E14-sinal-pdf-600dpi.png", 26, (157.5, 630.0, 279.0, 715.0), "E14", "Proibição de ultrapassar para motociclos simples"),
    ("E9-sinal-pdf-600dpi.png", 26, (31.5, 441.0, 153.0, 558.0), "E9", "Fim de proibição de ultrapassar"),
    ("J5-sinal-pdf-600dpi.png", 47, (463.0, 98.0, 572.0, 190.0), "J5", "Praia"),
    ("G13-sinal-pdf-600dpi.png", 35, (264.04, 386.66, 326.73, 468.68), "G13", "Área reservada para táxis"),
    ("sem-codigo-indicacao-aproximacao-saida-auto-estrada-600dpi.png", 14, (39.62, 238.74, 119.57, 337.5), None, "Indicação de aproximação de saída de auto-estrada (N4)"),
    ("A50-sinal-pdf-600dpi.png", 5, (157.9, 280.2, 274.5, 374.8), "A50", "Animais"),
    ("F50-sinal-pdf-600dpi.png", 31, (52.1, 637.44, 165.34, 750.68), "F50", "Pistas obrigatórias para peões e velocípedes"),
    ("A9-sinal-pdf-600dpi.png", 21, (171.95, 64.22, 288.55, 162.32), "A9", "Paragem obrigatória (pré-sinalização)"),
    ("G11-sinal-pdf-600dpi.png", 35, (153.49, 386.66, 216.18, 468.68), "G11", "Área reservada para automóveis ligeiros"),
    ("A47-sinal-pdf-600dpi.png", 5, (293.8, 150.1, 413.0, 247.5), "A47", "Um veículo de cada vez"),
    ("E1-sinal-pdf-600dpi.png", 26, (161.65, 105.36, 281.1, 221.8), "E1", "Trânsito proibido"),
    ("E47-sinal-pdf-600dpi.png", 28, (300.8, 619.5, 416.0, 736.8), "E47", "Trânsito proibido a peões, animais e veículos não automóveis"),
    ("sem-codigo-area-reservada-veiculos-emergencia-600dpi.png", 14, (262.82, 652.84, 325.51, 734.86), None, "Área reservada para veículos de emergência"),
    ("sem-codigo-parque-estacionamento-veiculos-alta-tonelagem-600dpi.png", 14, (38.16, 650.94, 100.85, 732.96), None, "Parque de estacionamento para veículos de alta tonelagem com indicação 12"),
    ("sem-codigo-parque-estacionamento-limitado-60-min-600dpi.png", 35, (264.04, 256.38, 326.73, 338.4), None, "Parque de estacionamento com duração limitada a 60 minutos"),
    ("sem-codigo-limite-120-km-dia-600dpi.png", 18, (391.2, 270.0, 517.6, 474.9), None, "Proibição de exceder a velocidade de 120 km/h durante o dia (sinal combinado)"),
]


def render_page(page: fitz.Page, dpi: int) -> Image.Image:
    scale = dpi / 72.0
    pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
    return Image.frombytes("RGB", (pix.width, pix.height), pix.samples)


def render_crop(page: fitz.Page, box_px: tuple[int, int, int, int], dpi: int) -> Image.Image:
    factor = 72.0 / PREVIEW_DPI
    clip = fitz.Rect(
        box_px[0] * factor,
        box_px[1] * factor,
        box_px[2] * factor,
        box_px[3] * factor,
    ) & page.rect
    scale = dpi / 72.0
    pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), clip=clip, alpha=False)
    return Image.frombytes("RGB", (pix.width, pix.height), pix.samples)

def render_crop_points(page: fitz.Page, box_points: tuple[float, float, float, float], dpi: int) -> Image.Image:
    """Render a crop using exact PDF-point bounds, not preview-pixel estimates."""
    clip = (fitz.Rect(*box_points) + (-1.5, -1.5, 1.5, 1.5)) & page.rect
    scale = dpi / 72.0
    pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), clip=clip, alpha=False)
    return Image.frombytes("RGB", (pix.width, pix.height), pix.samples)


def vector_clusters(page: fitz.Page, gap: float = 1.5) -> list[fitz.Rect]:
    """Group overlapping/nearby vector paths into individual visual objects."""
    drawings = [d["rect"] for d in page.get_drawings()
                if d["rect"].width >= 2 and d["rect"].height >= 2]
    parents = list(range(len(drawings)))

    def root(i: int) -> int:
        while parents[i] != i:
            parents[i] = parents[parents[i]]
            i = parents[i]
        return i

    def join(a: int, b: int) -> None:
        a, b = root(a), root(b)
        if a != b:
            parents[b] = a

    for i, a in enumerate(drawings):
        for j in range(i):
            b = drawings[j]
            dx = max(b.x0 - a.x1, a.x0 - b.x1, 0)
            dy = max(b.y0 - a.y1, a.y0 - b.y1, 0)
            if dx <= gap and dy <= gap:
                join(i, j)

    groups: dict[int, list[fitz.Rect]] = {}
    for i, rect in enumerate(drawings):
        groups.setdefault(root(i), []).append(rect)

    result = []
    for group in groups.values():
        box = fitz.Rect(group[0])
        for rect in group[1:]:
            box |= rect
        if box.width >= 12 and box.height >= 12:
            result.append(box)
    return sorted(result, key=lambda r: (round(r.y0, 1), round(r.x0, 1)))


def extract_vector_review(doc: fitz.Document, out_dir: Path, dpi: int) -> list[dict]:
    """Render vector-object clusters directly from the PDF for manual matching."""
    review_dir = out_dir / "vector-crops"
    review_dir.mkdir(parents=True, exist_ok=True)
    records = []
    font = ImageFont.load_default()
    cell_w, cell_h, columns = 360, 300, 4

    for page_number in [3, 4, 5, 6, 7, 11, 14, 18, 21, 22, 24, 26, 27, 28, 29, 30, 31, 32, 35, 36, 37, 52, 53, 54, 55, 58, 59, 60, 61, 62, 63, 64, 65]:
        page = doc[page_number - 1]
        page_dir = review_dir / f"page-{page_number:02d}"
        page_dir.mkdir(parents=True, exist_ok=True)
        boxes = vector_clusters(page)
        thumbs = []
        for index, box in enumerate(boxes, 1):
            clip = (box + (-3, -3, 3, 3)) & page.rect
            pix = page.get_pixmap(matrix=fitz.Matrix(dpi / 72, dpi / 72),
                                  clip=clip, alpha=False)
            crop = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
            filename = f"p{page_number:02d}-vector-{index:02d}.png"
            crop.save(page_dir / filename, "PNG", optimize=True)
            records.append({
                "page": page_number, "cluster": index, "file": str((page_dir / filename).relative_to(ROOT)),
                "bbox_points": [round(v, 2) for v in clip],
                "dpi": dpi, "width": crop.width, "height": crop.height,
            })
            thumb = crop.copy()
            thumb.thumbnail((cell_w - 16, cell_h - 44), Image.Resampling.LANCZOS)
            thumbs.append((index, thumb))

        rows = (len(thumbs) + columns - 1) // columns
        sheet = Image.new("RGB", (columns * cell_w, max(1, rows) * cell_h), "white")
        draw = ImageDraw.Draw(sheet)
        for pos, (index, thumb) in enumerate(thumbs):
            x, y = (pos % columns) * cell_w, (pos // columns) * cell_h
            draw.text((x + 8, y + 6), f"P{page_number:02d} · OBJECTO {index:02d}", fill="black", font=font)
            sheet.paste(thumb, (x + (cell_w - thumb.width) // 2, y + 34))
            draw.rectangle((x, y, x + cell_w - 1, y + cell_h - 1), outline="#bbbbbb", width=1)
        sheet.save(out_dir / f"vectors-page-{page_number:02d}.jpg", "JPEG", quality=92, optimize=True)

    return records



# Recortes DADOS-082: índices dos objectos vectoriais confirmados visualmente
# nas folhas de contacto do PDF. Os índices são 1-based e não incluem legendas.
DADOS082_VECTORS = [
    ("D62-sinal-pdf-600dpi.png", 24, [1], "D62", "Visibilidade reduzida", 1),
    ("D75-D79-passagem-nivel-600dpi.png", 24, [15, 16, 17, 19, 22], "D75–D79", "Sinais de aproximação e passagem de nível", 3),
    ("E2-sentido-proibido-600dpi.png", 26, [4], "E2", "Sentido proibido", 1),
    ("E8-proibicao-ultrapassar-600dpi.png", 26, [10], "E8", "Proibição de ultrapassar", 1),
    ("E23-restricao-altura-4-42m-600dpi.png", 27, [8], "E23", "Trânsito proibido a veículos de altura superior a 4,42 m", 1),
    ("E26-proibicao-voltar-esquerda-600dpi.png", 27, [10], "E26", "Proibição de voltar à esquerda", 1),
    ("E27-proibicao-voltar-direita-600dpi.png", 27, [11], "E27", "Proibição de voltar à direita", 1),
    ("E50-E51-estacionamento-paragem-proibidos-600dpi.png", 29, [1, 3], "E50/E51", "Estacionamento proibido / Paragem e estacionamento proibidos", 2),
    ("E54-E55-estacionamento-condicionado-600dpi.png", 29, [6, 8], "E54/E55", "Estacionamento condicionado", 2),
    ("F3-contornar-obstaculo-esquerda-600dpi.png", 31, [4], "F3", "Obrigação de contornar obstáculo à esquerda", 1),
    ("F4-contornar-obstaculo-direita-600dpi.png", 31, [5], "F4", "Obrigação de contornar obstáculo à direita", 1),
    ("F5-sentido-obrigatorio-esquerda-600dpi.png", 31, [6], "F5", "Sentido obrigatório para a esquerda", 1),
    ("F7-sentido-obrigatorio-frente-600dpi.png", 31, [7], "F7", "Sentido obrigatório para a frente", 1),
    ("F10-sentidos-obrigatorios-possiveis-600dpi.png", 31, [10], "F10", "Sentidos obrigatórios possíveis", 1),
    ("F11-pista-obrigatoria-peoes-600dpi.png", 31, [13], "F11", "Pista obrigatória para peões", 1),
    ("F12-pista-obrigatoria-velocipedes-600dpi.png", 31, [11], "F12", "Pista obrigatória para velocípedes", 1),
    ("F14-via-obrigatoria-substancias-perigosas-600dpi.png", 31, [17], "F14", "Via obrigatória para veículos que transportam substâncias perigosas", 1),
    ("F17-sentido-giratorio-obrigatorio-600dpi.png", 32, [1], "F17", "Sentido obrigatório giratório", 1),
    ("A70-porticos-600dpi.png", 6, [11, 12], "A70", "Pórticos", 2),
    ("A71-A72-lanternas-sequenciais-600dpi.png", 7, [1, 2], "A71/A72", "Conjuntos de lanternas sequenciais sem fios e com fios", 2),
    ("O1-linha-continua-600dpi.png", 58, [1], "O1", "Linha contínua", 1),
    ("O2-linhas-continuas-adjacentes-600dpi.png", 58, [2], "O2", "Linhas contínuas adjacentes", 1),
    ("O3-linha-descontinua-600dpi.png", 58, [3], "O3", "Linha descontínua", 1),
    ("O4-linha-mista-600dpi.png", 58, [4], "O4", "Linha mista", 1),
    ("O5-linha-descontinua-aviso-600dpi.png", 58, [5], "O5", "Linha descontínua de aviso", 1),
    ("O6-linha-descontinua-abrandamento-600dpi.png", 59, [1], "O6", "Linha descontínua de abrandamento", 1),
    ("O7-linha-descontinua-aceleracao-600dpi.png", 59, [2], "O7", "Linha descontínua de aceleração", 1),
    ("O6-O7-linhas-descontinuas-abrandamento-aceleracao-600dpi.png", 59, [1, 2], "O6/O7", "Linhas descontínuas de abrandamento e aceleração", 2),
    ("O8-corredor-bus-600dpi.png", 59, [4], "O8", "Linha de identificação de corredor BUS", 1),
    ("P1-linha-paragem-obrigatoria-600dpi.png", 60, [2], "P1", "Linha de paragem obrigatória", 1),
    ("P2-linha-paragem-stop-600dpi.png", 60, [1], "P2", "Linha de paragem obrigatória com STOP", 1),
    ("P3-P4-linhas-cedencia-prioridade-600dpi.png", 60, [3, 4], "P3/P4", "Linhas de cedência de prioridade", 2),
    ("P5-passagem-ciclistas-600dpi.png", 60, [5], "P5", "Passagem para ciclistas", 1),
    ("P6-P7-passagem-peoes-600dpi.png", 61, [1, 2], "P6/P7", "Passagens para peões", 2),
    ("P8-setas-presinalizacao-desvio-600dpi.png", 62, [1, 2, 3, 4, 5], "P8", "Setas de pré-sinalização de desvio", 3),
    ("P9-aproximacao-local-perigoso-600dpi.png", 62, [6, 7, 8], "P9", "Setas de aproximação de local perigoso", 3),
    ("P11-seta-informacao-600dpi.png", 62, [9], "P11", "Seta de informação", 1),
    ("P12-setas-bifurcacao-via-600dpi.png", 62, [12, 13, 14], "P12", "Setas de bifurcação da via", 3),
    ("P13-setas-obrigacao-600dpi.png", 62, [15, 16, 17, 18, 19, 20], "P13", "Setas de obrigação", 3),
    ("R1-raias-obliquas-600dpi.png", 64, [3, 4], "R1", "Raias oblíquas delimitadas por linha contínua", 2),
    ("R3-transito-proibido-motociclos-600dpi.png", 64, [6], "R3", "Trânsito proibido para motociclos", 1),
    ("R4-aproximacao-passagem-nivel-600dpi.png", 65, [2], "R4", "Aproximação de passagem de nível", 1),
    ("R5-marca-cedencia-prioridade-600dpi.png", 65, [1], "R5", "Marca de cedência de prioridade", 1),
    ("R6-listras-obstaculos-600dpi.png", 65, [3], "R6", "Listras alternadas de cores amarela e preta", 1),
    ("R11-verificacao-obrigatoria-600dpi.png", 65, [9, 10], "R11", "Verificação obrigatória", 2),
]


def extract_dados082_vectors(doc: fitz.Document, dpi: int, overwrite: bool) -> list[dict]:
    """Extract only the confirmed signal/marking vector objects, without PDF captions."""
    SIGNAL_DIR.mkdir(parents=True, exist_ok=True)
    records: list[dict] = []
    for filename, page_number, indexes, code, designation, columns in DADOS082_VECTORS:
        page = doc[page_number - 1]
        boxes = vector_clusters(page)
        selected = []
        if filename == "D62-sinal-pdf-600dpi.png":
            # D62 é extraído por coordenadas da página: o agrupamento vectorial
            # anterior juntava o sinal vizinho e a legenda. Este recorte mantém
            # o triângulo completo e exclui os elementos adjacentes.
            selected = [render_crop(page, (367, 86, 648, 326), dpi)]
        for index in ([] if filename == "D62-sinal-pdf-600dpi.png" else indexes):
            if index < 1 or index > len(boxes):
                raise ValueError(f"Objecto vectorial inexistente: página {page_number}, índice {index}; encontrados {len(boxes)}")
            clip = (boxes[index - 1] + (-3, -3, 3, 3)) & page.rect
            pix = page.get_pixmap(matrix=fitz.Matrix(dpi / 72, dpi / 72), clip=clip, alpha=False)
            selected.append(Image.frombytes("RGB", (pix.width, pix.height), pix.samples))
        if len(selected) == 1:
            result = selected[0]
            # O objecto vectorial E23 inclui um pequeno fragmento da legenda abaixo do sinal.
            # Cortar apenas essa margem inferior, preservando integralmente o pictograma.
            if filename.startswith("E23-"):
                result = result.crop((0, 0, result.width, int(result.height * 0.975)))
        else:
            cell_w = max(im.width for im in selected)
            cell_h = max(im.height for im in selected)
            rows = (len(selected) + columns - 1) // columns
            margin = max(24, dpi // 12)
            result = Image.new("RGB", (columns * cell_w + (columns + 1) * margin, rows * cell_h + (rows + 1) * margin), "white")
            for pos, im in enumerate(selected):
                col, row = pos % columns, pos // columns
                x = margin + col * (cell_w + margin) + (cell_w - im.width) // 2
                y = margin + row * (cell_h + margin) + (cell_h - im.height) // 2
                result.paste(im, (x, y))
        target = SIGNAL_DIR / filename
        if target.exists() and not overwrite:
            raise SystemExit(f"Recusa de sobrescrita: {target}")
        result.save(target, "PNG", optimize=True)
        records.append({
            "file": f"public/sinais/{filename}", "page": page_number,
            "vector_objects": indexes, "code": code, "designation": designation,
            "dpi": dpi, "width": result.width, "height": result.height,
        })
    return records


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--dpi", type=int, default=160, help="DPI for individual page previews")
    parser.add_argument("--contact-dpi", type=int, default=100, help="DPI before contact-sheet resizing")
    parser.add_argument("--crop-dpi", type=int, default=600, help="DPI for signal crops")
    parser.add_argument("--columns", type=int, default=4)
    parser.add_argument("--rows", type=int, default=3)
    parser.add_argument("--extract-crops", action="store_true", help="Extract the legacy confirmed crop list into public/sinais")
    parser.add_argument("--extract-dados079-crops", action="store_true", help="Extract only the four confirmed DADOS-079 crops")
    parser.add_argument("--overwrite-crops", action="store_true", help="Overwrite only the explicitly listed DADOS-079 crop files")
    parser.add_argument("--extract-vector-review", action="store_true", help="Render vector-object crops for visual matching")
    parser.add_argument("--extract-dados082-crops", action="store_true", help="Extract confirmed DADOS-082 signal/marking crops at 600 DPI")
    args = parser.parse_args()

    if not PDF.is_file():
        raise SystemExit(f"PDF não encontrado: {PDF}")

    OUT.mkdir(parents=True, exist_ok=True)
    pages_dir = OUT / "pages"
    pages_dir.mkdir(parents=True, exist_ok=True)

    doc = fitz.open(PDF)
    cell_w, cell_h = 460, 660
    per_sheet = args.columns * args.rows
    manifest = {
        "source": "original/referencia/sinais.pdf",
        "page_count": len(doc),
        "individual_preview_dpi": args.dpi,
        "contact_sheet_dpi": args.contact_dpi,
        "crop_dpi": args.crop_dpi,
        "pages": [],
        "crops": [],
        "vector_review": [],
    }

    for index, page in enumerate(doc):
        number = index + 1
        full = render_page(page, args.dpi)
        full_path = pages_dir / f"page-{number:03d}.jpg"
        full.save(full_path, "JPEG", quality=92, optimize=True)
        manifest["pages"].append({
            "page": number,
            "preview": str(full_path.relative_to(ROOT)),
            "width": full.width,
            "height": full.height,
        })

    font = ImageFont.load_default()
    for first in range(0, len(doc), per_sheet):
        sheet = Image.new("RGB", (args.columns * cell_w, args.rows * cell_h), "white")
        draw = ImageDraw.Draw(sheet)
        last = min(first + per_sheet, len(doc))
        for offset, index in enumerate(range(first, last)):
            thumb = render_page(doc[index], args.contact_dpi)
            thumb.thumbnail((cell_w - 20, cell_h - 55), Image.Resampling.LANCZOS)
            col, row = offset % args.columns, offset // args.columns
            x, y = col * cell_w, row * cell_h
            draw.text((x + 12, y + 8), f"PÁGINA {index + 1}", fill="black", font=font)
            px = x + (cell_w - thumb.width) // 2
            sheet.paste(thumb, (px, y + 34))
            draw.rectangle((x, y, x + cell_w - 1, y + cell_h - 1), outline="#bbbbbb", width=1)
        name = f"contact-{first + 1:03d}-{last:03d}.jpg"
        sheet.save(OUT / name, "JPEG", quality=90, optimize=True)

    layout_pages = [3, 4, 5, 11, 14, 18, 21, 22, 24, 26, 27, 28, 29, 31, 35, 36, 37]
    layout = []
    for page_number in layout_pages:
        page = doc[page_number - 1]
        spans = []
        for block in page.get_text("dict").get("blocks", []):
            for line in block.get("lines", []):
                for span in line.get("spans", []):
                    text_value = span.get("text", "").strip()
                    if text_value:
                        spans.append({"text": text_value, "bbox": [round(float(v), 2) for v in span["bbox"]]})
        drawings = []
        for drawing in page.get_drawings():
            rect = drawing["rect"]
            if rect.width >= 18 and rect.height >= 18:
                drawings.append({
                    "bbox": [round(float(v), 2) for v in rect],
                    "fill": drawing.get("fill"),
                    "color": drawing.get("color"),
                    "width": round(float(drawing.get("width") or 0), 2),
                })
        layout.append({"page": page_number, "page_rect": [round(float(v), 2) for v in page.rect], "text_spans": spans, "drawing_rects": drawings})
    (OUT / "layout.json").write_text(json.dumps(layout, ensure_ascii=False, indent=2) + "\\n", encoding="utf-8")
    if args.extract_vector_review:
        manifest["vector_review"] = extract_vector_review(doc, OUT, args.crop_dpi)
    if args.extract_dados082_crops:
        manifest["crops"].extend(extract_dados082_vectors(doc, args.crop_dpi, args.overwrite_crops))

    if args.extract_crops:
        SIGNAL_DIR.mkdir(parents=True, exist_ok=True)
        for filename, page_number, box, code, designation in CROPS:
            target = SIGNAL_DIR / filename.replace(".png", "-600dpi.png")
            if target.exists() and not args.overwrite_crops:
                raise SystemExit(f"Recusa de sobrescrita: {target}")
            # CROPS stores coordinates measured on the 160-DPI page preview.
            # Convert those pixel coordinates to PDF points before rendering.
            image = render_crop(doc[page_number - 1], box, args.crop_dpi)
            image.save(target, "PNG", optimize=True)
            manifest["crops"].append({
                "file": f"public/sinais/{filename}",
                "page": page_number,
                "code": code,
                "designation": designation,
                "dpi": args.crop_dpi,
                "width": image.width,
                "height": image.height,
            })
    if args.extract_dados079_crops:
        SIGNAL_DIR.mkdir(parents=True, exist_ok=True)
        for filename, page_number, box, code, designation in DADOS079_CROPS:
            target = SIGNAL_DIR / filename
            if target.exists() and not args.overwrite_crops:
                raise SystemExit(f"Recusa de sobrescrita: {target}")
            image = render_crop_points(doc[page_number - 1], box, args.crop_dpi)
            image.save(target, "PNG", optimize=True)
            manifest["crops"].append({
                "file": f"public/sinais/{filename}",
                "page": page_number,
                "code": code,
                "designation": designation,
                "dpi": args.crop_dpi,
                "width": image.width,
                "height": image.height,
            })


    if args.extract_dados079_crops:
        # Preserve the existing first-question asset path used by the E2E smoke test.
        source = SIGNAL_DIR / "pdf-p26-x22-y192.png"
        legacy_target = ROOT / "public" / "exames" / "exame30" / "exame30_1.jpg"
        with Image.open(source) as original:
            original.convert("RGB").save(legacy_target, "JPEG", quality=96, subsampling=0, optimize=True)
        manifest["crops"].append({
            "file": "public/exames/exame30/exame30_1.jpg",
            "page": 26,
            "code": "E5",
            "designation": "Trânsito proibido a veículos automóveis e motociclos com carro",
            "source": "public/sinais/pdf-p26-x22-y192.png",
            "format": "JPEG quality 96 for existing E2E-compatible path",
        })


    (OUT / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"PDF: {len(doc)} páginas")
    print(f"Contact sheets: {(len(doc) + per_sheet - 1) // per_sheet}")
    print(f"Recortes novos: {len(manifest['crops'])}")
    print(f"Output: {OUT}")


if __name__ == "__main__":
    main()
