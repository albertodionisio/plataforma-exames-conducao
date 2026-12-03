# PENDENTE — geral e interface

> **Estado actualizado em 2026-11-29:** o Vercel é a plataforma de hospedagem e Preview da ESTRADA-JB. O Netlify foi abandonado e não constitui uma tarefa pendente. A FE-014 está concluída e registada em `HISTORICO.md`. A FE-001 está em validação final: adaptação Web por dimensões e orientação automática implementada em CSS; falta confirmar CI e validação visual/interactiva no Preview. Não alterar ficheiros reservados por outras tarefas.

## Geral (GER-)

## Interface (FE-)

## Melhorias futuras — fora das tarefas activas

- **APK — selector de orientação:** disponibilizar no cabeçalho as opções Automático, Vertical e Horizontal, guardando a preferência do utilizador. Não implementar na versão Web nesta fase.
### FE-015 — Planos completos até ao Exame 51 e ordem aleatória por tentativa
- Estado: EM CURSO — ChatGPT-ESTRADA-6 — actualizado em 2026-12-03 — ficheiros: app.js, config.js, lib/epay.js, public/assinaturas/planos.js, scripts/testar-fluxo.js, scripts/testar-assinaturas.js, scripts/testar-epay.js, REGRAS.md, docs/ESTRADA_Especificacao_Tecnica.md, docs/ESTADO-ATUAL.md, PENDENTE.md, HISTORICO.md — último sinal: 2026-12-03
- Pedido: os planos Semanal Completo e Mensal Completo desbloqueiam os Exames 1–51, inclusive; os planos Básicos mantêm o limite 1–25 e o Free mantém 1–3. Em cada nova tentativa, embaralhar a ordem das 25 perguntas de forma independente por exame, mantendo a associação entre enunciado, imagem, alternativas, índice correcto e resposta do candidato.
- Persistência: ao recarregar ou retomar uma tentativa activa, recuperar exactamente a mesma ordem, pergunta actual, respostas e prazo; após submissão, uma nova tentativa deve gerar uma nova ordem. A revisão pós-submissão deve respeitar a ordem efectivamente apresentada.
- Compatibilidade: aceitar assinaturas completas existentes com `exams: 50` como legado, sem retirar acesso; novos checkouts completos passam a registar 51. Não alterar preços, duração, carência, credenciais, pagamentos Live nem serviços externos.
- Parcial actualizado (2026-12-03): CI `Validar exames` run `47097288464` SUCCESS no commit `1c7733eeb8ba7e323d7a388ac7786f3c4d3ecdb0`. Os testes cobrem limites Free 1–3, Básicos 1–25, Completos 1–51, compatibilidade `exams: 50`, embaralhamento por tentativa, persistência da ordem/respostas/progresso/prazo, retoma, revisão pós-submissão e geração de nova ordem na tentativa seguinte; também cobrem resultados e autenticação simulada. A validação automatizada está aprovada. O CI mais recente que cobre FE-015 é `Validar exames` run `47102121386` (testes centrais SUCCESS; pacote Netlify legado em execução): `testar-fluxo.js` confirmou acesso 1–51, compatibilidade legada, ordem aleatória, retoma e revisão; `testar-assinaturas.js` confirmou os limites Free/Básico/Completo e os estados de plano. O Preview READY conhecido (commit 18af631) contém a implementação FE-015, mas não as revisões recentes de conteúdo; pode servir apenas para confirmar o fluxo de planos/tentativas. A criação de Preview actualizado foi bloqueada pela quota Vercel (mais de 100 deployments API/dia; retry em 24 h). Não foi feito teste manual de navegador nesta execução.
- Pronto quando: catálogo, rota directa, cartões, backend de checkout e assinaturas existentes respeitam os limites; testes cobrem Básico, Completo 50/51, Free, nova tentativa, retoma/reload e revisão; CI aprovado; documentação e histórico actualizados.
- Cuidados: preservar os 3 exames gratuitos; não alterar a pontuação, tempo ou conteúdo das perguntas; não publicar em produção nem activar ePay Live.
