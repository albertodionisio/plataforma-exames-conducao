# PENDENTE — Quiz de Sinais

Este ficheiro acompanha o trabalho do Quiz de Sinais extraído do APK original `original/Codigo_e_Sinais_de_Transito_1_1.apk`. O quiz é uma funcionalidade desse único APK, não uma aplicação separada. A extração `quizz.json` permanece imutável; as correcções são mantidas em `quizz-corrigido.json`.

## Sequência de execução

### ETAPA 1 — Auditoria semântica, visual e pedagógica das 417 perguntas

- **Estado: CONCLUÍDA — 17-12-2026.**
- Foram confrontadas as perguntas com os recursos de imagem originais do APK e com as pranchas/legendas do PDF original.
- As dúvidas normativas identificadas foram resolvidas com recurso ao Regulamento de Sinais de Trânsito aprovado pelo Decreto n.º 51/2009, publicado no Boletim da República, I Série, n.º 38, de 29 de Setembro de 2009.
- Q264 encerrada: a imagem `m5.jpg` corresponde ao sinal M5, «Estrada com prioridade». O pictograma de peão integra o desenho do M5 e não o converte no M13.
- Q360–Q417: revisão integral das 58 perguntas e dos respectivos distractores concluída; corrigidos os erros ortográficos «laser» para «lazer» em Q391, Q392 e Q396. As respostas e opções revistas estão registadas no JSON.
- As revisões por pergunta, incluindo opções anteriores, decisões e justificações, encontram-se em `revisao_respostas.revisoes_semanticas` dentro de `quizz-corrigido.json`.
- A inspecção histórica detalhada e o fecho desta etapa estão documentados em `INSPECAO-VISUAL-416-IMAGENS.md`.

#### Validação estrutural final

- 417 perguntas no total.
- Quatro alternativas por pergunta.
- Zero alternativas repetidas dentro da mesma pergunta.
- Zero respostas correctas ausentes das alternativas.
- Zero índices de resposta incoerentes.
- Zero perguntas sem referência de imagem.
- O APK original, o PDF original e `quizz.json` não foram alterados.
- A recuperação da imagem Q223 a partir de `res/drawable/l14.PNG` mantém-se na cópia corrigida.

**Resultado:** etapa 1 fechada. Não reabrir por rotina; só corrigir se surgir evidência concreta de erro.

### ETAPA 2 — Integração do Quiz no site

- **Estado: CONCLUÍDA — 17-12-2026.**
- Integração concluída directamente na plataforma existente; o rótulo inferior «Quiz de Sinais» abre a rota `#/quiz-sinais`.
- O item «Quiz de Sinais» da barra inferior abre esta funcionalidade dentro da ESTRADA-JB; não foi criada outra aplicação nem outro APK.
- A funcionalidade carrega `quizz-corrigido.json` (417 perguntas, 9 categorias) e as imagens originais correspondentes.
- Implementados: escolha de categoria, temporizador desligado ou 30 segundos por pergunta, início, apresentação do sinal, quatro alternativas, feedback imediato, avanço, contagem de respostas certas/erradas/sem resposta, resultado final, repetição e regresso à plataforma.
- Interface responsiva para telemóvel e computador, com grelha adaptável e imagens limitadas à área disponível.
- O Service Worker inclui o motor, os estilos e o banco corrigido no shell offline; versão de cache actualizada para `v5-20261217`.
- Teste dedicado `scripts/testar-quiz-sinais.js`: 417 perguntas, 9 categorias, 417 imagens, quatro alternativas, coerência de resposta/índice e ausência de `no-store` no pedido do banco — aprovado (run [49981299305](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49981299305)).
- GitHub Actions `Validar Quiz de Sinais` run [49980654169](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49980654169) SUCCESS; `Validar exames` run [49980950588](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49980950588) SUCCESS; `Validar cache ESTRADA` run [49980832701](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49980832701) SUCCESS.
- Deploy Vercel Production READY no commit `d35c604d1b36dcc34dbcad87147cbb563b5947a7`: https://plataforma-exames-conducao-5cwev3nyi-jjb18.vercel.app. O Quiz integrado está nessa versão de produção.
- A melhoria final para permitir que o pedido do banco use o fallback offline foi gravada na `main` (commit `42a246c`) e validada no run `49981299305`. A tentativa de novo deployment foi recusada pela API Vercel com `402 payment_required` por limite gratuito de 100 deployments/dia (retorno: tentar novamente em 24 h). A versão de produção actual mantém o Quiz online; a melhoria final de fallback offline fica no código da `main` até o próximo deployment permitido.


### ETAPA 3 — Feedback sonoro e controlo de som

- **Estado: CONCLUÍDA — 19-12-2026.**
- O ecrã inicial apresenta um botão discreto de altifalante no cabeçalho: ligado por defeito, alterna para silenciado com um toque e guarda a preferência no dispositivo (`localStorage`), sem diálogo de confirmação.
- O Quiz produz dois tons suaves ascendentes para resposta correcta e dois tons descendentes para resposta incorrecta; o tempo esgotado usa o som de erro. O feedback visual permanece e o avanço continua a depender do toque em «Seguinte»/«Ver resultado».
- A preferência mantém-se ao longo do quiz, ao escolher outra categoria e em sessões posteriores no mesmo navegador/dispositivo. Se o dispositivo não suportar Web Audio, o feedback visual continua funcional.
- Corrigida também a comparação visual do feedback para usar o índice da alternativa já baralhada, mantendo coerência com a resposta contabilizada.

## Regras de preservação

- Nunca editar `quizz.json`; é a extracção original.
- Não substituir imagens do APK por sinais apenas parecidos.
- Não inventar legendas ou respostas; qualquer correcção deve ter correspondência visual e fonte documental.
- O quiz pertence ao APK original e à plataforma ESTRADA-JB; não é um segundo aplicativo.
