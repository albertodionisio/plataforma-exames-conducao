# PENDENTE — geral e interface

> **Estado actualizado em 2026-11-28:** o Vercel é a plataforma de hospedagem e Preview da ESTRADA-JB. O Netlify foi abandonado e não constitui uma tarefa pendente. A FE-014 está concluída e registada em `HISTORICO.md`. A FE-001 está em validação final: adaptação Web por dimensões e orientação automática implementada em CSS; falta confirmar CI e validação visual/interactiva no Preview. Não alterar ficheiros reservados por outras tarefas.

## Geral (GER-)

### GER-031 — Correcção definitiva do PDF dos Sinais de Trânsito no leitor interno
- Estado: EM CURSO — ChatGPT-ESTRADA-6 — 2026-11-29 09:41:52 UTC — ficheiros: public/documentos/sinais-de-transito-otimizado.pdf, scripts/optimizar-pdf-sinais.py, scripts/testar-documentos.js, .github/workflows/optimizar-pdf-sinais.yml, .github/workflows/optimizar-sinais-pdf.yml, PENDENTE.md, HISTORICO.md — último sinal: 2026-11-29 09:41:52 UTC
- Parcial (07:20): feitos e enviados — PDF leve de 6,19 MB (original 9,95 MB, -38%, 69 páginas, qpdf OK); causa provável do «Invalid PDF structure»: o leitor pedia `/documentos/...` mas o site é servido da raiz do repositório (ficheiro em `/public/documentos/...`) e a regra `/(.*)` → `index.html` devolvia HTML ao PDF.js — caminho corrigido em `app.js`, cabeçalhos em `vercel.json`, testes actualizados. Verificado em 2026-11-29 06:40 no Preview do commit 9391004 (READY): `/public/documentos/sinais-de-transito-otimizado.pdf` devolve HTTP 200 com conteúdo `%PDF-1.5` linearizado de 6 187 064 bytes (não HTML), o `app.js` servido já usa esse caminho, e o PDF.js abre as 69 páginas (~1 s, teste local). Teste do dono no Android (07:15): o PDF.js desistiu por tempo e o visualizador nativo ficou em branco; por isso os Sinais passaram a abrir como 69 imagens WebP leves (`public/documentos/sinais/`, ~75 KB por página, carregadas à medida que se desce, sem PDF.js; recurso ao PDF.js se as imagens falharem; gerador `scripts/gerar-paginas-sinais.py`; o botão de download continua a dar o PDF original). Testado num Chromium móvel local: página 1 visível de imediato. Falta apenas a confirmação visual do dono no Preview (Sinais de Trânsito no leitor interno); o CI «Validar exames» falha por `testar-fluxo.js` (ESTRADA vs ESTRADA-JB), alheio a esta tarefa.
- Pedido do dono (2026-11-29): reduzir de forma segura o PDF dos Sinais (69 páginas) para abrir no leitor interno. Causa apurada: 99% do ficheiro são desenhos vectoriais; a compressão de imagens do Ghostscript não actua. Solução: reduzir a precisão decimal dos desenhos + linearizar, sem tocar no original (`original/referencia/sinais.pdf`).
- Cuidados: sem merge para main, sem produção; não alterar pagamentos, Firebase Auth, subscrições nem exames. Outra sessão alterou hoje (06:00–06:18) o leitor e os workflows deste PDF: este trabalho só substitui a cópia optimizada e desactiva a re-geração por Ghostscript.

## Interface (FE-)

### FE-001 — Auditoria de experiência móvel e acessibilidade
- Estado: EM CURSO — ChatGPT-ESTRADA-6 — transferência expressamente autorizada pelo dono em 2026-11-29 09:41:52 UTC.
- Objectivo: garantir uma única versão Web responsiva, que se adapte automaticamente à largura, altura e orientação real do ecrã.
- Implementado: foco visível; alvos de toque adequados; adaptações para ecrãs estreitos; imagens flexíveis; tabelas com scroll interno; cartões de planos responsivos; controlos de conta com 44 px; reorganização compacta para orientação horizontal de pouca altura; na realização de exames com imagem em horizontal, imagem à esquerda e enunciado/alternativas à direita, mantendo a organização vertical actual.
- Ficheiros autorizados: `styles.css` e `docs/auditorias/interface-movel.md`.
- Critérios de conclusão: CI aprovado; Preview Vercel READY; verificação visual/interactiva de 320, 360, 390 e 600 px, vertical e horizontal, incluindo cabeçalho/menu, catálogo, pergunta/imagem, alternativas, conta, planos, PDFs, zoom, foco e ausência de scroll horizontal da página. Confirmar no exame horizontal imagem à esquerda e pergunta/alternativas à direita; confirmar que a organização vertical não mudou.
- Restrições: não alterar `app.js`, `index.html` ou `config.js`; não mudar identidade visual, textos comerciais, preços, planos, autenticação ou regras dos exames. Não implementar selector manual de orientação na Web.
- Melhoria futura APK: selector manual no cabeçalho com Automático, Vertical e Horizontal; fica fora desta tarefa e não bloqueia a conclusão da versão Web.

## Melhorias futuras — fora das tarefas activas

- **APK — selector de orientação:** disponibilizar no cabeçalho as opções Automático, Vertical e Horizontal, guardando a preferência do utilizador. Não implementar na versão Web nesta fase.
### FE-015 — Planos completos até ao Exame 51 e ordem aleatória por tentativa
- Estado: EM CURSO — ChatGPT-ESTRADA-6 — 2026-11-29 09:44:13 UTC — ficheiros: app.js, config.js, lib/epay.js, public/assinaturas/planos.js, scripts/testar-fluxo.js, scripts/testar-assinaturas.js, REGRAS.md, docs/ESTRADA_Especificacao_Tecnica.md, docs/ESTADO-ATUAL.md, PENDENTE.md, HISTORICO.md — último sinal: 2026-11-29 09:44:13 UTC
- Pedido: os planos Semanal Completo e Mensal Completo desbloqueiam os Exames 1–51, inclusive; os planos Básicos mantêm o limite 1–25 e o Free mantém 1–3. Em cada nova tentativa, embaralhar a ordem das 25 perguntas de forma independente por exame, mantendo a associação entre enunciado, imagem, alternativas, índice correcto e resposta do candidato.
- Persistência: ao recarregar ou retomar uma tentativa activa, recuperar exactamente a mesma ordem, pergunta actual, respostas e prazo; após submissão, uma nova tentativa deve gerar uma nova ordem. A revisão pós-submissão deve respeitar a ordem efectivamente apresentada.
- Compatibilidade: aceitar assinaturas completas existentes com `exams: 50` como legado, sem retirar acesso; novos checkouts completos passam a registar 51. Não alterar preços, duração, carência, credenciais, pagamentos Live nem serviços externos.
- Pronto quando: catálogo, rota directa, cartões, backend de checkout e assinaturas existentes respeitam os limites; testes cobrem Básico, Completo 50/51, Free, nova tentativa, retoma/reload e revisão; CI aprovado; documentação e histórico actualizados.
- Cuidados: preservar os 3 exames gratuitos; não alterar a pontuação, tempo ou conteúdo das perguntas; não publicar em produção nem activar ePay Live.
