# PENDENTE — definições da aplicação

Tarefas do módulo de definições. Protocolo geral em `INSTRUCOES.md`.

## DEF-008 — Integração, testes e auditoria final das definições
- Estado: PRIORIDADE ACTIVA — concluir integralmente a implementação funcional, auditoria de controlos e testes; revisão jurídica/factos externos ficam separados como dependências do proprietário.
- Última actualização: 2026-12-28.
- Ficheiros alterados: `public/definicoes/`, `public/ajuda/`, `public/afiliados/app.js`, `lib/feedback.js`, `api/admin/overview.js`, `server.js`, `app.js`, `firestore.rules`, `scripts/testar-definicoes.js`, `scripts/testar-feedback.js`, workflows e documentação.
- Definições/Ajuda: corrigidas informações desactualizadas sobre autenticação, histórico, subscrições e pagamentos; o histórico local rejeita registos incompletos ou fora dos intervalos válidos, evitando notas/valores inválidos e `NaN`. A página Definições consulta agora a subscrição do UID autenticado no Firestore, validando plano, datas, estado activo e carência; sem sessão apresenta ligação para login e sem registo pago indica acesso gratuito. O formulário de feedback aguarda a restauração da sessão Firebase, bloqueia envios repetidos, apresenta estado de envio e revalida a sessão antes de submeter. Foi acrescentado atalho directo para iniciar sessão.
- Feedback: formulário autenticado com categorias problema/sugestão/elogio/reclamação/outro, avaliação opcional, consentimento, mensagem de 20–2.000 caracteres e limite de cinco envios por UID/dia. A submissão usa o dispatcher existente `POST /api/admin/overview?source=feedback` (sem criar uma nova função Serverless); grava em `user_feedback`; Firestore nega acesso directo ao cliente; o proprietário consulta o histórico no novo separador «Feedback» através do mesmo dispatcher em GET. Não inclui e-mail nem telefone no registo do feedback.
- Documentos legais: foram publicados projectos detalhados de Termos de Utilização e Política de Privacidade, identificados expressamente como rascunhos sujeitos a revisão jurídica/aprovação do proprietário. Não os apresentar como documentos finais ou legalmente aprovados.
- Publicidade: recuperadas 15 posições Display históricas em Definições e no inventário permanente. Mantêm-se reservadas/a validar, sem activar todas as zonas. O teste temporário Interstitial (zona 12605082) comprovou a apresentação de um anúncio e foi removido do fluxo; mantém-se a biblioteca partilhada para os formatos Display. A reconciliação das posições Display continua pendente.
- Planos: permanece a secção dinâmica de resumo dos cinco pacotes baseada em `window.APP.planos`, sem duplicar preços ou durações em constantes independentes.
- Testes anteriores: «Validar definições» run 51845616532 SUCCESS e «Validar integração Firebase» run 51845616452 SUCCESS no commit `8164f4cfa8725e04c58169131b8893dd43d79bf7`. Nova suite «Validar definições» run 52326155192 SUCCESS no commit `4f06dd704e5adfcc1e6c1a9b0b8e123c94d48ffb`: sintaxe, estrutura, navegação, feedback, interacções, checkout e configuração Render.
- Deploy Render: frontend e backend estavam a receber o commit `4f06dd704e5adfcc1e6c1a9b0b8e123c94d48ffb`; confirmar ambos LIVE antes de fechar a publicação.

### Trabalho técnico obrigatório — não deixar controlos sem função
- Auditar todas as rotas e estados de Definições, Ajuda, Planos, Termos, Privacidade e feedback; enumerar cada botão, ligação, atalho, separador, select, toggle e formulário.
- Confirmar que cada controlo executa uma acção concreta, tem destino válido, validação, feedback e tratamento de erro; remover ou desactivar com explicação os controlos que não possam funcionar, sem simular sucesso.
- Verificar persistência de preferências, permissões, navegação de retorno, submissões reais ao backend, protecção contra duplo clique/replay e acessibilidade por teclado.
- Criar/actualizar testes automatizados por fluxo e por controlo, incluindo sucesso, falha, sessão expirada, utilizador sem permissão e dados inválidos.

### Bloqueios e trabalho restante
1. Concluir CI Firebase/emuladores no commit final e corrigir qualquer falha.
2. Confirmar frontend e backend Render LIVE no mesmo commit final.
3. Confirmar que as 15 posições aparecem apenas como inventário histórico/reservado, com estado explícito e sem alegação de criativo activo. A reconciliação técnica dos pontos de inserção, formatos, elegibilidade e zonas/provedor pertence ao bloco 3 (publicidade), actualmente adiado, e não bloqueia DEF-008.
4. Confirmar dados factuais de conservação, localização/transferência de dados, responsável e contactos; obter revisão jurídica e aprovação dos Termos/Privacidade antes de os tratar como finais.
5. A validação visual global em telemóvel/computador será feita pelo proprietário depois de concluirmos o lote de implementação. A revisão jurídica/aprovação e factos pessoais/legais que só o proprietário pode confirmar ficam como dependências externas; não devem impedir a conclusão dos restantes controlos e testes.

### Critérios de fecho
- CI final aprovado, incluindo regras Firestore/emuladores e teste unitário do feedback.
- Frontend e backend Render LIVE no commit final.
- Nenhum botão ou ligação sem acção/destino real ou estado explícito.
- Feedback submetido por utilizador autenticado, guardado com consentimento, limitado contra abuso e consultável apenas pelo proprietário.
- As 15 posições documentadas como inventário histórico/reservado, sem marcar anúncios como activos sem prova; a reconciliação técnica da publicidade fica para o bloco 3 adiado.
- Termos e Privacidade com factos confirmados e revisão jurídica registada; até lá, permanecem projectos.
- Preços, durações e benefícios dos cinco pacotes obtidos da configuração activa.

### Cuidados
Não inventar dados legais, contactos, funcionalidades, preços ou estados de anúncios. Não efectuar pagamentos, transferências, reembolsos nem activar novas zonas publicitárias. Não declarar documentos legalmente aprovados sem revisão competente.
