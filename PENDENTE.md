# PENDENTE — geral e interface

Leia `INSTRUCOES.md` antes de reservar uma tarefa. Formato e protocolo estão lá.

## Geral (GER-)

## GER-039 — Fase 5.2: pacote Android (TWA) ESTRADA-JB
- Estado: AGUARDA O DONO — tudo o que se faz sem o APK está na `main` (manifesto, ícone novo da estrada, assetlinks, guia). Próximo passo: o dono gera o APK com `docs/android/GUIA-GERAR-APK.md` e envia a SHA-256 (Claude-4).
- Pedido: decisões de `docs/android/ESTRATEGIA-EMPACOTAMENTO.md` aprovadas pelo dono (TWA, APK directo, `mz.estradajb.app`, orientação do ecrã).
- Parcial (2026-12-09): manifesto completo (`id`, `scope`, `lang`, `orientation`, ícones maskable, atalhos) com teste. Preparado também: `scripts/gerar-assetlinks.js` (gera `public/well-known/assetlinks.json` a partir da SHA-256), rewrite/cabeçalhos em `vercel.json`, Service Worker a ignorar `/.well-known/`, e `docs/android/GUIA-GERAR-APK.md` para o dono. Confirmado que este ambiente não consegue construir o APK (sem rede, sem Android SDK). Falta, por esta ordem: (1) dono gera o APK no PWABuilder e envia a SHA-256; (2) correr o gerador e publicar o assetlinks; (3) teste real no telemóvel (login Google, exame, pagamento); (4) verificar o selector de orientação.
- Pronto quando: APK instalável que abre o site sem barra do navegador, login Google e pagamento a funcionar; defeitos bloqueadores resolvidos.
- Cuidados: nunca guardar a chave de assinatura (keystore) nem palavras-passe no repositório; sem Google Play nem custos sem autorização.

## GER-037 — Fase 3.2: sincronização multi-dispositivo do exame em curso e dos resultados
- Estado: EM VALIDAÇÃO — implementada na `main` em 2026-12-09 (Claude-4); aguarda teste real do dono com dois telemóveis (ver «Parcial»). Ficheiros: api/sync/, lib/sync.js, app.js, scripts/testar-sync.js, docs/firebase/SINCRONIZACAO.md.
- Pedido: um utilizador retoma o exame em curso e vê o histórico/último resultado noutro dispositivo (Plano Mestre, etapa 3.2).
- Contrato proposto: o servidor (Firebase Admin) guarda por UID o estado do exame em curso e os resultados; conflito = ganha o registo mais recente (`updatedAt`); cliente nunca escreve no Firestore (regras mantêm-se); acesso só ao próprio UID.
- Pronto quando: endpoint seguro com testes de isolamento por UID, recuperação e concorrência; cliente sincroniza sem bloquear o exame se a rede falhar (local continua a funcionar); documentação de retenção e falhas; CI verde.
- Parcial (2026-12-09): servidor (`lib/sync.js`, `api/sync/state.js`), cliente em `app.js`, testes (`scripts/testar-sync.js` + asserts em `scripts/testar-fluxo.js`) e documentação (`docs/firebase/SINCRONIZACAO.md`) na `main`. Falta apenas validação real: o dono inicia um exame no telemóvel A, responde algumas perguntas e abre o mesmo exame no telemóvel B com a mesma conta; depois termina e vê o resultado/histórico em A.
- Cuidados: não alterar preços, subscrições, regras Firestore nem conteúdo dos exames. `app.js` é partilhado: a reserva antiga FE-002 está parada desde 2026-11-13; edição limitada à sincronização.

## GER-035 — Rapidez, flexibilidade e consistência transversal
- Estado: EM VALIDAÇÃO — implementação inicial na `main` em 2026-12-06; commit `3756a11` (código) e `5f6abce` (teste aprovado).
- Princípio do proprietário: navegação, redireccionamentos, autenticação, catálogo, exames, cache e feedback devem ser rápidos e flexíveis, sem sacrificar segurança, exactidão nem consistência.
- Implementado neste bloco: controlo de geração nas leituras de subscrição Firebase. Uma resposta Firestore atrasada de uma sessão/conta anterior deixa de poder marcar a subscrição actual como pronta nem alterar o acesso; a rota do exame aguarda a validação correspondente ao UID actual.
- Testes: acrescentadas verificações automatizadas para a geração das leituras e a rejeição de respostas antigas. Aguardar CI e deployment.
- Falta: auditoria progressiva, baseada em evidência, dos pontos de espera e redireccionamento em autenticação, navegação, carregamento de catálogo/exame, cache e feedback. Corrigir apenas gargalos comprovados, uma tarefa de cada vez; não duplicar GER-023 nem alterar preços, regras de acesso, pagamentos ou conteúdo dos exames.
- Critério de conclusão: cada optimização tem teste/medição apropriado, sem regressões de segurança, isolamento por UID, estado de subscrição ou recuperação do exame; validação real em navegador quando necessária.

## GER-023 — Cache individual por UID e cache partilhada da aplicação
- Estado: IMPLEMENTAÇÃO REFORÇADA NA MAIN — tentativas, histórico e último resultado passam a usar chaves locais separadas pelo UID Firebase; os dados legados sem UID são migrados uma única vez para a primeira conta autenticada. Service Worker, Cache API, cache CDN do Vercel e exclusões de segurança mantidos.
- Cache individual: fica no navegador/dispositivo, isolada entre contas Firebase no mesmo perfil; não sincroniza entre dispositivos nem substitui cópia de segurança.
- Cache partilhada: recursos estáticos públicos reutilizados pelo Service Worker no perfil do navegador e pela CDN do Vercel entre visitantes.
- Protecção de dados: excluir API, Firebase/Auth/Firestore, pagamentos, callbacks, webhooks, pedidos com Authorization, URLs com parâmetros, respostas com Set-Cookie/Cache-Control: no-store e origens externas.
- Testes: `scripts/testar-cache.js` passou; `Validar exames` run [47323546307](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47323546307) SUCCESS (inclui fluxo completo, validador, estilo, duplicações e documentos); `Validar integração Firebase` run [47323546485](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47323546485) SUCCESS.
- Vercel: deployment Production `dpl_5JvuBpo6QrmzVBe8L3LhCLU8WYYb`, commit `73fdd23`, READY; aliases de produção atribuídos.
- Falta: validação funcional no navegador real, incluindo troca entre duas contas no mesmo dispositivo.

## GER-025 — Estabilizar o Google Login nos Preview deployments Vercel
- Estado: SUPERADA EM 2026-12-04 — a plataforma deixou de usar branches Preview por decisão do proprietário; o trabalho futuro é feito directamente na main. O Google Login deve ser validado no domínio de produção autorizado, sem criar Preview nem autorizar o domínio amplo vercel.app.
- Pedido: corrigir o fluxo de Google Login nos Preview deployments, evitando dependência de URLs temporários por commit.
- Onde mexer: configuração do domínio estável da branch, redireccionamento transparente de URLs de Preview efémeras e mensagens de erro OAuth.
- Pronto quando: URLs de deployment Preview desta branch são encaminhadas para o alias estável da branch antes do OAuth, preservando rota/query/hash; produção e localhost não são redireccionados; o authDomain Firebase mantém a configuração correcta por ambiente; testes cobrem a selecção do domínio e o fluxo; CI passa.
- Cuidados: autorização expressa do dono nesta conversa para intervenção limitada em app.js e config.js apesar da reserva BE-002; não alterar outras partes da migração, contas, regras Firebase, providers, preços, exames, produção ou segredos. A autorização de domínio no Firebase continua a ser uma condição de segurança externa; não tentar contorná-la nem autorizar o domínio amplo vercel.app.
- Parcial (2026-11-20): Vercel confirmou o alias estável da branch de integração `plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app`. `config.js` define esse host para OAuth nos Preview; `app.js` encaminha URLs efémeras de deployment para o alias, preservando caminho, query e hash, e identifica o hostname em `auth/unauthorized-domain`. `scripts/testar-firebase.js` recebeu asserts. CI run 44742371762 detectou que o mock de testes não fornece `window.location`; a detecção foi protegida no commit `85f735bc3f5498a6cb4aed0f7a2c125e7da4fea9`. Ainda falta uma execução CI posterior a essa correcção e validar o Google Login real no alias estável; se o Firebase não o tiver autorizado, será necessária a inclusão pontual desse hostname em Authorized domains. PR draft #8, sem merge nem deploy de produção.





## Interface (FE-)

## GER-012 — Uniformizar a nomenclatura oficial da plataforma
- Estado: EM CURSO — ChatGPT-3 — 2026-11-13 — ficheiros: index.html, app.js, config.js, docs/, README.md, REGRAS.md, INSTRUCOES.md, PENDENTE.md, HISTORICO.md, data/exames/PENDENTE.md e restantes textos de interface — último sinal: 2026-11-13 14:09 UTC
- Pedido: por decisão expressa do dono, a plataforma deve usar «exame» como designação oficial em todos os pontos apresentados ao utilizador e na documentação do produto. Usar exclusivamente «exame/exames» como designação do produto, catálogo, navegação, planos, instruções, resultados, perguntas frequentes e textos de apoio.
- Onde mexer: todos os ficheiros textuais do repositório em que a palavra seja usada como designação do produto; verificar especialmente interface, configuração, documentação, instruções, histórico e listas de tarefas.
- Pronto quando: pesquisa global documentada; textos de interface e documentação actualizados para «exame/exames»; nomes técnicos, identificadores, caminhos e referências históricas só são alterados quando seguro e sem quebrar compatibilidade; testes de sintaxe/validação passam; revisão final confirma a uniformidade da nomenclatura em todos os pontos visíveis.
- Cuidados: não alterar perguntas, respostas, pontuação, preços, planos ou regras funcionais. O dono autorizou expressamente esta alteração global, incluindo os ficheiros partilhados, sem alterar a lógica das tarefas concorrentes. Não renomear identificadores/caminhos técnicos se isso puder quebrar compatibilidade; registar excepções técnicas inevitáveis.
- Parcial: textos, rotas, propriedades de configuração, planos, manifesto PWA, documentação e nomes de ficheiros editoriais actualizados. CI aprovado no run 43439833819 (sintaxe JavaScript, teste de assinaturas e validador de exames). Falta validação visual no navegador pelo dono.

## FE-002 — Resultado final com semáforo e revisão pedagógica
- Estado: EM CURSO — ChatGPT-ESTRADA-6 — 2026-11-13 20:45 UTC+02 — ficheiros: app.js, config.js, scripts/testar-fluxo.js, styles-resultados.css, index.html — último sinal: 2026-11-13 22:53 UTC+02
- Nota: o dono autorizou em 2026-11-13 a transferência desta tarefa para ChatGPT-ESTRADA-6 e a utilização temporária dos Exames 31–40 sem bloqueio de assinatura, exclusivamente durante a fase de testes. O modo de teste deverá ficar desligável por configuração antes da validação final. O dono autorizou em 2026-11-12 o uso de `app.js`, `styles.css` e `index.html` apesar das reservas paradas de DADOS-001 (Claude-1, desde 2026-11-09) e FE-001 (ChatGPT-FE001, desde 2026-11-10). Essas tarefas continuam com o seu estado; esta só usa os ficheiros partilhados.
- Pedido: alterar o fluxo do exame para não revelar acertos, erros ou explicações durante a realização. Depois de responder às 25 perguntas ou terminar o tempo, submeter automaticamente e apresentar nota, certas, erradas, em branco e estado final. Usar um semáforo gráfico real: luz verde acesa para APROVADO (nota >= 18/20) e luz vermelha acesa para REPROVADO (nota < 18/20). Disponibilizar «Rever exame» com pergunta, imagem, resposta seleccionada, resposta correcta e explicação pedagógica; incluir também perguntas certas e assinalar as não respondidas.
- Onde mexer: `app.js` e, se necessário, `styles.css`; criar/actualizar testes de fluxo.
- Pronto quando: durante o exame não existe feedback de correcção; submissão manual e por fim do cronómetro funcionam; cálculo respeita 0,8 valores por resposta certa e limiar 18; a revisão preserva a ordem e as respostas seleccionadas no exame; semáforo e nota são apresentados correctamente em aprovação e reprovação; testes e validação visual concluídos.
- Cuidados: verificar primeiro se `app.js` e `styles.css` estão livres; não alterar dados de perguntas nem regras de pontuação; não mostrar um estado de aprovação sem nota.

- Parcial: corrigido o bloqueio de início causado por `location.hash = "#/realizar"`; o exame permanece no ecrã e o cronómetro inicia sem rota fictícia. `scripts/testar-fluxo.js` agora dispara `hashchange` em microtask e valida cronómetro, foco, ausência de feedback, submissão automática na 25.ª resposta, confirmação de brancas na submissão manual, notas 20,0/18,4/17,6, semáforo, revisão comentada e recuperação após recarregar. `app.js` guarda `res.aprovado` e o último resultado em `sessionStorage`; usa `q.imagem.descricao` no texto alternativo. Commits FE-002: 511e39c, 3cacc36, 6c48c01, 8bda622, c046abe, 8fe3f33, 385d101, 7b798b1, a91863e e d98fc06. O teste confirma também que o catálogo encaminha os exames pagos para os planos quando o modo de teste está desactivado. O teste confirma que a configuração publicada começa com `modoTesteAcessoPago: false`; o acesso temporário aos Exames 31–51 é activado apenas dentro do ambiente isolado do teste, nunca no site. Catálogo pago bloqueado verificado. GitHub Actions run 43502622708 aprovado em todos os passos, incluindo validador oficial e build Netlify. Regra de submissão automática confirmada em `REGRAS.md`; não foi alterada. Semáforo CSS verificado: verde activa no aprovado e vermelha no reprovado, as restantes luzes ficam apagadas. Continua EM CURSO: falta validação visual num telemóvel real e teste completo no site Netlify publicado. `modoTesteAcessoPago` já está false na configuração destinada à publicação. Consequência: o Netlify público bloqueará os Exames 31–51; a FE-005 deve ser alinhada com esta regra, pois a meta anterior de os deixar abertos para testes entra em conflito com a protecção do catálogo. Os Exames 2 e 3 não existem no repositório; recomenda-se aguardar pela sua conclusão antes de manter os três exames gratuitos. Lacunas do ponto 8 ficam apenas registadas, sem resolução nesta tarefa.
## FE-005 — Publicação web no Netlify dos Exames 31–51 (SUPERADA)
- Estado: SUPERADA — o proprietário abandonou Netlify e definiu Vercel como plataforma de alojamento e publicação.
- Nota: manter os registos antigos apenas como histórico. Não reactivar `netlify.toml`, builds Netlify ou deployments Netlify. A configuração activa está em `vercel.json`.


## GER-041 — Sincronização verificável do plano mestre e das tarefas
- Estado: EM CURSO — ChatGPT-1 — 2026-12-11 08:16 UTC+02 — ficheiros: .github/workflows/, scripts/, INSTRUCOES.md, docs/ACOMPANHAMENTO/README.md, docs/ACOMPANHAMENTO/PLANO-MESTRE.md, PENDENTE.md, data/exames/PENDENTE.md, HISTORICO.md, docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md — último sinal: 2026-12-11 08:16 UTC+02
- Pedido: criar um mecanismo automático e seguro para manter o plano mestre das oito fases coerente com as tarefas, reservas e histórico sempre que houver alterações relevantes no repositório, evitando duplicações e estados contraditórios.
- Onde mexer: GitHub Actions e scripts de validação/sincronização; documentação do protocolo e do plano mestre.
- Pronto quando: (1) cada alteração relevante nos documentos/código dispara verificações; (2) IDs duplicados/reutilizados, tarefas sem estado/critério, tarefas concluídas ainda em pendências, estados contraditórios e referências a IDs inexistentes são detectados; (3) o plano mestre é validado contra PENDENTE.md, data/exames/PENDENTE.md e históricos; (4) nenhuma tarefa EM CURSO é fechada, transferida ou apagada automaticamente; (5) automação não inventa conclusões a partir de alterações de código, exigindo evidência e validação humana; (6) resultados e instruções de correcção ficam claros no CI; (7) testes negativos e positivos passam.
- Cuidados: trabalhar apenas na main; não criar branches/PRs/Preview; não alterar nem assumir reservas de outras sessões; não reclassificar GER-012, FE-002 ou tarefas DADOS-* protegidas; não activar serviços, alterar dados dos exames ou publicar mudanças funcionais. GER-040 já foi usada e não pode ser reutilizada.
