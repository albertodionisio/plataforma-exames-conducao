# MEMÓRIA CENTRAL DO PROJECTO — ESTRADA-JB

> Documento de continuidade para o proprietário e para qualquer sessão humana ou assistida que trabalhe no projecto. Actualizar sempre que uma decisão, implementação, teste, publicação, bloqueio ou pendência mudar. Esta memória complementa — não substitui — os registos detalhados de tarefas e commits.

**Última consolidação:** 28/12/2026  
**Repositório e fonte de verdade:** https://github.com/albertodionisio/plataforma-exames-conducao  
**Branch de trabalho:** `main` exclusivamente.  
**Frontend público:** https://estrada-jb.onrender.com  
**Backend público:** https://estrada-jb-api.onrender.com  
**Plataforma de publicação operacional:** Render. Não usar Vercel como destino de publicação deste projecto sem nova decisão explícita do proprietário.

## 1. Como manter esta memória

1. Ler este ficheiro no início de cada sessão, juntamente com `INSTRUCOES.md`, `docs/ESTADO-ATUAL.md`, os planos e os ficheiros `PENDENTE.md`.
2. GitHub `main` é a fonte de verdade. Memórias de conversa, resumos e afirmações anteriores não substituem a consulta ao repositório, CI e Render.
3. Registar decisões do proprietário como decisões; não as converter em suposições. Preservar decisões antigas e anotar quando uma decisão posterior as substitui.
4. Cada alteração concluída deve deixar evidência: ficheiros, ID da tarefa, commit, testes/workflows e deployment, quando aplicável.
5. Separar sempre: **pedido**, **implementado no código**, **testado**, **publicado**, **confirmado em utilização real**. Um estado LIVE não prova funcionamento comercial, criativos reais ou validação visual.
6. Não inventar dados, IDs, imagens, resultados, credenciais ou evidências. Nunca guardar segredos, tokens, passwords, chaves privadas, keystores ou dados pessoais sensíveis.
7. Não apagar histórico. O detalhe completo das entregas permanece em `HISTORICO.md`; as tarefas em aberto/reservadas permanecem nos `PENDENTE.md`; decisões e regras permanentes em `REGRAS.md`; estado técnico e operacional em `docs/ESTADO-ATUAL.md`.
8. Após cada bloco relevante, actualizar esta memória e os documentos especializados no mesmo conjunto de commits, e confirmar novamente o conteúdo remoto.

## 2. Identidade, objectivo e forma de trabalho

ESTRADA-JB é uma plataforma de preparação para exames de condução, com exames, sinais de trânsito, Código da Estrada, planos de assinatura, autenticação, pagamentos, painel administrativo, publicidade e programa de afiliados. O objectivo do proprietário é concluir as funcionalidades previstas, estabilizar, validar e preparar a aplicação Android.

Regras permanentes:
- Trabalhar directamente na `main`; não criar branches, PRs ou previews.
- Inspeccionar primeiro o código, documentos, histórico e referências aprovadas. Corrigir a causa real; preservar o que já foi aprovado.
- Trabalhar sequencialmente sobre tarefas registadas. Não duplicar tarefas nem voltar a implementar algo já integrado.
- O proprietário autorizou execução autónoma das tarefas pendentes dentro dos limites descritos em `INSTRUCOES.md`; isso não autoriza custos, operações financeiras reais, alteração de segredos, lançamentos comerciais ou acções irreversíveis sem autorização específica.
- Não interromper continuamente o proprietário para validações visuais intermédias quando os testes e implementação podem avançar. Identificar claramente as validações reais que dependem dele.
- Textos e interfaces devem parecer produto profissional real, não conteúdo genérico ou artificial.

## 3. Produto e regras funcionais conhecidas

### Exames
- Modelo documentado: 51 exames, 25 perguntas cada, quatro alternativas e uma correcta; 1 hora; escala de 20 valores; 0,8 por resposta certa; aprovação a partir de 18 valores; no máximo duas erradas/em branco.
- Usar «exame», não «simulado».
- Exames 1–3 gratuitos; exames 4–51 dependem do plano activo; Mensal Completo desbloqueia 1–51.
- O catálogo em telemóvel retrato deve manter pelo menos três colunas; nunca cair para duas. Cartões compactos, mas legíveis; adaptar para mais colunas em ecrãs maiores.
- O histórico de exames, dados e auditorias pedagógicas está documentado em `data/exames/`, `docs/GUIA-PERGUNTAS.md` e `HISTORICO.md`. Confirmar o estado actual antes de assumir que todo o conteúdo está validado.

### Quiz de Sinais
- Integração principal documentada em `public/quiz-sinais.js` e `public/quiz-sinais.css`, com banco `original/extraido/quizz/quizz-corrigido.json`: 417 perguntas, nove categorias e imagens.
- Fluxo: categoria, temporizador desligado ou 30 s, pergunta ilustrada, quatro alternativas, feedback, avanço, resultado, repetição e regresso ao catálogo.
- Existem pendências históricas de revisão de conteúdo/imagens e qualidade de alternativas. Consultar `original/extraido/quizz/PENDENTE.md`; não declarar revisão integral concluída sem evidência.

### Planos e assinaturas
- Preservar preços, duração, permissões e regras documentadas em `REGRAS.md`; qualquer alteração financeira exige confirmação do proprietário.
- Mensal Completo remove publicidade. A elegibilidade dos restantes planos está definida no dossier AdCash.
- Não inferir taxa ePay nem líquido quando os valores reais não forem fornecidos.

### Autenticação e segurança
- Firebase Authentication está integrado no frontend; métodos e estado exactos devem ser confirmados nos documentos e serviços actuais.
- Login normal e entrada administrativa são percursos separados. A entrada «ADM; JJB» não deve transformar uma sessão normal em sessão administrativa; painel protegido por autorização server-side e UID do proprietário.
- Dados administrativos, pagamentos, subscrições e afiliados devem ser obtidos por APIs autenticadas; manter isolamento por UID e regras Firestore deny-by-default.
- Não guardar ou revelar credenciais. Não declarar login real validado apenas com testes simulados.

### ePay e finanças
- Checkout deve associar a assinatura ao UID autenticado que iniciou a compra, mesmo quando o pagador é terceiro.
- Idempotência, retries, webhooks assinados e estados terminais têm testes próprios.
- Painel financeiro deve usar bruto, taxa e líquido reais. Taxa ePay de 8% foi referida como custo da ePay, não comissão da plataforma; não estimar valores.
- Sincronização ePay deve reconciliar por referência externa, ser paginada/idempotente e não inventar correspondências. Pagamentos sem referência válida devem ficar por investigar.
- Nunca efectuar pagamentos, reembolsos ou levantamentos reais sem autorização específica.

### Programa de afiliados
- Comissão apenas na primeira compra paga de cada indicado; renovações não geram comissão. Reverter comissão em reembolso/cancelamento.
- Cada indicado conta uma única vez para progressão.
- Escalões documentados: 15% / 20% / 25%, com progressão após 7 + 10 primeiras compras pagas (confirmar regras actuais em `docs/ACOMPANHAMENTO` e `PENDENTE.md`).
- Levantamento mínimo documentado mais recente: 225 MT; taxa de 21%; líquido apresentado antes da confirmação. Pagamentos manuais por M-Pesa/e-Mola; não existe pagamento automático.
- A maturação sugerida de 7–14 dias foi registada como recomendação por confirmar, não como regra activada.

### Painel administrativo
- Cabeçalho «ESTRADA-JB · PROPRIETÁRIO»; módulos Visão geral, Utilizadores, Assinaturas, Pagamentos e Relatórios, além das áreas financeiras/AdCash conforme implementação actual.
- A simplificação financeira não deve remover nem alterar métricas AdCash.
- AdCash mantém impressões, CPM, cliques, receita, saldo, zonas, filtros e relatórios.
- Não confundir dados de teste com receita comercial.

## 4. Interface, banners e navegação

- Catálogo de exames: banner promocional no topo, nunca no fundo. Alterna a cada nova entrada/regresso entre upgrade (sempre o próximo plano superior) e convite para afiliados.
- Página Planos: banner de afiliados; não mostrar banner de upgrade nessa página.
- Afiliado activo não deve receber convite para aderir.
- Não mostrar banners promocionais durante exame, quiz ou leitura de conteúdo.
- O proprietário rejeita efeitos de transição lentos ou vistosos. A navegação deve ser imediata, com transição curta e discreta entre páginas; não mostrar apresentação, barra de progresso, atraso, piscar ou estado de espera.
- FE-018: `app.js` separa `renderizarRota()` e `rota()`; destino renderizado imediatamente; fade discreto de 140 ms depois da renderização; primeira renderização sem animação; respeita `prefers-reduced-motion`. A montagem AdCash ocorre em paralelo, centralizada após a rota, com observação de slots assíncronos.

## 5. Publicidade AdCash

- Decisão expressa: AdCash exclusivamente. Não integrar AdSense nem AdMob.
- Website registado: `https://estrada-jb.onrender.com`; o ID mais recente registado pelo proprietário é 1682520 (o histórico também contém o ID antigo 1680922). Confirmar no painel antes de alterar.
- Publisher ID registado: 1191700. Saldo anteriormente visto 0,09 USD não prova entrega de anúncios.
- A biblioteca AdCash deve ser carregada uma vez. Display usa `aclib.runBanner`; Video Slider usa `aclib.runVideoSlider`. Não tratar Video Slider como Display.
- Zonas confirmadas:
  - Sinais de Trânsito cabeçalho 728×90: 12605654.
  - Código da Estrada cabeçalho 728×90: 12605662.
  - Quiz de Sinais abaixo da configuração 336×280: 12605690.
  - Catálogo inferior 336×280: 12605718.
  - Catálogo entre exames 25 e 26, 300×100: 12606070.
  - Video Slider no fundo da página Planos: 12606110.
- Video Slider deve permanecer no fundo de Planos, depois de todos os cartões/conteúdos; não mover para o catálogo nem duplicar a zona sem confirmação do fornecedor.
- O catálogo superior 728×90 foi pedido como posição de publicidade; confirmar zona/estado actual no dossier antes de activar. Os quadros inferiores de catálogo e quiz foram também especificados em conversas como 250×250, mas as zonas existentes registadas são 336×280 em posições específicas. Resolver discrepâncias com o proprietário/AdCash, não inventar dimensões ou IDs.
- Espaços sem criativo real não devem mostrar anúncios ilustrativos ou placeholders apresentados como publicidade. Não afirmar que um anúncio está activo sem confirmar criativo/entrega.
- Anti-Adblock: instalador oficial analisado, mas não executar nem integrar sem autorização explícita. Render Static Site não fornece cron/shell persistente convencional; não fingir compatibilidade.
- Dossier detalhado: `docs/adcash/INTEGRACAO-ADCASH.md`.



### Adenda posterior — HilltopAds (01/01/2027)
- O proprietário actualizou a decisão de publicidade: HilltopAds passa a ser a segunda rede, mantendo AdCash; a regra anterior «AdCash exclusivamente» deixa de impedir esta integração.
- Primeira etiqueta recebida: MultiTag Banner 300×250, isolada em `public/ads/hilltopads.js` e associada apenas à posição dedicada no final do Catálogo. Não espalhar a etiqueta por outras páginas/posições.
- Elegibilidade da nova posição igual à do espaço inferior do Catálogo já existente. Sem alteração a preços, planos, AdCash ou pagamentos.
- Estado de integração: código publicado na main; deploy e validação real de anúncios/impressões ainda pendentes de confirmação.

## 6. Infraestrutura e publicação

- Render é o destino operacional confirmado pelo proprietário.
- Frontend: `https://estrada-jb.onrender.com`.
- Backend: `https://estrada-jb-api.onrender.com`.
- Ambos ligados ao repositório e branch `main`, com auto-deploy por commit, segundo o registo de migração.
- Serviço frontend Render ID: `srv-dcj9geugekts7396us5g`, nome `estrada-jb`, tipo static_site.
- Último deployment confirmado na verificação anterior: `dep-dcp6mi02206s73bmlhsg`, commit `cb76ebfc77c19c9928f84a78cbb969f9cd1c5c62`, estado LIVE. Reconsultar Render antes de apresentar como estado actual.
- Backend foi criado manualmente; `render.yaml` pode declarar apenas o frontend. Não criar backend duplicado nem alterar Blueprint sem análise.
- A Vercel teve bloqueios de quota HTTP 402 e já não é a plataforma operacional escolhida. Referências Vercel antigas devem ser entendidas como registo histórico, não como instrução de deploy actual.
- LIVE confirma publicação, não login real, ePay real, dados administrativos, criativos AdCash ou validação visual.

## 7. Trabalho recente: FE-018 — transição de navegação

- Pedido: substituir a transição que parecia uma apresentação em cada clique por mudança de página rápida, natural e discreta.
- Código `app.js`: commit `19cd218e35931cbfda4f07799717edf6b3051e8e`.
- Teste `scripts/testar-transicao-navegacao.js`: commit `cd4bd45dd61f17c6807b014e873c3f897539b6c1`.
- Documentação/estado: commits `10fc57ab4ef006ab169fafdbe20b78fbf5d51eb6` e actualizações subsequentes.
- Workflow Firebase run 52240990224 SUCCESS segundo o registo anterior, incluindo sintaxe, transição, montagem AdCash, 15 posições, finanças/afiliados e emuladores. A validação de acompanhamento run 52240990194 estava pendente na consulta documentada.
- Render foi posteriormente confirmado LIVE no deployment `dep-dcp6mi02206s73bmlhsg`, commit `cb76ebfc77c19c9928f84a78cbb969f9cd1c5c62`.
- Limite honesto: a publicação foi confirmada; a sensação visual exacta ainda depende de observação real no browser/dispositivo. Se o proprietário disser que não está correcto, inspeccionar a implementação actual e corrigir a causa, sem acrescentar efeitos por tentativa.

## 8. Pendências e validações

O estado de tarefas muda com frequência. A lista autoritativa é sempre a versão actual de `PENDENTE.md`, `data/exames/PENDENTE.md`, `original/extraido/quizz/PENDENTE.md` e do plano mestre. Não copiar esta secção como se fosse uma lista de tarefas completa e actualizada.

Pendências operacionais conhecidas na última consolidação:
- FE-016 / BE-003: programa de afiliados, integração e validações reais; consultar reservas e progresso exactos no PENDENTE. O código já inclui convite, painel, ledger, progressão e gestão, mas validação real de operações comerciais continua separada.
- GER-050: recuperação/refinamento do dashboard ePay; implementação parcial documentada, sem inventar gráfico diário, taxa de aprovação ou reembolsos sem dados reais.
- FE-017: banner de upgrade refinado; deployment/CI final e validação visual ainda estavam em curso na última nota consultada.
- GER-048: módulos administrativos, sincronização ePay, dados reais, login do proprietário e apresentação requerem validações descritas no PENDENTE.
- Autenticação real no domínio Render, ePay autenticada, afiliados reais, criativos AdCash, e validações visuais em telemóvel/computador não devem ser marcados como concluídos sem prova.
- Preparação Android/assinatura e outras tarefas antigas devem ser consultadas nos ficheiros actuais; não presumir que estados antigos ainda são válidos.

## 9. Mapa de documentação — onde está o detalhe

| Ficheiro | Conteúdo |
|---|---|
| `INSTRUCOES.md` | Protocolo obrigatório para sessões, segurança, reservas, commits e validação |
| `PENDENTE.md` | Tarefas gerais, interface, backend e infra; estados e reservas actuais |
| `data/exames/PENDENTE.md` | Tarefas de dados e exames |
| `original/extraido/quizz/PENDENTE.md` | Tarefas do Quiz de Sinais |
| `HISTORICO.md` | Histórico cronológico detalhado de trabalho concluído e decisões |
| `docs/ESTADO-ATUAL.md` | Estado técnico/operacional, testes, deployments e bloqueios |
| `REGRAS.md` | Regras de negócio e decisões do proprietário |
| `docs/ACOMPANHAMENTO/PLANO-MESTRE.md` | Plano transversal do que falta |
| `docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md` | Etapas do plano mestre concluídas |
| `docs/adcash/INTEGRACAO-ADCASH.md` | Zonas, scripts, dimensões, elegibilidade e diagnóstico AdCash |
| `docs/GUIA-PERGUNTAS.md` | Regras editoriais e pedagógicas dos exames |
| `docs/firebase/` | Autenticação, segurança, sincronização e integração Firebase |
| `docs/anexos/` | Evidências visuais e anexos de decisões/integrações |

## 10. Estado e sequência operacional — 28/12/2026

- ARQ-001: implementação e validações automáticas concluídas; retirada da sequência activa.
- GER-048/ePay/Afiliados: implementação técnica e testes automatizados concluídos; validação ePay real fica para o proprietário; payouts aguardam credencial do fornecedor e eventual adaptação à API escolhida.
- DEF-008: implementação funcional concluída e publicada no Render; todos os botões, ligações, atalhos, formulários e estados têm acções/destinos reais ou indisponibilidade explícita. CI de definições, Firebase/emuladores e acompanhamento aprovados. Permanecem confirmação factual/aprovação jurídica, domínio Render autorizado em Firebase Auth e validação visual global do proprietário.
- Próxima frente: GER-039/GER-049 — Android e validação final.
- FE-018/FIN-003/PUB-003/GER-051 — publicidade e navegação adiadas, não canceladas; não retomar sem nova decisão do proprietário.
- Levantamentos: toda a lógica, programação, segurança, gestão e testes internos devem ficar concluídos; apenas credencial do fornecedor e adaptação à API escolhida ficam em aberto.


## 11. Regra de actualização contínua

Esta memória não é um texto para escrever uma vez e esquecer. Cada sessão deve:
- adicionar decisões novas com data e origem («decisão do proprietário»);
- actualizar estado quando a implementação, CI ou deployment mudar;
- ligar commits, workflows e evidências;
- preservar o que já foi feito e explicar o que foi substituído;
- nunca transformar uma intenção em implementação, nem implementação em validação;
- terminar a sessão deixando o GitHub suficientemente actualizado para outra sessão continuar sem depender da conversa anterior.


## Estado geral verificado — 28/12/2026, 14:06 UTC

**Retrato datado da consulta.** Na próxima sessão, voltar a consultar GitHub, workflows e Render antes de apresentar o estado como actual.

### Situação geral
- O índice automático, gerado em 28/12/2026, contabiliza **38 tarefas nas pendências** e mostra as Fases 2, 3, 4, 5, 6 e 8 activas; Fases 1 e 7 concluídas.
- A prioridade indicada pelo plano é resolver os bloqueios individuais da Fase 2. DADOS-001 a DADOS-031 e DADOS-034/039 aparecem EM VALIDAÇÃO; DADOS-079/080/082 têm estados específicos de adiamento/implementação no registo de exames. EM VALIDAÇÃO não significa falha nem conclusão.
- O Quiz de Sinais: revisão semântica/visual das 417 perguntas e integração principal estão documentadas como concluídas; consultar o PENDENTE próprio para trabalho residual.
- O projecto ainda **não está declarado concluído nem pronto para lançamento**. Permanecem tarefas de conteúdo, produto/infraestrutura, painel/financeiro, definições/publicidade, validações reais e preparação Android.

### Pendências gerais visíveis
- FE-018 — transição global e montagem AdCash: código e testes principais implementados; deployment Render LIVE no commit actual da documentação. Percepção visual final por confirmar; entrega de criativos AdCash é validação separada.
- ARQ-001 — consolidação de backend/Central Financeira: em curso; auditoria e consolidação de rotas/arquitectura por fechar. Não activar PawaPay nem alterar credenciais sem autorização.
- DEF-008 — Definições/Ajuda/feedback/publicidade: implementação parcial; faltam reconciliação das 15 posições Display, confirmação de factos legais e revisão/aprovação jurídica de Termos/Privacidade.
- BE-003 / FE-016 — afiliados: motor, ledger, UI e integrações implementados/publicados em etapas; validação autenticada/comercial real permanece separada. Não efectuar levantamentos.
- GER-039 — Android TWA: aguarda o proprietário gerar o APK e fornecer SHA-256 do certificado; depois pode ser gerado/publicado o assetlinks. Não partilhar keystore/password.
- GER-048 / FIN-008 / GER-050 — painel administrativo ePay/receitas: implementação, dashboards e testes existentes; faltam validações autenticadas com dados ePay reais e etapas visuais/dados dependentes de fonte real.
- FIN-003 — dashboard AdCash: implementação parcial documentada; confirmar token/configuração e respostas reais da Reporting API. Não assumir métricas/receita activas.
- PUB-003 — quadros/identificação dos espaços publicitários: código e testes documentados; validação visual e criativos reais dependem da integração confirmada.
- GER-049 — resiliência Firebase Android: implementação na main; falta prova no Android instalado.
- FE-017 / GER-051 — banners: implementação na main e testes documentados; revisão visual final permanece no lote global.
- DADOS-001… — tarefas de exames: ver data/exames/PENDENTE.md individualmente; não presumir que todos os 51 exames têm a mesma pendência.
- Quiz: ver original/extraido/quizz/PENDENTE.md; não reabrir etapas marcadas concluídas sem evidência concreta.

### Publicação Render — consulta efectuada
- Frontend estrada-jb (srv-dcj9geugekts7396us5g): deployment dep-dcp6ou03o20c739t8dj0, commit 8757db886057f77c0fea24dd2b74fccaa47a42a8, **LIVE**.
- Backend estrada-jb-api (srv-dcj9k26gekts7397af4g): deployment dep-dcp6ou14ejuc73c8ucag, mesmo commit 8757db886057f77c0fea24dd2b74fccaa47a42a8, **LIVE**.
- URLs: https://estrada-jb.onrender.com e https://estrada-jb-api.onrender.com.
- Isto confirma deployment, não valida login autenticado, ePay live, transferências, anúncios reais ou experiência visual.

### GitHub Actions — consulta ao commit 8757db8
- Validar acompanhamento run 52311102546: **SUCCESS**.
- Validar integração Firebase run 52311102792: **IN_PROGRESS** no momento da consulta; não declarar CI integral concluído até confirmar resultado final.
- Workflows históricos SUCCESS não substituem o resultado do commit actual.

### Critério para declarar projecto terminado
Só declarar concluído quando os exames e conteúdos obrigatórios estiverem fechados; funcionalidades acordadas implementadas e integradas; CI/regressão relevantes aprovados; autenticação, pagamentos, afiliados e relatórios externos validados de forma segura com dados reais quando autorizados; publicidade correctamente identificada; documentação legal aprovada; Android/TWA e associação digital prontos; auditoria global e testes em dispositivos concluídos; e proprietário confirmar o lançamento. Dependências externas devem ficar listadas, nunca escondidas ou simuladas.

---



## Regra permanente Render — decisão do proprietário (28/12/2026)

Render é a plataforma oficial e obrigatória de alojamento, runtime, build, configuração e publicação da ESTRADA-JB. Frontend Static Site `estrada-jb` (`https://estrada-jb.onrender.com`, `srv-dcj9geugekts7396us5g`) e backend Web Service `estrada-jb-api` (`https://estrada-jb-api.onrender.com`, `srv-dcj9k26gekts7397af4g`) estão ligados à `main` com auto-deploy por commit. GitHub `main` é a fonte de verdade do código; Render é a plataforma de execução e publicação. Não usar Vercel, nem como backup, preview, build ou destino API. Todos os documentos e instruções contraditórios devem ser alinhados com esta decisão. O backend é um serviço Render já existente, criado manualmente; não duplicar nem adoptar por Blueprint sem auditoria/autorização.


## Actualização Android — 28/12/2026

- GER-039: origem oficial de empacotamento corrigida para Render (`https://estrada-jb.onrender.com`), mantendo TWA, APK directo e Package ID aprovado `mz.estradajb.app`.
- Foi identificado que a SHA-256 anteriormente registada pertence a um APK com Package ID diferente (`app.vercel.plataforma_exames_conducao.twa`) e URL Vercel. Não reutilizar essa impressão digital. `public/well-known/assetlinks.json` está temporariamente vazio até receber o certificado correcto.
- GER-049: proxy same-origin Firebase no `render.yaml` e cache dos bundles no Service Worker; a validação automatizada não substitui a confirmação no Android instalado.
- Dependência externa restante: proprietário gerar/assinar o APK com o Package ID aprovado, enviar apenas SHA-256 pública e efectuar instalação/testes físicos. Não partilhar keystore/password.
