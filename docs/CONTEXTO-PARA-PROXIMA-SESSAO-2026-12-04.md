# Contexto para a próxima sessão — leia primeiro (04/12/2026)

## Adenda de estado actual — 11/12/2026 (prevalece sobre a fotografia de 04/12)

- **Fonte de verdade:** a única linha de trabalho continua a ser a `main`; produção Web é Vercel. Não criar branches, PRs ou Preview nem apagar branches sem autorização expressa.
- **Próximo trabalho:** GER-042 — Fase 2, Tarefa 2.2 — reconciliação documental das tarefas antigas. O proprietário autorizou assumir reservas com último sinal comprovadamente superior a 24 horas.
- **Protecção activa:** DADOS-086 teve actividade recente em 11/12 e reserva `data/exames/PENDENTE.md`, `HISTORICO.md`, os exames 1–30 e os ficheiros da auditoria. Não editar nem transferir essa reserva. Permanecem nove grupos de duplicação por resolver/justificar; consultar a entrada actual em `data/exames/PENDENTE.md`.
- **Conclusões já arquivadas:** Fase 1 (FE-001), Fase 7 no âmbito definido pelo proprietário, etapa 5.1 (GER-038) e FE-015/GER-034 estão concluídas e registadas em `docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md`. Não as reabrir como trabalho pendente.
- **GER-012:** guia e teste da marca oficial ESTRADA-JB actualizados; `Validar definições` run 48741418406 SUCCESS. Continua EM VALIDAÇÃO até confirmação visual final do proprietário.
- **FE-002:** o proprietário confirmou resultado, revisão e semáforo vermelho. `Validar exames` run 48734884485 SUCCESS no commit `aacfeee` depois da alteração de catálogo em `app.js`; o fluxo integral voltou a passar. O caminho de aprovação/verde está coberto por testes e CSS, mas falta a confirmação visual do proprietário.
- **Fase 3.1:** base Firebase, autenticação e regras Firestore concluídas e retiradas do plano em 11/12; `Validar integração Firebase` run 48742349904 SUCCESS. GER-023 (cache), GER-037 (sincronização) e GER-035 (desempenho/subscrição) continuam tarefas separadas.
- **GER-035:** catálogo imediato e scripts `defer` estão implementados; falta confirmar que a leitura Firestore termina e que o acesso final corresponde ao plano. Não afirmar latência medida sem dados.
- **GER-023 / GER-037:** cache por UID e sincronização multi-dispositivo estão implementadas; faltam os testes reais do proprietário com duas contas no mesmo navegador e dois telemóveis, respectivamente.
- **Nomenclatura e teste de fluxo:** a nota antiga desta fotografia que dizia que `testar-fluxo.js` esperava «ESTRADA» está superada; o teste actual verifica `ESTRADA-JB` (linha 228) e o CI integral passou no run 48734884485. A antiga referência à falha de «80 km/h» também não descreve o estado actual: o workflow integral de exames terminou SUCCESS.
- **Exames 38–51:** as notas antigas de DADOS-065 a DADOS-078 são fotografia histórica; várias tarefas foram concluídas e arquivadas. Consultar apenas as pendências actuais e o histórico, sem reabrir lotes concluídos. A integração final de sinais/imagens continua adiada para o fecho da Fase 2.



> Escrito a pedido do dono (B), com as palavras e decisões dele, para que qualquer sessão futura (Claude, ChatGPT ou outra) perceba **o que aconteceu, o que ele quer e o que não deve repetir-se**.
> Complementa `INSTRUCOES.md` (regra curta) e `docs/DECISAO-INTEGRACAO-SO-MAIN-2026-12-04.md` (decisão e plano).

## 1. O problema que o dono viveu

- O projecto foi desenvolvido com **várias branches e pull requests** abertas por sessões diferentes. **A maior parte do trabalho ficou nelas, não na `main`.**
- As branches **acumularam tarefas, incluindo tarefas repetidas ou já feitas**. Ao integrar, havia **conflitos** e **ninguém sabia qual versão devia entrar e qual não**.
- O dono podia integrar uma coisa e depois outra e **não saber qual era a válida**. Como o trabalho é feito com IA, **nenhuma sessão conseguia esclarecer tudo**. O dono ficou **baralhado e parado durante muito tempo**, sem saber como resolver.
- Havia ainda *previews*: outra versão do site para confundir, porque o que se testava não era o link verdadeiro.
- Risco concreto apontado pelo dono: integrar uma branch **antiga** que **sobrepõe uma decisão mais recente** (exemplo dele: a decisão de baralhar os exames, que pode ficar «por cima» ou ser apagada por uma branch antiga).

## 2. O que o dono quer agora

1. **Daqui para a frente, todo o trabalho vai directamente para a `main`.** Sem branches novas, sem pull requests, sem preview. Só existe o link verdadeiro.
2. **A intenção actual é actualizar a `main` a partir das branches e pull requests que já existem**, uma de cada vez, para aliviar a confusão e acabar com as branches.
3. **Lixeira:** o que já está na `main` (ou foi superado) regista-se em `docs/lixeira-integrado/` e **deixa de contar como trabalho por fazer**. Não se apaga nada. **No fim faz-se uma auditoria** para confirmar que tudo o que lá está realmente está na `main` e ver se há algo aproveitável.

## 3. O que já foi feito (04/12/2026)

- Regra fixa na `main`: `INSTRUCOES.md` («Regra fixa de integração — só a `main`»).
- Contagem real medida na API do GitHub: **só 1 PR (#3, Firebase) estava integrada na `main`**; 1 aberta (#9); 6 fechadas sem integrar; #6 e #10 foram só sincronizações no sentido contrário.
- **Exame 31:** ilustrações das perguntas 7, 10, 21, 22 e 24 integradas directamente na `main` (commit `32b6717`).
- **Verificadas todas as branches com trabalho próprio** (cache-dupla-estrada, firebase-firestore-foundation, DADOS-067, reconciliação, testes): **nada por integrar**; ou já está idêntico na `main`, ou a `main` tem uma versão melhor/superior. Cópias do conteúdo em `docs/lixeira-integrado/patches/`.
- **Sinais de Trânsito (leitor interno):** a causa do erro era o PDF ser quase todo vectorial e o leitor pedir um caminho que não existia no Vercel. Os Sinais abrem agora como **69 imagens WebP leves** (`public/documentos/sinais/`), com recurso ao PDF.js. **Falta a confirmação visual do dono no telemóvel.**

## 4. O que NÃO fazer (não repetir)

- **Não criar branches, pull requests nem previews.** Se o ambiente só permitir criar branch, **parar e avisar o dono**.
- **Não fazer merge entre branches.** Para aproveitar o conteúdo de uma branch, aplicar o diff directamente na `main` (`git diff main...branch | git apply`), validar e fazer `git push` para a `main`.
- **Não apagar branches nem fechar PRs sem ordem expressa do dono.**
- **Não reescrever histórico nem fazer push forçado** (nem para «corrigir» o selo de commits não verificados).
- **Não integrar uma branch antiga sem confirmar** que não desfaz uma decisão mais recente. Em dúvida, mostrar ao dono, em linguagem simples, a lista concreta do que entraria.
- O dono **não tem formação técnica**: explicar em português simples, curto, e confirmar antes de decisões irreversíveis.

## 5. Confirmação do dono sobre a apresentação dos exames (04/12/2026)

- O dono confirmou que o catálogo de exames já está embaralhado da forma pretendida.
- A dúvida surgiu porque, anteriormente, os exames 31 a 51 não apresentavam imagens ilustrativas das situações das perguntas.
- Actualmente, essas situações já estão ilustradas com imagens, e o dono confirmou que a apresentação está conforme pretendido.
- Não alterar a ordem nem a distribuição dos exames por causa dessa dúvida.
- Esta confirmação não acrescenta regras sobre a origem do conteúdo ou a numeração individual dos exames.

## 6. Estado por resolver — fotografia de 04/12/2026 (superada pela adenda de 11/12)

- Auditoria final da lixeira (e depois, com ordem do dono, apagar as 15 branches e fechar a PR #9).
- Confirmação visual dos Sinais de Trânsito no telemóvel.
- CI da `main`: o teste «validar» falhou numa verificação sobre «80 km/h»; ainda por investigar se já falhava antes.
- `testar-fluxo.js` espera o nome «ESTRADA» e a aplicação usa «ESTRADA-JB».
- Reexames 38–51 (DADOS-065..078) e imagens reais em perguntas dos exames 48, 49 e 51 (ver `PENDENTE.md` e `data/exames/PENDENTE.md`).
- Lembretes de segurança: revogar o token GitHub colado numa conversa anterior; existe uma imagem sem máscara em `docs/anexos/`.
