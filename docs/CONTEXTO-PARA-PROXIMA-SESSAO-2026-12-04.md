# Contexto para a próxima sessão — leia primeiro (04/12/2026)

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

## 5. Decisões do dono que ainda NÃO estão escritas em lado nenhum

- O dono diz que **já decidiu**: exames **1 a 30 baseados no aplicativo** (APK); exames **31 a 51 elaborados por nós**, com a **integração dos sinais**; e **embaralhar todos os exames**, de modo que o que antes era o «exame 51» pode agora ser qualquer outro número, sem a sequência antiga.
- **Procurei em todas as branches e na `main` e não encontrei esta regra escrita.** Na `main` só existe a ordem aleatória das 25 perguntas **dentro** de cada tentativa (`REGRAS.md`, `app.js`).
- **Próximo passo:** pedir ao dono para explicar **como fica a ordem e a numeração dos exames** e escrever a regra num documento da `main` antes de mexer em qualquer exame. Até lá, **não renumerar nem reordenar exames**.

## 6. Estado por resolver (resumo)

- Auditoria final da lixeira (e depois, com ordem do dono, apagar as 15 branches e fechar a PR #9).
- Escrever a regra de ordem/numeração dos exames (secção 5).
- Confirmação visual dos Sinais de Trânsito no telemóvel.
- CI da `main`: o teste «validar» falhou numa verificação sobre «80 km/h»; ainda por investigar se já falhava antes.
- `testar-fluxo.js` espera o nome «ESTRADA» e a aplicação usa «ESTRADA-JB».
- Reexames 38–51 (DADOS-065..078) e imagens reais em perguntas dos exames 48, 49 e 51 (ver `PENDENTE.md` e `data/exames/PENDENTE.md`).
- Lembretes de segurança: revogar o token GitHub colado numa conversa anterior; existe uma imagem sem máscara em `docs/anexos/`.
