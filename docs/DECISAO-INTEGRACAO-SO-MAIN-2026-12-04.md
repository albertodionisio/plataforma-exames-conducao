# Decisão do dono — integrar tudo na `main` e deixar de usar branches (04/12/2026)

> Esta decisão prevalece sobre qualquer plano, tarefa ou documento anterior que mande usar branch, pull request ou preview.
> A regra curta está em `INSTRUCOES.md` («Regra fixa de integração»). Este documento explica o **porquê**, o **estado** e o **plano**.

## 1. O que o dono decidiu

1. **Todo o trabalho vai directamente para a `main`.** Não se criam branches, não se abrem pull requests e não existe «preview».
2. **Só existe o link verdadeiro.** Cada alteração aprovada muda directamente o estado do site real.
3. **O objectivo agora é terminar a integração de todas as branches e pull requests na `main` e deixar de usar branches.**

## 2. Porquê (contexto do dono)

Trabalhar com várias branches e pull requests criou confusão para o dono, para as sessões de IA e para o repositório:

- As branches **acumularam tarefas** e muitas já continham trabalho **repetido** ou **já feito**.
- Na altura de integrar na `main`, apareciam **conflitos** e **não era claro qual versão devia entrar e qual não**.
- O dono podia integrar uma coisa agora e outra depois, e **não saber qual delas era a válida**.
- Como o trabalho é feito com inteligência artificial, **nenhuma sessão conseguia esclarecer tudo** sobre o que cada branch continha. O dono ficou **baralhado e parado** muito tempo a tentar perceber como resolver.
- Os *previews* acrescentavam outra versão do site para confundir: o que se testava não era o link verdadeiro.

**Conclusão do dono:** isto **nunca deve voltar a repetir-se**.

## 3. Estado em 04/12/2026 (medido na API do GitHub)

**Pull requests (10 no total):**

| Estado | Quantas | Quais |
|---|---|---|
| Integradas na `main` | **1** | #3 — migração para Firebase (03/12/2026) |
| «Merged» mas só em sentido contrário (da `main` para a branch do Firebase) | 2 | #6 e #10 |
| Abertas | 1 | #9 — ilustrações do Exame 31 (preview) |
| Fechadas sem integrar | 6 | #1, #2, #4, #5, #7, #8 |

**Branches (além da `main`):**

| Branch | Commits à frente da `main` | Situação |
|---|---|---|
| `feat/firebase-full-migration` | 0 | Tudo já está na `main` |
| `feat/cache-individual-partilhado` | 0 | Tudo já está na `main` |
| `feat/exame30-fotografia-pergunta03` | 0 | Tudo já está na `main` |
| `fix/auth-telefone-mocambique` | 0 | Tudo já está na `main` |
| `fix/epay-return-domain-active-plan` | 0 | Tudo já está na `main` |
| `fix/google-oauth-preview-domain` | 0 | Tudo já está na `main` |
| `feat/cache-dupla-estrada` | 22 | A rever antes de decidir |
| `feat/firebase-firestore-foundation` | 25 | A rever (BE-001 já consolidada na BE-002) |
| `work/DADOS-067-exame40-situacoes` | 6 | A rever |
| `feat/exame31-imagens-preview` | 3 | A rever (PR #9) |
| `docs/reconciliacao-estado-2026-12-03` | 1 | A rever |
| `test/chatgpt-write-access-2026-11-13`, `test/integracao-chatgpt`, `teste-acesso-claude`, `teste-acesso-claude-2` | 1 a 2 cada | Branches de teste de acesso; propor apagar |

«Commits à frente = 0» significa que **todo** o conteúdo da branch já está na `main`.

## 4. Plano (um passo de cada vez, sem apagar nada sem ordem do dono)

1. **Apagar as branches já totalmente integradas** (as 6 com «0 à frente»), depois de o dono autorizar.
2. **Rever uma a uma as branches com commits à frente.** Para cada uma: listar o que tem que a `main` ainda não tem; decidir com o dono **integrar**, **descartar** ou **já feito noutra tarefa**. O que entrar, entra **directamente na `main`**, em alterações pequenas e validadas.
3. **Fechar a PR #9** (ou integrar o seu conteúdo na `main` se o dono quiser as ilustrações do Exame 31) e **apagar a sua branch**.
4. **Apagar as branches de teste** (`test/*`, `teste-acesso-claude*`) com autorização do dono.
5. **No fim: só a `main`.** Registar em `HISTORICO.md` e actualizar `docs/ESTADO-ATUAL.md`.

## 5. Regras para as sessões de IA

- Fazer `git pull --rebase` na `main`, alteração pequena, validação, `git push` directo para a `main`. Se o push for recusado, voltar a `git pull --rebase` e repetir.
- **Nunca** criar branch, abrir pull request, fazer merge entre branches ou publicar preview.
- **Nunca** apagar uma branch ou fechar uma PR sem ordem expressa do dono.
- **Nunca** reescrever o histórico nem fazer push forçado na `main`.
- Se o ambiente só permitir criar branch, **parar e avisar o dono**; não contornar.
- Em dúvida sobre o que uma branch contém, **comparar com a `main`** e mostrar ao dono a lista concreta do que ficaria por integrar, em linguagem simples.
