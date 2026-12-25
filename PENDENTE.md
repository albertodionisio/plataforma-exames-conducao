# PENDENTE — geral e interface

Leia `INSTRUCOES.md` antes de reservar uma tarefa. Formato e protocolo estão lá.

## GER-051 — banners promocionais, momento de apresentação e auditoria de valores inválidos
- Estado: IMPLEMENTADO NA MAIN — CI aprovado no commit `8164f4cfa8725e04c58169131b8893dd43d79bf7` (run 51845616452); frontend Render LIVE no commit `62e662a7a57911c826ee29fff59b58ef58644fe8`; backend a concluir o deployment documental. Validação visual global fica para a revisão final do proprietário.
- Objectivo: manter um único espaço promocional no fim do conteúdo principal, alternando entre (1) recomendação do próximo plano e (2) convite para o Centro de Afiliados.
- Regras implementadas nesta etapa: primeira entrada no catálogo mostra a recomendação de plano; cada regresso ao catálogo após sair alterna o banner; a escolha é guardada por UID; afiliado activo nunca vê convite de adesão; falha ao consultar o perfil não expõe o convite; plano Mensal Completo não recebe sugestão de upgrade; não mostrar promoções durante a resolução das perguntas nem na leitura do Código da Estrada.
- Pesquisa UX consultada: W3C WAI recomenda limitar interrupções; Texas A&M e WebAIM alertam para banner rotativo automático e recomendam controlo do utilizador; recomenda-se alternância apenas por navegação/entrada, nunca por temporizador ou durante tarefas de leitura/resolução. Fontes: https://www.w3.org/WAI/WCAG2/supplemental/patterns/o5p01-minimal-interruptions/ ; https://web.tamu.edu/best-practices/avoid-automatic-forwarding-content/ ; https://webaim.org/techniques/carousels/
- Erros confirmados nas capturas: operador unário `+` isolado na concatenação do ecrã inicial e resultado do Quiz de Sinais, gerando `0`; operador `+` isolado no cabeçalho do Código da Estrada, gerando `NaN`. Os três pontos foram corrigidos.
- Testes adicionados/actualizados: verificações do ecrã inicial do Quiz, resultado, cabeçalho PDF, elegibilidade/alternância/posição dos banners e scanner de operadores isolados em `app.js` e JavaScript activo de `public/`.
- Implementação reforçada: se a API não conseguir confirmar o perfil afiliado, o convite de afiliado não é mostrado e a recomendação de upgrade já calculada é preservada; a alternância não usa temporizador e respeita a navegação/quiz em curso. CI Firebase run 51845616452 SUCCESS, «Validar definições» run 51845616532 SUCCESS e «Validar acompanhamento» run 51845616490 SUCCESS no commit `8164f4cfa8725e04c58169131b8893dd43d79bf7`; inclui testes de UI, elegibilidade, scanner de valores inválidos, feedback, regras Firestore e emuladores. Falta a revisão visual global do proprietário após terminar o lote.
- Não alterar AdCash, checkout, preços, credenciais, APIs financeiras ou estado de assinaturas.

## ARQ-001 — consolidação do backend Hobby e Central Financeira
- Estado: DOCUMENTADO / APROVADO COMO DIRECÇÃO — ainda não implementado.
- Documento: `docs/ARQUITETURA-FINANCEIRA-E-CONSOLIDACAO-API.md`.
- Âmbito: reduzir e consolidar funções Serverless para respeitar o plano Vercel Hobby, preservando rotas e funcionalidades; manter ePay para recebimentos; preparar PawaPay para levantamentos móveis, sujeito a elegibilidade/contrato; preparar AdCash Reporting API; criar a Central Financeira no GER-048.
- A Central Financeira deverá separar receitas de assinaturas, receitas publicitárias, levantamentos, comissões, taxas/despesas, movimentos e relatórios/reconciliação. Não somar valores de naturezas diferentes nem duplicar movimentos.
- Meta preliminar de arquitectura: 8–10 funções, confirmada apenas após auditoria do build Vercel. O inventário preliminar indicou 17 ficheiros em `api/`; ficheiros não equivalem automaticamente à contagem final de funções.
- Próximas etapas: auditar todas as rotas e configuração Vercel; mapear contratos; desenhar dispatcher; consolidar; testar segurança/idempotência/webhooks; executar CI; obter Production READY; validar visualmente.
- Não contratar Pro, alterar configurações/credenciais Live, efectuar transferências ou declarar AdCash/PawaPay activos sem autorização e validação. A documentação não significa implementação.

## ARQ-001 — consolidação do backend Hobby e Central Financeira
- Estado: DOCUMENTADO / DIRECÇÃO APROVADA — implementação ainda não iniciada.
- Documento principal: `docs/ARQUITETURA-FINANCEIRA-E-CONSOLIDACAO-API.md`.
- Objectivo prioritário: manter a plataforma no Vercel Hobby e reorganizar a arquitectura para respeitar o máximo observado de 12 funções Serverless por deployment. Meta de trabalho: 8–10 funções, confirmada pela contagem real do build.
- Inventário preliminar: 17 ficheiros em `api/`; não assumir que isso equivale automaticamente a 17 funções geradas.
- Não contratar Pro nesta fase, não migrar de fornecedor sem autorização, não remover funcionalidades e não confundir limite de funções com limites diários de deployment/build.
- A consolidação deverá usar dispatchers por domínio e módulos internos separados, preservando URLs, métodos, payloads, autenticação, permissões, CORS, webhooks assinados, idempotência e transacções.
- Fornecedores: ePay para recebimentos/assinaturas; AdCash Publisher Reporting API para receitas publicitárias; PawaPay para levantamentos móveis, sujeito a elegibilidade, contrato e cobertura de M-Pesa/e-Mola.
- Dashboards reservados: Visão Financeira Geral; Assinaturas ESTRADA-JB; ePay · Recebimentos; AdCash · Publicidade; PawaPay · Levantamentos; Afiliados · Comissões; Taxas e Despesas; Movimentos Financeiros; Relatórios e Reconciliação.
- A integração ePay já tem contexto/código de sincronização administrativa e saldo; a tarefa é auditar e completar o dashboard próprio, sem duplicar a lógica existente. A página AdCash será nova e server-side. PawaPay depende de confirmação comercial e técnica.
- Tarefas reservadas: ARQ-001A auditoria; ARQ-001B desenho; ARQ-001C consolidação; FIN-001 ledger; FIN-002 ePay; FIN-003 AdCash; FIN-004 PawaPay; FIN-005 receitas de assinaturas; FIN-006 afiliados/movimentos; FIN-007 Central Financeira GER-048; QA-001 testes/CI/deployment; QA-002 validação operacional.
- Regras contabilísticas: separar receita de assinaturas e publicidade; distinguir bruto, taxas reais, líquido calculável, reembolsos, comissões, despesas, reservas e levantamentos; evitar dupla contagem; nunca estimar campos ausentes.
- Segurança: segredos apenas em variáveis privadas; dashboards restritos a administradores autorizados; carteiras mascaradas; webhooks validados; operações financeiras idempotentes; nenhuma transferência real sem autorização.
- Critérios de fecho: todas as rotas preservadas; CI aprovado no commit final; deployment Hobby Production READY; contagem real abaixo de 12; dashboards com dados reais e data de sincronização; validação visual/funcional documentada.
- Não considerar esta reserva como implementação, integração activa ou deployment concluído.

## DEF-008 — conclusão e actualização de Definições, Ajuda, Publicidade e Planos
- Estado: EM CURSO — implementação de Definições/Ajuda/feedback e inventário histórico de 15 posições na main; CI «Validar definições» run 51845616532 e «Validar integração Firebase» run 51845616452 SUCCESS no commit `8164f4cfa8725e04c58169131b8893dd43d79bf7`. Frontend Render LIVE no commit documental `62e662a7a57911c826ee29fff59b58ef58644fe8`; backend a concluir deployment do mesmo commit. Restam reconciliação de posições/scripts e revisão jurídica.
- Detalhe e critérios: `docs/definicoes/PENDENTE.md` e `docs/definicoes/DEF-008.md`.
- Inclui: revisão de conteúdos e políticas; Termos e Privacidade; botões/atalhos funcionais; formulário de feedback/reporte; secção de Publicidade com quadros vazios individuais (largura × altura em px) para cada posição realmente configurada, substituídos pelo criativo só após integração e renderização confirmadas; documentação dos pacotes no topo de Planos.
- Executar por etapas e não marcar como activo qualquer anúncio, formulário ou documento sem confirmação funcional/factual. Não inventar preços, posições, benefícios ou afirmações legais.

## BE-003 — fundação segura do sistema de afiliados
- Estado: EM CURSO — ChatGPT-1 — 2026-12-25 22:22 +02:00 — ficheiros: `lib/epay.js`, `lib/affiliates.js`, `api/affiliates/`, `api/admin/affiliates/`, `api/payments/webhook.js`, `firestore.rules`, testes de afiliados/ePay e workflow Firebase — último sinal: 2026-12-25 22:48 +02:00.
- Parcial: motor de comissão e ledger; atribuição única; níveis permanentes e histórico de progressão; reversão idempotente em eventos ePay de cancelamento/reembolso e endpoint administrativo; levantamento mínimo de 21 MT com taxa de 21%; APIs de perfil, atribuição, painel, levantamento e revisão manual; regras Firestore server-only; interfaces de afiliado e proprietário ligadas por FE-016. CI Firebase run 51449747817 SUCCESS no commit 4c5b4fd e run 51450453069 SUCCESS no commit 733e331 (incluiu motor, regras, UI, histórico de níveis, reversões ePay, saques e emuladores). Run 51450931329 SUCCESS no commit 5b5cf03, incluindo painel, métricas, histórico de níveis e first-touch. Depois desse run houve apenas ajustes pequenos de normalização do estado e datas do histórico; não foi repetido o CI após esses dois commits. CI Firebase run 51845616452 SUCCESS no commit `8164f4cfa8725e04c58169131b8893dd43d79bf7`; passaram ledger, níveis, reversões, levantamentos, ePay, regras Firestore/emuladores, UI afiliados, feedback, finanças e scanner de valores inválidos. Frontend Render LIVE no commit `62e662a7a57911c826ee29fff59b58ef58644fe8`; backend a concluir deployment do mesmo commit. Testes com transacções/levantamentos reais não foram executados. Testes com transacções/levantamentos reais não foram executados.
- Pedido: implementar a lógica server-side do programa de afiliados ESTRADA-JB, conforme `Sistema_de_Afiliados_Plataforma_Exames.pdf` e decisões posteriores do proprietário.
- Regras confirmadas: comissão de 15% / 20% / 25%; 7 primeiros indicados com primeira compra paga para Nível 2 e mais 10 primeiras compras pagas desde o Nível 2 para Nível 3; comissão sobre o preço total do primeiro plano pago; cada UID indicado conta uma única vez; renovações não geram comissão nem contam para nível; comissão revertida em reembolso/cancelamento da primeira compra; níveis permanentes após alcançados; mínimo de levantamento 21 MT; taxa de levantamento 21% sobre o montante pedido, calculada e mostrada antes da confirmação; meios M-Pesa e e-Mola.
- Âmbito desta etapa: atribuição fixa de afiliado no registo, código/link único, prevenção de auto-indicação e atribuições duplicadas, ledger imutável/idempotente, processamento apenas após confirmação ePay validada, reversões idempotentes, saldo e progresso por UID, pedidos de levantamento protegidos e revisão administrativa/manual. Não executar transferências nem automatizar pagamentos.
- Segurança: UID sempre derivado do Firebase ID token; nunca confiar no UID enviado pelo browser; regras Firestore deny-by-default para dados financeiros; operações monetárias em transacções Firestore; não alterar preços, credenciais, segredos, planos ou configuração Live.
- Dependência: a interface de registo/painel está integrada em ficheiros próprios, sem alterar `app.js` nem `styles.css` reservados por GER-048.
- Limitação registada: o prazo de maturação de 7–14 dias consta apenas como recomendação aberta no PDF e não foi activado; as comissões ficam disponíveis após confirmação ePay e podem ser revertidas por movimento compensatório. Não foram efectuadas transferências.
- Pronto quando: CI final aprovado; validar primeiro pagamento, renovação, repetição/concor­rência de webhook, reembolso, auto-indicação, atribuição fixa, progressão, saldo/saque e isolamento por UID. A publicação Production e a validação visual serão reportadas separadamente.

## Geral (GER-)

**Decisão do proprietário (13/12/2026): GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043 aceites como válidas/concluídas. A confirmação prática dessas funcionalidades será feita pelo proprietário depois da compilação do APK; não são bloqueios activos nem devem voltar a ser listadas como pendentes.**


## GER-049 — Resiliência do SDK Firebase no Android instalado
- Estado: IMPLEMENTAÇÃO NA MAIN — deployment Production READY no commit `a8c254851e87c2afdc6e28487ffcbcfea7f909fe`; workflow Firebase run `50755503323` SUCCESS, incluindo autenticação por telefone e Authentication/Firestore nos emuladores; «Validar exames» run `50755265291` SUCCESS, incluindo cache. Falta o teste no Android instalado.
- Evidência: as capturas de 20/12/2026 mostram a aplicação instalada num Android com sinal 3G, sem biblioteca Firebase disponível para a aplicação; o Exame 1 e a página Entrar falharam antes de apresentar o formulário de autenticação.
- Auditoria do código: os três SDKs compatíveis eram carregados directamente de `www.gstatic.com`, fora da cache same-origin do Service Worker. Se o CDN externo falhasse ou demorasse no dispositivo, `window.firebase` ficava indisponível e o início do exame era bloqueado.
- Correcção: servir os mesmos bundles oficiais Firebase 13.3.0 por proxy same-origin Vercel/ jsDelivr, incluir os três ficheiros no shell da cache e permitir a sua cache sem abrir a cache a endpoints privados de autenticação/Firestore.
- Critério de saída: workflows Firebase/cache/exames SUCCESS; deployment Production READY; confirmar no Android instalado que o SDK carrega, a sessão Firebase é reconhecida e o Exame 1 inicia. As fotografias identificam o sintoma, não provam por si só a causa de rede.

## GER-039 — Fase 5.2: pacote Android (TWA) ESTRADA-JB
- Estado: AGUARDA O PROPRIETÁRIO — única acção actualmente necessária: compilar/gerar o APK no PWABuilder e enviar a impressão digital SHA-256 do certificado de assinatura. Depois disso, a equipa executa o gerador de `assetlinks.json`, publica a associação e prepara a validação final.
- Guia: `docs/android/GUIA-GERAR-APK.md`. Decisões aprovadas: TWA, APK directo, pacote `mz.estradajb.app` e orientação do ecrã.
- Preparação já presente na `main`: manifesto, ícones, `scripts/gerar-assetlinks.js`, configuração de `/.well-known/` e guia. Este ambiente não consegue compilar o APK (sem Android SDK/rede de build).
- **Pendente do proprietário:** gerar o APK e fornecer a SHA-256. Não guardar keystore nem palavras-passe no repositório.
- Cuidados: nunca guardar a chave de assinatura (keystore) nem palavras-passe no repositório; sem Google Play nem custos sem autorização.

## Validações práticas — depois da compilação do APK
- Os testes manuais e a confirmação prática de GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043 ficam agrupados para execução pelo proprietário directamente na versão APK instalada.
- Incluem: alternância de contas/cache, sincronização entre dispositivos, acesso e desempenho, apresentação visual e os dois testes ePay Sandbox (fluxo completo e retry/idempotência).
- Estas verificações não são tarefas para executar agora nem bloqueiam a compilação. Não efectuar pagamentos Live nem alterar preços/credenciais.


- Estrutura actualizada: 15 posições tipadas — Display 728×90 no topo do catálogo e no Quiz, e 728×90 em cabeçalhos compatíveis; outras posições reservam 300×250, 250×250 ou 350×220 conforme o inventário. A dimensão é indicada no marcador e a proporção não é deformada.
- Política: Free = 15 posições; Semanal Básico = 9; Semanal Completo = 6; Mensal Básico = 3; Mensal Completo = 0. O Mensal Completo não recebe sequer contentores publicitários no DOM, para que o conteúdo ocupe o espaço normalmente. O estado da subscrição é validado antes de autorizar posições; durante a validação ou falha de leitura, os espaços ficam ocultos.

## PUB-003 — quadros visuais nos locais reservados a anúncios
- Estado: IMPLEMENTADO NO CÓDIGO; testes automáticos aprovados; validação visual em produção pendente.
- Objectivo: mostrar, nas próprias páginas e nos locais de inserção já definidos, um quadro ilustrativo que permita identificar visualmente cada espaço publicitário antes de existir criativo real.
- Apresentação: etiqueta superior «ADS · PUBLICIDADE»; no centro, a dimensão correspondente, em píxeis (largura × altura); moldura clara discreta, consistente com os quadros identificadores já usados no conteúdo dos exames.
- Formatos: 300×250, 728×90, 300×100 e 250×250, sempre ligados à posição própria. O marcador desaparece visualmente quando o criativo real ocupa o contentor.

## FIN-003 — Dashboard AdCash · Publicidade
- Estado: EM CURSO — ChatGPT-1 — 2026-12-24 — ficheiros reservados: `app.js`, `styles.css`, `api/admin/overview.js`, `lib/adcash-reporting.js`, `scripts/testar-adcash-reporting.js`, `scripts/testar-adcash-dashboard-ui.js`, `.github/workflows/validar-firebase.yml` e `docs/admin/PAINEL-ADMINISTRACAO.md` — último sinal: 2026-12-24.
- Parcial implementado: cliente server-side da Publisher Reporting API v2 em `lib/adcash-reporting.js` (troca de token, cache de access token, Bearer, relatórios por data/dimensão, filtros, paginação, saldo, moeda e cobertura de métricas); ramo `source=adcash` na função existente `/api/admin/overview` (sem nova Serverless Function); separador AdCash no GER-048 com ganhos reportados, cliques, impressões/visitantes quando disponíveis, saldo, agrupamentos, filtros temporais, paginação e CSV. O texto de configuração em falta foi corrigido para indicar o ambiente do backend, sem direccionar para Vercel; teste de interface actualizado. Commit de alinhamento Render `4f24a463881bdb3f4cc42ef24ab30bdc9623d78e`, publicado LIVE no backend e frontend Render. Workflow Firebase run `51735680058` SUCCESS e acompanhamento run `51735680136` SUCCESS; o run Firebase inclui os testes do cliente AdCash, cobertura de métricas, retry/backoff, interface, painéis de assinaturas/ePay, afiliados e emuladores: https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/51735680058. A variável `ADCASH_REPORTING_API_TOKEN` não aparece na lista de variáveis directas do serviço Render consultada; essa listagem não inclui variáveis de grupos de ambiente ligados, pelo que é necessário confirmar no painel se existe um grupo associado antes de concluir que o token está ausente. A leitura de dados reais continua por validar.
- Dependências concluídas: FIN-005 (Assinaturas) e FIN-002 (ePay) implementadas e com CI SUCCESS. O código AdCash, ePay e assinaturas já está incluído nos deployments Render LIVE; o limite de 12 funções do Vercel Hobby não bloqueia a publicação no Render.
- Objectivo: dashboard de receitas publicitárias e métricas reais usando a Publisher Reporting API v2 oficial da AdCash. Reutilizar `/api/admin/overview?source=adcash` como rota existente; não criar uma nova função Serverless.
- Documentação oficial pesquisada e registada em `docs/admin/PAINEL-ADMINISTRACAO.md`: token Reporting API trocado em `POST /auth/token`, access token Bearer de 15 minutos, limite 60 pedidos/minuto; `GET /publishers/reports` com datas, dimensões e filtros; `GET /publishers/balance`.
- Relatórios: earnings, cliques, impressões e visitantes únicos apenas quando devolvidos; agrupamento por data e zona; respeitar o máximo de duas dimensões, o limite temporal de 120 dias, paginação e moeda devolvida pela API (não assumir MZN nem converter sem fonte FX).
- Segurança: token de Reporting API apenas em variável privada `ADCASH_REPORTING_API_TOKEN`; nunca no browser/repositório/logs. Se não estiver configurado, apresentar estado explícito sem inventar dados. Cache de access token e tratamento de HTTP 429.
- Critérios de conclusão: testes de autenticação/token, normalização de relatórios, moeda, métricas ausentes, intervalo de datas, paginação, autorização do proprietário e integração visual aprovados. Sem dados reais até o proprietário configurar o token no backend Render.
- Não declarar receitas confirmadas quando a API só fornece earnings/reporting; distinguir receita reportada e saldo de conta.
- Nota de publicação global: o deployment Production `dpl_FCG6eAAMefFPYChxTmsE1nYwPvZ3`, commit `4f25528a7317f92b88eb3e22869a507a85c50526`, terminou `ERROR` com `exceeded_serverless_functions_per_deployment`: «No more than 12 Serverless Functions can be added to a Deployment on the Hobby plan». O build compilou, mas a publicação foi rejeitada no patchBuild. Não foi adicionado endpoint Serverless pelos dashboards; a consolidação da arquitectura continua necessária. A variável `ADCASH_REPORTING_API_TOKEN` também não aparece na lista de variáveis directas consultada; grupos de ambiente ligados não são incluídos nessa listagem.

## GER-048 — Painel de Administração do proprietário

- Estado: **EM CURSO — primeira fase em conclusão técnica; validação final pendente**.
- A autorização server-side está implementada em `lib/admin.js`, comparando o UID autenticado com `ADMIN_OWNER_UID`. O proprietário já configurou a variável no ambiente de produção; não pedir nem expor o valor.
- O painel tem as secções Visão geral, Utilizadores, Assinaturas, Pagamentos e Relatórios. Não deve existir uma secção «Exames» na navegação.
- Utilizadores, Assinaturas e Pagamentos são read-only e têm pesquisa, filtros aplicáveis, detalhes por registo e paginação por cursor. A API projecta apenas campos administrativos e limita a pesquisa a 5.000 documentos por pedido.
- Relatórios apresentam contagens operacionais por período seleccionado, incluem intervalo personalizado e exportação CSV com protecção contra fórmulas em folhas de cálculo.
- A entrada «ADM; JJB» abre o fluxo de autenticação dedicado, reutilizando Firebase e o botão Google normal. Entrar pelo login normal não concede modo administrativo; o servidor valida sempre o UID.
- A visão geral, os gráficos e os campos financeiros estão implementados. A série de assinaturas usa agora `payment_transactions.paidAt`, contando cada pagamento confirmado/renovação; receita permanece bruta e taxa/líquido só são mostrados com dados reais completos da ePay.
- A ePay é a fonte de verdade financeira e a sua confirmação foi dada pelo proprietário em 21/12/2026. Não solicitar nova confirmação sem surgir uma divergência concreta. Não calcular taxa fixa de 8% nem líquido de 92%; os campos de taxa e líquido só podem reflectir dados reais devolvidos pela ePay.
- **Validação ainda necessária nesta primeira fase:** executar a sincronização com sessão real do proprietário; testar a recusa de conta comum; validar o painel em telemóvel e computador. A confirmação da ePay foi dada pelo proprietário em 21/12/2026 e não deve voltar a ser apresentada como pendência.
- O workflow Firebase run `50751740382` falhou no teste `scripts/testar-admin-auth.js`, antes de executar os restantes testes. A causa foi uma expectativa antiga (`data-admin-module`) incompatível com o HTML actual (`data-action='admin-module' data-module=...`); o teste foi alinhado no commit `43d8d097730a4c122537d32f9bc3bd13626e0695`. A nova execução `50755503323` já passou pelo teste administrativo, métricas, sincronização ePay, listagem/paginação, integração ePay, retries, estado de pagamento, sincronização multi-dispositivo, API de sincronização, validação de email e configuração Firebase. O workflow Firebase run `50755503323` terminou SUCCESS, incluindo Auth por telefone e Authentication/Firestore nos emuladores isolados. Os testes administrativos e financeiros, integração ePay sem chamadas externas, retries, sincronização e configuração Firebase também passaram.
- **Publicação actualizada (21/12/2026):** Production READY no commit `a8c254851e87c2afdc6e28487ffcbcfea7f909fe`, deployment `dpl_5pL7goEzSQQxwJiWYaCK1CC2NiUD`, alias oficial atribuído e `aliasError: null`. A `main` avançou até ao commit `f9575f9ba8a5cd1cb0b89216dc70fd4288711401`, com correcções de testes e resumo dos planos; o check Vercel indica `build-rate-limit`, pelo que estes commits posteriores ainda não estão publicados. Não alterar plano/limites nem repetir tentativas sem autorização.
- A publicidade está a ser concluída em paralelo conforme a instrução mais recente do proprietário.

### GER-048 — Separação dos acessos normal e administrativo — IMPLEMENTADA NO CÓDIGO (20/12/2026)
- O botão «ADM; JJB» abre a rota/página própria `#/admin-login`, com identificador Gmail/email ou número de telefone, palavra-passe e botão «Continuar com Google».
- O formulário administrativo não apresenta registo de nova conta nem recuperação de palavra-passe; inclui ligação de regresso ao login normal.
- O login normal continua na rota `#/entrar`. Uma sessão iniciada normalmente continua no fluxo normal; só a entrada pela rota ADM inicia a tentativa de abrir o painel, que permanece protegida por validação server-side de `ADMIN_OWNER_UID`.
- Removido o módulo «Exames» da navegação e das métricas visíveis do painel. Os módulos apresentados são Visão geral, Utilizadores, Assinaturas e Pagamentos.
- **Pendente:** validar os dois percursos em dispositivo real: proprietário a entrar pelo login normal (deve ficar como utilizador) e proprietário a entrar pelo ADM; JJB (deve abrir o painel); conta comum pelo ADM (deve receber recusa). Confirmar também login administrativo por email/palavra-passe, telefone/palavra-passe e Google conforme os métodos associados à conta proprietária.


### GER-048 — Gráficos de evolução (20/12/2026)
- Implementados no código os gráficos de linhas da visão geral: novos utilizadores, assinaturas efectivamente activadas (incluindo renovações), pagamentos confirmados e receita bruta paga. Assinaturas e pagamentos usam séries distintas (`subscriptionActivated` vs. todos os pagamentos pagos), evitando dois gráficos iguais. Se o período actual tiver zero registos mas o anterior tiver actividade, a linha mantém-se visível em zero e a comparação mostra a descida; só se omite utilizadores quando ambos os períodos estão vazios.
- As séries são agregadas por intervalo seleccionado (24h, 7, 15 ou 30 dias) e incluem comparação com o período anterior equivalente. A linha reflecte os registos reais; sem observações positivas, o gráfico não é desenhado.
- Taxa ePay e valor líquido não são estimados: só aparecem quando todos os pagamentos do período têm os valores reais guardados.
- Limitações explícitas: a série de assinaturas conta pagamentos confirmados e renovações registadas em `payment_transactions.paidAt`; pagamentos externos sem referência ESTRADA-JB não entram automaticamente. O gráfico financeiro mostra receita bruta.
- **Validação ainda pendente:** o CI Firebase run `50755503323` passou; falta a sincronização autenticada na sessão real do proprietário e a verificação visual das linhas, escalas e comparações em produção. Não pedir nova confirmação da ePay.

### GER-048 — módulos operacionais, pesquisa e paginação — IMPLEMENTAÇÃO PARCIAL (20/12/2026)
- Actualizado `api/admin/list.js`: consulta de utilizadores, assinaturas e pagamentos com pesquisa textual, filtros por estado/plano/período, consulta individual por identificador e paginação por cursor. O endpoint continua read-only e exige autorização server-side do proprietário.
- Actualizado `app.js`: os três módulos apresentam campos de pesquisa/filtros, tabela com colunas próprias, detalhes expansíveis por registo e navegação entre páginas.
- `styles.css`: ferramentas e detalhes adaptáveis a ecrãs móveis.
- O endpoint limita cada pesquisa a 5.000 documentos examinados por pedido; quando esse limite é atingido, informa o utilizador para refinar os filtros. Não é uma pesquisa indexada de texto integral.
- **Estado actualizado:** os testes automáticos de autorização do proprietário, métricas financeiras, sincronização ePay e listagem/paginação administrativa já estão integrados no CI; permanecem a validação de endpoints reais e a apresentação visual.


### GER-048 — Relatórios operacionais — IMPLEMENTAÇÃO INICIAL (20/12/2026)
- Adicionado o módulo «Relatórios» à navegação. Usa o endpoint protegido de visão geral e apresenta indicadores operacionais por período seleccionado, sem substituir a reconciliação ePay.
- **Concluído no código:** intervalo personalizado, indicadores e exportação CSV com protecção contra fórmulas. Falta confirmar os dados e a apresentação em produção.

## Actualização técnica — ePay, gráficos e publicidade (20/12/2026)

- **ePay:** a rota administrativa protegida `POST /api/admin/epay-sync` consulta a listagem oficial paginada (`GET /payments`, 100 por pedido), reconcilia cada `external_reference` com a transacção local e actualiza o estado/assinatura de forma idempotente. O painel percorre automaticamente os cursores até terminar, fazendo um pedido por lote para evitar timeout. Não fica limitada a transacções que já tenham `providerPaymentId` local.
- Foi adicionado ao painel o botão «Sincronizar agora», com resumo de transacções verificadas, actualizadas, não correspondentes e falhadas. A sincronização não cria transacções nem altera valores cobrados.
- **Dados financeiros:** taxa (`fee`) e líquido (`net_amount`) são guardados apenas quando devolvidos pela ePay; só são apresentados como totais do período quando todas as transacções pagas desse período têm o campo correspondente. O endpoint consulta `GET /balance`, normaliza aliases de saldo disponível, pendente/em maturação e em trânsito (incluindo campos em cêntimos) e guarda o último snapshot em `admin_financial_snapshots/epay_balance`, que o painel lê mesmo após recarregar. Não estima 8%.
- **Limite conhecido:** pagamentos ePay sem referência ESTRADA-JB válida não são associados automaticamente; ficam identificados para investigação. A execução real autenticada ainda precisa de confirmar que a conta ePay devolve a listagem e o saldo no formato documentado. Não declarar reconciliação total antes dessa confirmação.
- **Gráficos:** linhas de utilizadores, pagamentos, assinaturas/renovações e receita bruta estão implementadas com comparação entre períodos; ainda dependem da confirmação dos dados reais no painel.
- **Painel:** a sincronização financeira está ligada à interface, mas o login do proprietário, a recusa de contas comuns, os endpoints com dados reais e a apresentação em telemóvel/computador continuam a exigir validação prática.


## Estado de execução — 20/12/2026, após implementação financeira e publicidade

- A `main` contém a sincronização paginada ePay, o botão administrativo, a consulta de saldo, a série de assinaturas baseada em pagamentos confirmados e a correcção dos fallbacks publicitários.
- CI mais recente observado: o workflow «Validar publicidade e planos» passou (sintaxe, dimensões, elegibilidade por plano e Mensal Completo sem anúncios). O workflow Firebase mais recente passou pelos testes de autorização administrativa, métricas financeiras, sincronização ePay, listagem/paginação, integração ePay e restantes testes sem chamadas externas; os emuladores ainda estavam a concluir na última consulta.
- «Validar catálogo imediato»: uma execução anterior falhou apenas na auditoria estática do splash, por expectativa desactualizada (`position: static`); a expectativa foi corrigida para o layout actual (assinatura centrada na zona inferior). A nova execução ainda aguarda resultado.
- **Publicação:** o último deployment Production READY observado é `cb5a10be8914c76845205e398421057e45913495` (URL de deployment `plataforma-exames-conducao-60dltldkd-jjb18.vercel.app`). A `main` actual contém alterações posteriores e ainda não tem deployment correspondente. A tentativa manual anterior foi recusada com HTTP 402 pelo limite diário de deployments; não alterar plano ou limites.
- Permanecem pendentes: publicar a `main` actual quando a plataforma permitir; executar a sincronização autenticada da ePay e confirmar o saldo real; observar os criativos reais; testes manuais de login proprietário/conta comum e validação visual em telemóvel/computador.

- **Saldo ePay:** a resposta é agora normalizada para reconhecer os aliases documentados de saldo disponível, valores pendentes/em maturação e valores em trânsito, incluindo variantes expressas em cêntimos. Assim, a interface não depende de um único nome de campo. A confirmação dos montantes reais continua dependente de uma resposta autenticada da conta ePay.

- **Testes de gráficos:** criada a biblioteca pura `lib/admin-analytics.js` e o teste `scripts/testar-admin-analytics.js`, integrado no CI. Verifica séries independentes de assinaturas e pagamentos, contagem de renovações activadas, receita bruta, omissão de taxa/líquido parcial e tendência descendente quando o período actual tem zero registos.

- **Reconciliação de registos históricos:** cada pagamento associado por referência passa a guardar sempre o identificador ePay, ambiente e tipo de pagamento, mesmo quando a assinatura já estava activada; os campos de taxa/líquido e a marca de sincronização financeira só são gravados quando a ePay os devolve.


## PUB-002 — alteração do primeiro espaço do catálogo (21/12/2026)
- O espaço superior do catálogo de exames passa a Display 728×90 px, mantendo a mesma posição e as regras de elegibilidade por plano.
- Até a nova zona ser configurada no ambiente de build, o quadro 728×90 permanece visível como reserva; não declarar criativo real activo.


## FE-016 — registo com código de convite e painel do afiliado
- Estado: EM CURSO — ChatGPT-1 — 2026-12-25 22:22 +02:00 — ficheiros: `index.html`, `public/afiliados/`, `scripts/testar-afiliados-ui.js`, `.github/workflows/validar-firebase.yml` e documentação — último sinal: 2026-12-25 22:42 +02:00.
- Pedido: integrar o programa de afiliados na experiência da plataforma, sem alterar áreas administrativas alheias ao âmbito; a integração do separador Feedback em `app.js` e o estilo da tabela em `styles.css` foram alterações pontuais autorizadas por DEF-008, sem modificar os restantes módulos de GER-048.
- Inclui: guardar código do link por até 30 dias; campo opcional no formulário de criação de conta; atribuição apenas na sessão de criação e uma única vez; painel do afiliado com nível, progresso, saldo, link/código copiáveis, indicados, comissões, histórico e pedido de levantamento; pré-visualização clara do valor, taxa de 21% e líquido; histórico de saques; ligação de navegação; banner promocional para utilizadores ainda não afiliados, junto ao banner de planos, com CTA para adesão; layout coerente com a identidade ESTRADA-JB.
- Segurança: todos os dados financeiros vêm das APIs autenticadas; não ler colecções privadas directamente no browser; não expor dados pessoais dos indicados; não automatizar pagamentos.
- Parcial: link de navegação; campo opcional de convite com persistência até 30 dias; painel do afiliado com nível, histórico de progressão, saldo, código/link copiáveis, indicados, ledger e levantamentos; pré-visualização da taxa/líquido; página do proprietário para revisão manual. Acrescentado no código um banner de convite, posicionado a seguir ao banner de planos, com apresentação a visitantes e contas sem perfil de afiliado; contas já afiliadas são verificadas pela API autenticada e não recebem a promoção. Fecho persistente por utilizador/visitante. Teste de interface corrigido e reforçado para impedir `NaN`/saldo ausente apresentado como zero. CI Firebase run 51845616452 SUCCESS, «Validar definições» run 51845616532 SUCCESS e «Validar acompanhamento» run 51845616490 SUCCESS no commit `8164f4cfa8725e04c58169131b8893dd43d79bf7`. Frontend Render LIVE no commit `62e662a7a57911c826ee29fff59b58ef58644fe8`; backend a concluir o deployment documental. Ficam para a revisão final do proprietário os testes visuais globais e operações comerciais reais autorizadas.
- Pronto quando: CI final aprovado; confirmar em telemóvel e computador registo com código, criação de perfil, cópia de link, painel, pedido de saque e gestão do proprietário.
- Dependência: a autorização de registo e APIs é BE-003; não tocar em ficheiros reservados por GER-048.


## GER-048 / FIN-008 — simplificação dos dashboards de receita
- Estado: IMPLEMENTADO NA MAIN E PUBLICADO — commit `bfa7fd8122db7df78000c75a605c1db2e80d3917`, deployment Render `dep-dcn2f1uu5ums73eveml0` LIVE; workflow Firebase run `51754438739` SUCCESS e acompanhamento run `51754438683` SUCCESS. Falta a validação autenticada com dados ePay reais.
- Decisão do proprietário: **AdCash não deve ser alterado**. Preservar integralmente o dashboard actual, incluindo impressões, CPM, cliques, receitas, saldo, zonas, filtros e restantes relatórios.
- Alterar apenas o dashboard geral do administrador e as áreas ePay/Receitas para se concentrarem nos dados monetários: receita bruta, taxas reais ePay, recebimento líquido, pagamentos confirmados, receita por plano, pagamentos/receita por ano e movimentação do saldo ePay (disponível, em maturação e em trânsito, quando fornecidos).
- Acrescentados os períodos «Este ano», «Ano anterior» e «Todo o histórico» para permitir a consulta anual sem inferir datas. A agregação por ano usa a data real `paidAt` e deduplica por referência/ID; taxa e líquido continuam indisponíveis quando os dados reais não cobrem todos os pagamentos do grupo.
- O botão **«Actualizar dados»** percorre a listagem paginada oficial da ePay, reconcilia os registos correspondentes, actualiza o snapshot de saldo e recarrega os indicadores. Deve mostrar progresso/erro e nunca simular sucesso. O botão de actualização está previsto na visão geral, ePay e receitas de assinaturas.
- A tabela de movimentação ePay foi simplificada para data, referência, bruto, taxa, líquido e estado. O dashboard geral removeu métricas operacionais de utilizadores/exames/assinaturas e mantém apenas indicadores e gráficos financeiros.
- Ficheiros alterados: `app.js`, `lib/admin-metrics.js`, `lib/admin-subscription-finance.js` e testes financeiros/administrativos. O ramo de apresentação e a lógica do módulo AdCash não foram intencionalmente alterados.
- Critérios ainda pendentes: entrar com a conta proprietária; testar «Actualizar dados» com ePay real; confirmar valores e timestamps. A comparação do código confirmou que o bloco AdCash em `app.js` permaneceu byte-a-byte igual ao anterior. A listagem de variáveis directas do backend Render não mostra `EPAY_SECRET_KEY`; variáveis herdadas de grupos não aparecem nessa listagem, pelo que é necessário confirmar no ambiente/grupo antes da sincronização real. Não declarar dados reais confirmados antes desses testes.


## GER-050 — recuperação do cartão virtual ePay e evolução do dashboard de recebimentos
- Estado: EM CURSO — ChatGPT-1 — 2026-12-25 14:43 +02:00 — ficheiros: `app.js`, `admin-finance-design.css`, `scripts/testar-admin-epay-dashboard.js`, documentação — último sinal: 2026-12-25 14:43 +02:00.
- Parcial: cartão virtual azul com chip dourado/contactless e seta recuperado, saldo e sincronização integrados; indicadores de pagamentos confirmados, pendentes e falhados acrescentados. Teste dedicado, suite Firebase e validação de acompanhamento SUCCESS no commit `84ad0fd61f38c471b34a1f814daf82bbca2234d3`; deployment Render frontend `dep-dcn68cr8570s738jfs1g` LIVE. Falta validação visual autenticada; gráfico diário comercial, taxa de aprovação e reembolsos ficam bloqueados até existir série de pagamentos comerciais reconciliada e suporte de dados/API, sem incluir testes por classificar.
- Pedido do proprietário: adaptar o dashboard ePay à referência de recebimentos enviada; recuperar o cartão virtual azul ESTRADA·JB/ePay com chip dourado e símbolo contactless, corrigindo o recorte anterior.
- Escopo: cartão virtual original com chip completo, saldo disponível, titular mascarado e estado/data de sincronização; filtros temporais; indicadores de recebimentos confirmados, pendentes e falhados; gráfico diário apenas com séries provenientes de dados reais; tabela de transacções recentes com estado, referência, data, bruto, taxa e líquido. Preservar sincronização, paginação, filtros, exportação CSV e APIs existentes.
- Limites: AdCash intocado; não criar endpoints Serverless novos; não inventar valores, taxa, reembolsos ou série diária; não incluir pagamentos de teste na receita comercial sem classificação auditável. Não efectuar operações financeiras.
- Critérios: teste dedicado actualizado e aprovado, validação CI, confirmação do commit e deployment Render; validação visual autenticada fica explicitamente pendente se não houver sessão/captura real.
- Evidência visual original: `docs/anexos/2026-12-21_cartao-azul-chip-dourado-recorte.png`, `docs/anexos/2026-12-21_financeiro-epay-cartao-da-plataforma.png` e `docs/anexos/2026-12-21_financeiro-epay-chip-marcado-a-vermelho.png`.

## FE-017 — refinamento visual do banner de adesão e diamante
- Estado: IMPLEMENTAÇÃO NA MAIN — 2026-12-25; deployment Render em curso no commit `458ad57e648e28a5433bbead1fa2186de47d6aea`; CI do fluxo dos exames e Firebase ainda em execução na última verificação.
- O banner conserva a recomendação por plano: Free → Semanal Básico; Semanal Básico → Semanal Completo; Semanal Completo → Mensal Completo; Mensal Básico → Mensal Completo; Mensal Completo → identificação de plano completo activo.
- Mantidos botão «Conhecer [plano]», fecho X persistente por utilizador/plano, textos, preços e regras de subscrição. Não foi alterada a lógica de compra nem a elegibilidade dos exames.
- Criado `public/upgrade-banner.css`, ligado no `index.html`: banner azul-marinho com detalhes dourados, tipografia/hierarquia refinadas, acção com contraste elevado, responsividade e diamante facetado com brilho discreto; respeita `prefers-reduced-motion`.
- Ajustado o DOM simulado de `scripts/testar-fluxo.js` para cobrir a criação do banner e validar a inclusão do CSS. A falha anterior do teste de fluxo foi reproduzida e o teste passou depois da correcção; a execução completa da suite continua pendente.
- Pronto quando: deployment Render final LIVE; CI final SUCCESS; validação visual autenticada em telemóvel e computador. A confirmação visual por captura real ainda não foi feita.
