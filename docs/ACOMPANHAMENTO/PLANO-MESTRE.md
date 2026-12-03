# Plano mestre de execução — ESTRADA-JB

**Actualizado:** 2026-12-03  
**Branch de acompanhamento:** `feat/firebase-full-migration`  
**Fonte de verdade:** GitHub. Este plano é o roteiro transversal das oito fases; os ficheiros `PENDENTE.md` continuam a controlar reservas, IDs, ficheiros protegidos e critérios específicos de cada tarefa.

> **Regra principal:** este documento é uma lista viva do que ainda falta. Quando uma etapa estiver concluída **e validada**, ela sai daqui e entra em `HISTORICO-DE-CONCLUSAO.md`, com data, evidência e commit. O plano deve diminuir à medida que o projecto avança; não se mantém trabalho concluído como pendência.

## Como uma sessão nova deve retomar

1. Abrir o repositório e confirmar a branch `feat/firebase-full-migration` e o último commit directamente no GitHub.
2. Ler primeiro `INSTRUCOES.md`, depois `docs/ACOMPANHAMENTO/README.md`, este plano, `docs/ESTADO-ATUAL.md`, `PENDENTE.md`, `data/exames/PENDENTE.md` e o fim de `HISTORICO.md`. Ler também `REGRAS.md`, `docs/GUIA-PERGUNTAS.md` e `docs/firebase/README.md` quando o trabalho tocar nessas áreas.
3. Consultar o histórico deste acompanhamento para não repetir trabalho e confirmar os commits referidos.
4. Escolher apenas uma tarefa livre nos ficheiros `PENDENTE.md`. Respeitar reservas `EM CURSO`; tarefa parada há mais de 24 horas só pode ser assumida com autorização do proprietário.
5. Antes de editar, reservar a tarefa no GitHub e confirmar a reserva remotamente. Trabalhar em blocos pequenos, testar e publicar.
6. Ao terminar, confirmar CI/Preview/teste e, quando aplicável, obter a validação do proprietário. Só então retirar a etapa deste plano e do `PENDENTE.md`, registando-a no histórico permanente.
7. Actualizar também `docs/ESTADO-ATUAL.md` quando o estado operacional, os commits, os testes, o Preview ou os bloqueios mudarem.
8. Nunca fazer merge para `main`, publicar em produção, activar ePay Live ou publicar regras Firebase reais sem autorização expressa.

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
- O APK, a auditoria técnica global, a preparação comercial e o lançamento continuam como fases próprias, posteriores à conclusão dos conteúdos e funcionalidades.
- A prioridade do PDF — conteúdos, validações/documentação, consolidação Sandbox, APK, auditoria global, preparação comercial/lançamento — é compatível com este plano; a ordem imediata é concluir a reconciliação FE-001 e depois avançar nas validações e revisões da Fase 2.

# Fase 1 — Responsividade e experiência Web

**Objectivo:** entregar uma única versão Web que se adapte automaticamente ao tamanho e à orientação do ecrã.

> **Reconciliação com o PDF «ESTRADA-JB — Estado actual do projecto» (15 capturas, 03/12/2026):** a confirmação do proprietário cobre a observação da Web num telemóvel em vertical e horizontal. Não equivale, por si só, à matriz completa de larguras 320/360/390/600 px e à inspecção de todos os componentes enumerados na tarefa. A implementação e a adaptação horizontal estão documentadas; a conclusão formal continua condicionada à evidência de CI/Preview e à confirmação dos critérios detalhados. O selector manual de orientação permanece exclusivo da futura APK. O PDF é fonte complementar de contexto; os estados, reservas e critérios do GitHub prevalecem quando mais recentes ou específicos.

### Etapa 1.1 — Encerramento formal da FE-001
**Estado: EM VALIDAÇÃO DOCUMENTAL**

- Já confirmado pelo proprietário: visualização em telemóvel na vertical e na horizontal.
- A implementação responsiva está registada em `PENDENTE.md`: ecrãs estreitos, imagens flexíveis, tabelas com scroll interno, cartões de planos, alvos de toque, foco visível e disposição horizontal do exame com imagem.
- A verificação estática de `styles.css` passou: estrutura CSS equilibrada, viewport, foco visível, alvos de toque, breakpoints 600/360 px, imagens flexíveis, tabelas com scroll interno, orientação horizontal e redução de movimento confirmados. Nenhuma lacuna de CSS foi comprovada; não foi introduzida alteração visual desnecessária.
- Preview Vercel actual: **READY**, deployment `dpl_D6Vp1tRQyuWcW4xT6aQwvexLYkWH`, commit `a018a65bfe2e2f441bd18268250e9cc3b4701b8f`; alias estável `https://plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app`.
- CI Firebase no commit `a018a65b`: SUCCESS, run `47084092860`. O workflow `Validar exames` não foi executado por este commit documental; a última falha conhecida, run `46276241018`, foi executada sobre `origin/main` e falhou no fluxo de acesso ao Exame 42, assunto da FE-015, não numa regra CSS.
- **Única evidência ainda em falta:** inspecção visual/interactiva da matriz 320, 360, 390 e 600 px e dos componentes enumerados na auditoria (cabeçalho/menu, catálogo, pergunta com imagem, alternativas, conta, planos, PDFs, zoom, foco e ausência de scroll horizontal). A confirmação já existente em telemóvel vertical/horizontal não será repetida.
- **Como executar:** obter a confirmação visual da matriz em Preview; se não houver defeitos, retirar FE-001 de `PENDENTE.md` e registar a conclusão em `HISTORICO.md` e neste histórico de acompanhamento, no mesmo commit.
- **Critério de saída:** critérios documentados e confirmados, sem defeitos bloqueadores; FE-001 removida das pendências e conclusão registada.
- **Fora desta fase:** selector manual Automático/Vertical/Horizontal, reservado à futura APK.

---

# Fase 2 — Exames, perguntas, imagens e conteúdo pedagógico

**Objectivo:** tornar o catálogo de 51 exames coerente, juridicamente fundamentado, claro para o candidato e visualmente correcto.

### Etapa 2.1 — Validar a redistribuição das 1.275 perguntas (DADOS-084)
**Estado: EM VALIDAÇÃO DO PROPRIETÁRIO**

- A redistribuição determinística v2 está implementada: 51 × 25 = 1.275, com manifesto reversível, 806 perguntas com imagem e 469 sem imagem, quotas equilibradas e compatibilidade com tentativas antigas.
- CI registado como aprovado nos runs 46702621588 e 46702621658; o Preview READY registado no documento é o commit 11c7cb4. Consultar sempre o deployment mais recente antes de testar.
- **Como executar:** abrir o Preview actual; percorrer o catálogo e abrir exames de diferentes números, incluindo 1, 31 e 51; confirmar que cada exame tem 25 perguntas, que imagens pertencem à pergunta certa, que a ordem não muda durante uma tentativa, que reload/retoma preserva progresso e que uma nova tentativa gera nova ordem; testar submissão e revisão.
- **Critério de saída:** testes técnicos e validação visual/funcional do proprietário registados; actualizar estado e retirar DADOS-084 das pendências apenas quando todos os critérios estiverem cumpridos.

### Etapa 2.2 — Validar a integração de sinais oficiais (DADOS-082)
**Estado: EM VALIDAÇÃO DO PROPRIETÁRIO**

- Integração e CI foram concluídos para os Exames 39, 40, 41, 42 e 47; houve também quatro correcções pedagógicas confrontadas com o PDF oficial.
- **Como executar:** no Preview actual, abrir as perguntas afectadas, comparar sinal, enunciado e alternativas com o PDF oficial; verificar carregamento, nitidez, proporções e correspondência; não alterar perguntas fora do âmbito autorizado.
- **Critério de saída:** confirmação visual/funcional registada pelo proprietário e evidência remota actualizada.

### Etapa 2.3 — Resolver integração de sinais dos Exames 36, 37 e 39 (DADOS-080)
**Estado: EM CURSO — reserva ChatGPT-ESTRADA-6**

- A integração de 14 campos de imagem, três mapas e nove imagens foi portada para a branch; CI passou no registo anterior.
- **Como executar:** verificar novamente os ficheiros e o CI no HEAD actual; confirmar visualmente as imagens no Preview; esclarecer a correspondência de J109 na pergunta 11 do Exame 37 e G66 na pergunta 20; executar o auditor oficial do Exame 39; só depois encerrar.
- **Critério de saída:** correspondências oficiais confirmadas, auditoria oficial aprovada, imagens visíveis, mapa actualizado e confirmação funcional.
- Não assumir que a frase anterior do proprietário confirmou automaticamente as duas imagens.

### Etapa 2.4 — Concluir auditoria de sinais dos Exames 1–30 (DADOS-079)
**Estado: EM CURSO — reserva de outra sessão**

- **Como executar quando autorizado:** respeitar a reserva existente; verificar cada pergunta que depende de sinal isolado contra o PDF oficial; substituir apenas correspondências exactas; preservar fotografias, esquemas e placas compostas quando o contexto for essencial; actualizar mapas e validar caminhos.
- **Critério de saída:** cada sinal confirmado ou mantido com justificação; CI e auditoria aprovados.
- A reserva está antiga. Não assumir nem editar sem autorização expressa do proprietário.

### Etapa 2.5 — Rever qualidade e originalidade dos Exames 1–51
**Estado: POR FAZER / EM CURSO nas tarefas individuais**

- A estrutura de 51 exames × 25 perguntas está confirmada; isso não certifica a qualidade pedagógica nem a validade jurídica de todas as respostas.
- **Exames 1–30:** concluir a auditoria de sinais/imagens DADOS-079; resolver correspondências com o APK e duplicações; rever juridicamente as respostas ainda sem validação independente; confirmar integração e funcionamento das tarefas antigas ainda abertas.
- **Exames 31–51:** rever enunciados para situações reais do quotidiano, sem perguntas de memorização de artigos; fundamentar respostas no Código da Estrada de Moçambique; rever alternativas e explicações; eliminar perguntas repetidas ou demasiado semelhantes; confirmar imagens/sinais; executar auditor oficial de estilo e validador. O Exame 31 é exemplo explícito de conteúdo que não deve ser aprovado apenas por conter 25 perguntas.
- **Tarefas já identificadas no PDF, a reconciliar com os registos actuais sem duplicar IDs:** DADOS-034 (Exame 33), DADOS-066 (Exame 39), DADOS-067 a DADOS-078 (reformulações 40–51), DADOS-079 (sinais 1–30), DADOS-080 (sinais 36/37/39), DADOS-082 (sinais 39/40/41/42/47), DADOS-058 (duplicações 40–51) e DADOS-065 (Exame 38). Os estados detalhados e as reservas actuais em `data/exames/PENDENTE.md` prevalecem sobre a fotografia do PDF.
- **Como executar:** começar pela versão actual dos exames após DADOS-084; seguir `docs/GUIA-PERGUNTAS.md`; confirmar respostas no Código da Estrada e Regulamento de Sinais oficiais; executar `node scripts/validar-exames.js` e `node scripts/auditar-estilo.js N`; ler perguntas como candidato; actualizar mapa de rastreabilidade; comparar duplicações entre exames.
- **Atenção:** respeitar cada reserva em `data/exames/PENDENTE.md`. DADOS-034 e DADOS-079 estão reservadas a outras sessões; não assumir tarefas antigas sem autorização. Coordenar as sobreposições Exame 33/39 antes de fechar auditorias globais.
- **Critério de saída por exame:** 25 perguntas, quatro alternativas, uma resposta correcta fundamentada, explicações adequadas, imagens correctas, auditorias aprovadas, teste funcional e registo de conclusão.

### Etapa 2.6 — Resolver pendências antigas e duplicações
**Estado: POR FAZER / depende da reconciliação das tarefas existentes**

- Rever IDs e parciais de `data/exames/PENDENTE.md`, incluindo DADOS-001/002, DADOS-006, DADOS-034, DADOS-062, DADOS-066 a DADOS-079 e outras entradas ainda activas.
- Distinguir tarefas já incorporadas no código de tarefas realmente concluídas; comparar commits e ficheiros antes de alterar estados.
- Tratar sobreposições identificadas entre Exame 33 e Exame 39 apenas com coordenação das sessões que detêm as reservas.
- **Critério de saída:** cada ID tem estado verdadeiro; tarefas concluídas removidas e documentadas; tarefas não concluídas mantêm instruções claras e reserva válida.

### Etapa 2.7 — Validar planos, tentativas e fluxo completo de exame (FE-015)
**Estado: EM VALIDAÇÃO DO PROPRIETÁRIO**

- A implementação registada cobre Free 1–3, Básicos 1–25, Completos 1–51, compatibilidade legada e ordem aleatória por tentativa.
- **Como executar:** testar no Preview contas/planos Free, Básico e Completo; confirmar acesso ao Exame 25/26/51, retoma após reload, nova tentativa, revisão e preservação de respostas. Testar também o catálogo e a rota directa.
- **Alerta CI:** a execução `46276241018` no commit `17887fe40118e2ae3093832d347077fd32f09f3b` falhou em `scripts/testar-fluxo.js:276`: o teste esperava iniciar o Exame 42 após login, mas a aplicação devolveu o ecrã de exame bloqueado. A falha ainda não foi classificada como defeito de código ou de preparação do teste; investigar dentro da tarefa que detém os ficheiros de acesso/fluxo. Não alterar `app.js` enquanto a reserva FE-015 estiver activa.
- **Critério de saída:** validação visual/funcional do proprietário e CI actualizado, sem falhas relevantes por resolver.

### Etapa 2.8 — Concluir leitor interno dos Sinais (GER-031)
**Estado: EM VALIDAÇÃO DO PROPRIETÁRIO**

- O leitor foi alterado para apresentar páginas WebP carregadas progressivamente, mantendo download do PDF original.
- **Como executar:** no Preview, abrir Código da Estrada e Sinais no Android; percorrer páginas, testar voltar/avançar, zoom se disponível e download; confirmar que não fica em branco nem demora excessivamente.
- **Critério de saída:** confirmação do proprietário registada e testes de documentos aprovados.

---

# Fase 3 — Firebase, contas, dados e pagamentos

**Objectivo:** deixar autenticação e pagamentos tecnicamente preparados, seguros e testados, sem activar serviços reais sem autorização.

### Etapa 3.1 — Preservar e validar a base Firebase
**Estado: IMPLEMENTADA; validação operacional contínua**

- Firebase Authentication e perfil mínimo Firestore estão implementados; Google, email/palavra-passe e telefone/palavra-passe sem SMS foram testados conforme documentação.
- **Como executar:** antes de cada Preview, confirmar domínio estável autorizado em `docs/firebase/README.md`; testar registo/login/recuperação no ambiente permitido; não expor credenciais.
- **Critério de saída:** testes de autenticação e regras no Emulator aprovados e documentação alinhada.

### Etapa 3.2 — Decidir e implementar sincronização multi-dispositivo de tentativas
**Estado: POR FAZER**

- O estado de exame permanece local no browser; existe estrutura e regras preparadas, mas não existe endpoint Admin para sincronizar tentativas/resultados.
- **Como executar:** definir contrato de sincronização e conflitos; implementar endpoint seguro com Firebase Admin; limitar acesso por UID; testar isolamento, recuperação e concorrência; documentar retenção e falhas.
- **Critério de saída:** um utilizador consegue retomar o seu exame em outro dispositivo sem aceder aos dados de terceiros; testes de segurança e recuperação aprovados.

### Etapa 3.3 — Validar ePay Sandbox após reforço da idempotência
**Estado: IMPLEMENTADA; falta novo teste manual Sandbox**

- Backend, callback HMAC, associação ao UID e idempotência têm testes automatizados.
- **Como executar:** com autorização para um pagamento de teste, repetir o checkout após falha/retry e confirmar que não cria cobrança nem extensão duplicada; verificar activação do plano correcto.
- **Critério de saída:** prova manual Sandbox e logs sem exposição de segredos.

### Etapa 3.4 — Preparar activação real
**Estado: BLOQUEADO POR AUTORIZAÇÃO/REQUISITOS EXTERNOS**

- Confirmar requisitos comerciais, credenciais Live, callback, moeda, valores, reconciliação e procedimento de reembolso/apoio.
- Publicar regras Firestore reais apenas após revisão e autorização expressa.
- Activar ePay Live e testar dinheiro real apenas com autorização expressa.
- **Critério de saída:** checklist de produção aprovada pelo proprietário; nunca confundir Sandbox com Live.

---

# Fase 4 — Integração, GitHub e publicação Web

**Objectivo:** consolidar o trabalho da branch sem perder alterações e preparar a versão Web final.

### Etapa 4.1 — Reconciliar a branch de migração com main
**Estado: BLOQUEADO POR DIVERGÊNCIAS**

- PR #3 está aberta e em draft; a consulta de 2026-12-03 indicou `mergeable_state: dirty`, 939 commits e 361 ficheiros alterados. A branch de trabalho estava no commit `e6469b15`.
- **Como executar:** actualizar referências; comparar a branch e main; identificar conflitos por ficheiro e commits DADOS-083 ausentes; preservar trabalho de ambas as linhas; resolver em branch de trabalho sem force push; executar CI completo.
- **Critério de saída:** diff revisto, conflitos resolvidos, CI aprovado e PR pronta para revisão do proprietário.
- Não fazer merge nem alterar main sem autorização expressa.

### Etapa 4.2 — Actualizar documentação operacional
**Estado: POR FAZER / CONTÍNUO**

- Actualizar `docs/ESTADO-ATUAL.md`, `PENDENTE.md`, `data/exames/PENDENTE.md` e `HISTORICO.md` quando os factos mudarem.
- Actualizar este plano e o histórico de acompanhamento a cada etapa concluída.
- **Critério de saída:** documentos coerentes com o código, CI, Preview e reservas; nenhuma conclusão sem evidência.

### Etapa 4.3 — Preparar publicação Web
**Estado: BLOQUEADO ATÉ À INTEGRAÇÃO AUTORIZADA**

- Após revisão da PR, obter autorização para merge; verificar CI, domínio, Firebase Authorized domains e variáveis de ambiente de produção sem revelar valores.
- Publicar apenas depois de autorização explícita e checklist de rollback.
- **Critério de saída:** versão de produção acessível e validada pelo proprietário.

---

# Fase 5 — Aplicação Android (APK)

**Objectivo:** empacotar a versão Web estabilizada como aplicação Android instalável e testável.

### Etapa 5.1 — Definir a estratégia de empacotamento
**Estado: POR FAZER**

- Inspeccionar a arquitectura Web actual e escolher/confirmar a tecnologia Android adequada sem duplicar a lógica de exames.
- Documentar navegação, armazenamento local, permissões, conectividade e actualização.
- **Critério de saída:** decisão técnica documentada e aprovada antes de iniciar implementação de grande alcance.

### Etapa 5.2 — Implementar a experiência Android
**Estado: POR FAZER**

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

**Objectivo:** preparar a operação real, suporte e obrigações comerciais antes de cobrar utilizadores.

### Etapa 7.1 — Confirmar requisitos comerciais e legais
**Estado: POR FAZER**

- Verificar requisitos moçambicanos aplicáveis à actividade, pagamentos, facturação, dados pessoais, termos e política de privacidade.
- Confirmar requisitos directamente com entidades/fornecedores competentes; não presumir que a integração técnica substitui registo ou autorização comercial.
- **Critério de saída:** lista de requisitos, custos, documentos e responsáveis confirmada.

### Etapa 7.2 — Preparar suporte e operação
**Estado: POR FAZER**

- Definir contacto de suporte, tratamento de falhas de pagamento, reembolsos, recuperação de conta, reclamações e incidentes.
- Preparar instruções para utilizadores e administração.
- **Critério de saída:** procedimentos operacionais escritos e testados.

### Etapa 7.3 — Aprovar preços, planos e activação
**Estado: BLOQUEADO POR DECISÃO DO PROPRIETÁRIO**

- Preservar preços e regras actuais; qualquer alteração exige aprovação.
- Confirmar ePay Live, contas de recebimento e reconciliação antes da activação.
- **Critério de saída:** aprovação explícita e prova de configuração, sem segredos no GitHub.

---

# Fase 8 — Lançamento e acompanhamento

**Objectivo:** disponibilizar a Web e o APK de forma controlada e acompanhar a operação.

### Etapa 8.1 — Checklist final de lançamento
**Estado: POR FAZER**

- Confirmar Fases 1–7, CI, segurança, documentos, termos, suporte, domínio, backups e plano de rollback.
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

**FE-001 — validação visual final da matriz.** A implementação, a verificação estática e o Preview READY estão confirmados; a observação geral em telemóvel vertical/horizontal já foi validada pelo proprietário. Falta somente confirmar a matriz detalhada de larguras/componentes registada na auditoria. Não há alteração de CSS pendente sem defeito comprovado. Depois dessa confirmação, encerrar FE-001 nos registos e avançar para as validações da Fase 2, respeitando as reservas existentes.

## Regra de manutenção deste plano

- Não adicionar novamente etapas concluídas.
- Ao concluir uma etapa, removê-la desta lista e acrescentar uma entrada ao `HISTORICO-DE-CONCLUSAO.md`.
- Se uma etapa for dividida, manter apenas os subpassos ainda pendentes.
- Se uma tarefa for bloqueada, indicar exactamente a dependência e quem pode desbloqueá-la.
- Não apagar os registos antigos: o plano diminui, o histórico permanente cresce.
- Este plano não substitui os IDs/reservas de `PENDENTE.md`; os dois devem ser actualizados de forma coerente.
