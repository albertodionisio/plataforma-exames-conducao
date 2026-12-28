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
**Domínio de produção:** `https://estrada-jb.onrender.com` (Render Static Site `estrada-jb`). API: `https://estrada-jb-api.onrender.com` (Render Web Service `estrada-jb-api`).

**Regra actual:** testar autenticação Google e Firebase no domínio Render. Os aliases e deployments `*.vercel.app` que aparecem em registos antigos são históricos, não são previews activos nem destinos de produção. Não criar ou usar novos deployments Vercel para este projecto.

Firebase Hosting e Cloud Functions não são usados para alojar a aplicação. O frontend é publicado no Render Static Site e as APIs são encaminhadas pelo dispatcher Node `server.js` no Render Web Service.

As regras Firestore e as configurações Firebase continuam a ser geridas no Firebase Console; esta decisão não altera o fornecedor de identidade/dados.

O proprietário confirmou manualmente que o login Google foi corrigido e validado. Isto complementa, mas não substitui, os testes automatizados. A `main` está publicada no Render; a publicação do código não significa que as regras Firestore já estejam aplicadas no Firebase real.

## Activação futura

Antes de publicar as regras Firestore no projecto real:
1. rever `firestore.rules` e `firestore.indexes.json` contra as decisões actuais (incluindo não exigir email verificado);
2. confirmar que os testes no Emulator Suite continuam aprovados;
3. obter autorização expressa para publicar as regras no Firebase real.

A integração na `main` e o deployment Render já foram executados. A publicação das regras Firestore é uma operação separada e ainda não foi realizada.

Não apagar nem alterar o projecto Supabase antigo sem pedido explícito. As contas existentes foram identificadas pelo proprietário como contas de teste; não há migração de contas reais a executar nesta fase.
