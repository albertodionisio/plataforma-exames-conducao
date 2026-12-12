# ESTRADA-JB — Exames de condução

Aplicação de preparação para exames de condução em Moçambique.

> **Estado actualizado (27/11/2026):** consultar primeiro [Estado actual do projecto](docs/ESTADO-ATUAL.md). Esse documento consolida o estado validado do código, autenticação, exames, pagamentos Sandbox, CI, Preview e pendências. Notas antigas são registos históricos, não necessariamente o estado actual.

## Versão de validação

- 51 exames integrados nesta branch; 25 perguntas por exame.
- 3 exames gratuitos. A disponibilidade temporária dos Exames 31–51 nesta versão de validação não define a política comercial final.
- 60 minutos por exame; 0,8 valores por resposta certa; aprovação a partir de 18 valores.
- A correcção e a explicação pedagógica são apresentadas depois da submissão, na revisão.
- O modo de bypass de acesso pago está desligado em `config.js`.

## Autenticação e dados

A migração para Firebase está integrada na branch principal `main`, que é a referência única do estado actual. O proprietário confirmou o login Google no Preview depois de autorizar os domínios correspondentes no Firebase Authentication. O código inclui também email/palavra-passe, recuperação por email e autenticação telefónica por palavra-passe/custom token sem SMS/OTP.

Os testes automáticos de Auth/Firestore Emulator passaram no workflow Firebase. Isto não significa que as regras Firestore estejam publicadas: continuam por rever/publicar no projecto real. A publicação exige autorização expressa.

## Planos, pagamentos e assinaturas

A integração individual ePay está implementada e os testes automatizados passaram. O proprietário comprovou o fluxo completo em Sandbox: selecção do plano, checkout, confirmação, activação da assinatura e desbloqueio dos exames. A assinatura é associada ao UID autenticado que iniciou o checkout, mesmo quando o meio de pagamento pertence a familiar/terceiro.

**A ePay continua em Sandbox.** As credenciais actuais são de teste e não devem ser usadas para cobrança comercial. A publicação da `main` no Vercel não activa pagamentos live. Consultar [documentação ePay](epay/README.md).

## CI e Preview conhecidos

- GitHub Actions **Validar integração Firebase**, run [45949604987](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/45949604987): SUCCESS no commit `b3e72828`; inclui ePay/idempotência, validação de email, configuração Firebase, telefone e emuladores Auth/Firestore.
- GitHub Actions **Validar exames**, run [45949323808](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/45949323808): SUCCESS; a asserção das imagens dos Exames 26–30 foi corrigida para validar o caminho real, existência do ficheiro e renderização.
- Preview Vercel READY: [deployment actual](https://plataforma-exames-conducao-2my0yn28k-jjb18.vercel.app), commit `b3e72828`; [alias estável da branch](https://plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app).
- O proprietário já confirmou no Preview autenticação Google, planos Free/Semanal, pagamento Sandbox e execução do Exame 27. Não repetir estes testes.
- A migração BE-002 está concluída na branch, mas não publicada em produção. Regras Firestore continuam sem publicação e ePay live não está configurada.

## Desenvolvimento

- `node scripts/validar-exames.js` — valida os dados dos exames.
- `node scripts/testar-fluxo.js` — testa o fluxo dos exames (há uma asserção conhecida por actualizar para o caminho actual da imagem do Exame 27).
- `node scripts/testar-epay.js` — testes locais da integração ePay sem chamadas externas.
- `node scripts/testar-epay-checkout.js` — testa criação, repetição e retry idempotente do checkout sem chamadas externas.
- `node scripts/testar-firebase.js` e workflows do Firebase — validação da configuração e dos emuladores.
- `node scripts/testar-cache.js` — valida cache e exclusões de dados privados.

## Cache e utilização offline

A cache individual mantém tentativas, histórico e último resultado separados pelo UID Firebase no navegador; não sincroniza dados pessoais entre dispositivos. O Service Worker reutiliza recursos estáticos públicos e o Vercel aplica cache CDN partilhada. API, autenticação, Firebase/Firestore, pagamentos, callbacks, webhooks, pedidos autenticados e URLs com parâmetros ficam excluídos. A configuração HTTP está em `vercel.json`; ver [documentação da cache](docs/cache-estrada.md).

## Documentação principal

1. [Estado actual](docs/ESTADO-ATUAL.md) — fonte rápida do estado real.
2. [Instruções para sessões](INSTRUCOES.md) e [Regras do projecto](REGRAS.md).
3. [Pendências](PENDENTE.md) e [Histórico](HISTORICO.md).
4. [Especificação técnica](docs/ESTRADA_Especificacao_Tecnica.md).
5. [Firebase](docs/firebase/README.md) e [ePay](docs/epay/README.md).
6. [Guia de nomenclatura oficial](docs/GUIA-NOMENCLATURA.md) — nomes da interface e regra «exame/exames».

O GitHub é a fonte principal do projecto e `main` é a referência única. O alojamento e os deployments são geridos pelo Vercel; o Netlify foi abandonado. As actualizações normais passam a ser feitas directamente na `main`.

## Segurança

Não guardar chaves, tokens, passwords, service accounts nem ficheiros `.env` no repositório. Segredos devem existir apenas no ambiente de servidor apropriado. Manter as credenciais ePay de teste até à decisão de comercialização; nessa altura, rever as variáveis de Preview e Production. Nunca guardar segredos no repositório.
