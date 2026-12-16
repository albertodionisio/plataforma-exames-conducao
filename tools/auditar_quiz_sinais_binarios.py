#!/usr/bin/env python3
"""Auditoria isolada dos recursos L14 do APK e renderização do PDF de sinais.
Não altera os ficheiros originais nem a cópia corrigida do Quiz.
"""
from pathlib import Path
import hashlib, json, os, sys
from PIL import Image, ImageOps, ImageDraw
import fitz
from androguard.core.apk import APK

ROOT=Path.cwd()
APK_PATH=ROOT/"original/Codigo_e_Sinais_de_Transito_1_1.apk"
PDF_PATH=ROOT/"original/referencia/sinais.pdf"
OUT=ROOT/"artifacts/quiz-sinais-auditoria"
OUT.mkdir(parents=True,exist_ok=True)
EXPECTED="95d90835006bb68cdc6ed6093ef9a0a843d0632ed81810aa7722ab46dabc1da2"
apk_sha=hashlib.sha256(APK_PATH.read_bytes()).hexdigest()
if apk_sha != EXPECTED:
    raise SystemExit(f"SHA256 do APK diverge do registo: {apk_sha}")
apk=APK(str(APK_PATH))
rid=2131231899
try:
    resource_name=apk.get_android_resources().get_resource_xml_name(rid)
except Exception as exc:
    resource_name=f"não resolvido: {exc}"
matches=[p for p in apk.get_files() if Path(p).stem.lower()=="l14" and p.startswith("res/")]
l14=[]
for idx,name in enumerate(matches,1):
    data=apk.get_file(name)
    ext=Path(name).suffix or ".bin"
    dest=OUT/f"l14-recurso-{idx}{ext}"
    dest.write_bytes(data)
    l14.append({"apk_path":name,"artifact":dest.name,"bytes":len(data),"sha256":hashlib.sha256(data).hexdigest()})
report={"apk_sha256":apk_sha,"resource_id":rid,"resource_name":resource_name,"matching_files":l14,
        "l14_found":bool(l14),"pdf":str(PDF_PATH.relative_to(ROOT))}
doc=fitz.open(PDF_PATH)
report["pdf_pages"]=len(doc)
thumbs=[]
pages_dir=OUT/"paginas-pdf"
pages_dir.mkdir(exist_ok=True)
for i,page in enumerate(doc):
    pix=page.get_pixmap(matrix=fitz.Matrix(1.25,1.25),alpha=False)
    img=Image.frombytes("RGB",[pix.width,pix.height],pix.samples)
    page_path=pages_dir/f"pagina-{i+1:02d}.jpg"
    img.save(page_path,"JPEG",quality=88,optimize=True)
    thumb=img.copy()
    thumb.thumbnail((300,420))
    canvas=Image.new("RGB",(320,455),"white")
    canvas.paste(thumb,((320-thumb.width)//2,25))
    ImageDraw.Draw(canvas).text((12,6),f"Página {i+1}",fill="black")
    thumbs.append(canvas)
cols=4
rows=(len(thumbs)+cols-1)//cols
sheet=Image.new("RGB",(cols*320,rows*455),(225,225,225))
for i,im in enumerate(thumbs):
    sheet.paste(im,((i%cols)*320,(i//cols)*455))
sheet.save(OUT/"contactos-69-paginas.jpg","JPEG",quality=90,optimize=True)
(OUT/"relatorio.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
(OUT/"LEIA-ME.txt").write_text(
 "Auditoria gerada a partir dos binários da main. O APK original e o PDF original não foram modificados.\n"
 f"SHA256 APK: {apk_sha}\n"
 f"Recurso Android: {resource_name}\n"
 f"Ficheiros L14 localizados no APK: {len(l14)}\n"
 f"Páginas renderizadas do PDF: {len(doc)}\n"
 "Consultar contactos-69-paginas.jpg para localizar visualmente o sinal L14 e a pasta paginas-pdf para ampliações.\n",
 encoding="utf-8")
print(json.dumps(report,ensure_ascii=False,indent=2))
