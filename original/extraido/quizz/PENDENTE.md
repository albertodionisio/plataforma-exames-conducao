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

- **Estado: EM CURSO — reserva activa na main.**
- Reserva: integração do Quiz de Sinais na navegação inferior e implementação do fluxo completo, sem criar aplicação/APK separado.
- Integrar o Quiz de Sinais no item «Pendente» da barra de navegação inferior, dentro da plataforma existente.
- Garantir que a funcionalidade usa o banco corrigido `quizz-corrigido.json`, sem criar uma aplicação ou APK separado.
- Implementar a selecção de categoria, temporizador desligado/30 segundos, início, apresentação de imagem e quatro respostas, feedback/pontuação e navegação.
- Testar o fluxo completo em telemóvel e computador, incluindo orientação vertical e horizontal.
- Validar que as 9 categorias e as 417 perguntas são carregadas correctamente.

## Regras de preservação

- Nunca editar `quizz.json`; é a extracção original.
- Não substituir imagens do APK por sinais apenas parecidos.
- Não inventar legendas ou respostas; qualquer correcção deve ter correspondência visual e fonte documental.
- O quiz pertence ao APK original e à plataforma ESTRADA-JB; não é um segundo aplicativo.
