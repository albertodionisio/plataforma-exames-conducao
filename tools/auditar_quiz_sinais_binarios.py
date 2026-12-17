#!/usr/bin/env python3
"""Auditoria binária e reparação controlada da imagem Q223 do Quiz."""
from pathlib import Path
import csv, hashlib, json
from PIL import Image, ImageDraw
import fitz
from androguard.core.apk import APK

ROOT=Path.cwd()
APK_PATH=ROOT/"original/Codigo_e_Sinais_de_Transito_1_1.apk"
PDF_PATH=ROOT/"original/referencia/sinais.pdf"
ORIGINAL=ROOT/"original/extraido/quizz/quizz.json"
CORRIGIDO=ROOT/"original/extraido/quizz/quizz-corrigido.json"
IMG_DIR=ROOT/"original/extraido/quizz/imagens"
OUT=ROOT/"artifacts/quiz-sinais-auditoria"
OUT.mkdir(parents=True,exist_ok=True)
EXPECTED="95d90835006bb68cdc6ed6093ef9a0a843d0632ed81810aa7722ab46dabc1da2"
apk_sha=hashlib.sha256(APK_PATH.read_bytes()).hexdigest()
if apk_sha != EXPECTED:
    raise SystemExit(f"SHA256 do APK diverge do registo de extração: {apk_sha}")
apk=APK(str(APK_PATH))
original=json.loads(ORIGINAL.read_text(encoding="utf-8"))
corrected=json.loads(CORRIGIDO.read_text(encoding="utf-8"))
q223=original["perguntas"][222]
resource=q223["imagem"]["recurso"].split("/",1)[-1]
matches=[p for p in apk.get_files() if Path(p).stem.casefold()==resource.casefold() and p.startswith("res/")]
if len(matches)!=1:
    raise SystemExit(f"Esperado exactamente um recurso {resource}; encontrados: {matches}")
source=apk.get_file(matches[0])
raw=OUT/"q223-recurso-original.PNG";raw.write_bytes(source)
# Preserva o pictograma exacto do APK, convertendo-o para o formato usado pelas restantes imagens.
im=Image.open(raw).convert("RGB")
dest=IMG_DIR/"l14.jpg"
im.save(dest,"JPEG",quality=96,subsampling=0,optimize=True)
image_sha=hashlib.sha256(dest.read_bytes()).hexdigest()
q=corrected["perguntas"][222]
q["imagem"]["ficheiro"]="imagens/l14.jpg"
q["imagem"]["sha256"]=image_sha
q["imagem"]["largura"],q["imagem"]["altura"]=im.size
q["avisos"]=[x for x in q.get("avisos",[]) if x!="imagem_nao_encontrada_no_apk"]
CORRIGIDO.write_text(json.dumps(corrected,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
# Auditoria estrutural pós-reparação.
questions=corrected.get("perguntas",[])
counts={"questions":len(questions),"alternatives_4":0,"duplicate_options":0,
        "answer_text_mismatch":0,"answer_index_mismatch":0,"blank_category":0,
        "missing_image_reference":0,"missing_image_file":0,"duplicate_image_reference":0}
warnings=[];seen={}
for item in questions:
    n=item.get("numero");alts=item.get("alternativas") or []
    norm=[str(x).strip().casefold() for x in alts]
    answer=str(item.get("resposta_correcta_texto") or "").strip().casefold()
    idx=item.get("resposta_correcta_indice");issues=[]
    if len(alts)==4:counts["alternatives_4"]+=1
    else:issues.append(f"alternativas={len(alts)}")
    if len(set(norm))!=len(norm):counts["duplicate_options"]+=1;issues.append("alternativas repetidas")
    if answer not in norm:counts["answer_text_mismatch"]+=1;issues.append("resposta fora das alternativas")
    if not isinstance(idx,int) or idx<0 or idx>=len(alts) or norm[idx]!=answer:
        counts["answer_index_mismatch"]+=1;issues.append("índice da resposta incoerente")
    if not str(item.get("categoria") or "").strip():counts["blank_category"]+=1;issues.append("categoria vazia")
    image=(item.get("imagem") or {}).get("ficheiro")
    if not image:counts["missing_image_reference"]+=1;issues.append("imagem sem ficheiro associado")
    else:
        if image in seen:counts["duplicate_image_reference"]+=1;issues.append(f"imagem também associada à Q{seen[image]}")
        else:seen[image]=n
        if not (IMG_DIR/image.split("imagens/",1)[-1]).is_file():
            counts["missing_image_file"]+=1;issues.append("ficheiro de imagem não existe")
    if issues:warnings.append({"pergunta":n,"avisos":issues})
with (OUT/"auditoria-estrutural.csv").open("w",encoding="utf-8",newline="") as f:
    w=csv.DictWriter(f,fieldnames=["pergunta","avisos"]);w.writeheader()
    for x in warnings:w.writerow({"pergunta":x["pergunta"],"avisos":"; ".join(x["avisos"])})
doc=fitz.open(PDF_PATH);pages=OUT/"paginas-pdf";pages.mkdir(exist_ok=True);thumbs=[];page_text=[]
for i,page in enumerate(doc):
    pix=page.get_pixmap(matrix=fitz.Matrix(1.5,1.5),alpha=False)
    pageim=Image.frombytes("RGB",[pix.width,pix.height],pix.samples)
    pageim.save(pages/f"pagina-{i+1:02d}.jpg","JPEG",quality=92,optimize=True)
    thumb=pageim.copy();thumb.thumbnail((300,420));canvas=Image.new("RGB",(320,455),"white")
    canvas.paste(thumb,((320-thumb.width)//2,25));ImageDraw.Draw(canvas).text((12,6),f"Página {i+1}",fill="black");thumbs.append(canvas)
    page_text.append(f"\n===== PÁGINA {i+1} =====\n"+page.get_text("text"))
cols=4;rows=(len(thumbs)+cols-1)//cols
sheet=Image.new("RGB",(cols*320,rows*455),(225,225,225))
for i,t in enumerate(thumbs):sheet.paste(t,((i%cols)*320,(i//cols)*455))
sheet.save(OUT/"contactos-pdf.jpg","JPEG",quality=91,optimize=True)
(OUT/"texto-pdf-por-pagina.txt").write_text("\n".join(page_text),encoding="utf-8")
# Contactos das 417 imagens do banco, numerados e com a resposta-chave para facilitar a conferência.
qthumbs=[];qout=OUT/"contactos-perguntas";qout.mkdir(exist_ok=True)
for item in questions:
    fname=(item.get("imagem") or {}).get("ficheiro","")
    fpath=IMG_DIR/fname.split("imagens/",1)[-1] if fname else None
    if not fpath or not fpath.is_file(): continue
    pic=Image.open(fpath).convert("RGB");pic.thumbnail((110,100))
    tile=Image.new("RGB",(190,150),"white")
    tile.paste(pic,((190-pic.width)//2,4))
    draw=ImageDraw.Draw(tile)
    draw.text((5,108),f"Q{item['numero']} | {item.get('categoria','')[:14]}",fill="black")
    answer=str(item.get("resposta_correcta_texto",""))
    draw.text((5,124),answer[:29],fill="black")
    qthumbs.append((item["numero"],tile))
for start in range(0,len(qthumbs),60):
    batch=qthumbs[start:start+60];cols=6;rows=(len(batch)+cols-1)//cols
    board=Image.new("RGB",(cols*190,rows*150),(230,230,230))
    for k,(_,tile) in enumerate(batch):board.paste(tile,((k%cols)*190,(k//cols)*150))
    board.save(qout/f"perguntas-{batch[0][0]:03d}-{batch[-1][0]:03d}.jpg","JPEG",quality=90,optimize=True)
# Recorte de referência do sinal temporário correspondente no PDF (mantido como evidência, não substitui a imagem original).
page=Image.open(pages/"pagina-16.jpg")
pdf_crop=page.crop((410,465,665,790))
pdf_crop.save(OUT/"referencia-pdf-Q223.jpg","JPEG",quality=94,optimize=True)
report={"apk_sha256":apk_sha,"q223_resource":q223["imagem"]["recurso"],
 "q223_resource_path":matches[0],"q223_original_resource_sha256":hashlib.sha256(source).hexdigest(),
 "q223_restored_file":"original/extraido/quizz/imagens/l14.jpg","q223_restored_sha256":image_sha,
 "q223_dimensions":list(im.size),"pdf_pages":len(doc),"corrected_questions":len(questions),
 "structural_counts":counts,"structural_warning_rows":warnings,
 "original_json_sha256":hashlib.sha256(ORIGINAL.read_bytes()).hexdigest(),
 "corrected_json_sha256":hashlib.sha256(CORRIGIDO.read_bytes()).hexdigest(),
 "note":"A imagem Q223 foi recuperada do recurso exacto do APK. A página 16 do PDF contém a mesma indicação em sinal temporário com painel A 15 km; não foi usada como substituto gráfico."}
(OUT/"relatorio.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
(OUT/"LEIA-ME.txt").write_text(
 "Auditoria do APK original, PDF de sinais e estrutura da cópia corrigida.\n"
 f"SHA256 APK confirmado: {apk_sha}\nRecurso Q223: {matches[0]}\n"
 f"Imagem Q223 restaurada: {dest.relative_to(ROOT)} ({im.width}x{im.height})\n"
 f"Páginas PDF renderizadas: {len(doc)}\nPerguntas verificadas: {len(questions)}\n"
 "A imagem PDF de referência não substitui o pictograma original.\n"
 "Os originais quizz.json, APK e PDF não foram alterados.\n",encoding="utf-8")
print(json.dumps(report,ensure_ascii=False,indent=2))
