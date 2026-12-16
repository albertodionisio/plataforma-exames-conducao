# PENDENTE — Quiz de Sinais

Este ficheiro acompanha apenas a auditoria do banco do Quiz de Sinais extraído do APK original. A extração original em quizz.json é imutável. As correcções ficam exclusivamente em quizz-corrigido.json.

## QUIZ-001 — Fecho da auditoria integral das 417 perguntas

- **Estado:** EM CURSO.
- **Objectivo:** confirmar as 417 perguntas, as quatro alternativas, a unicidade e qualidade pedagógica dos distractores, a correspondência da resposta com a imagem e a nomenclatura das legendas do PDF.
- **Concluído nesta execução (16-12-2026):**
  - Revisão semântica das 48 perguntas Q312–359, correspondentes aos sinais G40–G87 do Quadro VII.
  - Reformulação dos distractores de Q312–359, com quatro alternativas distintas e uma resposta alinhada com a legenda.
  - Correcção de Q413 para «Luís Cabral a 150 m a norte».
  - Reposição da categoria «indicacao» na Q417.
  - Validação estrutural de 417 registos: quatro alternativas por pergunta, alternativas distintas, texto/índice da resposta coerentes e categorias preenchidas.
- **Resultado estrutural:** 0 erros de estrutura. A única falha de recurso é a imagem ausente da Q223.
- **Imagens disponíveis:** 416 ficheiros para 417 perguntas. A pasta de imagens não contém l14.jpg.

## Pendências para fechar

1. **Q223/L14 — recuperar a imagem original.** A legenda está confirmada no Quadro XI como «Trânsito proibido a veículos de mercadorias na fila à direita», mas o ficheiro original drawable/l14 não foi extraído. O APK está no repositório, mas o conector GitHub não conseguiu transferir o binário devido ao limite de tamanho. Não usar recorte do PDF como se fosse o recurso original.
2. **Distractores fora de Q312–359.** Concluir a revisão pedagógica de unicidade e plausibilidade nos restantes lotes, sobretudo Q360–417, e confirmar que os distractores não são parcialmente correctos ou demasiado próximos da resposta certa.
3. **Q367/Q374 e restantes dúvidas semânticas de Indicação.** A legenda visual foi confrontada, mas as dúvidas assinaladas no relatório devem ser fechadas com formulação exacta.
4. **Revisão final após recuperação da imagem.** Reexecutar a validação automatizada, confirmar a presença de 417/417 imagens e rever o relatório de auditoria.
5. **Integração:** só preparar a integração no Quiz de Sinais depois de todos os critérios acima estarem satisfeitos. Não alterar agora o código da interface.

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
