# GER-054 — Fornecedores de pagamento PayTED e ePay

## Objectivo e estado da implementação

A página administrativa «Formas de pagamento» permite abrir os portais PayTED/ePay, consultar apenas metadados de configuração e testar a conectividade PayTED através de uma consulta GET de leitura. A ePay existente mantém o checkout, reconciliação e dashboard actuais.

**A página não activa o checkout PayTED, não cria pagamentos, não transfere dinheiro e não aprova B2C.** O estado «chave configurada» significa apenas que existe uma variável privada com formato reconhecido; «ligação confirmada» só aparece após a consulta de leitura responder com sucesso.

## Portais oficiais

- PayTED: https://pay.ted.co.mz/
- Documentação API: https://pay.ted.co.mz/docs
- Autenticação: https://pay.ted.co.mz/docs/autenticacao
- ePay: https://painel.epay.co.mz/
- A integração ePay existente usa `https://checkout.epay.co.mz/api/v1`; não alterar esse contrato nesta tarefa.

## Variáveis privadas no backend Render

Configurar apenas no serviço existente `estrada-jb-api` (`srv-dcj9k26gekts7397af4g`), em Environment. Nunca colocar valores destas variáveis no GitHub, Firestore, frontend, logs ou conversas.

| Variável | Finalidade |
|---|---|
| `PAYTED_API_KEY` | Chave privada Sandbox/Live. O código reconhece os prefixos documentados/observados `sk_sandbox_`, `sk_test_`, `sk_live_` e `sk_prod_`. |
| `PAYTED_APP_ID` | ID numérico da aplicação criada no painel PayTED. |
| `PAYTED_WEBHOOK_SECRET` | Segredo para validar `X-Payted-Signature` quando o webhook for implementado/activado. |
| `PAYTED_ENABLED` | Flag operacional, manter `false` até existir integração de checkout validada. Não activa pagamentos por si só. |
| `PAYTED_B2C_APPROVED` | Manter `false` até receber aprovação B2C escrita da PayTED. A flag não substitui a aprovação do fornecedor. |

A chave Sandbox completa foi exposta numa captura enviada na conversa. Antes de qualquer teste, o proprietário deve regenerá-la no painel PayTED e configurar a nova chave directamente no Render. Não copiar a chave antiga nem a nova para mensagens ou ficheiros.

## Teste de conectividade implementado

- Endpoint administrativo protegido: `GET /api/admin/payment-providers` devolve estado sem credenciais.
- Teste de leitura: `POST /api/admin/payment-providers` com `{"action":"test-payted"}`.
- A chamada server-side consulta `GET https://pay.ted.co.mz/api/v1/payments?limit=1` com Bearer token e timeout de 12 segundos.
- O resultado devolve apenas sucesso/erro, ambiente e código HTTP do fornecedor; não devolve a chave nem registos de clientes.
- Ambos os endpoints exigem autenticação Firebase e autorização exclusiva `ADMIN_OWNER_UID`.

## Capacidades PayTED documentadas e limites

- A documentação apresenta API REST com autenticação Bearer, M-Pesa/e-Mola e webhooks.
- O portal anuncia 0% nas vendas e cobra no levantamento; os termos dizem que os valores exactos da taxa PayTED + operadora são acordados na activação. Não fixar taxa de levantamento sem proposta comercial escrita.
- Os termos publicados referem elegibilidade de maiores de 18 anos residentes em Moçambique ou empresas registadas; isso não dispensa KYC nem garante aprovação individual da aplicação.
- M-Pesa B2C usa `POST /v1/transfers` e requer aprovação prévia de conformidade. e-Mola documenta `POST /v1/transfers` com `method: "emola"`. Operações de valor elevado podem exigir confirmação manual.
- O checkout C2B aparece em documentação com contratos/rotas diferentes (`/api/checkout`, `/api/debit` e API REST `/payments`). Antes de integrar pagamentos de assinaturas, confirmar com PayTED qual contrato corresponde à aplicação «Aprenda e ganha», o formato do `app_id`, callback, webhook e estados finais.
- A integração B2C não está ligada ao motor de levantamentos de afiliados nesta fase. Não marcar pedidos como pagos, não debitar saldo de afiliados e não executar transferências reais até haver aprovação, contrato confirmado, testes Sandbox e autorização específica do proprietário.

## Segurança e sequência de activação

1. Regenerar a chave Sandbox exposta e guardá-la no Render.
2. Configurar `PAYTED_API_KEY`, `PAYTED_APP_ID` e `PAYTED_WEBHOOK_SECRET` no backend Render.
3. Manter `PAYTED_ENABLED=false` e `PAYTED_B2C_APPROVED=false`.
4. Abrir a nova página administrativa e executar «Testar ligação»; confirmar resposta real Sandbox.
5. Pedir à PayTED confirmação escrita de elegibilidade como pessoa singular, tarifas C2B/B2C, limites, saldo pré-financiado, autorização B2C e necessidade de confirmação manual.
6. Só depois de confirmação do contrato, implementar checkout/webhook C2B e adaptador B2C idempotente, com reconciliação e reversão segura. Testes financeiros reais exigem autorização específica do proprietário.

## Fontes oficiais consultadas

- https://pay.ted.co.mz/docs
- https://pay.ted.co.mz/docs/autenticacao
- https://pay.ted.co.mz/docs/mpesa/b2c
- https://pay.ted.co.mz/docs/emola/transferencia
- https://pay.ted.co.mz/docs/pagamentos/webhook
- https://pay.ted.co.mz/terms
