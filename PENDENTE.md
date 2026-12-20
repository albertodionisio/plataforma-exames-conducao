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

## GER-048 — Painel de Administração do proprietário: utilizadores, actividade e receitas
- Estado: EM CURSO — ChatGPT-1 — 2026-12-20 — ficheiros: `PENDENTE.md`, `docs/admin/PAINEL-ADMINISTRACAO.md` — último sinal: 2026-12-20.
- Objectivo: especificar e implementar por etapas um painel administrativo separado da área dos alunos, com acesso protegido no servidor e dados reais da ESTRADA-JB.
- Âmbito funcional: visão geral; utilizadores e evolução dos registos; exames/tentativas/resultados; assinaturas; pagamentos; receitas; publicidade (quando existirem dados); relatórios e exportação/consulta por período.
- Regra financeira: considerar apenas pagamentos efectivamente confirmados e únicos; receita bruta = soma dos pagamentos confirmados; comissão calculada a 8%; receita líquida = receita bruta × 0,92. Mostrar os três valores separadamente, sem incluir pendentes/falhados na receita recebida. Identificar claramente que os 8% são a taxa operacional definida pelo proprietário e validar reconciliação com a ePay antes de tratar como valor efectivamente liquidado.
- Filtros obrigatórios: últimas 24 horas, 7 dias, 15 dias, 30 dias e intervalo personalizado; apresentar evolução diária/temporal de receita e utilizadores, variação face ao período anterior e indicadores de novos utilizadores/pagamentos.
- Segurança: painel exclusivo a identidade administrativa do proprietário, com autorização verificada no backend em cada endpoint; nunca confiar apenas em esconder rotas/botões ou em dados enviados pelo browser. Não assumir UID/email do proprietário nem conceder acesso até existir identificador confirmado e mecanismo de configuração seguro. Isolar dados dos alunos e minimizar dados pessoais apresentados.
- Entrada: no ecrã normal de início de sessão, mostrar «ADM; JJB» de forma pequena, semi-transparente e clicável; o clique abre um fluxo próprio para introdução de credenciais. O painel só abre depois de autenticação e autorização do proprietário confirmadas no backend. A indicação visual não é uma medida de segurança. Detalhes e critérios em `docs/admin/PAINEL-ADMINISTRACAO.md` §10.
- Estado real: apenas especificação e auditoria inicial parcial; **não existe painel implementado nem endpoints administrativos**.
- Pendências: (A) completar inventário de campos/datas/estados/fontes; (B) confirmar identidade do proprietário e implementar autorização server-side; (C) criar endpoints read-only, filtros, agregações e testes financeiros; (D) implementar entrada «ADM; JJB», autenticação e visão geral/gráficos; (E) implementar módulos de utilizadores, exames, assinaturas e pagamentos; (F) relatórios, exportação segura e reconciliação ePay/publicidade; (G) testes de segurança, validação visual em telemóvel/computador e confirmação de deployment.
- Dependências do proprietário: confirmar a conta Firebase por método seguro (sem partilhar password/token); confirmar a regra operacional de 8%; decidir se exportação CSV entra no primeiro lançamento. Decisão registada: quando não houver novos registos no período seleccionado, o bloco de novos registos deve ser omitido (não mostrar zero nem conteúdo vazio), mantendo visíveis os outros indicadores que tenham dados.
- Lista detalhada e critérios: docs/admin/PAINEL-ADMINISTRACAO.md, secção 11.
- Parcial (20/12): auditoria inicial identificou autenticação Firebase Admin existente, colecções `users`, `subscriptions`, `payment_transactions` e `exam_attempts`, além de endpoints ePay/sincronização; ainda não foi encontrada autorização/endpoints administrativos dedicados. Detalhes e lacunas em `docs/admin/PAINEL-ADMINISTRACAO.md` §9.


## GER-048 — Painel de Administração (Etapas 1–2 em execução)

- **Etapa 0 — CONCLUÍDA (auditoria documental do código):** mapa de colecções/campos, estados, endpoints, datas e limitações em `docs/admin/PAINEL-ADMINISTRACAO.md`, secção 12. A cobertura histórica Firestore real e liquidação ePay continuam por confirmar.
- **Etapa 1 — PARCIAL / BLOQUEADA PARA ACTIVAÇÃO:** criado `lib/admin.js` com autorização server-side fail-closed por `ADMIN_OWNER_UID`; sem variável, ninguém recebe acesso. Testes adicionados ao workflow Firebase. **Pendente obrigatório:** proprietário configurar o UID da conta Firebase no ambiente de produção, sem o enviar no chat nem o colocar no repositório; depois confirmar CI.
- **Etapa 2 — PARCIAL:** criados `api/admin/overview.js`, `api/admin/list.js`, `lib/admin-metrics.js` e testes de métricas. Resumo temporal, listas paginadas read-only, deduplicação e cálculos 8%/92% implementados. Falta CI verde, validação contra dados reais e reconciliação ePay; reembolsos/estornos e receitas publicitárias não têm fonte confirmada.
- **Ainda não implementado:** interface do painel, entrada «ADM; JJB», autenticação visual própria e gráficos (Etapa 3).
- **Segurança:** todos os endpoints novos chamam a autorização server-side antes de ler Firestore. Não existem credenciais ou UID hardcoded. Não activar acesso até a variável de proprietário estar configurada.



- **GER-048 — interface inicial implementada no código (20/12):** a entrada «ADM; JJB» foi ligada ao ecrã de autenticação existente; o utilizador usa o mesmo botão Google «Continuar com Google» e a mesma sessão Firebase. Depois do login, a rota administrativa consulta o endpoint protegido; o backend continua a exigir `ADMIN_OWNER_UID`. O painel inicial mostra métricas e módulos read-only, com estilos responsivos. **Não está pronto para uso real até configurar a variável no ambiente de produção, concluir CI e validar deployment e dados.**
