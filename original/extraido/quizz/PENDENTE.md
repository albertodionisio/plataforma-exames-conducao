# PENDENTE — Quiz de Sinais

Este ficheiro acompanha apenas o banco do Quiz de Sinais extraído do APK original. A extração `quizz.json` é imutável; todas as correcções devem ficar em `quizz-corrigido.json`, com evidência registada em `AUDITORIA-FASE-2.md` e `INSPECAO-VISUAL-416-IMAGENS.md`.

## QUIZ-001 — Validação integral das 417 perguntas do Quiz de Sinais

- **Estado:** EM CURSO — ChatGPT — 2026-12-16 — ficheiros: `quizz-corrigido.json`, `AUDITORIA-FASE-2.md`, `INSPECAO-VISUAL-416-IMAGENS.md`, `PROPOSTAS-CORRECAO.json`, `REVISAO-OBRIGACAO-2026-12-16.md`.
- **Objectivo:** deixar as 417 perguntas com quatro alternativas distintas, uma única resposta correcta, chave coerente com a imagem e nomenclatura conforme as legendas do PDF de sinais.
- **Concluído:** extracção estrutural de 417 registos; inspecção visual registada das 416 imagens existentes; Agente regulador (1–6) confrontada; Perigo (7–89) revista 83/83; Proibição (90–154) revista 65/65; Obrigação (155–209) revista 55/55; correcções fundamentadas de respostas 52, 53, 86, 87, 118, 119, 200, 202, 203 e 308; valores dos sinais preenchidos onde visíveis (Q101, 102, 108–112, 121, 126, 138, 255); categoria 417 atribuída; alternativas irregulares/repetidas regularizadas na cópia auditada.
- **Estado estrutural actual:** 417 perguntas; quatro alternativas distintas em cada registo; texto e índice da resposta coerentes; todas as categorias preenchidas; pergunta 223 continua sem imagem.
- **Por fazer:**
  1. Recuperar a imagem original da pergunta 223 a partir do APK original. A prancha do Quadro XI, página 51 do PDF, confirma a referência L14 e o significado, mas o recorte de referência não deve ser confundido com o recurso original extraído do APK.
  2. Continuar a revisão semântica/legal das respostas e dos distratores, por categoria, confrontando cada imagem com a legenda exacta no PDF. Revisão semântica restante: Informação (Q312–359) e Indicação (Q360–417). No lote Q312–359, foram corrigidas Q326, Q328–329, Q332 e Q348–355; as restantes correspondências e distratores ainda não estão fechados. A categoria Afectação à via (Q210–224) já foi confrontada com o Quadro XI; Q223/L14 tem legenda confirmada, mas continua sem o ficheiro de imagem original do APK integrado.
  3. Rever as alternativas das perguntas já regularizadas para garantir que cada conjunto tem apenas uma resposta defensável e que os distratores não são ambíguos.
  4. Executar validação automática específica da cópia auditada e registar o resultado.
  5. Só depois de concluir a validação do banco, preparar a integração no Quiz de Sinais da plataforma; não alterar agora o código da interface nem substituir a extração original.
- **Bloqueio conhecido:** o APK original está guardado em `original/Codigo_e_Sinais_de_Transito_1_1.apk`, mas o conector de leitura não consegue transferir o binário devido ao limite de tamanho. A pergunta 223 não pode ser preenchida por suposição.
- **Critério de conclusão:** 417/417 perguntas verificadas; quatro alternativas distintas; uma resposta correcta confirmada por sinal/fonte; imagem recuperada ou caso explicitamente resolvido por evidência da fonte; teste automatizado aprovado; relatórios e histórico actualizados. Qualquer caso sem evidência suficiente permanece explicitamente bloqueado e impede declarar a validação integral concluída.

## Regras de preservação

- Nunca editar `quizz.json` (extração original do APK).
- Não inventar imagem, legenda, resposta ou alternativa para resolver uma lacuna.
- Não declarar validação jurídica oficial: o PDF do projecto é referência visual; dúvidas normativas devem ser assinaladas para confirmação profissional/INATRO.
- Não integrar no app antes de a cópia auditada passar a validação de conteúdo e de estrutura.


### Actualização de progresso — 2026-12-16, continuação
- Afectação à via Q210–224: nomenclatura confrontada com o Quadro XI; Q223/L14 continua sem o ficheiro original no pacote.
- Cedência de passagem Q259–271: 13/13 confrontadas com os Quadros XII/XIII.
- Informação Q272–311: revisão registada no relatório; continuar Q312–359.
- Indicação Q360–417: confrontadas as legendas H1–H60; ajustes em Q373, Q394, Q401, Q404 e Q406 registados. Falta a revisão visual individual completa das imagens da categoria.
- A Fase 2 permanece EM CURSO; não integrar ainda no app.


## Actualização de execução — 2026-12-16

- Q312–359: revisão semântica concluída por correspondência individual dos recursos G40–G87 com o Quadro VII; respostas e distractores revistos e corrigidos.
- Q413: marcador de distância incompleto corrigido para 150 m a norte.
- Q417: categoria «indicacao» reposta.
- Validação estrutural: 417 perguntas; quatro alternativas distintas em cada uma; índice/texto da resposta alinhados; categorias preenchidas. Resultado: 0 erros estruturais.
- Imagens: 416 ficheiros para 417 perguntas. A única ausência continua a ser Q223/L14.
- Q223: bloqueada. O APK original está no repositório, mas a transferência binária pelo conector GitHub excedeu o limite de resposta. A imagem do PDF foi usada apenas como referência de legenda, não como substituta do recurso APK.

### Pendências reais para fechar a Fase 2
1. Extrair drawable/l14 do APK original e integrar o ficheiro original em imagens/l14.jpg, mantendo o hash de origem e actualizando o caminho da Q223.
2. Rever semanticamente os restantes lotes ainda não fechados, em particular as perguntas 360–417 onde a própria auditoria assinala distractores por validar e as Q367/Q374 que precisam de confirmação final da designação.
3. Fazer revisão de unicidade e qualidade pedagógica dos distractores em todo o banco fora do lote Q312–359.
4. Reexecutar a validação automática e a inspecção visual após a recuperação de L14.
5. Só depois preparar a integração no código da aplicação. Não alterar a interface nesta fase.

Estado: EM CURSO. A validação estrutural passou; a validação integral de conteúdo e imagem ainda não está concluída.
