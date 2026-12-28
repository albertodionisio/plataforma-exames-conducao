# Inventário e reserva dos espaços publicitários — ESTRADA-JB

**Dossier técnico de integração:** consultar [INTEGRACAO-ADCASH.md](../adcash/INTEGRACAO-ADCASH.md) para as etiquetas Standard completas, IDs de zona, variáveis de ambiente, ficheiros, passos de diagnóstico e continuidade entre sessões.

**Fonte de verdade:** este inventário. Não eliminar uma posição apenas porque a respectiva zona AdCash ainda não foi criada/configurada. A interface cria o contentor quando a posição é elegível, a publicidade está activada e existe uma zona válida; reserva a dimensão da posição mesmo sem criativo, sem apresentar caixas brancas, imagens ilustrativas ou placeholders.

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
| catalogo-entre-exames | Catálogo, entre Exames 25 e 26 | 300×100 | Display | ✓ | — | — | — | — | Zona `12606070` / `VITE_ADCASH_ZONE_CATALOGO_MEIO_300X100` | Zona criada; integração na main; entrega real por validar |
| catalogo-inferior | Catálogo, último espaço depois da grelha | 336×280 | Display | ✓ | ✓ | ✓ | — | — | Zona `12605718` / `VITE_ADCASH_ZONE_CATALOGO_INFERIOR_336X280` | Zona criada; integração em publicação e entrega real por validar |
| planos-superior | Planos, acima dos cartões | 728×90 | Display | ✓ | ✓ | ✓ | ✓ | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| planos-entre-semanal-mensal | Planos, entre Semanal Completo e Mensal Básico | 728×90 | Display | ✓ | ✓ | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| planos-inferior | Planos, última posição depois de todos os cartões e conteúdos | Dimensão gerida pelo formato | Video Slider | ✓ | — | — | — | — | Zona `12606110` / `VITE_ADCASH_ZONE_PLANOS_VIDEO_SLIDER` | Zona criada; integração na main; entrega real por validar |
| resultado-exame-inferior | Resultado do exame, depois das acções | 300×250 | Display | ✓ | ✓ | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| revisao-exame-superior | Revisão, antes das perguntas | 300×250 | Display | ✓ | — | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| revisao-entre-perguntas | Revisão, depois da pergunta 12 | 300×250 | Display | ✓ | — | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| revisao-exame-inferior | Revisão, depois das perguntas | 300×250 | Display | ✓ | — | — | — | — | Zona própria ainda não indicada | Reservado; sem contentor enquanto não houver zona |
| codigo-estrada-cabecalho | Código da Estrada, abaixo da barra de documento | 468×60 | Display | ✓ | ✓ | — | — | — | Zona `12607690` / `VITE_ADCASH_ZONE_CODIGO_ESTRADA_468X60` | Nova zona criada em 28/12/2026; substitui a zona 728×90 eliminada |
| sinais-transito-cabecalho | Sinais de Trânsito, abaixo da barra de documento | 468×60 | Display | ✓ | — | — | — | — | Zona `12607682` / `VITE_ADCASH_ZONE_SINAIS_TRANSITO_468X60` | Nova zona criada em 28/12/2026; substitui a zona 728×90 anterior |
| quiz-configuracao-inferior | Quiz de Sinais, abaixo da configuração | 336×280 | Display | ✓ | ✓ | ✓ | — | — | Zona `12605690` / `VITE_ADCASH_ZONE_QUIZ_CONFIGURACAO_336X280` | Zona criada; integração em publicação e entrega real por validar |
| quiz-resultado-inferior | Quiz de Sinais, depois do resultado | 250×250 | Display | ✓ | ✓ | ✓ | — | — | `VITE_ADCASH_ZONE_QUIZ_INFERIOR_250X250` | Integrado no código; entrega real por validar |

## Integração técnica

- Provedor único: **AdCash**. Não integrar AdSense nem AdMob.
- O build do frontend publica em `public/api-config.js` apenas a configuração necessária para o cliente. Os valores das zonas não são escritos nos logs; os logs indicam somente quais variáveis estão preenchidas.
- A biblioteca `https://www.acscdn.com/script/aclib.js` é carregada uma vez. Cada posição Display cria um elemento `<script>` dentro do seu próprio contentor e executa a etiqueta oficial `aclib.runBanner({ zoneId })`; o criativo é renderizado no elemento pai desse script, conforme indicado pelo painel AdCash. Não usar `renderIn`, que não consta das etiquetas oficiais fornecidas para estas zonas.
- O contentor só é criado quando `VITE_ADS_ENABLED=true`, a zona está preenchida e o plano tem direito à posição. A elegibilidade é avaliada por posição: cada pacote desliga apenas as posições excluídas pela respectiva matriz; as restantes continuam ligadas. Sem pacote válido, incluindo depois do fim da tolerância, aplica-se automaticamente o plano Free. Se a biblioteca falhar ou não surgir uma peça publicitária, o espaço elegível mantém a sua dimensão reservada; não se apresenta placeholder nem se simula uma impressão.
- As posições sem zona continuam registadas, mas não mostram conteúdo nem caixas ilustrativas. As cinco zonas Display criadas em 27/12/2026 estão individualmente associadas; foi também criada a zona Video Slider `12606110`, exclusiva da última posição da página Planos: Sinais `12607682` (468×60), Código `12607690` (468×60), Quiz abaixo da configuração `12605690` (336×280), último espaço do Catálogo `12605718` (336×280) e posição central do Catálogo `12606070` (300×100). O espaço do resultado do Quiz permanece sem zona até nova decisão do proprietário. O Video Slider de Planos usa `aclib.runVideoSlider({ zoneId })`, não `runBanner`, e só é inicializado ao montar a rota Planos.
- A zona In-Page Push está registada em `VITE_ADCASH_ZONE_QUIZ_IN_PAGE_PUSH`, destinada ao Quiz de Sinais. A execução permanece deliberadamente desactivada até ser incorporada a etiqueta exacta gerada no painel AdCash; não se deve adivinhar o nome do método. In-Page Push não substitui o Display 250×250.
- As métricas de impressões, cliques, CPM e ganhos continuam no separador AdCash do painel administrativo, separadas das receitas ePay.

## Teste Interstitial temporário

- A zona **12605082** (website AdCash **1682520**) foi usada apenas para comprovar que a biblioteca AdCash consegue apresentar um anúncio real sobre o resultado.
- O teste foi concluído com apresentação visível no dispositivo. A chamada `runInterstitial` e a indicação visual de espera foram removidas da aplicação; esta zona não será executada no fluxo normal.
- A biblioteca `aclib.js` permanece partilhada e é carregada sob necessidade para os formatos Display através de `aclib.runBanner`. Não remover essa lógica.

## Verificação de produção

A implementação de Display está no código. A confirmação final exige que o build Render indique publicidade activa e zonas preenchidas e que, com sessão real e plano elegível, o painel AdCash registe impressões/cliques nas zonas correspondentes. Uma zona configurada não garante, por si só, que exista campanha/peça disponível para cada impressão.
