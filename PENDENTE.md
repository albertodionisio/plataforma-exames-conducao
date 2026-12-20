# PENDENTE — geral e interface

Leia `INSTRUCOES.md` antes de reservar uma tarefa. Formato e protocolo estão lá.

## DEF-008 — conclusão e actualização de Definições, Ajuda, Publicidade e Planos
- Estado: EM CURSO — ChatGPT-1 — 2026-12-20 — secção de publicidade implementada parcialmente; restante DEF-008 em execução.
- Parcial: Definições já apresenta 13 quadros independentes, cada um com a sua localização e dimensão em píxeis (300×250, 728×90, 300×100 ou 250×250), responsivos e identificados pela chave da política publicitária. Testes estruturais foram ampliados; falta confirmar CI e validação visual no dispositivo. Ver `docs/definicoes/DEF-008.md`.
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
- Estrutura implementada: 13 posições tipadas — Display 300×250 (oito posições gerais, planos, resultado e revisão) e Display 728×90 (uma posição no ecrã inicial do Quiz de Sinais), Display 300×100 (cabeçalhos dos dois leitores) e Display 250×250 (configuração e resultado do Quiz de Sinais). Cada espaço usa a dimensão exacta do formato, adapta a largura ao ecrã sem deformar a proporção e fica oculto/sem altura enquanto não existir criativo.
- Política: Free = 13 posições; Semanal Básico = 9; Semanal Completo = 6; Mensal Básico = 3; Mensal Completo = 0. O Mensal Completo não recebe sequer contentores publicitários no DOM, para que o conteúdo ocupe o espaço normalmente. O estado da subscrição é validado antes de autorizar posições; durante a validação ou falha de leitura, os espaços ficam ocultos.
- A página inicial deixou de ter slot AdCash. O Mensal Completo continua sem contentores publicitários. Não reutilizar estes IDs noutras posições e não adicionar Pop-Under.
- Próximo passo: confirmar no deployment Vercel os dois formatos nas novas posições: 300×250 no catálogo e 728×90 no Quiz de Sinais, verificando responsividade, overflow e ausência de espaço vazio quando não houver criativo. Só depois avançar para outra zona.

## PUB-003 — quadros visuais nos locais reservados a anúncios
- Estado: EM CURSO — 20/12/2026. Tarefa separada de DEF-008 (Definições) e da integração de criativos PUB-002.
- Objectivo: mostrar, nas próprias páginas e nos locais de inserção já definidos, um quadro ilustrativo que permita identificar visualmente cada espaço publicitário antes de existir criativo real.
- Apresentação: etiqueta superior «ADS · PUBLICIDADE»; no centro, a dimensão correspondente, em píxeis (largura × altura); moldura clara discreta, consistente com os quadros identificadores já usados no conteúdo dos exames.
- Formatos: 300×250, 728×90, 300×100 e 250×250, sempre ligados à posição própria. O marcador desaparece visualmente quando o criativo real ocupa o contentor.
- Regras: manter posições e locais já definidos; não criar novas zonas AdCash nem mover anúncios; preservar elegibilidade por plano e ausência total de slots no Mensal Completo. A página Definições não substitui estes marcadores nas páginas de destino.
- Implementação iniciada na `public/ad-policy.js`, `styles.css`, `scripts/testar-publicidade.js`, `scripts/testar-cache.js` e `service-worker.js`; falta executar/confirmar os testes, verificar o deployment e validar visualmente no telemóvel.
