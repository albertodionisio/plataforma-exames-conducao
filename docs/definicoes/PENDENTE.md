# PENDENTE — definições da aplicação

Tarefas do módulo de definições. Protocolo geral em `INSTRUCOES.md`.

## DEF-008 — Integração, testes e auditoria final das definições
- Estado: EM CURSO — implementação técnica actualizada na `main`; revisão jurídica e reconciliação final do inventário publicitário ainda pendentes.
- Última actualização: 2026-12-25.
- Ficheiros alterados: `public/definicoes/`, `public/ajuda/`, `public/afiliados/app.js`, `api/feedback.js`, `api/admin/overview.js`, `server.js`, `app.js`, `firestore.rules`, `scripts/testar-definicoes.js`, `scripts/testar-feedback.js`, workflows e documentação.
- Definições/Ajuda: corrigidas informações desactualizadas sobre autenticação, histórico, subscrições e pagamentos; o histórico local rejeita registos incompletos ou fora dos intervalos válidos, evitando notas/valores inválidos e `NaN`. Os atalhos para Ajuda, Planos, Termos, Privacidade e feedback têm destinos explícitos.
- Feedback: formulário autenticado com categorias problema/sugestão/elogio/reclamação/outro, avaliação opcional, consentimento, mensagem de 20–2.000 caracteres e limite de cinco envios por UID/dia. A submissão usa o dispatcher existente `POST /api/admin/overview?source=feedback` (sem criar uma nova função Serverless); grava em `user_feedback`; Firestore nega acesso directo ao cliente; o proprietário consulta o histórico no novo separador «Feedback» através do mesmo dispatcher em GET. Não inclui e-mail nem telefone no registo do feedback.
- Documentos legais: foram publicados projectos detalhados de Termos de Utilização e Política de Privacidade, identificados expressamente como rascunhos sujeitos a revisão jurídica/aprovação do proprietário. Não os apresentar como documentos finais ou legalmente aprovados.
- Publicidade: recuperadas 15 posições históricas em Definições e no inventário permanente. Quatro dimensões/locais foram reafirmados nas instruções recentes; as restantes posições provêm de versões anteriores. Todas estão identificadas como reservadas/a validar; nenhuma é marcada como anúncio activo. A correspondência com scripts, zonas AdCash e elegibilidade por plano ainda deve ser reconciliada antes de activar criativos.
- Planos: permanece a secção dinâmica de resumo dos cinco pacotes baseada em `window.APP.planos`, sem duplicar preços ou durações em constantes independentes.
- Testes: «Validar definições» run 51845053744 SUCCESS no commit `ef99d69d0ba2f2720be1533266e7b783d221be79`; inclui sintaxe, navegação, inventário de 15 posições, feedback e configuração Vercel. «Validar acompanhamento» run 51845053683 SUCCESS no mesmo commit. «Validar integração Firebase» run 51845053699 estava em execução na última consulta, com os testes de interface, afiliados, feedback, finanças e scanner de valores inválidos já aprovados; faltavam os testes dos emuladores.
- Deploy Render: o frontend e backend estão a receber os commits mais recentes; confirmar ambos LIVE no commit final antes de marcar publicação concluída.

### Bloqueios e trabalho restante
1. Concluir CI Firebase/emuladores no commit final e corrigir qualquer falha.
2. Confirmar frontend e backend Render LIVE no mesmo commit final.
3. Reconciliar cada uma das 15 posições publicitárias com o código actual, a localização real, formato, elegibilidade e zona/provedor; a lista histórica não prova integração activa.
4. Confirmar dados factuais de conservação, localização/transferência de dados, responsável e contactos; obter revisão jurídica e aprovação dos Termos/Privacidade antes de os tratar como finais.
5. A validação visual global em telemóvel/computador será feita pelo proprietário depois de concluirmos o lote de implementação, conforme o método de trabalho acordado.

### Critérios de fecho
- CI final aprovado, incluindo regras Firestore/emuladores e teste unitário do feedback.
- Frontend e backend Render LIVE no commit final.
- Nenhum botão ou ligação sem acção/destino real ou estado explícito.
- Feedback submetido por utilizador autenticado, guardado com consentimento, limitado contra abuso e consultável apenas pelo proprietário.
- As 15 posições publicitárias reconciliadas com o código, sem marcar anúncios como activos sem prova.
- Termos e Privacidade com factos confirmados e revisão jurídica registada; até lá, permanecem projectos.
- Preços, durações e benefícios dos cinco pacotes obtidos da configuração activa.

### Cuidados
Não inventar dados legais, contactos, funcionalidades, preços ou estados de anúncios. Não efectuar pagamentos, transferências, reembolsos nem activar novas zonas publicitárias. Não declarar documentos legalmente aprovados sem revisão competente.
