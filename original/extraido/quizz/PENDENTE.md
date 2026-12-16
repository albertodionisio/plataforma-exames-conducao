# PENDENTE — Quiz de Sinais

Este ficheiro acompanha apenas a auditoria do banco do Quiz de Sinais extraído do APK original. A extração original em quizz.json é imutável. As correcções ficam exclusivamente em quizz-corrigido.json.

## QUIZ-001 — Fecho da auditoria integral das 417 perguntas

- **Estado:** EM CURSO.
- **Objectivo:** confirmar as 417 perguntas, as quatro alternativas, a unicidade e qualidade pedagógica dos distractores, a correspondência da resposta com a imagem e a nomenclatura das legendas do PDF.
- **Concluído nesta execução (16-12-2026):**
  - Revisão semântica das 48 perguntas Q312–359, correspondentes aos sinais G40–G87 do Quadro VII.
  - Reabertura e inspeção visual individual, no repositório actual, dos 48 ficheiros `g40.jpg`–`g87.jpg` associados a Q312–359; não foi observada divergência evidente entre os pictogramas e as respostas marcadas. Esta verificação visual não substitui a conferência legal da legenda oficial.
  - Reformulação dos distractores de Q312–359, com quatro alternativas distintas e uma resposta alinhada com a legenda.
  - Revisão complementar dos distractores em Q361, Q385, Q387, Q389, Q395, Q397, Q400, Q410 e Q412.
  - Confirmação semântica de Q367/H7 e Q374/H14 através das legendas do Quadro VIII.
  - Correcção de Q413 para «Luís Cabral a 150 m a norte».
  - Reposição da categoria «indicacao» na Q417.
  - Validação estrutural de 417 registos: quatro alternativas por pergunta, alternativas distintas, texto/índice da resposta coerentes e categorias preenchidas.
- **Resultado estrutural:** 0 erros de estrutura. A única falha de recurso é a imagem ausente da Q223.
- **Imagens disponíveis:** 416 ficheiros para 417 perguntas. A pasta de imagens não contém l14.jpg.

## Pendências para fechar

1. **Q223/L14 — recuperar a imagem original.** A legenda está confirmada no Quadro XI como «Trânsito proibido a veículos de mercadorias na fila à direita», mas o ficheiro original drawable/l14 não foi extraído. O APK está no repositório, mas o conector GitHub não conseguiu transferir o binário devido ao limite de tamanho. Não usar recorte do PDF como se fosse o recurso original.
2. **Distractores fora dos lotes revistos.** Concluir a revisão pedagógica de unicidade e plausibilidade nas restantes perguntas, sobretudo Q360–417, e confirmar que os distractores não são parcialmente correctos ou demasiado próximos da resposta certa.
3. **Revisão final após recuperação da imagem.** Reexecutar a validação automatizada, confirmar a presença de 417/417 imagens e rever o relatório de auditoria.
4. **Integração:** só preparar a integração no Quiz de Sinais depois de todos os critérios acima estarem satisfeitos. Não alterar agora o código da interface.

## Critérios de conclusão

- 417/417 perguntas verificadas semanticamente.
- Quatro alternativas distintas e pedagogicamente adequadas em cada pergunta.
- Uma única resposta defensável, confirmada pela imagem e pela legenda.
- 417/417 imagens originais recuperadas e associadas, ou uma resolução documental explícita aprovada para qualquer excepção.
- Validação automática aprovada e relatório actualizado.

## Regras de preservação

- Nunca editar quizz.json.
- Não inventar imagens, legendas, respostas ou alternativas.
- O PDF do projecto é referência de correspondência visual; não constitui certificação jurídica independente pelo INATRO.
- Não integrar no app antes da conclusão da auditoria de conteúdo e estrutura.

## Actualização técnica — 16-12-2026 (auditoria binária)

- Foi criada a ferramenta `tools/auditar_quiz_sinais_binarios.py`, que verifica o recurso Android `drawable/l14` no APK original e renderiza as 69 páginas do PDF de sinais para contacto visual e ampliação.
- Foi criado o workflow `.github/workflows/auditar-quiz-sinais-binarios.yml`, configurado para executar na `main` por execução manual ou por alteração dos próprios ficheiros de auditoria.
- Estes ficheiros não alteram `quizz.json`, `quizz-corrigido.json`, o APK original nem o PDF original. Os resultados são publicados como artefacto temporário durante 14 dias.
- **Execução ainda necessária:** abrir GitHub → Actions → “Auditar binários do Quiz de Sinais” → Run workflow → branch `main`. A ligação GitHub disponível nesta sessão permite criar e consultar ficheiros, mas não iniciar directamente uma execução manual; os commits via integração também não iniciaram este workflow.
- Após a execução, inspeccionar a folha de contacto das 69 páginas e as páginas individuais para localizar L14; confirmar se o recurso `l14` existe no APK e, se existir, recuperar o ficheiro original. Só depois actualizar a associação de Q223 na cópia corrigida.
- **Estado:** ferramenta e workflow preparados; extracção binária e recuperação de Q223 continuam pendentes.

## Plano de fecho — auditoria consolidada do conteúdo (16-12-2026)

### Cobertura já documentada no registo visual
Os intervalos abaixo são os que têm revisão descrita no ficheiro `INSPECAO-VISUAL-416-IMAGENS.md`; não se deve inferir que os intervalos intermédios ou não listados estejam revistos.

- Q1–6: agentes reguladores, 6/6 confrontadas com o artigo 9 do Regulamento de Sinalização Rodoviária; confirmação documental ainda não oficial.
- Q7–89: sinais de perigo, 83/83 imagens confrontadas com as legendas indicadas no PDF; Q52–53 corrigidas, distratores melhorados em vários itens.
- Q90–149: sinais de proibição, 60/60 imagens confrontadas com as legendas E1–E61; inclui correcções de limites e respostas Q118–119.
- Q155–174: sinais de obrigação, 20/20 imagens confrontadas com F1–F20.
- Q200, Q202 e Q203: respostas e alternativas corrigidas após divergência visual.
- Q417: categoria atribuída como indicação, com base na imagem; inferência editorial.
- Q223: sem imagem no repositório; recurso original esperado `drawable/l14`, por recuperar.
- Q44–45, Q57–58, Q166–167, Q179–180, Q255, Q308, Q357, Q367 e Q374: revisões/correcções pontuais registadas; não contam como revisão integral dos intervalos envolventes.

### Intervalos sem revisão integral demonstrada no registo
Q150–154, Q175–199, Q204–254 (excepto Q223), Q256–417 (excepto os itens pontuais acima). Estes intervalos exigem inspecção por pergunta e confronto com a prancha exacta do PDF. Não marcar como concluídos por extrapolação.

### Bloqueios e sequência técnica
1. Executar o workflow **Auditar binários do Quiz de Sinais** na branch `main` para gerar o artefacto com as 69 páginas do PDF, a pesquisa do recurso L14 e a auditoria estrutural.
2. Rever o contacto das páginas e abrir as páginas relevantes em resolução completa; não associar recortes sem correspondência inequívoca entre código/legenda do sinal e pergunta.
3. Recuperar Q223 apenas se o APK ou a prancha oficial contiverem o recurso exacto; se não existir, registar a ausência e obter uma fonte oficial equivalente.
4. Inspeccionar os intervalos ainda não cobertos, em lotes de 15–20 perguntas, guardando para cada item: código do sinal, página do PDF, correspondência visual, exactidão da chave, qualidade dos três distratores e decisão.
5. Reexecutar a validação estrutural sobre os 417 itens e validar semanticamente todas as respostas.
6. Só depois integrar o Quiz na opção «Pendente» da barra inferior e testar categoria, temporizador desligado/30 s, início, resposta, pontuação, navegação e modo móvel.

### Limite da auditoria automática
A ferramenta `tools/auditar_quiz_sinais_binarios.py` verifica SHA-256 do APK, procura o recurso de Q223, renderiza o PDF completo e verifica estrutura da cópia corrigida. Não decide o significado legal dos sinais nem certifica a qualidade pedagógica dos distratores.

