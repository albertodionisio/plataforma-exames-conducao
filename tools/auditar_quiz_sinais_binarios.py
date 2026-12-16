#!/usr/bin/env python3
"""Auditoria binária e estrutural do Quiz de Sinais, sem alterar fontes."""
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
OUT=ROOT/"artifacts/quiz-sinais-auditoria"
OUT.mkdir(parents=True,exist_ok=True)
EXPECTED="95d90835006bb68cdc6ed6093ef9a0a843d0632ed81810aa7722ab46dabc1da2"
apk_sha=hashlib.sha256(APK_PATH.read_bytes()).hexdigest()
if apk_sha != EXPECTED:
    raise SystemExit(f"SHA256 do APK diverge do registo de extração: {apk_sha}")
apk=APK(str(APK_PATH))
original=json.loads(ORIGINAL.read_text(encoding="utf-8"))
corrigido=json.loads(CORRIGIDO.read_text(encoding="utf-8"))
q223=original["perguntas"][222]
resource=q223["imagem"]["recurso"].split("/",1)[-1]
candidates=[]
for name in apk.get_files():
    if Path(name).stem.casefold()==resource.casefold() and name.startswith("res/"):
        data=apk.get_file(name)
        ext=Path(name).suffix or ".bin"
        dest=OUT/f"q223-{Path(name).name}"
        dest.write_bytes(data)
        candidates.append({"apk_path":name,"artifact":dest.name,"bytes":len(data),
                           "sha256":hashlib.sha256(data).hexdigest()})
# Estrutura da versão corrigida: não certifica conteúdo jurídico.
questions=corrigido.get("perguntas",[])
warnings=[]
counts={"questions":len(questions),"alternatives_4":0,"duplicate_options":0,
        "answer_text_mismatch":0,"answer_index_mismatch":0,"blank_category":0,
        "missing_image_reference":0,"duplicate_image_reference":0}
seen_images={}
for q in questions:
    n=q.get("numero")
    alts=q.get("alternativas") or []
    norm=[str(x).strip().casefold() for x in alts]
    answer=str(q.get("resposta_correcta_texto") or "").strip().casefold()
    idx=q.get("resposta_correcta_indice")
    issues=[]
    if len(alts)==4: counts["alternatives_4"]+=1
    else: issues.append(f"alternativas={len(alts)}")
    if len(set(norm))!=len(norm):
        counts["duplicate_options"]+=1; issues.append("alternativas repetidas")
    if answer not in norm:
        counts["answer_text_mismatch"]+=1; issues.append("resposta fora das alternativas")
    if not isinstance(idx,int) or idx<0 or idx>=len(alts) or norm[idx]!=answer:
        counts["answer_index_mismatch"]+=1; issues.append("índice da resposta incoerente")
    if not str(q.get("categoria") or "").strip():
        counts["blank_category"]+=1; issues.append("categoria vazia")
    image=(q.get("imagem") or {}).get("ficheiro")
    if not image:
        counts["missing_image_reference"]+=1; issues.append("imagem sem ficheiro associado")
    else:
        if image in seen_images:
            counts["duplicate_image_reference"]+=1
            issues.append(f"imagem também associada à Q{seen_images[image]}")
        else: seen_images[image]=n
        if not (ROOT/"original/extraido/quizz"/image).is_file():
            issues.append("ficheiro de imagem não existe no repositório")
    if issues: warnings.append({"pergunta":n,"avisos":issues})
with (OUT/"auditoria-estrutural.csv").open("w",encoding="utf-8",newline="") as f:
    w=csv.DictWriter(f,fieldnames=["pergunta","avisos"]);w.writeheader()
    for x in warnings:w.writerow({"pergunta":x["pergunta"],"avisos":"; ".join(x["avisos"])})
# Renderização integral do PDF para inspecção por prancha e por página.
doc=fitz.open(PDF_PATH)
pages=OUT/"paginas-pdf";pages.mkdir(exist_ok=True)
thumbs=[]
for i,page in enumerate(doc):
    pix=page.get_pixmap(matrix=fitz.Matrix(1.5,1.5),alpha=False)
    img=Image.frombytes("RGB",[pix.width,pix.height],pix.samples)
    img.save(pages/f"pagina-{i+1:02d}.jpg","JPEG",quality=92,optimize=True)
    thumb=img.copy();thumb.thumbnail((300,420))
    canvas=Image.new("RGB",(320,455),"white")
    canvas.paste(thumb,((320-thumb.width)//2,25))
    ImageDraw.Draw(canvas).text((12,6),f"Página {i+1}",fill="black")
    thumbs.append(canvas)
cols=4;rows=(len(thumbs)+cols-1)//cols
sheet=Image.new("RGB",(cols*320,rows*455),(225,225,225))
for i,im in enumerate(thumbs):sheet.paste(im,((i%cols)*320,(i//cols)*455))
sheet.save(OUT/"contactos-pdf.jpg","JPEG",quality=91,optimize=True)
report={"apk_sha256":apk_sha,"q223_resource":q223["imagem"]["recurso"],
        "q223_resource_candidates":candidates,"pdf_pages":len(doc),
        "corrected_questions":counts["questions"],"structural_counts":counts,
        "structural_warning_rows":warnings,
        "original_json_sha256":hashlib.sha256(ORIGINAL.read_bytes()).hexdigest(),
        "corrected_json_sha256":hashlib.sha256(CORRIGIDO.read_bytes()).hexdigest(),
        "note":"Auditoria estrutural não equivale a revisão semântica/legal nem inspeção visual das 417 perguntas."}
(OUT/"relatorio.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
(OUT/"LEIA-ME.txt").write_text(
 "Auditoria do APK original, PDF de sinais e estrutura da cópia corrigida.\n"
 f"SHA256 APK confirmado: {apk_sha}\n"
 f"Recurso esperado Q223: {q223['imagem']['recurso']}\n"
 f"Candidatos de imagem encontrados no APK: {len(candidates)}\n"
 f"Páginas PDF renderizadas: {len(doc)}\n"
 f"Perguntas verificadas estruturalmente: {counts['questions']}\n"
 "Ver relatorio.json, auditoria-estrutural.csv, contactos-pdf.jpg e paginas-pdf/.\n"
 "Nenhum ficheiro original ou corrigido foi alterado.\n",encoding="utf-8")
print(json.dumps(report,ensure_ascii=False,indent=2))
