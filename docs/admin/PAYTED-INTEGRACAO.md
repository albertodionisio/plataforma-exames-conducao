# GER-054 — Integração PayTED C2B/B2C e fornecedores ePay

## Resultado da pesquisa oficial

A documentação da PayTED confirma dois fluxos distintos:

1. **C2B — recebimento:** o cliente paga à ESTRADA-JB via M-Pesa/e-Mola. O checkout hospedado está documentado em `POST https://pay.ted.co.mz/api/checkout`, com `app_id`, `valor_total`, `referencia_externa`, `percentagem_app`, `percentagem_parceiro`, itens/metadados e URLs de retorno. A documentação apresenta também `POST /api/debit` para débito directo.
2. **B2C — envio/levantamento:** a ESTRADA-JB envia dinheiro da carteira/saldo PayTED para o número móvel do afiliado. O endpoint documentado é `POST https://pay.ted.co.mz/api/v1/transfers`, com `amount`, `currency`, `method`, `to_phone` e `reason`. Requer aprovação prévia da equipa de conformidade PayTED; transferências de valor elevado podem exigir confirmação manual.

A documentação e o portal também anunciam payouts em lote, mas não foi encontrado um contrato público de endpoint batch/API. A implementação desta tarefa usa a rota individual B2C documentada por pedido aprovado; não simula uma API batch.

## O que as capturas de credenciais demonstram

- A aplicação «Aprenda e ganha» foi criada e as capturas mostram uma **Secret Key Sandbox** e uma **Publishable Key Sandbox**.
- A chave privada `sk_...` é usada apenas no backend; a chave pública `pk_...` não autentica transferências B2C nem deve ser usada como segredo.
- A captura expôs a Secret Key completa. O proprietário deve regenerá-la antes de qualquer chamada real e guardar a nova chave directamente no Render.
- As capturas fornecidas não mostram o `app_id` numérico nem a aprovação B2C. O `PAYTED_APP_ID` tem de ser copiado do detalhe da aplicação no dashboard.
- O prefixo observado nas capturas (`sk_sandbox_`) não coincide com os exemplos de prefixo publicados em toda a documentação (`sk_test_` / `sk_prod_`). O cliente aceita ambos os formatos Sandbox e Live, mas a PayTED deve confirmar qual o formato definitivo emitido para esta aplicação.

## Regras de conta individual e taxas

- Os Termos publicados dizem que o utilizador deve ter pelo menos 18 anos e ser residente em Moçambique **ou** ter uma empresa registada no país. Portanto, os termos aparentam permitir pessoa singular residente em Moçambique, sem obrigar em todos os casos a uma empresa registada. Isto não dispensa KYC, aprovação da aplicação ou confirmação directa da PayTED.
- O portal anuncia 0% de taxa nas vendas/recebimentos C2B e taxa no levantamento.
- Os Termos dizem que a taxa de levantamento combina a taxa PayTED e a taxa da operadora; os valores exactos são acordados na activação. Não existe taxa numérica pública confirmada para fixar no código.
- Os Termos publicados indicam mínimo de levantamento 100 MZN e máximo de 500.000 MZN, com disponibilidade anunciada 24/7. O endpoint B2C da aplicação valida esses limites para cada transferência.
- A taxa interna de 21% já definida no programa de afiliados permanece intacta. Não foi recalculada nem substituída por uma taxa PayTED desconhecida.

## Integração implementada na ESTRADA-JB

### Página administrativa

A secção «Formas de pagamento» apresenta PayTED e ePay em cartões separados, com links oficiais e estado de configuração C2B/B2C. A ePay continua a ser o fornecedor por omissão; não se altera o checkout actual enquanto `SUBSCRIPTION_PAYMENT_PROVIDER` não for explicitamente configurado como `payted`.

### C2B — assinaturas PayTED

- Novo endpoint autenticado `POST /api/payments/payted-create`, com idempotência por UID + chave do pedido.
- Checkout hospedado usa o contrato documentado `POST /api/checkout`.
- O endpoint existente `POST /api/payments/create` pode delegar para PayTED apenas quando `SUBSCRIPTION_PAYMENT_PROVIDER=payted`; por omissão continua ePay.
- O estado pode ser reconciliado pela consulta documentada `GET /api/v1/payments/{id}`.
- Novo webhook `POST /api/payments/payted-webhook`, valida assinatura HMAC-SHA256 no header `X-Payted-Signature`, preserva o corpo bruto no router Render e passa eventos normalizados pelo mesmo motor idempotente de activação de subscrição e comissão.
- A activação fica bloqueada enquanto `PAYTED_C2B_ENABLED` não for `true`.

### B2C — levantamentos de afiliados

- Novo adaptador `lib/payted.js` para `POST /api/v1/transfers`, com validação da carteira/prefixo e limites publicados.
- O painel administrativo de afiliados mostra «Enviar PayTED» apenas quando existem chave privada e flags B2C activada/aprovada.
- O modo assistido permite ao proprietário aprovar o pedido e iniciar o envio pelo endpoint protegido `POST /api/admin/affiliates/payted-payout`. Existe também modo automático opcional: depois do pedido do afiliado, o backend pode aprovar e enviar o valor líquido através da mesma rotina, apenas quando `PAYTED_AUTO_PAYOUT_ENABLED=true`, B2C estiver activado e a aprovação formal estiver registada. O valor líquido já calculado pelo sistema é enviado sem alterar as regras, níveis ou taxa interna de 21%.
- Cada pedido só admite uma tentativa PayTED. Se a resposta for ambígua ou houver timeout, o estado fica bloqueado para evitar duplicação; o proprietário deve verificar o dashboard PayTED. O sistema não repete automaticamente uma transferência de resultado desconhecido.
- Depois de confirmar a transferência no dashboard PayTED, o proprietário regista a referência e marca o pedido como pago. O envio é automatizado via API quando o modo assistido é accionado ou o modo automático está expressamente activado. A reconciliação final permanece manual porque a documentação pública consultada não descreve endpoint B2C de consulta/estado.
- A integração B2C não é activada sem aprovação prévia escrita PayTED e configuração explícita das flags privadas.

## Variáveis privadas no backend Render

Serviço existente: `estrada-jb-api` (`srv-dcj9k26gekts7397af4g`). As variáveis devem ser definidas no Render, nunca no GitHub, frontend, Firestore, logs ou chat.

| Variável | Finalidade |
|---|---|
| `PAYTED_API_KEY` | Secret Key privada Sandbox/Live regenerada. Prefixos aceites pelo código: `sk_sandbox_`, `sk_test_`, `sk_live_`, `sk_prod_`. |
| `PAYTED_APP_ID` | ID numérico da aplicação «Aprenda e ganha». |
| `PAYTED_WEBHOOK_SECRET` | Segredo HMAC para validar `X-Payted-Signature`. |
| `PAYTED_C2B_ENABLED` | Manter `false` até validar checkout/webhook em Sandbox. |
| `SUBSCRIPTION_PAYMENT_PROVIDER` | Manter `epay`; só mudar para `payted` após teste e decisão do proprietário. |
| `PAYTED_B2C_ENABLED` | Manter `false` até a PayTED aprovar formalmente transferências. |
| `PAYTED_B2C_APPROVED` | Manter `false` até aprovação escrita da PayTED; a flag não substitui a aprovação do fornecedor. |
| `PAYTED_AUTO_PAYOUT_ENABLED` | Manter `false` até testar Sandbox, regras anti-fraude e obter autorização específica do proprietário para envio automático após pedido. |

Nenhuma destas variáveis está actualmente configurada no serviço Render (auditoria de nomes de variáveis de 29/12/2026). Não foram criadas variáveis nem alterados segredos.

## Limites conhecidos / confirmação necessária à PayTED

- Confirmar por escrito que a conta «Aprenda e ganha» pode operar como pessoa singular residente em Moçambique, com KYC aplicável.
- Confirmar o `app_id` exacto e o contrato de checkout aplicável à aplicação.
- Confirmar prefixos oficiais da chave Sandbox/Live, URL/campos do callback e se `reference` no webhook corresponde sempre a `referencia_externa`.
- Confirmar taxas exactas C2B/B2C, limites operacionais específicos da conta, saldo mínimo/necessidade de pré-financiamento e se existe API batch pública.
- Solicitar activação/aprovação B2C antes de enviar qualquer comissão.

## Segurança e validação

- A chave privada não é enviada ao browser nem devolvida pela API administrativa.
- O botão «Validar configuração» apenas verifica presença/formato da chave e App ID. A documentação pública consultada não fornece endpoint health seguro; o botão não afirma que a ligação de rede foi testada e não cria pagamentos.
- Webhook autenticado por HMAC; processamento C2B reutiliza idempotência e valida referência, valor, moeda e ID do pagamento.
- B2C exige autenticação exclusiva do proprietário, pedido previamente aprovado, saldo líquido reservado, flags B2C e tentativa única. Timeout/resposta ambígua bloqueia novas tentativas.
- Testes automatizados usam mocks; não criam pagamentos, não transferem dinheiro e não alteram ambiente Live.

## Fontes oficiais consultadas

- https://pay.ted.co.mz/docs
- https://pay.ted.co.mz/docs/autenticacao
- https://pay.ted.co.mz/docs/pagamentos/criar
- https://pay.ted.co.mz/docs/pagamentos/consultar
- https://pay.ted.co.mz/docs/pagamentos/webhook
- https://pay.ted.co.mz/docs/mpesa/b2c
- https://pay.ted.co.mz/docs/emola/transferencia
- https://pay.ted.co.mz/terms
- https://pay.ted.co.mz/

## Evidência de publicação e CI — 29/12/2026

- CI Firebase: [run 52474215505 — SUCCESS](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52474215505).
- CI router Render: [run 52474037718 — SUCCESS](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52474037718).
- Frontend e backend Render LIVE no commit `c26b21be90f32cc242670761daa29509cb5370bf`.
- As variáveis PAYTED ainda não estão configuradas; a activação comercial permanece pendente do proprietário/fornecedor.
