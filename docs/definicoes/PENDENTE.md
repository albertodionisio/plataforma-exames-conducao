# PENDENTE — definições da aplicação

Tarefas do módulo de definições. Protocolo geral em `INSTRUCOES.md`.

## DEF-008 — Integração, testes e auditoria final das definições
- Estado: IMPLEMENTAÇÃO TÉCNICA CONCLUÍDA — controlos funcionais, consultas, submissões, testes e publicação Render confirmados. Pendências externas: factos legais/aprovação jurídica, confirmação do domínio Render em Firebase Authentication e validação visual global do proprietário.
- Última actualização: 2026-12-28.
- Ficheiros alterados: `public/definicoes/`, `public/ajuda/`, `public/afiliados/app.js`, `lib/feedback.js`, `api/admin/overview.js`, `server.js`, `app.js`, `firestore.rules`, `scripts/testar-definicoes.js`, `scripts/testar-definicoes-interacoes.js`, `scripts/testar-feedback.js`, `scripts/testar-firebase.js`, `config.js`, workflows e documentação.
- Definições/Ajuda: corrigidas informações desactualizadas sobre autenticação, histórico, subscrições e pagamentos; o histórico local rejeita registos incompletos ou fora dos intervalos válidos, evitando notas/valores inválidos e `NaN`. A página Definições consulta agora a subscrição do UID autenticado no Firestore, validando plano, datas, estado activo e carência; sem sessão apresenta ligação para login e sem registo pago indica acesso gratuito. O formulário de feedback aguarda a restauração da sessão Firebase, bloqueia envios repetidos, apresenta estado de envio e revalida a sessão antes de submeter. Foi acrescentado atalho directo para iniciar sessão.
- Feedback: formulário autenticado com categorias problema/sugestão/elogio/reclamação/outro, avaliação opcional, consentimento, mensagem de 20–2.000 caracteres e limite de cinco envios por UID/dia. A submissão usa o dispatcher existente `POST /api/admin/overview?source=feedback` (sem criar uma nova função Serverless); grava em `user_feedback`; Firestore nega acesso directo ao cliente; o proprietário consulta o histórico no novo separador «Feedback» através do mesmo dispatcher em GET. Não inclui e-mail nem telefone no registo do feedback.
- Documentos legais: foram publicados projectos detalhados de Termos de Utilização e Política de Privacidade, identificados expressamente como rascunhos sujeitos a revisão jurídica/aprovação do proprietário. Não os apresentar como documentos finais ou legalmente aprovados.
- Publicidade: recuperadas 15 posições Display históricas em Definições e no inventário permanente. Mantêm-se reservadas/a validar, sem activar todas as zonas. O teste temporário Interstitial (zona 12605082) comprovou a apresentação de um anúncio e foi removido do fluxo; mantém-se a biblioteca partilhada para os formatos Display. A reconciliação das posições Display continua pendente.
- Planos: permanece a secção dinâmica de resumo dos cinco pacotes baseada em `window.APP.planos`, sem duplicar preços ou durações em constantes independentes.
- CI actual: «Validar definições» run [52327250210](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52327250210) SUCCESS; «Validar integração Firebase» run [52327789721](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52327789721) SUCCESS, incluindo Auth/Firestore nos emuladores; «Validar acompanhamento» run [52327789724](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52327789724) SUCCESS. Cobrem sintaxe, atalhos/destinos, feedback, interacções, checkout, regras Firebase e emuladores.
- Deploy Render: frontend e backend confirmados LIVE na `main`; a implementação funcional está no commit `40170e89e18f902e4c2689fbd4b3ec2046ecfb56`, seguido de commits apenas documentais.

### Trabalho técnico concluído
- Tema claro/escuro com persistência local e sincronização entre páginas.
- Notificações locais com verificação de suporte, pedido de autorização, activação, desactivação e teste; sem prometer push ou avisos automáticos inexistentes.
- Histórico local validado e apresentado sem fabricar valores; estado da subscrição agora lido do Firestore pelo UID autenticado, com validação de plano, datas, validade, carência e estados sem plano/erro.
- Ajuda/FAQ e navegação por atalhos com destinos verificados; formulário de feedback com sessão Firebase restaurada, consentimento ligado à Política de Privacidade, bloqueio de duplo envio, validação, feedback de estado e submissão autenticada.
- Página Planos mantém resumo dinâmico e botões de adesão/checkout ePay com idempotência, validação do destino HTTPS e retorno de pagamento.
- Termos/Privacidade publicados como projectos claramente identificados; referências de alojamento e OAuth alinhadas com Render.
- Testes automatizados verificam sintaxe, destinos locais, atalhos, controlos, formulários, checkout, Firebase, regras e emuladores. Nenhum controlo decorativo é apresentado como funcional.

### Bloqueios e trabalho restante
1. Concluir CI Firebase/emuladores no commit final e corrigir qualquer falha.
2. Confirmar frontend e backend Render LIVE no mesmo commit final.
3. Confirmar que as 15 posições aparecem apenas como inventário histórico/reservado, com estado explícito e sem alegação de criativo activo. A reconciliação técnica dos pontos de inserção, formatos, elegibilidade e zonas/provedor pertence ao bloco 3 (publicidade), actualmente adiado, e não bloqueia DEF-008.
4. Confirmar dados factuais de conservação, localização/transferência de dados, responsável e contactos; obter revisão jurídica e aprovação dos Termos/Privacidade antes de os tratar como finais.
5. A validação visual global em telemóvel/computador será feita pelo proprietário depois de concluirmos o lote de implementação. A revisão jurídica/aprovação e factos pessoais/legais que só o proprietário pode confirmar ficam como dependências externas; não devem impedir a conclusão dos restantes controlos e testes.

### Bloqueios e trabalho restante
1. O proprietário deve confirmar em Firebase Authentication que `estrada-jb.onrender.com` está autorizado (e validar o fluxo Google no domínio Render); não foi possível alterar/verificar a consola externa a partir do repositório.
2. Confirmar factos legais de conservação, localização/transferência de dados, identidade/contactos do responsável; obter revisão jurídica e aprovação dos Termos/Privacidade antes de os tratar como finais.
3. A validação visual global em telemóvel/computador será feita pelo proprietário no lote final.
4. A reconciliação técnica das 15 posições, formatos, elegibilidade e zonas/provedor pertence ao bloco 3 (publicidade) adiado e não bloqueia DEF-008.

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
