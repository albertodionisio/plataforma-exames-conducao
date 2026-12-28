# Firebase — arquitectura e estado de activação do ESTRADA-JB

**Actualizado:** 04 de Dezembro de 2026  
**Project ID:** `plataforma-exames-conducao`  
**Branch de referência:** `main`  
**BE-002:** CONCLUÍDA e integrada na `main` pela PR #3 (03/12/2026).  
**Aplicação:** código integrado na `main` e publicado pelo Render. **Firestore:** regras ainda não publicadas no projecto Firebase real.

Consultar [Estado actual do projecto](../ESTADO-ATUAL.md) para o resumo consolidado. Este documento descreve a configuração actual na `main` e separa testes automatizados, validação manual já confirmada pelo proprietário e operações externas ainda pendentes.

## Estado confirmado

| Componente | Estado actual | Limite |
|---|---|---|
| Firebase Authentication — Google | Validado manualmente no Preview pelo proprietário | Domínios Preview/alias foram autorizados no Firebase Console. |
| Email/palavra-passe | Implementação e testes de emulador presentes | Não afirmar que todos os fluxos reais de email foram manualmente validados no Preview. |
| Telefone/palavra-passe | Backend custom token e testes automatizados presentes | Não usa SMS/OTP e não comprova titularidade do número. |
| Cloud Firestore | Perfil, colecções e regras revistas; testes no Emulator Suite passaram | Regras ainda não publicadas no projecto real. |
| Firebase Admin SDK | Utilizado no backend para operações privilegiadas | Service account apenas em secret do ambiente servidor. |
| Firebase Hosting | Não adoptado | A aplicação está alojada no Render Static Site `estrada-jb`. |
| Cloud Storage | Não adoptado | Perguntas e imagens são recursos estáticos no repositório. |
| Cloud Functions | Não adoptado | Endpoints backend são encaminhados pelo dispatcher Node `server.js` no Render Web Service `estrada-jb-api`. |
| Cloud Messaging / Push | Não activo | Requer implementação, configuração e testes específicos. |
| App Check / Analytics / Crashlytics | Não activos nesta entrega | Não declarar recolha ou enforcement activos. |

## Projecto e autenticação

### Domínios autorizados — registo operacional

Lista comunicada pelo proprietário e confirmada na consola Firebase em 28 de Novembro de 2026. **Preservar estes domínios; não os substituir automaticamente quando houver um novo deployment.**

| Domínio | Tipo | Utilização |
|---|---|---|
| `plataforma-exames-conducao.firebaseapp.com` | Default | Domínio Firebase |
| `plataforma-exames-conducao.web.app` | Default | Domínio Firebase |
| `plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app` | Custom | Alias histórico Render (não operacional; não usar para novos testes) |
| `plataforma-exames-conducao-r6givqbf2-jjb18.vercel.app` | Custom | Domínio histórico Render (não operacional) |

**Estado actualizado (04/12/2026):** o proprietário confirmou que o Google Login foi corrigido e validado. Não voltar a tratar esta correcção como pendente. Preservar os domínios autorizados já existentes e confirmar o domínio de produção na consola Firebase sempre que houver alterações de domínio.

**Endereço de produção:** https://plataforma-exames-conducao.vercel.app. O fluxo de trabalho actual usa exclusivamente a `main`; não criar novos Preview deployments para validação.

**Regra obrigatória antes/depois de cada deployment:** abrir Firebase Console → Authentication → Settings → Authorized domains; confirmar que o link de Preview utilizado está nesta lista. A configuração `config.js` usa sempre este alias estável como `authDomain` em qualquer Preview Render; o hostname aleatório de cada deployment nunca deve ser usado como `authDomain`. O alias deve ser reatribuído ao deployment READY mais recente da branch após cada actualização. Para validar o Google login, abrir o domínio Render acima. Não remover os domínios existentes sem autorização do proprietário.

Link directo para a configuração: https://console.firebase.google.com/project/plataforma-exames-conducao/authentication/settings


- Project ID: `plataforma-exames-conducao`.
- Firestore: base `(default)`, região documentada `africa-south1`.
- A configuração Web pública está em `config.js`. A Firebase Web API key é identificador público; service account, private keys, OAuth client secrets e tokens nunca devem ser incluídos no frontend.
- Google login foi comprovado pelo proprietário no Preview depois de autorizar o domínio exacto do deployment e o alias estável da branch.
- Email/password cria a conta e inicia sessão sem exigir confirmação obrigatória do email, conforme decisão do proprietário. Recuperação depende do acesso à caixa de correio.
- Telefone/password usa endpoint backend e Firebase custom token; não envia SMS/OTP e não deve apresentar o número como verificado.

## Firestore e modelo de dados

Colecções utilizadas/preparadas:
- `users/{uid}` — perfil mínimo da conta.
- `subscriptions/{uid}` — plano e validade da assinatura.
- `payment_transactions/{transactionId}` — registos de checkout e confirmação.
- `exam_attempts/{attemptId}` — estrutura prevista para tentativas/resultados, sujeita à implementação e validação backend correspondentes.
- `phone_auth_accounts` e `phone_auth_rate_limits` — dados técnicos de autenticação telefónica, acessíveis apenas ao Admin SDK.

As regras seguem princípio default-deny e isolamento por UID. A versão da `main` permite criar perfil sem exigir email verificado, conforme decisão do proprietário; não foi copiada a regra antiga da branch `feat/firebase-firestore-foundation` que impunha essa exigência. O cliente não deve escrever directamente pagamentos, assinaturas ou resultados finais. Consultas de dados do utilizador devem filtrar pelo UID autenticado; as regras Firestore não funcionam como filtros.

**Importante:** `firestore.rules` e `firestore.indexes.json` foram revistos contra o modelo actual e os testes no Emulator Suite passaram no run `45949604987`. As regras continuam apenas na branch e **não foram publicadas** no Firebase real. A publicação exige autorização expressa.

## Autenticação telefónica

O fluxo aceita números em formato internacional E.164 e normaliza números moçambicanos. A palavra-passe é processada no servidor com scrypt e salt; o identificador do documento é HMAC do número. O servidor emite Firebase custom token e aplica limites anti-abuso.

Não existe SMS/OTP nem prova de que o utilizador controla o número. Contas exclusivamente telefónicas não têm recuperação automática segura de palavra-passe sem mecanismo adicional previamente configurado. Esta limitação deve ser comunicada antes de disponibilizar o método publicamente.

## Configuração do servidor

Variáveis sensíveis são configuradas apenas como secrets no ambiente apropriado:
- `FIREBASE_SERVICE_ACCOUNT_JSON`
- `PHONE_AUTH_PEPPER`
- segredos da ePay descritos em [docs/epay/README.md](../epay/README.md)

Na configuração Render consultada em 04/12/2026, `FIREBASE_SERVICE_ACCOUNT_JSON`, `PHONE_AUTH_PEPPER`, `EPAY_SECRET_KEY` e `EPAY_WEBHOOK_SECRET` estão limitadas ao Preview da branch antiga `feat/firebase-full-migration`; não foram encontradas variáveis de Production. Por isso, a interface pode estar publicada, mas os endpoints de pagamento/autenticação privilegiada não ficam operacionais em Production até que as variáveis necessárias sejam configuradas. Os valores não foram lidos nem expostos. Antes de produção, confirmar directamente no Firebase/IAM as permissões mínimas da service account. Nunca guardar valores secretos neste repositório, nem copiar secrets Preview para Production.


### Preview actualizado — 03 de Dezembro de 2026

- Render deployment READY: `dpl_Fcj56huWwG9XkqZ3wYFUSjd7iTy7`.
- Commit do deployment: `d89547d280b2b83cfb247fbd600e1e0c1c2e9161`; o código funcional incluído foi validado em `43691ae` (CI `Validar exames` run `47110788332` SUCCESS).
- Alias estável `plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app` confirmado na lista de aliases do deployment READY. É o alias autorizado que deve ser usado para testes Google; não usar o hostname único `plataforma-exames-conducao-7ghmjbohi-jjb18.vercel.app` como `authDomain`.
- A lista de domínios autorizados do Firebase não foi alterada nesta execução. Antes do teste manual, confirmar o alias estável em Firebase Console → Authentication → Settings → Authorized domains.

## Testes e evidências

O GitHub Actions **Validar integração Firebase** run `47278054672` terminou com sucesso no commit `1c3d20aa7842c7c8dfb1905158f06ae5360f1caa`, incluindo testes ePay, autenticação telefónica e testes Authentication/Firestore no Emulator Suite. O run posterior `47278351540` está a validar a restauração dos comportamentos dos cartões de planos. Incluiu:
- verificação de sintaxe das funções backend;
- testes ePay sem chamadas externas;
- testes de validação de email;
- testes da configuração Firebase;
- testes de autenticação telefónica;
- testes Authentication e Firestore no Emulator Suite, incluindo regras.

O proprietário confirmou manualmente que o login Google foi corrigido e validado. Isto complementa, mas não substitui, os testes automatizados. A `main` está publicada no Render; a publicação do código não significa que as regras Firestore já estejam aplicadas no Firebase real.

## Activação futura

Antes de publicar as regras Firestore no projecto real:
1. rever `firestore.rules` e `firestore.indexes.json` contra as decisões actuais (incluindo não exigir email verificado);
2. confirmar que os testes no Emulator Suite continuam aprovados;
3. obter autorização expressa para publicar as regras no Firebase real.

A integração na `main` e o deployment Render já foram executados. A publicação das regras Firestore é uma operação separada e ainda não foi realizada.

Não apagar nem alterar o projecto Supabase antigo sem pedido explícito. As contas existentes foram identificadas pelo proprietário como contas de teste; não há migração de contas reais a executar nesta fase.
