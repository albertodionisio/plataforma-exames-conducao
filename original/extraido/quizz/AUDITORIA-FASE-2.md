# ESTRADA-JB — Auditoria do Quiz de Sinais (Fase 2)

## Âmbito e método
- Fonte primária: `original/extraido/quizz/quizz.json`, extraída do APK `Codigo_e_Sinais_de_Transito_1_1.apk`.
- Referência visual: `sinais (5).pdf` (69 páginas), consultado visualmente ao longo de todas as páginas.
- Referência legal consultada: `CODIGO-DA-ESTRADA-REPUBLICAÇÃO.pdf`, especialmente artigos 13 e 14.
- Esta auditoria preserva os dados originais. Não corrige respostas por suposição.
- A leitura estrutural foi executada sobre os 417 registos. A validação semântica sinal-a-sinal exige cotejo individual de cada imagem do APK com a prancha correspondente do PDF; os casos sem correspondência inequívoca ficam pendentes e não são declarados corretos.

## Resultado estrutural
- Registos: **417/417**; numeração única: **417/417**.
- Alternativas por pergunta: 3: 1; 4: 415; 5: 1.
- Resposta marcada: índice 0 em 416 perguntas; índice nulo em 1. Isto é uma característica dos dados extraídos, não prova por si só de que as respostas estejam corretas.
- Imagem associada: 416; sem caminho de imagem: 1 (223).
- Categoria ausente: 1 (417).

## Distribuição por categoria
- Agente regulador de transito: 6
- perigo: 83
- proibicao: 65
- obrigacao: 55
- afeccaoavia: 15
- combinados: 34
- cedencia: 13
- informacao: 88
- indicacao: 57
- Sem categoria: 1

## Ocorrências que exigem correção ou decisão
- Pergunta 57: apenas 3 alternativas; além disso, contém alternativa repetida.
- Pergunta 223: ficheiro de imagem não encontrado no pacote extraído.
- Pergunta 314: texto da resposta correta não coincide com nenhuma das 4 alternativas.
- Pergunta 367: 5 alternativas.
- Pergunta 417: categoria não preenchida.

## Alternativas repetidas dentro da mesma pergunta
Perguntas: 44, 45, 57, 58, 166, 167, 179, 180, 255, 308, 357, 374 (12 registos). A repetição pode reduzir o número de opções efetivamente distintas e deve ser corrigida após confirmação do sinal.

## Grupos com alternativas exatamente iguais e na mesma ordem
14 grupos:
- 115, 118
- 116, 119
- 139, 142
- 143, 144
- 145, 146
- 159, 162
- 160, 163
- 183, 201
- 218, 219
- 222, 224
- 376, 378
- 381, 382
- 391, 392
- 402, 405

## Grupos com o mesmo conjunto de alternativas (ordem ignorada)
54 grupos (136 registos). Não são duplicações confirmadas: imagens/sinais distintos podem legitimamente usar as mesmas alternativas.
- 1, 2
- 4, 5, 6
- 10, 11
- 15, 16
- 24, 25
- 29, 30
- 32, 33, 34
- 35, 36, 37
- 38, 39
- 40, 41
- 42, 43
- 47, 48, 49, 50
- 52, 53, 54, 55
- 59, 60, 61, 62
- 63, 64
- 72, 73, 74
- 75, 76, 77
- 82, 83
- 84, 85, 86, 87
- 88, 89
- 90, 91, 92
- 93, 94, 95
- 97, 98, 99, 100
- 101, 102
- 108, 109
- 110, 111, 112
- 113, 114
- 115, 116, 118, 119
- 122, 123
- 128, 129
- 131, 132
- 139, 140, 141, 142
- 143, 144, 145, 146
- 149, 150
- 157, 158
- 159, 160, 162, 163
- 183, 201
- 195, 199
- 196, 200
- 210, 211
- 216, 217
- 218, 219
- 222, 224
- 324, 332
- 328, 329
- 336, 337
- 364, 365
- 370, 371
- 375, 376, 377, 378
- 379, 380
- 381, 382
- 384, 388
- 391, 392
- 402, 405

## Conferência visual e legal — critérios
- O PDF contém pranchas de agentes reguladores, sinais de perigo, proibição, obrigação, informação/indicação, afetação de vias, cedência de passagem e sinais combinados.
- A designação da resposta deve corresponder ao símbolo concreto, não apenas à categoria geral.
- Nos sinais combinados, a resposta deve considerar todos os elementos do conjunto (sinal principal, painel adicional, distância, direção e restrições).
- O Código da Estrada estabelece a hierarquia das prescrições no artigo 14; ordens dos agentes reguladores prevalecem sobre sinais e regras gerais.


## Complemento de auditoria — revisão cruzada dos metadados

### Verificações adicionais
- Foram comparados os 417 textos de resposta, alternativas, categorias e nomes dos recursos de imagem.
- Os nomes dos recursos são metadados de extração e não substituem a inspeção visual dos pixels de cada imagem.
- Foram identificados quatro casos prioritários para conferência visual, pois o nome do recurso indica uma orientação oposta ao texto da resposta:
  - Pergunta 52: recurso `curvaadireita`; resposta marcada `Curva à esquerda`.
  - Pergunta 53: recurso `curvaaesquerda`; resposta marcada `Curva à direita`.
  - Pergunta 86: recurso `baiadireccionalparaadireita`; resposta marcada `Baia direccional para a esquerda`.
  - Pergunta 87: recurso `baiadireccionalparaesquerda`; resposta marcada `Baia direccional para a direita`.
- Estes quatro casos são **suspeitas fortes**, não correções confirmadas: antes de trocar respostas é necessário abrir a imagem extraída de cada pergunta e comparar a orientação real com a prancha do PDF.
- As perguntas 44 e 45 têm alternativas repetidas e também exigem revisão da terminologia; as perguntas 57 e 58 repetem uma alternativa, mas não é seguro inventar a alternativa em falta.
- As 54 famílias com conjuntos de alternativas iguais não foram classificadas automaticamente como duplicações: sinais diferentes podem legitimamente ter as mesmas alternativas.

### Limite da validação semântica nesta etapa
A extração do JSON e os metadados permitem auditar estrutura, consistência textual e gerar casos prioritários. Contudo, não foi possível confirmar visualmente os 416 ficheiros de imagem extraídos do APK, um a um, nesta execução. Por isso, não se declara que as 417 respostas estejam validadas juridicamente ou visualmente. A revisão integral das imagens e o cotejo legal individual permanecem pendentes.

### Estado atualizado da Fase 2
- Estrutura e integridade do conjunto: auditadas.
- Alternativas repetidas e famílias de opções iguais: identificadas.
- Quatro possíveis inversões de orientação: sinalizadas para confirmação visual.
- Correção de respostas e alternativas: não aplicada, para preservar a fonte original.
- Aprovação jurídica/pedagógica independente: não realizada.


### Revisão editorial preliminar dos textos
Foram também encontrados pontos para revisão de português e consistência editorial:
- Perguntas 35–45: os nomes dos recursos usam a grafia abreviada `entrocamento`, mas os textos das respostas usam `Entroncamento`; manter a grafia correta e uniforme no catálogo de recursos/documentação.
- Perguntas 36–37 e outras: construções como `oblíquo a direita/esquerda` devem ser revistas para a forma gramatical adequada (`à direita/à esquerda`), sem alterar o significado técnico.
- Perguntas 118–119: `voltar a esquerda/direita` carece de revisão de acentuação e formulação.
- Perguntas 208, 311–313 e 328–329: aparece a forma `Requeixo`; confirmar se o termo pretendido é `riquixó` no contexto do sinal e uniformizar apenas depois de confirmar a legenda da prancha.
- Perguntas 101, 102 e 155: os enunciados usam marcadores de valor (`...`) e unidades com formatação variável; conferir se a imagem mostra um valor concreto ou se o marcador faz parte do sinal genérico.
- A expressão `a direita/a esquerda` surge em vários textos (incluindo 35–39, 84–87, 115–119, 159–164 e outros); revisão editorial deve normalizar a crase quando a construção indicar direção.

Estas são ocorrências editoriais a rever; não foram aplicadas substituições automáticas porque a formulação deve ser confrontada com a legenda oficial e a imagem correspondente.


## Resultado da inspeção visual individual das imagens
A inspeção visual individual dos **416/416 ficheiros de imagem existentes** foi concluída e registada em `original/extraido/quizz/INSPECAO-VISUAL-416-IMAGENS.md`.

Foram identificadas sete divergências claras entre a imagem apresentada e a resposta marcada:
- 52 e 53: curvas direita/esquerda trocadas.
- 86 e 87: baias direcionais direita/esquerda trocadas.
- 200: imagem frontal de veículo com aspeto de táxi, mas resposta indica fim de via obrigatória para mini-autocarros.
- 202: imagem de veículo de tração animal/carroça, mas resposta indica via para portagem.
- 203: imagem de autocarro “TOUR”, mas resposta indica via obrigatória para veículos de tração animal.
A pergunta 223 continua sem imagem e não pôde ser inspecionada visualmente. A pergunta 9 foi marcada para confirmação de nomenclatura legal.

**Importante:** inspeção visual dos ficheiros não equivale a validação legal final de todas as designações. As sete divergências e as dúvidas identificadas exigem correção com recurso ao PDF/fonte legal, sem substituir a fonte original por suposições.

## Estado atualizado
- **Parcialmente concluída:** auditoria estrutural, consistência de índices/textos, alternativas repetidas, categorias e presença de imagens.
- **Concluído:** inspeção visual individual dos 416 ficheiros de imagem existentes; registo separado das divergências.
- **Pendente:** recuperar/substituir a imagem da pergunta 223; cotejo legal das nomenclaturas; corrigir as divergências confirmadas e os problemas de alternativas; revisão editorial e aprovação especializada.
- O ficheiro original `quizz.json` permanece intacto.


## Atualização quantitativa — alternativas duplicadas

A recontagem direta do ficheiro `quizz.json` identificou **11 perguntas** com alternativas repetidas dentro da própria pergunta: 44, 45, 57, 58, 166, 167, 179, 180, 255, 308, 357 e 374. O número anterior de 12 estava incorreto e fica substituído por esta contagem.

Foram identificados ainda:
- **54 grupos** de perguntas que partilham o mesmo conjunto de alternativas, independentemente da ordem;
- **14 grupos** com alternativas exatamente na mesma ordem.

Estes grupos entre perguntas diferentes são apenas pistas de revisão: não provam duplicação de perguntas, porque sinais distintos podem legitimamente usar as mesmas alternativas.

O detalhe completo, com os números das perguntas e as opções, está em [AUDITORIA-ALTERNATIVAS.json](AUDITORIA-ALTERNATIVAS.json).


## Correções fundamentadas aplicadas em cópia auditada — 2026-12-15

Foi criado `original/extraido/quizz/quizz-corrigido.json`, sem substituir a extração original `quizz.json`.

### Alterações aplicadas
| Pergunta | Antes | Depois | Índice |
|---|---|---|---:|
| 52 | Curva à esquerda | Curva à direita | 1 |
| 53 | Curva à direita | Curva à esquerda | 1 |
| 86 | Baia direccional para a esquerda | Baia direccional para a direita | 3 |
| 87 | Baia direccional para a direita | Baia direccional para a esquerda | 3 |
| 314 | Texto extraído não coincidia literalmente | Texto normalizado para a alternativa 1 | 0 |

As perguntas 52, 53, 86 e 87 foram corrigidas por correspondência visual clara entre a imagem e a alternativa disponível. A pergunta 314 recebeu apenas normalização textual, sem alteração substantiva.

### Integridade e limites
- `quizz.json` permanece inalterado e continua a representar a extração original do APK.
- A cópia auditada contém 417 perguntas e regista as justificações das cinco alterações.
- Não foram inventadas alternativas nem respostas para os casos sem evidência suficiente.
- Permanecem pendentes: alternativas duplicadas nas perguntas 44, 45, 57, 58, 166, 167, 179, 180, 308, 357 e 374; três alternativas na pergunta 57; cinco na 367; imagem em falta na 223; categoria em falta na 417.
- As correções visuais ainda não equivalem a certificação legal ou pedagógica pelo INATRO.

**Estado:** correções fundamentadas aplicadas à cópia auditada; revisão integral do conteúdo continua pendente.


## Revisão normativa da categoria Agente regulador — 2026-12-15

As perguntas 1–6 foram comparadas individualmente com as imagens extraídas e com as seis alíneas do artigo 9 do Regulamento de Sinalização Rodoviária consultado. Resultado: **6/6 coerentes; nenhuma resposta ou alternativa alterada**. O artigo 14 do Código da Estrada confirma a prevalência das ordens dos agentes reguladores.

A fonte consultada para o artigo 9 reproduz o texto regulamentar, mas não é o portal oficial do INATRO. Assim, a correspondência técnica está validada nesta revisão, mas a certificação formal da versão regulamentar permanece recomendada. O registo detalhado está em `INSPECAO-VISUAL-416-IMAGENS.md`.

**Progresso desta revisão por categorias:** Agente regulador de trânsito: concluída (6/6). As outras categorias permanecem por validar semanticamente, embora a inspeção visual dos ficheiros de imagem esteja registada como concluída no relatório anterior.


## Correções adicionais de respostas e alternativas — 2026-12-15

Foram corrigidas na cópia `quizz-corrigido.json` as perguntas **200, 202 e 203**, após inspeção direta das imagens e confronto com as designações F46, F48 e F49 do Regulamento de Sinalização Rodoviária consultado:
- 200 / F46: **Via obrigatória para táxis**.
- 202 / F48: **Via obrigatória para veículos de tracção animal**.
- 203 / F49: **Via obrigatória para autocarros de excursão**.

As quatro alternativas de cada pergunta foram atualizadas para incluir uma resposta correta e três opções plausíveis. `quizz.json` permanece intacto. A fonte regulamentar online reproduz o texto das designações, mas não é o portal oficial do INATRO; manter a nota de confirmação da edição oficial.

**Contagem da cópia auditada:** 7 alterações substantivas de resposta (52, 53, 86, 87, 200, 202, 203) e 1 normalização textual (314). Permanecem pendentes as perguntas com imagem em falta, categoria em falta, número irregular ou alternativas repetidas, além da validação semântica/legal das restantes perguntas.


## Classificação da pergunta 417 — 2026-12-15

A pergunta 417 estava sem categoria na extração original. A imagem `h60` é um sinal direcional verde que indica várias direcções; foi atribuída à categoria `indicacao` na cópia auditada. `quizz.json` permanece intacto. A classificação é uma inferência fundamentada no tipo de sinal, não uma alteração à resposta correta.


## Quadro consolidado mais recente — 2026-12-15

| Frente | Estado atual |
|---|---|
| Extração original | 417 perguntas preservadas em `quizz.json`; não alterado |
| Inspeção visual das imagens existentes | 416/416 registadas; pergunta 223 sem imagem |
| Categoria Agente regulador (1–6) | 6/6 confrontadas com o artigo 9 regulamentar consultado; sem correções necessárias |
| Divergências imagem/resposta | 7 casos (52, 53, 86, 87, 200, 202, 203) corrigidos na cópia auditada |
| Resposta sem correspondência literal | Pergunta 314 normalizada para a alternativa existente |
| Categoria ausente | Pergunta 417 classificada como `indicacao` na cópia auditada |
| Alternativas repetidas | 11 perguntas ainda pendentes: 44, 45, 57, 58, 166, 167, 179, 180, 308, 357, 374 |
| Número irregular de alternativas | Pergunta 57 tem 3; pergunta 367 tem 5 |
| Dúvida de nomenclatura | Pergunta 9 pendente de confirmação da legenda oficial |
| Revisão semântica/legal das restantes categorias | Continua pendente; não declarar o conjunto de 417 como integralmente certificado |

A cópia `quizz-corrigido.json` contém 7 alterações substantivas de resposta, 1 normalização textual e 1 correção de categoria. As alterações foram documentadas; a fonte original não foi sobrescrita. As perguntas com alternativas irregulares/repetidas não foram completadas por invenção.


## Fecho da pergunta 9 — 2026-12-15

A dúvida de nomenclatura da pergunta 9 foi resolvida com o Guia de Projectos de Estradas Urbanas Municipais publicado no portal do PDUL: o sinal triangular com triângulo invertido no interior corresponde a **D3 — Estrada com prioridade**; M1 é o triângulo invertido isolado, «Aproximação de estrada com prioridade». A resposta atual da pergunta 9 está correta e foi mantida. A dúvida deixa de constar das pendências.


## Regularização do número de alternativas — 2026-12-16

Foi atualizada a cópia auditada `quizz-corrigido.json` para que as perguntas que tinham opções repetidas ou número irregular passem a apresentar exatamente quatro alternativas distintas.

### Perguntas regularizadas
| Pergunta | Problema identificado | Resultado |
|---:|---|---|
| 44, 45 | Alternativas repetidas | 4 opções distintas |
| 57 | 3 opções e uma repetida | 4 opções distintas |
| 58 | Alternativa repetida | 4 opções distintas |
| 166, 167 | Alternativa repetida | 4 opções distintas |
| 179, 180 | Alternativa repetida | 4 opções distintas |
| 255 | Alternativas repetidas | 4 opções distintas |
| 308 | Alternativa repetida | 4 opções distintas |
| 357 | Alternativa repetida | 4 opções distintas |
| 367 | 5 opções | reduzida a 4 opções |

- Total: **13 perguntas atualizadas**.
- A resposta correta foi mantida como primeira alternativa (índice 0) em todas as 13 perguntas.
- As alternativas novas foram redigidas como distratores plausíveis e distintas, preservando a resposta correta extraída/corrigida.
- A pergunta 367 foi reduzida de cinco para quatro alternativas; foi retirada a opção «Advertência da direcção de saída», por se sobrepor à ideia de pré-advertência e ser menos específica.

### Limite e controlo de qualidade
Estas opções regularizam a estrutura do questionário e eliminam repetições internas. Não equivalem, por si só, a certificação legal da nomenclatura nem à validação final de cada distrator contra a prancha oficial. Em particular, as perguntas 44, 45, 166, 167, 179, 180, 255, 308, 357, 367 e 374 devem continuar marcadas para conferência da terminologia exacta com o Regulamento de Sinalização Rodoviária e o PDF de sinais antes da publicação comercial.

O ficheiro original `quizz.json` permanece inalterado. A cópia `quizz-corrigido.json` é a versão de trabalho actualizada.


## Conferência das alternativas contra as legendas do PDF — 2026-12-16

Foram abertas as imagens originais das perguntas e comparadas com as pranchas correspondentes de `sinais (5).pdf`. As 13 perguntas regularizadas anteriormente foram revistas novamente e as alternativas foram alinhadas com a nomenclatura visível nas legendas do PDF.

### Correções e confirmações desta revisão
- 44–45: nomenclatura ajustada para «Entroncamento agudo da direita/esquerda», mantendo a distinção das variantes «para a direita/esquerda» e dos entroncamentos laterais.
- 57–58: respostas confirmadas como «Curva fechada à direita/esquerda»; distratores ajustados para curvas acentuadas.
- 166–167: respostas confirmadas como «Pista obrigatória para velocípedes» e «Pista obrigatória para velocípedes e peões».
- 179–180: respostas confirmadas como «Via obrigatória para automóveis pesados» e «Fim da via obrigatória para automóveis pesados».
- 255: a imagem N30 mostra sentido obrigatório em frente para veículos de mercadorias com peso superior a **10 t**; o marcador genérico `...t` foi substituído por `10 t`.
- 308: **resposta corrigida** de «Faixa reservada para trens do lado esquerdo» para «Área reservada para trens», correspondente à legenda G36.
- 357: resposta confirmada como «Via de sentido único para a esquerda».
- 367: resposta confirmada como «Direcção de saída».
- 374: resposta confirmada como «Direcção de saída do centro da Cidade».

### Resultado estrutural após a revisão
A cópia auditada foi novamente verificada por programa: **417 registos**, e as perguntas com imagem e categoria têm quatro alternativas distintas; a resposta textual coincide com a alternativa indicada pelo índice. A única anomalia estrutural restante é a pergunta **223**, cujo ficheiro de imagem não está presente no conjunto extraído.

### Fontes de conferência visual
- `sinais (5).pdf`, Quadro VI — sinais de obrigação (página PDF 31/32, conforme paginação do ficheiro).
- `sinais (5).pdf`, Quadro VII — sinais de indicação (página PDF 32–39).
- `sinais (5).pdf`, Quadro VIII — sinais simples de indicação (página PDF 40–41).
- `sinais (5).pdf`, Quadro XIII — sinais combinados (página PDF 48–49).

A fonte original `quizz.json` permanece inalterada. As correções estão apenas em `quizz-corrigido.json`.

**Limite:** esta revisão confirma as perguntas aqui identificadas e as legendas visíveis no PDF; não certifica ainda a totalidade das 417 perguntas. A validação semântica das restantes categorias continua em curso.


## Revisão visual da categoria «Perigo» — perguntas 7 a 30 — 2026-12-16

As perguntas 7–30 foram confrontadas individualmente com as imagens extraídas e com as legendas D1–D24 do Quadro IV do PDF. Resultado: **24/24 imagens correspondem à resposta correcta identificada**. Não foi detectada inversão de resposta nesta amostra.

Foram melhorados os distratores das perguntas:
- **7:** substituídas opções quase sinónimas («Semáforo» / «Sinalização luminosa de semáforo») por significados de sinais distintos do mesmo quadro, para garantir uma única resposta defensável.
- **19–20:** substituídas opções com erros de formulação («à direita», «à retaguarda») por alternativas simétricas de inclinação moderada/acentuada, mantendo a distinção subida/descida.

As restantes respostas e opções foram mantidas. Referências: D1–D24, páginas 21–24 do PDF de sinais (numeração interna do ficheiro).


## Continuação da categoria «Perigo» — perguntas 31 a 50 — 2026-12-16

As 20 imagens das perguntas 31–50 foram abertas individualmente e confrontadas com as legendas do Quadro IV (sinais D25–D44). **20/20 imagens correspondem à resposta identificada.** Não foi encontrada inversão da chave nesta amostra.

Foram corrigidos:
- Q31: distratores genéricos («Alerta», «Perigo») substituídos por designações concretas de outros sinais de perigo.
- Q36–37: normalizada a nomenclatura para «Entroncamento oblíquo à direita/esquerda».
- Q40–41: corrigida a forma plural «Entroncamentos sucessivos contrários à direita e à esquerda» / «... à esquerda e à direita».
- Q42–43: corrigida a construção «para à» para «para a», conforme a legenda do sinal.

As restantes respostas e opções foram mantidas. Referências: D25–D44, páginas 23–24 do PDF.


## Continuação da categoria «Perigo» — perguntas 51 a 70 — 2026-12-16

As 20 imagens das perguntas 51–70 foram abertas e comparadas com as legendas D45–D64 do Quadro IV. **20/20 imagens correspondem à resposta correcta identificada.** As perguntas 52 e 53, já corrigidas na cópia auditada, foram confirmadas visualmente: curva à direita e curva à esquerda, respectivamente.

Foram melhorados os distratores das perguntas 56 e 65–70, substituindo formulações vagas ou pouco naturais por designações concretas de sinais próximos constantes do mesmo quadro (sentido único, lomba, depressão, tractor agrícola, passagem de nível, túnel, congestionamento e cruzamentos). A nomenclatura «Tractor agrícola» foi alinhada com a legenda do PDF.

As restantes respostas e opções foram mantidas. Referências: D45–D64, páginas 24–25 do PDF.


## Fecho da categoria «Perigo» — perguntas 71 a 89 — 2026-12-16

As 19 imagens das perguntas 71–89 foram abertas individualmente e comparadas com as legendas D65–D79 e A'1–A'9 do PDF. **19/19 imagens correspondem à resposta identificada.** Não foi encontrada inversão da chave nesta amostra.

Foram melhorados os distratores:
- Q71: opções vagas substituídas por restrições concretas de altura, largura, comprimento e peso por eixo.
- Q79: distratores substituídos por outros perigos rodoviários específicos (queda de pedras e pavimento escorregadio).
- Q80: removidos sinónimos de «tracção manual» e usadas categorias distintas de veículos.

As restantes respostas e opções foram mantidas. Referências: D65–D79 e D'1–D'9, páginas 25–26 do PDF.


## Início da categoria «Proibição» — perguntas 90 a 109 — 2026-12-16

As 20 imagens das perguntas 90–109 foram abertas e comparadas com as legendas E1–E20 do Quadro V do PDF. **20/20 imagens correspondem à resposta identificada.** Não foi encontrada inversão da chave nesta amostra.

Foram corrigidas/normalizadas:
- Q96: «automóveis de mercadorias» (plural conforme a legenda E7).
- Q97–98: nomenclatura normalizada para «Proibição de ultrapassar» / «Fim da proibição de ultrapassar».
- Q100: uniformizada a expressão «Fim da proibição de ultrapassar a automóveis pesados».
- Q101–102: preenchido o valor visível no sinal: **80 km/h**.
- Q104: normalização editorial da designação do fim da proibição para motociclos simples.
- Q108: preenchido o limite visível no sinal E19: **2 t por eixo**.
- Q109: preenchido o limite visível no sinal E20: **12 t de peso total**.

As restantes respostas e opções foram mantidas. Referências: E1–E20, páginas 26–28 do PDF de sinais.


### Rectificação de controlo — 2026-12-16

A pergunta 255 foi inicialmente restaurada, mas uma nova verificação normalizando espaços confirmou que duas das suas alternativas eram duplicadas. A pergunta foi então corrigida com quatro opções distintas, mantendo a resposta correta. Assim, o total correto desta regularização é **13 perguntas**: 12 com alternativas repetidas e a pergunta 367 com cinco alternativas. A extração original permanece intacta.


## Continuação da categoria «Proibição» — perguntas 110 a 129 — 2026-12-16

As 20 imagens das perguntas 110–129 foram abertas e confrontadas com as legendas E21–E40 do PDF. **20/20 imagens correspondem ao sinal indicado.**

Correcções fundamentadas:
- Q110: limite de comprimento preenchido para **15 m**.
- Q111: limite de largura preenchido para **2 m**.
- Q112: limite de altura preenchido para **4,42 m**.
- Q115–116: normalizada a crase («voltar à esquerda/direita»).
- **Q118–119: respostas corrigidas.** As imagens são E29/E30 («Proibição de mudar de direcção para a esquerda/direita»), e não E26/E27 («Proibição de voltar à esquerda/direita»). A resposta correcta passou para a alternativa correspondente, com índice 2 na Q118 e índice 3 na Q119.
- Q121: limite de peso total preenchido para **10 t**.
- Q126: limite de peso por eixo múltiplo preenchido para **10 t**.

As restantes respostas e opções foram mantidas. Referências: E21–E40, páginas 28–29 do PDF de sinais.


## Continuação da categoria «Proibição» — perguntas 130 a 149 — 2026-12-16

As 20 imagens das perguntas 130–149 foram abertas e comparadas com as legendas E41–E61 do PDF. **20/20 imagens correspondem à resposta identificada.**

Foram melhorados os distratores das Q130 e Q133–137, retirando opções vagas, regionalismos inadequados e sinónimos que podiam confundir a resposta. As opções foram substituídas por significados de sinais distintos e próximos da mesma família.
- Q138: o sinal E49 mostra **30 t** para o peso total do conjunto de veículos de mercadorias; o marcador genérico `...t` foi substituído por 30 t.
- Q139 e Q142: ambos os sinais têm a legenda «Estacionamento proibido» no PDF; mantêm-se as duas perguntas porque as imagens representam sinais distintos do quadro, sem inventar uma diferença de significado.
- Q143–146: mantidas as designações «Estacionamento condicionado» e «Estacionamento limitado», conforme as legendas E54–E57 e os painéis visíveis.

As restantes respostas foram mantidas. Referências: E41–E61, páginas 29–30 do PDF.


### Verificação da nomenclatura das perguntas 44 e 45 — 2026-12-16

As imagens extraídas foram abertas e comparadas com o Quadro II do PDF `sinais (5).pdf`. A pergunta 44 corresponde ao sinal A36, cuja legenda é «Entroncamento agudo da direita»; a pergunta 45 corresponde ao sinal A6, «Entroncamento agudo da esquerda». As respostas corretas foram alinhadas com estas legendas. As alternativas distratoras foram redigidas com base em outros tipos de entroncamento presentes no mesmo quadro. A conferência da imagem confirma a correspondência dos dois sinais; a validação legal final continua dependente da edição oficial aplicável.


## Fecho da categoria «Proibição» — perguntas 150 a 154 — 2026-12-16

As cinco imagens das perguntas 150–154 foram abertas e comparadas com as legendas E62–E66 do PDF. **5/5 imagens correspondem à resposta identificada.** As respostas foram mantidas.

**Categoria Proibição concluída nesta revisão: 65/65 perguntas (90–154).** A conclusão refere-se ao confronto visual das imagens e às correcções de nomenclatura, valores e distratores registadas nas secções anteriores; não constitui certificação jurídica oficial.


## Início da categoria «Obrigação» — perguntas 155 a 174 — 2026-12-16

As 20 imagens das perguntas 155–174 foram abertas e confrontadas com as legendas F1–F20 do Quadro VI do PDF. **20/20 imagens correspondem à resposta identificada.**

Correcções:
- Q155: valor do sinal F1 preenchido para **50 km/h**.
- Q156: valor do sinal F2 preenchido para **10 t** e formulação normalizada para «Via obrigatória para veículos de peso total de 10 t».
- Q164: correcção gramatical para «Sentidos obrigatórios possíveis», conforme F10.
- Q173–174: valor do sinal F19/F20 preenchido para **10 t**, mantendo «peso total não superior a 10 t» e a respectiva indicação de fim.

As restantes respostas foram mantidas. Referências: F1–F20, páginas 31–33 do PDF de sinais.


## Continuação da revisão por imagem e legenda — 2026-12-16

Foi feito novo cotejo individual das imagens e das legendas no PDF `sinais (5).pdf`, incluindo as perguntas com alternativas duplicadas ou irregulares.

### Correspondências confirmadas no PDF
| Pergunta | Imagem / legenda de referência | Resultado |
|---:|---|---|
| 44 | A36 — Entroncamento agudo da direita | Resposta alinhada à legenda |
| 45 | A6 — Entroncamento agudo da esquerda | Resposta alinhada à legenda |
| 57 | D51 — Curva fechada à direita | Resposta mantida; quatro opções distintas |
| 58 | D52 — Curva fechada à esquerda | Resposta mantida; quatro opções distintas |
| 166 | F12 — Pista obrigatória para velocípedes | Resposta confirmada |
| 167 | F13 — Pista obrigatória para velocípedes e peões | Resposta confirmada |
| 179 | F25 — Via obrigatória para automóveis pesados | Resposta alinhada à legenda |
| 180 | F26 — Fim da via obrigatória para automóveis pesados | Resposta alinhada à legenda |
| 308 | G36 — Área reservada para trens | Resposta corrigida para a legenda exacta |
| 357 | G85 — Via de sentido único para a esquerda | Resposta confirmada |
| 367 | H7 — Direcção de saída | Resposta confirmada |
| 374 | H14 — Direcção de saída do centro da Cidade | Resposta confirmada |

### Pergunta 255
A imagem N30 mostra um sinal combinado com sentido obrigatório em frente e uma placa adicional com veículo de mercadorias e limite de peso. A resposta «Sentido obrigatório para veículos de mercadorias com peso superior a...t» foi mantida; foram criadas três alternativas distintas para eliminar as repetições. A correspondência exacta da legenda N30 deve continuar sujeita a revisão normativa da versão oficial.

### Estado da cópia auditada
- As 417 perguntas têm agora exactamente quatro alternativas distintas.
- Em todas as 417 perguntas, o índice da resposta correcta aponta para o texto da resposta correcta.
- As 13 perguntas regularizadas nesta frente são: 44, 45, 57, 58, 166, 167, 179, 180, 255, 308, 357, 367 e 374.
- As perguntas 44, 45, 57, 58, 166, 167, 179, 180, 308, 357, 367 e 374 foram cotejadas com a respectiva imagem/legenda no PDF.
- A pergunta 255 teve a imagem inspeccionada e as opções regularizadas; a nomenclatura da placa adicional permanece pendente de confirmação normativa.
- A extração original `quizz.json` permanece intacta.

**Limite:** esta revisão resolve a estrutura e confirma este lote de correspondências. Não representa validação semântica/legal das restantes 404 perguntas nem aprovação formal do INATRO.


## Continuação da categoria Perigo — perguntas 35 a 43 — 2026-12-16

As nove imagens foram abertas individualmente e comparadas com o Quadro IV (sinais de perigo), sinais D29 a D37 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 35 | D29 — Entroncamento com estrada com prioridade em T | Imagem e resposta correspondem |
| 36 | D30 — Entroncamento oblíquo à direita | Imagem e resposta correspondem |
| 37 | D31 — Entroncamento oblíquo à esquerda | Imagem e resposta correspondem |
| 38 | D32 — Entroncamento lateral à esquerda | Imagem e resposta correspondem |
| 39 | D33 — Entroncamento lateral à direita | Imagem e resposta correspondem |
| 40 | D34 — Entroncamentos sucessivos contrários à direita e à esquerda | Imagem e resposta correspondem |
| 41 | D35 — Entroncamentos sucessivos contrários à esquerda e à direita | Imagem e resposta correspondem |
| 42 | D36 — Entroncamento agudo para a direita | Imagem e resposta correspondem |
| 43 | D37 — Entroncamento agudo para a esquerda | Imagem e resposta correspondem |

Não foi necessária alteração das respostas corretas. Foi uniformizada a acentuação «à direita/à esquerda» nas alternativas das perguntas 38 e 39. As quatro opções de cada pergunta permanecem distintas.


## Continuação da categoria Perigo — perguntas 24 a 34 — 2026-12-16

As imagens das perguntas 24–34 foram abertas e comparadas com o Quadro IV, sinais D18 a D28 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 24 | D18 — Passagem estreita à direita | Imagem e resposta correspondem |
| 25 | D19 — Passagem estreita à esquerda | Imagem e resposta correspondem |
| 26 | D20 — Lomba ou depressão | Imagem e resposta correspondem |
| 27 | D21 — Lomba | Imagem e resposta correspondem |
| 28 | D22 — Pavimento escorregadio | Imagem e resposta correspondem |
| 29 | D23 — Queda de pedras à direita | Imagem e resposta correspondem |
| 30 | D24 — Queda de pedras à esquerda | Imagem e resposta correspondem |
| 31 | D25 — Outros perigos | Imagem e resposta correspondem |
| 32 | D26 — Cruzamento | Imagem e resposta correspondem |
| 33 | D27 — Cruzamento com estrada sem prioridade | Imagem e resposta correspondem |
| 34 | D28 — Cruzamento com estrada com prioridade | Imagem e resposta correspondem |

Não foi necessária alteração das respostas correctas ou das quatro alternativas deste lote.


## Continuação da categoria Perigo — perguntas 14 a 23 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro IV, sinais D8 a D17 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 14 | D8 — Animais | Imagem e resposta correspondem |
| 15 | D9 — Início de estrada alcatroada | Imagem e resposta correspondem |
| 16 | D10 — Fim de estrada alcatroada | Imagem e resposta correspondem |
| 17 | D11 — Vento lateral | Imagem e resposta correspondem |
| 18 | D12 — Túnel | Imagem e resposta correspondem |
| 19 | D13 — Subida de inclinação acentuada | Imagem e resposta correspondem |
| 20 | D14 — Descida de inclinação acentuada | Imagem e resposta correspondem |
| 21 | D15 — Ponte estreita | Imagem e resposta correspondem |
| 22 | D16 — Ponte móvel | Imagem e resposta correspondem |
| 23 | D17 — Passagem estreita | Imagem e resposta correspondem |

Não foi necessária alteração das respostas correctas ou das quatro alternativas deste lote.


## Continuação da categoria Perigo — perguntas 7 a 13 — 2026-12-16

As sete imagens foram abertas individualmente e comparadas com o Quadro IV, sinais D1 a D7 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 7 | D1 — Sinalização luminosa | Imagem e resposta correspondem |
| 8 | D2 — Paragem obrigatória no cruzamento ou entroncamento | Imagem e resposta correspondem |
| 9 | D3 — Estrada com prioridade | Imagem e resposta correspondem |
| 10 | D4 — Passagem de peões | Imagem e resposta correspondem |
| 11 | D5 — Travessia de peões | Imagem e resposta correspondem |
| 12 | D6 — Crianças | Imagem e resposta correspondem |
| 13 | D7 — Ciclistas | Imagem e resposta correspondem |

Não foi necessária alteração das respostas correctas ou das quatro alternativas deste lote.


## Continuação da categoria Perigo — perguntas 46 a 56 — 2026-12-16

As onze imagens foram abertas individualmente e comparadas com o Quadro IV, sinais D40 a D50 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 46 | D40 — Entroncamento em forma de Y ou bifurcação | Imagem e resposta correspondem |
| 47 | D41 — Início de via dupla à direita | Imagem e resposta correspondem |
| 48 | D42 — Início de via dupla à esquerda | Imagem e resposta correspondem |
| 49 | D43 — Fim de via dupla à direita | Imagem e resposta correspondem |
| 50 | D44 — Fim de via dupla à esquerda | Imagem e resposta correspondem |
| 51 | D45 — Intersecção com sentido giratório | Imagem e resposta correspondem |
| 52 | D46 — Curva à direita | Imagem e resposta correspondem após correcção anterior |
| 53 | D47 — Curva à esquerda | Imagem e resposta correspondem após correcção anterior |
| 54 | D48 — Curva acentuada à direita | Imagem e resposta correspondem |
| 55 | D49 — Curva acentuada à esquerda | Imagem e resposta correspondem |
| 56 | D50 — Trânsito nos dois sentidos | Imagem e resposta correspondem |

Não foi necessária nova alteração das respostas correctas ou das quatro alternativas deste lote.


## Continuação da categoria Perigo — perguntas 59 a 69 — 2026-12-16

As onze imagens foram abertas individualmente e comparadas com o Quadro IV, sinais D53 a D63 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 59 | D53 — Curva à direita e contracurva | Imagem e resposta correspondem |
| 60 | D54 — Curva à esquerda e contracurva | Imagem e resposta correspondem |
| 61 | D55 — Curvas sucessivas, primeira à direita | Imagem e resposta correspondem |
| 62 | D56 — Curvas sucessivas, primeira à esquerda | Imagem e resposta correspondem |
| 63 | D57 — Fim da fila à esquerda | Imagem e resposta correspondem |
| 64 | D58 — Fim da fila à direita | Imagem e resposta correspondem |
| 65 | D59 — Depressão | Imagem e resposta correspondem |
| 66 | D60 — Tractor agrícola | Imagem e resposta correspondem |
| 67 | D61 — Pista de aviação | Imagem e resposta correspondem |
| 68 | D62 — Visibilidade reduzida | Imagem e resposta correspondem |
| 69 | D63 — Congestionamento de tráfego | Imagem e resposta correspondem |

Não foi necessária alteração das respostas correctas ou das quatro alternativas deste lote.


## Continuação da categoria Perigo — perguntas 70 a 79 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro IV, sinais D64 a D73 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 70 | D64 — Cruzamento com trânsito nos dois sentidos | Imagem e resposta correspondem |
| 71 | D65 — Restrição de altura | Imagem e resposta correspondem |
| 72 | D66 — Um veículo de cada vez | Imagem e resposta correspondem |
| 73 | D67 — Cancela | Imagem e resposta correspondem |
| 74 | D68 — Passagem de nível | Imagem e resposta correspondem |
| 75 | D69 — Cancela motorizada à direita | Imagem e resposta correspondem |
| 76 | D70 — Cancela motorizada à esquerda | Imagem e resposta correspondem |
| 77 | D71 — Cancela motorizada ao centro | Imagem e resposta correspondem |
| 78 | D72 — Animais selvagens | Imagem e resposta correspondem |
| 79 | D73 — Projecção de gravilhas | Imagem e resposta correspondem |

Não foi necessária alteração das respostas correctas ou das quatro alternativas deste lote.


## Fecho da categoria Perigo — perguntas 80 a 89 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro IV (D74–D79) e o quadro de sinais complementares de perigo (D'1–D'8) do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 80 | D74 — Veículos de tracção manual | Imagem e resposta correspondem |
| 81 | D75–D77 — Aproximação de passagem de nível | Imagem e resposta correspondem |
| 82 | D78 — Local de passagem de nível sem guarda | Imagem e resposta correspondem |
| 83 | D79 — Local de passagem de nível sem guarda com duas ou mais vias | Imagem e resposta correspondem |
| 84 | D'1 — Baia indicadora de direcção à esquerda | Imagem e resposta correspondem |
| 85 | D'2 — Baia indicadora de direcção à direita | Imagem e resposta correspondem |
| 86 | D'3/D'4 — Baia direccional para a direita | Imagem e resposta correspondem após correcção anterior |
| 87 | D'5/D'6 — Baia direccional para a esquerda | Imagem e resposta correspondem após correcção anterior |
| 88 | D'7 — Baia direccional para balizamento de ponto de convergência | Imagem e resposta correspondem |
| 89 | D'8 — Baia direccional para balizamento de ponto de divergência | Imagem e resposta correspondem |

**Resultado da categoria Perigo:** perguntas 7–89, total de 83/83, imagens abertas e cotejadas com as pranchas correspondentes. Não foram encontradas novas divergências de resposta neste lote. A categoria fica concluída nesta revisão visual.


## Início da categoria Proibição — perguntas 90 a 99 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro V, sinais E1 a E10 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 90 | E1 — Trânsito proibido | Imagem e resposta correspondem |
| 91 | E2 — Sentido proibido | Imagem e resposta correspondem |
| 92 | E3 — Trânsito proibido a automóveis ligeiros | Imagem e resposta correspondem |
| 93 | E4 — Trânsito proibido a todos os veículos automóveis | Imagem e resposta correspondem |
| 94 | E5 — Trânsito proibido a veículos automóveis e motociclos com carro | Imagem e resposta correspondem |
| 95 | E6 — Trânsito proibido a motociclos simples | Imagem e resposta correspondem |
| 96 | E7 — Trânsito proibido a automóveis de mercadorias | Imagem e resposta correspondem |
| 97 | E8 — Proibição de ultrapassar | Imagem e resposta correspondem |
| 98 | E9 — Fim de proibição de ultrapassar | Imagem e resposta correspondem |
| 99 | E10 — Proibição de ultrapassar a automóveis pesados | Imagem e resposta correspondem |

Na pergunta 99, foi também corrigida a formulação dos dois distratores relativos ao fim da proibição. Não foi alterada a resposta correcta.


## Continuação da categoria Proibição — perguntas 100 a 109 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro V, sinais E11 a E20 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 100 | E11 — Fim da proibição de ultrapassar a automóveis pesados | Imagem e resposta correspondem |
| 101 | E12 — Proibição de exceder a velocidade de 80 km/h | Imagem e resposta correspondem |
| 102 | E13 — Fim da proibição de exceder a velocidade de 80 km/h | Imagem e resposta correspondem |
| 103 | E14 — Proibição de ultrapassar para motociclos simples | Imagem e resposta correspondem |
| 104 | E15 — Fim da proibição de ultrapassar para motociclos simples | Imagem e resposta correspondem |
| 105 | E16 — Trânsito proibido a velocípedes | Imagem e resposta correspondem |
| 106 | E17 — Trânsito proibido a peões | Imagem e resposta correspondem |
| 107 | E18 — Trânsito proibido a velocípedes e peões | Imagem e resposta correspondem |
| 108 | E19 — Trânsito proibido a veículos de peso por eixo superior a 2 t | Imagem e resposta correspondem |
| 109 | E20 — Trânsito proibido a veículos de peso total superior a 12 t | Imagem e resposta correspondem |

Não foi necessária alteração das respostas correctas ou das quatro alternativas deste lote.


## Continuação da categoria Proibição — perguntas 110 a 119 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro V, sinais E21 a E30 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 110 | E21 — Trânsito proibido a veículos de comprimento superior a 15 m | Imagem e resposta correspondem |
| 111 | E22 — Trânsito proibido a veículos de largura superior a 2 m | Imagem e resposta correspondem |
| 112 | E23 — Trânsito proibido a veículos de altura superior a 4,42 m | Imagem e resposta correspondem |
| 113 | E24 — Proibição de sinais sonoros | Imagem e resposta correspondem |
| 114 | E25 — Fim de proibição de sinais sonoros | Imagem e resposta correspondem |
| 115 | E26 — Proibição de voltar à esquerda | Imagem e resposta correspondem |
| 116 | E27 — Proibição de voltar à direita | Imagem e resposta correspondem |
| 117 | E28 — Proibição de inversão do sentido de marcha | Imagem e resposta correspondem |
| 118 | E29 — Proibição de mudar de direcção para a esquerda | Imagem e resposta correspondem |
| 119 | E30 — Proibição de mudar de direcção para a direita | Imagem e resposta correspondem |

Não foi necessária alteração das respostas correctas ou das quatro alternativas deste lote.


## Continuação da categoria Proibição — perguntas 120 a 129 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro V, sinais E31 a E40 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 120 | E31 — Trânsito proibido a tractores agrícolas | Imagem e resposta correspondem |
| 121 | E32 — Trânsito proibido a veículos de mercadorias de peso total superior a 10 t | Imagem e resposta correspondem |
| 122 | E33 — Trânsito proibido a veículos de tracção animal | Imagem e resposta correspondem |
| 123 | E34 — Trânsito proibido a veículos de tracção manual | Imagem e resposta correspondem |
| 124 | E35 — Trânsito proibido a táxis | Imagem e resposta correspondem |
| 125 | E36 — Trânsito proibido a veículos que transportam substâncias perigosas | Imagem e resposta correspondem |
| 126 | E37 — Trânsito proibido a veículos de peso por eixo múltiplo superior a 10 t | Imagem e resposta correspondem |
| 127 | E38 — Trânsito proibido a veículos com reboque | Imagem e resposta correspondem |
| 128 | E39 — Trânsito proibido a autocarros médios | Imagem e resposta correspondem |
| 129 | E40 — Trânsito proibido a autocarros | Imagem e resposta correspondem |

Não foi necessária alteração das respostas correctas ou das quatro alternativas deste lote.


## Continuação da categoria Proibição — perguntas 130 a 139 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro V, sinais E41 a E50 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 130 | E41 — Trânsito proibido a veículos de construção | Imagem e resposta correspondem |
| 131 | E42 — Portagem | Imagem e resposta correspondem |
| 132 | E43 — Paragem obrigatória na alfândega | Imagem e resposta correspondem |
| 133 | E44 — Posto de controlo | Imagem e resposta correspondem |
| 134 | E45 — Trânsito proibido a veículos de dimensões anormais | Imagem e resposta correspondem |
| 135 | E46 — Trânsito proibido a carros de mão | Imagem e resposta correspondem |
| 136 | E47 — Trânsito proibido a peões, animais e veículos não automóveis | Imagem e resposta correspondem |
| 137 | E48 — Trânsito proibido a veículos de mercadorias e reboques | Imagem e resposta correspondem |
| 138 | E49 — Trânsito proibido ao conjunto de veículos de mercadorias de peso total superior a 30 t | Imagem e resposta correspondem |
| 139 | E50 — Estacionamento proibido | Imagem e resposta correspondem |

Não foi necessária alteração das respostas correctas ou das quatro alternativas deste lote.


## Fecho da categoria Proibição — perguntas 140 a 154 — 2026-12-16

As quinze imagens foram abertas individualmente e comparadas com o Quadro V, sinais E51 a E66 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 140 | E51 — Paragem e estacionamento proibidos | Imagem e resposta correspondem |
| 141 | E52 — Paragem proibida | Imagem e resposta correspondem |
| 142 | E53 — Estacionamento proibido | Imagem e resposta correspondem |
| 143 | E54 — Estacionamento condicionado | Imagem e resposta correspondem |
| 144 | E55 — Estacionamento condicionado | Imagem e resposta correspondem |
| 145 | E56 — Estacionamento limitado | Imagem e resposta correspondem |
| 146 | E57 — Estacionamento limitado | Imagem e resposta correspondem |
| 147 | E59 — Fim de paragem e estacionamento proibidos | Imagem e resposta correspondem |
| 148 | E60 — Trânsito proibido a veículos de distribuição | Imagem e resposta correspondem |
| 149 | E61 — Trânsito proibido a autocarros de excursão | Imagem e resposta correspondem |
| 150 | E62 — Trânsito proibido a mini-autocarros | Imagem e resposta correspondem |
| 151 | E63 — Trânsito proibido a cavalos e cavaleiros | Imagem e resposta correspondem |
| 152 | E64 — Proibição a vendedores | Imagem e resposta correspondem |
| 153 | E65 — Proibição de pedir boleia | Imagem e resposta correspondem |
| 154 | E66 — Trânsito proibido a veículos não autorizados | Imagem e resposta correspondem |

**Resultado da categoria Proibição:** perguntas 90–154, total de 65/65, imagens abertas e cotejadas com as pranchas correspondentes. Não foram encontradas novas divergências de resposta nesta categoria. A categoria fica concluída nesta revisão visual.


## Início da categoria Obrigação — perguntas 155 a 164 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro VI, sinais F1 a F10 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 155 | F1 — Obrigação de circular à velocidade mínima de 50 km/h | Imagem e resposta correspondem |
| 156 | F2 — Via obrigatória para veículos de peso total de 10 t | Imagem e resposta correspondem |
| 157 | F3 — Obrigação de contornar a placa ou obstáculo à esquerda | Imagem e resposta correspondem |
| 158 | F4 — Obrigação de contornar a placa ou obstáculo à direita | Imagem e resposta correspondem |
| 159 | F5 — Sentido obrigatório para a esquerda | Imagem e resposta correspondem |
| 160 | F6 — Sentido obrigatório para a direita | Imagem e resposta correspondem |
| 161 | F7 — Sentido obrigatório para a frente | Imagem e resposta correspondem |
| 162 | F8 — Sentido obrigatório para a esquerda no cruzamento | Imagem e resposta correspondem |
| 163 | F9 — Sentido obrigatório para a direita no cruzamento | Imagem e resposta correspondem |
| 164 | F10 — Sentidos obrigatórios possíveis | Imagem e resposta correspondem |

Foram removidos espaços finais nas alternativas e uniformizada a crase em «à direita/à esquerda» nos distratores das perguntas 159, 160, 162 e 163. As respostas correctas permanecem alinhadas com as imagens.


## Continuação da categoria Obrigação — perguntas 165 a 174 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro VI, sinais F11 a F20 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 165 | F11 — Pista obrigatória para peões | Imagem e resposta correspondem |
| 166 | F12 — Pista obrigatória para velocípedes | Imagem e resposta correspondem |
| 167 | F13 — Pista obrigatória para velocípedes e peões | Imagem e resposta correspondem |
| 168 | F14 — Via obrigatória para veículos que transportam substâncias perigosas | Imagem e resposta correspondem |
| 169 | F15 — Pista obrigatória para cavaleiros | Imagem e resposta correspondem |
| 170 | F16 — Fim da pista obrigatória para cavaleiros | Imagem e resposta correspondem |
| 171 | F17 — Sentido obrigatório giratório | Imagem e resposta correspondem |
| 172 | F18 — Pista obrigatória para veículos de tracção animal | Imagem e resposta correspondem |
| 173 | F19 — Via obrigatória para veículos de mercadorias de peso total não superior a 10 t | Imagem e resposta correspondem |
| 174 | F20 — Fim da via obrigatória para veículos de mercadorias de peso total não superior a 10 t | Imagem e resposta correspondem |

Na pergunta 165, os distratores foram substituídos por três outras designações oficiais de pistas obrigatórias (velocípedes, velocípedes e peões, e cavaleiros), mantendo a resposta correcta na primeira posição.


## Continuação da categoria Obrigação — perguntas 175 a 184 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro VI, sinais F21 a F30 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 175 | F21 — Via obrigatória para tractores agrícolas | Imagem e resposta correspondem |
| 176 | F22 — Fim da via obrigatória para tractores agrícolas | Imagem e resposta correspondem |
| 177 | F23 — Via obrigatória para veículos de mercadorias | Imagem e resposta correspondem |
| 178 | F24 — Fim da via obrigatória para veículos de mercadorias | Imagem e resposta correspondem |
| 179 | F25 — Via obrigatória para automóveis pesados | Imagem e resposta correspondem |
| 180 | F26 — Fim da via obrigatória para automóveis pesados | Imagem e resposta correspondem |
| 181 | F27 — Via obrigatória para automóveis ligeiros de passageiros | Imagem e resposta correspondem |
| 182 | F28 — Fim da via obrigatória para automóveis ligeiros de passageiros | Imagem e resposta correspondem |
| 183 | F29 — Via obrigatória para táxis | Imagem e resposta correspondem |
| 184 | F30 — Fim da via obrigatória para táxis | Imagem e resposta correspondem |

As perguntas 179 e 180 foram confirmadas pela imagem e pela legenda exacta F25/F26; a resposta «automóveis pesados» foi mantida.


## Continuação da categoria Obrigação — perguntas 185 a 194 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro VI, sinais F31 a F40 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 185 | F31 — Pista obrigatória para veículos de tracção manual | Imagem e resposta correspondem |
| 186 | F32 — Fim da pista obrigatória para veículos de tracção manual | Imagem e resposta correspondem |
| 187 | F33 — Via obrigatória para autocarros e autocarros médios | Imagem e resposta correspondem |
| 188 | F34 — Fim da via obrigatória para autocarros e autocarros médios | Imagem e resposta correspondem |
| 189 | F35 — Via obrigatória para motociclos simples | Imagem e resposta correspondem |
| 190 | F36 — Fim da via obrigatória para motociclos simples | Imagem e resposta correspondem |
| 191 | F37 — Via obrigatória para veículos de dimensões anormais | Imagem e resposta correspondem |
| 192 | F38 — Fim da via obrigatória para veículos de dimensões anormais | Imagem e resposta correspondem |
| 193 | F39 — Via obrigatória para autocarros médios | Imagem e resposta correspondem |
| 194 | F40 — Fim da via obrigatória para autocarros médios | Imagem e resposta correspondem |

Não foi necessária alteração das respostas correctas ou das quatro alternativas deste lote.


## Continuação da categoria Obrigação — perguntas 195 a 204 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro VI, sinais F41 a F50 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 195 | F41 — Via obrigatória para autocarros | Imagem e resposta correspondem |
| 196 | F42 — Fim da via obrigatória para autocarros | Imagem e resposta correspondem |
| 197 | F43 — Pista obrigatória para animais | Imagem e resposta correspondem |
| 198 | F44 — Fim da pista obrigatória para animais | Imagem e resposta correspondem |
| 199 | F45 — Via obrigatória para mini-autocarros | Imagem e resposta correspondem |
| 200 | F46 — Via obrigatória para táxis | Imagem e resposta correspondem |
| 201 | F47 — Via para portagem | Imagem e resposta correspondem |
| 202 | F48 — Via obrigatória para veículos de tracção animal | Imagem e resposta correspondem |
| 203 | F49 — Via obrigatória para autocarros de excursão | Imagem e resposta correspondem |
| 204 | F50 — Pistas obrigatórias para peões e velocípedes | Imagem e resposta correspondem |

As perguntas 200, 202 e 203 foram novamente conferidas com as imagens F46, F48 e F49; as respostas actuais correspondem às legendas.


## Fecho da categoria Obrigação — perguntas 205 a 209 — 2026-12-16

As cinco imagens foram abertas individualmente e comparadas com o Quadro VI, sinais F51 a F55 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 205 | F51 — Pistas obrigatórias para velocípedes e peões | Imagem e resposta correspondem |
| 206 | F52 — Via obrigatória para veículos de obras | Imagem e resposta correspondem |
| 207 | F53 — Via obrigatória para autocarros e mini-autocarros | Imagem e resposta correspondem |
| 208 | F54 — Pista obrigatória para riquixó | Imagem e resposta correspondem |
| 209 | F55 — Obrigação de acender as luzes | Imagem e resposta correspondem |

**Resultado da categoria Obrigação:** perguntas 155–209, total de 55/55, imagens abertas e cotejadas com as pranchas correspondentes. Não foram encontradas novas divergências de resposta nesta categoria. A categoria fica concluída nesta revisão visual.


## Categoria Afectação à via — perguntas 210 a 219 — 2026-12-16

As dez imagens foram abertas individualmente. Os diagramas representam, respectivamente, terminação de fila à esquerda/direita, aumento do número de filas, desvios de filas e convergência de filas.

| Pergunta | Interpretação visual | Estado |
|---:|---|---|
| 210 | Fim da fila de trânsito à esquerda | Compatível com o diagrama |
| 211 | Fim da fila de trânsito à direita | Compatível com o diagrama |
| 212 | Aumento de filas de trânsito de 1 para 2 | Compatível com o diagrama |
| 213 | Aumento de filas de trânsito de 2 para 3 | Compatível com o diagrama |
| 214 | Desvio da fila de trânsito para a esquerda | Compatível com o diagrama |
| 215 | Desvio e aumento da fila de trânsito para a esquerda | Compatível com o diagrama |
| 216 | Desvio das filas de trânsito para a esquerda | Compatível com o diagrama |
| 217 | Desvio das filas de trânsito para a direita | Compatível com o diagrama |
| 218 | Convergência de filas de trânsito | Compatível com o diagrama |
| 219 | Convergência de filas de trânsito | Compatível com o diagrama |

**Limite da fonte:** as pranchas correspondentes a estes sinais L1–L10 não foram localizadas no PDF `sinais (5).pdf` nem na cópia `sinais (6).pdf`. A leitura acima é uma interpretação visual dos pictogramas e não certifica a designação regulamentar exacta. Manter a nomenclatura como provisória até localizar a prancha oficial correspondente.


## Continuação da categoria Afectação à via — perguntas 220 a 224 — 2026-12-16

Foram abertas as imagens existentes e consultada a página 16 do PDF `sinais (5).pdf`.

| Pergunta | Interpretação / legenda | Estado |
|---:|---|---|
| 220 | Convergência de filas de trânsito a 400 m | Imagem e resposta correspondem |
| 221 | Aumento de fila de trânsito | Imagem e resposta correspondem |
| 222 | Obrigação de circular à velocidade mínima indicada na fila à direita | Imagem e resposta correspondem |
| 223 | Trânsito proibido a veículos de mercadorias na fila à direita | Resposta corrigida para a legenda do sinal combinado; imagem ausente no APK |
| 224 | Obrigação de circular à velocidade mínima indicada na fila à direita | Imagem e resposta correspondem |

### Recuperação da referência da pergunta 223
A página 16 do PDF contém um sinal combinado com três filas, proibição de veículos de mercadorias na fila da direita e painel de distância «A 15 km». Esta imagem confirma o significado da pergunta 223 e permitiu corrigir a resposta e as três alternativas distratoras. O ficheiro original extraído do APK continua sem a imagem `l14`; o recorte de referência foi preparado localmente, mas ainda não foi integrado no repositório como imagem definitiva. Não declarar a imagem recuperada no APK até essa integração.

**Estado da categoria Afectação à via:** 14/15 perguntas têm imagem no pacote extraído; a pergunta 223 tem a legenda/resposta corrigida com base no PDF, mas continua sem ficheiro de imagem no repositório. As perguntas L1–L15 carecem ainda de validação da nomenclatura regulamentar exacta, porque as respectivas pranchas não aparecem na cópia do PDF consultada.


## Categoria Combinados — perguntas 225 a 234 — 2026-12-16

As dez imagens foram abertas individualmente. As perguntas 226–234 apresentam sinais principais acompanhados de painéis adicionais; a leitura foi feita considerando todos os elementos do conjunto.

| Pergunta | Resultado da inspeção |
|---:|---|
| 225 | Imagem mostra aumento/redistribuição de filas, velocidade mínima obrigatória na terceira fila e proibição a veículos de mercadorias na fila da direita. Resposta e distratores foram reformulados para explicitar estes três elementos. |
| 226 | Curva à direita com painel de velocidade de 80 km/h; resposta mantida. |
| 227 | Paragem obrigatória a 60 m; resposta mantida. |
| 228 | Lomba ou depressão com indicação de 80 km/h; resposta mantida. |
| 229 | Descida de inclinação acentuada ao longo de 8 km; resposta mantida. |
| 230 | Travessia de peões com painel «PESSOAS IDOSAS»; resposta corrigida para «Travessia de peões frequentada por pessoas idosas». |
| 231 | Sinal de outros perigos com painel «BURACOS»; resposta corrigida para «Outros perigos; buracos na estrada». |
| 232 | Curvas sucessivas, primeira à direita, ao longo de 12 km; resposta mantida provisoriamente. |
| 233 | Trânsito nos dois sentidos a 200 m; resposta mantida. |
| 234 | Curvas sucessivas, primeira à esquerda, com indicação de 60 km/h e extensão de 12 km; resposta mantida provisoriamente. |

As perguntas 230 e 231 tinham respostas demasiado genéricas ou mal formuladas e foram corrigidas. A designação regulamentar exacta dos sinais combinados N1–N9 ainda carece de confronto com a prancha normativa correspondente; manter essa parte da categoria em validação.


## Continuação da categoria Combinados — perguntas 235 a 244 — 2026-12-16

As dez imagens foram abertas individualmente. As alternativas foram reescritas para explicitar os valores, distâncias, horários e restrições visíveis nos painéis adicionais.

| Pergunta | Leitura do conjunto | Alteração |
|---:|---|---|
| 235 | Curvas sucessivas, primeira à direita, 800 m; limite de 60 km/h | Quatro opções reescritas com sentido, distância e velocidade |
| 236 | Contornar obstáculo à esquerda; início de via dupla à esquerda a 200 m | Quatro opções reescritas para distinguir lado e tipo de via |
| 237 | Proibição a veículos com altura superior a 3,90 m durante 1 km | Resposta e distratores normalizados |
| 238 | Paragem obrigatória a 1 km para veículos de mercadorias com peso total superior a 10 t | Resposta e distratores normalizados |
| 239 | Depressão; outros perigos; inundações ocasionais | «Vários perigos» corrigido para «outros perigos» |
| 240 | Descida de inclinação acentuada ao longo de 7 km | Resposta e distratores normalizados |
| 241 | Curva à direita e contracurva; não exceder 100 km/h | Resposta e distratores normalizados |
| 242 | Trânsito proibido a veículos não autorizados nos horários indicados | Horários incorporados na resposta |
| 243 | Proibição de inversão do sentido de marcha durante a noite | Resposta mantida e opções distinguidas |
| 244 | Proibição de voltar à esquerda a veículos de mercadorias com peso superior a 5 t | Resposta corrigida; as opções anteriores descreviam outro sinal |

A pergunta 244 foi corrigida porque a imagem mostra uma proibição de virar à esquerda acompanhada de placa para veículos de mercadorias de 5 t, e não uma proibição de inversão de marcha nocturna. A pergunta 239 foi alinhada com o sinal de «Outros perigos» e o painel «Inundações ocasionais». A nomenclatura oficial completa dos sinais N10–N19 ainda deve ser confirmada na respectiva prancha regulamentar.


## Continuação da categoria Combinados — perguntas 245 a 254 — 2026-12-16

As dez imagens foram abertas individualmente. As alternativas foram revistas para integrar o tipo de proibição, o veículo abrangido, os valores e os períodos indicados nos painéis.

| Pergunta | Leitura do conjunto | Resultado |
|---:|---|---|
| 245 | Proibição de voltar à direita a veículos com reboque | Opções reformuladas |
| 246 | Paragem proibida a veículos que transportam substâncias perigosas | Opções reformuladas |
| 247 | Proibição de exceder 120 km/h durante o dia | Opções reformuladas |
| 248 | Proibição a veículos de mercadorias com comprimento superior a 15 m nos horários indicados | Opções reformuladas |
| 249 | Proibição de exceder 60 km/h a motociclos simples | Opções reformuladas |
| 250 | Proibição de ultrapassar durante 2 km | Opções reformuladas |
| 251 | Curva acentuada à esquerda a 200 m | Opções reformuladas; nomenclatura a confirmar na prancha oficial |
| 252 | Visibilidade reduzida ao longo de 5 km | Opções reformuladas |
| 253 | Lomba; transitar com prudência e respeitar 60 km/h | Resposta complementada com o painel de prudência e velocidade |
| 254 | Sentido obrigatório à esquerda para veículos de mercadorias com peso superior a 10 t, durante 1 km até à báscula | Opções reformuladas |

As quatro alternativas de cada pergunta foram reescritas para evitar formulações vagas e distinguir o sentido, a classe de veículo, o valor e a duração indicados.


## Fecho da categoria Combinados — perguntas 255 a 258 — 2026-12-16

As quatro imagens foram abertas individualmente e os textos foram alinhados com os elementos visíveis nas placas adicionais.

| Pergunta | Leitura do conjunto | Resultado |
|---:|---|---|
| 255 | Sentido obrigatório em frente para veículos de mercadorias com peso total superior a 10 t | Resposta e quatro opções reformuladas |
| 256 | Sentido obrigatório à esquerda para veículos de mercadorias com peso total superior a 10 t | Resposta e quatro opções reformuladas |
| 257 | Sentido obrigatório para a direita nos horários indicados | Resposta e quatro opções reformuladas |
| 258 | Velocidade mínima obrigatória de 50 km/h para veículos de mercadorias | Resposta e quatro opções reformuladas |

**Resultado estrutural da categoria Combinados:** perguntas 225–258, 34/34 com quatro opções distintas e resposta correcta presente. A leitura visual dos sinais foi feita; a nomenclatura oficial de todos os sinais combinados N1–N33 continua dependente de uma prancha regulamentar que cubra integralmente estes conjuntos.


## Categoria Cedência de passagem — perguntas 259 a 271 — 2026-12-16

As imagens foram abertas e comparadas com os Quadros XII e XIII do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 259 | N34 — Via com portagem a 400 m | Imagem e resposta correspondem |
| 260 | M1 — Aproximação de estrada com prioridade | Imagem e resposta correspondem |
| 261 | M2 — Paragem obrigatória | Imagem e resposta correspondem |
| 262 | M3 — Dar prioridade nas passagens estreitas | Imagem e resposta correspondem; distratores normalizados |
| 263 | M4 — Prioridade nas passagens estreitas | Imagem e resposta correspondem |
| 264 | M5 — Estrada com prioridade | Imagem e resposta correspondem |
| 265 | M6 — Dar prioridade na rotunda | Imagem e resposta correspondem |
| 266 | M7 — Paragem obrigatória | Imagem e resposta correspondem |
| 267 | M8 — Avance | Imagem e resposta correspondem |
| 268 | M9 — Paragem obrigatória em 3 vias | Imagem e resposta correspondem |
| 269 | M10 — Paragem obrigatória em 4 vias | Imagem e resposta correspondem |
| 270 | M11 — Paragem obrigatória | Imagem e resposta correspondem; distratores normalizados |
| 271 | M12 — Sentidos obrigatórios | Imagem e resposta correspondem |

**Resultado da categoria Cedência de passagem:** 13/13 imagens abertas e confrontadas com as legendas dos Quadros XII/XIII. Não foram encontradas divergências de resposta neste lote.


## Rectificação da fonte normativa — categoria Afectação à via — 2026-12-16

A leitura inicial foi actualizada após inspeccionar as páginas 51–52 do PDF `sinais (5).pdf`. O Quadro XI contém os sinais L1–L16, pelo que a nomenclatura oficial destes sinais está agora disponível na própria referência fornecida.

Correspondências confirmadas:
- Perguntas 210–224 correspondem, pela ordem, aos sinais L1–L15.
- Pergunta 225 corresponde ao sinal L16.
- Pergunta 223 corresponde ao L14: **Trânsito proibido a veículos de mercadorias na fila à direita**. A resposta foi corrigida e as quatro alternativas foram reformuladas.
- Pergunta 225/L16 foi reformulada para incluir aumento do número de filas, velocidade mínima obrigatória na terceira fila e proibição a veículos de mercadorias na fila da direita.

**Rectificação importante:** a afirmação anterior de que as pranchas L1–L15 não estavam no PDF deixa de se aplicar. O Quadro XI, página 51, é a referência adequada e confirma a nomenclatura. A única pendência material nesta categoria é que o ficheiro de imagem `imagens/l14.jpg` continua ausente do pacote extraído do APK. A imagem de referência foi localizada no PDF, mas ainda não foi integrada como ficheiro definitivo no repositório.


## Início da categoria Informação — perguntas 272 a 281 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com os Quadros VII e XII do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 272 | M13 — Prioridade de passagem para peões | Imagem e resposta correspondem |
| 273 | G1 — Área reservada para autocarros | Imagem e resposta correspondem |
| 274 | G2 — Parque de estacionamento para autocarros | Imagem e resposta correspondem |
| 275 | G3 — Faixa reservada para autocarros do lado esquerdo | Imagem e resposta correspondem |
| 276 | G4 — Início de faixa reservada para autocarros do lado esquerdo | Imagem e resposta correspondem |
| 277 | G5 — Pista reservada para velocípedes do lado esquerdo | Imagem e resposta correspondem |
| 278 | G6 — Parque de estacionamento para velocípedes | Imagem e resposta correspondem |
| 279 | G7 — Parque de estacionamento | Imagem e resposta correspondem |
| 280 | G8 — Parque de estacionamento limitado | Imagem e resposta correspondem |
| 281 | G9 — Área reservada para motociclos | Imagem e resposta correspondem |

Foram removidos espaços finais das alternativas das perguntas 275–281. Não foi necessária alteração das respostas correctas.


## Continuação da categoria Informação — perguntas 282 a 291 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro VII, sinais G10 a G19 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 282 | G10 — Parque de estacionamento para motociclos | Imagem e resposta correspondem |
| 283 | G11 — Área reservada para automóveis ligeiros | Imagem e resposta correspondem |
| 284 | G12 — Parque de estacionamento para automóveis ligeiros | Imagem e resposta correspondem |
| 285 | G13 — Área reservada para táxis | Imagem e resposta correspondem |
| 286 | G14 — Parque de estacionamento para táxis | Imagem e resposta correspondem |
| 287 | G15 — Área reservada para mini-autocarros | Imagem e resposta correspondem |
| 288 | G16 — Parque de estacionamento para mini-autocarros | Imagem e resposta correspondem |
| 289 | G17 — Área reservada para autocarros médios | Imagem e resposta correspondem |
| 290 | G18 — Parque de estacionamento para autocarros médios | Imagem e resposta correspondem |
| 291 | G19 — Área reservada para veículos de distribuição | Imagem e resposta correspondem |

Foram removidos espaços finais das alternativas das perguntas 282–286. Não foi necessária alteração das respostas correctas.


## Continuação da categoria Informação — perguntas 292 a 301 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro VII, sinais G20 a G29 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 292 | G20 — Parque de estacionamento para veículos de distribuição | Imagem e resposta correspondem |
| 293 | G21 — Área reservada para automóveis pesados de mercadorias | Imagem e resposta correspondem |
| 294 | G22 — Parque de estacionamento para automóveis pesados/de mercadorias | Resposta corrigida: o pictograma contém «P», indicando parque |
| 295 | G23 — Área reservada para automóveis de mercadorias de peso total superior ao limite indicado | Resposta corrigida: o pictograma contém «R», indicando área reservada |
| 296 | G24 — Parque de estacionamento para automóveis pesados de mercadorias de peso total superior ao limite indicado | Resposta corrigida: o pictograma contém «P» |
| 297 | G25 — Área reservada para veículos de obras | Resposta corrigida: a imagem representa veículo de obras, não autocarros |
| 298 | G26 — Área reservada para autocarros e autocarros médios | Imagem e resposta correspondem |
| 299 | G27 — Parque de estacionamento para autocarros e autocarros médios | Imagem e resposta correspondem |
| 300 | G28 — Faixa reservada para autocarros e autocarros médios do lado esquerdo | Resposta corrigida: faixa reservada, não início de faixa |
| 301 | G29 — Início de faixa reservada para autocarros e autocarros médios do lado esquerdo | Resposta corrigida: início de faixa |

Foram corrigidas seis respostas que não correspondiam ao pictograma/legenda: 294, 295, 296, 297, 300 e 301. As quatro opções foram reformuladas em cada uma, mantendo a resposta certa na primeira posição.


## Continuação da categoria Informação — perguntas 302 a 311 — 2026-12-16

As dez imagens foram abertas individualmente e comparadas com o Quadro VII, sinais G30 a G39 do PDF.

| Pergunta | Referência | Resultado |
|---:|---|---|
| 302 | G30 — Área reservada para qualquer tipo de autocarro | Imagem e resposta correspondem |
| 303 | G31 — Parque de estacionamento para qualquer tipo de autocarro | Resposta corrigida: o sinal contém «P» |
| 304 | G32 — Faixa reservada para qualquer tipo de autocarro do lado esquerdo | Resposta corrigida: faixa existente, não início |
| 305 | G33 — Início de faixa reservada para qualquer tipo de autocarro do lado esquerdo | Resposta corrigida: início da faixa |
| 306 | G34 — Faixa reservada para veículos de maior tonelagem do lado esquerdo | Imagem e resposta correspondem |
| 307 | G35 — Início de faixa reservada para veículos de maior tonelagem do lado esquerdo | Imagem e resposta correspondem |
| 308 | G36 — Área reservada para trens | Imagem e resposta correspondem |
| 309 | G37 — Faixa reservada para trens do lado esquerdo | Resposta corrigida: faixa existente, não início |
| 310 | G38 — Início de faixa reservada para trens do lado esquerdo | Resposta corrigida: início da faixa |
| 311 | G39 — Paragem para trens | Resposta corrigida: a imagem é um sinal de paragem, não área reservada para autocarros e trens |

Foram corrigidas seis respostas (303, 304, 305, 309, 310 e 311), com quatro alternativas distintas e correspondentes aos pictogramas.


## Continuação da revisão por imagem e legenda — 2026-12-16

Foram abertas individualmente as imagens das perguntas 166, 167, 179, 180, 308, 357, 367 e 374 e comparadas com as pranchas correspondentes do PDF `sinais (5).pdf`.

### Correspondência confirmada com a prancha
- **166** — imagem de pista obrigatória para velocípedes; legenda F12.
- **167** — imagem de pista obrigatória para velocípedes e peões; legenda F13.
- **179** — imagem de via obrigatória para automóveis pesados; legenda F25.
- **180** — imagem de fim da via obrigatória para automóveis pesados; legenda F26.
- **308** — imagem de área reservada para trens; legenda G36.
- **357** — imagem de via de sentido único para a esquerda; legenda G85.

As alternativas destas seis perguntas foram organizadas com quatro opções distintas, mantendo as respostas correctas de acordo com as legendas. As opções distractoras são propostas de avaliação e não devem ser interpretadas como designações oficiais.

### Perguntas 367 e 374
As imagens foram abertas e as alternativas foram reorganizadas em quatro opções distintas, mantendo as respostas que constavam na cópia auditada. Contudo, a formulação da resposta correcta não foi considerada legalmente certificada apenas com base na imagem: ambas permanecem assinaladas para validação semântica da legenda exacta e do enunciado original.

### Verificação estrutural global após as alterações
A validação automática de `quizz-corrigido.json` confirmou:
- 417 perguntas;
- quatro alternativas em cada pergunta;
- nenhuma alternativa duplicada dentro da mesma pergunta;
- texto da resposta correcta igual à alternativa indicada pelo índice.

Esta verificação é estrutural. Não substitui a validação semântica individual de todas as 417 respostas.


## Continuação da categoria Indicação — conferência das legendas H13, H34, H44, H47 e H49 — 2026-12-16

Foi feita uma nova conferência das legendas do Quadro VIII nas páginas 40–49 do PDF `sinais (5).pdf`, confrontando a nomenclatura das perguntas com as legendas impressas.

Foram ajustadas na cópia auditada:
- **Q373 / H13:** resposta normalizada para «Advertência de saída da cidade», conforme a legenda do quadro.
- **Q394 / H34:** resposta reformulada para separar correctamente os serviços representados: posto de abastecimento com oficina, polícia, hospital e parque para reboques de campismo.
- **Q401 / H44:** corrigida a grafia «Polícia» e normalizada a enumeração dos serviços de emergência.
- **Q404 / H47:** corrigida a formulação para «Indicação da existência de porto».
- **Q406 / H49:** corrigida a resposta de singular para plural: «Distâncias por percorrer».

As quatro alternativas foram mantidas distintas e a resposta correcta foi reposicionada no índice correspondente. Estas alterações são editoriais/semânticas com base na legenda do PDF; não constituem certificação legal externa. A revisão individual das imagens associadas a todas as perguntas desta categoria ainda deve ser concluída antes do fecho da Fase 2.


## Revisão confirmada do lote Informação — perguntas 326, 328–329, 332 e 348–355 — 2026-12-16

Na conferência visual das pranchas do Quadro VII (páginas 35–39 do PDF de referência), foram aplicadas as seguintes correcções na cópia auditada:

| Pergunta | Correcção | Fundamento |
|---:|---|---|
| 326 | «Área reservada para veículos de dimensões anormais» | Normalização gramatical da designação do sinal G54. |
| 328–329 | «riquixós» | Correcção da grafia do veículo representado nos sinais de área reservada/parque. |
| 332 | «Área reservada para veículos de alta tonelagem» | A legenda G60 identifica área reservada, não faixa reservada. |
| 348 | Pré-sinalização de via sem saída à direita | Legenda G76. |
| 349 | Estrada sem saída | A imagem G78 corresponde ao sinal de estrada sem saída, não à pré-sinalização à esquerda. |
| 350 | Pré-sinalização de via sem saída à esquerda | A imagem G77 corresponde à pré-sinalização de saída à esquerda. |
| 353–355 | «Indicação de aproximação da saída da auto-estrada» a 300 m, 200 m e 100 m | Legendas G81–G83. |

As quatro alternativas foram mantidas distintas e os índices das respostas foram recalculados. Este lote não fecha toda a revisão Q312–359: as restantes correspondências e distratores continuam a exigir conferência individual, sobretudo onde a numeração interna dos ficheiros de imagem não coincide de forma inequívoca com a sequência impressa do quadro.


## Revisão visual da categoria Indicação — perguntas 360 a 417 — 2026-12-16

Foram inspeccionadas as pranchas do Quadro VIII nas páginas 39–45 do PDF de referência, incluindo os sinais H1–H60 relevantes para este lote. A correspondência visual foi confirmada para os sinais de direcção, informação turística e serviços, bem como para os sinais de orientação rodoviária.

- **Q367/H7:** a resposta «Direcção de saída» corresponde à legenda da prancha; não necessita de alteração.
- **Q373/H13, Q374/H14:** advertência de saída da cidade e direcção de saída do centro da cidade, respectivamente.
- **Q394/H34:** serviços indicados no painel: posto de abastecimento com oficina, polícia/hospital e parque para reboques de campismo.
- **Q401/H44:** serviços de emergência e contactos de emergência correspondem aos pictogramas.
- **Q404/H47, Q406/H49:** indicação da existência de porto e distâncias por percorrer.
- **Q413/H56:** corrigida a alternativa que continha o marcador incompleto «a...m»; a placa apresenta Luís Cabral a 150 m, a norte.
- **Q414/H57:** indicação de Luís Cabral a norte.

A revisão visual deste lote está registada, mas a validação de cada distrator continua a exigir confirmação de unicidade e adequação pedagógica. A revisão do banco completo ainda não pode ser declarada concluída enquanto persistirem a imagem original em falta da Q223 e os lotes por rever indicados em PENDENTE.


## Revisão semântica e pedagógica — Informação Q312–359 — 2026-12-16

As 48 perguntas foram confrontadas individualmente com as legendas G40–G87 do Quadro VII, páginas 35–39 do PDF de referência. A correspondência foi feita pelo recurso de imagem de cada pergunta (g40.jpg a g87.jpg); as perguntas 349 e 350 mantêm a correspondência visual própria dos recursos G78 e G77, respectivamente.

Foram corrigidas as respostas e reformuladas as alternativas para reflectir as legendas do quadro. Entre as correcções relevantes:
- Q312–321: distinção entre área reservada, faixa reservada e início de faixa para autocarros/trens/mini-autocarros.
- Q322: faixa reservada para veículos de alta tonelagem do lado direito (G50).
- Q323: parque de estacionamento para veículos de obras (G51).
- Q324–325: área/parque para veículos que transportam substâncias perigosas (G52–G53).
- Q326–327: área/parque para veículos de dimensões anormais (G54–G55).
- Q328–329: área/parque para riquixós (G56–G57).
- Q330–331: área/parque para autocarros de excursão (G58–G59).
- Q332–333: área/parque para veículos de alta tonelagem (G60–G61).
- Q334–341: áreas/parques para veículos de emergência, polícia, deficientes e corpo diplomático (G62–G69).
- Q342–343: paragem de autocarros em dias pares e de autocarros médios/mini-autocarros em dias ímpares (G70–G71).
- Q344–345: faixa reservada a veículos autorizados ao transporte de passageiros, lado esquerdo/direito (G72–G73).
- Q346–347: auto-estrada e via rápida (G74–G75).
- Q348–350: pré-sinalização de via sem saída à direita, estrada sem saída e pré-sinalização à esquerda (G76–G78; G77/G78 respeitados pela imagem).
- Q351–352: passagem de peões e passagem por qualquer dos lados (G79–G80).
- Q353–355: aproximação da saída da auto-estrada a 300 m, 200 m e 100 m (G81–G83).
- Q356–359: via de sentido único para a direita, para a esquerda, via de sentido único e fim da auto-estrada (G84–G87).

Os quatro distractores de cada pergunta foram revistos quanto a:
1. quatro opções distintas;
2. uma única alternativa correspondente à legenda da imagem;
3. distractores plausíveis, mas distinguíveis por tipo de sinal, veículo, posição, direcção ou função;
4. índice da resposta alinhado com o texto correcto.

A revisão usa o PDF de referência do projecto e as imagens existentes no repositório. Não constitui certificação jurídica independente pelo INATRO.

## Rectificação de integridade do banco — 2026-12-16

Na verificação do conteúdo efectivo da main, foram detectadas divergências entre alguns registos anteriores e o JSON publicado. Foram rectificadas:
- Q413: removido o marcador incompleto «a...m» e registada a indicação «Luís Cabral a 150 m a norte», com as quatro direcções como alternativas.
- Q417: categoria preenchida como «indicacao», em coerência com o Quadro VIII e com a sequência de sinais H.

A validação automática após estas correcções confirmou:
- 417 registos;
- 4 alternativas por pergunta;
- 4 alternativas distintas em cada pergunta;
- texto e índice da resposta correcta coerentes;
- todas as categorias preenchidas;
- 416 ficheiros de imagem presentes para 417 perguntas;
- única ausência de imagem: Q223 (l14.jpg).

A validação estrutural passou com uma única excepção de recurso: Q223 não tem caminho de imagem no JSON, porque o ficheiro original não está entre as 416 imagens extraídas. O PDF confirma a legenda L14, mas não substitui o recurso original do APK.

## Estado de recuperação da imagem Q223 — 2026-12-16

Foi confirmada a presença do APK original no repositório e a ausência de l14.jpg na pasta das 416 imagens. A transferência do APK binário pelo conector GitHub disponível foi recusada por exceder o limite de resposta do canal; não foi possível abrir o APK e extrair o recurso original nesta execução. Não foi criado nem integrado um recorte do PDF como substituto. A Q223 permanece bloqueada até ser possível extrair drawable/l14 do APK original.


## Revisão complementar dos distractores — Indicação — 2026-12-16

Na leitura directa do Quadro VIII (páginas 40–45), ficaram confirmadas as legendas:
- Q367/H7 — «Direcção de saída».
- Q374/H14 — «Direcção de saída do centro da Cidade».

Assim, estas duas respostas deixam de estar pendentes por dúvida semântica. Foram também melhoradas a formulação e a plausibilidade dos distractores nas Q361, Q385, Q387, Q389, Q395, Q397, Q400, Q410 e Q412, corrigindo expressões artificiais, grafia e alternativas que não eram pedagogicamente claras. A revisão integral dos distractores das restantes perguntas 360–417 continua em curso.
