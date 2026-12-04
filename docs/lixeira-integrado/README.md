# Lixeira de integrados — o que já está na `main`

> Criada a 04/12/2026 por decisão do dono. Cada branch ou pull request cujo conteúdo **já está na `main`** (ou foi superado por uma versão melhor) é registada aqui em vez de ser contada como trabalho por fazer.
> **No fim de tudo faz-se uma auditoria:** confirmar que cada item realmente está na `main` e ver se há algo aproveitável.

Estado da auditoria: **CONCLUÍDA EM 04/12/2026**. **Limpeza feita a 04/12/2026 (12:51), por ordem expressa do dono:** foram apagadas as 14 branches antigas (todas menos `feat/cache-dupla-estrada` e a `main`), a PR #9 foi fechada e foi ligada a opção do GitHub «apagar branch depois de integrar». Ficam no GitHub só a `main` e `feat/cache-dupla-estrada` (mantida pelo dono por ter possível aproveitamento). Os patches e as cópias desta pasta são o único registo do conteúdo das branches apagadas.

## Resultado da auditoria final (04/12/2026)

A comparação foi refeita contra a `main` actual, commit `608b7794d59850c37a6b37f4adcae68994d38045`. Foram confirmadas 16 branches no total (15 além da `main`):

- **Seis branches sem commits exclusivos**: `feat/firebase-full-migration`, `feat/cache-individual-partilhado`, `feat/exame30-fotografia-pergunta03`, `fix/auth-telefone-mocambique`, `fix/epay-return-domain-active-plan` e `fix/google-oauth-preview-domain`. A comparação GitHub devolveu zero commits à frente em todas.
- **Exame 31 / PR #9**: as cinco ilustrações das perguntas 7, 10, 21, 22 e 24 estão na `main` pelo commit `32b6717`. A pergunta 14 mantém o sinal oficial. A branch ainda mostra três commits exclusivos por diferença de histórico, mas não há conteúdo funcional adicional a copiar. A PR #9 continua aberta por decisão pendente do dono; não fazer merge nem fechar.
- **DADOS-067 / Exame 40**: `data/exames/exame40.js` e `docs/referencias-exames/exame40-mapeamento.md` são exactamente iguais aos ficheiros da `main`. O ficheiro `data/exames/PENDENTE.md` difere e está protegido pela reserva DADOS-086; não foi copiado.
- **Reconciliação documental**: a versão da branch é uma fotografia antiga; a documentação actual da `main` é mais completa. Não copiar.
- **Fundação Firebase / BE-001**: a configuração, regras, índices, emulador e testes funcionais estão presentes na `main`. O workflow antigo `validar-firebase-foundation.yml` não foi copiado porque a `main` usa `.github/workflows/validar-firebase.yml`, que testa a integração Firebase mais ampla, incluindo Auth e Firestore Emulator. Os ficheiros e documentação antigos da branch não substituem a versão actual; não copiar.
- **Cache / PR #1**: a implementação antiga de Service Worker e os ficheiros Netlify não foram copiados. A `main` tem a GER-023 e a configuração Vercel. As políticas CDN de `/data/exames/*` e `/public/*` e os testes estão documentados em `docs/cache-estrada.md` e `scripts/testar-cache.js`. O documento alternativo `docs/arquitectura-cache.md` repete a arquitectura em versão anterior e não acrescenta uma alteração necessária.
- **Branches de teste de acesso**: contêm apenas pequenos ficheiros de registo/teste, sem funcionalidade da aplicação a integrar. Preservadas como histórico.

**Conclusão:** nesta auditoria não foi identificado código funcional útil em falta que deva ser copiado para a `main`. Não foi feita qualquer alteração em código da aplicação, configuração Firebase, pagamentos, exames ou ficheiros reservados. Não apagar branches nem fechar PRs sem ordem expressa do dono.

| Branch | PR | Último commit | Data | Commits à frente | Cópia do conteúdo | Nota |
|---|---|---|---|---|---|---|
| `feat/exame31-imagens-preview` | PR #9 | `4e3b012` | 2026-12-03 | 3 | [feat__exame31-imagens-preview.patch](patches/feat__exame31-imagens-preview.patch) | Integrada na main em 2026-12-04 (commit 32b6717): ilustrações das perguntas 7, 10, 21, 22 e 24 do Exame 31. |
| `work/DADOS-067-exame40-situacoes` | — | `0ac8eaa` | 2026-12-03 | 6 | [work__DADOS-067-exame40-situacoes.patch](patches/work__DADOS-067-exame40-situacoes.patch) | `exame40.js` e o mapa são idênticos aos da main; `data/exames/PENDENTE.md` diverge e permanece protegido pela reserva DADOS-086. |
| `docs/reconciliacao-estado-2026-12-03` | — | `619141e` | 2026-12-03 | 1 | [docs__reconciliacao-estado-2026-12-03.patch](patches/docs__reconciliacao-estado-2026-12-03.patch) | A main tem uma versão mais completa de docs/ESTADO-RECONCILIADO-2026-12-03.md (138 linhas contra 59). |
| `feat/firebase-firestore-foundation` | PR #2 | `90ebb98` | 2026-11-19 | 25 | [feat__firebase-firestore-foundation.patch](patches/feat__firebase-firestore-foundation.patch) | BE-001 consolidada na BE-002 (PR #3, integrada na main). A `main` usa `.github/workflows/validar-firebase.yml`, que substitui o workflow antigo; não falta integrar o workflow da branch. |
| `feat/cache-dupla-estrada` | PR #1 | `8cda33d` | 2026-11-16 | 22 | [feat__cache-dupla-estrada.patch](patches/feat__cache-dupla-estrada.patch) | Solução alternativa de cache (CDN + cache-bootstrap.js + netlify.toml). A main usa a GER-023 (service-worker.js + docs/cache-estrada.md). Os cabeçalhos CDN úteis já estão na configuração Vercel e documentados em `docs/cache-estrada.md`; `docs/arquitectura-cache.md` é uma versão alternativa antiga, sem conteúdo necessário por integrar. |
| `feat/firebase-full-migration` | PR #3 | `74a17ba` | 2026-12-03 | 0 | — | Integrada na main a 2026-12-03 (0 commits à frente). |
| `feat/cache-individual-partilhado` | PR #7 | `4b5beec` | 2026-11-19 | 0 | — | GER-023: já na main (0 commits à frente). |
| `feat/exame30-fotografia-pergunta03` | — | `486eca8` | 2026-11-22 | 0 | — | Já na main (0 commits à frente). |
| `fix/auth-telefone-mocambique` | — | `30e73db` | 2026-11-19 | 0 | — | Já na main (0 commits à frente). |
| `fix/epay-return-domain-active-plan` | — | `0b96ade` | 2026-11-20 | 0 | — | Já na main (0 commits à frente). |
| `fix/google-oauth-preview-domain` | PR #8 | `fa88b84` | 2026-11-20 | 0 | — | GER-025: já na main (0 commits à frente). |
| `test/chatgpt-write-access-2026-11-13` | — | `4a9ae7f` | 2026-11-13 | 1 | [test__chatgpt-write-access-2026-11-13.patch](patches/test__chatgpt-write-access-2026-11-13.patch) | Teste de acesso de escrita (1 ficheiro de teste). |
| `test/integracao-chatgpt` | — | `63ca68c` | 2026-11-13 | 1 | [test__integracao-chatgpt.patch](patches/test__integracao-chatgpt.patch) | Teste de integração (1 ficheiro de teste). |
| `teste-acesso-claude` | — | `d80da6f` | 2026-11-13 | 2 | — | Histórico antigo sem ligação à main (primeira versão do site, 7–13/11). Sem patch. |
| `teste-acesso-claude-2` | — | `94382fc` | 2026-11-09 | 1 | [teste-acesso-claude-2.patch](patches/teste-acesso-claude-2.patch) | Teste de permissão de escrita. |

## Versões superadas

Cópia completa dos ficheiros das branches cujo trabalho foi **superado** por uma versão melhor na `main`: ver [superadas/README.md](superadas/README.md).

## Pull requests

| PR | Estado | Nota |
|---|---|---|
| #1 | Fechada sem integrar | `feat/cache-dupla-estrada` — superada pela GER-023 |
| #2 | Fechada sem integrar | `feat/firebase-firestore-foundation` — consolidada na PR #3 |
| #3 | **Integrada na main** (2026-12-03) | Migração para Firebase |
| #4, #5 | Fechadas | Sincronizações da main para a branch do Firebase |
| #6, #10 | Integradas na branch do Firebase | Sincronizações da main (não são integrações na main) |
| #7 | Fechada sem integrar | `feat/cache-individual-partilhado` — GER-023 já na main |
| #8 | Fechada sem integrar | `fix/google-oauth-preview-domain` — GER-025 já na main |
| #9 | Aberta | `feat/exame31-imagens-preview` — conteúdo já integrado na main; falta fechar com ordem do dono |

## Commits de cada branch com trabalho próprio

### `feat/exame31-imagens-preview`
- 4e3b012 2026-12-03 preview: actualizar ilustrações do Exame 31 sobre a main actual
- 73f3b99 2026-11-22 docs: map contextual illustrations for exam 31
- d0034b8 2026-11-22 feat: add contextual illustrations to exam 31 preview

### `work/DADOS-067-exame40-situacoes`
- 0ac8eaa 2026-12-03 DADOS-067: registar progresso e validações pendentes
- aaf315f 2026-12-03 DADOS-067: corrigir estado das imagens no mapa
- dc302f3 2026-12-03 DADOS-067: actualizar mapa do Exame 40
- 9576bf1 2026-12-03 DADOS-067: equilibrar alternativas do Exame 40
- 7a6dfe3 2026-12-03 DADOS-067: reformular Exame 40 em situações do dia-a-dia
- d0fde59 2026-12-03 claim: DADOS-067 — reservar reformulação do Exame 40

### `docs/reconciliacao-estado-2026-12-03`
- 619141e 2026-12-03 docs: registar estado reconciliado do projecto em 2026-12-03

### `feat/firebase-firestore-foundation`
- 90ebb98 2026-11-19 BE-001: registar aprovação final dos testes Firestore Emulator
- 9ce2c7a 2026-11-19 BE-001: registar conclusão técnica e limite de publicação
- cf79cb6 2026-11-19 BE-001: tornar verificações de claims seguras para tokens sem campos opcionais
- 5d7da77 2026-11-19 BE-001: concluir fundação Firebase e registar validação
- a2cc28c 2026-11-19 BE-001: actualizar sinal após reforço de segurança local
- 0a5f9ff 2026-11-19 BE-001: validar exclusão de credenciais Firebase no CI
- 4abf20c 2026-11-19 BE-001: actualizar estado da execução dos testes Firebase
- 98a4ca7 2026-11-19 BE-001: reforçar exclusão de ficheiros locais Firebase
- c08c384 2026-11-19 BE-001: actualizar sinal da validação da fundação Firebase
- 684b052 2026-11-19 BE-001: testar isolamento das consultas de pagamentos
- 619bd43 2026-11-19 BE-001: documentar testes, segurança e operação da fundação Firebase
- 68354af 2026-11-19 BE-001: validar regras Firestore no CI com emulador isolado
- cfb8967 2026-11-19 BE-001: adicionar testes automatizados das regras Firestore
- 7c42d38 2026-11-19 BE-001: configurar emulador isolado do Firestore
- 3d21fe6 2026-11-19 BE-001: alinhar regras Firestore com perfis verificados e claims seguras
- a33c762 2026-11-19 BE-001: ignorar associação Firebase e credenciais Admin locais
- 3042dbc 2026-11-19 BE-001: retomar fundação Firebase autorizada pelo dono
- 3d387ec 2026-11-16 BE-001 reservar fundação Firebase preservando tarefas existentes
- 39b1fd4 2026-11-16 BE-001 restaurar pendências existentes e reservar tarefa Firebase
- 196b323 2026-11-16 BE-001 documentar arquitectura e operação Firebase/Firestore
- 03908b7 2026-11-16 BE-001 adicionar exemplo de associação Firebase CLI
- bd18fb7 2026-11-16 BE-001 adicionar configuração inicial de índices Firestore
- f14aec6 2026-11-16 BE-001 adicionar regras iniciais de segurança Firestore
- 82eb6b3 2026-11-16 BE-001 adicionar configuração Firebase CLI
- 7b76480 2026-11-16 claim: BE-001 preparar base Firebase e regras Firestore

### `feat/cache-dupla-estrada`
- 8cda33d 2026-11-16 CACHE-001: incluir vercel.json na validação
- 9cf8255 2026-11-16 CACHE-001: documentar suporte CDN Vercel e Netlify
- f23a1f5 2026-11-16 CACHE-001: validar configuração de cache Vercel
- 3d8dc70 2026-11-16 CACHE-001: configurar cache CDN da Vercel
- 3a7521a 2026-11-16 CACHE-001: documentar revalidação diária da cache local
- f6171c5 2026-11-16 CACHE-001: testar frequência de revalidação local
- 84e3d14 2026-11-16 CACHE-001: limitar revalidação local a uma vez por dia
- 2880560 2026-11-16 CACHE-001: corrigir workflow de validação
- 8669e84 2026-11-16 CACHE-001: robustecer revalidação em segundo plano
- 0d71ca3 2026-11-16 CACHE-001: corrigir testes estáticos da cache
- de4864c 2026-11-16 CACHE-001: corrigir workflow de testes da cache
- 80eb587 2026-11-16 CACHE-001: validar cache local e partilhada na CI
- 713763d 2026-11-16 CACHE-001: garantir revalidação em segundo plano e fallback offline
- e84373d 2026-11-16 CACHE-001: corrigir build para publicar os ficheiros de cache
- 602910b 2026-11-16 CACHE-001: incluir cache local no build Netlify
- 733cf28 2026-11-16 CACHE-001: configurar cache partilhada no CDN Netlify
- bb21e4c 2026-11-16 CACHE-001: criar camadas de cache e testes
- 43ba2f1 2026-11-16 CACHE-001: criar camadas de cache e testes
- aafd7bf 2026-11-16 CACHE-001: criar camadas de cache e testes
- 709146f 2026-11-16 CACHE-001: criar camadas de cache e testes
- 6e3567d 2026-11-16 CACHE-001: corrigir registo do service worker
- cbd5bd7 2026-11-16 CACHE-001: registar camada de cache local

### `test/chatgpt-write-access-2026-11-13`
- 4a9ae7f 2026-11-13 test: confirmar escrita e commit via conector ChatGPT

### `test/integracao-chatgpt`
- 63ca68c 2026-11-13 test: confirmar escrita e commit pela integração

### `teste-acesso-claude`
- d80da6f 2026-11-13 Teste 2 de acesso (Claude)
- 1e3ec78 2026-11-08 Teste de acesso (Claude)
- 7db74ad 2026-11-08 docs: clarify repository as project source of truth
- cb306d0 2026-11-08 Simulado 1 com as 25 perguntas reescritas; remove perguntas de demonstracao
- 2e00c5b 2026-11-08 Primeira versão do site: inicio, catalogo, simulado com cronometro, planos e base PWA
- cc674c0 2026-11-07 Adiciona .gitignore e sinal A17 redesenhado (teste de envio, texto e binario)
- 3091277 2026-11-07 Initial commit

### `teste-acesso-claude-2`
- 94382fc 2026-11-09 teste: verificar permissao de escrita (sera apagado)

## Como recuperar algo

Cada ficheiro em `patches/` é a diferença exacta da branch face à `main` no momento do arquivo (`git diff main...branch`). Para ver: abrir o ficheiro. Para aplicar parte dele: `git apply --include=<ficheiro> patches/<nome>.patch`, sempre directamente na `main`.


## Verificação complementar da última branch preservada — 04/12/2026

A comparação mais recente foi feita contra a `main` no commit `17d168073645757b0f61ffb676642b8781609cc6` e a branch `feat/cache-dupla-estrada` no commit `8cda33d0ab2d795dbabf716d214ca0314f2fb5bc`.

- A branch antiga tem 22 commits exclusivos e está 1.698 commits atrás da `main`; o diff apresenta nove ficheiros.
- O conteúdo é a implementação anterior da cache: `cache-bootstrap.js`, Service Worker antigo, políticas Netlify, build Netlify e workflow associado. A `main` já tem a implementação actual GER-023, `public/cache-manager.js`, Service Worker v2, testes por UID, documentação `docs/cache-estrada.md` e políticas CDN Vercel.
- A configuração antiga da branch não deve ser aplicada: depende de Netlify e não contém os encaminhamentos Firebase e restantes regras Vercel que existem na `main`.
- A versão antiga guardava também PDFs para utilização offline. A versão actual mantém a cache CDN dos PDFs, mas não os guarda no Service Worker. Esta diferença fica registada como possível melhoria futura, fora do âmbito aprovado da GER-023; não justifica importar o Service Worker antigo nem os ficheiros Netlify.

**Conclusão complementar:** não há código necessário a integrar desta branch para concluir a cache actualmente definida. A branch fica preservada, sem alterações ou eliminação, até ordem expressa do proprietário. A PR #9 está fechada sem merge e não há Pull Requests abertas.
