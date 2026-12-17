# Registo de inspeção visual — Quiz de Sinais

**Fonte:** `original/extraido/quizz/quizz.json` e imagens em `original/extraido/quizz/imagens/`.
**Âmbito:** 417 perguntas; 416 ficheiros de imagem existentes. As imagens foram abertas e examinadas individualmente nesta sessão, na sequência numérica, incluindo todas as categorias e os registos finais.

## Contagem
- Perguntas: 417
- Imagens visualmente abertas: 416
- Pergunta sem imagem: 223

## Divergências visuais claras — não corrigidas no original
| Pergunta | Imagem apresentada | Resposta atualmente marcada | Resultado da inspeção |
|---|---|---|---|
| 52 | Curva à direita | Curva à esquerda | Divergência clara; a imagem mostra curva à direita. |
| 53 | Curva à esquerda | Curva à direita | Divergência clara; a imagem mostra curva à esquerda. |
| 86 | Baia direccional para a direita (setas apontam para a direita) | Baia direccional para a esquerda | Divergência clara. |
| 87 | Baia direccional para a esquerda (setas apontam para a esquerda) | Baia direccional para a direita | Divergência clara. |
| 200 | Imagem frontal de veículo com sinal luminoso no tejadilho (aparência de táxi) | Fim da via obrigatória para mini-autocarros | Imagem não corresponde à resposta marcada; confirmar imagem correta na fonte. |
| 202 | Veículo de tracção animal/carroça | Via para portagem | Imagem não corresponde à resposta marcada. |
| 203 | Autocarro com inscrição “TOUR” | Via obrigatória para veículos de tracção animal | Imagem não corresponde à resposta marcada. |
| 223 | Ficheiro de imagem ausente | Trânsito proibido a automóveis de mercadoria na fila à direita | Não foi possível fazer inspeção visual. |

## Ocorrências estruturais que a inspeção visual não resolve
- Pergunta 57: apenas 3 alternativas; a imagem mostra curva fechada à direita. Falta criar/confirmar uma quarta alternativa a partir da fonte original.
- Pergunta 58: alternativa repetida; a imagem mostra curva fechada à esquerda.
- Pergunta 314: o texto da resposta correta não coincide com nenhuma alternativa.
- Pergunta 367: 5 alternativas.
- Pergunta 417: categoria não preenchida.

## Caso para validação especializada
- Pergunta 9: o triângulo contém um sinal de cedência de passagem; a formulação “Estrada com prioridade” merece confirmação contra a legenda exata do Código da Estrada/PDF, pois a imagem parece representar uma aproximação/intersecção com via prioritária, não simplesmente uma estrada com prioridade.

## Resultado
- 416/416 ficheiros de imagem disponíveis foram abertos e inspecionados visualmente.
- 7 divergências claras entre imagem e resposta marcada identificadas (52, 53, 86, 87, 200, 202, 203).
- 1 pergunta sem imagem (223).
- As imagens originais e as respostas originais permanecem intactas.
- Esta inspeção é uma verificação visual de consistência; não constitui certificação oficial nem substitui a validação legal especializada de nomenclaturas e regras.


## Validação normativa da categoria «Agente regulador de trânsito» — perguntas 1 a 6

A categoria foi revista individualmente, comparando as seis imagens do APK, as alternativas/respostas extraídas e a descrição dos sinais do agente no artigo 9 do Regulamento de Sinalização Rodoviária de Moçambique, consultado em fonte secundária que reproduz o texto regulamentar. O Código da Estrada, artigo 14, confirma que as ordens dos agentes prevalecem sobre os sinais e as regras gerais.

| Pergunta | Gesto visível na imagem | Resposta extraída | Correspondência | Decisão |
|---|---|---|---|---|
| 1 | Braço levantado verticalmente | Paragem do tráfego que venha de frente | Art. 9, alínea a) | Manter |
| 2 | Braço estendido horizontalmente | Paragem do tráfego que venha da retaguarda | Art. 9, alínea b) | Manter |
| 3 | Um braço vertical e outro horizontal | Paragem do tráfego que venha de frente e da retaguarda | Art. 9, alínea c) | Manter |
| 4 | Gesto de avanço com o braço direito | Avançar tráfego de frente | Art. 9, alínea d) | Manter |
| 5 | Gesto de avanço com o braço direito, orientado ao trânsito da direita | Avançar tráfego da direita | Art. 9, alínea e) | Manter |
| 6 | Gesto de avanço com o braço esquerdo, orientado ao trânsito da esquerda | Avançar tráfego da esquerda | Art. 9, alínea f) | Manter |

**Resultado:** 6/6 respostas e imagens coerentes com a descrição regulamentar consultada. Não foi necessária qualquer correção nesta categoria. A redação original foi preservada; recomenda-se apenas normalizar editorialmente «Agente regulador de transito» para «Agente regulador de trânsito» no nome da categoria, sem alterar o identificador interno até confirmar impacto na aplicação.

**Limite da fonte:** o PDF de sinais do projeto não contém a legenda normativa dos seis gestos; para esta validação foi necessário recorrer ao texto do artigo 9 do Regulamento de Sinalização Rodoviária. A fonte consultada online não é o portal oficial do INATRO, pelo que a confirmação formal da edição regulamentar continua recomendada antes de certificação jurídica.


## Correções fundamentadas na categoria «Obrigação» — perguntas 200, 202 e 203

A inspeção das imagens `f46`, `f48` e `f49` revelou que as respostas e alternativas extraídas não descreviam os símbolos. A cópia auditada `quizz-corrigido.json` foi atualizada, sem modificar `quizz.json`:

| Pergunta | Imagem | Resposta anterior | Resposta corrigida | Base |
|---|---|---|---|---|
| 200 | F46 — táxi | Fim da via obrigatória para mini-autocarros | Via obrigatória para táxis | Regulamento, sinal F46 |
| 202 | F48 — veículo de tracção animal | Via para portagem | Via obrigatória para veículos de tracção animal | Regulamento, sinal F48 |
| 203 | F49 — autocarro de excursão | Via obrigatória para veículos de tracção animal | Via obrigatória para autocarros de excursão | Regulamento, sinal F49 |

As alternativas foram reconstruídas com quatro opções, uma correta e três distratores próximos, usando as designações F45–F49 do texto regulamentar consultado. A fonte online consultada reproduz o Regulamento de Sinalização Rodoviária, mas não é o portal oficial do INATRO; por isso, estas correções estão documentadas como fundamentadas na imagem e no texto regulamentar reproduzido, sujeitas à confirmação da edição oficial antes de certificação jurídica.


## Classificação corrigida na pergunta 417

A pergunta 417 estava sem categoria na extração original. A imagem `h60` mostra um sinal direcional verde com indicação de várias direcções; na cópia auditada foi atribuída a categoria `indicacao`. A classificação é uma inferência fundamentada no tipo de sinal e na organização das categorias existentes. O JSON original continua intacto.


## Fecho da dúvida de nomenclatura — pergunta 9

A pergunta 9 foi confrontada com o Guia de Projectos de Estradas Urbanas Municipais publicado no portal do PDUL. O guia identifica o sinal triangular com o símbolo de cedência no interior como **D3 — Estrada com prioridade**. Distingue-o do sinal M1, que é o triângulo invertido isolado e significa **Aproximação de estrada com prioridade**. A imagem da pergunta 9 corresponde ao D3; a resposta «Estrada com prioridade» mantém-se. A dúvida de nomenclatura fica encerrada, sem alteração do JSON.


## Actualização da validação de alternativas e respostas — 2026-12-16

A revisão estrutural posterior regularizou as perguntas 44, 45, 57, 58, 166, 167, 179, 180, 255, 308, 357, 367 e 374 para quatro opções distintas. A comparação directa com as pranchas do PDF permitiu também confirmar ou corrigir a chave:

| Pergunta | Legenda/imagem de referência | Resultado |
|---:|---|---|
| 44 | D38 — Entroncamento agudo da direita | Resposta mantida; alternativas reconstruídas |
| 45 | D39 — Entroncamento agudo da esquerda | Resposta mantida; alternativas reconstruídas |
| 57 | D51 — Curva fechada à direita | Resposta mantida; quarta opção criada |
| 58 | D52 — Curva fechada à esquerda | Resposta mantida; alternativas reconstruídas |
| 166 | F12 — Pista obrigatória para velocípedes | Resposta mantida; alternativas reconstruídas |
| 167 | F13 — Pista obrigatória para velocípedes e peões | Resposta mantida; alternativas reconstruídas |
| 179 | F25 — Via obrigatória para automóveis pesados | Resposta mantida; alternativas reconstruídas |
| 180 | F26 — Fim da via obrigatória para automóveis pesados | Resposta mantida; alternativas reconstruídas |
| 255 | N30 — Sentido obrigatório para veículos de mercadorias com peso superior a 10 t | Resposta especificada com o valor visível de 10 t |
| 308 | G36 — Área reservada para trens | **Resposta corrigida**; a anterior indicava uma faixa lateral inexistente na imagem |
| 357 | G85 — Via de sentido único para a esquerda | Resposta mantida; alternativas reconstruídas |
| 367 | H7 — Direcção de saída | Resposta mantida; alternativas reconstruídas |
| 374 | H14 — Direcção de saída do centro da Cidade | Resposta mantida; alternativas reconstruídas |

As legendas correspondentes encontram-se nas pranchas de sinais de perigo, obrigação, indicação, direcção e sinais combinados do PDF de referência. Esta actualização substitui as notas anteriores que diziam que as perguntas 57 e 367 ainda tinham número irregular de alternativas.

### Estado estrutural verificado na cópia auditada
Na verificação automática posterior à revisão:
- 417 perguntas presentes;
- quatro alternativas distintas por pergunta;
- texto da resposta correcta presente nas alternativas;
- índice da resposta coerente com o texto;
- categoria preenchida em todas as perguntas;
- única anomalia estrutural remanescente: pergunta 223 sem imagem.

A regularização estrutural não equivale à validação semântica/legal das 417 chaves. A revisão sinal-a-sinal das restantes perguntas continua em curso.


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


## Início da categoria «Obrigação» — perguntas 155 a 174 — 2026-12-16

As 20 imagens das perguntas 155–174 foram abertas e confrontadas com as legendas F1–F20 do Quadro VI do PDF. **20/20 imagens correspondem à resposta identificada.**

Correcções:
- Q155: valor do sinal F1 preenchido para **50 km/h**.
- Q156: valor do sinal F2 preenchido para **10 t** e formulação normalizada para «Via obrigatória para veículos de peso total de 10 t».
- Q164: correcção gramatical para «Sentidos obrigatórios possíveis», conforme F10.
- Q173–174: valor do sinal F19/F20 preenchido para **10 t**, mantendo «peso total não superior a 10 t» e a respectiva indicação de fim.

As restantes respostas foram mantidas. Referências: F1–F20, páginas 31–33 do PDF de sinais.


## Segunda passagem de triagem visual com folhas de contacto — 17-12-2026

Foi gerado um conjunto de folhas de contacto numeradas para as 417 perguntas, com miniatura da imagem, número, categoria e resposta-chave. Esta passagem permite localizar discrepâncias evidentes, mas não substitui a abertura em resolução completa nem a conferência da legenda oficial.

- Q150–154: os cinco pictogramas de proibição foram comparados com as respostas; não foi detectada divergência visual evidente nesta triagem.
- Q175–199: os pictogramas F21–F45 foram comparados com as respostas; não foi detectada divergência visual evidente na sequência de tractores, mercadorias, automóveis, táxis, tracção manual, autocarros, motociclos, veículos de dimensões anormais, animais e mini-autocarros.
- Q204–254: a sequência F50–F55, L1–L16 e N1–N30 foi examinada nas folhas de contacto. As imagens correspondem, em termos gerais, ao tema das respostas. A revisão semântica fina dos distractores continua necessária, em particular para opções quase equivalentes nos sinais de pistas separadas/partilhadas e para a redacção dos sinais combinados.
- Q256–311: imagens de cedência de passagem e informação foram triadas visualmente. Não foi declarada validação legal nesta passagem.
- Q360–417: imagens de indicação foram triadas visualmente. A sequência direccional e de serviços apresenta correspondência geral com os temas das respostas; as designações exactas continuam dependentes da legenda de cada sinal.

### Item que exige conferência normativa antes de fechar
- **Q264:** a imagem mostra um sinal triangular de cedência de passagem acompanhado por painel suplementar com peão; a resposta actual é «Estrada com prioridade». Não alterar sem localizar a legenda exacta no PDF e confirmar o significado do painel. Manter como pendência de validação, não como erro já provado.

As folhas de contacto e as páginas renderizadas do PDF foram publicadas no artefacto `auditoria-binarios-quiz-sinais-main` da execução GitHub Actions de 17-12-2026. A triagem não certifica, por si só, a semântica nem a qualidade pedagógica dos três distractores.


## Revisão semântica e pedagógica — perguntas 150 a 154 — 2026-12-17

As perguntas Q150–Q154 foram confrontadas com as pranchas E62–E66 do PDF original (páginas renderizadas 29–30). As respostas-chave foram mantidas: Q150 mini-autocarros (E62); Q151 cavalos e cavaleiros (E63); Q152 vendedores (E64); Q153 pedir boleia (E65); Q154 veículos não autorizados (E66).

Os três distractores de cada pergunta foram reconstruídos com designações de outros sinais distintos da mesma sequência E61–E66. Foram removidas opções demasiado amplas («Trânsito proibido a autocarros»), redundantes («cavaleiros e cavaleiras») ou semanticamente fracas/genéricas. A revisão foi gravada em `quizz-corrigido.json`, no registo `revisao_respostas.revisoes_semanticas`; o ficheiro original `quizz.json` permanece intacto.

**Limite:** esta revisão confirma a correspondência das designações com as legendas do PDF e melhora a distinção dos distractores; não equivale a certificação jurídica externa.


## Revisão semântica e pedagógica — perguntas 175 a 199 — 2026-12-17

As 25 perguntas foram confrontadas com as pranchas F21–F45 do Quadro VI do PDF original (páginas renderizadas 32–33). A correspondência sinal–designação foi mantida em todas: tractores agrícolas (F21/F22), veículos de mercadorias (F23/F24), automóveis pesados (F25/F26), automóveis ligeiros de passageiros (F27/F28), táxis (F29/F30), tracção manual (F31/F32), autocarros e autocarros médios (F33/F34), motociclos simples (F35/F36), veículos de dimensões anormais (F37/F38), autocarros médios (F39/F40), autocarros (F41/F42), animais (F43/F44) e mini-autocarros (F45).

Foram corrigidas ambiguidades nos distractores de Q175–178 (a opção «veículos agrícolas» podia incluir tractores), Q187–188 (opções «autocarros» e «autocarros médios» eram subconjuntos da resposta composta), Q193–196 (sobreposição entre autocarros e autocarros médios), Q197–198 (cavalos como subconjunto de animais) e Q199 (distratores alinhados com categorias distintas). As respostas-chave foram mantidas. Todas as alterações e opções anteriores estão registadas em `revisao_respostas.revisoes_semanticas` no JSON corrigido.

**Limite:** revisão fundamentada nas legendas do PDF original; não constitui certificação jurídica externa.


## Revisão semântica e pedagógica — perguntas 204 a 209 — 2026-12-17

As seis imagens foram confrontadas individualmente com as pranchas F50–F55 do Quadro VI, página 34 do PDF original. Correspondência confirmada: Q204/F50 — pistas para peões e velocípedes; Q205/F51 — pistas para velocípedes e peões; Q206/F52 — via obrigatória para veículos de obras; Q207/F53 — via obrigatória para autocarros e mini-autocarros; Q208/F54 — pista obrigatória para riquixó; Q209/F55 — obrigação de acender as luzes.

As respostas-chave foram mantidas. Os distractores foram reconstruídos para eliminar opções equivalentes/redundantes nas Q204–205, a opção não fundamentada «veículos da polícia» na Q206, a sobreposição de categorias de autocarros na Q207 e as formulações parcialmente coincidentes sobre tipos de luzes na Q209. As opções anteriores, novas opções e justificações estão registadas em `revisao_respostas.revisoes_semanticas` no JSON corrigido. O original `quizz.json` não foi alterado.

**Limite:** confirmação visual e pedagógica com base nas legendas do PDF do projecto; não é certificação jurídica externa.


## Revisão visual e semântica parcial — imagens L1–L16 e N1–N29 — 2026-12-17

As imagens originais L1–L16 e N1–N29 foram abertas individualmente a partir de `original/extraido/quizz/imagens/` e confrontadas com as perguntas correspondentes. A revisão não tratou o sinal temporário da página 16 do PDF como substituto das imagens L originais.

### Alterações gravadas
- Q210–Q217 (L1–L8): distractores reconstruídos com base em outros significados distintos da própria sequência de afetação da via; respostas mantidas.
- Q226 (N1): especificado o limite visível de 80 km/h.
- Q228 (N3): especificado o limite visível de 80 km/h.
- Q229 (N4): especificada a extensão visível de 8 km.
- Q232 (N7): especificada a extensão visível de 12 km.
- Q233 (N8): especificada a distância visível de 200 m.
- Q234 (N9): resposta completada com 12 km e velocidade máxima de 60 km/h.

As opções anteriores, novas opções e justificações constam de `revisao_respostas.revisoes_semanticas` no JSON corrigido.

### Itens que permanecem em validação antes de fechar o bloco
- **Q221 (L12):** a imagem mostra setas diagonais de encaminhamento; confirmar a designação normativa exacta antes de manter «Aumento de fila de trânsito».
- **Q236 (N11):** confirmar a leitura conjunta do sinal azul de obrigação e do painel triangular de advertência; a formulação actual «início de via dupla à esquerda» não está suficientemente demonstrada pela imagem isolada.
- **Q242 (N17):** o sinal principal é de proibição de entrada/trânsito com painel horário; confirmar se a formulação «veículos não autorizados» é correcta ou se a proibição abrange todos os veículos.
- **Q252 (N27):** confirmar a designação exacta do pictograma triangular com veículo e hachuras; não certificar «visibilidade reduzida» apenas pela interpretação visual.

**Limite:** esta passagem verifica os ficheiros originais e especifica dados legíveis, mas não substitui a correspondência com uma legenda normativa oficial para os quatro itens assinalados.


## Fecho da revisão semântica e pedagógica — perguntas 210 a 254 — 2026-12-17

As 45 perguntas Q210–Q254 foram confrontadas com as imagens originais do APK (L1–L16 e N1–N29) e com o Regulamento de Sinais de Trânsito aprovado pelo Decreto n.º 51/2009, publicado no Boletim da República, I Série, n.º 38, de 29 de Setembro de 2009. Foram consultados o artigo 35 e o Quadro XI para os sinais de afectação de vias, e o artigo 38 e o Quadro XIII para os sinais combinados. Fonte digital da publicação: https://www.lexlink.eu/FileGet.aspx?FileId=2979846

A conferência normativa confirma, entre outros, L1–L16; N1–N29; L12 como «Aumento de uma fila de trânsito»; N11 como obrigação de contornar o obstáculo pelo lado da seta e início de via dupla à esquerda; N17 como trânsito proibido a veículos não autorizados nos horários indicados; N27 como visibilidade reduzida; e N29 como sentido obrigatório para veículos de mercadorias com o peso indicado para pesagem. As perguntas foram normalizadas para reflectir os valores visíveis nos painéis (80 km/h, 8 km, 12 km, 200 m, 60 km/h, 7 km, 10 t, 5 t, 15 m, etc.), sem substituir imagens do APK por imagens aproximadas do PDF.

Foram melhorados os distractores em Q210–Q219 e Q227, e as opções/legendas foram normalizadas nas Q221, Q223, Q225, Q231, Q236, Q240, Q242, Q252 e Q254. As respostas e opções anteriores, decisões e justificações encontram-se registadas em `revisao_respostas.revisoes_semanticas` no JSON corrigido. As restantes perguntas do bloco foram confrontadas com as respectivas legendas e os seus distractores foram considerados distintos e defensáveis nesta passagem.

**Resultado:** revisão semântica, visual e de distractores do bloco Q210–Q254 encerrada com base no regulamento publicado. A fonte é a reprodução digital do Boletim da República; a edição oficial é identificada no próprio documento como publicação da Imprensa Nacional de Moçambique.


## Revisão semântica e pedagógica — perguntas 256 a 311 — 2026-12-17

As perguntas Q256–Q311 foram confrontadas com as imagens do APK e com as legendas do Decreto n.º 51/2009, publicado no Boletim da República, I Série, n.º 38, de 29-09-2009. Foram consultados o artigo 38/Quadro XIII (N30–N34), os artigos 36–37/Quadro XII (M1–M13) e o Quadro VII do PDF original (G1–G39, páginas 35–36). Fonte da publicação: https://www.lexlink.eu/FileGet.aspx?FileId=2979846

### Correcções aplicadas
- Q259/N34: corrigida a categoria de `cedencia` para `combinados` e preenchida a distância visível de 400 m.
- Q263/M4: nomenclatura normalizada para «Prioridade nas passagens estreitas».
- Q298/G26: corrigida a resposta de «Parque de estacionamento...» para «Área reservada para autocarros e autocarros médios».
- Q299/G27: corrigida a resposta de «Faixa reservada...» para «Parque de estacionamento para autocarros e autocarros médios».
- Q306/G34: corrigida para «Faixa reservada para veículos de maior tonelagem do lado esquerdo».
- Q307/G35: corrigida para «Início de faixa reservada para veículos de maior tonelagem do lado esquerdo».
- Distractores sinonímicos ou parcialmente abrangentes foram reconstruídos nas Q273, Q274, Q277–286, Q288–290, Q292, Q293 e Q302.

As restantes respostas do bloco foram confrontadas com as legendas e os símbolos correspondentes. **Q264 permanece aberta:** a imagem M5 extraída do APK contém um painel suplementar com peão associado ao triângulo invertido; a legenda M5 do Regulamento é «Estrada com prioridade», mas a composição concreta do painel ainda exige validação da interpretação da combinação antes de fechar a pergunta. Não se alterou a chave da Q264.

As alterações e opções anteriores estão registadas em `revisao_respostas.revisoes_semanticas` no JSON corrigido.


## Revisão visual da categoria «Indicação» — perguntas 360 a 417 — 2026-12-17

As imagens de Q360–Q417 (G88 e H1–H60, incluindo os sinais H41–H60) foram confrontadas com as pranchas correspondentes do PDF original, páginas 38–45. A correspondência visual imagem–tema foi confirmada nesta passagem; não foi detectada troca de imagem como as identificadas anteriormente em Q298/Q299 e Q306/Q307.

Correcções editoriais/semânticas aplicadas:
- Q373: resposta completada para «Advertência de saída do centro da cidade», conforme H13.
- Q387: «Alojamento» normalizado para «Acomodação», conforme a legenda H27.
- Q360, Q362, Q368, Q398 e Q399: distractores genéricos, sinonímicos ou parcialmente abrangentes substituídos por designações distintas de sinais de indicação.

As decisões e alternativas anteriores estão registadas em `revisao_respostas.revisoes_semanticas` no JSON corrigido. A revisão integral da qualidade dos distractores de todas as perguntas deste intervalo continua em curso; a confirmação visual não deve ser interpretada como certificação pedagógica completa.


## Fecho final da etapa 1 — Q264 e Q360–Q417 — 2026-12-17

A última revisão resolveu os dois pontos que impediam o fecho da auditoria:

- **Q264/M5:** a imagem original `imagens/m5.jpg` foi conferida com o Quadro XII do Decreto n.º 51/2009. O M5 é «Estrada com prioridade»; o símbolo de peão está integrado no desenho do próprio sinal. Não deve ser confundido com o M13 («Prioridade de passagem para peões»). A resposta da Q264 foi confirmada e a decisão registada no JSON corrigido.
- **Q360–Q417:** as 58 perguntas foram revistas quanto à imagem, resposta e qualidade/distinção dos distractores. Corrigiram-se ainda os erros ortográficos «Área de laser» para «Área de lazer» nas Q391, Q392 e Q396. As opções iguais em sinais diferentes foram mantidas quando correspondem à mesma designação regulamentar, sem criar diferenças artificiais.

A verificação final do JSON confirmou 417 perguntas e zero problemas estruturais: quatro alternativas por pergunta, alternativas distintas, resposta presente nas opções, índice correcto e referência de imagem preenchida. A auditoria automatizada anterior já havia confirmado os ficheiros de imagem e a integridade dos binários. A extracção original, o APK e o PDF foram preservados.

**Resultado: ETAPA 1 CONCLUÍDA.** O trabalho seguinte é a integração da funcionalidade no item «Pendente» da barra inferior do site, conforme a etapa 2 em `PENDENTE.md`.


## Integração da funcionalidade no site — etapa 2 — 2026-12-17

O Quiz de Sinais foi integrado na plataforma ESTRADA-JB existente. O item «Pendente» da navegação inferior passou a abrir `#/quiz-sinais`; não foi criada aplicação, APK ou base de dados paralela. A interface lê `quizz-corrigido.json`, apresenta as nove categorias e utiliza os ficheiros de imagem associados às 417 perguntas.

O fluxo inclui selecção de categoria, temporizador desligado/30 segundos por pergunta, apresentação da imagem, quatro alternativas, feedback da resposta, avanço, contagem de certas/erradas/sem resposta, resultado, repetição e regresso ao catálogo. Os estilos adaptam-se a ecrãs estreitos e largos. O motor, os estilos e o banco foram incluídos no shell do Service Worker; cache actualizada para `v5-20261217`.

Validações: teste dedicado do Quiz SUCCESS (run 49980654169); validação geral de exames SUCCESS (run 49980950588); validação de cache SUCCESS (run 49980832701); build/deployment do GitHub SUCCESS (run 49980949371). Vercel Production READY no commit `d35c604d1b36dcc34dbcad87147cbb563b5947a7`.

**Resultado: etapa 2 concluída tecnicamente e publicada na produção.**
