# PENDENTE — geral e interface

Leia `INSTRUCOES.md` antes de reservar uma tarefa. Formato e protocolo estão lá.

## Geral (GER-)

**Decisão do proprietário (13/12/2026): GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043 aceites como válidas/concluídas. A confirmação prática dessas funcionalidades será feita pelo proprietário depois da compilação do APK; não são bloqueios activos nem devem voltar a ser listadas como pendentes.**

## GER-039 — Fase 5.2: pacote Android (TWA) ESTRADA-JB
- Estado: AGUARDA O PROPRIETÁRIO — única acção actualmente necessária: compilar/gerar o APK no PWABuilder e enviar a impressão digital SHA-256 do certificado de assinatura. Depois disso, a equipa executa o gerador de `assetlinks.json`, publica a associação e prepara a validação final.
- Guia: `docs/android/GUIA-GERAR-APK.md`. Decisões aprovadas: TWA, APK directo, pacote `mz.estradajb.app` e orientação do ecrã.
- Preparação já presente na `main`: manifesto, ícones, `scripts/gerar-assetlinks.js`, configuração de `/.well-known/` e guia. Este ambiente não consegue compilar o APK (sem Android SDK/rede de build).
- **Pendente do proprietário:** gerar o APK e fornecer a SHA-256. Não guardar keystore nem palavras-passe no repositório.
- Cuidados: nunca guardar a chave de assinatura (keystore) nem palavras-passe no repositório; sem Google Play nem custos sem autorização.

## Validações práticas — depois da compilação do APK
- Os testes manuais e a confirmação prática de GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043 ficam agrupados para execução pelo proprietário directamente na versão APK instalada.
- Incluem: alternância de contas/cache, sincronização entre dispositivos, acesso e desempenho, apresentação visual e os dois testes ePay Sandbox (fluxo completo e retry/idempotência).
- Estas verificações não são tarefas para executar agora nem bloqueiam a compilação. Não efectuar pagamentos Live nem alterar preços/credenciais.

## PUB-002 — integração publicitária AdCash
- Estado: EM CURSO — ChatGPT-1 — 19/12/2026 11:15 CAT — ficheiros: index.html, public/adcash.js, app.js, styles.css, public/quiz-sinais.js, public/quiz-sinais.css, PENDENTE.md, HISTORICO.md, docs/ESTADO-ATUAL.md — último sinal: 19/12/2026 11:15 CAT. Cada contentor Display tem ID único e `aclib.runBanner` recebe `renderIn` apontando para o contentor exacto. Zonas 300x250 (12575474), 250x250 (12575374) e faixa 300x100 (12575502) mapeadas por posição. Zona Pop-Under (12575366) integrada com `aclib.runPop`, inicializada uma única vez por carregamento da página e sem repetição nas navegações internas. Falta confirmar entrega real de criativos em navegador sem bloqueador e disponibilidade de campanhas em Moçambique.
- A integração Google AdSense foi retirada do código. Não carregar scripts, publisher IDs ou blocos AdSense.
- Estrutura dos espaços e carregador AdCash implementados na `main`, com os códigos oficiais das zonas 300x250 (12575474), 250x250 (12575374) e 300x100 (12575502) associados aos locais: início inferior; catálogo superior, entre Exames 27/28 e inferior; planos entre Semanal Completo e Mensal Básico; resultado do exame inferior; revisão superior, antes da Pergunta 1, entre Perguntas 17/18 e inferior; Quiz de Sinais (configuração e resultado); cabeçalho dos leitores Código da Estrada e Sinais de Trânsito.
- A preferência «Allow adult ads» foi deixada desligada no registo do website. Confirmar no painel AdCash que a restrição está activa e testar a apresentação/qualidade dos anúncios publicados. Não modificar o conteúdo dos tags AdCash nem tentar filtrar criativos por código.
- A publicidade será carregada pela versão web da plataforma, também apresentada na aplicação instalada/TWA; não é necessária integração AdMob para este modelo web. Confirmar previamente que os formatos e termos AdCash permitem inventário dentro da aplicação.
- Decisão actualizada pelo proprietário em 19/12/2026: autorizado o Pop-Under 12575366 além dos três formatos Display. A zona é iniciada uma vez por carregamento da página; não é chamada novamente a cada navegação interna. Não adicionar redireccionamentos ou interstitials sem nova autorização.