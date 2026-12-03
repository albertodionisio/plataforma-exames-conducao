# Estado actual do projecto ESTRADA-JB

**Actualizado:** 3 de Dezembro de 2026  
**Branch de referência:** `feat/firebase-full-migration`  
**Commit funcional/documental validado:** `65378092861bf3e93f21c064229283a2779b3dac`  
**Produção:** não publicada; `main` não foi alterada nesta fase.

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
| Auditoria de conteúdo — Etapa 5 | Parcial; em execução | 51 exames × 25 perguntas confirmados. Sem alertas de estilo: Exames 39, 40, 41, 43, 44, 45, 48 e 49. Ainda requerem revisão: Exames 42, 46, 47, 50 e 51; no bloco APK 1–30, o auditor sinaliza 2, 5, 12, 14, 16, 20, 26 e 28–30. DADOS-085 concluiu a comparação transversal 31–51 com zero candidatos lexicais restantes. Os 182 candidatos concentrados nos Exames 1–30 são apenas pistas, não duplicações confirmadas, e estão em classificação manual na DADOS-086, preservando a origem APK. Mapas E31, E32, E35, E38, E39, E48 e E49 actualizados; integração de sinais continua adiada.
| DADOS-058 — Duplicações 40–51 | CONCLUÍDA na branch | Exame 51 revisto; 11 perguntas substituídas, mapa actualizado, 25 perguntas preservadas e distribuição A7/B6/C6/D6. CI de exames e Firebase SUCCESS. A auditoria transversal DADOS-085 foi concluída; os candidatos APK 1–30 seguem em DADOS-086. |
| DADOS-086 — Classificação de candidatos APK 1–30 | EM CURSO | 182 candidatos do CI 47096661380; primeira passagem aos 17 grupos de maior confiança: 14 grupos de duplicação confirmados, 2 falsos positivos (imagens/gestos diferentes) e 1 erro jurídico corrigido em E23Q3. Quatro grupos já foram reformulados: prevenção de acidentes (E9/E12/E27/E23Q19), seguro obrigatório (E10/E23/E24), transporte de criança com menos de 3 anos (E12Q10/E23Q23) e criança de 6 anos (E13Q23/E23Q20), com imagens preservadas; 10 grupos confirmados aguardam correcção e os restantes candidatos continuam por classificar. |
| FE-001 — Responsividade Web | **CONCLUÍDA (03/12/2026)** | Confirmação final do proprietário de que as restantes verificações visuais/funcionais estão comprovadas; CSS estático aprovado (`styles.css` blob `c33cd5d`); Preview READY no deployment `dpl_D6Vp1tRQyuWcW4xT6aQwvexLYkWH`, commit `a018a65b`. FE-001 removida de `PENDENTE.md` e registada nos históricos. O teste do Exame 42 é separado e pertence ao fluxo de acesso/planos (FE-015). |\n| Experiência de exame | Parcialmente validada | Imagens, navegação, cronómetro, avaliação e resultado foram confirmados pelo proprietário; embaralhamento por tentativa, persistência após reload e revisão foram aprovados em CI. Falta a confirmação visual do proprietário no Preview actualizado. |
| CI — exames | **SUCCESS no commit `74cc123` (03/12/2026)** | Run [47096661380](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47096661380): sintaxe, distribuição 51×25, assinaturas, fluxo completo, validador oficial, auditoria de estilo e auditoria de duplicações aprovados. Zero candidatos lexicais restantes entre 31–51; 182 candidatos para classificação manual nos Exames 1–30, nenhum deles automaticamente confirmado como duplicação. O auditor de estilo assinala os Exames 2, 5, 12, 14, 16, 20, 26, 28–30, 42, 46, 47, 50 e 51 para revisão humana. |
| CI — Firebase | **SUCCESS no HEAD documental actual** | Run [47084092860](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47084092860), commit `a018a65b`; sintaxe/API, ePay, validação de email, configuração Firebase, autenticação por telefone e testes isolados de Authentication/Firestore aprovados. |
| Preview Vercel | **READY no HEAD actual** | Deployment `dpl_D6Vp1tRQyuWcW4xT6aQwvexLYkWH`, commit `a018a65b`; URL estável da branch `https://plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app`. |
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
