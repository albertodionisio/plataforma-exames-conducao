# PENDENTE — geral e interface

Leia `INSTRUCOES.md` antes de reservar uma tarefa. Formato e protocolo estão lá.

## DEF-008 — conclusão e actualização de Definições, Ajuda, Publicidade e Planos
- Estado: EM CURSO — ChatGPT-1 — 2026-12-20 — secção de publicidade implementada parcialmente; restante DEF-008 em execução.
- Parcial: Definições já apresenta 15 quadros independentes, cada um com a sua localização e dimensão em píxeis (300×250, 728×90, 350×220, 300×100 ou 250×250), responsivos e identificados pela chave da política publicitária. Testes estruturais foram ampliados; falta confirmar CI e validação visual no dispositivo. Em 20/12, a página Planos passou a ter três posições visuais: superior 728×90 antes do cartão Free; novo quadro 728×90 depois dos dois pacotes semanais e antes do Mensal Básico; e inferior 350×220 depois da nota dos preços, antes do rodapé. A elegibilidade mantém-se sujeita à política por plano e o Mensal Completo continua sem anúncios. Ver `docs/definicoes/DEF-008.md`.
- Detalhe e critérios: `docs/definicoes/PENDENTE.md` e `docs/definicoes/DEF-008.md`.
- Inclui: revisão de conteúdos e políticas; Termos e Privacidade; botões/atalhos funcionais; formulário de feedback/reporte; secção de Publicidade com quadros vazios individuais (largura × altura em px) para cada posição realmente configurada, substituídos pelo criativo só após integração e renderização confirmadas; documentação dos pacotes no topo de Planos.
- Executar por etapas e não marcar como activo qualquer anúncio, formulário ou documento sem confirmação funcional/factual. Não inventar preços, posições, benefícios ou afirmações legais.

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
- Estado: EM VALIDAÇÃO — 19/12/2026. As duas zonas foram reposicionadas: Display 300×250 (`12576058`) no topo do catálogo; Display 728×90 (`12576042`) no ecrã inicial do Quiz de Sinais. A página inicial não tem anúncio. As três variáveis Vercel `VITE_ADS_ENABLED`, `VITE_ADCASH_ZONE_CATALOGO_728X90` e `VITE_ADCASH_ZONE_QUIZ_SINAIS` foram criadas para Production, Preview e Development; o build gera `public/adcash-config.js` e os adaptadores lêem os IDs dessa configuração. Falta confirmar build/deployment e apresentação real de cada criativo.
- Correcção aplicada em 19/12/2026: ambos os adaptadores chamam directamente `aclib.runBanner({ zoneId, renderIn })`, direccionando cada zona para o seu próprio contentor; removida a injecção dinâmica de um script inline. Erros de chamada são registados e libertam o slot para nova tentativa. A cache está na versão `v13-20261219-adcash-renderin`.
- Estrutura actualizada: 13 posições tipadas — Display 728×90 no topo do catálogo, no cabeçalho do Código da Estrada, no cabeçalho de Sinais de Trânsito e no ecrã inicial do Quiz de Sinais; as restantes posições mantêm 300×250 ou 250×250 conforme a posição. Cada espaço usa a dimensão exacta do formato e adapta a largura ao ecrã sem deformar a proporção. Os testes foram actualizados; falta executá-los e validar visualmente no dispositivo.
- Política: Free = 13 posições; Semanal Básico = 9; Semanal Completo = 6; Mensal Básico = 3; Mensal Completo = 0. O Mensal Completo não recebe sequer contentores publicitários no DOM, para que o conteúdo ocupe o espaço normalmente. O estado da subscrição é validado antes de autorizar posições; durante a validação ou falha de leitura, os espaços ficam ocultos.
- A página inicial deixou de ter slot AdCash. O Mensal Completo continua sem contentores publicitários. Não reutilizar estes IDs noutras posições e não adicionar Pop-Under.
- Correcção solicitada em 20/12/2026: catálogo superior, Código da Estrada e Sinais de Trânsito passam a reservar 728×90. Atenção: o adaptador AdCash do catálogo ainda está documentado/configurado para a antiga zona 300×250; não considerar o criativo real compatível até existir uma zona AdCash 728×90 para o catálogo e a sua apresentação ser validada. A configuração versionada continua desligada e sem IDs. Próximo passo: executar testes, confirmar deployment e validar os quadros no dispositivo.

## PUB-003 — quadros visuais nos locais reservados a anúncios
- Estado: EM CURSO — 20/12/2026. Tarefa separada de DEF-008 (Definições) e da integração de criativos PUB-002.
- Objectivo: mostrar, nas próprias páginas e nos locais de inserção já definidos, um quadro ilustrativo que permita identificar visualmente cada espaço publicitário antes de existir criativo real.
- Apresentação: etiqueta superior «ADS · PUBLICIDADE»; no centro, a dimensão correspondente, em píxeis (largura × altura); moldura clara discreta, consistente com os quadros identificadores já usados no conteúdo dos exames.
- Formatos: 300×250, 728×90, 300×100 e 250×250, sempre ligados à posição própria. O marcador desaparece visualmente quando o criativo real ocupa o contentor.
- Regras: manter posições e locais já definidos; não criar novas zonas AdCash nem mover anúncios; preservar elegibilidade por plano e ausência total de slots no Mensal Completo. A página Definições não substitui estes marcadores nas páginas de destino.
- Implementação iniciada na `public/ad-policy.js`, `styles.css`, `scripts/testar-publicidade.js`, `scripts/testar-cache.js` e `service-worker.js`; falta executar/confirmar os testes, verificar o deployment e validar visualmente no telemóvel.

## GER-048 — Painel de Administração do proprietário

- Estado: **EM CURSO — primeira fase em conclusão técnica; validação final pendente**.
- A autorização server-side está implementada em `lib/admin.js`, comparando o UID autenticado com `ADMIN_OWNER_UID`. O proprietário já configurou a variável no ambiente de produção; não pedir nem expor o valor.
- O painel tem as secções Visão geral, Utilizadores, Assinaturas, Pagamentos e Relatórios. Não deve existir uma secção «Exames» na navegação.
- Utilizadores, Assinaturas e Pagamentos são read-only e têm pesquisa, filtros aplicáveis, detalhes por registo e paginação por cursor. A API projecta apenas campos administrativos e limita a pesquisa a 5.000 documentos por pedido.
- Relatórios apresentam contagens operacionais por período seleccionado, incluem intervalo personalizado e exportação CSV com protecção contra fórmulas em folhas de cálculo.
- A entrada «ADM; JJB» abre o fluxo de autenticação dedicado, reutilizando Firebase e o botão Google normal. Entrar pelo login normal não concede modo administrativo; o servidor valida sempre o UID.
- A visão geral, os gráficos e os campos financeiros já existem no código, mas não devem ser considerados validados nesta fase. A etapa seguinte será a reconciliação financeira com dados reais da ePay; os gráficos ficam para a terceira etapa definida pelo proprietário.
- A ePay é a fonte de verdade financeira. Não calcular taxa fixa de 8% nem líquido de 92%; os campos de taxa e líquido só podem reflectir dados reais devolvidos pela ePay.
- **Validação ainda necessária nesta primeira fase:** CI, chamadas reais aos endpoints, índices Firestore, teste do login do proprietário e recusa de conta comum, revisão de privacidade e teste visual em telemóvel/computador.
- A publicação de produção está bloqueada por limite de builds da Vercel; não declarar a nova versão publicada até existir deployment READY.
- Publicidade fica reservada à última etapa. Não alterar nesta fase.

### GER-048 — Separação dos acessos normal e administrativo — IMPLEMENTADA NO CÓDIGO (20/12/2026)
- O botão «ADM; JJB» abre a rota/página própria `#/admin-login`, com identificador Gmail/email ou número de telefone, palavra-passe e botão «Continuar com Google».
- O formulário administrativo não apresenta registo de nova conta nem recuperação de palavra-passe; inclui ligação de regresso ao login normal.
- O login normal continua na rota `#/entrar`. Uma sessão iniciada normalmente continua no fluxo normal; só a entrada pela rota ADM inicia a tentativa de abrir o painel, que permanece protegida por validação server-side de `ADMIN_OWNER_UID`.
- Removido o módulo «Exames» da navegação e das métricas visíveis do painel. Os módulos apresentados são Visão geral, Utilizadores, Assinaturas e Pagamentos.
- **Pendente:** validar os dois percursos em dispositivo real: proprietário a entrar pelo login normal (deve ficar como utilizador) e proprietário a entrar pelo ADM; JJB (deve abrir o painel); conta comum pelo ADM (deve receber recusa). Confirmar também login administrativo por email/palavra-passe, telefone/palavra-passe e Google conforme os métodos associados à conta proprietária.


### GER-048 — Gráficos de evolução (20/12/2026)
- Implementados no código os gráficos de linhas da visão geral: novos utilizadores, assinaturas iniciadas, pagamentos confirmados e receita bruta paga.
- As séries são agregadas por intervalo seleccionado (24h, 7, 15 ou 30 dias) e incluem comparação com o período anterior equivalente. A linha reflecte os registos reais; sem observações positivas, o gráfico não é desenhado.
- Taxa ePay e valor líquido não são estimados: só aparecem quando todos os pagamentos do período têm os valores reais guardados.
- Limitações explícitas: `subscriptions.startsAt` representa a data de início disponível no documento actual; não existe histórico completo de renovações. O gráfico financeiro é bruto; a reconciliação de taxas/líquidos históricos continua pendente.
- **Validação ainda pendente:** executar CI/testes, verificar índices Firestore exigidos pelas consultas de séries e confirmar deployment/visualização em produção. Não declarar publicado até confirmação.

### GER-048 — módulos operacionais, pesquisa e paginação — IMPLEMENTAÇÃO PARCIAL (20/12/2026)
- Actualizado `api/admin/list.js`: consulta de utilizadores, assinaturas e pagamentos com pesquisa textual, filtros por estado/plano/período, consulta individual por identificador e paginação por cursor. O endpoint continua read-only e exige autorização server-side do proprietário.
- Actualizado `app.js`: os três módulos apresentam campos de pesquisa/filtros, tabela com colunas próprias, detalhes expansíveis por registo e navegação entre páginas.
- `styles.css`: ferramentas e detalhes adaptáveis a ecrãs móveis.
- O endpoint limita cada pesquisa a 5.000 documentos examinados por pedido; quando esse limite é atingido, informa o utilizador para refinar os filtros. Não é uma pesquisa indexada de texto integral.
- **Ainda pendente nesta primeira etapa:** testes automatizados/CI, verificação de índices Firestore, validação com dados reais e interface em telemóvel, revisão da cobertura dos campos e completar secções de relatórios e publicidade. Não considerar o painel completo nem publicado.


### GER-048 — Relatórios operacionais — IMPLEMENTAÇÃO INICIAL (20/12/2026)
- Adicionado o módulo «Relatórios» à navegação. Usa o endpoint protegido de visão geral e apresenta indicadores operacionais por período seleccionado, sem substituir a reconciliação ePay.
- **Pendente:** intervalo personalizado na interface, relatórios históricos mais completos, exportação e validação em produção. A secção Publicidade fica para a etapa final, conforme decisão do proprietário.

## Actualização técnica — ePay, gráficos e publicidade (20/12/2026)

- **ePay:** criada a rota administrativa protegida `POST /api/admin/epay-sync`. A acção percorre transacções ESTRADA-JB já registadas que tenham `providerPaymentId`, consulta cada pagamento individual na ePay, volta a validar referência/valor/moeda e reaplica a confirmação/activação da assinatura de forma idempotente. Quando a resposta da ePay contém `fee` e `net_amount`, guarda os valores exactos e a origem `epay_api`; não estima taxas. A mesma acção tenta consultar `GET /balance` e devolve os campos de saldo que a API disponibilizar.
- Foi adicionado ao painel o botão «Sincronizar agora», com resumo de transacções verificadas, actualizadas, não correspondentes e falhadas. A sincronização não cria transacções nem altera valores cobrados.
- **Sincronização ampliada:** a rota consulta agora `GET /payments` com paginação `limit=100` e `starting_after`, até 5.000 pagamentos por execução, e `GET /balance`. Cada pagamento é associado pela `external_reference` à transacção local; pagamentos sem referência correspondente são contabilizados como «sem correspondência», sem criar assinaturas órfãs. O saldo apresenta disponível, em maturação e em trânsito, em MT, e identifica se a chave está em teste ou produção.
- **Limite conhecido:** pagamentos ePay sem referência ESTRADA-JB válida não são associados automaticamente; ficam identificados para investigação. A execução real autenticada ainda precisa de confirmar que a conta ePay devolve a listagem e o saldo no formato documentado. Não declarar reconciliação total antes dessa confirmação.
- **Gráficos:** as linhas e comparações continuam implementadas; a série de assinaturas deve ser validada com dados reais. O documento `subscriptions` actual guarda o estado corrente por UID, não um histórico completo de renovações.
- **Publicidade:** corrigido o fallback do Quiz de Sinais para manter o quadro reservado visível quando não chega um criativo AdCash. O catálogo ainda precisa de uma zona AdCash 728×90 própria; não reutilizar uma zona de dimensão diferente. As zonas reais só podem ser consideradas activas depois de o criativo ser observado a renderizar.
- **Painel:** a sincronização financeira está ligada à interface, mas o login do proprietário, a recusa de contas comuns, os endpoints com dados reais e a apresentação em telemóvel/computador continuam a exigir validação prática.

- **Correcção de compatibilidade de formatos (20/12/2026):** a configuração da Vercel já tinha `VITE_ADCASH_ZONE_CATALOGO` associada a uma zona Display 300×250; por isso, o catálogo foi alinhado para 300×250 e voltou a usar essa variável existente, em vez de exigir uma zona nova 728×90. A zona do Quiz permanece 728×90 e independente. O build lê agora os dois IDs existentes e valida-os como numéricos. Os restantes contentores mantêm dimensões próprias e placeholders; não se reutiliza um ID de formato diferente. A renderização de criativos reais continua a exigir confirmação no browser e no painel AdCash.

## Estado de execução — 20/12/2026, após implementação financeira e publicidade

- A `main` contém a sincronização paginada ePay, o botão administrativo, a consulta de saldo, a série de assinaturas baseada em pagamentos confirmados e a correcção dos fallbacks publicitários.
- CI no commit `f0b135b7e49276dee86edf6edb64752b4da9fe51`: «Validar cache ESTRADA» aprovado (inclui política de anúncios por plano e build AdCash com a nova variável de zona 728×90); «Validar acompanhamento» aprovado. «Validar integração Firebase» ainda a executar os testes finais dos emuladores.
- «Validar catálogo imediato»: teste de catálogo e segurança aprovado; a auditoria estática adicional de performance falhou numa expectativa antiga sobre `splash-assinatura` (`position: static`), enquanto o CSS actual usa posicionamento absoluto. Não foi alterado o splash por estar fora do âmbito desta implementação.
- **Publicação:** a versão de produção mais recente ainda corresponde ao commit `5bf6838e9f180472debab6200e4eda210508525d`. A tentativa de criar deployment para a `main` actual foi recusada pela API Vercel com HTTP 402, limite `api-deployments-free-per-day` (mais de 100 deployments no dia; nova tentativa após 24 horas). Nenhum plano ou limite foi alterado.
- **Acção externa de publicidade:** o catálogo agora só aceita uma zona AdCash 728×90 através de `VITE_ADCASH_ZONE_CATALOGO_728X90`. A antiga zona 300×250 deixou de ser usada nesse espaço. Criar/seleccionar a zona 728×90 no painel AdCash e configurar a variável nos ambientes Vercel é necessário antes de confirmar o criativo real no catálogo. O Quiz mantém a sua zona própria; o Mensal Completo continua com zero posições.
- Permanecem pendentes: deployment quando o limite diário permitir; chamada real autenticada à ePay para confirmar listagem/saldo e reconciliação; configuração da zona 728×90 do catálogo; testes manuais de proprietário/conta comum e validação visual em telemóvel/computador.

- **Saldo ePay:** a resposta é agora normalizada para reconhecer os aliases documentados de saldo disponível, valores pendentes/em maturação e valores em trânsito, incluindo variantes expressas em cêntimos. Assim, a interface não depende de um único nome de campo. A confirmação dos montantes reais continua dependente de uma resposta autenticada da conta ePay.
- **Fallback publicitário:** tanto o catálogo como o Quiz de Sinais mantêm o quadro reservado visível quando o AdCash falha ou não entrega um criativo; não escondem a posição nem mostram um espaço em branco.
