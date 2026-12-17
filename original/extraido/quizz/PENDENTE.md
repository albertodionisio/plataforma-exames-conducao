# PENDENTE — Quiz de Sinais

Este ficheiro acompanha exclusivamente o fecho do banco do Quiz de Sinais extraído do APK original. A extração original `quizz.json` é imutável. As correcções de conteúdo ficam em `quizz-corrigido.json`.

## QUIZ-001 — Validação semântica e pedagógica das 417 perguntas

- **Estado:** EM CURSO.
- **Estrutura:** APROVADA na execução de 17-12-2026.
- **Objectivo:** confirmar, pergunta a pergunta, que o sinal apresentado, a legenda oficial, a resposta correcta e os três distractores são semanticamente coerentes e que só existe uma resposta defensável.

### Resultados técnicos confirmados — 17-12-2026

A execução do workflow `Auditar binários do Quiz de Sinais` terminou com sucesso:
- SHA-256 do APK original confirmado: `95d90835006bb68cdc6ed6093ef9a0a843d0632ed81810aa7722ab46dabc1da2`.
- Recurso original da Q223 encontrado em `res/drawable/l14.PNG`.
- Imagem recuperada e gravada em `original/extraido/quizz/imagens/l14.jpg` (117 × 147 px).
- Q223 actualizada na cópia corrigida para `imagens/l14.jpg`; aviso de imagem ausente removido.
- PDF de sinais com 69 páginas renderizado para inspeção.
- Auditoria da cópia corrigida: 417 perguntas; 417 com quatro alternativas; zero alternativas repetidas; zero respostas fora das alternativas; zero índices incoerentes; zero categorias vazias; zero referências ou ficheiros de imagem ausentes; zero referências de imagem duplicadas.
- O ficheiro `quizz.json`, o APK e o PDF originais não foram alterados.
- Commit que persistiu a recuperação: `39608f0e4fe3bfb203af3b151da8a49f498af776`.

### Cobertura semântica documentada
- Q204–209: seis imagens F50–F55 confrontadas com as legendas do PDF; respostas mantidas e distractores revistos.
- Q210–217: imagens L1–L8 revistas; distractores reconstruídos. Q221 permanece sob validação da legenda.
- Q226, Q228, Q229 e Q232–Q234: valores visíveis especificados após inspeção das imagens N correspondentes.
- Q150–154: respostas confrontadas com as pranchas E62–E66; distractores revistos.
- Q175–199: respostas confrontadas com as pranchas F21–F45; distractores ambíguos revistos nas perguntas identificadas no registo.
O registo `INSPECAO-VISUAL-416-IMAGENS.md` descreve revisões anteriores. A cobertura não deve ser extrapolada para perguntas não mencionadas:
- Q1–6: agentes reguladores, comparação documentada com o artigo 9 do Regulamento de Sinalização Rodoviária; fonte secundária, sem certificação oficial.
- Q7–89: sinais de perigo, comparação visual documentada com as legendas do Quadro IV.
- Q90–149: sinais de proibição, comparação visual documentada com as legendas E1–E61.
- Q155–174: sinais de obrigação, comparação visual documentada com as legendas F1–F20.
- Q200, Q202 e Q203: correcções documentadas a partir das imagens F46, F48 e F49.
- Q312–359: revisão semântica e de distractores documentada para G40–G87.
- Existem ainda revisões pontuais documentadas para Q44–45, Q57–58, Q166–167, Q179–180, Q255, Q308, Q357, Q367, Q374, Q385, Q387, Q389, Q395, Q397, Q400, Q410, Q412, Q413 e Q417.

### Trabalho ainda necessário

1. **Revisão semântica integral:** verificar os intervalos ainda sem revisão individual demonstrada, especialmente Q221, Q236, Q242 e Q252, além da revisão integral de distractores das restantes perguntas Q218–254 (excepto Q223), e Q256–311 e Q360–417 (excepto itens pontuais e Q312–359).
2. **Distractores:** confirmar plausibilidade, distinção e ausência de respostas parcialmente correctas em todas as perguntas; quatro opções distintas não garantem qualidade pedagógica. Conferir prioritariamente as opções quase equivalentes em Q204–205 e a redacção dos sinais combinados Q225–253.
3. **Q264 — conferência normativa:** a imagem inclui painel suplementar com peão sob sinal de cedência; confirmar a legenda exacta antes de manter ou corrigir «Estrada com prioridade». Não alterar a resposta sem fonte documental.
4. **Correspondência legal:** confrontar cada código de sinal e designação com a prancha/legenda exacta do PDF e, quando a legenda não baste, com a edição oficial do Regulamento de Sinalização Rodoviária.
5. **Revisão das imagens:** confirmar individualmente que o ficheiro associado a cada pergunta representa o sinal descrito. A Q223 está agora recuperada do APK. A página 16 do PDF contém uma composição temporária relacionada, mas não substitui o recurso original L14.
6. **Validação final:** repetir auditoria estrutural depois de todas as alterações semânticas e guardar um registo de decisões por pergunta.
7. **Integração no site:** só depois de a auditoria semântica estar concluída. Implementar o Quiz no item «Pendente» da barra inferior e testar categorias, temporizador desligado/30 s, início, respostas, pontuação, navegação e modo móvel.

### Critérios de conclusão

- 417/417 perguntas com correspondência imagem–código–legenda–resposta verificada.
- Quatro alternativas distintas e pedagogicamente adequadas por pergunta.
- Uma única resposta defensável em cada pergunta.
- 417/417 imagens presentes e associadas, sem substituições por sinais apenas parecidos.
- Auditoria estrutural final aprovada.
- Fluxo completo do Quiz integrado e testado no site.

### Regras de preservação

- Nunca editar `quizz.json`.
- Não inventar imagens, legendas, respostas ou alternativas.
- Não tratar a auditoria automática como certificação jurídica ou pedagógica.
- Não integrar no site enquanto a revisão semântica não estiver concluída.

## Execução automatizada

- Ferramenta: `tools/auditar_quiz_sinais_binarios.py`.
- Workflow: `.github/workflows/auditar-quiz-sinais-binarios.yml`.
- Última execução concluída com sucesso: [GitHub Actions — auditoria binária](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49976056553).
- Artefacto de auditoria: `auditoria-binarios-quiz-sinais-main` (retenção temporária de 14 dias).
