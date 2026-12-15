#!/usr/bin/env python3
"""Extrai o Quiz de sinais do APK original (classe BaseDadosQuizz) para original/extraido/quizz/.
Uso: pip install androguard pillow && python3 tools/extrair_quizz.py
Dados tal como estão no APK, sem corrigir nada. A imagem de cada pergunta é a do mesmo índice (imagens[i])."""
import hashlib, json, os, sys, csv
from collections import Counter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import extrair_apk as E

APK_PATH, SAIDA = E.APK_PADRAO, "original/extraido/quizz"
APK, DEX = E.carregar_androguard()
apk = APK(APK_PATH)
campos, estat = E.interpretar_bytecode(apk, DEX, "/BaseDadosQuizz;")
for c in ("imagens", "categoria", "opcoes", "alineaCorrecta"):
    if c not in campos: sys.exit("campo em falta: " + c)
n = len(campos["imagens"])
assert sorted(campos["imagens"]) == list(range(n))
nomes = E.nomes_de_recursos(apk, sorted(set(campos["imagens"].values())))
os.makedirs(os.path.join(SAIDA, "imagens"), exist_ok=True)
sha_apk = hashlib.sha256(open(APK_PATH, "rb").read()).hexdigest()
perguntas, mapa, naorec = [], [], []
for i in range(n):
    alts = [campos["opcoes"][i][j] for j in sorted(campos["opcoes"][i])]
    certa = campos["alineaCorrecta"][i]
    cat = campos["categoria"].get(i)
    nome = nomes[campos["imagens"][i]]
    cam = E.caminho_da_imagem(apk, nome)
    av = []
    img = {"recurso_id": campos["imagens"][i], "recurso": "drawable/" + nome, "ficheiro": None}
    if cam:
        dados = apk.get_file(cam[0]); ext = cam[0].rsplit(".", 1)[1]
        rel = f"imagens/{nome}.{ext}"
        open(os.path.join(SAIDA, rel), "wb").write(dados)
        img.update({"ficheiro": rel, "sha256": hashlib.sha256(dados).hexdigest()}); img.update(E.analisar_imagem(dados))
    else:
        av.append("imagem_nao_encontrada_no_apk"); naorec.append({"pergunta": i + 1, "elemento": "imagem"})
    if cat is None: av.append("sem_categoria_no_apk"); naorec.append({"pergunta": i + 1, "elemento": "categoria"})
    if len(alts) != 4: av.append(f"alternativas:{len(alts)}")
    idx = alts.index(certa) if certa in alts else None
    if idx is None: av.append("resposta_correcta_nao_coincide_com_nenhuma_alternativa")
    perguntas.append({"numero": i + 1, "indice_global": i, "categoria": cat, "alternativas": alts,
                      "resposta_correcta_texto": certa, "resposta_correcta_indice": idx, "imagem": img,
                      "avisos": av, "origem": {"apk": os.path.basename(APK_PATH), "classe": estat["classe"],
                      "campos": {c: f"{c}[{i}]" for c in ("imagens", "categoria", "opcoes", "alineaCorrecta")}}})
    mapa.append({"pergunta": i + 1, "indice_global": i, "categoria": cat or "", "recurso_imagem": img["recurso"],
                 "ficheiro_imagem": img["ficheiro"] or "", "avisos": ";".join(av)})
doc = {"total_perguntas": n, "enunciado_fixo": "O sinal abaixo indica:",
       "enunciado_fixo_origem": "layout activity_quiz do APK (igual para todas as perguntas)",
       "ecra_de_arranque": {"categoria": "lista de categorias", "temporizador": ["off", "30s"], "botao": "Começar"},
       "fonte": {"apk": os.path.basename(APK_PATH), "sha256_apk": sha_apk, "extractor": "tools/extrair_quizz.py v1.0"},
       "perguntas": perguntas}
json.dump(doc, open(os.path.join(SAIDA, "quizz.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
json.dump({"por_pergunta": naorec, "estrutural": ["explicacao", "tema"]}, open(os.path.join(SAIDA, "nao-recuperado.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
w = csv.DictWriter(open(os.path.join(SAIDA, "mapeamento.csv"), "w", encoding="utf-8", newline=""), fieldnames=list(mapa[0]))
w.writeheader(); w.writerows(mapa)
cats = Counter(p["categoria"] or "(sem categoria)" for p in perguntas)
av = [(p["numero"], p["avisos"]) for p in perguntas if p["avisos"]]
L = ["# Relatório de extracção do Quiz de sinais", "",
     f"- APK: `{os.path.basename(APK_PATH)}` (sha256 `{sha_apk[:16]}…`) | classe `{estat['classe']}` | {estat['instrucoes']} instruções",
     f"- Instruções não interpretadas: {estat['nao_interpretadas']}",
     f"- Perguntas: {n} | imagens ligadas: {sum(1 for p in perguntas if p['imagem']['ficheiro'])} | enunciado fixo: «O sinal abaixo indica:»", "",
     "## Perguntas por categoria", ""] + [f"- {k}: {v}" for k, v in cats.most_common()] + ["", "## Irregularidades do APK (por validar; nada foi corrigido)", ""] \
    + [f"- Pergunta {a}: {', '.join(b)}" for a, b in av] + ["",
     "## Não recuperado", "", "- O APK não tem explicação nem tema por pergunta.",
     "- Respostas certas não confrontadas com o Código da Estrada (por validar).", "",
     "## Registo", "", "Ficheiros novos, fora dos reservados. O registo em `HISTORICO.md` e `data/exames/PENDENTE.md` fica por fazer: esses ficheiros estão reservados pela DADOS-086.", ""]
open(os.path.join(SAIDA, "RELATORIO.md"), "w", encoding="utf-8").write("\n".join(L))
print("perguntas:", n, "| categorias:", dict(cats), "| avisos:", av)
