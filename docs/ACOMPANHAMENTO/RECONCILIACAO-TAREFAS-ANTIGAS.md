# Reconciliação das tarefas antigas de conteúdo — ESTRADA-JB

**Data da auditoria:** 03-12-2026  
**Branch consultada:** `feat/firebase-full-migration`  
**Âmbito:** registos DADOS antigos, conteúdo dos 51 exames, mapas, carregamento, evidência de CI e reservas.  
**Limite desta reconciliação:** não foram alterados enunciados, alternativas, respostas, explicações, imagens ou sinais.

## Resultado executivo

A leitura cruzada de `data/exames/PENDENTE.md`, `PENDENTE.md`, `HISTORICO.md`, `docs/ACOMPANHAMENTO/PLANO-MESTRE.md`, `docs/ESTADO-ATUAL.md` e `docs/referencias-exames/RELATORIO-DUPLICACOES.md` encontrou registos antigos que já não descrevem o estado actual. Existem 51 ficheiros de exame, 51 mapas e carregamento dos 51 exames em `index.html`. Isto comprova presença estrutural, não validação jurídica, correspondência visual nem preservação da ordem original do APK.

A reconciliação documental identificou quatro situações:
1. **Trabalho estrutural já executado, mas descrições antigas ainda dizem que falta criar/ligar ficheiros ou mapas.**
2. **Tarefas parcialmente concluídas**, com questões de conteúdo ou decisões específicas ainda abertas.
3. **Tarefas adiadas/reservadas**, que devem permanecer protegidas até à etapa final dos sinais ou autorização do proprietário.
4. **Registos contraditórios ou com referências provavelmente trocadas**, que não devem ser corrigidos por suposição.

## Classificação por grupos

### A. Exames 2–30 — tarefas antigas DADOS-001 a DADOS-031

- **DADOS-001 (Exame 2):** 25 perguntas, mapa, 25 imagens e integração estão presentes. A nota antiga que limita o progresso à criação/integração está superada. Permanecem referências a duplicações com E3/E4 e a dúvida visual G13/«parque de estacionamento para táxis» na Q13. A correspondência visual fica para a etapa final de sinais. Não fechar enquanto a classificação de conteúdo que ainda for necessária não estiver reconciliada.
- **DADOS-002 (Exame 3):** o mapa existe, o exame tem 25 perguntas e 25 associações de imagem e está carregado. A nota antiga «falta o mapa» está superada. Permanecem as questões de conteúdo/duplicações registadas; não alterar o exame nesta auditoria.
- **DADOS-006 (Exame 5):** 25 perguntas e mapa presentes; 11 imagens associadas e 14 referências de imagem da origem ainda sem associação no código. A revisão textual registada passou no auditor, mas Q13 não identifica a categoria de carta na fonte. Não inventar a categoria. A lacuna de imagem fica para a etapa final.
- **DADOS-009 a DADOS-031 (Exames 8–30):** os estados antigos repetem, em vários casos, «revisão pedagógica/jurídica, duplicações e confirmação visual pendentes», apesar de haver revisões, correcções e CI posteriores registados no histórico. Não se pode tratar o grupo inteiro como concluído: é necessário reconciliar individualmente cada ID com o respectivo mapa, histórico e evidência mais recente antes de o retirar. A validação visual de sinais/imagens permanece adiada.
- **DADOS-011 (Exame 10):** o registo de revisão e CI existe; a dúvida visual de Q21 está dependente da etapa final de imagens/sinais. Não declarar validação visual.
- **DADOS-013/014/015 (Exames 12–14):** existem alterações e CI posteriores às notas iniciais. E13Q23 está esclarecida no mapa; E14Q5 continua com enunciado incompleto na origem. A confirmação de sinais fica adiada. Os estados antigos devem deixar de sugerir que nada foi feito, mas não justificam encerrar integralmente estes IDs.
- **DADOS-017/018 (Exames 16/17):** conteúdo, mapas e associações estão presentes; existem reformulações e classificação de duplicações posteriores. O grupo de sinal E17Q16/E25Q19 permanece dependente da etapa final de sinais.
- **DADOS-019:** o cabeçalho identifica o Exame 18, mas uma nota parcial menciona `exame25.js`. É uma inconsistência documental que exige confirmação pelo histórico/commit de origem; não corrigir por inferência.
- **DADOS-020 a DADOS-024 e DADOS-027 a DADOS-031:** os estados de «conteúdo, imagens e integração presentes» são coerentes com o inventário estrutural, mas as pendências genéricas de revisão/duplicações precisam de ser substituídas por pendências específicas e evidenciadas. A presença de `imagem.src` não equivale a correspondência visual validada.
- **DADOS-025 (Exame 24):** o estado antigo diz «imagens e integração pendentes», mas o inventário actual indica 25/25 associações de imagem nos Exames 2–4 e 6–30. A descrição está desactualizada quanto à presença dos campos/caminhos; a validação visual continua pendente. Confirmar o conteúdo detalhado do mapa antes de declarar as imagens correctas.
- **DADOS-026 (Exame 25):** 25 imagens associadas e exame carregado. Q3 e Q13 continuam com dúvidas específicas; Q20 foi reformulada. A validação visual fica para a etapa final.

### B. Exames originais 33–38

- **DADOS-034 (Exame 33):** continua reservada a outra sessão. Preservar a reserva; não alterar ficheiro, mapa ou estado da tarefa.
- **DADOS-037 (Exame 36) e DADOS-038 (Exame 37):** tarefas LIVRES, com conteúdo, mapas e validação estrutural registados; teste funcional do proprietário e integração de sinais estão separados. Não as assumir nesta reconciliação.
- **DADOS-039 (Exame 38):** continua EM CURSO, com correcção de Q16 e reconciliação de sobreposição. Preservar a reserva indicada; não alterar o exame.

### C. Tarefas transversais

- **DADOS-079:** adiada para o final da Fase 2; reserva de outra sessão preservada. Não executar agora.
- **DADOS-080:** integração portada e CI histórico aprovado, mas confirmação visual/correspondências J109 e G66 permanecem por validar. A tarefa está expressamente adiada e reservada; não executar agora.
- **DADOS-082:** implementação e CI registados; validação visual adiada para o final da Fase 2. Não fechar como validação visual concluída nem executar agora.
- **DADOS-084:** redistribuição determinística das 1.275 perguntas está implementada, com manifesto e testes de origem única, quotas e compatibilidade. A linha de estado em `data/exames/PENDENTE.md` ainda diz «EM VALIDAÇÃO» com último sinal de 01-12, pelo que está desactualizada em relação à decisão do proprietário de 03-12. A redistribuição não deve ser confundida com integração de sinais. A ordem canónica/origem de cada pergunta também não fica automaticamente provada pela redistribuição.
- **DADOS-086:** permanece EM CURSO. O CI mais recente consultado no estado operacional emitiu 71 pares candidatos nos Exames 1–30, incluindo pares já classificados; o relatório manual contém decisões anteriores e um grupo de sinais adiado. Não contar 71 como 71 duplicações por resolver. A lista final por decidir exige cruzamento individual entre o output actual e o relatório. Não reabrir nem repetir decisões já documentadas.

## Decisões transversais

- A criação dos 51 ficheiros e dos 51 mapas é estruturalmente confirmada; não é motivo para repetir a criação dos exames.
- Não se deve encerrar uma tarefa só porque o ficheiro existe ou porque o CI passou: confirmar também os critérios específicos e as reservas.
- A revisão pedagógica/jurídica geral não fica estabelecida como nova etapa obrigatória nesta sequência imediata. Manter apenas dúvidas concretas já identificadas, sem reabrir uma revisão geral dos 51 exames.
- A classificação de duplicações que já está registada em DADOS-086 deve ser preservada; não repetir pares já decididos.
- DADOS-079, DADOS-080 e DADOS-082 ficam adiadas para o final da Fase 2, conforme decisão do proprietário.
- DADOS-034 e DADOS-039, bem como as reservas indicadas nas tarefas antigas, não são assumidas por esta sessão.
- A redistribuição DADOS-084 é distinta da integração de sinais/imagens.

## Correcções documentais necessárias na próxima actualização operacional

1. Rever individualmente as entradas DADOS-001 a DADOS-031 para substituir pendências genéricas por lacunas específicas e comprovadas, sem apagar reservas.
2. Corrigir a inconsistência DADOS-019 somente depois de confirmar o commit que introduziu a nota sobre `exame25.js`.
3. Actualizar DADOS-025 quanto à presença das 25 associações de imagem, mantendo a validação visual pendente.
4. Actualizar o estado de DADOS-084 para reflectir implementação e CI concluídos, preservando a ressalva sobre a ordem canónica e sem o confundir com sinais.
5. Manter DADOS-086 em curso até a lista actual de candidatos estar reconciliada par a par com o relatório.

**Conclusão:** a auditoria identificou e documentou as divergências, mas não removeu em massa tarefas antigas. A actualização individual de entradas que ainda tenham reservas activas deve ocorrer quando as respectivas sessões as libertarem ou quando o proprietário autorizar expressamente a alteração. Nenhum conteúdo de exame foi modificado nesta reconciliação.
