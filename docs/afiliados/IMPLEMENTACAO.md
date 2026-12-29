# Sistema de afiliados — implementação técnica

## Estado
Implementação progressiva em curso. Esta documentação descreve o código integrado na `main`; não significa que os fluxos tenham sido validados visualmente em produção ou que as transferências estejam activas.

## Regras de negócio
- Comissão sobre o preço total da primeira compra paga de cada utilizador atribuído.
- Nível 1: 15%; após 7 primeiros pagamentos válidos, Nível 2: 20%; após mais 10 primeiros pagamentos, Nível 3: 25%.
- A percentagem aplicada à compra é a do nível anterior à contagem dessa compra. Assim, o 7.º indicado recebe a taxa do Nível 1; a partir do 8.º, aplica-se o Nível 2. O 17.º indicado recebe a taxa do Nível 2; a partir do 18.º, aplica-se o Nível 3.
- O histórico de níveis guarda a data e o número acumulado de primeiras assinaturas pagas em cada promoção.
- Cada UID indicado só conta uma vez. Renovações não geram comissão nem contam para progressão.
- Os níveis alcançados são permanentes. Uma reversão de comissão não apaga a progressão histórica.
- Reembolso/cancelamento da primeira compra cria um movimento negativo idempotente no ledger.
- Levantamento mínimo: 225 MT. Desconto de 21% sobre o valor pedido para cobrir a transferência para a carteira móvel do afiliado (M-Pesa ou e-Mola) e o processamento do valor; o líquido é calculado e apresentado antes da confirmação.
- Carteiras aceites: M-Pesa e e-Mola.
- O pedido de levantamento exige uma chave de idempotência gerada pelo cliente e validada no servidor. O identificador do pedido é determinístico por UID + chave; repetir a mesma operação devolve o pedido original sem novo débito, e reutilizar a chave com valor/carteira diferentes é recusado com conflito. A reserva do saldo, o pedido e o movimento de ledger são gravados na mesma transacção Firestore.
- Por omissão, os levantamentos são pedidos e revistos pelo proprietário. O adaptador PayTED permite envio B2C assistido após aprovação ou modo automático opcional após pedido; este último exige flags privadas explícitas, aprovação B2C do fornecedor e autorização do proprietário. Sem essas condições, não há transferência automática. A ePay Checkout usada nas assinaturas não disponibiliza, nesta integração, uma operação de transferência para carteiras móveis.

## Atribuição
- Cada afiliado activa o perfil e recebe um código único.
- O link usa `/?ref=CODIGO#/entrar`.
- O primeiro código de link visitado é guardado no browser até 30 dias (first-touch); um código introduzido manualmente no formulário de criação de conta pode substituí-lo.
- A API só aceita a atribuição na sessão de criação da conta: compara `auth_time` do token com a data de criação devolvida pelo Firebase Admin (tolerância de 10 minutos).
- Atribuição é imutável, uma por UID, não permite auto-indicação e é recusada se já existir subscrição.
- Código inválido não impede a criação da conta; a interface informa que a conta ficou sem afiliado.

## Dados Firestore

- `affiliates/{uid}`: código, nível, número de indicados pagos, saldo em cêntimos, total histórico e percurso de níveis.
- `affiliate_codes/{code}`: UID proprietário do código.
- `affiliate_attributions/{referredUid}`: atribuição fixa, primeira compra paga e estado da reversão.
- `affiliate_ledger/{entryId}`: movimentos positivos/negativos append-only (comissão, reversão, pedido e libertação de levantamento).
- `affiliate_withdrawals/{requestId}`: pedido, carteira, número, valor bruto, taxa, líquido, estado e referência/operador/data da transferência.
- `affiliate_payout_references/{referenceHash}`: índice server-only que impede reutilizar a mesma referência M-Pesa/e-Mola em dois levantamentos.
- Todas estas colecções são inacessíveis directamente pelo browser nas regras Firestore; o acesso passa por APIs autenticadas.

## APIs
- `POST /api/affiliates/profile`: activar perfil e criar código/link.
- `GET /api/affiliates/profile`: consultar o próprio perfil.
- `POST /api/affiliates/attribute`: atribuir código à conta recém-criada.
- `GET /api/affiliates/dashboard`: painel e histórico do próprio UID.
- `GET|POST /api/affiliates/withdrawal`: consultar ou pedir levantamento.
- `GET|POST /api/admin/affiliates/withdrawal`: listar pedidos (proprietário) e aprovar/rejeitar/marcar como pago após transferência manual.
- `POST /api/admin/affiliates/reverse`: reversão administrativa idempotente de uma primeira compra reembolsada/cancelada.

## Integração ePay
A confirmação de primeira compra é executada dentro da mesma transacção Firestore que confirma o pagamento e activa a subscrição. A chave do ledger é derivada do ID da transacção, impedindo crédito duplicado em callbacks/retries concorrentes. Os eventos assinados `payment.cancelled` e `payment.refunded` revertem a comissão da primeira compra; a sincronização ePay também reconhece estados `cancelled` e `refunded`. Uma transacção cancelada não pode ser reactivada por um aviso `paid` atrasado.

## Levantamentos
O pedido reserva o valor bruto no saldo do afiliado e cria o movimento de ledger na mesma transacção. A chave de idempotência torna reenvios seguros e evita descontos duplicados. O ecrã apresenta taxa e líquido antes de enviar. O fluxo manual permanece disponível. Com PayTED B2C aprovado, o proprietário pode enviar pela API ou activar o modo automático após pedido. Em ambos os casos, resultados incertos ficam bloqueados contra repetição; a transferência deve ser confirmada no portal PayTED e a referência M-Pesa/e-Mola registada antes de marcar como paga. A API regista o UID do operador, impede a reutilização da referência e torna idempotente a repetição da mesma confirmação. Se uma reversão tornar o saldo negativo enquanto o pedido ainda está pendente, a aprovação é bloqueada; o pedido pode ser rejeitado/libertado ou aguardar saldo recuperado.

## Limitações e validações pendentes
- Não foi implementado período de maturação de 7–14 dias, porque o PDF apresenta-o como recomendação ainda por confirmar. As comissões ficam disponíveis após o pagamento confirmado e podem ser revertidas por movimento compensatório.
- A interface de afiliados e o campo de registo estão integrados em ficheiros próprios, sem tocar em `app.js`/`styles.css` reservados por GER-048. Falta a validação de interface em telemóvel/computador.
- A integração PayTED B2C está implementada, mas permanece desactivada sem credenciais, aprovação do fornecedor e flags do proprietário. Não foi encontrada documentação pública suficiente para um endpoint batch; o código usa transferências individuais e não promete processamento em lote.
- Não foi executado pagamento real, reembolso real, saque real, nem alteradas credenciais ou ambiente ePay Live.
- A publicação deve ser verificada no Render; um commit na `main` não prova que o deployment correspondente esteja LIVE.

## GER-054 — adaptador PayTED para C2B/B2C (implementação opcional, ainda desactivada)

A integração PayTED foi acrescentada sem alterar o fornecedor ePay por omissão:
- C2B de assinaturas: checkout hospedado, referência idempotente, webhook HMAC-SHA256 e consulta de estado por ID; só é escolhido quando `SUBSCRIPTION_PAYMENT_PROVIDER=payted` e `PAYTED_C2B_ENABLED=true`.
- B2C de afiliados: envio do valor líquido por M-Pesa/e-Mola após aprovação do pedido; a API só é chamada com `PAYTED_B2C_ENABLED=true` e `PAYTED_B2C_APPROVED=true`.
- Modo automático após pedido do afiliado existe, mas requer ainda `PAYTED_AUTO_PAYOUT_ENABLED=true`; está desligado por omissão. O modo assistido permanece disponível no painel do proprietário.
- Uma tentativa com timeout ou resposta ambígua fica bloqueada, sem repetição automática, para evitar pagamentos duplicados. O estado final tem de ser reconciliado no portal PayTED e a referência registada pelo proprietário.
- A taxa interna de 21%, o mínimo de 225 MT, os níveis e as comissões aprovadas não foram alterados.
- As credenciais da captura inicial devem ser regeneradas; a auditoria Render não encontrou variáveis PayTED configuradas. O App ID numérico e a aprovação B2C ainda têm de ser confirmados pelo proprietário/PayTED.
- Documentação técnica e fontes: [PAYTED-INTEGRACAO.md](../admin/PAYTED-INTEGRACAO.md).
