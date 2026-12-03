# Estado reconciliado da ESTRADA-JB — 2026-12-03

## Objectivo e âmbito
Este documento regista uma auditoria documental feita directamente ao GitHub em 2026-12-03. Não substitui os ficheiros PENDENTE.md/HISTORICO.md, não declara o produto pronto e não autoriza merge nem publicação. A branch foi criada a partir de `feat/firebase-full-migration` no commit `e6469b15b6baeff3de1dda4392ca2ac17f42a456`.

## Referência técnica
- Branch de trabalho mais recente consultada: `feat/firebase-full-migration`.
- Último commit observado nessa branch: `e6469b1` (2 de Dezembro).
- Último commit observado em `main`: `17887fe` (29 de Novembro).
- A `main` não contém, por si só, o estado de trabalho mais recente.
- PR #3 permanece aberta e em Draft. A comparação GitHub reporta divergência significativa (939 commits à frente e 9 atrás); estes números não equivalem a tarefas pendentes. Exige análise da história e dos ficheiros antes de qualquer integração.

## Trabalho documentado como implementado ou concluído
Os itens seguintes têm registos explícitos na branch, mas o estado do código e o estado da validação pelo proprietário devem continuar separados:
- FE-014: concluída no HISTORICO.md, com confirmação visual do proprietário registada.
- FE-001: PENDENTE.md ainda a marca EM CURSO, mas o proprietário confirmou posteriormente a validação responsiva vertical/horizontal. Tratar a validação visual como confirmada pelo proprietário e a documentação/CI como pontos de reconciliação, não repetir a implementação responsiva.
- DADOS-082: implementação transversal dos sinais oficiais nos 51 exames e correcções documentadas; CI indicado como SUCCESS nos runs 46702621588 e 46702621658. Falta validação visual/funcional do proprietário no Preview.
- DADOS-084: distribuição determinística de 1.275 perguntas pelos 51 exames, manifesto de origem e compatibilidade de tentativas antigas; CI indicado como SUCCESS nos mesmos runs. Continua EM VALIDAÇÃO por falta de confirmação visual/funcional do proprietário.
- DADOS-086: a classificação de perguntas sem imagem para quadros identificadores/ilustrações aparece nos commits de 1–2 Dezembro; confirmar o escopo exacto e a cobertura antes de declarar concluída.
- DADOS-058 e DADOS-065: registadas como concluídas no HISTORICO.md.
- DADOS-080: integração de 14 campos de imagem, mapas e nove imagens está registada como publicada e com CI SUCCESS; permanecem confirmações visuais e duas decisões de correspondência (J109 e G66) indicadas no registo.

## Pendências que continuam explícitas nos ficheiros
- GER-031: PDF de Sinais no leitor interno; registo diz que a versão de imagens WebP foi implementada e falta confirmação do proprietário no Preview.
- FE-015: planos completos até ao Exame 51 e ordem aleatória por tentativa; implementação e CI/Preview são descritos como realizados, mas falta confirmação visual/interactiva do proprietário.
- DADOS-079: auditoria de qualidade/correspondência dos sinais dos Exames 1–30 permanece EM CURSO no registo.
- DADOS-080: há integração parcial publicada, mas a validação visual e decisões J109/G66 permanecem pendentes.
- DADOS-082: CI/implementação concluídas; validação visual do proprietário pendente.
- DADOS-084: implementação e CI concluídas; validação visual do proprietário pendente.
- Existem tarefas antigas dos Exames 1–30 e outras entradas EM CURSO atribuídas a sessões anteriores. Não as reatribuir nem editar sem respeitar o protocolo de reserva em INSTRUCOES.md.

## Pull Requests e branches
- PR #3: migração Firebase completa; aberta/Draft; branch com trabalho mais recente; necessita reconciliação antes de merge.
- PR #7: cache individual/partilhado; aberta/Draft; comparar com PR #1 e verificar dependência da branch Firebase.
- PR #8: Google OAuth em Preview; aberta/Draft; verificar sobreposição com o trabalho da PR #3.
- PR #9: ilustrações contextuais do Exame 31; aberta/Draft; comparar ficheiros e commits com a branch Firebase.
- PR #2: fundação Firebase anterior; a descrição da PR #3 indica substituição; não integrar separadamente sem nova análise.
- PR #1: cache CDN/individual anterior; verificar sobreposição com PR #7.
- PR #10: sincronização já integrada; não repetir.
- Não foi feito merge, não foram fechadas PRs e não houve alterações à `main` ou à produção nesta auditoria.

## Resultados de CI/Preview documentados
- DADOS-082/DADOS-084: runs 46702621588 (Validar exames) e 46702621658 (Validar integração Firebase) indicados como SUCCESS no HISTORICO.md.
- Preview Vercel READY documentado para o commit `11c7cb4`: https://plataforma-exames-conducao-cksdycl7c-jjb18-jjb18.vercel.app (confirmar URL e deployment actual antes de usar; o endereço exacto documentado no histórico é a referência de deployment, não uma garantia de que continua activo).
- O último commit consultado da branch é posterior ao commit do Preview acima; não assumir que esse Preview representa `e6469b1`.

## Próxima sequência recomendada
1. Confirmar qual Preview corresponde exactamente ao commit actual `e6469b1` e validar com o proprietário as tarefas marcadas EM VALIDAÇÃO.
2. Fechar a reconciliação documental da FE-001 sem repetir os testes já confirmados pelo proprietário.
3. Resolver a validação visual de DADOS-082, DADOS-084, DADOS-080 e GER-031; confirmar D62 separadamente pela imagem efectivamente servida no Preview.
4. Auditar DADOS-079 e classificar os itens ainda por tratar, sem tocar em tarefas reservadas por outras sessões.
5. Rever PRs #1/#7, #8/#3 e #9 contra os ficheiros/commits actuais; consolidar apenas depois de análise de conflitos e testes.
6. Depois da estabilização Web/Firebase, avançar para APK, auditoria global e preparação de lançamento. ePay Live e produção exigem autorização expressa.

## Limitações desta auditoria
- A documentação contém entradas antigas e estados que não foram sincronizados com confirmações posteriores do proprietário.
- Os resultados de CI registados em documentação foram tratados como evidência histórica; não equivalem a executar novamente os workflows no commit mais recente.
- A validação visual no dispositivo do proprietário não pode ser inferida a partir de commits ou CI.
- Não foram alterados ficheiros funcionais nem credenciais, configurações de pagamentos, autenticação ou produção.
