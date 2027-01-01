# INSTRUÇÕES — leia isto primeiro

Ponto de partida para qualquer sessão (pessoa ou IA: Claude, Codex, ChatGPT, Perplexity, etc.) que trabalhe neste repositório.
O dono (Borja) só precisa de enviar o **link do repositório**. Este ficheiro existe para que **nenhuma tarefa seja feita duas vezes**
e para que cada sessão saiba **o que já foi feito, o que está em curso e o que falta**.

## Regra permanente de alojamento e operações — decisão do proprietário (28/12/2026)

**Neste projecto ESTRADA-JB, Render é a plataforma oficial e obrigatória para alojamento, execução, configuração, publicação, deployments, logs, métricas, variáveis de ambiente, serviços e operações de infraestrutura.** Sempre que uma tarefa técnica exigir uma plataforma de alojamento/servidor, usar Render. Não escolher Vercel, Netlify, Railway, Heroku, OCI ou outro fornecedor como alternativa para este projecto.

- Frontend: Render Static Site `estrada-jb` — `https://estrada-jb.onrender.com` — serviço `srv-dcj9geugekts7396us5g`.
- Backend/API: Render Web Service `estrada-jb-api` — `https://estrada-jb-api.onrender.com` — serviço `srv-dcj9k26gekts7397af4g`.
- Ambos estão ligados ao repositório `albertodionisio/plataforma-exames-conducao`, branch `main`, com auto-deploy por commit.
- O backend Render é um serviço existente criado/gerido directamente no Render. Não criar um segundo serviço nem alterar o Blueprint para o adoptar sem auditoria e autorização explícita.
- Configurar variáveis privadas, segredos, comandos, health checks, deploys, logs e estado dos serviços no Render. Nunca copiar segredos para GitHub, código cliente, logs ou chat.
- O GitHub `main` continua a ser a fonte de verdade do código; Render é a plataforma de runtime e publicação. GitHub Actions continua a ser usado para CI/testes.
- Vercel não é plataforma de alojamento, build, preview, API ou fallback deste projecto. Referências Vercel antigas são históricas e não autorizam novos deployments nem alterações. Não usar ferramentas Vercel para este projecto.
- Se uma integração ou documentação ainda indicar Vercel como ambiente principal, backup, destino de API, cache, domínio de produção ou local para configurar segredos, corrigir essa referência para Render e confirmar o impacto técnico antes de editar configurações.
- Excepções: apenas serviços externos que o proprietário escolheu para funções próprias, como GitHub Actions, Firebase, ePay e AdCash; isto não altera a regra de que o alojamento e a infraestrutura da aplicação são Render.

Esta regra aplica-se a todas as sessões, instruções, documentação, código, workflows e decisões técnicas do repositório.

## ADENDA PUBLICITÁRIA — decisão posterior do proprietário (01/01/2027)

A decisão anterior de usar exclusivamente AdCash foi actualizada pelo proprietário: a ESTRADA-JB passa a integrar também a HilltopAds como segunda rede, sem substituir a AdCash. A primeira etiqueta HilltopAds fornecida é MultiTag Banner 300×250 e está limitada à posição dedicada `catalogo-hilltop-300x250` no final do Catálogo. Não reutilizar essa etiqueta noutras posições nem activar outros formatos HilltopAds sem nova etiqueta e decisão. Manter separação entre fornecedores, posições e diagnósticos; deployment LIVE não prova criativo visível, impressões ou receita.

## DECISÃO OPERACIONAL DE SEQUÊNCIA — actualização de 28/12/2026

- ARQ-001 saiu da lista activa: implementação e validações automáticas concluídas; preservar evidências e histórico.
- GER-048/ePay/Afiliados: implementação técnica e CI concluídos; ficam validação ePay real do proprietário e, para payouts, credencial do fornecedor e eventual adaptação à API escolhida.
- DEF-008: implementação técnica concluída, todos os botões/atalhos/formulários funcionais ou explicitamente indisponíveis; CI e deployments Render LIVE. Restam factos/aprovação jurídica e validação visual global do proprietário.
- Próxima frente: GER-039/GER-049 — Android e validação final.
- FE-018/FIN-003/PUB-003/GER-051 — publicidade e navegação: ADIADA, não cancelada; não retomar automaticamente sem nova decisão do proprietário.
- Não deixar controlos decorativos, destinos vazios ou submissões sem tratamento. Nos levantamentos, toda a lógica interna fica pronta; apenas credencial do fornecedor e adaptação à API real permanecem externas.

## AUTORIZAÇÃO PERMANENTE DO PROPRIETÁRIO — execução autónoma de tarefas (11/12/2026)

O proprietário autoriza antecipadamente as sessões ChatGPT que trabalhem neste repositório a executar, sem pedir uma nova autorização a cada passo, as tarefas necessárias à conclusão da ESTRADA-JB que estejam registadas no `PENDENTE.md`, no `data/exames/PENDENTE.md` ou no `docs/ACOMPANHAMENTO/PLANO-MESTRE.md`, bem como as correcções directamente necessárias para cumprir os critérios dessas tarefas.

Esta autorização fica registada neste ficheiro versionado na `main`, para consulta por sessões futuras. Deve ser tratada como autorização operacional permanente do proprietário, e não como autorização presumida a partir de uma conversa.

### O que fica autorizado sem nova pergunta

- Escolher a próxima tarefa pendente pela prioridade e dependências do plano, verificar o histórico, reservar a tarefa e executá-la directamente na `main`.
- Fazer alterações necessárias em código, documentação, testes, perguntas, alternativas, explicações e associações de imagens/sinais, desde que pertençam ao âmbito de uma tarefa pendente e respeitem as regras pedagógicas e de rastreabilidade do projecto.
- Investigar, corrigir e validar duplicações reais nos exames, incluindo a continuação da DADOS-086 e os grupos que o proprietário já indicou.
- Assumir tarefas `EM CURSO` cujo último sinal tenha mais de 24 horas, sem voltar a pedir autorização, desde que se consulte o histórico/commits, se preserve o trabalho já feito e se actualize a reserva antes de editar. A autorização expressa do proprietário para uma tarefa ou grupo específico também permite retomá-lo sem nova pergunta.
- Resolver dependências documentais e actualizar PENDENTE, plano e histórico segundo o protocolo, sem pedir aprovação para cada commit.
- Executar testes automatizados, validações e verificações de publicação necessárias ao trabalho autorizado; comunicar apenas resultados confirmados no GitHub.

### Limites que continuam obrigatórios

- Trabalhar directamente na `main`, uma tarefa de cada vez; consultar e respeitar reservas recentes de outras sessões e ficheiros partilhados. Esta autorização não permite sobrescrever trabalho concorrente nem ignorar conflitos.
- Não inventar perguntas, respostas, imagens de origem, referências legais, evidências, resultados de testes ou estados de deployment. Não declarar uma tarefa concluída sem cumprir os critérios e confirmar o estado remoto.
- Não lançar comercialmente a plataforma, activar cobranças reais, alterar credenciais/segredos, incorrer em custos, contratar serviços, eliminar dados de forma irreversível ou assumir compromissos legais/financeiros externos sem autorização específica adicional.
- Não contornar requisitos de segurança, privacidade, isolamento por UID, regras Firebase, ePay ou validação de acesso.
- Se uma decisão de conteúdo não puder ser fundamentada na origem ou se duas tarefas activas entrarem em conflito, preservar os dados e registar o bloqueio concreto; não adivinhar nem pedir autorização repetidamente para o trabalho normal.

### Registo e prevalência

A autorização foi dada pelo proprietário em 11/12/2026 e aplica-se às sessões futuras que consultem este ficheiro na `main`. Em caso de dúvida sobre o âmbito, prevalecem os limites acima e as decisões mais específicas do proprietário. Uma revogação ou alteração futura do proprietário deve ser registada aqui e passa a prevalecer sobre esta autorização.

## REGRA FIXA DE INTEGRAÇÃO — só a `main` (decisão do dono, 04/12/2026)

**Todo o trabalho vai directamente para a `main`.** Não se criam branches, não se abrem pull requests e não existe «preview».
O endereço verdadeiro é o único que existe: cada alteração aprovada muda esse estado.

- **Proibido:** criar branches (`feat/`, `fix/`, `work/`, `test/` ou qualquer outra), abrir pull requests, fazer merge entre branches, publicar versões «preview».
- **Como trabalhar:** `git pull --rebase` na `main`, alteração pequena, validação, `git push` directo para a `main`. Se o push for recusado, voltar a fazer `git pull --rebase` e repetir.
- **Porquê:** as branches acumularam tarefas repetidas e conflitos, e deixou de ser possível saber qual versão era a válida.
- **Se o ambiente só permitir criar branch:** parar e avisar o dono; não contornar.
- Esta regra **prevalece** sobre qualquer plano, tarefa ou documento anterior que mande usar branch, pull request ou preview.
- **Lixeira de integrados (decisão do dono, 04/12/2026):** o que já está na `main` (ou foi superado) regista-se em `docs/lixeira-integrado/` e **deixa de contar como trabalho por fazer**. Nada se apaga: guarda-se um resumo e a cópia do conteúdo (`patches/`). No fim faz-se uma auditoria para confirmar que tudo o que lá está realmente está na `main` e ver se algo é aproveitável. Contexto completo em `docs/DECISAO-INTEGRACAO-SO-MAIN-2026-12-04.md`. **Sessão nova: ler primeiro `docs/CONTEXTO-PARA-PROXIMA-SESSAO-2026-12-04.md`.**

| Ficheiro | O que tem | Quando ler |
|---|---|---|
| `INSTRUCOES.md` (este) | Protocolo de trabalho entre sessões | Sempre, primeiro |
| `docs/MEMORIA-PROJETO.md` | Memória central: objectivo, decisões do proprietário, regras, estado consolidado, infra-estrutura e mapa de documentação | Sempre, imediatamente depois deste ficheiro |\n| `docs/ESTADO-ATUAL.md` | Estado consolidado do código, testes, Preview, validações e bloqueios | Sempre, logo depois deste ficheiro |
| `docs/ACOMPANHAMENTO/README.md`, `docs/ACOMPANHAMENTO/PLANO-MESTRE.md` e `docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md` | Roteiro vivo das oito fases e continuidade entre sessões; o plano contém só o que falta e o histórico preserva o que foi concluído | Sempre, depois de `docs/ESTADO-ATUAL.md` |
| `PENDENTE.md` (raiz) e `data/exames/PENDENTE.md` | **O que falta** e **o que está em curso**, com ID | Sempre, antes de escolher trabalho |
| `HISTORICO.md` | **O que já foi feito** (não é instrução) | Antes de criar uma tarefa nova, para ver se já existe |
| `REGRAS.md` | Regras de negócio, decisões do dono (não reabrir) e regras do repositório | Antes de mexer em preços, planos, nota ou segredos |
| `docs/GUIA-PERGUNTAS.md` | Como escrever perguntas, alternativas e explicações dos exames | Antes de criar ou rever qualquer exame |
| `docs/firebase/README.md` | Projecto Firebase, domínios autorizados e link estável de Preview para autenticação | Antes e depois de cada deployment/Preview e ao testar Google login |
| `docs/adcash/INTEGRACAO-ADCASH.md` | Dossier completo AdCash: etiquetas oficiais, IDs, posições, variáveis, planos e diagnóstico | Sempre que trabalhar em publicidade/AdCash |

## Áreas e IDs

| Área | Ficheiro | Prefixo |
|---|---|---|
| Geral / documentos / vários módulos | `PENDENTE.md` | GER- |
| Interface (index.html, styles.css, app.js) | `PENDENTE.md` (secção Interface) | FE- |
| Dados dos exames (`data/exames/`) | `data/exames/PENDENTE.md` | DADOS- |
| Quiz de Sinais extraído do APK (`original/extraido/quizz/`) | `original/extraido/quizz/PENDENTE.md` | QUIZ- |
| Backend e integrações de servidor (`api/`, `lib/`, regras e índices Firebase) | `PENDENTE.md` | BE- |
| Infraestrutura e publicação Render (`server.js` e testes de deploy) | `PENDENTE.md` | INF- |

Se surgir uma área nova (por exemplo, servidor), crie um `PENDENTE.md` na pasta certa, escolha um prefixo novo (BE-, etc.) e acrescente-o a esta tabela.

## Estados de uma tarefa (marcar sempre)

Cada tarefa tem sempre um destes três estados. A sessão que mexe numa tarefa é responsável por deixar o estado certo.

| Estado | Significa | Como fica escrito |
|---|---|---|
| **LIVRE** | Ninguém pegou. Pode ser reservada. | `Estado: LIVRE` |
| **EM CURSO** | Reservada por uma sessão. **Ninguém mais toca**, escolha outra tarefa. | `Estado: EM CURSO — <sessão> — <data e hora> — ficheiros: <lista> — último sinal: <data e hora>` |
| **CONCLUÍDA** | Feita e testada. | Sai do `PENDENTE.md` e entra no `HISTORICO.md` com a palavra CONCLUÍDA, no mesmo commit |

**Se uma sessão parar a meio (limite atingido, sem aviso):** a tarefa continua `EM CURSO` e fica protegida. As outras sessões **não a tocam e escolhem outra**. É o comportamento certo: evita duas pessoas a mexer no mesmo ficheiro.

**Para a tarefa não ficar presa para sempre:**
- A sessão que trabalha atualiza o `último sinal` em cada commit e push.
- Se o `último sinal` tem mais de 24 horas, outra sessão **não assume sozinha**: avisa o dono (Borja) e pergunta. Só com a autorização dele assume.
- Ao assumir: muda a linha para o seu nome e a hora, lê a linha `Parcial:` e o `git log` dos ficheiros listados, e continua de onde parou, sem refazer.
- **Enviar por blocos.** Uma sessão não consegue ver quanto falta para o seu limite e pode parar sem aviso. Por isso, cada bloco pequeno que ficar pronto e testado é logo enviado (commit e push) e o `último sinal` é atualizado. O que não foi enviado perde-se se a sessão parar.

## GitHub como fonte de verdade e verificação directa

Todas as sessões que trabalham neste projecto consultam o mesmo repositório GitHub. O GitHub é a fonte principal e verificável do estado real do projecto; a memória da conversa, mensagens anteriores ou afirmações de outra sessão não substituem a consulta ao repositório.

- **Consultar directamente:** quando o dono perguntar pelo último commit, por alterações, ficheiros, estado de uma tarefa, histórico, branch ou Pull Request, consulte o GitHub naquele momento. Apresente apenas dados confirmados no repositório (SHA, mensagem, autor, data, ficheiros, estado e link, conforme disponíveis).
- **Não adivinhar:** nunca invente nem deduza um commit, alteração, reserva ou conclusão. Se não conseguir consultar o GitHub, diga claramente que não conseguiu verificar; não responda como se tivesse confirmado.
- **Confirmar depois de escrever:** uma chamada de escrita ou uma mensagem de sucesso não basta para afirmar que a alteração ficou publicada. Depois de cada commit/push, volte a consultar o GitHub e confirme o commit e o conteúdo remoto. Só então comunique que foi publicado.
- **Visibilidade comum:** qualquer sessão pode escolher qualquer tarefa LIVRE, independentemente da ferramenta utilizada. Não há tarefas atribuídas previamente a Claude, ChatGPT, Perplexity ou outra ferramenta.
- **Respeitar reservas:** uma tarefa EM CURSO pertence à sessão indicada e não pode ser escolhida, editada ou continuada por outra sessão sem autorização do dono, conforme as regras de tarefa parada.
- **Acesso insuficiente:** sessões sem acesso efectivo de leitura podem apenas trabalhar com informação fornecida; sessões sem escrita não reservam nem publicam tarefas. Devem declarar essa limitação e entregar o resultado ao dono ou a uma sessão com permissões.

## Reserva concorrente — impedir duas sessões de escolherem a mesma tarefa

A alteração de LIVRE para EM CURSO é uma reserva partilhada e tem de ser confirmada no GitHub antes de começar qualquer trabalho.

1. Actualize a cópia local e consulte novamente a versão mais recente de todos os ficheiros PENDENTE.md.
2. Escolha uma tarefa LIVRE e confirme que nenhum commit recente já a reservou ou concluiu.
3. Altere apenas essa tarefa para EM CURSO, identificando a sessão, data/hora, ficheiros e último sinal.
4. Publique imediatamente a reserva antes de editar os ficheiros de trabalho.
5. **Confirme a reserva lendo novamente o PENDENTE.md directamente no GitHub.** Só prossiga se a tarefa aparecer EM CURSO com a identificação da sua sessão.
6. Se o commit/push for recusado por conflito, se a versão remota tiver mudado ou se outra sessão tiver reservado primeiro, actualize e releia o estado. Não force a escrita nem continue nessa tarefa; escolha outra que continue LIVRE.
7. Se duas sessões tentarem reservar ao mesmo tempo, a primeira alteração aceite pelo GitHub vence. A segunda tem de falhar na actualização por versão desactualizada ou detectar a reserva já publicada; nunca pode sobrescrever a reserva vencedora.
8. Depois de reservar, volte a verificar o estado remoto antes de cada novo bloco de trabalho, especialmente se tiver passado algum tempo ou recebido indicação de conflito.
9. Uma tarefa só fica CONCLUÍDA quando a remoção de PENDENTE.md, a entrada no HISTORICO.md e as alterações correspondentes estiverem publicadas e confirmadas no GitHub.

**Importante:** ler uma tarefa como LIVRE não a reserva. A reserva só existe depois de a alteração ser aceite e confirmada no GitHub. Não basta escrever EM CURSO apenas na cópia local.

## Conferir o texto com o histórico (git log)

Os ficheiros `PENDENTE.md` e `HISTORICO.md` são a regra, mas o `git log` é a prova do que realmente aconteceu. Uma sessão não se fia só no que está escrito.

- **No início de cada sessão:** `git pull --rebase`, depois `git log --oneline -20`. Confirme que o que o `HISTORICO.md` diz estar concluído aparece nos commits (o commit cita o ID), e que nenhuma tarefa do `PENDENTE.md` já foi feita num commit sem ter sido apagada.
- **Antes de reservar uma tarefa:** `git log --oneline --all -- <ficheiros da tarefa>` e `grep` do ID nos commits. Se já há commits dessa tarefa, leia-os antes de decidir.
- **Ao assumir uma tarefa `EM CURSO` parada** (com autorização do dono): veja no `git log` o que a sessão anterior chegou a enviar, compare com a linha `Parcial:` e continue só do que falta.
- **Se o texto e os commits não coincidirem** (por exemplo, tarefa concluída nos commits mas ainda no `PENDENTE.md`, ou o contrário): não adivinhe. Diga ao dono o que encontrou, e só depois corrija os ficheiros.

## Memória central obrigatória — continuidade sem depender da conversa

`docs/MEMORIA-PROJETO.md` é o índice de continuidade consolidado do projecto. Todas as sessões devem lê-lo depois destas instruções e mantê-lo actualizado quando houver novas decisões do proprietário, alterações relevantes, testes, publicações ou bloqueios. O documento resume as regras e aponta para os registos especializados; não substitui `PENDENTE.md`, `HISTORICO.md`, `REGRAS.md`, o plano mestre nem as evidências. Nunca apagar entradas históricas para simplificar o resumo. Distinguir sempre pedido, implementação, teste, publicação e validação real.

## Estado actual obrigatório em todas as sessões

A memória central e o estado actual não podem ficar como resumo histórico parado. No início de cada sessão, depois de ler a memória, consultar a main, os ficheiros de pendências, o índice automático, os últimos workflows relevantes e os deployments Render; actualizar a fotografia do estado quando houver mudanças ou quando os dados anteriores estiverem desactualizados. No fim de cada sessão, registar o que foi feito, o que ficou por fazer, bloqueios, evidências, commit, CI e deployment. O estado deve dizer explicitamente: situação geral do projecto; fases activas/concluídas; lista e prioridade das pendências; o que está implementado/testado/publicado/validado; o que falta para terminar e lançar; dependências do proprietário/terceiros; estado de CI e Render; e data/hora da última verificação. Nunca apresentar um snapshot datado como estado em tempo real. Não marcar tarefa concluída por inferência.

## Protocolo (a regra anti-duplicação)

1. **Atualizar.** Antes de qualquer coisa: `git pull --rebase`. Leia este ficheiro, `docs/ESTADO-ATUAL.md`, todos os `PENDENTE.md` (`find . -name PENDENTE.md -not -path "*/node_modules/*"`) e o fim do `HISTORICO.md`.
2. **Identificar-se.** Use um nome de sessão curto: ferramenta + número (`Claude-1`, `Codex-1`, `ChatGPT-1`). Use sempre o mesmo durante a sessão.
3. **Reservar antes de trabalhar.** Escolha uma tarefa com `Estado: LIVRE`. Mude a linha para
   `Estado: EM CURSO — <sessão> — <data e hora> — ficheiros: <lista> — último sinal: <data e hora>`, faça commit (`claim: GER-001`) e `git push` **imediatamente, antes de mexer no código**.
   - Se o push for recusado: `git pull --rebase`, releia. Se outra sessão já reservou essa tarefa, **escolha outra**. Nunca force o push.
   - Uma sessão trabalha **numa tarefa de cada vez**.
4. **Ficheiros partilhados.** Duas tarefas `EM CURSO` não podem tocar no mesmo ficheiro. `app.js`, `styles.css`, `index.html` e `config.js` são partilhados: antes de reservar, confirme que nenhuma outra tarefa `EM CURSO` os lista. Se listar, escolha outra tarefa ou espere.
5. **Nova tarefa.** Antes de a criar, pesquise a ideia nos `PENDENTE.md` e no `HISTORICO.md` (`grep -ri "palavra" *.md data/exames/*.md`). Se já existe ou já foi feita, **não crie**. Se não existe, use o **próximo número livre** da área. **Um ID nunca é reutilizado**, mesmo depois de concluído.
6. **Concluir.** Quando a tarefa estiver feita e testada: no **mesmo commit** que a implementa, **apague-a do `PENDENTE.md`** e **acrescente uma linha ao `HISTORICO.md`** com a palavra CONCLUÍDA (ID, data, sessão, o que mudou). A mensagem do commit cita o ID (ex.: `DADOS-001: exame 2 com 25 perguntas`). Faça push.
7. **Parar a meio.** Se a sessão tiver de parar antes de concluir: volte o estado a `LIVRE`, acrescente uma linha `Parcial:` com o que já foi feito e o que falta, e faça push. Assim outra sessão continua sem repetir.
8. **Reserva parada.** Uma tarefa `EM CURSO` com o `último sinal` há mais de 24 horas pode ser assumida por outra sessão, **só depois de perguntar ao dono** (ver "Estados de uma tarefa").
9. **Sessões sem permissão de escrita no GitHub** (por exemplo, Perplexity ou um chat sem Git): trabalham como pesquisa e rascunho. Não reservam tarefas. Entregam o resultado ao dono, que o passa a uma sessão com acesso para integrar usando este protocolo.
10. **Testar.** Abrir `index.html` no navegador e confirmar que não há erros antes de cada push. Nunca publicar código quebrado.
11. **Commits pequenos e descritivos**, sempre com o ID da tarefa. Antes de cada push: `git status`, branch certa, `git diff`, nenhum segredo.
12. **Dúvida em dinheiro, preços, planos, nota ou apagar dados: perguntar ao dono antes.**

## Formato de cada tarefa

```
## GER-001 — Título curto
- Estado: LIVRE
- Pedido: o que o dono quer, nas palavras dele.
- Onde mexer: caminhos prováveis.
- Pronto quando: como saber que está certo (critérios que dá para testar).
- Cuidados: o que NÃO misturar.
```

Se `PENDENTE.md` ficar vazio, mantenha o cabeçalho e a linha "Nenhuma instrução pendente.".

## Prioridade global do projecto — terminar e lançar

A prioridade definida pelo dono é concluir o produto ESTRADA e lançá-lo. Todas as sessões devem respeitar a sequência registada em `REGRAS.md`:

1. Avançar na conclusão dos 50 exames.
2. Completar e integrar o conjunto de funcionalidades previsto para o produto.
3. Deixar cada componente funcional e testável ou, quando depender de credenciais, aprovações ou serviços externos, tecnicamente preparado e com os passos de activação documentados.
4. Depois de concluído esse âmbito, executar a auditoria global, testes completos, correcções e estabilização.
5. Preparar e efectuar o lançamento Android.

**Regra de ritmo:** não transformar melhorias não críticas, ajustes cosméticos ou auditorias globais antecipadas em bloqueios ao avanço. Registe-os para a fase de auditoria e prossiga para a próxima tarefa disponível. Isto não dispensa testes mínimos por entrega nem a correcção imediata de erros factuais, falhas de segurança, perda de dados ou regressões graves.

Cada sessão deve proteger o trabalho já concluído, fazer verificações proporcionais para não o quebrar e indicar honestamente o que está implementado, integrado, testado, apenas preparado ou efectivamente activo. Não declarar o projecto concluído antes dos 50 exames, das funcionalidades obrigatórias, da auditoria global e dos requisitos de lançamento estarem tratados.

## Plano mestre e continuidade entre sessões

- Depois de ler `docs/ESTADO-ATUAL.md`, todas as sessões devem ler `docs/ACOMPANHAMENTO/README.md`, `docs/ACOMPANHAMENTO/PLANO-MESTRE.md` e `docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md`.
- `PLANO-MESTRE.md` é a lista transversal viva das oito fases e contém apenas etapas ainda por executar ou validar. Não voltar a listar etapas concluídas.
- Quando uma etapa for concluída e validada, removê-la do plano e registá-la em `HISTORICO-DE-CONCLUSAO.md`, com evidência verificável. O histórico nunca é apagado.
- `PENDENTE.md` e `data/exames/PENDENTE.md` continuam a ser a fonte de IDs, reservas, ficheiros protegidos e instruções detalhadas. O plano mestre não substitui o protocolo de reserva.
- Após cada entrega, actualizar também `docs/ESTADO-ATUAL.md` quando os factos operacionais mudarem. Confirmar todas as alterações directamente no GitHub antes de informar o proprietário.



## Validação automática do acompanhamento — GER-041

Em cada push à `main`, o GitHub Actions executa:

- `node scripts/testar-acompanhamento.js` — testes positivos e negativos do validador;
- `node scripts/validar-acompanhamento.js` — verifica os documentos centrais, as oito fases, IDs activos duplicados, estados ausentes, tarefas concluídas ainda listadas como pendentes e referências do plano sem registo no histórico/pendências.

Este controlo é apenas de consistência documental. Não actualiza nem fecha tarefas automaticamente, não altera reservas `EM CURSO` e não considera um commit de código como prova de conclusão. A sessão responsável continua obrigada a actualizar `PENDENTE.md`, `HISTORICO.md`, `PLANO-MESTRE.md` e o histórico de conclusão com evidências, no mesmo bloco de trabalho aplicável.


## Índice automático de acompanhamento

- O workflow `Validar acompanhamento` executa em cada push à `main`.
- Depois de validar os documentos, executa `node scripts/gerar-indice-acompanhamento.js` e publica automaticamente `docs/ACOMPANHAMENTO/INDICE-TAREFAS.md` se houver alterações.
- O índice é derivado das pendências e do Plano Mestre; não é fonte para fechar tarefas, não altera reservas e não infere conclusões. Nunca editar manualmente o ficheiro gerado.


## Política editorial de imagens ilustrativas nos exames

- As imagens dos exames são ilustrações de apoio; a resposta deve ser determinada pela leitura e interpretação do enunciado e das quatro alternativas. Não exigir que a imagem prove ou contenha todos os elementos da situação descrita.
- É permitido reutilizar uma imagem em duas ou três perguntas, desde que estejam em exames diferentes. Não repetir a mesma imagem dentro do mesmo exame.
- A reutilização de uma imagem, por si só, não constitui duplicação de perguntas. A auditoria de duplicações deve comparar competência/conhecimento avaliado, enunciado, alternativas e chave correcta.
- Não remover uma imagem apenas porque não representa literalmente o cenário do enunciado. Só remover/substituir quando o ficheiro estiver ausente, corrompido, ilegível, enganador ou quando o proprietário solicitar.
