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
- Estado: EM VALIDAÇÃO — 19/12/2026. As duas zonas foram reposicionadas: Display 300×250 (`12576058`) no topo do catálogo; Display 728×90 (`12576042`) no ecrã inicial do Quiz de Sinais. A página inicial não tem anúncio. As três variáveis Vercel `VITE_ADS_ENABLED`, `VITE_ADCASH_ZONE_CATALOGO` e `VITE_ADCASH_ZONE_QUIZ_SINAIS` foram criadas para Production, Preview e Development; o build gera `public/adcash-config.js` e os adaptadores lêem os IDs dessa configuração. Falta confirmar build/deployment e apresentação real de cada criativo.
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

- **Estado:** em execução; implementação técnica inicial já presente na `main`, mas ainda não activada em produção.
- **Etapa 0 — CONCLUÍDA:** auditoria documental do modelo de dados, endpoints, estados e limitações em `docs/admin/PAINEL-ADMINISTRACAO.md` §12. A cobertura histórica real do Firestore e a liquidação ePay ainda não foram reconciliadas.
- **Etapa 1 — PARCIAL / BLOQUEADA PARA ACTIVAÇÃO:** `lib/admin.js` protege os endpoints por comparação server-side com `ADMIN_OWNER_UID`. A autorização falha fechada quando a variável não existe. **Falta o proprietário configurar o UID da sua conta Firebase directamente nas variáveis do ambiente de produção**; não enviar UID, password ou token no chat.
- **Etapa 2 — IMPLEMENTADA NO CÓDIGO, A VALIDAR:** `api/admin/overview.js`, `api/admin/list.js`, `lib/admin-metrics.js` e testes read-only incluem períodos, paginação, deduplicação e cálculos 8%/92%. O workflow «Validar integração Firebase» run 3321 passou para o commit `a653baffece26d9b8b366dc76a066d8f2fc9090e`; ainda falta validação contra dados reais e reconciliação ePay.
- **Interface inicial — IMPLEMENTADA NO CÓDIGO:** «ADM; JJB» aparece discretamente no ecrã normal de início de sessão e reutiliza o mesmo botão Google «Continuar com Google» e a mesma sessão Firebase. Não existe segundo botão nem palavra-passe administrativa. Após login, o backend decide se a conta é a proprietária. O painel inicial tem visão geral e módulos read-only, com estilos responsivos.
- **Limitações da interface:** ainda faltam gráficos, filtro personalizado na interface, validação visual em dispositivos e confirmação de deployment; as listagens actuais são uma primeira versão e a reconciliação financeira não está concluída.
- **Segurança:** nenhuma credencial ou UID está hardcoded. Conta Google comum, mesmo com plano pago, não recebe acesso administrativo. Todos os endpoints administrativos verificam autorização no servidor.
- **Pendências:** configurar `ADMIN_OWNER_UID` em produção; confirmar o login Google com a conta proprietária; testar recusas com conta normal; validar endpoints e dados reais; completar gráficos, filtros personalizados, relatórios, reconciliação ePay/publicidade, revisão de privacidade e deployment.
- **Regra financeira:** receita bruta de pagamentos confirmados e únicos; comissão calculada 8%; receita líquida calculada 92%. O líquido calculado não será apresentado como liquidação recebida sem comprovativo ePay.
- **Regra de novos registos:** se não houver novos registos no período, omitir totalmente esse bloco, sem mostrar zero nem gráfico vazio.
- **Decisões ainda dependentes do proprietário:** configurar a conta Firebase proprietária de forma segura; confirmar a taxa operacional de 8% até reconciliação por transacção; definir utilizador activo se surgir fonte adequada; decidir se exportação CSV entra no primeiro lançamento.
- **Detalhe técnico e critérios:** `docs/admin/PAINEL-ADMINISTRACAO.md`.
- **Etapa 0 — CONCLUÍDA (auditoria documental do código):** mapa de colecções/campos, estados, endpoints, datas e limitações em `docs/admin/PAINEL-ADMINISTRACAO.md`, secção 12. A cobertura histórica Firestore real e liquidação ePay continuam por confirmar.
- **Etapa 1 — PARCIAL / BLOQUEADA PARA ACTIVAÇÃO:** criado `lib/admin.js` com autorização server-side fail-closed por `ADMIN_OWNER_UID`; sem variável, ninguém recebe acesso. Testes adicionados ao workflow Firebase. **Pendente obrigatório:** proprietário configurar o UID da conta Firebase no ambiente de produção, sem o enviar no chat nem o colocar no repositório; depois confirmar CI.
- **Etapa 2 — PARCIAL:** criados `api/admin/overview.js`, `api/admin/list.js`, `lib/admin-metrics.js` e testes de métricas. Resumo temporal, listas paginadas read-only, deduplicação e cálculos 8%/92% implementados. Falta CI verde, validação contra dados reais e reconciliação ePay; reembolsos/estornos e receitas publicitárias não têm fonte confirmada.
- **Ainda não implementado:** interface do painel, entrada «ADM; JJB», autenticação visual própria e gráficos (Etapa 3).
- **Segurança:** todos os endpoints novos chamam a autorização server-side antes de ler Firestore. Não existem credenciais ou UID hardcoded. Não activar acesso até a variável de proprietário estar configurada.



- **GER-048 — interface inicial implementada no código (20/12):** a entrada «ADM; JJB» foi ligada ao ecrã de autenticação existente; o utilizador usa o mesmo botão Google «Continuar com Google» e a mesma sessão Firebase. Depois do login, a rota administrativa consulta o endpoint protegido; o backend continua a exigir `ADMIN_OWNER_UID`. O painel inicial mostra métricas e módulos read-only, com estilos responsivos. **Não está pronto para uso real até configurar a variável no ambiente de produção, concluir CI e validar deployment e dados.**
