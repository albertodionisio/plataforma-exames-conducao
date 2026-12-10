# Plano mestre de execução — ESTRADA-JB

> **ADENDA DO PROPRIETÁRIO — 10/12/2026 (preparação comercial)**
>
> - O proprietário confirmou que a preparação comercial/operacional adicional descrita como formalidades legais, facturação, termos, política de privacidade e procedimentos de suporte **não é necessária para este projecto**.
> - Não criar tarefas nem bloqueios para esses itens nas Fases 7 e 8. A preparação comercial considerada necessária pelo proprietário já foi realizada no âmbito do teste ePay Live, confirmação do recebimento, reposição do preço normal e validação visual da activação do plano.
> - Preservar a distinção entre o teste real de 1 MT concluído e a cobrança real de 50 MT, que não foi testada. Não repetir o teste de 1 MT.
>
> **ADENDA OPERACIONAL — 09/12/2026 (estado ePay Live e continuidade)**
>
> - GER-036: o proprietário confirmou uma compra ePay Live real de 1 MT, a venda foi aprovada no painel ePay, o líquido recebido indicado foi 0,92 MZN e o Semanal Básico activou os Exames 1–25.
> - O preço normal do Semanal Básico foi reposto para 50 MT em `config.js` e `lib/epay.js`; os testes exigem 50 MT. Deployment Production `dpl_HiU92hUZ7JNC5yGHhZ76kgakH3yM`, commit `99718bdb6053ecd308cde46aa74b21558ff81735`, está **READY**.
> - O primeiro CI do commit intermédio `fab9cb1` falhou porque o teste ainda esperava 1 MT. O script foi corrigido para exigir 50 MT no commit `ebe755a`; o workflow `Validar integração Firebase` no commit `99718bdb` terminou com **SUCCESS** (run `48254566881`).
> - **Preço ePay:** o proprietário confirmou visualmente em 09/12/2026 que o domínio oficial apresenta o Semanal Básico a 50 MT; esta validação está concluída. A cobrança real de 50 MT não foi testada.
> - **Próxima prioridade da Fase 2:** continuar a Tarefa 2.2 (reconciliação individual das tarefas antigas e do conteúdo), respeitando as reservas de `data/exames/PENDENTE.md`. A auditoria documental de 03/12 identificou divergências, mas não autorizou remover reservas nem fechar tarefas por inferência.
> - Em paralelo, manter GER-023 à espera da validação prática de alternância entre duas contas de teste no mesmo navegador. A integração final de sinais/imagens permanece adiada para o final da Fase 2.
> - A etapa 3.2 (sincronização multi-dispositivo de tentativas) continua por fazer e é a próxima etapa de programação da Fase 3, escolhida pelo proprietário em 06/12. APK e auditoria global continuam posteriores; a preparação comercial foi concluída em 10/12/2026 e o lançamento permanece sujeito à autorização expressa.
>

> **ADENDA DE EXPERIÊNCIA — 06/12/2026**
>
> - O proprietário definiu rapidez e flexibilidade como princípios transversais: navegação/redireccionamentos, autenticação, catálogo, exames, cache e feedback devem evitar esperas desnecessárias, mantendo segurança e consistência.
> - GER-035 criada para auditar e optimizar apenas gargalos comprovados, sem reabrir tarefas concluídas nem duplicar GER-023.
> - Primeira correcção na `main`: leituras concorrentes de subscrição passam a usar uma geração de pedido e validação do UID actual. Uma resposta Firestore antiga já não pode concluir prematuramente a validação de outra conta. Código: `3756a11`; teste aprovado: `5f6abce`. CI/deployment em validação.
>
> **ADENDA OPERACIONAL — 04/12/2026 (prevalece sobre instruções antigas abaixo)**
>
> - **Única linha de trabalho: `main`.** Não criar branches, PRs ou Preview, não fazer merge e não apagar branches sem autorização expressa. A produção Vercel é actualizada a partir da `main`.
> - A auditoria da lixeira foi complementada. A única branch antiga preservada é `feat/cache-dupla-estrada`; a comparação confirmou que a sua implementação é anterior e está superada pela GER-023/Vercel. Não há conteúdo necessário a integrar. PR #9 está fechada sem merge e não há PRs abertas.
> - **GER-023:** cache individual por UID, cache estática local e cache CDN Vercel implementadas na `main`. Teste de fluxo/cache no run `47337849437` SUCCESS e integração Firebase no run `47337850454` SUCCESS. Falta apenas o teste prático no mesmo navegador, alternando duas contas de teste.
> - **Conteúdo dos exames:** o proprietário confirmou em 04/12 que a ordem do catálogo está embaralhada como pretendido e que as situações dos Exames 31–51 já estão ilustradas correctamente. Não alterar a ordem nem reabrir essa validação.
> - **FE-001** (responsividade Web), **GER-031** (leitores internos) e **BE-001/BE-002** (base Firebase e integração ePay Sandbox) estão concluídas no âmbito registado. Regras Firestore reais continuam sem publicação e ePay Live continua desligado, por decisão de segurança/comercial.
> - **GER-025** (Google Login em Preview) está superada: não haverá novos Preview. Validar Google apenas no domínio de produção autorizado.
> - **Prioridade imediata (após FE-015/GER-034 concluídas em 05/12):** (1) reconciliação documental das tarefas antigas em `PENDENTE.md` e `data/exames/PENDENTE.md`, respeitando reservas; (2) validação prática GER-023 (alternância entre duas contas de teste no mesmo navegador); (3) integração final de sinais/imagens, adiada para o final da Fase 2; (4) concluir as validações ePay Sandbox; (5) APK e auditoria global; a preparação comercial foi entretanto concluída em 10/12/2026 e o lançamento continua sujeito à autorização expressa.
> - As etapas de APK, regras Firebase reais, ePay Live e lançamento comercial dependem de validação/decisão do proprietário; não as marcar como concluídas por estarem tecnicamente preparadas.


**Actualizado:** 2026-12-10  
**Branch de trabalho:** `main`  
**Fonte de verdade:** GitHub. Este plano é o roteiro transversal das oito fases; os ficheiros `PENDENTE.md` continuam a controlar reservas, IDs, ficheiros protegidos e critérios específicos de cada tarefa.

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

# Fase 1 — Responsividade e experiência Web

**Objectivo:** entregar uma única versão Web que se adapte automaticamente ao tamanho e à orientação do ecrã.

> **Reconciliação com o PDF «ESTRADA-JB — Estado actual do projecto» (15 capturas, 03/12/2026):** a confirmação do proprietário cobre a observação da Web num telemóvel em vertical e horizontal. Não equivale, por si só, à matriz completa de larguras 320/360/390/600 px e à inspecção de todos os componentes enumerados na tarefa. A implementação e a adaptação horizontal estão documentadas; a conclusão formal continua condicionada à evidência de CI/Preview e à confirmação dos critérios detalhados. O selector manual de orientação permanece exclusivo da futura APK. O PDF é fonte complementar de contexto; os estados, reservas e critérios do GitHub prevalecem quando mais recentes ou específicos.

# Fase 2 — Exames, perguntas, imagens e conteúdo pedagógico

**Objectivo:** assegurar que os 51 exames são correctos, coerentes, juridicamente fundamentados e integrados num fluxo de avaliação fiável.

## Autorização actual do proprietário — 03-12-2026

O proprietário definiu como trabalho imediato **duas tarefas**, nesta ordem:

1. Validação dos planos, tentativas e fluxo completo dos exames (FE-015).
2. Reconciliação das tarefas antigas de conteúdo.

A revisão pedagógica/jurídica geral e a auditoria global de duplicações dos 51 exames não são frentes activas nesta sequência; preservar apenas correcções e decisões já registadas, sem abrir uma nova revisão geral. A integração e redistribuição de sinais/imagens foi expressamente adiada para a parte final da Fase 2. Não executar agora DADOS-079, DADOS-080 ou DADOS-082, nem alterar campos de imagem/sinal durante estas duas tarefas. A redistribuição global das 1.275 perguntas (DADOS-084) já está implementada e não deve ser confundida com a integração de sinais.

## Tarefa 2.1 — Revisão pedagógica, jurídica e de duplicação dos 51 exames

**Estado: EM CURSO — revisão integral por lotes.**

- Rever enunciado, competência avaliada, alternativas, chave correcta e explicação das 1.275 perguntas; confrontar as respostas legais com o Código da Estrada e os regulamentos aplicáveis.
- As perguntas devem apresentar situações claras do quotidiano; as explicações ensinam o que fazer e porquê, sem artigos no texto apresentado ao candidato. A fundamentação legal fica nos mapas de rastreabilidade.
- Distinguir duplicação exacta, repetição semântica da mesma competência e falsos positivos por pontuação, acentuação, imagens ou sinais diferentes. Não tratar os candidatos do auditor como duplicações confirmadas.
- **Concluídas nesta sessão:** DADOS-069 (Exame 42), DADOS-070 (Exame 43) e DADOS-074 (Exame 47). Os três exames foram reformulados, os mapas actualizados e as validações do CI passaram. O Exame 5 (DADOS-006) também recebeu revisão pedagógica/jurídica e passou no auditor, mas permanece aberto porque a Q13 não identifica a categoria de carta na origem APK; não inferir a categoria sem decisão do proprietário. O Exame 2 (DADOS-001) recebeu revisão de Q1, Q4 e Q11 e passou no auditor; permanece aberto para classificação de duplicações com E3/E4 e para confirmar, no final dos sinais, a distinção visual G13/«parque de estacionamento para táxis» na Q13. O Exame 25 (DADOS-026) recebeu revisão de 23 perguntas; Q3 (marca longitudinal) e Q13 (categoria da carta omitida no APK) permanecem pendentes. E25Q20 foi reformulada para testar a cedência de passagem a peões que já iniciaram a travessia numa mudança à direita (art. 39.º, n.º 1, al. f), mantendo a imagem. O Exame 10 (DADOS-011) recebeu revisão pedagógica/jurídica, distribuição A=6/B=6/C=6/D=7 e auditor de estilo limpo; a Q21 aguarda confirmação visual da marca na imagem. CI `Validar exames` run `47111948567` terminou com SUCCESS após as alterações aos Exames 13, 14, 25 e 32, incluindo a etapa legada de pacote Netlify.
- **DADOS-086 — Exames 1–30:** a primeira passagem aos 17 grupos de maior confiança identificou 14 grupos de duplicação, 2 falsos positivos e a questão juridicamente defeituosa E23Q3, já corrigida. Foram corrigidos quatro grupos da primeira passagem (prevenção de acidentes, seguro obrigatório, transporte de crianças com menos de 3 anos e transporte de crianças de 6 anos). Foram também diferenciados três pares exactos adicionais identificados na leitura dos ficheiros: E10Q19/E20Q1, E18Q11/E19Q25 e E19Q16/E25Q6; assim, sete grupos estão resolvidos e dez dos 14 grupos da primeira passagem aguardam reformulação. O CI mais recente, run `47111948567`, detectou 80 candidatos semânticos ainda por classificar nos Exames 1–30, zero perguntas integralmente iguais e um único par cruzado E12Q13/E48Q8, classificado como falso positivo por testar distâncias legais diferentes. As reformulações recentes de E13Q3, E13Q14, E14Q11, E14Q19, E25Q20 e E32Q20 já não surgem como candidatos cruzados.
- **Restante trabalho:** classificar os 80 candidatos; resolver os grupos confirmados restantes; rever juridicamente as respostas dos exames ainda não auditados; esclarecer a divergência normativa da E13Q23 e o enunciado incompleto E14Q5; actualizar mapas e relatório a cada lote.
- Não alterar imagens/sinais nesta tarefa. Preservar a rastreabilidade ao APK nos Exames 1–30 e a identidade das perguntas.


**Actualização DADOS-086 — 09-12-2026:** dezassete grupos de duplicação confirmada já foram corrigidos. O grupo E3Q24/E22Q16/E30Q16 permanece pendente porque as três imagens representam a mesma situação do agente regulador e não sustentam diferenciação segura sem alteração de imagens. O grupo E19Q2/E19Q20/E20Q16 foi corrigido, preservando as imagens: E19Q2 mantém a identificação do sinal A19; E20Q16 avalia a reacção segura ao congestionamento (art. 29.º, n.º 1); E19Q20 avalia a distância de segurança na fila (art. 20.º, n.º 1). O grupo E13Q4/E29Q22 também foi corrigido, preservando as imagens: E13Q4 mantém a identificação do sinal A69; E29Q22 avalia a aproximação prudente e a preparação para parar perante a cancela. O grupo E18Q3/E19Q17 também foi corrigido: E18Q3 mantém a identificação do sinal E37; E19Q17 avalia a aplicação do limite, distinguindo peso bruto total e peso por eixo múltiplo (art. 57.º e Decreto 44/2017, Anexo I, alínea g.). O grupo E14Q16/E26Q22 também foi corrigido: E14Q16 mantém a identificação da baia indicadora de direcção à direita; E26Q22 avalia a aplicação da orientação, passando pelo lado direito do obstáculo. O grupo E15Q10/E17Q15/E20Q2 também foi corrigido: E15Q10 mantém a regra do lado/retaguarda; E17Q15 avalia o posicionamento do veículo (art. 56.º, n.º 4); E20Q2 avalia a exigência de veículo parado (art. 54.º, n.º 1). O grupo E11Q11/E23Q17 também foi corrigido: E11Q11 mantém a regra geral de não prejudicar o trânsito (art. 47.º, n.º 1); E23Q17 avalia os locais em que a inversão é proibida (art. 47.º, n.º 2). O grupo E17Q10/E21Q8 também foi corrigido: E17Q10 mantém os efeitos da fadiga; E21Q8 avalia a resposta segura perante sinais de cansaço, parando em local seguro para descansar. O grupo E3Q20/E19Q8 também foi corrigido: E3Q20 mantém o modo de execução da marcha-atrás; E19Q8 avalia que a manobra só é permitida como auxiliar ou de recurso (art. 48.º, n.º 2). O grupo E18Q16/E23Q1 também foi corrigido: E18Q16 mantém a identificação do A1 como sinal temporário de perigo; E23Q1 avalia a conduta prudente perante trabalhos na estrada. O grupo E3Q11/E22Q7 também foi corrigido: E22Q7 mantém a regra da categoria B com reboque até 750 kg; E3Q11 avalia os limites aplicáveis quando o reboque excede 750 kg (art. 127.º, n.º 1). O grupo E1Q21/E14Q12 também foi corrigido: E1Q21 mantém a identificação do E47; E14Q12 avalia a aplicação da proibição a um automóvel ligeiro. O grupo E1Q4/E9Q25 também foi corrigido: E1Q4 mantém a identificação do G11; E9Q25 avalia a aplicação da reserva a um veículo pesado de mercadorias. O grupo E20Q24/E28Q25 também foi corrigido: E20Q24 mantém a regra completa do art. 49.º, n.º 3; E28Q25 avalia a condição subsidiária junto à margem esquerda. O inventário expandido conta 38 relações de duplicação em 28 grupos e 34 distinções/falsos positivos; 17 grupos foram corrigidos e 11 continuam por corrigir ou justificar. A etapa 4 foi validada após o grupo 28: Validar exames run 48307265090 e Validar integração Firebase run 48307265137 terminaram SUCCESS; GitHub Pages build run 48307262816 terminou SUCCESS. DADOS-086 permanece EM CURSO, com 11 grupos por corrigir ou justificar.

## Tarefa 2.2 — Reconciliação das tarefas antigas e do conteúdo

**Estado: AUDITORIA DOCUMENTAL REALIZADA; actualização individual de entradas pendente quando as reservas forem libertadas.**

- Relatório desta passagem: `docs/ACOMPANHAMENTO/RECONCILIACAO-TAREFAS-ANTIGAS.md`.
- Foram identificadas notas superadas (mapas/scripts já presentes), dúvidas específicas ainda abertas, referências contraditórias e tarefas adiadas/reservadas. Não foram alterados dados dos exames.
- A limpeza de cada entrada em `data/exames/PENDENTE.md` deve respeitar as reservas activas; não remover tarefas nem reservas por inferência.

- Comparar cada entrada de data/exames/PENDENTE.md, PENDENTE.md e HISTORICO.md com os ficheiros reais, mapas, carregamento em index.html, imagens existentes, CI e estado actual da tarefa.
- Classificar cada tarefa antiga como concluída, parcialmente concluída, obsoleta/duplicada, ainda necessária ou reservada a outra sessão. Corrigir estados e instruções desactualizados; retirar de PENDENTE apenas tarefas comprovadamente concluídas e registar o fecho em HISTORICO.
- Não apagar reservas válidas nem declarar imagens visualmente confirmadas apenas porque o caminho existe no código.
- DADOS-069, DADOS-070 e DADOS-074 já foram removidas de PENDENTE e registadas em HISTORICO após CI aprovado. O mapa de rastreabilidade do Exame 1 foi criado; o inventário passou a 51/51 mapas, com 13 imagens ainda sem associação no código e Q7 a aguardar confirmação exacta da marca de lomba. DADOS-001 (E2), DADOS-002 (E3), DADOS-006 (E5), DADOS-009 (E8), DADOS-012 (E11) e DADOS-017/018 (E16/17) foram reconciliadas quanto à presença de ficheiros, mapas, imagens e scripts; permanecem abertas para revisão pedagógica/jurídica, duplicações e/ou lacunas reais. DADOS-026 (E25) foi reconciliada: 25 imagens já estão associadas e carregadas no catálogo; Q3 e Q13 continuam por validar, e Q20 foi reformulada. DADOS-014/015 (E13/E14) permanecem em revisão parcial; E13Q23 está juridicamente esclarecida pela regra geral e excepção do transporte infantil, enquanto E14Q5 continua com enunciado incompleto na origem. DADOS-079/080/082 continuam adiadas para o final da fase.
- DADOS-079, DADOS-080 e DADOS-082 permanecem adiadas para o final da Fase 2, por decisão do proprietário.

## Tarefa 2.3 — Validação dos planos, tentativas e fluxo completo dos exames (FE-015 / GER-034)

**Estado: CONCLUÍDA E VALIDADA EM 2026-12-05.** Registo e evidências em HISTORICO-DE-CONCLUSAO.md e HISTORICO.md. Esta tarefa foi retirada do plano activo.

## Parte final da Fase 2 — Integração e redistribuição de sinais

**Estado: ADIADA, por decisão do proprietário em 03-12-2026.**

- Retomar apenas depois de concluídas as três tarefas acima.
- Abrange DADOS-079 (sinais dos Exames 1–30), DADOS-080 (Exames 36/37/39) e DADOS-082 (Exames 39/40/41/42/47), respeitando reservas, mapas, correspondência exacta com o PDF oficial e validação visual.
- Não confundir esta etapa com DADOS-084: a redistribuição global das 1.275 perguntas já está implementada e validada por CI.

# Fase 3 — Firebase, contas, dados e pagamentos

**Objectivo:** deixar autenticação e pagamentos tecnicamente preparados, seguros e testados, sem activar serviços reais sem autorização.

### Etapa 3.1 — Preservar e validar a base Firebase
**Estado: IMPLEMENTADA; validação operacional contínua**

- Firebase Authentication e perfil mínimo Firestore estão implementados; Google, email/palavra-passe e telefone/palavra-passe sem SMS foram testados conforme documentação.
- **Actualização 06/12/2026:** login Google confirmado pelo proprietário no Chrome Android (botão oficial Google Identity Services, commit `ddc0566`; correcções de acabamento `19ac480`). Regras Firestore reais confirmadas pelo proprietário na consola Firebase: o texto publicado é idêntico a `firestore.rules` da `main` (86 linhas).
- **Como executar:** antes de cada Preview, confirmar domínio estável autorizado em `docs/firebase/README.md`; testar registo/login/recuperação no ambiente permitido; não expor credenciais.
- **Critério de saída:** testes de autenticação e regras no Emulator aprovados e documentação alinhada.

### Etapa 3.2 — Decidir e implementar sincronização multi-dispositivo de tentativas
**Estado: IMPLEMENTADA NA `main` (GER-037); falta validação real com dois telemóveis**

- Implementada em 09/12/2026: `/api/sync/state`, cliente em `app.js`, testes e `docs/firebase/SINCRONIZACAO.md`. Contrato: por UID, ganha o mais recente.
- O estado de exame permanece local no browser; existe estrutura e regras preparadas, mas não existe endpoint Admin para sincronizar tentativas/resultados.
- **Como executar:** definir contrato de sincronização e conflitos; implementar endpoint seguro com Firebase Admin; limitar acesso por UID; testar isolamento, recuperação e concorrência; documentar retenção e falhas.
- **Critério de saída:** um utilizador consegue retomar o seu exame em outro dispositivo sem aceder aos dados de terceiros; testes de segurança e recuperação aprovados.

### Etapa 3.3 — Validar ePay Sandbox após reforço da idempotência
**Estado: IMPLEMENTADA; falta novo teste manual Sandbox**

- Backend, callback HMAC, associação ao UID e idempotência têm testes automatizados.
- **Actualização 06/12/2026:** o proprietário comprovou visualmente um pagamento de teste de ponta a ponta no Sandbox e o acesso ao plano Completo (51 exames). Falta apenas a prova de repetição/retry sem cobrança nem extensão duplicada, com logs sem segredos. As chaves de teste já estão colocadas em Production no Vercel; para o Live só se trocam os valores.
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

**Objectivo:** manter uma única versão válida, consolidada directamente na `main`, e garantir que cada alteração aprovada chega à produção Vercel.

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

- Cada commit aprovado na `main` desencadeia o deployment de produção Vercel.
- Confirmar sempre que o deployment correspondente ao commit fica READY e que os domínios Firebase Authentication autorizados continuam correctos.
- Testar os fluxos críticos no domínio de produção, sem criar Preview.
- **Critério de saída:** a versão da `main` está READY em produção e os fluxos críticos foram validados pelo proprietário.

---

# Fase 5 — Aplicação Android (APK)

**Objectivo:** empacotar a versão Web estabilizada como aplicação Android instalável e testável.

### Etapa 5.1 — Definir a estratégia de empacotamento
**Estado: CONCLUÍDA em 2026-12-09 (GER-038); decisões em `docs/android/ESTRATEGIA-EMPACOTAMENTO.md`**

- Inspeccionar a arquitectura Web actual e escolher/confirmar a tecnologia Android adequada sem duplicar a lógica de exames.
- Documentar navegação, armazenamento local, permissões, conectividade e actualização.
- **Critério de saída:** decisão técnica documentada e aprovada antes de iniciar implementação de grande alcance.

### Etapa 5.2 — Implementar a experiência Android
**Estado: EM CURSO (GER-039) — manifesto pronto; falta gerar o APK, assetlinks e orientação**

- Criar pacote Android com identidade ESTRADA-JB, ícone, ecrã inicial e navegação adequados.
- Implementar selector de orientação Automático/Vertical/Horizontal, guardando preferência, conforme melhoria futura já decidida.
- Garantir abertura de documentos, imagens, autenticação e checkout compatíveis com Android.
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

# Fase 7 — Preparação comercial e operacional

**Estado: CONCLUÍDA NO ÂMBITO DEFINIDO PELO PROPRIETÁRIO (10/12/2026).**

- O proprietário confirmou que não são necessárias tarefas adicionais de formalidades legais e operacionais para este projecto, incluindo levantamento de registo comercial, facturação, termos de utilização, política de privacidade ou procedimentos formais de suporte.
- A preparação comercial necessária foi realizada: teste real ePay Live de 1 MT via M-Pesa, confirmação da venda no painel ePay, confirmação do valor líquido recebido, activação do Semanal Básico e reposição/validação visual do preço normal de 50 MT.
- Não criar pendências para os itens dispensados pelo proprietário. Esta decisão não equivale a uma declaração geral sobre obrigações legais externas; apenas define o âmbito deste projecto conforme a decisão do proprietário.
- **Limite de evidência:** a cobrança real de 50 MT não foi testada. O teste de 1 MT já foi concluído e não deve ser repetido.

---

# Fase 8 — Lançamento e acompanhamento

**Objectivo:** disponibilizar a Web e o APK de forma controlada e acompanhar a operação.

### Etapa 8.1 — Checklist final de lançamento
**Estado: POR FAZER**

- Confirmar Fases 1–7, CI, segurança técnica, documentação do projecto, domínio, backups e plano de rollback. A Fase 7 está concluída no âmbito definido pelo proprietário; não acrescentar termos, suporte formal ou formalidades legais como bloqueios.
- **Critério de saída:** checklist assinada/aprovada pelo proprietário; sem bloqueios críticos.

### Etapa 8.2 — Publicação controlada
**Estado: BLOQUEADO POR AUTORIZAÇÃO EXPRESSA**

- Fazer merge e deploy de produção apenas depois da autorização do proprietário.
- Publicar APK no canal de distribuição escolhido apenas após aprovação.
- **Critério de saída:** versão publicada, instalada e testada pelo proprietário.

### Etapa 8.3 — Monitorização pós-lançamento
**Estado: POR FAZER**

- Acompanhar erros, desempenho, pagamentos, autenticação, feedback e pedidos de suporte.
- Corrigir incidentes com tarefas identificadas e histórico actualizado.
- **Critério de saída:** rotina de monitorização e resposta operacional estabelecida.

---

## Próxima acção recomendada

**Fase 2 — continuar a Tarefa 2.2: reconciliação individual das tarefas antigas e do conteúdo**, respeitando as reservas em `data/exames/PENDENTE.md`. A auditoria documental já foi realizada, mas as entradas só devem ser corrigidas/retiradas quando a evidência individual permitir e a reserva estiver libertada ou o proprietário autorizar. A Tarefa 2.3 (FE-015 / GER-034) está concluída e validada em 05/12. A revisão pedagógica/jurídica e de duplicações mantém apenas as lacunas específicas já registadas, sem reabrir uma auditoria geral não autorizada. A integração/redistribuição final de sinais e imagens continua para o final da Fase 2.

**Em paralelo:** executar a validação prática GER-023 (alternar duas contas de teste no mesmo navegador). Para programação na Fase 3, a próxima etapa escolhida é a 3.2 — sincronização multi-dispositivo das tentativas. O teste real ePay Live de 1 MT foi concluído; o preço normal de 50 MT está publicado em Production e foi confirmado visualmente pelo proprietário. O CI ePay no commit `99718bdb` terminou com SUCCESS.

## Regra de manutenção deste plano

- Não adicionar novamente etapas concluídas.
- Ao concluir uma etapa, removê-la desta lista e acrescentar uma entrada ao `HISTORICO-DE-CONCLUSAO.md`.
- Se uma etapa for dividida, manter apenas os subpassos ainda pendentes.
- Se uma tarefa for bloqueada, indicar exactamente a dependência e quem pode desbloqueá-la.
- Não apagar os registos antigos: o plano diminui, o histórico permanente cresce.
- Este plano não substitui os IDs/reservas de `PENDENTE.md`; os dois devem ser actualizados de forma coerente.
