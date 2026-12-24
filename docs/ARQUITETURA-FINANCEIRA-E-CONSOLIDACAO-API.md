# Arquitectura planeada — backend Hobby, pagamentos, publicidade e central financeira

- **Estado:** DECISÕES DE ARQUITECTURA DOCUMENTADAS — ainda não implementadas.
- **Repositório de referência:** branch `main`.
- **Objectivo:** manter o ESTRADA-JB no plano Vercel Hobby, consolidar as funções Serverless sem remover capacidades e preparar uma gestão financeira centralizada.
- **Regra de evidência:** uma decisão documentada não significa integração activa, API ligada, dados reais disponíveis ou deployment concluído.

## 1. Decisão principal

Manter o plano Vercel Hobby nesta fase e reorganizar o backend para respeitar o limite de funções por deployment. A consolidação deve preservar os contratos HTTP, os caminhos públicos, os métodos, a autenticação, as permissões, as validações e os efeitos transaccionais existentes.

A meta preliminar é procurar uma arquitectura com cerca de **8–10 funções Serverless**, deixando margem abaixo do limite Hobby de 12 referido pelo erro de deployment observado. Esta meta só será confirmada depois de inspeccionar a configuração efectiva da Vercel e a forma como o projecto é detectado/compilado. Não remover endpoints nem funcionalidades apenas para reduzir a contagem.

## 2. Situação do limite Vercel

O último erro de produção documentado no acompanhamento do projecto indica:

`No more than 12 Serverless Functions can be added to a Deployment on the Hobby plan.`

O erro observado é um limite estrutural de funções por deployment; não é, por si só, prova de que o limite diário de deployments ou o limite horário de builds tenha sido atingido.

O inventário preliminar comunicado durante a análise identificou **17 ficheiros JavaScript em `api/`**. Essa contagem de ficheiros não deve ser confundida automaticamente com a contagem final facturada/contabilizada pela Vercel: é necessário confirmar a configuração do projecto, o framework detectado, os rewrites e os artefactos de build.

O último estado de produção conhecido neste acompanhamento foi um deployment rejeitado por exceder as 12 funções. Não considerar a arquitectura financeira descrita neste documento publicada ou disponível em produção.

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

Preparar a integração de pagamentos de saída para carteiras móveis, com M-Pesa e e-Mola/Movitel como destinos pretendidos, sujeitos à confirmação de cobertura, elegibilidade comercial, contrato, credenciais e condições efectivas do fornecedor.

Fluxo planeado:
1. Utilizador solicita levantamento no ESTRADA-JB e indica método/número de carteira.
2. Backend verifica identidade, saldo disponível, mínimo aplicável, taxa, limites e estado do pedido.
3. O saldo é reservado enquanto o pedido está pendente.
4. O backend envia a instrução ao fornecedor usando chave de idempotência.
5. O estado é confirmado por callback/webhook autenticado e/ou consulta de estado.
6. O ledger é actualizado uma única vez após confirmação.
7. Em falha definitiva/cancelamento, a reserva é libertada ou revertida de forma idempotente.

Não marcar pedido como pago apenas porque foi enviado ao fornecedor. Não activar transferências automáticas antes de autorização explícita, testes e confirmação comercial. O mínimo de 21 MT e as regras de taxa já definidas para o programa de afiliados devem continuar visíveis, mas a taxa real do fornecedor deve ser contabilizada separadamente; não presumir que a taxa cobrada ao utilizador cobre sempre o custo PawaPay.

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

A camada HTTP Serverless deve ser pequena e estável; os domínios internos permanecem modulares:

- dispatcher de pagamentos: ePay + PawaPay;
- dispatcher administrativo: GER-048 + relatórios AdCash + Central Financeira;
- dispatcher de afiliados;
- autenticação;
- sincronização;
- restantes pontos de entrada estritamente necessários após auditoria.

Os adaptadores de fornecedores devem encapsular autenticação, pedidos, respostas, normalização, webhooks, idempotência e erros. A lógica de negócio e os modelos internos não devem depender directamente do formato específico de um fornecedor.

A consulta AdCash deve ser feita pelo servidor e não pelo browser. Os callbacks de pagamentos/levantamentos devem validar assinatura e idempotência antes de alterar o ledger.

## 7. Plano de execução e critérios de aceitação

1. **Auditoria:** inventariar todas as rotas, chamadas do frontend, webhooks, métodos, autenticação, configuração Vercel e funções efectivamente geradas.
2. **Desenho:** produzir mapa URL → dispatcher → controlador e mapa de dependências; confirmar que a consolidação não altera contratos.
3. **Consolidação:** agrupar rotas por domínio, mantendo módulos internos separados e todos os caminhos públicos.
4. **Testes de regressão:** testar cada URL/método, autorização, CORS, payloads, webhooks assinados, idempotência, retries, concorrência e erros.
5. **Financeiro:** especificar modelos de ledger, reconciliação e estados; integrar ePay já existente; só activar AdCash/PawaPay após acesso e credenciais autorizados.
6. **CI:** executar todos os testes existentes e novos; não aceitar apenas testes estáticos se houver lógica transaccional.
7. **Vercel:** confirmar a contagem de funções no artefacto de build e obter deployment Production `READY` no plano Hobby.
8. **Validação prática:** testar painel do proprietário, separação de contas comuns, relatórios, pagamentos e fluxos autorizados em telemóvel e computador.

### Critérios para considerar concluído

- Nenhuma funcionalidade ou URL existente foi perdida.
- Todas as rotas antigas continuam a responder de forma compatível.
- A contagem real de funções fica abaixo de 12, idealmente na meta 8–10, com margem para crescimento.
- CI final aprovado no commit exacto.
- Deployment Production correspondente ao commit em estado `READY`.
- Central Financeira apresenta dados reais identificados por origem, sem valores fictícios ou dupla contagem.
- Integrações AdCash/PawaPay só são declaradas activas após credenciais, testes e confirmação real do fornecedor.
- Validação visual e funcional documentada separadamente da validação de build.

## 8. Fora do âmbito / salvaguardas

- Não contratar Vercel Pro como solução imediata.
- Não alterar limites, plano, domínio ou configurações de produção sem autorização.
- Não mover serviços para outro fornecedor sem decisão do proprietário.
- Não apagar funcionalidades nem alterar preços/planos.
- Não guardar segredos, tokens, credenciais ou números de carteira no Git.
- Não efectuar pagamentos reais nem transferências sem autorização explícita.
- Não declarar PawaPay ou AdCash Reporting API integrados antes da implementação e validação.
- Não marcar tarefas como concluídas apenas porque a arquitectura foi documentada.

## 9. Estado actual desta decisão

Este documento regista o âmbito aprovado pelo proprietário para orientar a auditoria e implementação futuras. **Não representa implementação técnica, activação de fornecedores, publicação ou validação em produção.** A tarefa de consolidação de APIs e a Central Financeira devem ser abertas/geridas como trabalho pendente, com evidência em CI e Vercel antes de serem encerradas.
