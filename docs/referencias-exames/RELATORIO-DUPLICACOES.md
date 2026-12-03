# Relatório de auditoria de duplicações — ESTRADA-JB

**Data:** 03-12-2026  
**Âmbito:** 51 exames × 25 perguntas = 1.275 perguntas.  
**Evidência CI mais recente:** GitHub Actions `Validar exames`, run `47111948567`, SUCCESS. O run `47097536373` é a linha de base inicial.

## Resultado automatizado

- A comparação de perguntas completas (enunciado e quatro alternativas) não encontrou grupos de texto bruto integralmente iguais.
- O primeiro CI encontrou **182 pares/candidatos** para revisão humana; o CI mais recente reduziu a lista para **80 candidatos**. Muitos pertencem aos Exames 1–30, provenientes do APK de referência; vários têm similaridade normalizada de 1,000 e diferem apenas em pontuação, acentuação ou pequenas alterações de redacção.
- Depois das correcções de conteúdo nos Exames 31–51, o auditor encontrou **zero candidatos lexicais envolvendo os Exames 31–51**.
- Estes resultados não provam ausência de duplicações semânticas. Perguntas com redacção diferente podem avaliar exactamente a mesma competência; os 80 candidatos actuais não devem ser tratados automaticamente como duplicações confirmadas.

## Sobreposições revistas nos Exames 31–51

| Par anteriormente assinalado | Decisão após revisão |
|---|---|
| E31Q14 / E32Q17 | Distintas: sinalização temporária em zona de obras / prudência ao aproximar-se de intersecções |
| E32Q5 / E49Q14 | Distintas: saída pela via de desaceleração / proibição de marcha-atrás e inversão em auto-estrada |
| E4Q8 / E39Q18 | Distintas: cedência ao sair de parque / cedência de passagem dos velocípedes |
| E7Q7 / E32Q15 | Distintas: abrir corredor a veículo prioritário / precauções do veículo prioritário perante sinal vermelho |
| E8Q6 / E49Q2 | Distintas: limiar legal de álcool / decisão preventiva de não conduzir após consumir álcool |
| E10Q3 / E48Q2 | Distintas: sinalização de veículo avariado / excepção para reparação simples necessária à marcha |
| E16Q1 / E48Q9 | Distintas: visibilidade mínima do triângulo / orientação vertical do triângulo |
| E8Q13 / E35Q5 | Distintas: posicionamento para virar à esquerda / sinalização da mudança de direcção |
| E8Q20 / E31Q16 | Distintas: distância de segurança / velocidade em curva com piso molhado |
| E32Q9 / E39Q18 | Distintas: ordem de chegada em cruzamento com paragem obrigatória / cedência dos velocípedes |
| E32Q22 / E38Q16 | Distintas: travessia de peão fora de passagem marcada / peão a atravessar a via em que o condutor vai entrar |
| E33Q14 / E35Q5 | Distintas: posicionamento para virar à direita / sinalização da mudança de direcção |

As perguntas dos Exames 33 e 39 foram mantidas separadas quando pertenciam a competências diferentes; não foi alterado o Exame 33 reservado. Não foram alterados campos de imagem nem integrada sinalização nesta auditoria.

## Candidatos de maior confiança nos Exames 1–30

A auditoria continua a assinalar, entre outros, os seguintes grupos que exigem decisão:

- E9Q4, E12Q2, E27Q4 e E23Q19 — prevenção de acidentes; resolvido por competências diferenciadas.
- E10Q11, E23Q6 e E24Q13 — seguro obrigatório; resolvido por obrigação, comprovativo de apólice e cobertura.
- E12Q10 e E23Q23 — transporte de criança com menos de três anos; resolvido (regra geral vs airbag frontal activo).
- E12Q12 e E25Q21 — falso positivo: primeiros socorros perante pessoa inconsciente vs definição/reconhecimento de inconsciência.
- E13Q14 e E22Q5 — fadiga; resolvido (planeamento preventivo de pausas vs resposta à fadiga já sentida).
- E13Q23 e E23Q20 — transporte de criança de seis anos; resolvido (excepção limitada do banco dianteiro vs sistema de retenção adequado).
- E14Q11 e E24Q9 — sono; resolvido (efeito na atenção vs aptidão para conduzir).
- E14Q19 e E29Q1 — categoria B; resolvido (condições de reboque vs identificação dos automóveis ligeiros).
- E17Q16 e E25Q19 — gesto de paragem do operador de obras; duplicação confirmada, adiada para o fecho de sinais/imagens.
- E17Q17 e E23Q5 — limites de velocidade; resolvido (automóveis ligeiros 60/120 vs motociclos simples 50/90).
- E19Q3 e E24Q16 — tara/peso bruto; resolvido (tara = peso em vazio vs peso bruto = tara + carga transportável).
- E20Q19 e E23Q3 — falso positivo: E20Q19 define estacionamento; E23Q3 avalia o posicionamento do veículo ao estacionar.
- E22Q7 e E24Q14 — reboque na categoria B; resolvido (reboque até 750 kg vs condições quando excede 750 kg).
- E22Q23 e E27Q9 — airbag/cinto; resolvido (risco de utilização sem cinto vs função suplementar do airbag).
- E23Q7 e E25Q8 — fluido dos travões; resolvido (nível abaixo de MIN vs manutenção/substituição periódica).
- E26Q11 e E28Q9 — falso positivo: imagens/gestos do agente regulador diferentes.
- E29Q2 e E30Q5 — falso positivo: sinais de trânsito diferentes.

## Classificação manual e correcções confirmadas — 03-12-2026

A revisão manual dos três grupos com enunciado e quatro alternativas integralmente iguais confirmou duplicação real nos três pares. Foram diferenciadas as perguntas secundárias, mantendo a competência de segurança rodoviária e a rastreabilidade ao APK:

| Par | Decisão | Alteração |
|---|---|---|
| E10Q19 / E20Q1 | Duplicação real da pergunta sobre fumar durante a condução. | E20Q1 passou a apresentar a decisão segura perante a intenção de acender um cigarro: parar num local permitido e seguro antes de o fazer. |
| E18Q11 / E19Q25 | Duplicação real da pergunta sobre a actuação numa curva. | E19Q25 passou a avaliar a razão para adaptar a velocidade antes de uma curva com piso molhado: preservar aderência e controlo. |
| E19Q16 / E25Q6 | Duplicação real da pergunta sobre conduzir muito tempo sem descansar. | E25Q6 passou a avaliar a decisão perante sinais de fadiga: parar em local seguro e descansar. |

Os mapas E19, E20 e E25 foram actualizados com os novos enunciados e chaves. A revisão não alterou imagens nem integração de sinais.

**Correcção jurídica adicional:** E10Q18 tinha a resposta B («o condutor que chega primeiro»), incompatível com o art. 39.º, n.º 1, al. d), do Código da Estrada. A chave foi corrigida para C («o condutor que circula dentro da rotunda») e a explicação foi reescrita. O mapa do Exame 10 regista a correcção.

## Trabalho ainda necessário

1. Rever manualmente os 80 candidatos dos Exames 1–30 ainda sinalizados pelo CI, começando pelos pares com similaridade normalizada de 1,000; manter separado o falso positivo cruzado E12Q13/E48Q8.
2. Decidir quais são duplicações reais e quais são apenas perguntas sobre a mesma matéria com competências distintas.
3. Quando houver duplicação real, manter uma pergunta de referência e reformular a outra, preservando a origem APK e actualizando o mapa de rastreabilidade.
4. Não alterar integração de sinais/imagens nesta etapa; DADOS-079, DADOS-080 e DADOS-082 continuam adiadas para o final da Fase 2.

**Estado actualizado (CI run 47111948567):** restam 80 candidatos semânticos nos Exames 1–30; não há perguntas integralmente iguais. O único par cruzado E12Q13/E48Q8 foi classificado como falso positivo. A reconciliação manual continua em curso.


## Classificação manual — primeira passagem nos candidatos APK (03-12-2026)

Foram inspeccionados os 17 pares/grupos de maior confiança apresentados pelo relatório. Após revisão, 13 grupos foram classificados como duplicações reais (12 diferenciados por reformulação e 1 grupo de sinais adiado), 3 pares foram classificados como falsos positivos e 1 erro jurídico foi corrigido. A semelhança lexical foi confirmada comparando enunciado, alternativas, chave, explicação e, quando aplicável, imagem.

### Duplicações confirmadas

- **Prevenção de acidentes:** E9Q4, E12Q2, E27Q4 e E23Q19 — mesmo enunciado e mesma competência.
- **Seguro obrigatório de responsabilidade civil:** E10Q11, E23Q6 e E24Q13 — mesma obrigação e mesma resposta.
- **Transporte de criança com menos de 3 anos no banco dianteiro:** E12Q10 e E23Q23 — mesma regra.
- **Definição de inconsciência — falso positivo:** E12Q12 avalia o que fazer perante vítima inconsciente; E25Q21 avalia o conceito/estado de inconsciência. Não são a mesma competência.
- **Fadiga e sono na condução:** E13Q14 e E22Q5 — mesma competência.
- **Transporte de criança de 6 anos no banco dianteiro:** E13Q23 e E23Q20 — mesma regra.
- **Problemas de sono e aptidão para conduzir:** E14Q11 e E24Q9 — mesma competência.
- **Veículos abrangidos pela categoria B:** E14Q19 e E29Q1 — mesma definição.
- **Sinal de paragem dado por operador de obras:** E17Q16 e E25Q19 — mesmo cenário e gesto representado nas imagens.
- **Limites gerais de velocidade:** E17Q17 e E23Q5 — mesmo conteúdo e valores.
- **Definição de tara:** E19Q3 e E24Q16 — mesma definição.
- **Conjunto ligeiro com reboque na categoria B:** E22Q7 e E24Q14 — mesma regra.
- **Airbag sem cinto de segurança:** E22Q23 e E27Q9 — mesma advertência.
- **Verificação do nível do líquido dos travões:** E23Q7 e E25Q8 — mesma pergunta e competência.

### Falsos positivos e distinções

- **E26Q11 / E28Q9:** não são duplicações. As imagens mostram gestos diferentes do agente regulador e as respostas correspondem a movimentos distintos do trânsito.
- **E29Q2 / E30Q5:** não são duplicações. As imagens representam sinais diferentes: E51 (paragem e estacionamento proibidos) e estacionamento proibido, respectivamente.
- **E20Q19 / E23Q3:** tratavam do mesmo domínio, mas E23Q3 tinha uma chave juridicamente incorrecta e nenhuma alternativa correcta. Foi reformulada para avaliar o posicionamento do veículo ao estacionar dentro das localidades, mantendo a imagem de origem. A regra aplicável está no artigo 49.º, n.º 4; E20Q19 mantém a definição de estacionamento.

### Correcção executada

- **E23Q3:** substituída a pergunta de definição defeituosa por uma situação prática sobre estacionar junto ao limite esquerdo da faixa, paralelamente e no sentido da marcha (art. 49.º, n.º 4). A imagem original foi preservada; o mapa foi actualizado.
- **Cluster de prevenção de acidentes:** E9Q4 ficou como prevenção geral; E12Q2 passou a testar ultrapassagem segura (art. 43.º, n.º 4); E27Q4 passou a testar distância de segurança atrás de veículo pesado (art. 20.º, n.º 1); E23Q19 passou a testar como facilitar a ultrapassagem (art. 43.º, n.º 6). As quatro imagens originais foram preservadas e os mapas E9/E12/E23/E27 actualizados.

- **Cluster do seguro obrigatório:** E10Q11 ficou como pergunta canónica sobre a obrigação de segurar veículos a motor; E23Q6 passou a testar o comprovativo de apólice válida; E24Q13 passou a testar a cobertura de danos pessoais e materiais causados a terceiros. As três imagens originais foram preservadas; mapas E23/E24 actualizados (art. 157.º do Código da Estrada, Decreto n.º 47/2005 e informação do ISSM).

- **Clusters de transporte de crianças:** E12Q10 mantém a regra geral para crianças com menos de 3 anos no banco dianteiro; E23Q23 passou a testar especificamente o airbag frontal activo com cadeira virada para a retaguarda. E13Q23 mantém a regra de colocação de criança de 6 anos no banco dianteiro quando se verifica a excepção legal; E23Q20 passou a testar a obrigação de manter um sistema de retenção homologado e adequado. As quatro imagens originais foram preservadas; mapa E23 actualizado.

**Estado:** primeira passagem concluída para os 17 grupos de maior confiança. Após reclassificação, existem 13 grupos de duplicação real: 12 já diferenciados por reformulação e 1 grupo de sinais (E17Q16/E25Q19) adiado para o final da Fase 2. Três pares são falsos positivos e um erro jurídico (E23Q3) foi corrigido. Dos 182 candidatos iniciais, 106 continuam sinalizados pelo CI e aguardam classificação manual em DADOS-086; não são duplicações confirmadas.


## Revisão complementar — 03-12-2026 (CI 47111948567)

- **E13Q3 / E39Q19:** E13Q3 avalia a sinalização antecipada ao entrar numa estrada a partir de acesso particular (art. 23.º, n.º 1); E39Q19 mantém a cedência de passagem ao sair de parque/caminho particular (art. 39.º, n.º 1, al. a). Competências distintas.
- **E13Q14 / E22Q5:** E13Q14 avalia o planeamento preventivo de pausas; E22Q5 mantém a resposta quando a fadiga já se manifesta.
- **E13Q23 / E23Q20:** E13Q23 trata da excepção limitada de transporte de criança no banco dianteiro; E23Q20 avalia o sistema de retenção homologado e adequado. A Q23 está fundamentada na regra geral do banco traseiro e na excepção do art. 87.º, n.º 5, al. b), do Código da Estrada.
- **E14Q11 / E24Q9:** E14Q11 avalia o efeito dos problemas de sono na atenção; E24Q9 avalia a aptidão para conduzir.
- **E14Q19 / E29Q1:** E14Q19 avalia os limites de reboque com carta B (art. 127.º, n.º 1); E29Q1 identifica os automóveis ligeiros abrangidos pela categoria B.
- **E14Q9:** correcção de segurança para pressão directa sobre hemorragia externa intensa e pedido de ajuda, segundo orientações actuais de primeiros socorros.
- **E5Q23 / E32Q20:** E5Q23 avalia a verificação de aproximação de veículo ferroviário sem barreiras; E32Q20 avalia a obrigação de parar quando as barreiras estão atravessadas ou em movimento (art. 67.º, n.º 2).
- **E17Q17 / E23Q5 — distinção executada:** E17Q17 mantém os limites de automóveis ligeiros (60/120 km/h); E23Q5 passou a avaliar os limites dos motociclos simples (50/90 km/h), art. 33.º, n.º 1.
- **E23Q7 / E25Q8 — distinção executada:** E23Q7 passou a avaliar a resposta a nível do líquido de travões abaixo da marca MIN; E25Q8 mantém a manutenção e substituição periódica segundo o fabricante.
- **E19Q3 / E24Q16 — distinção executada:** E19Q3 mantém a definição de tara (peso do veículo em vazio); E24Q16 passou a avaliar o peso bruto (soma da tara e da carga transportável), glossário, al. x).
- **E22Q7 / E24Q14 — distinção executada:** E22Q7 avalia o limite de reboque até 750 kg; E24Q14 avalia a excepção acima de 750 kg, sujeita à tara do automóvel e ao limite de 3 500 kg do conjunto (art. 127.º, n.º 1).
- **E22Q23 / E27Q9 — distinção executada:** E22Q23 avalia o risco de usar airbag sem cinto; E27Q9 avalia a função suplementar do airbag em conjunto com o cinto.
- **E12Q12 / E25Q21 — falso positivo:** E12Q12 avalia os primeiros socorros perante pessoa inconsciente; E25Q21 avalia o reconhecimento/definição do estado de inconsciência. Não são a mesma pergunta.
- **E12Q13 / E48Q8 — falso positivo:** visibilidade do triângulo a 100 m vs distância mínima de colocação dos sinais de 30 m à frente e atrás (art. 91.º, n.os 2 e 3).
- **E17Q16 / E25Q19:** continuam pendentes de validação de sinais/gestos de operador de obras, adiados para o final da Fase 2; não alterar imagens agora.
- **E9Q15 / E17Q22:** diferenciadas; E9Q15 mantém a posição para virar à esquerda, E17Q22 avalia a cedência a peão em passagem assinalada.
- **E9Q16 / E30Q8:** diferenciadas; redução do campo visual/fadiga vs aumento da distância de travagem.
- **E9Q22 / E20Q5:** diferenciadas; manutenção dos sinais sonoros vs finalidade dos sinais sonoros (art. 27.º, n.º 1).
- **E11Q21 / E16Q6:** diferenciadas; intensidade do trânsito urbano vs atenção a peões, ciclistas e veículos a entrar/sair.
- **E14Q8 / E29Q25:** diferenciadas; lado de entrada/saída vs momento e segurança da abertura da porta.
- **E21Q19 / E23Q9:** diferenciadas; utilização de máximos no nevoeiro vs condução geral em nevoeiro.
- **E9Q2 / E29Q23:** diferenciadas; posicionamento ao estacionar vs prevenção de movimento involuntário do veículo.
- **E9Q11 / E20Q22:** diferenciadas; efeito do vento lateral vs reacção segura.
- **E18Q23 / E22Q14:** diferenciadas; cruzamento sem segurança vs cedência perante obstáculo.
- **E20Q8 / E22Q17:** diferenciadas; necessidade de ajustar o encosto vs posição correcta.
- **E19Q8 / E30Q17:** diferenciadas; execução da marcha-atrás vs locais onde é proibida.
- **E9Q5 / E29Q20:** diferenciadas; audição na recolha de informação vs cedência a veículo prioritário.
- **E18Q7 / E29Q17:** diferenciadas; protecção do local do acidente vs condições para movimentar uma vítima ferida.
- **E22Q10 / E30Q7:** diferenciadas; ajuste de braços/pernas vs postura do tronco apoiado no encosto.
- **E13Q12 / E21Q13:** diferenciadas; consequências do cinto mal colocado vs colocação correcta do cinto de três pontos.
- **E11Q6 / E24Q11:** diferenciadas; cedência a veículos em sentido contrário vs posicionamento do veículo para virar à direita (art. 45.º, n.º 1).
- **E11Q5 / E16Q5:** diferenciadas; equipamento obrigatório que o veículo deve transportar vs colete reflector que o condutor deve vestir antes de colocar o triângulo.
- **E15Q24 / E20Q18:** diferenciadas; limite de 60 km/h dentro das localidades vs limite de 100 km/h fora das localidades para automóveis ligeiros de passageiros com reboque.
- **E17Q3 / E21Q2:** diferenciadas; redução de velocidade por dificuldade na recolha de informação vs adaptação à faixa molhada.
- **E20Q10 / E26Q3:** diferenciadas; sanção por conduzir sem habilitação vs idade mínima de 18 anos para categoria B (art. 130.º, n.º 2, al. b).
- **E22Q7 / E30Q9:** diferenciadas; condições de reboque na categoria B vs características de peso/lotação do automóvel ligeiro (arts. 109.º e 127.º).
- **E24Q25 / E26Q18:** diferenciadas; proibição a menos de 5 m das passagens de peões (art. 50.º, n.º 1, al. d) vs proibição nos passeios e locais destinados a peões (art. 50.º, n.º 1, al. f).
- **E17Q17 / E20Q4 / E20Q20:** falsos positivos por categorias de veículos diferentes (ligeiros de passageiros/mistos, pesados de passageiros e ligeiros de mercadorias com reboque); não são a mesma regra.
- **CI Validar exames run 47111948567 — SUCCESS:** 80 candidatos semânticos permanecem para classificação manual nos Exames 1–30; não são 106 duplicações confirmadas. Não há perguntas integralmente iguais. O único par cruzado E12Q13/E48Q8 é falso positivo.
- Nenhuma imagem ou sinal foi alterado nesta revisão. A integração/redistribuição de sinais permanece adiada para o final da Fase 2.


## Reconciliação com o CI do HEAD bbcc5b5 — 03-12-2026

- O HEAD da branch é `bbcc5b5fb0535c5c62d05a96a95fb598eb6a4ffb`; o workflow `Validar exames` run `47112747125` terminou SUCCESS.
- Nesse run, o auditor leu 51 ficheiros e 1.275 perguntas, encontrou zero grupos com enunciado e quatro alternativas exactamente iguais e emitiu **71 pares candidatos** à revisão semântica. O único candidato que envolve os Exames 31–51 é E12Q13/E48Q8, já classificado como falso positivo por testar valores legais diferentes.
- **71 não significa 71 casos ainda por resolver.** A lista automática inclui pares já diferenciados ou classificados manualmente. A contagem de pendências reais deve ser obtida reconciliando os 71 pares actuais, um a um, com as decisões documentadas acima; não se deve manter a contagem antiga de 80 nem a contagem intermédia de 106 como se fossem actuais.
- A auditoria estrutural do mesmo run validou 51 ficheiros e 0 problemas. O auditor de estilo continua a produzir indicadores de triagem (referências normativas no texto, enunciados curtos e comprimento das alternativas); estes indicadores não substituem a leitura pedagógica e jurídica de cada pergunta.
- Não foram alteradas imagens nem sinais nesta reconciliação. DADOS-079, DADOS-080 e a validação visual de DADOS-082 continuam adiadas para o final da Fase 2.
