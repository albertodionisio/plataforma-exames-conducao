# PENDENTE — geral e interface

> **Estado actualizado em 2026-12-03:** o Vercel é a plataforma de hospedagem e Preview da ESTRADA-JB; o Netlify foi abandonado. FE-014 e FE-001 estão concluídas e registadas no histórico; a FE-001 foi confirmada visualmente pelo proprietário em telemóvel, nos modos vertical e horizontal. A única tarefa activa de interface é FE-015 — validação dos planos, tentativas e fluxo completo dos exames. A implementação e os testes automatizados estão aprovados; falta validação interactiva no Preview actualizado, condicionada pela quota temporária de deployments Vercel. A Fase 2 está autorizada em três frentes: revisão pedagógica/jurídica/duplicações dos 51 exames, reconciliação das tarefas antigas de conteúdo e validação FE-015. A integração/redistribuição de sinais fica para o final da Fase 2. Não alterar ficheiros reservados sem verificar a autorização e não fazer merge/publicação de produção.

## Geral (GER-)

## Interface (FE-)

## Melhorias futuras — fora das tarefas activas

- **APK — selector de orientação:** disponibilizar no cabeçalho as opções Automático, Vertical e Horizontal, guardando a preferência do utilizador. Não implementar na versão Web nesta fase.
### FE-015 — Planos completos até ao Exame 51 e ordem aleatória por tentativa
- Estado: EM CURSO — ChatGPT-ESTRADA-6 — actualizado em 2026-12-03 — ficheiros: app.js, config.js, lib/epay.js, public/assinaturas/planos.js, scripts/testar-fluxo.js, scripts/testar-assinaturas.js, scripts/testar-epay.js, REGRAS.md, docs/ESTRADA_Especificacao_Tecnica.md, docs/ESTADO-ATUAL.md, PENDENTE.md, HISTORICO.md — último sinal: 2026-12-03
- Pedido: os planos Semanal Completo e Mensal Completo desbloqueiam os Exames 1–51, inclusive; os planos Básicos mantêm o limite 1–25 e o Free mantém 1–3. Em cada nova tentativa, embaralhar a ordem das 25 perguntas de forma independente por exame, mantendo a associação entre enunciado, imagem, alternativas, índice correcto e resposta do candidato.
- Persistência: ao recarregar ou retomar uma tentativa activa, recuperar exactamente a mesma ordem, pergunta actual, respostas e prazo; após submissão, uma nova tentativa deve gerar uma nova ordem. A revisão pós-submissão deve respeitar a ordem efectivamente apresentada.
- Compatibilidade: aceitar assinaturas completas existentes com `exams: 50` como legado, sem retirar acesso; novos checkouts completos passam a registar 51. Não alterar preços, duração, carência, credenciais, pagamentos Live nem serviços externos.
- Validação automatizada (2026-12-03): CI `Validar exames` run `47108048564` SUCCESS. `testar-fluxo.js` confirmou acesso Free 1–3, Básicos 1–25, Completos 1–51, compatibilidade legada, ordem aleatória por tentativa, persistência de ordem/respostas/progresso/prazo, retoma, revisão pós-submissão e nova ordem na tentativa seguinte. `testar-assinaturas.js` confirmou limites e estados dos planos. Validador oficial, auditoria de estilo, auditoria de duplicações, barra inferior, PDFs e pacote Netlify também passaram.
- Preview: último deployment READY consultado `dpl_7RndRBtwpux2JPmAQL5jWkwjCx6i`, URL `https://plataforma-exames-conducao-eqgfav258-jjb18.vercel.app`, commit `c92670c72c102039de170fd65237ad32e3017026`. Está desactualizado em relação ao código validado `bd9e2cf`; a quota diária Vercel impediu um Preview novo. Não foi realizado teste manual de navegador nesta execução. A validação visual/interactiva pelo proprietário continua pendente.
- Pronto quando: catálogo, rota directa, cartões, backend de checkout e assinaturas existentes respeitam os limites; testes cobrem Básico, Completo 50/51, Free, nova tentativa, retoma/reload e revisão; CI aprovado; documentação e histórico actualizados.
- Cuidados: preservar os 3 exames gratuitos; não alterar a pontuação, tempo ou conteúdo das perguntas; não publicar em produção nem activar ePay Live.
