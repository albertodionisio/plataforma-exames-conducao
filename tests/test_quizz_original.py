"""Testes dos dados do Quiz de sinais extraídos do APK (original/extraido/quizz/).
Executar na raiz: python3 -m unittest tests/test_quizz_original.py -v"""
import hashlib, json, os, unittest
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Q = os.path.join(RAIZ, "original", "extraido", "quizz")
DOC = json.load(open(os.path.join(Q, "quizz.json"), encoding="utf-8"))
P = DOC["perguntas"]

class TestQuizz(unittest.TestCase):
    def test_417_perguntas_pela_ordem_original(self):
        self.assertEqual(DOC["total_perguntas"], 417)
        self.assertEqual([p["numero"] for p in P], list(range(1, 418)))
        self.assertEqual([p["indice_global"] for p in P], list(range(417)))
    def test_imagens_ligadas_e_integras(self):
        sem = [p["numero"] for p in P if not p["imagem"]["ficheiro"]]
        self.assertEqual(sem, [223], "só a pergunta 223 não tem ficheiro de imagem no APK (registado)")
        for p in P:
            im = p["imagem"]
            if not im["ficheiro"]:
                continue
            with open(os.path.join(Q, im["ficheiro"]), "rb") as f:
                self.assertEqual(hashlib.sha256(f.read()).hexdigest(), im["sha256"])
        self.assertEqual(len({p["imagem"]["recurso"] for p in P}), 417)
    def test_categorias(self):
        cats = {p["categoria"] for p in P if p["categoria"]}
        self.assertEqual(len(cats), 9)
        self.assertEqual([p["numero"] for p in P if not p["categoria"]], [417])
    def test_irregularidades_do_apk_ficam_registadas_e_nada_e_inventado(self):
        n_alt = {p["numero"]: len(p["alternativas"]) for p in P if len(p["alternativas"]) != 4}
        self.assertEqual(sorted(n_alt.values()), [3, 5])
        sem = [p["numero"] for p in P if p["resposta_correcta_indice"] is None]
        self.assertEqual(sem, [314])
        for p in P:
            if p["resposta_correcta_indice"] is not None:
                self.assertEqual(p["alternativas"][p["resposta_correcta_indice"]], p["resposta_correcta_texto"])
            self.assertTrue(p["avisos"] or len(p["alternativas"]) == 4)
if __name__ == "__main__":
    unittest.main()
