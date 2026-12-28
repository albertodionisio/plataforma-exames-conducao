> **ADENDA DE EXECUÇÃO — 21/12/2026 (testes e publicação)**
>
> - «Validar exames» run `50755265291` SUCCESS: o novo resumo dos cinco pacotes e o fluxo de exames passaram, incluindo a auditoria dos 51 exames.
> - Firebase run `50755503323` SUCCESS: testes administrativos, financeiros, ePay, checkout, sincronização multi-dispositivo, API, configuração Firebase, autenticação por telefone e Authentication/Firestore nos emuladores isolados passaram.
> - Os testes de interface administrativa foram corrigidos para os atributos reais do HTML dinâmico; o teste ePay foi alinhado com o cartão financeiro actual. Ambos passaram no run Firebase em curso.
> - A produção permanece no deployment READY `dpl_5pL7goEzSQQxwJiWYaCK1CC2NiUD`, commit `a8c2548`. A main posterior está bloqueada por `build-rate-limit`; não contornar nem alterar limites.
>
---

> **ADENDA DE CONTINUIDADE — 21/12/2026**
>
> - Production READY no deployment `dpl_5pL7goEzSQQxwJiWYaCK1CC2NiUD`, commit `a8c254851e87c2afdc6e28487ffcbcfea7f909fe`, com proxy Firebase same-origin e cache `v18-20261221-firebase-sdk-proxy`.
> - Correcção do teste de selecção dos módulos administrativos publicada na `main` (commit `43d8d097730a4c122537d32f9bc3bd13626e0695`); o acompanhamento documental foi actualizado no commit `60ed38755fe067b85e9ba338e691973250ce7d26`.
> - A compilação Vercel dos commits posteriores está bloqueada por `build-rate-limit`; não alterar plano/limites nem repetir tentativas sem autorização. A CI Firebase falhou antes dos testes de integração por causa do selector antigo; a nova execução ainda não está confirmada.
> - Manter GER-049 e GER-048 abertos até CI e testes reais definidos em `PENDENTE.md`. A confirmação ePay já foi dada pelo proprietário; não a pedir novamente.
>
---

> **ADENDA DE RAPIDEZ — 12/12/2026**
>
> - GER-035: as optimizações de isolamento das leituras de subscrição, `defer`, catálogo imediato e splash de cerca de 3,2 segundos estão na `main`. A auditoria estática confirma que cada um dos 51 ficheiros de exames existe e aparece uma única vez; o total é 1.069.142 bytes. `Validar catálogo imediato` run 49028072160 SUCCESS. Este total é o tamanho dos ficheiros no repositório, não uma medição de transferência ou latência.
> - O proprietário confirmou visualmente a sessão autenticada, o catálogo imediato e a nova duração do splash. Continua por confirmar o fim da leitura Firestore/acesso final e o desempenho real em dispositivo, a validar depois de a aplicação estar completa e compilada. O carregamento progressivo não foi implementado porque exige alteração coordenada de `app.js`, ficheiro partilhado reservado.
>
# Plano mestre de execução — ESTRADA-JB

> **ADENDA DE PRIORIDADES — decisão do proprietário (28/12/2026; prevalece sobre sequências antigas abaixo)**
>
> - ARQ-001 sai da lista de frentes activas: implementação da arquitectura/Central Financeira e validações automáticas concluídas; evidências preservadas no histórico. A validação operacional residual do proprietário fica no lote final.
> - Ordem operacional actual: GER-048/ePay/Afiliados — implementação e testes concluídos, restam acções externas do proprietário; DEF-008 — implementação técnica e CI concluídos; GER-039/GER-049 — próxima frente Android; FE-018/FIN-003/PUB-003/GER-051 — publicidade ADIADA e fora da sequência imediata até nova decisão do proprietário.
> - DEF-008 exige que cada botão, ligação, atalho, opção e formulário tenha comportamento real, validação, feedback e tratamento de falhas. Não deixar controlos decorativos ou sem função. Implementar e testar tudo o que não dependa de factos/aprovação jurídica do proprietário.
> - Para levantamentos de afiliados, concluir toda a lógica, programação, segurança, estados, gestão, testes e configuração interna. Deixar em aberto apenas credencial do fornecedor e eventual adaptação à API/documentação real escolhida; não simular nem efectuar transferências reais.
> - O bloco publicitário é adiado, não cancelado. Preservar código, zonas, regras, inventário e testes existentes; não o retomar automaticamente após DEF-008 nem antes do Android sem nova decisão do proprietário.
>

> **ADENDA OPERACIONAL — 09/12/2026 (estado ePay Live e continuidade)**
>
> > - O preço normal do Semanal Básico foi reposto para 50 MT em `config.js` e `lib/epay.js`; os testes exigem 50 MT. Deployment Production do commit `99718bdb` ficou READY. O teste real de 1 MT está concluído e não deve ser repetido; a cobrança real de 50 MT não foi testada.
> - O primeiro CI do commit intermédio `fab9cb1` falhou porque o teste ainda esperava 1 MT. O script foi corrigido para exigir 50 MT no commit `ebe755a`; o workflow `Validar integração Firebase` no commit `99718bdb` terminou com **SUCCESS** (run `48254566881`).
> - **Preço ePay:** o proprietário confirmou visualmente em 09/12/2026 que o domínio oficial apresenta o Semanal Básico a 50 MT; esta validação está concluída. A cobrança real de 50 MT não foi testada.
> - **Tarefa 2.2 / GER-042:** CONCLUÍDA em 12/12/2026 após reconciliação documental das pendências, estados e evidências. As tarefas DADOS incompletas permanecem em EM VALIDAÇÃO com bloqueios específicos; DADOS-079/080/082 continuam adiadas.
> - Em paralelo, GER-023: teste automatizado de isolamento/migração entre dois UIDs no mesmo armazenamento aprovado em 11/12 (run `48728849212`); falta apenas confirmação prática no navegador real, alternando duas contas de teste. A integração final de sinais/imagens permanece adiada para o final da Fase 2.
> - A sincronização multi-dispositivo (Etapa 3.2 / GER-037) já está implementada na `main`; falta a validação real com dois telemóveis. O pacote Android e a auditoria global continuam posteriores; o lançamento permanece sujeito à autorização expressa.
>

> **ADENDA DE EXPERIÊNCIA — 06/12/2026**
>
> - O proprietário definiu rapidez e flexibilidade como princípios transversais: navegação/redireccionamentos, autenticação, catálogo, exames, cache e feedback devem evitar esperas desnecessárias, mantendo segurança e consistência.
> - GER-035 criada para auditar e optimizar apenas gargalos comprovados, sem reabrir tarefas concluídas nem duplicar GER-023.
> - Primeira correcção na `main`: leituras concorrentes de subscrição passam a usar uma geração de pedido e validação do UID actual. Uma resposta Firestore antiga já não pode concluir prematuramente a validação de outra conta. Código: `3756a11`; teste aprovado: `5f6abce`. CI/deployment em validação.
>
> **ADENDA OPERACIONAL — 04/12/2026 (prevalece sobre instruções antigas abaixo)**
>
> - **Única linha de trabalho: `main`.** Não criar branches, PRs ou Preview, não fazer merge e não apagar branches sem autorização expressa. A produção Render é actualizada a partir da `main`.
> - A auditoria da lixeira foi complementada. A única branch antiga preservada é `feat/cache-dupla-estrada`; a comparação confirmou que a sua implementação é anterior e está superada pela GER-023/implementação actual. Não há conteúdo necessário a integrar. PR #9 está fechada sem merge e não há PRs abertas.
> - **GER-023:** cache individual por UID, cache estática local e cache CDN Vercel implementadas na `main`. Teste de fluxo/cache no run `47337849437` SUCCESS e integração Firebase no run `47337850454` SUCCESS. Falta apenas o teste prático no mesmo navegador, alternando duas contas de teste.
> - **Conteúdo dos exames:** o proprietário confirmou em 04/12 que a ordem do catálogo está embaralhada como pretendido e que as situações dos Exames 31–51 já estão ilustradas correctamente. Não alterar a ordem nem reabrir essa validação.
> > > - **Prioridades activas:** validação prática GER-023 com duas contas no mesmo navegador, GER-037 com dois dispositivos, GER-035 (leitura Firestore/acesso final), prova de retry no ePay Sandbox, pacote Android e auditoria global. A integração final DADOS-079/080/082 continua adiada para o fecho da Fase 2. O lançamento continua sujeito à autorização expressa do proprietário.
> - As etapas de APK, regras Firebase reais, ePay Live e lançamento comercial dependem de validação/decisão do proprietário; não as marcar como concluídas por estarem tecnicamente preparadas.


**Actualizado:** 2026-12-12  
**Branch de trabalho:** `main`  
**Fonte de verdade:** GitHub. Este plano é o roteiro transversal das oito fases; os ficheiros `PENDENTE.md` continuam a controlar reservas, IDs, ficheiros protegidos e critérios específicos de cada tarefa.

**Índice de acompanhamento actualizado automaticamente:** `docs/ACOMPANHAMENTO/INDICE-TAREFAS.md` (não editar manualmente).

> **Regra principal:** este documento é uma lista viva do que ainda falta. Quando uma etapa estiver concluída **e validada**, ela sai daqui e entra em `HISTORICO-DE-CONCLUSAO.md`, com data, evidência e commit. O plano deve diminuir à medida que o projecto avança; não se mantém trabalho concluído como pendência.

## Como uma sessão nova deve retomar

1. Abrir o repositório e confirmar a branch `main` e o último commit directamente no GitHub.
2. Ler primeiro `INSTRUCOES.md`, depois `docs/ACOMPANHAMENTO/README.md`, este plano, `docs/ESTADO-ATUAL.md`, `PENDENTE.md`, `data/exames/PENDENTE.md` e o fim de `HISTORICO.md`. Ler também `REGRAS.md`, `docs/GUIA-PERGUNTAS.md` e `docs/firebase/README.md` quando o trabalho tocar nessas áreas.
3. Consultar o histórico deste acompanhamento para não repetir trabalho e confirmar os commits referidos.
4. Escolher apenas uma tarefa livre nos ficheiros `PENDENTE.md`. Respeitar reservas `EM CURSO`; tarefa parada há mais de 24 horas só pode ser assumida com autorização do proprietário.
5. Antes de editar, reservar a tarefa no GitHub e confirmar a reserva remotamente. Trabalhar em blocos pequenos directamente na `main`, testar e publicar; não criar branches, PRs ou Preview.
6. Ao terminar, confirmar CI/deployment de produção/teste e, quando aplicável, obter a validação do proprietário. Não usar Preview. Só então retirar a etapa deste plano e do `PENDENTE.md`, registando-a no histórico permanente.
7. Actualizar também `docs/ESTADO-ATUAL.md` quando o estado operacional, os commits, os testes, o Preview ou os bloqueios mudarem.
8. Não criar branches, PRs nem fazer merges. As alterações aprovadas na `main` são publicadas automaticamente em produção. Activar ePay Live ou publicar regras Firebase reais continua a exigir autorização expressa.

## Estados usados neste plano

- **POR FAZER:** ainda não iniciado ou sem evidência suficiente de execução.
- **EM CURSO:** existe trabalho reservado; consultar o ID e o proprietário da reserva em `PENDENTE.md`.
- **EM VALIDAÇÃO:** implementação feita, mas falta teste, revisão ou confirmação do proprietário.
- **BLOQUEADO:** depende de autorização, credenciais, decisão ou serviço externo.
- **CONCLUÍDO:** não permanece neste plano; é transferido para o histórico permanente.

---

## Reconciliação documental — PDF recebido em 03/12/2026

O PDF foi incorporado como contexto complementar, não como substituto dos registos operacionais do GitHub. A sequência geral coincide com as oito fases. Foram preservadas estas distinções:

- 51 exames e 1.275 perguntas existentes não significam aprovação pedagógica/jurídica global.
- Firebase/ePay implementados e testados em Sandbox não significam regras Firestore reais publicadas nem pagamentos Live activos.
- PR #3 continua sem merge; `main` e produção permanecem protegidas por autorização expressa.
- O APK e a auditoria técnica global continuam como fases próprias. A preparação comercial foi concluída em 10/12/2026, no âmbito definido pelo proprietário; o lançamento continua sujeito à autorização expressa.
- A prioridade histórica do PDF foi actualizada pelas decisões posteriores do proprietário: a preparação comercial foi concluída em 10/12/2026; a sequência activa continua a ser a conclusão dos conteúdos, validações técnicas, APK e auditoria global antes de qualquer lançamento.

# Fase 2 — Exames, perguntas, imagens e conteúdo pedagógico

**Objectivo:** assegurar que os 51 exames são correctos, coerentes, juridicamente fundamentados e integrados num fluxo de avaliação fiável.

## Âmbito activo definido pelo proprietário

A revisão pedagógica/jurídica geral dos 51 exames não é uma frente geral activa; preservar apenas correcções e decisões já registadas, sem abrir uma nova auditoria. A integração/redistribuição final de sinais e imagens foi adiada para a parte final da Fase 2. Não executar agora DADOS-079, DADOS-080 ou DADOS-082, nem alterar campos de imagem/sinal antes dessa etapa. A redistribuição global das perguntas já está implementada e é distinta da integração final de sinais.

## Tarefa 2.1 — Revisão pedagógica, jurídica e de duplicação dos 51 exames

**Estado: NÃO ACTIVA COMO REVISÃO GERAL — manter apenas correcções e tarefas individuais já autorizadas.**

A autorização do proprietário de 03/12/2026 excluiu uma nova revisão pedagógica/jurídica integral como frente geral nesta sequência. A tarefa específica DADOS-086 (classificação manual de duplicações nos Exames 1–30) foi concluída e arquivada em 11/12/2026. Não usar este título geral para reabrir uma auditoria não autorizada.

- Rever enunciado, competência avaliada, alternativas, chave correcta e explicação das 1.275 perguntas; confrontar as respostas legais com o Código da Estrada e os regulamentos aplicáveis.
- As perguntas devem apresentar situações claras do quotidiano; as explicações ensinam o que fazer e porquê, sem artigos no texto apresentado ao candidato. A fundamentação legal fica nos mapas de rastreabilidade.
- Distinguir duplicação exacta, repetição semântica da mesma competência e falsos positivos por pontuação, acentuação, imagens ou sinais diferentes. Não tratar os candidatos do auditor como duplicações confirmadas.
- As tarefas específicas já concluídas (incluindo DADOS-069, DADOS-070 e DADOS-074) estão registadas em `HISTORICO.md`; não são trabalho activo desta fase. As dúvidas ainda abertas dos Exames 2, 5, 10, 13, 14 e 25 permanecem descritas individualmente em `data/exames/PENDENTE.md`. Não as reabrir como uma auditoria geral nem repetir alterações já registadas.
- DADOS-086 — CONCLUÍDA em 11/12/2026. O par E17Q16/E25Q19, dependente da validação final do gesto de operador de obras, permanece no âmbito adiado de DADOS-079; não reabrir a classificação manual.

**Fecho DADOS-086 — 11-12-2026:** os 28 grupos de duplicação confirmada e as 34 distinções/falsos positivos foram classificados. Os seis grupos finais foram validados no `Validar exames` run 48779967374 SUCCESS. As seis imagens removidas temporariamente foram restauradas (6/6). A integração final do par E17Q16/E25Q19 permanece em DADOS-079, adiada para o fecho de sinais. DADOS-086 foi retirada das pendências e registada em `HISTORICO.md`.


## Parte final da Fase 2 — Integração e redistribuição de sinais

**Estado: ADIADA, por decisão do proprietário em 03-12-2026.**

- A reconciliação documental da Tarefa 2.2 foi concluída em 12/12/2026. Manter esta etapa adiada até à autorização e disponibilidade das reservas DADOS-079, DADOS-080 e DADOS-082.
- Abrange DADOS-079 (sinais dos Exames 1–30), DADOS-080 (Exames 36/37/39) e DADOS-082 (Exames 39/40/41/42/47), respeitando reservas, mapas, correspondência exacta com o PDF oficial e validação visual.
- A redistribuição global das 1.275 perguntas já está implementada; esta etapa trata apenas da integração final de sinais/imagens.

# Fase 3 — Firebase, contas, dados e pagamentos

**Objectivo:** deixar autenticação e pagamentos tecnicamente preparados, seguros e testados, sem activar serviços reais sem autorização.

### Etapa 3.2 — Decidir e implementar sincronização multi-dispositivo de tentativas
**Estado: CONCLUÍDA POR ACEITAÇÃO DO PROPRIETÁRIO (GER-037); confirmação prática entre dispositivos adiada para depois do APK**

- Implementada em 09/12/2026: `/api/sync/state`, cliente em `app.js`, testes e `docs/firebase/SINCRONIZACAO.md`. Contrato: por UID, ganha o mais recente.
- A sincronização servidor/cliente está implementada na `main` (GER-037), com armazenamento por UID, resolução pelo registo mais recente, recuperação do exame e envio de resultados. O armazenamento local continua a permitir funcionamento quando a rede falha.
- **Validação ainda pendente:** o proprietário deve iniciar um exame no telemóvel A, responder algumas perguntas, abrir o mesmo exame no telemóvel B com a mesma conta e confirmar a recuperação; depois terminar o exame e confirmar que o resultado/histórico regressa ao dispositivo A. Não reimplementar o endpoint antes desse teste.
- **Critério de saída:** um utilizador consegue retomar o seu exame em outro dispositivo sem aceder aos dados de terceiros; testes de segurança e recuperação aprovados.

### Etapa 3.3 — Validar ePay Sandbox após reforço da idempotência
**Estado: IMPLEMENTADA; faltam dois testes manuais Sandbox: fluxo e retry/idempotência**

- Backend, callback HMAC, associação ao UID e idempotência têm testes automatizados.
- Reforço automatizado (12–13/12/2026): `scripts/testar-epay-checkout.js` testa criação, repetição da mesma chave, conflito de plano e retries seguros; `scripts/testar-epay-status.js` cobre consulta do estado, isolamento por UID e recuperação da activação; `scripts/testar-epay-estado-terminal.js` impede que eventos atrasados revertam pagamentos já confirmados. Os três testes estão integrados no workflow `Validar integração Firebase`; run [49073038293](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49073038293) SUCCESS, incluindo Auth por telefone e emuladores Authentication/Firestore. Isto não substitui a prova manual de retry no Sandbox, que continua pendente e não foi executada nesta sessão.
- **Actualização 06/12/2026:** o proprietário comprovou visualmente um pagamento de teste de ponta a ponta no Sandbox e o acesso ao plano Completo (51 exames). Falta apenas a prova de repetição/retry sem cobrança nem extensão duplicada, com logs sem segredos. Registo histórico: as chaves de teste foram colocadas no ambiente Vercel em 06/12/2026. A configuração actual de produção é Render; confirmar os valores/ambiente no painel Render antes de qualquer troca para Live, sem presumir migração.
- **Como executar:** com autorização para um pagamento de teste, repetir o checkout após falha/retry e confirmar que não cria cobrança nem extensão duplicada; verificar activação do plano correcto.
- **Critério de saída:** prova manual Sandbox e logs sem exposição de segredos.

### Etapa 3.4 — Preparar activação real
**Estado: BLOQUEADO POR AUTORIZAÇÃO/REQUISITOS EXTERNOS**

- Confirmar requisitos comerciais, credenciais Live, callback, moeda, valores, reconciliação e procedimento de reembolso/apoio.
- Regras Firestore reais: **já publicadas e verificadas em 06/12/2026** (idênticas a `firestore.rules`). Qualquer alteração futura às regras exige nova revisão e autorização expressa.
- Activar ePay Live e testar dinheiro real apenas com autorização expressa.
- **Critério de saída:** checklist de produção aprovada pelo proprietário; nunca confundir Sandbox com Live.

---

# Fase 4 — Consolidação da main e publicação Web

**Objectivo:** manter uma única versão válida, consolidada directamente na `main`, e garantir que cada alteração aprovada chega à produção Render.

### Etapa 4.1 — Trabalhar exclusivamente na main
**Estado: REGRA ACTIVA — 04/12/2026**

- A `main` é a única fonte de verdade.
- Não criar branches, Pull Requests, merges nem deployments Preview.
- A branch antiga `feat/cache-dupla-estrada` fica preservada; a auditoria confirmou que a implementação é anterior e não contém código necessário a integrar.
- Não apagar branches nem fechar/alterar PRs sem ordem expressa do proprietário.
- **Critério de saída:** todas as alterações futuras entram directamente na `main`, em blocos pequenos, com testes e confirmação remota.

### Etapa 4.2 — Actualizar documentação operacional
**Estado: EM CURSO / CONTÍNUO**

- Manter `docs/ESTADO-ATUAL.md`, `PENDENTE.md`, `data/exames/PENDENTE.md`, `HISTORICO.md` e este plano alinhados com o código, CI e validações do proprietário.
- Retirar de PENDENTE apenas tarefas comprovadamente concluídas; preservar reservas válidas e registos históricos.
- **Critério de saída:** nenhuma tarefa concluída continua apresentada como trabalho por fazer e nenhuma tarefa aberta desaparece sem evidência.

### Etapa 4.3 — Publicação e validação Web em produção
**Estado: PRODUÇÃO ACTIVA; validação contínua**

- Cada commit aprovado na `main` desencadeia o deployment de produção Render.
- Confirmar sempre que o deployment correspondente ao commit fica LIVE e que os domínios Firebase Authentication autorizados continuam correctos.
- Testar os fluxos críticos no domínio de produção, sem criar Preview.
- **Critério de saída:** a versão da `main` está LIVE em produção e os fluxos críticos foram validados pelo proprietário.

---

# Fase 5 — Aplicação Android (APK)

**Objectivo:** empacotar a versão Web estabilizada como aplicação Android instalável e testável.

### Etapa 5.2 — Implementar a experiência Android
**Estado: preparação técnica actualizada; aguarda APK assinado e SHA-256 do proprietário (GER-039).** O guia e o destino estão alinhados com Render; o `assetlinks.json` permanece vazio até receber o certificado correspondente ao Package ID aprovado.

- Gerar pacote TWA assinado a partir de `https://estrada-jb.onrender.com`, com Package ID `mz.estradajb.app`, identidade ESTRADA-JB e ícones do manifesto.
- Manter orientação `any`, para seguir a orientação do dispositivo, conforme decisão aprovada.
- Garantir abertura de documentos, imagens e autenticação Firebase; testar a navegação para checkout sem executar pagamentos reais.
- **Critério de saída:** APK instalável sem erros e com fluxos principais funcionais.

### Etapa 5.3 — Testar instalação, actualização e dispositivos
**Estado: POR FAZER**

- Testar instalação limpa, actualização sobre versão anterior, persistência de sessão/tentativa, orientação, rotação, rede fraca e recuperação.
- **Critério de saída:** matriz de testes Android preenchida e defeitos bloqueadores resolvidos.

---

# Fase 6 — Auditoria técnica global e estabilização

**Objectivo:** testar o produto integrado de ponta a ponta depois de concluídos os exames e funcionalidades obrigatórias.

### Etapa 6.1 — Auditoria funcional ponta a ponta
**Estado: POR FAZER — executar após Fases 2–5**

- Testar registo, login, catálogo, planos, checkout Sandbox, acesso, exame, cronómetro, submissão, nota, revisão, documentos e recuperação.
- **Critério de saída:** todos os fluxos críticos passam; defeitos têm correcção ou decisão registada.

### Etapa 6.2 — Segurança e privacidade
**Estado: POR FAZER**

- Rever regras Firebase, endpoints, autenticação, autorização por UID, validação de callbacks, segredos, dados pessoais e abuso.
- **Critério de saída:** testes de isolamento e abuso aprovados; nenhum segredo no repositório; riscos residuais documentados.

### Etapa 6.3 — Desempenho, acessibilidade e compatibilidade
**Estado: POR FAZER**

- Medir carregamento, imagens, documentos, cache, consumo de dados, ecrãs pequenos, teclado/foco e navegadores/dispositivos.
- **Critério de saída:** critérios de desempenho e acessibilidade definidos e verificados; regressões bloqueadoras corrigidas.

### Etapa 6.4 — Correcção e regressão
**Estado: POR FAZER**

- Corrigir problemas encontrados por prioridade; executar novamente testes relevantes e CI integral.
- **Critério de saída:** nenhuma falha crítica/alta aberta sem decisão expressa do proprietário.

---

# Fase 8 — Lançamento e acompanhamento

**Objectivo:** disponibilizar a Web e o APK de forma controlada e acompanhar a operação.

### Etapa 8.1 — Checklist final de lançamento
**Estado: POR FAZER**

- Confirmar as fases anteriores, CI, segurança técnica, documentação do projecto, domínio, backups e plano de rollback. Não acrescentar termos, suporte formal ou formalidades legais/operacionais como bloqueios fora do âmbito definido pelo proprietário.
- **Critério de saída:** checklist assinada/aprovada pelo proprietário; sem bloqueios críticos.

### Etapa 8.2 — Publicação controlada
**Estado: BLOQUEADO POR AUTORIZAÇÃO EXPRESSA**

- Publicar a versão aprovada directamente a partir da `main`, apenas depois da autorização expressa do proprietário. Não fazer merge, criar branches ou usar Preview.
- Publicar APK no canal de distribuição escolhido apenas após aprovação.
- **Critério de saída:** versão publicada, instalada e testada pelo proprietário.

### Etapa 8.3 — Monitorização pós-lançamento
**Estado: POR FAZER**

- Acompanhar erros, desempenho, pagamentos, autenticação, feedback e pedidos de suporte.
- Corrigir incidentes com tarefas identificadas e histórico actualizado.
- **Critério de saída:** rotina de monitorização e resposta operacional estabelecida.

---

## Próxima acção recomendada — sequência actual

1. **GER-039 / GER-049 — Android e validação final.** Guia PWABuilder e preparação de assetlinks alinhados com Render; falta APK assinado com Package ID `mz.estradajb.app`, SHA-256 pública do certificado e teste físico no Android. Não partilhar keystore/password.
2. **FE-018 / FIN-003 / PUB-003 / GER-051 — publicidade e navegação:** permanece adiada; só retomar por nova decisão do proprietário.

GER-048/ePay/Afiliados e DEF-008 têm a implementação técnica e os testes automatizados concluídos. Para pagamentos e levantamentos, permanecem validações reais do proprietário e credencial/API do fornecedor de payouts. Para DEF-008, permanecem aprovação jurídica/factos externos e validação visual global do proprietário. ARQ-001 está arquivada. Não reintroduzir a publicidade na sequência imediata sem autorização.

## Regra de manutenção deste plano

- Não adicionar novamente etapas concluídas.
- Ao concluir uma etapa, removê-la desta lista e acrescentar uma entrada ao `HISTORICO-DE-CONCLUSAO.md`.
- Se uma etapa for dividida, manter apenas os subpassos ainda pendentes.
- Se uma tarefa for bloqueada, indicar exactamente a dependência e quem pode desbloqueá-la.
- Não apagar os registos antigos: o plano diminui, o histórico permanente cresce.
- Este plano não substitui os IDs/reservas de `PENDENTE.md`; os dois devem ser actualizados de forma coerente.


### GER-035 — validação da primeira correcção (11-12-2026)

- A correcção de concorrência das leituras de subscrição foi validada no CI `Validar integração Firebase` run 48729771044 SUCCESS; deployment Production `dpl_He5DXXZn39xHtFHLerbbDtPGAYYs` READY no commit 33d5a870.
- A auditoria progressiva de navegação, redireccionamentos, autenticação, catálogo, exames, cache e feedback continua pendente; não existem logs runtime de produção no intervalo consultado de 50 minutos, pelo que ainda não há amostra para medir latência real.


### Adenda de execução — 2026-12-13

- GER-035: auditoria estrutural do carregamento reforçada; CI de catálogo, Firebase e acompanhamento SUCCESS no commit `a218246c`; Production READY. A tarefa fica pronta para validação real de leitura Firestore/acesso final e desempenho em dispositivo. Não foi alterado `app.js`, que permanece reservado.
- GER-023: cache e exclusões de segurança mantêm os testes automatizados aprovados; shell offline inclui `/splash.css`. Falta apenas a troca prática entre duas contas no mesmo navegador, após a aplicação completa e compilada.
- GER-037: corrigida a ordem de operações na transacção Firestore após erro observado em produção; teste simulado agora proíbe leituras depois de escritas. CI Firebase run `49065191153` SUCCESS e Production `dpl_2bKCbbqKreDNCHG1SXCqubpG4enT` READY. Falta a prova real entre dois telemóveis.
- As três tarefas permanecem EM VALIDAÇÃO. A sequência operacional GER-035 → GER-023 → GER-037 foi respeitada; o próximo passo é a validação do proprietário, não uma declaração prematura de conclusão.


### Etapa 3.3 — reforço de integridade ePay (2026-12-13)

- A auditoria detectou que eventos atrasados pending, failed ou cancelled podiam substituir o estado paid já confirmado na transacção, apesar de a subscrição permanecer activa. lib/epay.js passou a tratar paid como estado terminal: notificações não pagas posteriores são ignoradas; se a activação da subscrição ainda não tiver sido confirmada, um novo evento paid continua a poder repetir a activação.
- Criado scripts/testar-epay-estado-terminal.js, com simulação de Firestore, para cobrir os três estados atrasados após pagamento confirmado e o caso em que o pagamento está marcado como pago mas a activação ainda não foi concluída. O teste foi ligado a .github/workflows/validar-firebase.yml.
- Commit de correcção: 58873d3204043b16a2160c7299146576a47f1101; teste: c38a65272ce091f105babd813e1d89fa45e2afea; integração CI: d2a2aa0004d567f2bc6a545212cc40c4392fb26c. Validar integração Firebase run 49070468500 SUCCESS; Validar acompanhamento run 49070468446 SUCCESS.
- Não foram feitas chamadas externas à ePay nem pagamentos. Continua pendente a prova manual no Sandbox, que exige autorização específica.


### GER-037 — validação adicional de integridade do resultado (2026-12-13)

- A API de sincronização valida agora as contagens derivadas do array de respostas, a nota calculada por 0,8 valores por resposta certa (máximo 20) e a aprovação a partir de 18 valores. Dados inconsistentes são rejeitados antes da gravação.
- Testes negativos acrescentados em `scripts/testar-sync.js`; documentação actualizada em `docs/firebase/SINCRONIZACAO.md`. `Validar integração Firebase` run 49072484845 SUCCESS (inclui testes da API, ePay, Auth por telefone e emuladores Authentication/Firestore); `Validar acompanhamento` run 49072484897 SUCCESS; Pages build run 49072483852 SUCCESS.
- Commits de código/testes `5e22ed7` e `9460a2e`. A tarefa mantém-se EM VALIDAÇÃO até ao teste real entre dois telemóveis; não foi alterado `app.js` nem qualquer dado dos exames.


### FE-002 — navegação do resultado e revisão (2026-12-13)

- O proprietário confirmou em capturas de produção a luz vermelha na reprovação e a disposição aprovada: três botões na linha do resultado; na revisão, três botões na primeira linha e «Menu inicial» na linha inteira seguinte, com comandos repetidos no topo e no final.
- `scripts/testar-fluxo.js` agora protege também a disposição responsiva: grelha de três colunas até 600 px e último botão da revisão em toda a linha. `Validar exames` run 49072789132 SUCCESS. `Validar acompanhamento` run 49072868084 SUCCESS; `Validar integração Firebase` run 49072868108 SUCCESS; Pages run 49072866972 SUCCESS.
- Production deployment `dpl_2U7Wzin93UuJ9aSmTxHQTpjuyvyT` READY no commit `6632eabb0d89f9c65e3e4ea7adaad7b58bbd4ef8`. FE-002 mantém-se EM VALIDAÇÃO apenas para confirmação visual da luz verde de aprovação.


### GER-037 — idempotência de resultados reforçada (2026-12-13)

- A deduplicação por ID foi reforçada com hash SHA-256 do conteúdo. Retries exactos não alteram histórico/último resultado; colisões de ID com outro conteúdo ou exame são rejeitadas (409).
- Testes positivos/negativos em `scripts/testar-sync.js`; no commit `bba9123`, os testes de sincronização, API, ePay e configuração Firebase passaram. A execução completa dos emuladores e a publicação correspondente continuam a ser confirmadas.


### GER-037 — verificação defensiva do UID (2026-12-13)

- A leitura e escrita confirmam o UID interno dos documentos Firestore, não apenas o nome do documento. Dados com UID divergente não são expostos, sobrescritos ou apagados; o teste cobre histórico e progresso contaminados.
- `Validar integração Firebase` run `49077334439` SUCCESS, incluindo Authentication/Firestore nos emuladores; `Validar acompanhamento` run `49077334451` SUCCESS. Falta apenas a prova real com dois telemóveis.


## Adenda — aceitação das tarefas e foco final antes do APK (13/12/2026)

Por decisão expressa do proprietário, **GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043 ficam aceites como válidas/concluídas**. As verificações práticas que o proprietário pretende fazer ficam adiadas para depois da compilação do APK e deixam de ser bloqueios activos de implementação. Esta lista refere-se ao conjunto técnico/visual tratado nesta adenda; as tarefas de conteúdo que continuam em `data/exames/PENDENTE.md` mantêm os seus estados próprios. Esta decisão prevalece sobre os estados anteriores EM VALIDAÇÃO/EM CURSO descritos nas secções históricas deste plano.

As únicas pendências activas são:
1. Teste manual do fluxo Sandbox da ePay.
2. Teste manual específico de retry/idempotência no Sandbox, confirmando ausência de cobrança ou extensão duplicada.
3. **GER-039:** o proprietário gera/compila o APK e envia a SHA-256 do certificado; depois disso, a equipa gera/publica `assetlinks.json` e prossegue com a validação no dispositivo.

GER-047 não consta com esse identificador nos documentos actuais da `main`; não foi associado por suposição a DADOS-047 nem a qualquer outra tarefa.


## Adenda — prioridade única antes da validação no APK (13/12/2026)

A decisão mais recente do proprietário clarifica a sequência: **a única acção imediata do proprietário é compilar/gerar o APK instalável e enviar a SHA-256 do certificado (GER-039)**. Depois da instalação, fará as verificações práticas de GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043, além dos dois testes manuais ePay Sandbox (fluxo completo e retry/idempotência). Estas verificações ficam agrupadas para a fase pós-compilação e não são bloqueios a executar agora. Ao receber a SHA-256, a equipa gera/publica `assetlinks.json` e prossegue com a validação Android. Esta adenda substitui, quanto à sequência e ao momento de execução, as listas anteriores que apresentavam os testes manuais ePay como pendências imediatas.


## Regra operacional actualizada — Render (28/12/2026)

Alojamento, build, runtime, deploy, logs, métricas e variáveis de ambiente deste projecto são geridos exclusivamente no Render. Frontend `estrada-jb` e backend `estrada-jb-api`, ambos ligados à `main` com auto-deploy. Não usar Vercel como backup ou alternativa. Referências antigas são históricas.
