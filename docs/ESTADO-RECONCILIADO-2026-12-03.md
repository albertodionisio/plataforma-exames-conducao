# Estado reconciliado da ESTRADA-JB — actualização de 2026-12-03

## Finalidade

Este documento actualiza a auditoria anterior da branch `docs/reconciliacao-estado-2026-12-03`, porque a consolidação da migração Firebase e das tarefas dependentes alterou o estado das branches, das Pull Requests e da `main`. A auditoria anterior deve ser lida como fotografia histórica anterior à consolidação, não como estado actual.

## Referência actual

- Repositório: `albertodionisio/plataforma-exames-conducao`.
- Branch de referência: `main`.
- Commit de referência no início desta actualização documental: `6c8e6516775ce0b84c55d5046f79717cb9e8b1d4`.
- Hosting activo: Vercel.
- Backend activo: Firebase Authentication e Firestore.
- Netlify e Supabase não fazem parte da arquitectura activa.
- As credenciais e variáveis existentes foram preservadas. As credenciais ePay continuam em modo de teste; a substituição pelas credenciais comerciais/Live fica para a etapa de preparação de lançamento, mediante confirmação do proprietário.

## Consolidação já aplicada na main

A `main` foi actualizada com trabalho anteriormente disperso em branches e Pull Requests. A integração foi selectiva: versões mais completas foram reconciliadas com alterações já existentes, preservando funcionalidades e evitando duplicação.

- Migração funcional Firebase da antiga PR #3: integrada na `main`; a PR #3 consta como merged.
- Fundação Firebase da PR #2: fechada como duplicada/superada pela migração completa; não foi integrada separadamente.
- Google OAuth da PR #8: correcção de encaminhamento dos previews efémeros para o alias estável integrada directamente na `main`, preservando os leitores internos de PDF. A PR #8 foi fechada como já absorvida.
- Autenticação por telefone moçambicano: alterações úteis da branch `fix/auth-telefone-mocambique` integradas na `main`.
- Retorno e estado activo dos planos ePay: alterações úteis da branch `fix/epay-return-domain-active-plan` integradas na `main`.
- Cache individual/partilhada da PR #7: integrada e reconciliada com Firebase, Vercel e exclusões de dados privados. A PR #7 foi fechada como já absorvida.

O fecho das PRs #2, #7 e #8 não apagou as respectivas branches nem removeu o histórico Git.

## CACHE-001 — complemento CDN da PR #1

A PR #1 continha uma versão antiga do Service Worker. A versão já integrada na `main` foi mantida por incluir salvaguardas adicionais: apenas GET estáticos da mesma origem, exclusão de URLs com parâmetros, pedidos com Authorization, APIs, Firebase/Firestore, Identity Toolkit, Secure Token, pagamentos, callbacks, webhooks e respostas `no-store`, além de limite de 800 entradas.

Foram aproveitadas apenas as políticas CDN compatíveis com Vercel:
- `/data/exames/*`: cache CDN partilhada de 30 dias (`s-maxage=2592000`), com revalidação em segundo plano.
- `/public/*`: cache CDN partilhada de 365 dias (`s-maxage=31536000`), com cache do navegador limitada a 24 horas.

A validação estática correspondente foi acrescentada a `scripts/testar-cache.js`. Não foram reintroduzidos `netlify.toml`, `cache-bootstrap.js` ou o build Netlify. A PR #1 permanece aberta até à conclusão das verificações desta actualização; o seu conteúdo não deve ser novamente integrado em bloco.

## Exame 31 — PR #9

A PR #9 contém ilustrações contextuais SVG para as perguntas 7, 10, 14, 21, 22 e 24, além de alterações ao Exame 31, mapa de rastreabilidade e registos documentais.

- A PR permanece aberta e não foi integrada na `main`.
- A validação visual pelo proprietário continua obrigatória antes de qualquer integração definitiva.
- A PR altera `data/exames/PENDENTE.md`, ficheiro reservado no âmbito de DADOS-086. Essa alteração documental não deve ser integrada enquanto a reserva estiver activa.
- A existência de um deployment Preview antigo não prova que o commit mais recente da PR esteja publicado ou validado.

## Tarefas e reservas que continuam separadas

- FE-015: testes automatizados do fluxo, planos, tentativas e distribuição global foram executados durante a consolidação; a confirmação visual/interactiva pelo proprietário continua distinta dos testes CI.
- DADOS-086: respeitar a reserva explícita dos ficheiros indicados no protocolo; não editar nem substituir o respectivo estado por inferência.
- Integração e validação visual dos sinais: continuam adiadas para o final da Fase 2, conforme decisão do proprietário.
- A recuperação da sequência original do APK não deve ser inferida apenas da redistribuição determinística das 1.275 perguntas.

## Pull Requests e branches após esta actualização

- PR #1 — cache CDN/individual: aberta; complemento CDN aplicado directamente na `main`; aguarda validação CI final e fecho documental.
- PR #2 — fundação Firebase: fechada como duplicada/superada pela PR #3; branch preservada.
- PR #3 — migração Firebase completa: merged.
- PR #7 — cache individual/partilhada: fechada depois de as funcionalidades úteis terem sido integradas directamente na `main`; branch preservada.
- PR #8 — Google OAuth Preview: fechada depois da integração directa na `main`; branch preservada.
- PR #9 — ilustrações contextuais do Exame 31: aberta; aguarda Preview do commit actual e validação visual do proprietário.
- As branches de documentação, autenticação por telefone e ePay continuam preservadas como histórico e fonte de rastreabilidade; não apagar branches nesta fase.

## Publicação e credenciais

A `main` está ligada ao Vercel com deployment automático de produção. Um push para `main` pode publicar a versão. Durante esta sequência, o limite diário de deployments do Vercel já foi reportado como bloqueio temporário; confirmar o deployment correspondente ao commit final antes de declarar produção actualizada.

Nenhuma variável, chave ou credencial Firebase/ePay foi alterada nesta reconciliação. As credenciais ePay de teste não devem ser tratadas como credenciais comerciais de produção.

## Critério de conclusão

Uma integração só fica concluída quando:
1. as alterações úteis estão na `main`, sem duplicar o que já existe;
2. os testes automatizados relevantes passam no commit exacto;
3. a publicação Vercel corresponde ao commit pretendido;
4. as validações visuais que dependem do proprietário são confirmadas separadamente;
5. as reservas documentais e de conteúdo continuam respeitadas.
