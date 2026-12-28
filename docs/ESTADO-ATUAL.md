## Estado geral verificado — 28/12/2026, 14:06 UTC

**Retrato datado da consulta.** Na próxima sessão, voltar a consultar GitHub, workflows e Render antes de apresentar o estado como actual.

### Situação geral
- O índice automático, gerado em 28/12/2026, contabiliza **38 tarefas nas pendências** e mostra as Fases 2, 3, 4, 5, 6 e 8 activas; Fases 1 e 7 concluídas.
- A prioridade indicada pelo plano é resolver os bloqueios individuais da Fase 2. DADOS-001 a DADOS-031 e DADOS-034/039 aparecem EM VALIDAÇÃO; DADOS-079/080/082 têm estados específicos de adiamento/implementação no registo de exames. EM VALIDAÇÃO não significa falha nem conclusão.
- O Quiz de Sinais: revisão semântica/visual das 417 perguntas e integração principal estão documentadas como concluídas; consultar o PENDENTE próprio para trabalho residual.
- O projecto ainda **não está declarado concluído nem pronto para lançamento**. Permanecem tarefas de conteúdo, produto/infraestrutura, painel/financeiro, definições/publicidade, validações reais e preparação Android.

### Pendências gerais visíveis
- FE-018 / FIN-003 / PUB-003 / GER-051 — publicidade e navegação: ADIADAS por decisão do proprietário até concluir DEF-008; preservar implementação e testes existentes.
- ARQ-001 — arquitectura/Central Financeira: implementação e validações automáticas concluídas; retirada da sequência de frentes activas. A validação operacional do proprietário fica identificada no lote final. Não activar PawaPay nem alterar credenciais sem autorização.
- DEF-008 — prioridade activa: auditoria funcional de Definições/Ajuda/Planos/Termos/Privacidade; a página Definições consulta agora a subscrição real do UID autenticado (plano, datas e carência); reforçados feedback com espera de autenticação, bloqueio de duplo envio e estado de carregamento, tema escuro dos campos e OAuth alinhado com Render. Nova suite de interacções criada; CI e deployment deste commit ainda por confirmar. Factos/aprovação jurídica ficam como dependências externas; inventário publicitário permanece documental.
- BE-003 / FE-016 — afiliados: motor, ledger, UI e integrações implementados/publicados em etapas; validação autenticada/comercial real permanece separada. Não efectuar levantamentos.
- GER-039 — Android TWA: aguarda o proprietário gerar o APK e fornecer SHA-256 do certificado; depois pode ser gerado/publicado o assetlinks. Não partilhar keystore/password.
- GER-048 / FIN-008 / GER-050 — painel administrativo ePay/receitas: implementação, dashboards e testes existentes; faltam validações autenticadas com dados ePay reais e etapas visuais/dados dependentes de fonte real.
- FIN-003 — dashboard AdCash: implementação parcial documentada; confirmar token/configuração e respostas reais da Reporting API. Não assumir métricas/receita activas.
- PUB-003 — quadros/identificação dos espaços publicitários: código e testes documentados; validação visual e criativos reais dependem da integração confirmada.
- GER-049 — resiliência Firebase Android: implementação na main; falta prova no Android instalado.
- FE-017 / GER-051 — banners: implementação na main e testes documentados; revisão visual final permanece no lote global.
- Exames e Quiz de Sinais — retirados da sequência geral de encerramento. O trabalho substancial de conteúdo, imagens, distribuição e integração já foi executado e tem validações automatizadas registadas. Eventuais verificações residuais ficam exclusivamente nos registos especializados; não constituem uma frente geral nem devem atrasar as cinco frentes executivas.
- Quiz: ver original/extraido/quizz/PENDENTE.md; não reabrir etapas marcadas concluídas sem evidência concreta.

### Publicação Render — consulta efectuada
- Frontend estrada-jb (srv-dcj9geugekts7396us5g): deployment dep-dcp6ou03o20c739t8dj0, commit 8757db886057f77c0fea24dd2b74fccaa47a42a8, **LIVE**.
- Backend estrada-jb-api (srv-dcj9k26gekts7397af4g): deployment dep-dcp6ou14ejuc73c8ucag, mesmo commit 8757db886057f77c0fea24dd2b74fccaa47a42a8, **LIVE**.
- URLs: https://estrada-jb.onrender.com e https://estrada-jb-api.onrender.com.
- Isto confirma deployment, não valida login autenticado, ePay live, transferências, anúncios reais ou experiência visual.

### GitHub Actions — consulta ao commit 8757db8
- Validar acompanhamento run 52311102546: **SUCCESS**.
- Validar integração Firebase run 52311102792: **IN_PROGRESS** no momento da consulta; não declarar CI integral concluído até confirmar resultado final.
- Workflows históricos SUCCESS não substituem o resultado do commit actual.

### Critério para declarar projecto terminado
Só declarar concluído quando os exames e conteúdos obrigatórios estiverem fechados; funcionalidades acordadas implementadas e integradas; CI/regressão relevantes aprovados; autenticação, pagamentos, afiliados e relatórios externos validados de forma segura com dados reais quando autorizados; publicidade correctamente identificada; documentação legal aprovada; Android/TWA e associação digital prontos; auditoria global e testes em dispositivos concluídos; e proprietário confirmar o lançamento. Dependências externas devem ficar listadas, nunca escondidas ou simuladas.

---

## Correcção de continuidade e publicação — 28/12/2026

- A memória consolidada do projecto está agora em `docs/MEMORIA-PROJETO.md`; todas as sessões devem lê-la conforme a regra adicionada a `INSTRUCOES.md`.
- Para FE-018, a confirmação Render mais recente disponível nesta consolidação é deployment `dep-dcp6mi02206s73bmlhsg`, commit `cb76ebfc77c19c9928f84a78cbb969f9cd1c5c62`, estado LIVE. Esta referência corrige a nota anterior desta secção que apontava para o deployment intermédio `dep-dcp07i6u5ums7383qurg` / commit `c882f2b`.
- A publicação confirma que o código foi entregue ao frontend; não confirma a percepção visual final da transição, a autenticação real, pagamentos reais ou entrega de anúncios AdCash.
- A memória central é um resumo navegável. As tarefas abertas/reservadas e os seus estados continuam a ser determinados pela versão actual dos ficheiros `PENDENTE.md`; não se deve copiar estados antigos da memória como se fossem actuais.

---

## Adenda — FE-018: transição global e montagem coordenada de anúncios (28/12/2026)

- `app.js` mantém o encaminhamento das rotas, agora separado entre `renderizarRota()` e o coordenador global `rota()`. A navegação renderiza imediatamente a rota de destino, sem temporizador de saída, barra de progresso ou estado de espera. Apenas após a renderização aplica um fade discreto de 140 ms; a primeira renderização é imediata e `prefers-reduced-motion` elimina a animação.
- Não é activado um estado visual de espera durante a navegação. O conteúdo da página é renderizado imediatamente e os anúncios são inicializados em paralelo, sem bloquear a mudança de rota.
- A montagem AdCash é centralizada no final de cada rota. Um `MutationObserver` observa o conteúdo de `#app` e monta slots adicionados por componentes assíncronos. Mantêm-se o carregamento único da biblioteca (`libraryPromise`) e a guarda `data-adcashStarted` por elemento, sem alterar zonas, formatos ou elegibilidade.
- Teste novo `scripts/testar-transicao-navegacao.js`, ligado a `scripts/testar-adcash-placements.js`. No workflow «Validar integração Firebase» run [52240990224](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52240990224), passaram a sintaxe de `app.js`, o teste de transição/montagem, as 15 posições AdCash, os testes financeiros/afiliados e os emuladores Authentication/Firestore. Resultado do workflow: SUCCESS. Correcção posterior da transição: commits `19cd218e35931cbfda4f07799717edf6b3051e8e` (`app.js`) e `cd4bd45dd61f17c6807b014e873c3f897539b6c1` (teste); o check Vercel deste último commit estava pendente na última consulta.
- Render Static Site `estrada-jb`: deployment `dep-dcp07i6u5ums7383qurg`, commit `c882f2b0dbf4638a85d232b5da47179392c13a27`, estado LIVE. O deployment confirma publicação do código, não a entrega de criativos reais; a visibilidade/impressões AdCash continuam por confirmar.
- O workflow «Validar acompanhamento» run `52240990194` ainda estava pendente na última consulta.

---

## Adenda — migração operacional para Render (25/12/2026)

- Frontend Render `https://estrada-jb.onrender.com` e backend Render `https://estrada-jb-api.onrender.com` estão ligados ao repositório `albertodionisio/plataforma-exames-conducao`, branch `main`, com auto-deploy por commit.
- Ambos os serviços foram confirmados LIVE no commit `67283f5eb0caa70ab632360323c498b3c287314e`: frontend `dep-dcn0a5h42hec73bk6210`; backend `dep-dcn0a5h42hec73bk6270`.
- `server.js` encaminha os 17 módulos existentes em `api/`. O workflow HTTP verifica `/healthz`, a recusa de pedidos anónimos nas APIs protegidas e o CORS: origens canónicas Render e Vercel aceites; origem não autorizada rejeitada.
- CI: `Validar router Render` run 51735314338 SUCCESS; `Validar acompanhamento` run 51735314340 SUCCESS. `Validar integração Firebase` run 51735136535 SUCCESS no commit 28c2483, incluindo os testes de dashboards, ePay, afiliados e emuladores.
- Os testes HTTP de rotas protegidas não substituem sessão real. Continuam por validar login real no domínio Render, operações administrativas autenticadas, pagamentos/callbacks Live, fluxos reais de afiliados e anúncios servidos.
- As variáveis `EPAY_SECRET_KEY`, `EPAY_WEBHOOK_SECRET`, `PHONE_AUTH_PEPPER` e `ADCASH_REPORTING_API_TOKEN` não aparecem na lista de variáveis directas do serviço Render consultada. A listagem não inclui variáveis herdadas de grupos de ambiente ligados; confirmar no painel Render antes de as considerar em falta. Não copiar segredos para o chat nem alterar credenciais Live sem rotação coordenada.
- O backend foi criado manualmente no Render e está ligado à `main`; `render.yaml` continua a declarar apenas o frontend estático. A sincronização declarativa do backend fica separada para evitar criar um serviço duplicado.

---

## Adenda — sistema de afiliados BE-003 / FE-016 (24/12/2026)

- Reservadas na `main` as tarefas BE-003 (backend/ledger/ePay) e FE-016 (registo, painel e gestão de levantamentos). A implementação está em curso; não marcar concluída antes da validação integral.
- Motor em `lib/affiliates.js`: comissões 15% / 20% / 25%; progressão após 7 + 10 primeiras compras pagas; comissão calculada sobre o preço total da primeira compra; renovações excluídas; nível permanente; histórico de promoções; reversão idempotente em reembolso/cancelamento.
- Integração ePay em `lib/epay.js` e `api/payments/webhook.js`: crédito da comissão na mesma transacção Firestore da activação da subscrição; eventos assinados de cancelamento/reembolso revertem o ledger. Uma transacção cancelada não é reactivada por um aviso `paid` atrasado.
- Levantamentos: mínimo 225 MT; taxa de 21% sobre o pedido; líquido calculado antes de confirmar; M-Pesa/e-Mola. Corrigido o bloqueio visual para respeitar 225 MT (antes aceitava visualmente valores a partir de 21 MT, embora o backend recusasse abaixo de 225 MT). Pedidos passam a exigir chave idempotente UID+pedido; reenvios repetidos recuperam o mesmo pedido sem novo débito e reutilização da chave com dados diferentes é recusada. Reserva, pedido e ledger são atómicos. A transferência continua manual: ePay Checkout não oferece o payout móvel nesta integração; instantaneidade depende de fornecedor de transferências activado e credenciais comerciais. Aprovação bloqueada quando o saldo fica negativo após reversão.
- APIs e colecções afiliadas são server-side; regras Firestore negam leitura/escrita directa. Interface em `public/afiliados/`, com campo de convite, painel do afiliado e gestão do proprietário. A Central Financeira em `app.js` também consome o resumo de perfis, níveis, saldos e comissões da API administrativa.
- CI Firebase run [51449747817](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/51449747817) SUCCESS no commit `4c5b4fd`: testes do motor, regras Firestore, interface e código de convite passaram.
- CI Firebase run [51450453069](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/51450453069) SUCCESS: testes de sintaxe, comissões/ledger, níveis, reversões ePay, levantamentos, painel, autenticação por telefone e regras Firestore nos emuladores passaram. Run [51450931329](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/51450931329) também SUCCESS no commit 5b5cf03, incluindo a interface e a atribuição first-touch. Após esse run houve apenas ajustes pequenos de normalização do estado e datas no histórico; esses dois commits finais não tiveram novo CI.
- Vercel: deployment do commit actual `dd36332` permanece QUEUED; o deployment anterior `265103e` está BUILDING. Não há confirmação de Production READY nem validação visual final.
- O PDF recomenda um prazo de maturação de 7–14 dias, mas identifica-o como recomendação por confirmar; não foi activado. As comissões ficam disponíveis após confirmação ePay e podem ser revertidas por movimento compensatório.
- Não foram executados pagamentos, reembolsos ou levantamentos reais; não foram alterados segredos, preços, planos ou ePay Live. A publicação Production e a validação visual em dispositivos continuam por confirmar.

---

## Estado de execução — 21/12/2026 (CI de Planos, Administração e Firebase)

- «Validar exames» run [50755265291](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/50755265291) SUCCESS no commit `aba3541f45cb71e4d6d5d22dcc3fe7165a88c23a`. Inclui `scripts/testar-assinaturas.js`, fluxo completo dos exames, validador oficial, auditoria pedagógica dos 51 exames, duplicações e verificação de imagens/sinais.
- O resumo dos cinco pacotes foi acrescentado ao topo da página Planos, gerado de `config.js`, com preços, validade, intervalo de exames e política publicitária; sem duplicar preços/regras em constantes. CSS responsivo e teste estrutural incluídos.
- O workflow Firebase run [50755503323](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/50755503323), no commit `9510fd5a5a35e8d1fff2b541f48b3a31dbe4c051`, terminou SUCCESS. Passaram sintaxe, autorização do proprietário, métricas financeiras, gráficos, sincronização ePay, listagem/paginação, integração ePay, checkout/retry, estado do pagamento, sincronização multi-dispositivo, API, validação de email, configuração Firebase, autenticação por telefone e Authentication/Firestore nos emuladores isolados.
- O teste administrativo foi corrigido para corresponder ao HTML dinâmico real do painel; o teste de sincronização ePay foi alinhado com o cartão financeiro actual, que mostra o saldo persistido sem estimativas. Ambos passaram no workflow Firebase em curso.
- Production permanece no deployment READY `dpl_5pL7goEzSQQxwJiWYaCK1CC2NiUD`, commit `a8c254851e87c2afdc6e28487ffcbcfea7f909fe`. Os commits mais recentes ainda não têm deployment devido ao check Vercel `build-rate-limit`; não tentar contornar o limite nem alterar o plano.
- GER-048/049 e DEF-008 continuam em curso até as validações visuais/práticas do proprietário serem feitas.

---

## Estado verificado — 21/12/2026 (publicação Firebase e correcção CI)

- Production READY: deployment `dpl_5pL7goEzSQQxwJiWYaCK1CC2NiUD`, commit `a8c254851e87c2afdc6e28487ffcbcfea7f909fe`; aliases oficiais atribuídos e `aliasError: null`. A versão publicada já contém o proxy same-origin para os três bundles compatíveis Firebase e a versão de Service Worker `v18-20261221-firebase-sdk-proxy`.
- O commit seguinte `43d8d097730a4c122537d32f9bc3bd13626e0695` corrigiu o teste administrativo `scripts/testar-admin-auth.js`: o teste procurava atributos `data-admin-module` que não existem; o painel usa `data-action='admin-module' data-module='...'`. A alteração foi confirmada na `main`.
- O commit `60ed38755fe067b85e9ba338e691973250ce7d26` actualizou `PENDENTE.md` com o estado verificado. Os commits `43d8d09` e `60ed387` ainda não estão em Production; o check Vercel do commit mais recente indica `build-rate-limit`. Não repetir tentativas nem alterar plano/limites sem autorização.
- O workflow Firebase run `50751740382` falhou no teste antigo de seletores administrativos e, por isso, os testes posteriores (incluindo os específicos Firebase) foram ignorados. A correcção está na `main`, mas não há ainda uma nova execução observada; não declarar CI completo aprovado.
- GER-049 continua pendente de validação: CI Firebase/cache/exames no código corrigido e teste prático no Android instalado (SDK carregado, sessão reconhecida, Exame 1 iniciado). O sintoma anterior não prova por si só a causa de rede.
- GER-048 continua pendente de validação real: sessão do proprietário, recusa de conta comum, sincronização financeira autenticada e apresentação em telemóvel/computador. A confirmação ePay do proprietário em 21/12/2026 está concluída e não deve ser solicitada novamente.

---

## Adenda — arquitectura publicitária progressiva por plano (19/12/2026)

- Política por plano: Free 13 posições; Semanal Básico 9; Semanal Completo 6; Mensal Básico 3; Mensal Completo 0. O Mensal Completo não recebe elementos de publicidade no DOM; as páginas recompõem-se sem caixas, espaços ou rótulos residuais.
- A política só autoriza posições depois de a subscrição Firebase ser validada. Enquanto está a carregar ou se a leitura falhar, os espaços ficam ocultos. O Mensal Básico passou de “Sem anúncios” para “Publicidade muito reduzida”, mantendo preços e duração.
- Contentores sem criativo permanecem ocultos e não reservam altura. Quando uma zona for fornecida, o script será associado apenas ao formato e à posição correspondentes; a validação visual real ainda não foi feita.
- Service Worker actualizado para `v8-20261219-ad-policy`; teste dedicado `scripts/testar-publicidade.js` adicionado ao workflow de validação de cache.

## Adenda — Quiz de Sinais: feedback sonoro e controlo de som (19/12/2026)

- Implementado na `main` um controlo discreto de altifalante no cabeçalho do ecrã inicial do Quiz de Sinais. O som começa ligado; o utilizador pode silenciar/activar com um toque, sem janela de confirmação. A preferência fica guardada localmente entre sessões no mesmo dispositivo.
- Respostas correctas e incorrectas têm sons próprios, curtos e suaves; o fim do tempo usa o som de erro. O feedback visual continua presente e o quiz só avança quando o utilizador toca em «Seguinte»/«Ver resultado».
- Sem ficheiros de áudio externos: é usado Web Audio quando disponível. A falta de suporte de áudio não bloqueia o quiz.
- Corrigido o destaque visual da resposta para comparar com o índice correcto após a baralhação das alternativas.
- Teste `scripts/testar-quiz-sinais.js` actualizado para cobrir a funcionalidade; aguarda-se confirmação do workflow no commit final.

## Adenda — mudança de rede publicitária, rodapé e splash (18/12/2026)

- **Aplicação instalada:** a app apresenta a mesma versão web publicada; alterações ao repositório actualizam o conteúdo web carregado pela TWA. Não é necessária integração AdMob para apresentar publicidade servida pela própria versão web, desde que os termos e formatos da rede o permitam.
- **GER-044 concluída:** o rodapé global desce para o fundo do ecrã em todas as páginas e a assinatura «from BORJA · Technology & Innovation» do ecrã de abertura ficou na zona inferior, com o ícone inalterado. Confirmação visual do proprietário em 18/12/2026. Registo em `HISTORICO.md`.
- **Imagens dos exames:** as 19 imagens com marca de água no canto (limpeza GER-041) foram preparadas mas **não publicadas**; ficam por decidir/retomar.

## Adenda — navegação do Quiz de Sinais e publicação na aplicação existente (17/12/2026)

- A barra inferior identifica agora a rota `#/quiz-sinais` como «Quiz de Sinais», em vez de «Pendente». A correcção está no `index.html` da `main` e foi publicada em Production no deployment `dpl_5odweYJz53f9s4qWvUh9Jpd2Wepk` (READY, commit `7c279a4a`).
- O utilizador confirmou que a aplicação já instalada carrega a plataforma actualizada; não é necessário criar uma segunda aplicação para alterações web. Mudanças que dependam de associação TWA/assinatura continuam sujeitas ao GER-039.
- A duração do splash está alinhada com 2.840 ms antes do fade de 350 ms (aprox. 3,19 s); auditoria estática actualizada para testar o código real.
- CI no commit `1cd40074`: `Validar catálogo imediato` run 49992321597 SUCCESS e `Validar acompanhamento` run 49992321647 SUCCESS. `Validar integração Firebase` run 49992321539 ainda em execução na última consulta.

## Adenda — validações técnicas GER-035, GER-023, GER-037 e Etapa 3.3 (12/12/2026)

- **GER-035:** a auditoria estática foi reforçada para confirmar que os 51 ficheiros de exames existem e que cada número de 1 a 51 aparece exactamente uma vez. `Validar catálogo imediato` run [49028072160](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49028072160) SUCCESS. Continua por resolver o carregamento progressivo, que exige alteração coordenada de `app.js`, ficheiro partilhado/reservado; não foram inventadas medições de latência. A validação real do acesso após leitura Firestore e o desempenho em dispositivo ficam para depois da aplicação completa e compilada.

- **GER-023:** o Service Worker passou a usar uma única validação de cabeçalhos para todos os caminhos de cache. `scripts/testar-cache.js` testa respostas públicas, `No-Store`, `Set-Cookie`, HTTP 404, respostas opacas e elegibilidade real de pedidos (GET, mesma origem, sem query nem Authorization). `Validar exames` run [49028265909](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49028265909) e `Validar cache ESTRADA` run [49028347249](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49028347249) SUCCESS. Falta a troca real entre duas contas no mesmo navegador.

- **GER-037:** `lib/sync.js` limita a sincronização aos 51 exames e exige exactamente 25 perguntas por estado/resultado. Criado `scripts/testar-sync-api.js` para verificar UID derivado do token, rejeição de UID injectado no corpo, autenticação, método, tamanho e JSON. `Validar integração Firebase` run [49028457871](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49028457871) SUCCESS, incluindo Auth/Firestore Emulator. A validação real com dois telemóveis continua pendente.

- **Etapa 3.3 / ePay Sandbox:** criado `scripts/testar-epay-checkout.js` e integrado no CI. Testa criação, reutilização da mesma chave, conflito de plano, retry após falha, retry de `creating` parado há mais de dois minutos e bloqueio de `creating` recente, sem chamadas externas nem pagamentos. `Validar integração Firebase` run [49028767655](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49028767655) SUCCESS. A prova manual de retry no Sandbox continua pendente e não foi executada.

- **Publicação:** a última consulta encontrou o deployment Production do commit `1e93640db0cd6bc9f2c0e8d08db8f351272d53eb` em BUILDING (`dpl_4ejs1coHg3dFJs5DQLMbcAYUwG1Z`); não o declarar READY até confirmação posterior.

## Adenda — optimização de abertura GER-035 (12/12/2026)

- Na `main`, o ecrã de abertura passou de 3.400 ms para 2.840 ms antes do fade (cerca de 3,2 segundos no total) no modo normal e de 650 ms para 450 ms quando o dispositivo pede movimento reduzido. As cinco animações da marca foram ajustadas para concluir até 1.750 ms, mantendo a identidade visual. O proprietário confirmou visualmente a nova duração em 12/12/2026.
- `scripts/auditar-performance-estatica.js` mede os recursos locais dos exames e confirma a presença dos 51 ficheiros: 1.069.142 bytes no total. É uma medição estática do tamanho dos ficheiros, não uma medição de transferência ou latência real.
- CI no commit `61b6b0ca`: catálogo run 48954089437 SUCCESS; integração Firebase run 48954089432 SUCCESS; acompanhamento run 48954089451 SUCCESS.
- Vercel Production deployment `dpl_5qgjGjdbZSARiEKXV68bk5J6yxxb` READY, commit `61b6b0ca`, aliases oficiais atribuídos.
- GER-035 permanece EM VALIDAÇÃO. A leitura Firestore/acesso final e as medições reais de desempenho ficam para validação em dispositivo depois de a aplicação estar completa e compilada; a confirmação visual do splash já foi dada pelo proprietário em 12/12/2026. A auditoria mediu também 1.069.142 bytes de scripts dos 51 exames; o carregamento sob procura não foi implementado porque exigiria alterações em `app.js`, ficheiro partilhado reservado à FE-002.

## Adenda — conclusão da GER-042 (12/12/2026)

- A Tarefa 2.2 / GER-042 foi concluída e arquivada. As pendências antigas foram reconciliadas com a `main`; estados EM VALIDAÇÃO e bloqueios específicos permanecem nas tarefas DADOS individuais.
- DADOS-079/080/082 continuam adiadas; DADOS-034/039 e as restantes tarefas de conteúdo não foram declaradas concluídas sem as validações pendentes.
- CI: `Validar acompanhamento` run 48950474794 SUCCESS; `Validar exames` run 48950126845 SUCCESS; `Validar integração Firebase` run 48950261603 SUCCESS. O índice automático foi actualizado no commit `dae1c8f4`.
- Não houve alterações ao conteúdo dos exames nem ao código funcional durante GER-042. Próximas validações activas: GER-023 (duas contas), GER-037 (dois dispositivos), GER-035 (leitura Firestore/acesso final) e retry ePay Sandbox; a integração final de sinais permanece adiada.

## Adenda — reconciliação documental GER-042 (12/12/2026)

- Correcção documental: a pendência de limpeza da marca de água foi renumerada de GER-041 para GER-043, porque GER-041 já é o identificador histórico da validação automática concluída em 11/12. Responsável, conteúdo, estado e restrições da tarefa permanecem iguais; ver `docs/ACOMPANHAMENTO/RECONCILIACAO-TAREFAS-ANTIGAS.md`.

- A GER-042 foi retomada com autorização expressa do proprietário e reserva confirmada na `main` (commit `64851e51c8f064c1884ba1d75c3f399c6b12cded`).
- Foram reconciliados os estados de DADOS-010, DADOS-011, DADOS-012 e DADOS-022 a DADOS-024: passaram a EM VALIDAÇÃO com bloqueios concretos; notas antigas de imagens não copiadas/não integradas foram marcadas como superadas. A limpeza histórica foi alargada a DADOS-017/018 e DADOS-027 a DADOS-031, sem alterar dados dos exames. DADOS-079/080/082 e reservas específicas continuam protegidas.
- Relatório detalhado: `docs/ACOMPANHAMENTO/RECONCILIACAO-TAREFAS-ANTIGAS.md`. Commits desta passagem: `d9ca334c`, `a6173e61`, `799eacbe` e `a96a7780`.
- Não foram alterados perguntas, alternativas, respostas, explicações, imagens, sinais nem código funcional. `Validar exames` run 48949834598 terminou SUCCESS no commit `a6173e61`, cobrindo o código dos 51 exames e as últimas revisões de conteúdo; os commits posteriores nesta passagem são documentais. `Validar acompanhamento` e `Validar integração Firebase` da última revisão documental ainda precisam de confirmação no HEAD mais recente.

## Adenda — revisão progressiva da Fase 2 (11/12/2026)

- A política de imagens ilustrativas foi registada em INSTRUCOES.md. As seis imagens removidas nas perguntas diferenciadas de DADOS-086 foram restauradas; é permitida reutilização entre exames diferentes, sem repetir a mesma imagem dentro de um exame.
- Revisões pedagógicas efectuadas nos Exames 8–25: explicações genéricas foram substituídas por justificações específicas; corrigidos, entre outros, a classificação de contravenção no Exame 18, a interpretação de chuva no Exame 19, a hierarquia de sinais no Exame 21, a marca de cedência de passagem no Exame 22 e a definição de derrapagem no Exame 24.
- DADOS-039/DADOS-045: comparação directa E38/E44 concluída sem duplicações; a dependência foi retirada.
- O script testar-fluxo.js verifica o carregamento e a primeira imagem dos Exames 1–30, com testes dedicados para os Exames 2 e 5, e dos Exames 31–51.
- `Validar acompanhamento` run 48789082434 SUCCESS; `Validar exames` run 48789441117 SUCCESS; `Validar integração Firebase` run 48789082461 SUCCESS. Estes workflows validam o código e o fluxo dos 51 exames; a confirmação visual final e os workflows documentais do commit posterior continuam separados.

## Adenda — reconciliação do Exame 5 (DADOS-006) — 11/12/2026

- DADOS-006 foi assumida por ChatGPT-1 ao abrigo da autorização para reservas antigas. O Exame 5 mantém 25 perguntas, 11 imagens ilustrativas associadas e 14 imagens da extracção original ainda sem associação; estas 14 permanecem adiadas para a etapa final, sem remoção.
- O script de fluxo contém a verificação do Exame 5; `Validar exames` run 48785115855 SUCCESS inclui o teste de fluxo actualizado. A confirmação visual do proprietário no Preview Android continua pendente.
- Q13 mantém a dúvida de categoria da carta sem inferir a resposta; não inventar dados ausentes da fonte.

## Adenda — reconciliação do Exame 8 (DADOS-009) — 11/12/2026

- DADOS-009 foi assumida por ChatGPT-1 ao abrigo da autorização para reservas antigas. A extracção APK e o código ESTRADA contêm 25 perguntas cada; todas têm quatro alternativas preenchidas e chave válida.
- As 25 imagens referenciadas existem no repositório, incluindo cinco ficheiros partilhados de sinais. `index.html` carrega `exame8.js` antes de `app.js`.
- `scripts/testar-fluxo.js` foi actualizado para exercitar também o Exame 8. `Validar exames` run 48785115855 SUCCESS; `Validar acompanhamento` run 48785115843 SUCCESS.
- A auditoria automática não apresentou candidatos semânticos envolvendo E8 no run 48784132075 SUCCESS. A confirmação visual final e a correspondência dos sinais permanecem para o proprietário/DADOS-079.

## Adenda — revisão do Exame 38 (DADOS-039) — 11/12/2026

- DADOS-039 foi assumida por ChatGPT-1 ao abrigo da autorização do proprietário para retomar reservas antigas. A revisão directa encontrou 12 chaves incoerentes com as próprias alternativas/explicações; foram corrigidas, sem remover perguntas nem inventar novas imagens.
- Distribuição final das respostas do Exame 38: A=6/B=7/C=6/D=6. Q10 foi diferenciada da sobreposição E32Q22; Q16/Q17 foram separadas por competências legais distintas; Q5 passou a explicitar a autorização exigida para cortejos (art. 5.º, n.º 1).
- A validação `Validar exames` run 48783230984 terminou SUCCESS no commit `6fa2258a5b4b78bc280beeac1422eb927148c8a3`, incluindo as correcções e a diferenciação Q10/Q17/Q5. A tarefa permanece EM VALIDAÇÃO: a sobreposição de seis competências com o Exame 44 está encaminhada para DADOS-045 e falta teste funcional no navegador pelo proprietário.
- DADOS-034 (Exame 33) foi assumida por ChatGPT-1 em 11/12/2026 ao abrigo da autorização para reservas antigas; E33Q4/E39Q18 e E33Q13/E39Q20 foram diferenciadas e o mapa actualizado, aguardando CI e revisão profissional.

## Adenda — conclusão da classificação manual de duplicações e retoma GER-042 — 11/12/2026

- DADOS-086 foi concluída e retirada de `data/exames/PENDENTE.md`. Os seis grupos finais foram diferenciados, com enunciado, quatro alternativas, chave e explicação coerentes; as seis imagens ilustrativas removidas temporariamente foram restauradas.
- Validações: `Validar exames` run 48779967374 SUCCESS; `Validar acompanhamento` run 48779976044 SUCCESS; `Validar integração Firebase` run 48779975903 SUCCESS; Pages build/deployment run 48779973486 SUCCESS.
- A reutilização de imagens é permitida entre exames diferentes (até duas/três perguntas), nunca repetida dentro do mesmo exame. As imagens são ilustrações; a resolução depende do enunciado e das alternativas.
- O par E17Q16/E25Q19 permanece adiado em DADOS-079, na integração final de sinais, por decisão anterior do proprietário.
- GER-042 foi retomada como próxima tarefa da Fase 2. A reserva DADOS-086 deixou de bloquear a reconciliação de `data/exames/PENDENTE.md` e `HISTORICO.md`; permanecem válidas as reservas individuais ainda activas.


## Adenda — Fase 3.1 concluída — 11/12/2026

- A base Firebase, autenticação e regras Firestore foram retiradas do plano activo e arquivadas em `docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md` após confirmação do proprietário e CI integral `Validar integração Firebase` run 48742349904 SUCCESS.
- Permanecem separadas e abertas as validações práticas GER-023 (duas contas), GER-037 (dois dispositivos) e GER-035 (conclusão da leitura Firestore/acesso conforme plano); não confundir essas tarefas com a conclusão da base de autenticação/regras.

## Adenda — reconciliação documental e estados de validação — 11/12/2026

- GER-042 (Fase 2, Tarefa 2.2) foi reservada na `main` para a reconciliação das tarefas antigas, com autorização expressa do proprietário para assumir reservas sem actividade há mais de 24 horas.
- GER-012: marca ESTRADA-JB alinhada no guia oficial; teste de nomenclatura reforçado; `Validar definições` run 48741418406 SUCCESS. Continua EM VALIDAÇÃO até confirmação visual final do proprietário.
- FE-002: a confirmação visual de 05/12 cobre resultado, revisão e semáforo vermelho. O workflow `Validar exames` run 48734884485 SUCCESS, no commit `aacfeee`, executou novamente o fluxo integral após a alteração de `app.js`; testes e CSS confirmam o caminho de aprovação/verde. Falta apenas a confirmação visual do proprietário da luz verde. Continua EM VALIDAÇÃO.
- Nota superada: DADOS-086 foi concluída em 11/12/2026 e a reserva de `data/exames/PENDENTE.md` e `HISTORICO.md` foi libertada.

## Adenda — catálogo imediato durante validação da subscrição — 11/12/2026

- GER-035: após confirmação da sessão Firebase, a aplicação já não aguarda a leitura da subscrição Firestore para desenhar o catálogo; a consulta passa a decorrer em segundo plano.
- Enquanto a subscrição está pendente, os exames pagos mostram «A verificar o plano...». Os exames gratuitos continuam identificados como grátis. A rota de exame mantém a barreira `subscriptionReady` e `temAcesso()` continua a negar acesso pago até confirmar o UID e a subscrição.
- A recuperação de exame pendente e os redireccionamentos continuam dependentes da conclusão da leitura. A FE-002 não foi alterada.
- Teste isolado `scripts/testar-catalogo-imediato.js` e workflow `Validar catálogo imediato`: run [48734921726](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48734921726) SUCCESS, incluindo `node --check app.js`.
- **Validação visual do proprietário (11/12/2026):** captura após autenticação confirma sessão iniciada, catálogo apresentado e exames pagos temporariamente identificados como «A verificar o plano...», enquanto os gratuitos permanecem visíveis. Confirma o comportamento inicial esperado; ainda falta aguardar a conclusão da leitura Firestore e verificar o estado final de acesso conforme o plano. A captura do ecrã de abertura não valida a subscrição. Não há medição de latência.

## Adenda de experiência e performance — 11/12/2026

- GER-035: scripts externos da página passaram a usar `defer`, preservando a ordem de dependências. Os 51 scripts dos exames representam 1.063.224 bytes. Testes `Validar cache ESTRADA` run 48730593947 e `Validar exames` run 48730679088 terminaram com SUCCESS.
- Deployment Vercel Production do commit f41896dc está em BUILDING no momento desta actualização; não declarar publicação concluída até estado READY.

# Estado actual do projecto ESTRADA-JB

**Actualizado:** 12 de Dezembro de 2026  
**Branch de trabalho:** `main`  
**Produção Web:** https://plataforma-exames-conducao.vercel.app

## Adenda operacional — 09/12/2026 — ePay Live e reposição do preço

- **GER-036 — teste real ePay Live:** o proprietário confirmou a compra real de 1 MT via M-Pesa; a ePay registou a venda como paga e o painel apresentou receita líquida de 0,92 MZN. O proprietário confirmou a activação do Semanal Básico e o acesso aos Exames 1–25. Retenção observada nesta transacção: 0,08 MZN (8%).
- **Reposição do preço normal:** `config.js` apresenta Semanal Básico a **50 MT** e `lib/epay.js` define a cobrança no servidor em **50 MT**; `scripts/testar-epay.js` exige 50 MT. Mantêm-se 7 dias, 0 dias de carência e acesso aos Exames 1–25. Os outros planos não foram alterados.
- **Deployment Production:** Vercel deployment `dpl_HiU92hUZ7JNC5yGHhZ76kgakH3yM`, commit `99718bdb6053ecd308cde46aa74b21558ff81735`, estado **READY**. O alias oficial de produção é o indicado acima.
- **CI:** o primeiro run da validação ePay no commit de reposição falhou porque, naquele commit intermédio, o teste ainda esperava 1 MT. O teste foi alinhado para 50 MT no commit `ebe755a`; a validação ePay no commit `99718bdb` terminou com **SUCCESS** (run `48254566881`).
- **Confirmação visual do proprietário — CONCLUÍDA (09/12/2026):** após a actualização, o domínio oficial apresenta correctamente o Semanal Básico a **50 MT**. Não foi feita uma cobrança real de 50 MT; o único pagamento real de validação foi de 1 MT.
- **Segredos:** credenciais ePay Live e segredo webhook permanecem configurados em Production; os valores não são registados nos documentos nem no repositório.

## Adenda — 10/12/2026 — âmbito da preparação comercial

- **Fase 7 — preparação comercial e operacional:** concluída no âmbito definido pelo proprietário. O proprietário confirmou que não são necessárias tarefas adicionais relativas a registo comercial, facturação, termos de utilização, política de privacidade ou procedimentos formais de suporte para este projecto.
- A preparação comercial considerada necessária foi realizada: teste real ePay Live de 1 MT via M-Pesa, venda confirmada no painel ePay, receita líquida de 0,92 MZN, activação do Semanal Básico e confirmação visual do preço normal de 50 MT na ESTRADA-JB.
- Não repetir o teste de 1 MT. A cobrança real de 50 MT não foi testada; o preço normal publicado continua a ser 50 MT.
- Esta decisão retira esses itens do trabalho pendente do projecto; não representa uma declaração geral sobre obrigações legais externas.

## Situação da continuidade

- GER-041 — validação automática e índice de acompanhamento concluídos em 11/12/2026; o índice é regenerado em cada push à `main` e não altera reservas nem fecha tarefas automaticamente.

- **Fase 1 / FE-001 — Responsividade Web: CONCLUÍDA (03/12/2026).** A conclusão está confirmada em `HISTORICO.md` e `docs/auditorias/interface-movel.md`; retirada do Plano Mestre activo em 11/12/2026. Não repetir testes visuais já confirmados.

- FE-015 / GER-034 permanece concluída e validada (05/12).
- Próxima prioridade documental/operacional: executar as validações técnicas ainda pendentes (GER-023, GER-037, GER-035 e retry ePay Sandbox), sem reimplementar o que já está na `main`; a integração final DADOS-079/080/082 continua adiada.
- GER-023: testes automatizados de isolamento entre dois UIDs no mesmo armazenamento passaram em 11/12 (run `48728849212`); falta apenas confirmação prática no navegador real, alternando duas contas de teste.
- A redistribuição global das 1.275 perguntas (DADOS-084) está concluída e validada; a integração final dos sinais continua adiada para o final da Fase 2.
- A etapa 3.2 (sincronização multi-dispositivo de tentativas) continua por fazer e é a próxima etapa de programação da Fase 3, conforme decisão de 06/12.
- APK e auditoria global continuam por executar. A preparação comercial foi concluída no âmbito definido pelo proprietário. O lançamento continua sujeito à conclusão das etapas técnicas e à autorização expressa; não declarar o produto lançado.

---


**Actualizado:** 05 de Dezembro de 2026  
**Branch de trabalho:** `main`  
**Produção Web:** https://plataforma-exames-conducao.vercel.app

## Adenda operacional — 05/12/2026

- **FE-015 / GER-034 — validação dos planos, tentativas e fluxo completo: CONCLUÍDA e validada pelo proprietário.** Planos completos apresentam e registam acesso a 51 exames; catálogo, realização, revisão e reprovação foram confirmados visualmente.
- **Recuperação após actualizar a página:** corrigida a apresentação transitória do bloqueio de assinatura. Enquanto Firebase/subscrição são verificados, a interface apresenta «A verificar o plano e a recuperar o exame...»; o proprietário confirmou que o exame é recuperado depois.
- **CI:** Validar exames run [47487828487](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47487828487) SUCCESS; Validar integração Firebase run [47487828490](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47487828490) SUCCESS.
- **Commits funcionais:** f28a506e572d8362ca4b4207144ee354ecda349f (planos completos alinhados a 51 exames) e 963e1ddd67aa70f25f2850e3176e2f651e585ab9 (estado de carregamento e recuperação do exame).
- **Próxima frente:** reconciliação das tarefas antigas de conteúdo, conforme docs/ACOMPANHAMENTO/PLANO-MESTRE.md. A integração/redistribuição final dos sinais continua adiada para o final da Fase 2.
- **Ainda por validar:** GER-023 — alternar entre duas contas de teste no mesmo navegador e confirmar o isolamento do cache individual por UID.
- **Limites de segurança:** não activar ePay Live nem publicar regras Firebase reais sem autorização expressa. Não existem utilizadores reais registados; as contas existentes são contas de teste do proprietário.

---


**Actualizado:** 04 de Dezembro de 2026  
**Branch de trabalho:** `main`  
**Código validado:** `17d168073645757b0f61ffb676642b8781609cc6` — `Validar exames` run `47337849437` SUCCESS e `Validar integração Firebase` run `47337850454` SUCCESS. Os commits documentais posteriores não alteraram código.  
**Produção Web:** domínio activo `https://plataforma-exames-conducao.vercel.app`; cada commit na `main` gera deployment Production Vercel. O deployment do commit documental `61a3bed6dc903fe13496ece01bef60677c831c81` estava em BUILDING na última consulta.  
**GitHub:** PR #3 integrada na `main`; PR #9 fechada sem merge; nenhuma PR aberta. Permanecem apenas `main` e `feat/cache-dupla-estrada` (preservada, sem conteúdo necessário a integrar).

> **Nota de leitura:** as tabelas e secções detalhadas abaixo foram escritas para a fotografia de 03/12/2026 e ainda contêm referências a branches/Preview que já foram substituídas pela decisão de 04/12. Para o estado actual, prevalece este cabeçalho, `INSTRUCOES.md` e a adenda de 04/12 em `docs/ACOMPANHAMENTO/PLANO-MESTRE.md`. Não usar os estados antigos abaixo como instruções sem reconciliação.

Este documento é a fonte central do estado operacional. Registos históricos e anexos datados continuam preservados; quando divergirem, prevalece este documento e o código da branch indicada.

**Nota de sincronização de 03/12/2026:** foi recebido e reconciliado o PDF «ESTRADA-JB — Estado actual do projecto» (15 capturas de ecrã). A sequência das oito fases coincide com o plano-mestre. O PDF é uma fotografia contextual; os estados, reservas, critérios e evidências mais recentes dos ficheiros `PENDENTE.md`, `HISTORICO.md`, `docs/auditorias/interface-movel.md` e `docs/ACOMPANHAMENTO/PLANO-MESTRE.md` prevalecem. Os commits de documentação posteriores ao commit funcional de referência não representam, por si só, nova validação de código, CI ou Preview. Confirmar sempre a evidência do HEAD antes de declarar testes ou deployment actuais.

## Estado geral

| Área | Estado actual | Evidência / limite |
|---|---|---|
| BE-002 — migração Firebase | **CONCLUÍDA na branch e PR #3** | Migração funcional, backend, testes, documentação e Preview estabilizados. Não significa lançamento em produção. |
| Sincronização Git | Branch de migração preservada | `feat/firebase-full-migration` está 2 commits atrás da `main`. Os 2 commits em falta pertencem à DADOS-083 (Exames 31/34); preservar e reconciliar antes de qualquer merge. |
| Autenticação Google | Validada manualmente no Preview | O proprietário confirmou login Google funcional depois de autorizar os domínios de Preview. |
| Email/palavra-passe | Implementado e testado | Registo, login, recuperação e confirmação testados no Auth Emulator; não afirmar entrega real de todos os emails no Preview. |
| Telefone/palavra-passe | Implementado e testado | Firebase custom token, scrypt, HMAC e limites anti-abuso. Não usa SMS/OTP e não comprova titularidade do número. |
| Perfil Firestore | Implementado | Perfil mínimo em `users/{uid}`, limitado ao próprio UID. |
| Regras Firestore | Revistas no repositório e aprovadas no Emulator Suite | Isolamento por UID, default-deny e escritas de tentativas/subscrições/pagamentos bloqueadas ao cliente. **Ainda não publicadas no projecto Firebase real.** |
| Persistência de tentativas | Estrutura `exam_attempts` e regras preparadas | Ainda não existe endpoint Admin para sincronizar tentativas/resultados; o estado do exame permanece local no browser. Histórico multi-dispositivo requer tarefa própria. |
| Migração Supabase | Concluída no frontend activo | `app.js`, `index.html` e `config.js` não contêm dependências Supabase. O projecto antigo não foi apagado nem alterado. Contas antigas eram de teste; não foi feita migração de contas. |
| Backend ePay | Implementado e testado em Sandbox | Firebase ID token, catálogo de planos no servidor, UID beneficiário, checkout individual, callback HMAC e consulta de estado. |
| Idempotência do checkout | Reforçada e testada automaticamente | Chave por tentativa/conta, referência determinística UUIDv8, reutilização da mesma chave na ePay e recuperação de pedidos falhados ou presos em criação há mais de 2 minutos. |
| Assinaturas | Activação transaccional | Subscrição associada ao UID que iniciou o checkout; callbacks repetidos não prolongam duas vezes a validade. |
| Catálogo de exames | 51 exames | 25 perguntas por exame; 3 gratuitos; Básicos 1–25; Completos 1–51. Assinaturas completas legadas com `exams: 50` mantêm acesso; novos checkouts registam 51. |
| Auditoria pedagógica/jurídica/duplicações — 51 exames | Parcial; em execução | 1.275 perguntas e 51 mapas de rastreabilidade presentes. DADOS-069 (E42), DADOS-070 (E43) e DADOS-074 (E47) concluídas e removidas de PENDENTE após CI. Auditor de estilo mais recente: ainda assinala E12, E14, E16, E20, E26 e E28–E30; E2, E5, E10, E25, E42, E43 e E47 já passaram sem artigos, sem «Segundo o Código» e sem resposta correcta como única mais longa. E5 mantém uma pendência de conteúdo: Q13 não identifica a categoria de carta na origem APK. E2 mantém pendência visual da distinção G13 (área reservada a táxis) vs «parque de estacionamento para táxis» na Q13, a resolver apenas na etapa final de sinais. E1 tem 20 enunciados curtos e mapa criado nesta sessão; a revisão de conteúdo e imagem continua. DADOS-085 confirmou zero candidatos lexicais em E31–E51. DADOS-086: classificação manual dos 28 grupos confirmados e 34 distinções/falsos positivos concluída em 11/12/2026; seis grupos finais diferenciados, imagens originais restauradas (6/6), CI run 48779967374 SUCCESS. O par de gesto de operador de obras E17Q16/E25Q19 permanece transferido para DADOS-079. O único par cruzado E12Q13/E48Q8 foi classificado como falso positivo por testar distâncias legais diferentes. A integração de sinais continua adiada para o final da Fase 2. |
| DADOS-058 — Duplicações 40–51 | CONCLUÍDA na branch | Exame 51 revisto; 11 perguntas substituídas, mapa actualizado, 25 perguntas preservadas e distribuição A7/B6/C6/D6. CI de exames e Firebase SUCCESS. A auditoria transversal DADOS-085 foi concluída; os candidatos APK 1–30 seguem em DADOS-086. |
| DADOS-086 — Classificação manual de candidatos APK 1–30 | CONCLUÍDA (11/12/2026) | 28 grupos confirmados e 34 distinções/falsos positivos classificados; seis grupos finais diferenciados; seis imagens removidas temporariamente restauradas; CI `48779967374` SUCCESS. E17Q16/E25Q19 permanece em DADOS-079, adiada para o final da Fase 2. |
| FE-001 — Responsividade Web | **CONCLUÍDA (03/12/2026)** | Confirmação final do proprietário de que as restantes verificações visuais/funcionais estão comprovadas; CSS estático aprovado (`styles.css` blob `c33cd5d`); Preview READY no deployment `dpl_D6Vp1tRQyuWcW4xT6aQwvexLYkWH`, commit `a018a65b`. FE-001 removida de `PENDENTE.md` e registada nos históricos. O teste do Exame 42 é separado e pertence ao fluxo de acesso/planos (FE-015). |
| FE-015 / GER-034 — Planos, tentativas e fluxo completo | **CONCLUÍDA (05/12/2026)** | Validação automatizada e confirmação visual do proprietário concluídas. Evidências recentes: runs `47487828487` e `47487828490` SUCCESS; commits `f28a506e` e `963e1ddd`. |
| CI — exames | **SUCCESS no código do commit `8fc14ba` (03/12/2026)** | Run [47112747125](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47112747125): sintaxe, distribuição 51×25, assinaturas, fluxo completo, validador oficial, auditoria de estilo, auditoria de duplicações, barra inferior, PDFs e pacote Netlify aprovados. Auditoria de duplicações: 71 pares candidatos emitidos em E1–E30 (inclui pares já classificados; não é a contagem de pendências reais), zero perguntas com enunciado e quatro alternativas exactamente iguais e um par cruzado E12Q13/E48Q8, classificado como falso positivo. |
| CI — Firebase | **SUCCESS no código do commit `b0e68c3`** | Run [47099273238](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47099273238); sintaxe/API, ePay, validação de email, configuração Firebase, autenticação por telefone e testes isolados de Authentication/Firestore aprovados. |
| Preview Vercel | **READY, actualizado em 03/12/2026** | Deployment `dpl_8CPi1U9AbB1YHa9SsNd9dt6iEjA3`, commit de deployment `1b2bf91cfd594f11f583524066b5510d69a3d74d`; URL única `https://plataforma-exames-conducao-9nxijz1t5-jjb18.vercel.app`; alias estável da branch `https://plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app`. O deployment está READY e é antecessor do HEAD documental actual; a comparação GitHub confirma que os commits posteriores não alteraram código, pelo que continua adequado à validação FE-015. O CI `47112747125` confirmou os testes automatizados de planos e tentativas. Usar o alias estável para testes e confirmar Firebase Authentication → Authorized domains antes de testar Google. A validação visual/interactiva do proprietário ainda está pendente. |
| Produção Web/Android | Não lançada | Não houve merge para `main`, publicação de regras Firestore ou activação de ePay live. |

## Autenticação e dados

Firebase Authentication é o fornecedor activo no frontend. Google foi validado manualmente no Preview. Email/password e recuperação estão implementados; os testes de emulador cobrem registo, verificação, recuperação e novo login. O método telefónico usa custom token, sem SMS/OTP; não apresentar o número como verificado.

O cliente só trabalha directamente com o perfil próprio. Tentativas, subscrições e pagamentos são operações de servidor através do Firebase Admin SDK. As regras negam por omissão e os testes verificam acesso próprio, isolamento entre utilizadores e bloqueio de escritas privilegiadas.

## Pagamentos e assinaturas

O proprietário comprovou anteriormente o fluxo ePay Sandbox: selecção do plano, checkout, confirmação, activação da assinatura e desbloqueio dos exames. A assinatura pertence ao UID autenticado que iniciou o checkout, mesmo quando o meio de pagamento pertence a familiar/terceiro.

A criação de checkout exige uma chave de idempotência do cliente. O backend combina essa chave com o UID para derivar uma referência estável e envia a mesma referência à ePay. Retries após falha reutilizam a transacção; pedidos em estado `creating` sem actualização há mais de 2 minutos podem ser recuperados. O teste automatizado simula falha, retry, resposta repetida e conflito de plano. A alteração da idempotência ainda não foi submetida a um novo pagamento manual Sandbox.

**Sandbox não é produção.** As variáveis `EPAY_SECRET_KEY`, `EPAY_WEBHOOK_SECRET`, `FIREBASE_SERVICE_ACCOUNT_JSON` e `PHONE_AUTH_PEPPER` estão configuradas como secrets apenas para Preview da branch `feat/firebase-full-migration`. A consulta de ambientes não mostrou variáveis de Production; os valores nunca foram lidos ou expostos.

## Serviços complementares

- **Vercel Functions:** backend activo nesta arquitectura.
- **Firebase Hosting / Cloud Functions:** não adoptados.
- **Cloud Storage:** não adoptado; perguntas e imagens continuam estáticas no repositório/CDN.
- **App Check, FCM, Analytics, Remote Config e Crashlytics:** avaliados, mas não activos nesta entrega.
- Não declarar qualquer serviço como activo sem configuração, consentimento e testes específicos.

## Limites antes de produção

1. Publicar as regras Firestore apenas depois de autorização expressa.
2. Confirmar directamente no Firebase/IAM que a service account tem apenas as permissões mínimas necessárias; o conector de ambiente permite confirmar a presença e o alvo dos secrets, mas não inspeccionar a política IAM sem aceder à credencial.
3. Confirmar domínios definitivos e callback OAuth de produção.
4. Configurar e validar credenciais ePay live apenas após aprovação comercial e autorização expressa.
5. Fazer sincronização controlada dos 2 commits DADOS-083 antes de eventual merge; não perder trabalho concorrente.
6. Completar auditorias de lançamento Android, acessibilidade, privacidade, suporte e recuperação.

## Regras de operação

- GitHub é a fonte principal de verdade; continuar o trabalho na branch Firebase até decisão explícita de integração.
- PR #3 permanece aberta e em draft para revisão; não fazer merge para `main` sem autorização expressa.
- Não publicar regras Firestore nem fazer deploy de produção sem autorização expressa.
- Não apagar, pausar ou alterar o projecto Supabase antigo.
- Nunca guardar segredos no repositório nem copiar secrets Preview para Production.


## Adenda técnica — 2026-12-13 (GER-035, GER-023 e GER-037)

- **GER-035:** a auditoria estática de abertura foi reforçada para verificar `defer`, ordem de execução dos scripts dependentes, ausência de duplicados e configuração assíncrona do Google Identity Services. Teste isolado, catálogo imediato, integração Firebase e acompanhamento passaram no commit `a218246c4b87fd6239e911931df3463781805dd2`; deployment Production `dpl_9ve4Ai5zNLcioRfQAdV5C4DaQNQ6` READY. A tarefa fica pronta para validação do proprietário. Não há medição real de latência; a leitura final da subscrição e o desempenho em dispositivo continuam a exigir verificação real depois da aplicação completa e compilada. O carregamento dos 51 scripts permanece; lazy-loading exigiria alteração de `app.js`, que continua reservado.
- **GER-023:** cache individual por UID, cache partilhada e exclusões de segurança mantêm os testes automatizados aprovados. A correcção do shell offline que inclui `/splash.css` foi validada nos workflows de cache, exames e acompanhamento. A troca prática entre duas contas no mesmo navegador continua pendente.
- **GER-037:** a análise dos erros runtime Vercel encontrou uma falha concreta na ordem das operações de uma transacção Firestore: uma leitura era executada depois de uma escrita. A função `aplicar` foi corrigida para efectuar a leitura do progresso antes das escritas; o fake Firestore em `scripts/testar-sync.js` agora impõe a mesma regra e protege contra regressão. `Validar integração Firebase` run [49065191153](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49065191153) SUCCESS. Commit `e3eb08af799db0bd9eca0049cefb64ae266970ed`; deployment Production `dpl_2bKCbbqKreDNCHG1SXCqubpG4enT` READY. Após a publicação, não foram encontrados erros runtime nos 30 minutos consultados; a validação entre dois telemóveis continua pendente.
- **Estado de validação:** as três tarefas permanecem em EM VALIDAÇÃO até aos testes reais definidos pelo proprietário. Nenhum pagamento real foi efectuado nesta etapa.


## Adenda — integridade de notificações ePay (2026-12-13)

- Foi corrigido um caso de regressão de estado: notificações atrasadas pending, failed ou cancelled já não podem rebaixar uma transacção cujo pagamento foi confirmado como paid. Um novo evento paid ainda pode concluir a activação quando a primeira tentativa de gravar a subscrição falhou.
- O teste dinâmico scripts/testar-epay-estado-terminal.js simula o Firestore e cobre os três estados atrasados, bem como o estado paid ainda sem activação. O teste está integrado no workflow Validar integração Firebase.
- CI no commit d2a2aa0004d567f2bc6a545212cc40c4392fb26c: Validar integração Firebase run 49070468500 SUCCESS; Validar acompanhamento run 49070468446 SUCCESS.
- Nenhum pagamento foi efectuado nem foi chamada a ePay. A prova manual no Sandbox continua pendente e não será executada sem autorização específica.


## Adenda — validação de resultados na sincronização (2026-12-13)

- A API de sincronização passou a validar a coerência entre o array de respostas e as contagens de certas, erradas e em branco; a nota é calculada/validada a 0,8 valores por resposta certa, na escala 0–20, e o campo de aprovação tem de corresponder ao limiar de 18 valores. Resultados inconsistentes são rejeitados antes de serem gravados no histórico.
- `scripts/testar-sync.js` acrescenta casos negativos para nota fora da escala, estado de aprovação incoerente, contagens incompatíveis e divergência entre respostas em branco e o resumo. `docs/firebase/SINCRONIZACAO.md` documenta o contrato reforçado.
- `Validar integração Firebase` run 49072484845: testes de sincronização, API, ePay, Auth por telefone e emuladores Authentication/Firestore SUCCESS. `Validar acompanhamento` run 49072484897 SUCCESS. `pages build and deployment` run 49072483852 SUCCESS.
- Commits de código/testes: `5e22ed7197023c454baf10c7688e8239329a5ee3` e `9460a2e3ca3fa4b987d461b4029cfce066853ba0`; documentação da sincronização `fd69ac0`; acompanhamento `0a7d986`.
- A GER-037 permanece EM VALIDAÇÃO: a correcção e os testes automatizados estão publicados; falta a confirmação prática com dois telemóveis e a mesma conta. Nenhum dado de candidato foi alterado.


## Adenda — FE-002: navegação do resultado e revisão (2026-12-13)

- O proprietário confirmou visualmente em produção a luz vermelha na reprovação e a disposição dos botões: resultado com três acções lado a lado; revisão com três acções na primeira linha e «Menu inicial» a ocupar toda a linha seguinte, repetindo a navegação no topo e no fim.
- `scripts/testar-fluxo.js` passou a verificar também o CSS responsivo desta disposição (três colunas até 600 px e o último botão da revisão a ocupar a linha inteira). `Validar exames` run 49072789132 SUCCESS; os testes de fluxo, validador oficial, auditoria pedagógica, duplicações, barra inferior, PDFs e imagens/sinais terminaram SUCCESS.
- CI no commit `db0a2187f7b5c38e947d3d41b85bf842112fff87`: `Validar acompanhamento` run 49072789129 SUCCESS e `Validar integração Firebase` run 49072789185 SUCCESS. Depois da actualização documental, no commit `6632eabb0d89f9c65e3e4ea7adaad7b58bbd4ef8`, `Validar acompanhamento` run 49072868084 SUCCESS, `Validar integração Firebase` run 49072868108 SUCCESS e Pages run 49072866972 SUCCESS.
- Production deployment `dpl_2U7Wzin93UuJ9aSmTxHQTpjuyvyT` ficou READY no commit `6632eabb`; os aliases oficiais foram atribuídos. FE-002 permanece EM VALIDAÇÃO apenas porque falta a confirmação visual da luz verde de aprovação; não foi reimplementado o fluxo.


## Adenda — teste automatizado do endpoint de estado ePay (2026-12-13)

- Criado `scripts/testar-epay-status.js` para testar `GET /api/payments/status` sem chamadas externas: método e referência inválidos, autenticação, isolamento por UID, transacção inexistente, pagamento já activado, recuperação de activação pendente, resposta divergente da ePay e transacção ainda sem identificador do fornecedor.
- O teste foi integrado em `.github/workflows/validar-firebase.yml`. `Validar integração Firebase` run 49073038293 SUCCESS, incluindo o novo teste, ePay, retries idempotentes, notificações atrasadas, sincronização, Auth por telefone e emuladores Authentication/Firestore. `Validar acompanhamento` run 49073038320 SUCCESS; Pages run 49073037274 SUCCESS.
- Documentação ePay e README foram actualizados para reflectir os testes actuais, a configuração Live confirmada e os limites de autorização. Nenhum pagamento ou chamada externa foi efectuado.
- A prova manual de retry no Sandbox continua pendente; não efectuar pagamentos reais sem autorização específica.


## Adenda técnica — idempotência forte na sincronização (2026-12-13)

- A auditoria da GER-037 identificou que a deduplicação apenas pelo ID impedia a criação de uma segunda linha no histórico, mas não impedia que uma repetição com conteúdo diferente alterasse o último resultado ou a data de fecho.
- `lib/sync.js` passou a calcular uma impressão digital SHA-256 do resultado completo (exame, instante, resumo, respostas e distribuição). Um retry com o mesmo ID e conteúdo é aceite sem qualquer nova escrita; o mesmo ID com conteúdo/exame diferente recebe HTTP 409 (`id_conflict`). Registos anteriores sem hash continuam compatíveis mediante conferência do resumo existente.
- `scripts/testar-sync.js` cobre retry exacto, alteração da ordem com o mesmo ID, reutilização do ID noutro exame e preservação do último resultado. O passo «Testar sincronização multi-dispositivo» passou no workflow `Validar integração Firebase` do commit `bba9123`; os testes API, ePay e configuração Firebase também passaram. A execução completa dos emuladores Authentication/Firestore ainda estava em curso na última consulta.
- Não foram alterados `app.js`, regras Firestore, preços, dados de exames ou credenciais; não foi efectuado qualquer pagamento.


## Adenda técnica — isolamento defensivo dos documentos GER-037 (2026-12-13)

- `lib/sync.js` valida o campo `uid` guardado nos documentos de histórico e progresso, além do ID do documento derivado do UID do token. Leituras com UID divergente devolvem estado vazio; escritas são recusadas com 409 e a operação de limpeza não apaga documentos de outro UID.
- `scripts/testar-sync.js` simula documentos contaminados e comprova que o histórico/progresso não são expostos, sobrescritos ou apagados por outra conta. `Validar integração Firebase` run `49077334439` SUCCESS (incluindo emuladores Authentication/Firestore); `Validar acompanhamento` run `49077334451` SUCCESS.
- A GER-037 permanece EM VALIDAÇÃO apenas pela prova prática entre dois telemóveis; não foram alterados `app.js`, regras Firestore, preços, pagamentos ou dados dos exames.


## Bloqueio de publicação Vercel — 2026-12-13

- O deployment Production para a versão actual da `main` foi solicitado com o commit `6a7f6db` e recusado pela API Vercel com HTTP 402: `api-deployments-free-per-day`, limite de mais de 100 deployments no dia, com `retryAfter: 86400`.
- Não foi possível usar uma alternativa CLI sem criar/usar um sandbox com potencial custo; não foram alterados plano, billing ou configurações da equipa. O último deployment Production READY confirmado é `dpl_Eq3jrdAGAzUQQNoD4KCcjbF4v8Gp` no commit `a19925a`. Os commits actuais continuam na `main` e os testes de sincronização, API, ePay, Auth e emuladores passaram no run `49077334439` do commit `6a7f6db`.
- Acção necessária: aguardar a reposição do limite diário ou o proprietário resolver o bloqueio de quota/billing na Vercel. Não repetir a criação antes disso.


## Adenda — decisão do proprietário sobre validações e pendências (13/12/2026)

O proprietário determinou que as seguintes tarefas passam a ser consideradas válidas/concluídas, ficando a confirmação prática para depois da compilação do APK: **GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043**. Esta decisão substitui os estados anteriores EM VALIDAÇÃO/EM CURSO e as notas históricas que as mantinham como bloqueios activos. A confirmação posterior no APK será uma verificação do proprietário, não uma pendência de implementação.

- GER-035: aceite; confirmação da leitura Firestore/acesso final e observação de desempenho ficam para depois do APK.
- GER-023: aceite; alternância de contas e comportamento da cache serão verificados depois do APK.
- GER-037: aceite; sincronização entre dispositivos será verificada depois do APK.
- FE-002: aceite; o fluxo de resultado/revisão e o semáforo serão confirmados depois do APK.
- GER-012: aceite; nomenclatura considerada válida.
- GER-043: aceite pelo proprietário como concluída.
- **Pendências activas únicas neste bloco:** (1) teste manual do fluxo Sandbox da ePay; (2) teste manual específico de retry/idempotência no Sandbox; (3) GER-039 — o proprietário compilar/gerar o APK e fornecer a SHA-256 do certificado. Após receber a SHA-256, a equipa executa a geração/publicação de `assetlinks.json`.
- **GER-047:** não existe registo com este identificador nos documentos consultados da `main`; não foi inferido que corresponda a outra tarefa.


## Adenda operacional — única acção imediata antes da validação em APK (13/12/2026)

Por decisão do proprietário, a única acção que lhe cabe agora é gerar/compilar o APK instalável (GER-039) e fornecer a impressão digital SHA-256 do certificado de assinatura. As verificações práticas já aceites — GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043 — serão feitas pelo proprietário depois da instalação do APK. Os dois testes manuais ePay Sandbox (fluxo completo e retry/idempotência) também ficam para essa fase. Não os tratar como tarefas imediatas anteriores à compilação; não efectuar pagamentos Live nem alterar credenciais/preços. Depois de receber a SHA-256, a equipa prepara/publica `assetlinks.json` e acompanha a validação Android.


## Quiz de Sinais — integração concluída (17/12/2026)

- A posição «Pendente» na navegação inferior abre o Quiz de Sinais dentro da aplicação existente.
- Banco servido: `original/extraido/quizz/quizz-corrigido.json`; 417 perguntas, nove categorias e imagens associadas.
- Fluxo: categoria, temporizador desligado/30 s por pergunta, pergunta com imagem, quatro alternativas, feedback, avanço, pontuação, resultado, repetição e retorno ao catálogo.
- Recursos do Quiz e banco incluídos no shell offline do Service Worker (cache `v5-20261217`).
- Testes dedicados e validação geral/cache aprovados; deployment Vercel Production READY no commit `d35c604d1b36dcc34dbcad87147cbb563b5947a7`.
- Código: `public/quiz-sinais.js`, `public/quiz-sinais.css`; teste: `scripts/testar-quiz-sinais.js`; workflow: `.github/workflows/validar-quiz-sinais.yml`.


### Nota de publicação — Quiz de Sinais (17/12/2026)

A integração principal do Quiz está publicada em Vercel Production READY no commit `d35c604d1b36dcc34dbcad87147cbb563b5947a7`. A correcção adicional para permitir fallback offline do banco foi depois gravada na `main` (commit `42a246c474a740c0c8464915bef7804501888b3f`) e passou o teste dedicado no run `49981299305`. A tentativa de publicar esse último commit foi recusada pela API Vercel com HTTP 402 devido ao limite gratuito de 100 deployments por dia (recomendação do serviço: tentar após 24 horas). A funcionalidade principal do Quiz continua publicada e disponível online; o ajuste de fallback offline está no código validado da `main`, aguardando uma janela de deployment permitida.


## Adenda — correcção dos validadores CI (17/12/2026)

- **GER-049 concluída:** corrigida a regra de `scripts/validar-acompanhamento.js` para não tratar como erro uma etapa marcada «CONCLUÍDA POR ACEITAÇÃO DO PROPRIETÁRIO» quando a secção explicita que a validação prática está adiada. O teste automatizado cobre agora tanto este caso válido como a rejeição de etapas efectivamente concluídas que permaneçam no plano.
- `Validar acompanhamento` run [49984895003](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49984895003) SUCCESS.
- A execução Firebase revelou uma incompatibilidade externa recente: o Firebase CLI Emulator Suite instalado no CI já exige Java 25, mas o workflow ainda configurava Java 21. O workflow foi actualizado para Temurin 25; `Validar integração Firebase` run [49985263383](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49985263383) SUCCESS, incluindo os testes Authentication e Firestore nos emuladores.
- Commits de implementação: `a6ec0918` (validador), `89f85c1e` (teste), `30f1b3e8` (JDK 25). A documentação de conclusão foi registada em `HISTORICO.md`.



## Actualização ARQ-001A — 28/12/2026, 16:18 +02:00

A auditoria inicial da consolidação do backend identificou 17 ficheiros JavaScript de entrada em `api/` e 22 combinações método/rota no dispatcher Render. O dispatcher Render não reduz automaticamente as funções Serverless detectadas pela Vercel. O build actual apenas gera `public/api-config.js`; não consolida funções. O deployment Production `dpl_87ybhvFzgrRaQq1dS6GYXLxKdcm4` (commit `951e40f`) falhou com o limite de 12 funções do plano Hobby.

ARQ-001 permanece EM CURSO. A auditoria inicial foi documentada em `docs/ARQUITETURA-FINANCEIRA-E-CONSOLIDACAO-API.md`. Ainda não foram alterados handlers, rotas públicas, credenciais ou integrações externas. Próxima etapa: mapa de dependências/contratos e desenho do dispatcher único, seguido de testes de regressão.


## Decisão permanente do proprietário — Render (28/12/2026)

Render é a plataforma oficial e obrigatória para alojamento, build, runtime, configuração, publicação e operações de infraestrutura da ESTRADA-JB. Frontend `estrada-jb` (Static Site, `https://estrada-jb.onrender.com`, `srv-dcj9geugekts7396us5g`) e backend `estrada-jb-api` (Web Service, `https://estrada-jb-api.onrender.com`, `srv-dcj9k26gekts7397af4g`) estão ligados à `main` com auto-deploy. Vercel não deve ser usado como alojamento, backup, preview, build ou destino de API. Referências antigas são históricas. GitHub `main` é a fonte do código; Render é o runtime/publicação.

## Correcção operacional Render — 28/12/2026, 17:08 +02:00

Decisão do proprietário: Render é a única plataforma de alojamento, build, runtime, configuração e publicação da ESTRADA-JB. Frontend `estrada-jb` (`srv-dcj9geugekts7396us5g`) e backend `estrada-jb-api` (`srv-dcj9k26gekts7397af4g`) estão ligados à `main` com auto-deploy. Vercel não deve ser usado como backup, preview, build ou destino de API. Referências antigas ficam identificadas como históricas.

Foi corrigida a documentação central e operacional (`README.md`, `REGRAS.md`, `INSTRUCOES.md`, `PENDENTE.md`, `docs/MEMORIA-PROJETO.md`, `docs/ACOMPANHAMENTO/*`, especificação técnica, arquitectura financeira, Firebase, cache, ePay e painel administrativo). A tarefa ARQ-001 foi reorientada para o dispatcher Node e serviços Render, sem meta de funções Serverless Hobby.

Foi removida de `lib/epay.js` a dependência dos domínios/variáveis Vercel: `return_url` passa a apontar para o frontend Render e `callback_url` para o backend Render, com allowlist de origens. `scripts/testar-epay.js` foi actualizado para verificar estas origens e rejeitar domínios externos.

**Estado de publicação na última consulta:** o backend Render tinha o commit `f3100be` em `update_in_progress` e o commit `4f468f6` em `queued`; o frontend tinha o commit `d2c0606` em `build_in_progress` e o commit `4f468f6` em `queued`. Os workflows GitHub Actions `Validar integração Firebase` (run 52314539758) e `Validar acompanhamento` (run 52314539927) estavam `queued` no HEAD `4f468f6633400724b25484763638487eaa32419a`. Não declarar estas alterações como LIVE nem os testes como aprovados até consultar os resultados finais.

Não foram alterados segredos, variáveis privadas, credenciais ePay, Firebase, AdCash, planos ou dados financeiros. O backend Render existente não foi duplicado nem recriado.

## Decisão de sequência — 28/12/2026

- ARQ-001 foi retirada da lista de frentes activas; implementação e validações automáticas concluídas. Não reabrir sem evidência de defeito.
- Sequência: GER-048/ePay/Afiliados → DEF-008 integral → publicidade/navegação (adiada) → Android/validação final.
- Em DEF-008, nenhum controlo interactivo pode ficar sem função concreta; todos devem ter destino/acção, validação, feedback e teste. A revisão jurídica/factos externos não bloqueia o restante trabalho técnico.
- Nos levantamentos, concluir a lógica interna e deixar apenas a credencial do fornecedor e a adaptação específica à API externa como dependências.
