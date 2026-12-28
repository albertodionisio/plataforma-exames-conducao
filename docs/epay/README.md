# Integração ePay — ESTRADA-JB

**Actualizado:** 13 de Dezembro de 2026  
**Branch de referência:** `main`  
**Estado:** integração ePay Sandbox e Live implementada. O proprietário confirmou uma compra Live de teste de 1 MT, pagamento confirmado no M-Pesa/painel e activação do Semanal Básico; o preço normal de 50 MT foi reposto e confirmado visualmente no domínio oficial. Não foi testada uma cobrança real de 50 MT. A prova manual de retry no Sandbox continua pendente; não efectuar pagamentos nem cobranças reais sem autorização específica.

O estado geral e as evidências estão em [Estado actual](../ESTADO-ATUAL.md). Esta página descreve o fluxo implementado e as limitações actuais.

## Estado confirmado

- O checkout individual é criado pelo backend; a aplicação não utiliza o checkout fixo do produto do painel como fluxo normal.
- O proprietário testou no Preview o pagamento Sandbox, a confirmação, a activação da assinatura e o desbloqueio dos exames.
- Os testes ePay actuais são executados no workflow `Validar integração Firebase`; as execuções recentes e o seu estado estão disponíveis directamente no GitHub Actions.
- Em 04/12/2026 foram corrigidos dois bloqueios encontrados na `main`: a função `checkoutTransactionId` era chamada mas não existia/exportava na biblioteca; o frontend não enviava o header `Idempotency-Key` exigido pelo endpoint. Também foi reforçada a recuperação de pagamentos `paid` cuja subscrição ainda não estivesse gravada. A interface agora só anuncia activação após `subscriptionActivated === true`.
- O proprietário já tinha confirmado um pagamento Sandbox ponta a ponta numa versão anterior. Ainda não foi repetido um pagamento Sandbox manual depois destas correcções.
- A chave Live já foi configurada em Production e houve uma compra de teste de 1 MT autorizada pelo proprietário. Não voltar a trocar credenciais, efectuar cobranças reais ou lançar comercialmente sem autorização expressa.

## Fluxo implementado

1. O utilizador inicia sessão no Firebase e escolhe um plano pago.
2. O frontend obtém um Firebase ID token e envia `planCode` para `POST /api/payments/create`.
3. O backend valida a identidade, consulta o catálogo de planos do servidor e fixa `uid` e `accountUid` no registo antes de criar o checkout. Não confia no preço enviado pelo browser.
4. O browser envia uma chave UUID de idempotência por tentativa, guardada em `sessionStorage` durante a sessão. O servidor combina UID + chave para derivar uma referência determinística UUIDv8 e cria o registo em `payment_transactions/{transactionId}`.
5. O backend chama a API de pagamentos da ePay usando a mesma referência como `Idempotency-Key` do fornecedor e devolve `payment_url`; o frontend valida que o destino é HTTPS em `checkout.epay.co.mz` e redirecciona o comprador.
6. A ePay envia callback para `POST /api/payments/callback`. O backend valida a assinatura HMAC do corpo bruto, referência, valor e moeda.
7. O retorno do browser não activa a assinatura. O frontend consulta `GET /api/payments/status?transactionId=UUID`; o backend verifica a propriedade da transacção e consulta o estado junto da ePay.
8. Após confirmação válida como `paid`, a subscrição é activada em transacção Firestore em `subscriptions/{accountUid}`. A operação é idempotente; callbacks repetidos não prolongam duas vezes a validade.
9. A conta beneficiária é sempre o UID autenticado que iniciou o checkout. O pagador pode usar M-Pesa ou outro meio pertencente a familiar/terceiro.

## Endpoints

- `POST /api/payments/create` — requer Firebase ID token e header `Idempotency-Key` UUID; recebe `{ planCode }`; a referência estável é derivada no servidor por UID + chave. A mesma chave não pode ser reutilizada para outro plano.
- `GET /api/payments/status?transactionId=UUID` — consulta apenas transacções do próprio utilizador e tenta recuperar uma activação ainda não concluída.
- `POST /api/payments/callback` — callback individual da ePay; valida HMAC-SHA256 com a chave API.
- `POST /api/payments/webhook` — endpoint opcional para eventos gerais; valida `X-Epay-Signature` com timestamp e HMAC, quando configurado.

## Catálogo de planos no servidor

Os valores abaixo são os definidos no código actual da `main`; alterações comerciais exigem aprovação do proprietário e alinhamento entre backend e interface.

| Código | Plano | Valor | Duração | Carência |
|---|---|---:|---:|---:|
| `weekly_basic` | Semanal Básico | **50 MT** | 7 dias | 0 dias |
| `weekly_full` | Semanal Completo | 80 MT | 7 dias | 0 dias |
| `monthly_basic` | Mensal Básico | 80 MT | 30 dias | 5 dias |
| `monthly_full` | Mensal Completo | 150 MT | 30 dias | 5 dias |

A configuração da interface também existe em `config.js`; alterações de preço/plano exigem aprovação do proprietário e alinhamento entre interface e backend.

## Testes e evidências

O conjunto de testes inclui `scripts/testar-epay.js` (HMAC, moeda, referências e planos), `scripts/testar-epay-checkout.js` (criação e retry idempotente), `scripts/testar-epay-status.js` (consulta, isolamento por UID e recuperação da activação) e `scripts/testar-epay-estado-terminal.js` (notificações atrasadas não revertem pagamentos confirmados). Todos são executados no workflow `Validar integração Firebase` sem chamadas externas à ePay.

A prova manual Sandbox anterior confirmou checkout, confirmação, activação e desbloqueio dos exames. Continua pendente apenas a repetição manual de checkout/retry no Sandbox após as correcções mais recentes; não foi executada nesta sessão.

## Configuração e segredos

Os nomes de variáveis necessários no servidor incluem:
- `FIREBASE_SERVICE_ACCOUNT_JSON`
- `EPAY_SECRET_KEY` (chave Live configurada apenas nas variáveis privadas do backend Render `estrada-jb-api`)
- `EPAY_WEBHOOK_SECRET` (apenas se o webhook geral for utilizado)
- `PHONE_AUTH_PEPPER`

Nunca colocar valores destas variáveis no GitHub, frontend, commits ou mensagens. As credenciais Firebase/ePay são mantidas nas variáveis de ambiente do backend Render `estrada-jb-api` e nunca no repositório. A configuração Live foi confirmada em 09/12/2026. Não copiar segredos nem alterar ambientes sem autorização expressa.

## Precauções

- Nunca activar assinatura apenas pelo `return_url`.
- Não confiar no preço, UID ou estado enviados pelo browser.
- Não usar o checkout fixo do painel ePay para testes: ele não identifica a conta Firebase iniciadora e pode operar em produção.
- O callback individual e a consulta de estado são o fluxo principal; webhook geral é opcional.
- A chave de idempotência é persistida por plano durante a sessão. Se a criação falhar, o retry reutiliza a mesma referência; pedidos presos em `creating` por mais de 2 minutos podem ser retomados com a mesma chave. A chave é limpa quando o estado consultado confirma activação, falha ou cancelamento.
- A existência de credenciais Live e o teste de 1 MT não significam que o lançamento comercial esteja autorizado. Não efectuar novas cobranças reais sem autorização.


## Teste real e reposição do preço — 09/12/2026

- O proprietário confirmou uma compra ePay Live de **1 MT** via M-Pesa; o painel ePay registou uma venda com estado `Pago` e receita líquida de 0,92 MZN.
- O proprietário confirmou que a subscrição Semanal Básica foi activada e que os Exames 1–25 ficaram acessíveis.
- O preço temporário foi substituído pelo preço normal aprovado de **50 MT** em `config.js` (interface) e `lib/epay.js` (backend); os testes automatizados foram alinhados para exigir 50 MT. Mantêm-se 7 dias de validade, 0 dias de carência e acesso aos Exames 1–25.
- A chave ePay Live e o segredo do webhook permanecem configurados em Production no Render; não foram alterados nesta reposição.
- Deployment Production `dpl_HiU92hUZ7JNC5yGHhZ76kgakH3yM`, commit `99718bdb6053ecd308cde46aa74b21558ff81735`, confirmado `READY`.
- O primeiro CI do commit intermédio `fab9cb1` falhou porque o teste ainda esperava 1 MT. O script foi corrigido para exigir 50 MT no commit `ebe755a`; o workflow `Validar integração Firebase` no commit `99718bdb` terminou com **SUCCESS** (run `48254566881`).
- **Confirmação visual concluída (09/12/2026):** o proprietário confirmou que o domínio oficial apresenta o Semanal Básico a 50 MT após a actualização. Não foi feita uma cobrança real de 50 MT; o teste real efectuado foi de 1 MT.
