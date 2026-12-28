# Arquitectura do backend Render, pagamentos, publicidade e Central Financeira

- **Estado:** DECISÕES DE ARQUITECTURA DOCUMENTADAS — ainda não implementadas.
- **Repositório de referência:** branch `main`.
- **Objectivo:** consolidar e manter a API no backend Node do Render (`estrada-jb-api`), preservando as rotas e funcionalidades e preparar uma gestão financeira centralizada. Render é a plataforma oficial e obrigatória deste projecto; Vercel não é destino de build, alojamento, API, preview, fallback ou backup.
- **Regra de evidência:** uma decisão documentada não significa integração activa, API ligada, dados reais disponíveis ou deployment concluído.

## 1. Decisão principal

Manter a API no Render. Não aplicar ao Render limites de funções Serverless específicos da Vercel. A auditoria histórica do erro Vercel fica apenas como contexto e não constitui objectivo de implementação. A consolidação deve preservar os contratos HTTP, os caminhos públicos, os métodos, a autenticação, as permissões, as validações e os efeitos transaccionais existentes.

A arquitectura deve ser consolidada para o modelo de serviço Node persistente do Render, reduzindo duplicação interna e mantendo as 22 combinações método/rota e os contratos existentes. Não existe meta de contagem de funções Serverless para o backend Render.

## 2. Contexto histórico Vercel (não operacional)

A mensagem antiga `No more than 12 Serverless Functions can be added to a Deployment on the Hobby plan` pertenceu a uma tentativa de publicação Vercel. Vercel deixou de ser destino operacional deste projecto por decisão do proprietário em 28/12/2026. Não executar consolidação com o objectivo de respeitar limites Vercel, nem fazer deploy Vercel. A contagem de 17 ficheiros em `api/` e o erro histórico permanecem apenas como evidência histórica. A arquitectura activa é o dispatcher Node `server.js` no Render.

## 3. Estratégia de consolidação das APIs

Criar pontos de entrada por domínio e encaminhamento interno (dispatcher), preservando os caminhos públicos existentes sempre que possível:

- **Pagamentos:** agrupar criação/consulta de pagamentos, callback e webhook ePay; preparar também a integração de levantamentos PawaPay dentro do domínio de pagamentos.
- **Administração:** agrupar operações administrativas e relatórios, mantendo autorização do proprietário no servidor e permissões específicas por operação.
- **Afiliados:** agrupar perfil, atribuição, dashboard, pedidos de levantamento e operações administrativas relacionadas, mantendo isolamento por UID e ledger.
- **Autenticação:** preservar os endpoints e as verificações de identidade; só agrupar após análise dos métodos, callbacks e contratos.
- **Sincronização:** preservar o endpoint e o comportamento actual; avaliar agrupamento sem alterar o protocolo de sincronização.

Os módulos de negócio devem permanecer separados em ficheiros internos reutilizáveis; não precisam de ser funções Serverless independentes. O dispatcher deve encaminhar por caminho e método HTTP, rejeitar rotas/métodos desconhecidos e reutilizar os mesmos controladores testáveis.

### Requisitos obrigatórios de compatibilidade e segurança

- Manter URLs públicas actualmente usadas pelo frontend, ePay, Firebase e serviços externos.
- Preservar GET/POST e restantes métodos realmente usados, códigos HTTP, formatos JSON e cabeçalhos.
- Preservar validação Firebase ID token; UID financeiro derivado exclusivamente do token verificado.
- Preservar autorização administrativa server-side, incluindo a verificação de proprietário.
- Preservar validação de assinatura e corpo bruto dos webhooks; não quebrar a verificação criptográfica ao introduzir parsing comum.
- Preservar idempotência, transacções Firestore, prevenção de duplicações e reversões.
- Preservar CORS, limites de corpo, timeouts e tratamento de erros necessários.
- Não expor tokens, credenciais ou dados financeiros no browser, logs públicos ou Git.
- Não alterar `app.js`/`styles.css` reservados por GER-048 sem respeitar a reserva e o plano de trabalho registados.
- Não efectuar pagamentos, transferências ou alterações de credenciais Live durante a consolidação.

## 4. Fornecedores e responsabilidades financeiras

### ePay — recebimentos

Responsável pelos pagamentos de assinaturas e outros recebimentos actualmente suportados. A ePay continua a ser a fonte externa para confirmação de pagamento e reconciliação das transacções correspondentes.

O painel deverá distinguir:
- pagamentos iniciados, pendentes, pagos, cancelados e reembolsados;
- receita bruta confirmada;
- taxas ePay apenas quando devolvidas/registadas com dados reais;
- valor líquido apenas quando a fonte disponibilizar os valores necessários;
- reconciliação entre referências externas e transacções ESTRADA-JB.

Não estimar taxas por percentagem fixa nem assumir que todo o dinheiro recebido na ePay pertence a assinaturas sem classificar a origem.

### PawaPay — levantamentos para carteiras móveis

A documentação pública actual da PawaPay lista Moçambique com Vodacom M-Pesa e Movitel (e-Mola). Ambos os métodos de disbursement aparecem sujeitos a Enterprise e contacto comercial para lançamento. As taxas públicas indicadas para disbursement são 2,02% em M-Pesa e 1% em Movitel, além de eventuais condições comerciais/tributárias. A API v2 aceita `payoutId` UUID único e idempotente, mas é assíncrona: `ACCEPTED` significa apenas aceite para processamento; o resultado final chega por callback ou consulta de estado. Assim, a plataforma pode iniciar automaticamente o payout logo após validar o pedido, mas não deve prometer conclusão instantânea garantida. Fontes oficiais: https://www.pawapay.io/markets ; https://www.pawapay.io/fees ; https://docs.pawapay.io/v2/api-reference/payouts/initiate-payout.

Fluxo planeado:
1. Utilizador solicita levantamento no ESTRADA-JB e indica método/número de carteira.
2. Backend verifica identidade, saldo disponível, mínimo aplicável, taxa, limites e estado do pedido.
3. O saldo é reservado enquanto o pedido está pendente.
4. O backend envia a instrução ao fornecedor usando chave de idempotência.
5. O estado é confirmado por callback/webhook autenticado e/ou consulta de estado.
6. O ledger é actualizado uma única vez após confirmação.
7. Em falha definitiva/cancelamento, a reserva é libertada ou revertida de forma idempotente.

Não marcar pedido como pago apenas porque foi enviado ao fornecedor. Não activar transferências automáticas antes de autorização explícita, testes e confirmação comercial. O mínimo de 225 MT e as regras de taxa já definidas para o programa de afiliados devem continuar visíveis, mas a taxa real do fornecedor deve ser contabilizada separadamente; não presumir que a taxa cobrada ao utilizador cobre sempre o custo PawaPay.

### AdCash — publicidade e reporting

Manter AdCash como fornecedor de monetização publicitária definido pelo proprietário. Preparar integração server-side com a Publisher Reporting API para consultar métricas e receitas da conta, mediante credenciais/API access válidos.

Relatórios pretendidos:
- receita por dia, semana e mês;
- receita por zona publicitária;
- impressões e cliques, quando disponibilizados;
- desempenho por país e dispositivo, quando disponibilizado;
- saldo da conta, apenas se existir endpoint/campo oficial acessível às credenciais;
- filtros por período e actualização controlada.

O token/segredo AdCash deve ficar em variável de ambiente privada. Nunca o incluir em JavaScript do cliente, HTML público, logs ou repositório. Implementar cache, controlo de frequência, tratamento de expiração e indicação da data/hora da última sincronização. Distinguir receita estimada, receita confirmada e saldo disponível conforme a semântica exacta devolvida pela API. Não inventar métricas ausentes.

## 5. Central Financeira no GER-048

Criar uma área específica do painel administrativo, com o nome de trabalho **Central Financeira**, e navegação própria. A área deve permitir uma visão consolidada e páginas detalhadas, mantendo a separação contabilística por origem.

### Páginas previstas

1. **Visão financeira geral:** resumo consolidado, tendências e atalhos para os relatórios de origem.
2. **Receitas de assinaturas:** pagamentos ePay, compras, renovações, cancelamentos, reembolsos, taxas e líquido disponível.
3. **Receitas de publicidade:** relatórios AdCash, zonas, períodos, impressões, cliques, receitas e saldo quando suportado.
4. **Levantamentos e pagamentos:** pedidos, reservas, estados, pagamentos concluídos/falhados, métodos móveis e custos do fornecedor.
5. **Comissões de afiliados:** comissões geradas, reversões, saldos, pedidos e pagamentos de afiliados.
6. **Taxas e despesas:** taxas ePay, custos PawaPay e outras despesas efectivamente registadas.
7. **Movimentos financeiros:** histórico consolidado de entradas, saídas, reembolsos, reversões, reservas e ajustes.
8. **Relatórios e reconciliação:** filtros por período/origem/estado, comparações, exportação e divergências entre fornecedores e ledger interno.

### Indicadores da visão geral

Apresentar separadamente, sem somar conceitos incompatíveis:
- receita bruta de assinaturas;
- receita publicitária AdCash;
- taxas de recebimento;
- custos de levantamentos;
- comissões de afiliados;
- reembolsos/reversões;
- despesas;
- receita líquida calculada apenas com dados completos e regras contabilísticas explícitas;
- dinheiro recebido, pendente, reservado e pago.

Cada cartão deve abrir o relatório detalhado correspondente. Todos os valores devem indicar moeda, período, origem e data da última sincronização.

### Livro de movimentos e prevenção de dupla contagem

O sistema deve manter um ledger interno consistente e auditável. Cada movimento deve possuir identificador único, origem/provedor, referência externa, tipo, montante, moeda, estado, timestamps e ligação ao registo de origem.

- Uma notificação repetida não pode criar novo movimento.
- Uma renovação não pode ser classificada como primeira compra de afiliado.
- Um pedido de levantamento pendente não é uma saída concluída.
- Uma comissão de afiliado é custo/comissão, não receita publicitária.
- Um reembolso/reversão deve referenciar o movimento original.
- Os totais consolidados devem excluir duplicados e separar estimativas de valores confirmados.
- Exportações devem respeitar permissões e proteger contra fórmulas maliciosas em CSV.

## 6. Arquitectura lógica proposta

A camada HTTP do serviço Node Render deve ser pequena e estável; os domínios internos permanecem modulares:

- dispatcher de pagamentos: ePay + PawaPay;
- dispatcher administrativo: GER-048 + relatórios AdCash + Central Financeira;
- dispatcher de afiliados;
- autenticação;
- sincronização;
- restantes pontos de entrada estritamente necessários após auditoria.

Os adaptadores de fornecedores devem encapsular autenticação, pedidos, respostas, normalização, webhooks, idempotência e erros. A lógica de negócio e os modelos internos não devem depender directamente do formato específico de um fornecedor.

A consulta AdCash deve ser feita pelo servidor e não pelo browser. Os callbacks de pagamentos/levantamentos devem validar assinatura e idempotência antes de alterar o ledger.

## 7. Plano de execução e critérios de aceitação

1. **Auditoria:** inventariar todas as rotas, chamadas do frontend, webhooks, métodos, autenticação, configuração Render, serviços Render e contratos das rotas.
2. **Desenho:** produzir mapa URL → dispatcher → controlador e mapa de dependências; confirmar que a consolidação não altera contratos.
3. **Consolidação:** agrupar rotas por domínio, mantendo módulos internos separados e todos os caminhos públicos.
4. **Testes de regressão:** testar cada URL/método, autorização, CORS, payloads, webhooks assinados, idempotência, retries, concorrência e erros.
5. **Financeiro:** especificar modelos de ledger, reconciliação e estados; integrar ePay já existente; só activar AdCash/PawaPay após acesso e credenciais autorizados.
6. **CI:** executar todos os testes existentes e novos; não aceitar apenas testes estáticos se houver lógica transaccional.
7. **Render:** validar build, health check, deployment LIVE, logs e funcionamento do dispatcher Node no serviço `estrada-jb-api`.
8. **Validação prática:** testar painel do proprietário, separação de contas comuns, relatórios, pagamentos e fluxos autorizados em telemóvel e computador.

### Critérios para considerar concluído

- Nenhuma funcionalidade ou URL existente foi perdida.
- Todas as rotas antigas continuam a responder de forma compatível.
- Não existe critério de contagem de funções Serverless para o backend Node do Render. A aceitação é baseada na preservação dos contratos HTTP, cobertura dos testes, segurança, idempotência, observabilidade e saúde do serviço.
- CI final aprovado no commit exacto.
- Deployment Production correspondente ao commit em estado `READY`.
- Central Financeira apresenta dados reais identificados por origem, sem valores fictícios ou dupla contagem.
- Integrações AdCash/PawaPay só são declaradas activas após credenciais, testes e confirmação real do fornecedor.
- Validação visual e funcional documentada separadamente da validação de build.

## 8. Fora do âmbito / salvaguardas

- Não alterar o plano Render nem criar serviços duplicados sem decisão do proprietário.
- Não alterar limites, plano, domínio ou configurações de produção sem autorização.
- Não mover serviços para outro fornecedor sem decisão do proprietário.
- Não apagar funcionalidades nem alterar preços/planos.
- Não guardar segredos, tokens, credenciais ou números de carteira no Git.
- Não efectuar pagamentos reais nem transferências sem autorização explícita.
- Não declarar PawaPay ou AdCash Reporting API integrados antes da implementação e validação.
- Não marcar tarefas como concluídas apenas porque a arquitectura foi documentada.

## 9. Estado actual desta decisão

Este documento regista o âmbito aprovado e a arquitectura-alvo. Parte da implementação já existe: dispatcher Node activo no Render, módulos API, integrações ePay e módulos/interfaces financeiras com testes automatizados. **Não representa, por si só, conclusão da auditoria integral, validação de todas as operações reais ou activação de fornecedores ainda não integrados.** As lacunas remanescentes devem ser fechadas com evidência de CI, Render e validação operacional.


## 10. Dashboards próprios dos fornecedores e área financeira do proprietário

A Central Financeira não substitui os dashboards específicos de cada fornecedor. O proprietário deverá conseguir abrir páginas próprias, com dados e estados claramente identificados, e regressar à visão consolidada.

### 10.1 Dashboard ePay — recebimentos e reconciliação

Criar uma página **ePay · Recebimentos** dentro da área Financeiro, acessível apenas ao proprietário/administradores autorizados. Reaproveitar a integração administrativa ePay já existente no projecto, incluindo sincronização paginada, consulta de saldo e snapshots persistidos, sem duplicar chamadas nem criar uma função Serverless isolada.

Apresentar, quando devolvidos pela API e confirmados:
- saldo disponível, pendente/em maturação e em trânsito;
- pagamentos por estado, período e referência;
- montante bruto, taxa e líquido;
- identificador externo e referência ESTRADA-JB;
- transacções sem correspondência local, falhas e divergências;
- data/hora da última sincronização e resultado da operação.

Acções administrativas previstas: sincronizar agora, consultar detalhe, filtrar por período/estado/referência e exportar relatório. A sincronização deve ser idempotente, paginada e protegida; não criar transacções locais para movimentos externos sem correspondência validada. Não estimar taxas nem líquidos. Preservar a reconciliação existente e não alterar credenciais Live.

### 10.2 Dashboard AdCash — receitas de publicidade

Criar uma página **AdCash · Publicidade** com ligação server-side à Publisher Reporting API, separada do dashboard ePay e da visão geral.

Apresentar, conforme a API realmente disponibilizar:
- receita por período e evolução diária/semanal/mensal;
- receita por zona publicitária;
- impressões, cliques e métricas de desempenho;
- desagregação por país/dispositivo;
- saldo/valores disponíveis apenas se existir campo/API oficial compatível;
- filtros, exportação e data/hora da última sincronização.

A interface deve distinguir receita estimada de confirmada e receita de saldo levantável. Não assumir que impressões/cliques significam receita paga. Implementar cache, limitação de pedidos, renovação segura de token e mensagens de erro/indisponibilidade. Segredos ficam exclusivamente em variáveis de ambiente privadas.

### 10.3 Dashboard PawaPay — levantamentos e pagamentos de saída

Criar a página **PawaPay · Levantamentos** quando a conta e os serviços estiverem comercialmente habilitados. Apresentar pedidos, montantes, carteira de destino com exposição mascarada, operador, referência, estado, custos, tentativas, confirmações, falhas e reconciliação.

O dashboard deve permitir acompanhar o ciclo completo e, mediante autorização e controlos adicionais, iniciar/reprocessar operações permitidas. Não disponibilizar acções que possam gerar transferência duplicada. Não activar pagamentos automáticos por defeito. Confirmar previamente cobertura e condições para M-Pesa e e-Mola/Movitel.

### 10.4 Dashboard interno de assinaturas ESTRADA-JB

Criar a página **Assinaturas · Receita** para a receita comercial da plataforma, independente dos relatórios brutos do fornecedor ePay. Deve apresentar:
- vendas iniciais e renovações;
- plano, período, estado e referência de pagamento;
- receita bruta confirmada por plano/período;
- taxas ePay efectivamente registadas;
- líquido apenas quando todos os dados necessários forem conhecidos;
- cancelamentos, reembolsos e pagamentos sem correspondência;
- subscrições activadas e reconciliação com o estado interno.

Não confundir valor de checkout iniciado com receita recebida. O dashboard operacional existente GER-048 deve ser reutilizado onde fizer sentido, evitando criar um segundo cálculo financeiro divergente.

### 10.5 Dashboard de afiliados e comissões

Manter a área de afiliados e os controlos administrativos associados, com visão financeira de comissões geradas, reversões, saldos, pedidos de levantamento, estado de pagamento e histórico. Comissões não são receita publicitária nem devem ser somadas às vendas brutas. Respeitar as regras já aprovadas: comissão apenas na primeira compra paga, níveis permanentes, reversão quando aplicável e mínimo de levantamento de 225 MT.

### 10.6 Central Financeira — navegação e separação de dados

A navegação proposta no GER-048 deverá disponibilizar:
- Visão Financeira Geral;
- Assinaturas ESTRADA-JB;
- ePay · Recebimentos;
- AdCash · Publicidade;
- PawaPay · Levantamentos;
- Afiliados · Comissões;
- Taxas e Despesas;
- Movimentos Financeiros;
- Relatórios e Reconciliação.

A visão geral mostra indicadores separados e atalhos para os dashboards de origem. Cada página deve indicar fornecedor, moeda, intervalo, estado, origem dos dados e última sincronização. Dados indisponíveis devem ser apresentados como indisponíveis/não sincronizados, nunca substituídos por números ilustrativos.

## 11. Reserva de tarefas e ordem de implementação

As tarefas abaixo ficam registadas como trabalho futuro e não como implementação concluída:

1. **ARQ-001A — Auditoria e inventário Render:** confirmar os 17 módulos API, o dispatcher Node, os contratos, dependências, serviços e variáveis de ambiente Render.
2. **ARQ-001B — Arquitectura de consolidação:** mapa de rotas antigas para dispatchers/controladores internos; preservar URLs, métodos, payloads, cabeçalhos e códigos HTTP.
3. **ARQ-001C — Consolidação e optimização:** consolidar o dispatcher Node no Render, reduzir duplicações internas e preservar as 22 combinações método/rota, sem meta de contagem Serverless.
4. **FIN-001 — Modelo financeiro e ledger:** normalizar movimentos, referências, estados, moedas, taxas, reembolsos, reversões, reservas, idempotência e reconciliação, evitando dupla contagem.
5. **FIN-002 — Dashboard ePay:** consolidar e completar a consulta de pagamentos, saldos, sincronização e reconciliação, reutilizando a integração existente.
6. **FIN-003 — Dashboard AdCash:** integrar Publisher Reporting API, credenciais privadas, métricas, receitas por zona/período, cache e sincronização.
7. **FIN-004 — Dashboard PawaPay:** confirmar elegibilidade comercial e cobertura; implementar levantamentos móveis, callbacks, idempotência, reservas e reconciliação só após autorização.
8. **FIN-005 — Dashboard de assinaturas:** apresentar vendas/renovações, bruto, taxas reais, líquido calculável, cancelamentos e reembolsos.
9. **FIN-006 — Dashboard de afiliados e movimentos:** integrar comissões, reversões, levantamentos e ledger no quadro financeiro.
10. **FIN-007 — Central Financeira GER-048:** visão geral, navegação para dashboards específicos, relatórios, filtros, exportações e reconciliação.
11. **QA-001 — Testes e publicação Render:** testes unitários, integração, contratos de rotas, webhooks, segurança, idempotência, concorrência, CI, health check e deployment LIVE.
12. **QA-002 — Validação operacional:** validação visual e funcional em dispositivos reais, dados de fornecedores e fluxos autorizados; registar evidências antes de encerrar tarefas.

### Regra de limite e de custos

- O limite de 12 funções Serverless foi um erro histórico exclusivo da Vercel e não é um critério de aceitação para Render.
- Os 17 ficheiros preliminarmente encontrados em `api/` são um inventário de ficheiros, não uma prova isolada da contagem final de funções.
- O limite diário de deployments/builds é distinto do limite de funções; a consolidação não deve ser confundida com uma solução para rate limits diários.
- Priorizar optimização de arquitectura e reutilização de código antes de qualquer upgrade pago.
- Não assumir que um dispatcher único é automaticamente compatível: confirmar o framework e a semântica de roteamento Node/Render no projecto antes de escolher a implementação.
- Não remover APIs, páginas, segurança ou funcionalidades para caber no limite. Consolidar pontos de entrada, mantendo controladores e serviços modulares.
- Não adicionar uma função Serverless por fornecedor/dashboard. Dashboards web podem partilhar o dispatcher administrativo; ePay, AdCash e PawaPay devem usar adaptadores internos próprios.
- Só declarar uma integração activa quando existir acesso válido, implementação, testes e confirmação real de resposta do fornecedor.

## 12. Auditoria técnica inicial — ARQ-001A (28/12/2026)

### Evidência consultada na main

- O repositório contém **17 ficheiros JavaScript em `api/`**, distribuídos por administração, afiliados, autenticação, pagamentos e sincronização. Estes módulos são carregados internamente pelo dispatcher Node no Render; não devem ser tratados como 17 funções Serverless independentes no runtime activo.
- O dispatcher `server.js` declara **22 combinações de método e rota**, encaminhadas para esses 17 módulos. O teste `scripts/testar-render-router.js` verifica as 22 combinações, a existência dos módulos, CORS, corpo bruto, limite de 32 KiB e `/healthz`.
- `server.js` é o dispatcher do serviço Node/Render. O dispatcher `server.js` é o ponto de entrada HTTP activo do backend Render e encaminha os módulos internos.
- `vercel.json` não declara uma rota/dispatcher específico para `/api`; contém os rewrites de Firebase, documentos e, no fim, o fallback geral para `/index.html`.
- `package.json` executa `node scripts/build-api-config.js`. Esse script gera `public/api-config.js` com a origem da API e a configuração AdCash; não cria nem consolida funções Serverless.
- A mensagem `No more than 12 Serverless Functions...` pertenceu a uma tentativa histórica de publicação na Vercel, não ao serviço Render. O backend Node actual está alojado no serviço Render `estrada-jb-api`; esse limite não se aplica ao runtime activo e não é critério de aceitação.

### Inventário dos pontos de entrada API

1. `api/admin/affiliates/reverse.js`
2. `api/admin/affiliates/withdrawal.js`
3. `api/admin/analytics.js`
4. `api/admin/epay-sync.js`
5. `api/admin/list.js`
6. `api/admin/overview.js`
7. `api/affiliates/attribute.js`
8. `api/affiliates/dashboard.js`
9. `api/affiliates/profile.js`
10. `api/affiliates/withdrawal.js`
11. `api/auth/email-check.js`
12. `api/auth/phone.js`
13. `api/payments/callback.js`
14. `api/payments/create.js`
15. `api/payments/status.js`
16. `api/payments/webhook.js`
17. `api/sync/state.js`

### Decisões antes da consolidação

- Não remover nem alterar os contratos públicos das 22 combinações método/rota.
- Manter os módulos de negócio como módulos internos fora da pasta de entrada Serverless; criar um dispatcher Node único no Render apenas depois de mapear imports, exports, dependências e formatos de resposta.
- Preservar separadamente o dispatcher Render, CORS, health check, limite de corpo e leitura de corpo bruto em callback, webhook e sincronização.
- Verificar que a leitura do corpo bruto e a validação de assinatura ePay continuam intactas após a mudança.
- Não activar PawaPay, não alterar credenciais Live, não fazer pagamentos/transferências e não alterar planos ou preços.
- A consolidação só será considerada válida após testes de regressão de todas as rotas/métodos e deployment LIVE/saudável no Render.

**Estado:** auditoria estrutural inicial concluída; análise de dependências e desenho de dispatcher ainda por fazer. Não houve alteração de handlers nem activação de integrações externas nesta etapa.


## Regra permanente de alojamento e operações — decisão do proprietário (28/12/2026)

**Neste projecto ESTRADA-JB, Render é a plataforma oficial e obrigatória para alojamento, execução, configuração, publicação, deployments, logs, métricas, variáveis de ambiente, serviços e operações de infraestrutura.** Sempre que uma tarefa técnica exigir uma plataforma de alojamento/servidor, usar Render. Não escolher Vercel, Netlify, Railway, Heroku, OCI ou outro fornecedor como alternativa para este projecto.

- Frontend: Render Static Site `estrada-jb` — `https://estrada-jb.onrender.com` — serviço `srv-dcj9geugekts7396us5g`.
- Backend/API: Render Web Service `estrada-jb-api` — `https://estrada-jb-api.onrender.com` — serviço `srv-dcj9k26gekts7397af4g`.
- Ambos estão ligados ao repositório `albertodionisio/plataforma-exames-conducao`, branch `main`, com auto-deploy por commit.
- O backend Render é um serviço existente criado/gerido directamente no Render. Não criar um segundo serviço nem alterar o Blueprint para o adoptar sem auditoria e autorização explícita.
- Configurar variáveis privadas, segredos, comandos, health checks, deploys, logs e estado dos serviços no Render. Nunca copiar segredos para GitHub, código cliente, logs ou chat.
- O GitHub `main` continua a ser a fonte de verdade do código; Render é a plataforma de runtime e publicação. GitHub Actions continua a ser usado para CI/testes.
- Vercel não é plataforma de alojamento, build, preview, API ou fallback deste projecto. Referências Vercel antigas são históricas e não autorizam novos deployments nem alterações. Não usar ferramentas Vercel para este projecto.
- Se uma integração ou documentação ainda indicar Vercel como ambiente principal, backup, destino de API, cache, domínio de produção ou local para configurar segredos, corrigir essa referência para Render e confirmar o impacto técnico antes de editar configurações.
- Excepções: apenas serviços externos que o proprietário escolheu para funções próprias, como GitHub Actions, Firebase, ePay e AdCash; isto não altera a regra de que o alojamento e a infraestrutura da aplicação são Render.

Esta regra aplica-se a todas as sessões, instruções, documentação, código, workflows e decisões técnicas do repositório.


## 13. Auditoria de rotas, testes e estado operacional — 28/12/2026

### Resultado do inventário

O backend activo já utiliza um único processo Node no Render, iniciado por `npm start` → `node server.js`. O dispatcher encaminha 22 combinações método/rota para 17 módulos internos em `api/`. A verificação estática confirma que não há módulos API sem entrada no dispatcher, nem entradas duplicadas ou ficheiros ausentes. Não foi necessário alterar a arquitectura de execução nem mover os controladores para outra estrutura.

| Domínio | Combinações método/rota | Protecção principal |
|---|---:|---|
| Autenticação | 2 | Validações próprias e controlo de abuso |
| Pagamentos ePay | 4 | Firebase ID token no checkout/estado; assinatura nos callbacks/webhooks |
| Afiliados | 6 | Firebase ID token e isolamento por UID |
| Administração/financeiro (inclui operações administrativas de afiliados) | 7 | Autorização administrativa no servidor |
| Sincronização | 2 | Firebase ID token, validação de payload e limites |
| Feedback (POST específico em overview) | 1 | Validação e autorização específicas da operação |
| **Total** | **22** | **17 módulos internos** |

A tabela agrupa as combinações por domínio funcional; a lista exacta método/URL e os destinos dos módulos permanecem definidos em `server.js` e verificados por `scripts/testar-render-router.js`.

### Evidência automatizada

- GitHub Actions `Validar router Render`, run 28 (`52315191544`), SUCCESS no commit `037be3759ea27f10c0cbd4e2b51c686195ba4969`: 22 combinações, 17 módulos, corpo bruto de callback/webhook/sincronização, CORS, limite JSON de 32 KiB e health check.
- Smoke test HTTP do mesmo run: `/healthz` respondeu com serviço esperado; CORS aceitou a origem oficial Render e rejeitou origem não autorizada; as 18 rotas protegidas verificadas devolveram 401 sem token.
- GitHub Actions `Validar integração Firebase`, run 4191 (`52315184475`), SUCCESS no commit `5fa8a2ac9d0df721e9c54d41f2b7330a5d5999ee`: testes financeiros, dashboards, ePay, idempotência/retries, estados de pagamento, reversões, sincronização, autenticação e regras Firestore/emuladores.
- A auditoria das variáveis Render confirmou a presença dos nomes necessários à API, Firebase, ePay, AdCash Reporting, CORS e autorização do proprietário. Os valores secretos não foram consultados nem apresentados.
- As alterações de código de teste foram publicadas na `main`; o deployment Render do commit de código `5fa8a2a` ficou LIVE nos dois serviços. O commit documental posterior segue o auto-deploy normal do Render.

### Limites da validação

Os testes de checkout e sincronização usam mocks/emuladores e não criam cobranças reais. O smoke test HTTP confirma que as rotas protegidas recusam pedidos sem autenticação, não substitui uma sessão de proprietário. A confirmação do callback e da reconciliação com uma transacção real, bem como a revisão visual autenticada da Central Financeira, ficam reservadas ao proprietário. Não activar PawaPay nem executar pagamentos/levantamentos reais como parte da auditoria estrutural.

**Estado ARQ-001:** implementação estrutural e testes automáticos concluídos; validação operacional do proprietário pendente. Render permanece a única plataforma de alojamento e runtime.
