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
- **DADOS-006 (Exame 5):** assumida por ChatGPT-1 em 11/12/2026 ao abrigo da autorização para reservas antigas. 25 perguntas e mapa presentes; 11 imagens associadas e 14 referências de imagem da origem permanecem sem associação, conforme adiamento para a etapa final. O fluxo de início/respostas/submissão/revisão está no script e o `Validar exames` run 48785115855 SUCCESS inclui o teste. A confirmação visual Android do proprietário continua pendente; Q13 mantém a dúvida de categoria sem inventar informação.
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
- **DADOS-084 — CONCLUÍDA em 11/12/2026:** a redistribuição está carregada na `main` por `index.html`; `scripts/testar-distribuicao-global.js` verifica 1.275 origens únicas, 25 perguntas por exame, quotas de imagens, determinismo e compatibilidade de tentativas antigas (CI run `47092488058` SUCCESS). O proprietário confirmou que a plataforma apresenta a ordem global e interna embaralhada como pretendido. A nota antiga de Preview/sem merge foi superada. Não confundir esta entrega com a integração final de sinais (DADOS-079/080/082).
- **DADOS-086 — CONCLUÍDA em 11/12/2026:** os 28 grupos confirmados e 34 distinções/falsos positivos foram classificados; os seis grupos finais foram diferenciados e validados no run 48779967374 SUCCESS. As seis imagens ilustrativas removidas temporariamente foram restauradas (6/6). O par E17Q16/E25Q19 permanece transferido para DADOS-079, adiada para o final da Fase 2. A reserva foi retirada de `data/exames/PENDENTE.md` e `HISTORICO.md`.

## Decisões transversais

- A criação dos 51 ficheiros e dos 51 mapas é estruturalmente confirmada; não é motivo para repetir a criação dos exames.
- Não se deve encerrar uma tarefa só porque o ficheiro existe ou porque o CI passou: confirmar também os critérios específicos e as reservas.
- A revisão pedagógica/jurídica geral não fica estabelecida como nova etapa obrigatória nesta sequência imediata. Manter apenas dúvidas concretas já identificadas, sem reabrir uma revisão geral dos 51 exames.
- A classificação de duplicações que já está registada em DADOS-086 deve ser preservada; não repetir pares já decididos.
- DADOS-079, DADOS-080 e DADOS-082 ficam adiadas para o final da Fase 2, conforme decisão do proprietário.
- DADOS-034 e DADOS-039, bem como as reservas indicadas nas tarefas antigas, não são assumidas por esta sessão.
- A redistribuição DADOS-084 é distinta da integração de sinais/imagens.

## Actualização documental — 09-12-2026

Com autorização expressa do proprietário, a reserva DADOS-086 foi assumida por ChatGPT-1. O âmbito desta passagem ficou limitado à documentação: não foram alterados ficheiros de perguntas, respostas, imagens, sinais, mapas de conteúdo ou lógica da plataforma.

- **DADOS-019 / Exame 18:** corrigida a referência errada a `exame25.js`; confirmou-se que `data/exames/exame18.js` está incluído em `index.html`.
- **DADOS-025 / Exame 24:** corrigido o estado antigo que dizia que imagens e integração estavam pendentes; existem 25 associações de imagem e o script está referenciado em `index.html`. A confirmação visual continua pendente.
- As duas correcções distinguem presença estrutural de validação visual e não encerram as tarefas dos exames. As notas antigas contraditórias de publicação inicial foram identificadas como históricas/superadas, sem apagar a rastreabilidade.

## Correcções documentais necessárias na próxima actualização operacional

1. Rever individualmente as entradas DADOS-001 a DADOS-031 para substituir pendências genéricas por lacunas específicas e comprovadas, sem apagar reservas.
2. Corrigir a inconsistência DADOS-019 somente depois de confirmar o commit que introduziu a nota sobre `exame25.js`.
3. Actualizar DADOS-025 quanto à presença das 25 associações de imagem, mantendo a validação visual pendente.
4. Actualizar o estado de DADOS-084 para reflectir implementação e CI concluídos, preservando a ressalva sobre a ordem canónica e sem o confundir com sinais.
5. DADOS-086 foi concluída e arquivada; não reabrir a classificação manual. Manter E17Q16/E25Q19 em DADOS-079, conforme o adiamento do proprietário.

**Conclusão:** a auditoria identificou e documentou as divergências, mas não removeu em massa tarefas antigas. A actualização individual de entradas que ainda tenham reservas activas deve ocorrer quando as respectivas sessões as libertarem ou quando o proprietário autorizar expressamente a alteração. Nenhum conteúdo de exame foi modificado nesta reconciliação.


## Segunda passagem — verificação individual e limites de edição (03-12-2026)

### Evidências adicionais verificadas

- **DADOS-019 / Exame 18:** `data/exames/exame18.js` existe, declara `window.EXAMES[18]`, o mapa identifica DADOS-019/Exame 18 e a referência ao script foi confirmada em `index.html`. A menção antiga a `exame25.js` era um erro de transcrição. Em 09-12, a linha de estado em `data/exames/PENDENTE.md` foi corrigida; não houve alteração ao conteúdo do exame nem à integração.
- **DADOS-025 / Exame 24:** as 25 associações de imagem e a referência ao script em `index.html` estão presentes. Em 09-12, a linha de estado em `data/exames/PENDENTE.md` foi corrigida para distinguir presença estrutural de validação visual. A confirmação visual continua adiada para o fecho de sinais; não houve alteração às imagens ou ao conteúdo.
- **DADOS-084:** o estado «EM VALIDAÇÃO» com último sinal de 01-12 não reflecte os resultados CI registados no próprio bloco: 1.275 origens únicas, 25 perguntas por exame, determinismo, quotas e compatibilidade de tentativas antigas. A implementação e a validação automatizada estão concluídas segundo essa evidência; não confundir com a recuperação da sequência original do APK nem com a validação visual.
- **DADOS-001:** o registo já inclui uma instrução explícita para não alterar tarefas/ficheiros reservados por outras sessões. As 25 imagens do Exame 2 estão presentes; a questão G13/Q13 e a classificação semântica continuam separadas. Não reabrir a integração das imagens.
- **DADOS-002:** o registo confirma mapa existente, 25 perguntas e 25 imagens; a nota inicial «falta o mapa» está superada. A classificação de duplicações com E2/E4 foi concluída em DADOS-086; permanecem apenas dúvidas específicas de conteúdo e validação visual.
- **DADOS-006:** 11/25 imagens associadas; as outras 14 referências de origem não devem ser apresentadas como 14 imagens já integradas. A associação/correspondência foi expressamente adiada para o final da Fase 2.
- **DADOS-013 a DADOS-015 e DADOS-019 a DADOS-030:** os apontamentos mais recentes incluem várias alterações de perguntas, mas algumas linhas ainda dizem CI pendente apesar de haver registo posterior do run 47111948567 SUCCESS para alterações específicas. Não marcar o exame inteiro como concluído por isso: actualizar apenas a evidência do CI por alteração e manter dúvidas concretas (por exemplo E14Q5, E21Q21, E23Q8, E24Q20, E26Q1) até confirmação da respectiva execução no run indicado.

### Bloqueio de edição identificado

A entrada **DADOS-086** declara expressamente como ficheiros reservados `data/exames/PENDENTE.md` e `HISTORICO.md`, além dos 30 ficheiros de exames, mapas e relatório/script de duplicações. Por isso, apesar de a reconciliação ter identificado correcções concretas, esta sessão não pode editar agora o ficheiro `data/exames/PENDENTE.md` nem `HISTORICO.md` sem violar a reserva activa. Não foram removidas tarefas, alteradas reservas nem reescritos estados nesse ficheiro.

### Alterações exactas a aplicar quando DADOS-086 libertar os ficheiros

1. DADOS-019: corrigir a nota que menciona `exame25.js`; o ficheiro e mapa correspondentes são do Exame 18. Só afirmar que está ligado no catálogo depois de confirmar a inclusão efectiva de `exame18.js` em `index.html`.
2. DADOS-025: substituir «imagens e integração pendentes» por «25 associações de imagem presentes no código; validação visual adiada para o final da Fase 2».
3. DADOS-084: actualizar para «implementação e CI automatizado concluídos; confirmação visual/funcional do proprietário pendente, se aplicável». Preservar a ressalva de que a redistribuição determinística não prova a sequência histórica original do APK.
4. DADOS-001 e DADOS-002: retirar apenas notas ultrapassadas sobre imagens/mapa em falta, preservando as reservas e as dúvidas específicas de conteúdo/sinais.
5. DADOS-013 a DADOS-030: substituir estados genéricos por critérios concretos e referências de CI que efectivamente cobrem a última alteração; não inferir conclusão integral de um exame a partir de um teste estrutural.
6. Não alterar DADOS-034, DADOS-039, DADOS-079, DADOS-080, DADOS-082 ou DADOS-086 nesta limpeza; as reservas/adiamentos continuam vigentes.

**Resultado desta passagem:** reconciliação individual mais precisa e lista exacta de correcções preparada. A actualização física do registo de tarefas antigas foi retomada após a conclusão DADOS-086; as entradas com reservas próprias, como DADOS-034 e DADOS-039, continuam protegidas.


## Terceira passagem — DADOS-020 a DADOS-031 (09-12-2026)

### Verificação estrutural na `main`

Foram consultados `index.html`, os ficheiros `data/exames/exame19.js` a `exame30.js` e os respectivos mapas `docs/referencias-exames/exame19-mapeamento.md` a `exame30-mapeamento.md`.

- Exames 19–30: os 12 ficheiros de exame existem, os 12 mapas existem e os 12 scripts estão referenciados em `index.html`.
- Esta verificação confirma presença estrutural e integração no catálogo; não substitui a validação visual das imagens, a revisão jurídica ou o teste manual no navegador.
- Em `data/exames/PENDENTE.md`, sete notas de publicação inicial que ainda afirmavam imagens pendentes/não integração foram explicitamente marcadas como históricas e superadas pela reconciliação factual de 03-12. O conteúdo histórico foi preservado; não foram removidas tarefas nem alterados exames.

### CI e lacunas que continuam abertas

- **CI `47111948567` SUCCESS:** existe evidência registada para alterações específicas nos Exames 20, 21 (Q2/Q13), 23, 25, 26 (Q3/Q18), 29 e 30 (Q8/Q17/Q9/Q7). O sucesso do workflow não certifica perguntas que tenham sido alteradas depois desse run.
- **CI ainda por confirmar para alterações posteriores:** E19Q7; E21Q21; E22Q20; E26Q1 e a alteração posterior de E26Q3 para A1; E30Q6, E30Q18 e E30Q23. Não marcar estas alterações como validadas até haver execução CI que as inclua.
- **DADOS-020 a DADOS-031 permanecem abertas** para as lacunas específicas de conteúdo, respostas, duplicações e validação visual descritas em cada tarefa. A presença dos ficheiros/scripts não encerra as tarefas.
- Não foram alteradas perguntas, respostas, imagens, sinais, mapas individuais ou lógica da aplicação nesta passagem.

**Resultado:** a documentação já não apresenta as notas iniciais de publicação como se fossem o estado actual. A reconciliação de conteúdo e a validação das alterações posteriores continuam pendentes, sem apagar a rastreabilidade.


## Actualização de 11/12/2026 — tarefas superadas retiradas

- GER-025 e FE-005 estavam ainda listadas em `PENDENTE.md`, apesar de já estarem marcadas como SUPERADAS e registadas em `HISTORICO.md`. Foram retiradas das pendências e arquivadas nesta reconciliação. GER-025 não autoriza novos Preview; FE-005 não autoriza regressar ao Netlify.


## Quarta passagem — 11/12/2026 — retomada autorizada e limites de reserva

O proprietário autorizou expressamente a assunção de tarefas EM CURSO cujo último sinal seja comprovadamente anterior a 24 horas. A tarefa 2.2 passou a ser acompanhada por GER-042 na `main`.

- **GER-012:** reserva antiga assumida. O guia passou a identificar a marca ESTRADA-JB no título e na definição central; o teste dedicado verifica a marca exacta. Commit `73d087b5672190eec5a2bca0e77103c1ab1d918d`; `Validar definições` run 48741418406 SUCCESS e `Validar acompanhamento` run 48741418360 SUCCESS. A tarefa permanece EM VALIDAÇÃO até confirmação visual final do proprietário.
- **FE-002:** reserva antiga assumida. O proprietário confirmou resultado, revisão e semáforo vermelho em 05/12. Após a alteração de `app.js`, o `Validar exames` run 48734884485 SUCCESS executou novamente `scripts/testar-fluxo.js` e passou no fluxo integral; o caminho de aprovação/verde também está coberto por testes e CSS. Falta apenas confirmação visual da luz verde pelo proprietário. A tarefa permanece EM VALIDAÇÃO.
- **DADOS-034:** reserva antiga assumida por ChatGPT-1 em 11/12/2026 ao abrigo da autorização do proprietário. E33Q4 foi diferenciada de E39Q18 (cumprimento do sinal M2) e E33Q13 de E39Q20 (cedência ao sair de parque); mapas actualizados. CI e revisão legal/pedagógica/teste funcional continuam pendentes.
- **DADOS-039:** reserva antiga assumida por ChatGPT-1 em 11/12/2026 ao abrigo da autorização do proprietário. No Exame 38 foram corrigidas 12 chaves incoerentes, diferenciada E38Q10 de E32Q22, diferenciadas E38Q16/Q17 e alinhada a opção de Q5 com a autorização legal para cortejos. Mantêm-se por resolver a sobreposição com seis perguntas do Exame 44 (DADOS-045), CI dos commits finais e teste funcional do proprietário.
- **DADOS-086:** concluída e arquivada em 11/12/2026; consultar o fecho em `HISTORICO.md` e `docs/referencias-exames/RELATORIO-DUPLICACOES.md`.

Esta passagem não declarou tarefas concluídas por inferência. A fase 1, a fase 7 e a etapa 5.1 já estavam retiradas do plano e registadas no histórico de conclusão; não foram reintroduzidas.


### Fase 3.1 — base Firebase — concluída em 11/12/2026

A etapa foi removida do Plano Mestre e registada em `HISTORICO-DE-CONCLUSAO.md`. Evidências: confirmação do proprietário de login Google e regras Firestore publicadas em 06/12; `Validar integração Firebase` run 48742349904 SUCCESS, incluindo os emuladores Authentication/Firestore e autenticação por telefone. GER-023, GER-037 e GER-035 continuam tarefas separadas e não foram encerradas por esta conclusão.


## Adenda de estado — após conclusão DADOS-086 (11-12-2026)

A DADOS-086 foi concluída, retirada de `data/exames/PENDENTE.md` e arquivada em `HISTORICO.md`. As referências antigas neste relatório que diziam que DADOS-086 estava activa, que nove grupos permaneciam por resolver ou que o ficheiro de pendências estava bloqueado são registos históricos da passagem anterior e ficam superadas. A GER-042 prossegue a reconciliação documental individual, preservando as reservas próprias de DADOS-034 e DADOS-039 e os adiamentos DADOS-079/080/082. Não se reabre a revisão pedagógica geral nem a classificação manual já concluída.


## Adenda — assunção e revisão de DADOS-039 (11-12-2026)

DADOS-039, cujo último sinal anterior era de 03/12/2026, foi assumida por ChatGPT-1 ao abrigo da autorização expressa do proprietário para retomar reservas antigas. A revisão do Exame 38 identificou 12 chaves incorrectas face às opções e explicações; as chaves foram corrigidas, as opções de Q10/Q11/Q18 reposicionadas para manter A=6/B=7/C=6/D=6, Q5 foi alinhada com a autorização de cortejos (art. 5.º, n.º 1), a sobreposição E38Q10/E32Q22 foi eliminada e a repetição E38Q16/E38Q17 foi diferenciada. O trabalho continua em validação; a sobreposição com o Exame 44 continua sob DADOS-045 e não foi alterada.


**Actualização DADOS-039 — 11/12/2026:** `Validar exames` run [48783230984](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48783230984) SUCCESS no commit `6fa2258a5b4b78bc280beeac1422eb927148c8a3`. A auditoria estrutural confirma 25 perguntas, quatro alternativas e chaves dentro do intervalo; as 12 chaves foram corrigidas, a distribuição ficou A=6/B=7/C=6/D=6, E38Q10 foi diferenciada de E32Q22 e E38Q16/Q17 foram separadas por competências. A tarefa permanece EM VALIDAÇÃO: a sobreposição com o Exame 44 está encaminhada para DADOS-045 e falta teste funcional no navegador pelo proprietário.


**Actualização DADOS-034 — 11/12/2026:** a reserva de 13/11/2026 foi assumida ao abrigo da autorização do proprietário para tarefas antigas. A auditoria automática identificou dois pares reais com E39; E33Q4 passou a avaliar o cumprimento do sinal M2 e E33Q13 a regra de recuo em via estreita (art. 41.º, n.º 4). A distribuição A=7/B=6/C=6/D=6 foi preservada. `Validar exames` run 48784132075 SUCCESS, sem candidatos semânticos envolvendo E33. A revisão legal/profissional e o teste funcional pelo proprietário permanecem por fazer.


**Actualização DADOS-002 — 11-12-2026:** a tarefa foi assumida por ChatGPT-1 ao abrigo da autorização para reservas antigas. O ficheiro de extracção original confirma 25 perguntas e o ficheiro actual contém 25 perguntas com quatro opções e chaves válidas. O mapa DADOS-079 foi ampliado com a rastreabilidade das 25 competências e bases normativas, distinguindo regras legais de recomendações gerais. A auditoria de duplicações DADOS-086 está concluída; o `Validar exames` run 48784132075 SUCCESS não apresenta candidatos semânticos envolvendo E3. Permanecem a validação visual e o teste funcional pelo proprietário.


**Actualização DADOS-009 — 11-12-2026:** a tarefa foi assumida por ChatGPT-1. O ficheiro de extracção confirma 25 perguntas; o código actual tem 25 perguntas, quatro opções preenchidas em todas e 25 imagens existentes. O mapa já regista a resposta APK vs ESTRADA e as fontes. A auditoria automática não apresentou candidatos semânticos envolvendo E8 no run 48784132075 SUCCESS. O script de teste de fluxo foi actualizado para exercitar também o Exame 8, incluindo início, respostas, submissão, resultado e revisão; aguarda CI do novo commit e confirmação visual final.


**Actualização DADOS-009 — 11-12-2026:** a tarefa foi assumida por ChatGPT-1. O ficheiro de extracção confirma 25 perguntas; o código actual tem 25 perguntas, quatro opções preenchidas em todas e 25 imagens existentes. O mapa regista a resposta APK vs ESTRADA e as fontes. A auditoria automática não apresentou candidatos semânticos envolvendo E8 no run 48784132075 SUCCESS. O script de teste de fluxo foi actualizado para exercitar também o Exame 8, incluindo início, respostas, submissão, resultado e revisão; `Validar exames` run 48785115855 SUCCESS. Permanece pendente a confirmação visual final e a revisão de sinais reservada a DADOS-079.


**Actualização DADOS-006 — 11-12-2026:** a tarefa foi assumida por ChatGPT-1. Confirmadas 25 perguntas, 11 imagens associadas, 14 imagens de origem ainda não associadas e teste de fluxo do Exame 5 no script. O CI `Validar exames` run 48785115855 SUCCESS inclui o fluxo. A integração das 14 imagens e a confirmação visual Android continuam adiadas para a fase final, sem alterar imagens nesta passagem.


**Actualização DADOS-039/DADOS-045 — 11-12-2026:** a comparação directa das 25 perguntas do Exame 38 com as 25 do Exame 44 foi concluída. As seis semelhanças inicialmente apontadas eram temáticas (grupos de peões/animais e segurança de passageiros/carga), não duplicações de competência e resposta. Não foi necessário alterar o Exame 44; a dependência DADOS-045 fica encerrada. DADOS-039 aguarda apenas teste funcional no navegador pelo proprietário.


**Actualização consolidada GER-042 — 11-12-2026:** assumidas/reconciliadas as tarefas antigas DADOS-001/002/006/009/010/011/012/013/014/015/017/018/019/020/022/023/024/025/026/027/028/029/030/031/034/039. Os estados individuais e bloqueios específicos estão registados em data/exames/PENDENTE.md. A política de imagens ilustrativas foi registada em INSTRUCOES.md; seis imagens removidas por engano foram restauradas. As explicações pedagógicas dos Exames 17–24 foram revistas em lote e os mapas actualizados. O teste de fluxo foi ampliado para verificar os Exames 1–30 (2 e 5 com testes dedicados) e 31–51. `Validar acompanhamento` run 48789082434 SUCCESS; `Validar exames` run 48789441117 SUCCESS; `Validar integração Firebase` run 48789082461 SUCCESS. DADOS-079 continua adiada para o final da Fase 2; D039/D045 foi reconciliada sem duplicações.


## Quinta passagem — 12-12-2026 — estados de validação e instruções iniciais superadas

A consulta foi repetida directamente na `main`, depois da conclusão e libertação da DADOS-086. Foram comparadas as entradas activas com os mapas, scripts carregados, registos de revisão e evidências já citadas. Esta passagem foi exclusivamente documental: não alterou perguntas, alternativas, respostas, explicações, imagens, sinais nem código funcional.

- **DADOS-010 / Exame 9:** 25 perguntas, quatro alternativas, 25 associações de imagem, mapa e inclusão em `index.html` confirmados. A revisão pedagógica de 11-12 e a classificação manual de duplicações DADOS-086 estão concluídas. Estado actualizado para EM VALIDAÇÃO; permanecem a revisão jurídica profissional e a confirmação visual dos sinais. As notas antigas que diziam que as imagens não estavam copiadas ou que o exame não estava ligado ao catálogo foram marcadas como superadas.
- **DADOS-011 / Exame 10:** revisão pedagógica/jurídica e CI run `47102121386` SUCCESS já estavam documentados; a classificação de duplicações foi concluída em DADOS-086. Estado actualizado para EM VALIDAÇÃO. A confirmação visual da marcação da Q21 e dos sinais continua pendente.
- **DADOS-012 / Exame 11:** 25 perguntas, 25 associações de imagem, mapa e inclusão em `index.html` confirmados; Q3 foi clarificada em 11-12 e o fluxo de teste foi actualizado. Estado actualizado para EM VALIDAÇÃO; permanecem revisão jurídica profissional e confirmação visual. A nota antiga sobre imagens não copiadas foi marcada como superada.
- **DADOS-022 / Exame 21:** conteúdo, imagens, mapa e integração estrutural confirmados; DADOS-086 concluiu a classificação de duplicações. A correcção jurídica da Q21 está registada, mas o CI posterior a essa alteração e a confirmação visual da marcação/sinais permanecem pendentes. Estado actualizado para EM VALIDAÇÃO.
- **DADOS-023 / Exame 22:** conteúdo, imagens, mapa e integração estrutural confirmados; as explicações foram revistas em 11-12 e a classificação de duplicações foi concluída. A alteração de Q20 ainda precisa de CI posterior e os sinais precisam de confirmação visual. Estado actualizado para EM VALIDAÇÃO.
- **DADOS-024 / Exame 23:** conteúdo, imagens, mapa e integração estrutural confirmados; DADOS-086 concluiu a classificação de duplicações. A alteração de Q8 continua sem CI posterior documentado; revisão final e confirmação visual permanecem pendentes. Estado actualizado para EM VALIDAÇÃO.
- Nos Exames 21 e 23, os procedimentos iniciais que mandavam copiar imagens/ligar exames foram explicitamente marcados como históricos e superados. Não se repetiu trabalho já integrado.
- **DADOS-034 e DADOS-039:** mantêm-se em EM VALIDAÇÃO. DADOS-034 aguarda CI/revisão profissional; DADOS-039 tem CI aprovado e comparação E38/E44 concluída sem duplicação, mas aguarda teste funcional do proprietário. Não foram fechadas.
- **DADOS-079, DADOS-080 e DADOS-082:** continuam adiadas para o final da Fase 2; reservas e limites preservados.
- **DADOS-001, DADOS-002, DADOS-006, DADOS-013 a DADOS-021 e DADOS-025 a DADOS-031:** mantêm-se abertas em validação pelos bloqueios específicos já descritos. Não foram encerradas por inferência nem foi reaberta uma revisão geral dos 51 exames.

**Publicações desta passagem:** `d9ca334c7212dd6714b145fe1e8d74ca08350536` (estados DADOS-010 a DADOS-024) e `a6173e616e3c131133d64c796c9684afe7e83e0e` (marcação de instruções iniciais superadas). As validações automáticas decorrentes destes commits ainda têm de ser consultadas antes de declarar a passagem validada.


**Complemento da quinta passagem — 12-12-2026:** a leitura das entradas DADOS-017, DADOS-018 e DADOS-027 a DADOS-031 identificou descrições de publicação inicial que ainda podiam sugerir imagens ausentes ou bloqueio de integração pelo Exame 16. Essas notas foram preservadas como registos históricos, mas explicitamente marcadas como superadas pela reconciliação factual de 03-12 (25 associações de imagem e inclusão dos scripts no catálogo). As validações visuais e profissionais que continuam pendentes foram mantidas. Nenhuma imagem, pergunta ou código foi alterado. Commit: `4af0dfeeffde5a92126c08708c2ded5004bce53a`.


**Validação transversal de conteúdo — 12-12-2026:** o workflow `Validar exames` run [48949834598](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48949834598) terminou com SUCCESS no commit `a6173e61`. Os passos concluídos incluem sintaxe, cache individual por UID, redistribuição global, assinaturas, fluxo completo dos exames, validador oficial, auditoria pedagógica dos 51 exames, duplicações/semelhanças, PDFs e verificação de imagens/sinais. Como este commit sucede às últimas alterações de conteúdo dos Exames 16 e 20 e às alterações registadas nos Exames 21–30, as referências anteriores a CI pendente para essas alterações foram actualizadas na lista de tarefas. Mantêm-se apenas bloqueios que o CI não pode resolver: confirmação visual, revisão profissional/jurídica e dúvidas de fonte específicas. Os commits posteriores ao run alteraram apenas documentação.


**Precisão final dos bloqueios — 12-12-2026:** DADOS-009, DADOS-019, DADOS-020, DADOS-025, DADOS-026 e DADOS-031 foram actualizadas para identificar expressamente o que ainda impede o fecho: confirmação visual e revisão profissional/jurídica, sem reabrir a integração estrutural nem a classificação de duplicações já concluídas. DADOS-031 foi também alinhada com o CI transversal mais recente (run 48949834598). As tarefas permanecem EM VALIDAÇÃO, não concluídas.


## Fecho da GER-042 — 12-12-2026 — CONCLUÍDA

- A reconciliação documental foi concluída: as tarefas antigas foram alinhadas com a `main`; estados EM VALIDAÇÃO mantêm os bloqueios específicos; instruções de publicação/integração superadas foram marcadas como históricas; reservas e adiamentos foram preservados.
- A validação não encerra as tarefas de conteúdo subjacentes: DADOS-001 a DADOS-031 e DADOS-034/039 continuam abertas onde ainda falta confirmação visual, revisão profissional/jurídica ou teste do proprietário. DADOS-079/080/082 permanecem adiadas.
- Não foram alteradas perguntas, alternativas, respostas, explicações, imagens, sinais, pagamentos, autenticação ou código funcional durante GER-042.
- Evidência final: `Validar acompanhamento` run 48950474794 SUCCESS; `Validar exames` run 48950126845 SUCCESS; `Validar integração Firebase` run 48950261603 SUCCESS; índice automático publicado no commit `dae1c8f4`.


## Correcção de identidade de tarefa — 12-12-2026

Durante a verificação pós-conclusão da GER-042 foi detectada uma colisão histórica de identificador: `GER-041` já identifica a tarefa concluída de validação/índice automático do acompanhamento (11-12-2026), mas a pendência activa de limpeza da marca de água também estava indevidamente identificada como `GER-041`. Para não alterar o registo histórico nem a atribuição de trabalho a Claude-4, apenas a pendência activa foi renumerada para **GER-043**. O conteúdo, responsável, âmbito, estado e restrições da tarefa de marca de água não foram alterados. A pesquisa no repositório não encontrou uso prévio de GER-043. As referências a GER-041 em README, INSTRUCOES, estado actual e históricos continuam correctas e referem-se à validação automática já concluída.
