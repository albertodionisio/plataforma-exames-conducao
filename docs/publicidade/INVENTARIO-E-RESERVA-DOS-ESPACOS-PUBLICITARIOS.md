# Inventário e reserva dos espaços publicitários — ESTRADA-JB

**Fonte de verdade:** este inventário. Não eliminar uma posição apenas porque a respectiva zona AdCash ainda não foi criada/configurada. A interface só cria um contentor quando a posição é elegível, a publicidade está activada e existe uma zona válida; não apresenta caixas brancas, imagens ilustrativas ou placeholders.

## Política de elegibilidade por plano

| Plano | Posições elegíveis |
|---|---:|
| Free | 15 |
| Semanal Básico | 9 |
| Semanal Completo | 6 |
| Mensal Básico | 3 |
| Mensal Completo | 0 |

A elegibilidade é explícita por posição no registo `public/ads/adcash.js`; não é calculada pela ordem da tabela. A selecção privilegia as entradas principais da plataforma e reduz progressivamente a exposição nos planos pagos.

## Inventário persistente

| ID estável | Rota / localização | Dimensão | Formato | Free | Semanal Básico | Semanal Completo | Mensal Básico | Mensal Completo | Zona/configuração | Estado |
|---|---|---:|---|:---:|:---:|:---:|:---:|:---:|---|---|
| catalogo-superior | Catálogo, depois da introdução | 728×90 | Display | ✓ | ✓ | ✓ | ✓ | — | `VITE_ADCASH_ZONE_CATALOGO_728X90` (fallback `VITE_ADCASH_ZONE_CATALOGO`) | Integrado no código; entrega real por validar |
| quiz-sinais-superior | Quiz de Sinais, antes do cabeçalho | 728×90 | Display | ✓ | ✓ | ✓ | ✓ | — | `VITE_ADCASH_ZONE_QUIZ_SINAIS` | Integrado no código; entrega real por validar |
| catalogo-entre-exames | Catálogo, entre Exames 25 e 26 | 300×250 | Display | ✓ | — | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| catalogo-inferior | Catálogo, depois da grelha | 250×250 | Display | ✓ | ✓ | ✓ | — | — | `VITE_ADCASH_ZONE_CATALOGO_INFERIOR_250X250` | Integrado no código; entrega real por validar |
| planos-superior | Planos, acima dos cartões | 728×90 | Display | ✓ | ✓ | ✓ | ✓ | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| planos-entre-semanal-mensal | Planos, entre Semanal Completo e Mensal Básico | 728×90 | Display | ✓ | ✓ | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| planos-inferior | Planos, depois dos cartões | 350×220 | Display | ✓ | — | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| resultado-exame-inferior | Resultado do exame, depois das acções | 300×250 | Display | ✓ | ✓ | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| revisao-exame-superior | Revisão, antes das perguntas | 300×250 | Display | ✓ | — | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| revisao-entre-perguntas | Revisão, depois da pergunta 12 | 300×250 | Display | ✓ | — | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| revisao-exame-inferior | Revisão, depois das perguntas | 300×250 | Display | ✓ | — | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| codigo-estrada-cabecalho | Código da Estrada, abaixo da barra de documento | 728×90 | Display | ✓ | ✓ | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| sinais-transito-cabecalho | Sinais de Trânsito, abaixo da barra de documento | 728×90 | Display | ✓ | — | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| quiz-configuracao-inferior | Quiz de Sinais, abaixo da configuração | 250×250 | Display | ✓ | ✓ | ✓ | — | — | `VITE_ADCASH_ZONE_QUIZ_INFERIOR_250X250` | Integrado no código; entrega real por validar |
| quiz-resultado-inferior | Quiz de Sinais, depois do resultado | 250×250 | Display | ✓ | ✓ | ✓ | — | — | `VITE_ADCASH_ZONE_QUIZ_INFERIOR_250X250` | Integrado no código; entrega real por validar |

## Integração técnica

- Provedor único: **AdCash**. Não integrar AdSense nem AdMob.
- O build do frontend publica em `public/api-config.js` apenas a configuração necessária para o cliente. Os valores das zonas não são escritos nos logs; os logs indicam somente quais variáveis estão preenchidas.
- A biblioteca `https://www.acscdn.com/script/aclib.js` é carregada uma vez e as posições Display usam `aclib.runBanner({ zoneId, renderIn })`.
- O contentor só é criado quando `VITE_ADS_ENABLED=true`, a zona está preenchida e o plano tem direito à posição. Se a biblioteca falhar ou não surgir uma peça publicitária, o contentor é removido; não fica um espaço vazio.
- As posições sem zona continuam registadas, mas não mostram conteúdo nem caixas ilustrativas.
- A zona In-Page Push está registada em `VITE_ADCASH_ZONE_QUIZ_IN_PAGE_PUSH`, destinada ao Quiz de Sinais. A execução permanece deliberadamente desactivada até ser incorporada a etiqueta exacta gerada no painel AdCash; não se deve adivinhar o nome do método. In-Page Push não substitui o Display 250×250.
- As métricas de impressões, cliques, CPM e ganhos continuam no separador AdCash do painel administrativo, separadas das receitas ePay.

## Piloto Interstitial no resultado do exame

- Zona AdCash criada pelo proprietário em 2026-12-27: **12605082** (website AdCash **1682520**).
- Etiqueta usada conforme o painel: biblioteca aclib.js partilhada e chamada aclib.runInterstitial({ zoneId: '12605082' }).
- Gatilho: imediatamente depois de uma nova submissão do exame, após o cálculo e a apresentação do resultado/semafóro. Não é disparado ao abrir ou actualizar um resultado antigo.
- Elegibilidade do piloto: Free e Semanal Básico, seguindo a política já definida para a posição de resultado; Semanal Completo, Mensal Básico e Mensal Completo não recebem este Interstitial.
- Este piloto é um formato sobreposto (Interstitial), não um banner Display de 300×250 e não acrescenta uma 16.ª posição ao inventário de espaços Display.
- Estado: integração no código; entrega efectiva e registo de impressões ainda por confirmar no painel AdCash. Depende de VITE_ADS_ENABLED=true no build de produção.

## Verificação de produção

A implementação de Display está no código. A confirmação final exige que o build Render indique publicidade activa e zonas preenchidas e que, com sessão real e plano elegível, o painel AdCash registe impressões/cliques nas zonas correspondentes. Uma zona configurada não garante, por si só, que exista campanha/peça disponível para cada impressão.
