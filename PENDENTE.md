# PENDENTE — geral e interface

Leia `INSTRUCOES.md` antes de reservar uma tarefa. Formato e protocolo estão lá.

## DEF-008 — conclusão e actualização de Definições, Ajuda, Publicidade e Planos
- Estado: EM CURSO — ChatGPT-1 — 2026-12-21 — correcções técnicas de conta, histórico e dimensões publicitárias integradas; resumo factual dos cinco pacotes acrescentado ao topo da página Planos; restantes etapas de DEF-008 em execução.
- Parcial: Definições apresenta 15 quadros independentes, cada um com a sua localização e dimensão em píxeis (300×250, 728×90, 350×220, 300×100 ou 250×250), responsivos e identificados pela chave da política publicitária. Corrigida a informação desactualizada de autenticação e sincronização na secção Conta e segurança; corrigido o quadro do catálogo para Display 728×90; a zona AdCash compatível ainda precisa de configuração. «Validar definições» run 50645236856 e «Validar acompanhamento» run 50645236841 passaram no commit 35d97fd5. Falta concluir as restantes etapas e a validação visual no dispositivo. Em 20/12, a página Planos passou a ter três posições visuais: superior 728×90 antes do cartão Free; novo quadro 728×90 depois dos dois pacotes semanais e antes do Mensal Básico; e inferior 350×220 depois da nota dos preços, antes do rodapé. A elegibilidade mantém-se sujeita à política por plano e o Mensal Completo continua sem anúncios. Em 21/12, foi acrescentado no topo de Planos um resumo gerado directamente de `config.js`, com os cinco pacotes, preços, validade, intervalo de exames e política publicitária; CSS responsivo e teste estrutural actualizados nos commits `8db3bd0`, `dfe0ce5` e `aba3541`. «Validar exames» run `50755265291` terminou SUCCESS no commit `aba3541`, incluindo o teste do componente de assinaturas; permanece pendente apenas a validação visual no dispositivo. Ver `docs/definicoes/DEF-008.md`.
- Detalhe e critérios: `docs/definicoes/PENDENTE.md` e `docs/definicoes/DEF-008.md`.
- Inclui: revisão de conteúdos e políticas; Termos e Privacidade; botões/atalhos funcionais; formulário de feedback/reporte; secção de Publicidade com quadros vazios individuais (largura × altura em px) para cada posição realmente configurada, substituídos pelo criativo só após integração e renderização confirmadas; documentação dos pacotes no topo de Planos.
- Executar por etapas e não marcar como activo qualquer anúncio, formulário ou documento sem confirmação funcional/factual. Não inventar preços, posições, benefícios ou afirmações legais.

## Geral (GER-)

**Decisão do proprietário (13/12/2026): GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043 aceites como válidas/concluídas. A confirmação prática dessas funcionalidades será feita pelo proprietário depois da compilação do APK; não são bloqueios activos nem devem voltar a ser listadas como pendentes.**


## GER-049 — Resiliência do SDK Firebase no Android instalado
- Estado: IMPLEMENTAÇÃO NA MAIN — deployment Production READY no commit `a8c254851e87c2afdc6e28487ffcbcfea7f909fe`; workflow Firebase run `50755503323` SUCCESS, incluindo autenticação por telefone e Authentication/Firestore nos emuladores; «Validar exames» run `50755265291` SUCCESS, incluindo cache. Falta o teste no Android instalado.
- Evidência: as capturas de 20/12/2026 mostram a aplicação instalada num Android com sinal 3G, sem biblioteca Firebase disponível para a aplicação; o Exame 1 e a página Entrar falharam antes de apresentar o formulário de autenticação.
- Auditoria do código: os três SDKs compatíveis eram carregados directamente de `www.gstatic.com`, fora da cache same-origin do Service Worker. Se o CDN externo falhasse ou demorasse no dispositivo, `window.firebase` ficava indisponível e o início do exame era bloqueado.
- Correcção: servir os mesmos bundles oficiais Firebase 13.3.0 por proxy same-origin Vercel/ jsDelivr, incluir os três ficheiros no shell da cache e permitir a sua cache sem abrir a cache a endpoints privados de autenticação/Firestore.
- Critério de saída: workflows Firebase/cache/exames SUCCESS; deployment Production READY; confirmar no Android instalado que o SDK carrega, a sessão Firebase é reconhecida e o Exame 1 inicia. As fotografias identificam o sintoma, não provam por si só a causa de rede.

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
- Estado: IMPLEMENTAÇÃO NO CÓDIGO; confirmação dos criativos reais e validação visual pendentes.
- Correcção aplicada em 19/12/2026: ambos os adaptadores chamam directamente `aclib.runBanner({ zoneId, renderIn })`, direccionando cada zona para o seu próprio contentor; removida a injecção dinâmica de um script inline. Erros de chamada são registados e libertam o slot para nova tentativa. A cache está na versão `v13-20261219-adcash-renderin`.
- Estrutura actualizada: 15 posições tipadas — Display 728×90 no topo do catálogo e no Quiz, e 728×90 em cabeçalhos compatíveis; outras posições reservam 300×250, 250×250 ou 350×220 conforme o inventário. A dimensão é indicada no marcador e a proporção não é deformada.
- Política: Free = 15 posições; Semanal Básico = 9; Semanal Completo = 6; Mensal Básico = 3; Mensal Completo = 0. O Mensal Completo não recebe sequer contentores publicitários no DOM, para que o conteúdo ocupe o espaço normalmente. O estado da subscrição é validado antes de autorizar posições; durante a validação ou falha de leitura, os espaços ficam ocultos.
- A página inicial deixou de ter slot AdCash. O Mensal Completo continua sem contentores publicitários. Não reutilizar estes IDs noutras posições e não adicionar Pop-Under.
- Correcção de formato concluída em 20/12/2026: catálogo superior alterado para Display 728×90; requer uma zona AdCash 728×90 própria em `VITE_ADCASH_ZONE_CATALOGO_728X90`. Não reutilizar o ID antigo 300×250. Quiz de Sinais mantém a zona Display 728×90 (`VITE_ADCASH_ZONE_QUIZ_SINAIS`). Os espaços sem zona compatível continuam como placeholders.

## PUB-003 — quadros visuais nos locais reservados a anúncios
- Estado: IMPLEMENTADO NO CÓDIGO; testes automáticos aprovados; validação visual em produção pendente.
- Objectivo: mostrar, nas próprias páginas e nos locais de inserção já definidos, um quadro ilustrativo que permita identificar visualmente cada espaço publicitário antes de existir criativo real.
- Apresentação: etiqueta superior «ADS · PUBLICIDADE»; no centro, a dimensão correspondente, em píxeis (largura × altura); moldura clara discreta, consistente com os quadros identificadores já usados no conteúdo dos exames.
- Formatos: 300×250, 728×90, 300×100 e 250×250, sempre ligados à posição própria. O marcador desaparece visualmente quando o criativo real ocupa o contentor.
- Regras: manter posições e locais já definidos; não criar novas zonas AdCash nem mover anúncios; preservar elegibilidade por plano e ausência total de slots no Mensal Completo. A página Definições não substitui estes marcadores nas páginas de destino.
- Implementação concluída em `public/ad-policy.js`, `styles.css`, `scripts/testar-publicidade.js`, `scripts/testar-cache.js` e `service-worker.js`; workflow próprio de publicidade e workflow de cache passaram. Falta validar visualmente os quadros nas páginas no deployment actual.

## GER-048 — Painel de Administração do proprietário

- Estado: **EM CURSO — primeira fase em conclusão técnica; validação final pendente**.
- A autorização server-side está implementada em `lib/admin.js`, comparando o UID autenticado com `ADMIN_OWNER_UID`. O proprietário já configurou a variável no ambiente de produção; não pedir nem expor o valor.
- O painel tem as secções Visão geral, Utilizadores, Assinaturas, Pagamentos e Relatórios. Não deve existir uma secção «Exames» na navegação.
- Utilizadores, Assinaturas e Pagamentos são read-only e têm pesquisa, filtros aplicáveis, detalhes por registo e paginação por cursor. A API projecta apenas campos administrativos e limita a pesquisa a 5.000 documentos por pedido.
- Relatórios apresentam contagens operacionais por período seleccionado, incluem intervalo personalizado e exportação CSV com protecção contra fórmulas em folhas de cálculo.
- A entrada «ADM; JJB» abre o fluxo de autenticação dedicado, reutilizando Firebase e o botão Google normal. Entrar pelo login normal não concede modo administrativo; o servidor valida sempre o UID.
- A visão geral, os gráficos e os campos financeiros estão implementados. A série de assinaturas usa agora `payment_transactions.paidAt`, contando cada pagamento confirmado/renovação; receita permanece bruta e taxa/líquido só são mostrados com dados reais completos da ePay.
- A ePay é a fonte de verdade financeira e a sua confirmação foi dada pelo proprietário em 21/12/2026. Não solicitar nova confirmação sem surgir uma divergência concreta. Não calcular taxa fixa de 8% nem líquido de 92%; os campos de taxa e líquido só podem reflectir dados reais devolvidos pela ePay.
- **Validação ainda necessária nesta primeira fase:** executar a sincronização com sessão real do proprietário; testar a recusa de conta comum; validar o painel em telemóvel e computador. A confirmação da ePay foi dada pelo proprietário em 21/12/2026 e não deve voltar a ser apresentada como pendência.
- O workflow Firebase run `50751740382` falhou no teste `scripts/testar-admin-auth.js`, antes de executar os restantes testes. A causa foi uma expectativa antiga (`data-admin-module`) incompatível com o HTML actual (`data-action='admin-module' data-module=...`); o teste foi alinhado no commit `43d8d097730a4c122537d32f9bc3bd13626e0695`. A nova execução `50755503323` já passou pelo teste administrativo, métricas, sincronização ePay, listagem/paginação, integração ePay, retries, estado de pagamento, sincronização multi-dispositivo, API de sincronização, validação de email e configuração Firebase. O workflow Firebase run `50755503323` terminou SUCCESS, incluindo Auth por telefone e Authentication/Firestore nos emuladores isolados. Os testes administrativos e financeiros, integração ePay sem chamadas externas, retries, sincronização e configuração Firebase também passaram.
- **Publicação actualizada (21/12/2026):** Production READY no commit `a8c254851e87c2afdc6e28487ffcbcfea7f909fe`, deployment `dpl_5pL7goEzSQQxwJiWYaCK1CC2NiUD`, alias oficial atribuído e `aliasError: null`. A `main` avançou até ao commit `f9575f9ba8a5cd1cb0b89216dc70fd4288711401`, com correcções de testes e resumo dos planos; o check Vercel indica `build-rate-limit`, pelo que estes commits posteriores ainda não estão publicados. Não alterar plano/limites nem repetir tentativas sem autorização.
- A publicidade está a ser concluída em paralelo conforme a instrução mais recente do proprietário.

### GER-048 — Separação dos acessos normal e administrativo — IMPLEMENTADA NO CÓDIGO (20/12/2026)
- O botão «ADM; JJB» abre a rota/página própria `#/admin-login`, com identificador Gmail/email ou número de telefone, palavra-passe e botão «Continuar com Google».
- O formulário administrativo não apresenta registo de nova conta nem recuperação de palavra-passe; inclui ligação de regresso ao login normal.
- O login normal continua na rota `#/entrar`. Uma sessão iniciada normalmente continua no fluxo normal; só a entrada pela rota ADM inicia a tentativa de abrir o painel, que permanece protegida por validação server-side de `ADMIN_OWNER_UID`.
- Removido o módulo «Exames» da navegação e das métricas visíveis do painel. Os módulos apresentados são Visão geral, Utilizadores, Assinaturas e Pagamentos.
- **Pendente:** validar os dois percursos em dispositivo real: proprietário a entrar pelo login normal (deve ficar como utilizador) e proprietário a entrar pelo ADM; JJB (deve abrir o painel); conta comum pelo ADM (deve receber recusa). Confirmar também login administrativo por email/palavra-passe, telefone/palavra-passe e Google conforme os métodos associados à conta proprietária.


### GER-048 — Gráficos de evolução (20/12/2026)
- Implementados no código os gráficos de linhas da visão geral: novos utilizadores, assinaturas efectivamente activadas (incluindo renovações), pagamentos confirmados e receita bruta paga. Assinaturas e pagamentos usam séries distintas (`subscriptionActivated` vs. todos os pagamentos pagos), evitando dois gráficos iguais. Se o período actual tiver zero registos mas o anterior tiver actividade, a linha mantém-se visível em zero e a comparação mostra a descida; só se omite utilizadores quando ambos os períodos estão vazios.
- As séries são agregadas por intervalo seleccionado (24h, 7, 15 ou 30 dias) e incluem comparação com o período anterior equivalente. A linha reflecte os registos reais; sem observações positivas, o gráfico não é desenhado.
- Taxa ePay e valor líquido não são estimados: só aparecem quando todos os pagamentos do período têm os valores reais guardados.
- Limitações explícitas: a série de assinaturas conta pagamentos confirmados e renovações registadas em `payment_transactions.paidAt`; pagamentos externos sem referência ESTRADA-JB não entram automaticamente. O gráfico financeiro mostra receita bruta.
- **Validação ainda pendente:** o CI Firebase run `50755503323` passou; falta a sincronização autenticada na sessão real do proprietário e a verificação visual das linhas, escalas e comparações em produção. Não pedir nova confirmação da ePay.

### GER-048 — módulos operacionais, pesquisa e paginação — IMPLEMENTAÇÃO PARCIAL (20/12/2026)
- Actualizado `api/admin/list.js`: consulta de utilizadores, assinaturas e pagamentos com pesquisa textual, filtros por estado/plano/período, consulta individual por identificador e paginação por cursor. O endpoint continua read-only e exige autorização server-side do proprietário.
- Actualizado `app.js`: os três módulos apresentam campos de pesquisa/filtros, tabela com colunas próprias, detalhes expansíveis por registo e navegação entre páginas.
- `styles.css`: ferramentas e detalhes adaptáveis a ecrãs móveis.
- O endpoint limita cada pesquisa a 5.000 documentos examinados por pedido; quando esse limite é atingido, informa o utilizador para refinar os filtros. Não é uma pesquisa indexada de texto integral.
- **Estado actualizado:** os testes automáticos de autorização do proprietário, métricas financeiras, sincronização ePay e listagem/paginação administrativa já estão integrados no CI; permanecem a validação de endpoints reais e a apresentação visual.


### GER-048 — Relatórios operacionais — IMPLEMENTAÇÃO INICIAL (20/12/2026)
- Adicionado o módulo «Relatórios» à navegação. Usa o endpoint protegido de visão geral e apresenta indicadores operacionais por período seleccionado, sem substituir a reconciliação ePay.
- **Concluído no código:** intervalo personalizado, indicadores e exportação CSV com protecção contra fórmulas. Falta confirmar os dados e a apresentação em produção.

## Actualização técnica — ePay, gráficos e publicidade (20/12/2026)

- **ePay:** a rota administrativa protegida `POST /api/admin/epay-sync` consulta a listagem oficial paginada (`GET /payments`, 100 por pedido), reconcilia cada `external_reference` com a transacção local e actualiza o estado/assinatura de forma idempotente. O painel percorre automaticamente os cursores até terminar, fazendo um pedido por lote para evitar timeout. Não fica limitada a transacções que já tenham `providerPaymentId` local.
- Foi adicionado ao painel o botão «Sincronizar agora», com resumo de transacções verificadas, actualizadas, não correspondentes e falhadas. A sincronização não cria transacções nem altera valores cobrados.
- **Dados financeiros:** taxa (`fee`) e líquido (`net_amount`) são guardados apenas quando devolvidos pela ePay; só são apresentados como totais do período quando todas as transacções pagas desse período têm o campo correspondente. O endpoint consulta `GET /balance`, normaliza aliases de saldo disponível, pendente/em maturação e em trânsito (incluindo campos em cêntimos) e guarda o último snapshot em `admin_financial_snapshots/epay_balance`, que o painel lê mesmo após recarregar. Não estima 8%.
- **Limite conhecido:** pagamentos ePay sem referência ESTRADA-JB válida não são associados automaticamente; ficam identificados para investigação. A execução real autenticada ainda precisa de confirmar que a conta ePay devolve a listagem e o saldo no formato documentado. Não declarar reconciliação total antes dessa confirmação.
- **Gráficos:** linhas de utilizadores, pagamentos, assinaturas/renovações e receita bruta estão implementadas com comparação entre períodos; ainda dependem da confirmação dos dados reais no painel.
- **Publicidade:** os fallbacks do catálogo e do Quiz de Sinais mantêm os espaços reservados visíveis se o AdCash falhar. O catálogo passou a exigir um ID AdCash 728×90 próprio; o ID antigo 300×250 não é reutilizado. O Quiz mantém o ID 728×90. A política mantém 15/9/6/3/0 posições por plano e zero contentores no Mensal Completo.
- **Painel:** a sincronização financeira está ligada à interface, mas o login do proprietário, a recusa de contas comuns, os endpoints com dados reais e a apresentação em telemóvel/computador continuam a exigir validação prática.

- **Build publicitário:** `scripts/build-publicidade.js` lê as variáveis existentes `VITE_ADS_ENABLED`, `VITE_ADCASH_ZONE_CATALOGO_728X90` (728×90) e `VITE_ADCASH_ZONE_QUIZ_SINAIS` (728×90); a configuração é gerada no build. Foi criado workflow próprio para testar sintaxe, dimensões, elegibilidade e Mensal Completo sem anúncios.

## Estado de execução — 20/12/2026, após implementação financeira e publicidade

- A `main` contém a sincronização paginada ePay, o botão administrativo, a consulta de saldo, a série de assinaturas baseada em pagamentos confirmados e a correcção dos fallbacks publicitários.
- CI mais recente observado: o workflow «Validar publicidade e planos» passou (sintaxe, dimensões, elegibilidade por plano e Mensal Completo sem anúncios). O workflow Firebase mais recente passou pelos testes de autorização administrativa, métricas financeiras, sincronização ePay, listagem/paginação, integração ePay e restantes testes sem chamadas externas; os emuladores ainda estavam a concluir na última consulta.
- «Validar catálogo imediato»: uma execução anterior falhou apenas na auditoria estática do splash, por expectativa desactualizada (`position: static`); a expectativa foi corrigida para o layout actual (assinatura centrada na zona inferior). A nova execução ainda aguarda resultado.
- **Publicação:** o último deployment Production READY observado é `cb5a10be8914c76845205e398421057e45913495` (URL de deployment `plataforma-exames-conducao-60dltldkd-jjb18.vercel.app`). A `main` actual contém alterações posteriores e ainda não tem deployment correspondente. A tentativa manual anterior foi recusada com HTTP 402 pelo limite diário de deployments; não alterar plano ou limites.
- **Acção externa de publicidade:** só estão configuradas duas zonas reais (catálogo 728×90 e Quiz 728×90). As outras posições mantêm placeholders até existir uma zona AdCash do formato correspondente; não reutilizar IDs de formato diferente.
- Permanecem pendentes: publicar a `main` actual quando a plataforma permitir; executar a sincronização autenticada da ePay e confirmar o saldo real; observar os criativos reais; testes manuais de login proprietário/conta comum e validação visual em telemóvel/computador.

- **Saldo ePay:** a resposta é agora normalizada para reconhecer os aliases documentados de saldo disponível, valores pendentes/em maturação e valores em trânsito, incluindo variantes expressas em cêntimos. Assim, a interface não depende de um único nome de campo. A confirmação dos montantes reais continua dependente de uma resposta autenticada da conta ePay.
- **Fallback publicitário:** tanto o catálogo como o Quiz de Sinais mantêm o quadro reservado visível quando o AdCash falha ou não entrega um criativo; não escondem a posição nem mostram um espaço em branco.

- **Testes de gráficos:** criada a biblioteca pura `lib/admin-analytics.js` e o teste `scripts/testar-admin-analytics.js`, integrado no CI. Verifica séries independentes de assinaturas e pagamentos, contagem de renovações activadas, receita bruta, omissão de taxa/líquido parcial e tendência descendente quando o período actual tem zero registos.

- **Reconciliação de registos históricos:** cada pagamento associado por referência passa a guardar sempre o identificador ePay, ambiente e tipo de pagamento, mesmo quando a assinatura já estava activada; os campos de taxa/líquido e a marca de sincronização financeira só são gravados quando a ePay os devolve.


## PUB-002 — alteração do primeiro espaço do catálogo (21/12/2026)
- O espaço superior do catálogo de exames passa a Display 728×90 px, mantendo a mesma posição e as regras de elegibilidade por plano.
- A configuração AdCash do catálogo passa a ler `VITE_ADCASH_ZONE_CATALOGO_728X90`. O ID antigo 300×250 não deve ser reutilizado; é necessária uma zona AdCash 728×90 própria.
- Até a nova zona ser configurada no ambiente de build, o quadro 728×90 permanece visível como reserva; não declarar criativo real activo.
