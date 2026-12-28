# ESTRADA-JB — Exames de condução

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

Aplicação de preparação para exames de condução em Moçambique.

> **Estado actualizado (27/11/2026):** consultar primeiro [Estado actual do projecto](docs/ESTADO-ATUAL.md). Esse documento consolida o estado validado do código, autenticação, exames, pagamentos Sandbox, CI, Preview e pendências. Notas antigas são registos históricos, não necessariamente o estado actual.

## Versão de validação

- 51 exames integrados nesta branch; 25 perguntas por exame.
- Exames 1–3 gratuitos; Exames 4–51 dependem de plano activo. O plano Completo dá acesso aos 51 exames.
- 60 minutos por exame; 0,8 valores por resposta certa; aprovação a partir de 18 valores.
- A correcção e a explicação pedagógica são apresentadas depois da submissão, na revisão.
- O modo de bypass de acesso pago está desligado em `config.js`.

## Autenticação e dados

A migração para Firebase está integrada na branch principal `main`, que é a referência única do estado actual. O proprietário confirmou o login Google no Preview depois de autorizar os domínios correspondentes no Firebase Authentication. O código inclui também email/palavra-passe, recuperação por email e autenticação telefónica por palavra-passe/custom token sem SMS/OTP.

Os testes automáticos de Auth/Firestore Emulator passaram no workflow Firebase. Isto não significa que as regras Firestore estejam publicadas: continuam por rever/publicar no projecto real. A publicação exige autorização expressa.

## Planos, pagamentos e assinaturas

A integração individual ePay está implementada e os testes automatizados passaram. O proprietário comprovou o fluxo completo em Sandbox: selecção do plano, checkout, confirmação, activação da assinatura e desbloqueio dos exames. A assinatura é associada ao UID autenticado que iniciou o checkout, mesmo quando o meio de pagamento pertence a familiar/terceiro.

**A ePay continua em Sandbox.** As credenciais actuais são de teste e não devem ser usadas para cobrança comercial. A publicação da `main` no Render não activa pagamentos Live. Consultar [documentação ePay](epay/README.md).

## CI e Preview conhecidos

- GitHub Actions **Validar integração Firebase**, run [45949604987](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/45949604987): SUCCESS no commit `b3e72828`; inclui ePay/idempotência, validação de email, configuração Firebase, telefone e emuladores Auth/Firestore.
- GitHub Actions **Validar exames**, run [45949323808](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/45949323808): SUCCESS; a asserção das imagens dos Exames 26–30 foi corrigida para validar o caminho real, existência do ficheiro e renderização.
- Preview Vercel READY: [deployment actual](https://plataforma-exames-conducao-2my0yn28k-jjb18.vercel.app), commit `b3e72828`; [alias estável da branch](https://plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app).
- O proprietário já confirmou no Preview autenticação Google, planos Free/Semanal, pagamento Sandbox e execução do Exame 27. Não repetir estes testes.
- A migração BE-002 está concluída na branch, mas não publicada em produção. Regras Firestore continuam sem publicação e ePay live não está configurada.

## Desenvolvimento

- `node scripts/validar-exames.js` — valida os dados dos exames.
- `node scripts/testar-fluxo.js` — testa o fluxo integral dos exames, resultados, revisão e navegação.
- `node scripts/testar-epay.js` — testes locais da integração ePay sem chamadas externas.
- `node scripts/testar-epay-checkout.js` — testa criação, repetição e retry idempotente do checkout sem chamadas externas.
- `node scripts/testar-firebase.js` e workflows do Firebase — validação da configuração e dos emuladores.
- `node scripts/testar-cache.js` — valida cache e exclusões de dados privados.

## Cache e utilização offline

A cache individual mantém tentativas, histórico e último resultado separados pelo UID Firebase no navegador; não sincroniza dados pessoais entre dispositivos. O Service Worker reutiliza recursos estáticos públicos e o Render Static Site serve os recursos através da sua CDN. API, autenticação, Firebase/Firestore, pagamentos, callbacks, webhooks, pedidos autenticados e URLs com parâmetros ficam excluídos. A configuração HTTP activa deve ser mantida no serviço Render e nos headers do servidor; `vercel.json` é configuração histórica, não usada para publicar. ver [documentação da cache](docs/cache-estrada.md).

## Documentação principal

1. [Estado actual](docs/ESTADO-ATUAL.md) — fonte rápida do estado real.
2. [Instruções para sessões](INSTRUCOES.md) e [Regras do projecto](REGRAS.md).
3. [Pendências](PENDENTE.md) e [Histórico](HISTORICO.md).
4. [Especificação técnica](docs/ESTRADA_Especificacao_Tecnica.md).
5. [Firebase](docs/firebase/README.md) e [ePay](docs/epay/README.md).
6. [Guia de nomenclatura oficial](docs/GUIA-NOMENCLATURA.md) — nomes da interface e regra «exame/exames».

O GitHub é a fonte principal do projecto e `main` é a referência única. O alojamento e os deployments são geridos exclusivamente pelo Render; Vercel e Netlify não são plataformas operacionais deste projecto. As actualizações normais passam a ser feitas directamente na `main`.

## Segurança

Não guardar chaves, tokens, passwords, service accounts nem ficheiros `.env` no repositório. Segredos devem existir apenas no ambiente de servidor apropriado. As credenciais ePay são mantidas apenas nas variáveis de ambiente do servidor. Não trocar ambientes, activar cobranças nem repetir pagamentos reais sem autorização específica. Nunca guardar segredos no repositório.
