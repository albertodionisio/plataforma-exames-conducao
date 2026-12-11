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


## Reconciliação manual da auditoria executada na main — 09-12-2026

### Base actual e validade do CI

- Workflow Validar exames, run 48280447606, branch main, HEAD 941048c62451d0414ebdcd5967a211589bc90aa1, conclusão SUCCESS.
- A execução leu 51 ficheiros e 1.275 perguntas; encontrou zero perguntas com enunciado e quatro alternativas exactamente iguais.
- O auditor emitiu 71 candidatos na lista principal. Destes, 70 pares pertencem exclusivamente aos Exames 1–30, âmbito da DADOS-086; o par E33Q4/E39Q18 pertence aos Exames 31–51 e fica fora desta reserva. A lista secundária assinalou ainda seis pares adicionais que cruzam Exames 1–30 com 31–51; ficam para reconciliação na tarefa correspondente, sem os misturar na contagem da DADOS-086.
- O run anterior 47112747125 foi executado na branch feat/firebase-full-migration; a referência válida para o estado actual é agora o run 48280447606 da main.

### Resultado da classificação dos 70 candidatos da DADOS-086

A comparação foi feita entre enunciado, alternativas, chave, explicação, tema e imagem disponível. A semelhança lexical, por si só, não foi usada como prova.

**Duplicações confirmadas — 36 pares agrupados em 28 grupos:**

1. **CORRIGIDO (09-12-2026):** E14Q4 mantém a regra obrigatória dentro das localidades durante a noite (art. 27.º, n.º 2); E9Q24 passou a testar a substituição fora das localidades quando há insuficiência de visibilidade (art. 27.º, n.º 1); E19Q13 passou a testar a substituição em condições meteorológicas/ambientais de luminosidade insuficiente (art. 26.º, n.º 1). Chaves e imagens originais preservadas.
2. **CORRIGIDO (09-12-2026):** E21Q4 ficou como pergunta canónica sobre a proibição de ultrapassagem em cruzamentos/entroncamentos; a chave foi corrigida de C para A, conforme art. 22.º, n.º 4. E27Q10 foi reformulada para avaliar a passagem prudente perante luz verde, com chave B, conforme arts. 14.º, n.º 2, al. b), e 22.º, n.º 3. Imagens originais preservadas.
3. **CORRIGIDO (09-12-2026):** E17Q11 mantém-se como canónica sobre moderação da velocidade dentro das localidades, especialmente em vias marginadas por edificações; E26Q24 foi reformulada para avaliar o uso excepcional dos sinais sonoros em zonas reguladas por agentes (art. 24.º, n.º 4). Imagens originais preservadas.
4. **CORRIGIDO (09-12-2026):** E17Q9 mantém-se sobre estacionamento nocturno; E27Q5 foi reformulada para distinguir paragem/detenção temporária, em que as luzes de cruzamento podem ser usadas nas condições do art. 61.º, n.º 1, al. b). Imagens originais preservadas.
5. E3Q24 / E22Q16 / E30Q16 — prevalência das ordens do agente sobre sinais luminosos de qualquer cor.
6. E19Q2 / E20Q16 — sinal A19 de congestionamento; mesmo significado e mesma imagem oficial.
7. E13Q4 / E29Q22 — sinal A69, cancela motorizada à direita.
8. E18Q3 / E19Q17 — sinal E37, restrição de peso por eixo múltiplo superior a 10 t.
9. E14Q16 / E26Q22 — mesma imagem e significado de baia direccional para a direita.
10. E16Q2 / E19Q11 — mesma fotografia/gesto do agente e mesma resposta (avançar o tráfego que vem da esquerda).
11. E15Q10 / E17Q15 / E20Q2 — forma segura/legal de efectuar carga e descarga na via pública.
12. E11Q11 / E23Q17 — inversão do sentido de marcha sem prejudicar o trânsito.
13. E17Q10 / E21Q8 — efeitos comuns da fadiga ao volante.
14. E3Q20 / E19Q8 — execução da marcha-atrás.
15. E18Q16 / E23Q1 — classificação do sinal triangular A1 como sinal temporário de perigo.
16. E22Q15 / E27Q17 — mesma imagem de linha branca dupla e mesma regra de circulação.
17. E6Q17 / E21Q23 / E27Q22 — conduta perante feridos graves quando o condutor não sabe prestar auxílio.
18. E19Q9 / E26Q16 — comportamento perante uma fila da esquerda que circula mais rapidamente.
19. E3Q16 / E30Q4 — utilização das luzes de cruzamento durante a noite perante outros veículos.
20. E18Q18 / E24Q6 — utilização das luzes de perigo perante obstáculo imprevisto que obriga a reduzir subitamente a velocidade.
21. E3Q11 / E22Q7 — condução de automóvel ligeiro com reboque usando carta da categoria B, dentro do limite de 750 kg.
22. E15Q15 / E30Q24 — transporte de bebé ao colo/nos braços com o veículo em circulação.
23. E14Q1 / E27Q13 — mesma situação ilustrada e mesma resposta sobre berma baixa à direita.
24. E16Q10 / E27Q15 — mesma imagem de cruzamento com os mesmos dois veículos e mesma prioridade.

Os grupos acima representam confirmações de duplicação, não alterações já efectuadas aos exames. A reformulação de cada pergunta secundária exige consulta da origem APK e actualização do respectivo mapa, preservando a rastreabilidade e a ordem original das alternativas.

**Distinções/falsos positivos confirmados — 34 pares:**

- E26Q11/E28Q9; E26Q11/E29Q16; E28Q9/E29Q16; E16Q2/E27Q7; E19Q11/E27Q7; E26Q11/E27Q7; E27Q7/E28Q9; E16Q2/E29Q16; E23Q16/E29Q16; E23Q16/E27Q7; E27Q7/E29Q16 — gestos e direcções de circulação diferentes do agente regulador; as imagens foram comparadas. A única duplicação visual deste conjunto é E16Q2/E19Q11, já classificada acima.
- E9Q21/E11Q13 — sinais diferentes: proibição de inversão do sentido de marcha vs proibição de mudança de direcção.
- E29Q2/E30Q5 — sinais diferentes: paragem e estacionamento proibidos vs estacionamento proibido.
- E17Q17/E20Q4/E20Q20; E9Q8/E20Q4; E9Q8/E20Q20; E9Q14/E20Q4; E9Q14/E20Q20; E9Q8/E17Q17; E9Q14/E17Q17 — limites de velocidade de categorias diferentes (motociclo com carro, ciclomotor/quadriciclo, ligeiro de passageiros, pesado de passageiros e ligeiro de mercadorias com reboque).
- E21Q21/E29Q15 — ligar o indicador antes de iniciar a manobra vs desligá-lo depois de mudar de via.
- E26Q14/E27Q12/E24Q22 — sinais oficiais distintos (reserva de caça J28, reserva florestal J17 e hospital J80).
- E22Q2/E28Q8 — sinais G62 e G63 diferentes: área reservada para veículos de emergência vs parque de estacionamento para veículos de emergência.
- E26Q20/E27Q17 e E22Q15/E26Q20 — marcações rodoviárias/imagens diferentes; E26Q20 mostra uma linha simples, ao passo que E22Q15/E27Q17 partilham a imagem da linha dupla.
- E15Q24/E18Q8 — limites para automóveis ligeiros sem reboque dentro das localidades vs ligeiros com reboque fora das localidades.
- E11Q18/E13Q24 e E13Q24/E20Q12 — classes de veículos e/ou contexto de circulação diferentes (ciclomotores/quadriciclos vs motociclos; dentro vs fora das localidades).
- E24Q25/E27Q16 — proibição de parar/estacionar junto a passagem de peões vs imobilização para protestar/interromper o trânsito.
- E1Q23/E18Q8 — pesado de passageiros vs ligeiro com reboque.
- E25Q13/E26Q3 — idade mínima da categoria B vs subcategoria A1.

**Pares adicionais confirmados após consulta directa da origem APK e comparação visual/legal:**

- **E14Q24 / E20Q17 — duplicação confirmada no APK:** os dois registos têm a mesma pergunta sobre risco de acidentes entre jovens. E14Q24 assinala correctamente «Sim, normalmente fazem uma avaliação incorrecta dos riscos»; E20Q17 conserva no APK a alternativa contraditória «Não, normalmente fazem uma avaliação incorrecta dos riscos». A duplicação está classificada; a correcção da alternativa/chave de E20Q17 fica obrigatória antes da publicação final.
- **E20Q24 / E28Q25 — duplicação confirmada por competência legal:** ambas testam o n.º 3 do artigo 49.º do Código da Estrada. E20Q24 apresenta a regra completa, incluindo a posição junto à margem esquerda quando não é possível sair da faixa; E28Q25 apresenta apenas a primeira parte («fora das faixas de rodagem»). E20Q24 fica como referência mais completa. Fonte oficial INATRO: Código da Estrada, artigo 49.º, n.º 3.
- **E1Q21 / E14Q12 — duplicação confirmada após comparação visual:** as imagens correspondem ao mesmo sinal de proibição de trânsito a peões, animais e veículos não automóveis; as alternativas e a resposta correcta testam o mesmo significado.
- **E1Q4 / E9Q25 — duplicação confirmada após comparação visual:** ambos apresentam o sinal G11 de estacionamento reservado a automóveis ligeiros; as alternativas e a resposta correcta são equivalentes.

### Próxima acção

A lista principal da DADOS-086 foi reconciliada em 70 pares: 36 pares de duplicação agrupados em 28 grupos e 34 distinções/falsos positivos; não restam pares sem classificação. A primeira correcção de conteúdo foi executada no grupo E9Q24/E14Q4/E19Q13, com uma pergunta canónica e duas perguntas secundárias diferenciadas por cenários legais distintos. Permanecem 24 grupos por corrigir. A duplicação E20Q24/E28Q25 foi conferida com o artigo 49.º, n.º 3, do Código da Estrada (fonte oficial INATRO: https://www.inatro.gov.mz/wp-content/uploads/2020/06/CODIGO-DA-ESTRADA-REPUBLICA%C3%87%C3%83O.pdf). A revisão de imagens/sinais permanece sem redistribuição ou alteração nesta etapa.


## Correcção executada — grupo 1 (09-12-2026)

- **Grupo:** E9Q24 / E14Q4 / E19Q13.
- **Canónica:** E14Q4 — substituição obrigatória dentro das localidades durante a noite (art. 27.º, n.º 2).
- **E9Q24:** reformulada para a substituição fora das localidades com insuficiência de visibilidade, por alternância de máximos/médios sem encandeamento (art. 27.º, n.º 1).
- **E19Q13:** reformulada para condições meteorológicas/ambientais de luminosidade insuficiente, com uso intermitente dos faróis sem encandeamento (art. 26.º, n.º 1).
- As posições das respostas correctas (A, B e C) foram mantidas, assim como as imagens originais. Os três mapas de rastreabilidade foram actualizados. Não houve alteração de sinais nem redistribuição de imagens.
- Fonte: Código da Estrada publicado pelo INATRO, artigos 26.º e 27.º: https://www.inatro.gov.mz/wp-content/uploads/2020/06/CODIGO-DA-ESTRADA-REPUBLICA%C3%87%C3%83O.pdf.


## Correcção executada — grupo 2 (09-12-2026)

- **Grupo:** E21Q4 / E27Q10.
- **Canónica:** E21Q4 mantém o cenário de ultrapassagem no cruzamento. A resposta foi corrigida para «Não» (A), porque o artigo 22.º, n.º 4, proíbe ultrapassagens nos cruzamentos e entroncamentos; a luz verde não derroga essa regra.
- **E27Q10:** reformulada para avaliar a conduta prudente perante a luz verde, com resposta B. Base legal: artigos 14.º, n.º 2, alínea b), e 22.º, n.º 3.
- As imagens originais foram preservadas. Não houve alteração de ficheiros de imagem nem redistribuição de sinais.
- Fonte oficial: Código da Estrada publicado pelo INATRO: https://www.inatro.gov.mz/wp-content/uploads/2020/06/CODIGO-DA-ESTRADA-REPUBLICA%C3%87%C3%83O.pdf.


## Correcção executada — grupo 3 (09-12-2026)

- **Grupo:** E17Q11 / E26Q24.
- **Canónica:** E17Q11 mantém a pergunta sobre moderar a velocidade dentro das localidades, especialmente nas vias marginadas por edificações; chave B e imagem original preservadas.
- **E26Q24:** reformulada para testar a prevalência das ordens dos agentes reguladores do trânsito sobre sinais e regras gerais; chave A. Base legal: artigo 14.º, n.º 3, do Código da Estrada.
- A fotografia original de E26Q24 foi preservada. Não houve alteração de ficheiros de imagem ou redistribuição de sinais.
- Fonte oficial: Código da Estrada publicado pelo INATRO: https://www.inatro.gov.mz/wp-content/uploads/2020/06/CODIGO-DA-ESTRADA-REPUBLICA%C3%87%C3%83O.pdf.


## Correcção executada — grupo 4 (09-12-2026)

- **Grupo:** E17Q9 / E27Q5.
- **Canónica:** E17Q9 mantém a pergunta sobre deixar as luzes de cruzamento acesas com o veículo estacionado durante a noite; chave B e imagem original preservadas.
- **E27Q5:** reformulada para a situação juridicamente distinta de paragem/detenção temporária durante a noite, em local com iluminação que permita visibilidade não inferior a 100 m, usando luzes de cruzamento desde que não causem incómodo; chave A. Base legal: artigo 61.º, n.º 1, alínea b).
- As duas imagens originais foram preservadas. Não houve alteração de ficheiros de imagem nem redistribuição de sinais.
- Fonte oficial: Código da Estrada publicado pelo INATRO: https://www.inatro.gov.mz/wp-content/uploads/2020/06/CODIGO-DA-ESTRADA-REPUBLICA%C3%87%C3%83O.pdf.


## Correcções e decisão adicional — 09-12-2026

- **E20Q17:** corrigida a contradição da alternativa C. O enunciado pergunta se os jovens têm maior probabilidade de sofrer acidentes; a alternativa passou de «Não, normalmente fazem uma avaliação incorrecta dos riscos» para «Sim, normalmente fazem uma avaliação incorrecta dos riscos». A chave C foi preservada, pois já apontava para esta alternativa. A pergunta continua duplicada em relação à E14Q24 e o grupo permanece por diferenciar; a correcção elimina apenas a contradição lógica.
- **Grupo 5 — E3Q24 / E22Q16 / E30Q16:** não foram alteradas as perguntas nesta passagem. As três testam a mesma regra do artigo 14.º, n.º 3. Mudar apenas a cor do semáforo ou parafrasear o enunciado não cria uma competência distinta. Para evitar uma diferenciação artificial, o grupo fica pendente de confronto visual dos três ficheiros APK e de eventual cenário original que permita avaliar uma aplicação realmente distinta. As imagens permanecem intactas.
- Fonte legal consultada: Código da Estrada publicado pelo INATRO, artigo 14.º, n.º 3 — as ordens dos agentes prevalecem sobre as prescrições dos sinais e as regras de trânsito.


## Actualização operacional — grupos 5 e 6 (09-12-2026)

### Grupo 5 — E3Q24 / E22Q16 / E30Q16: mantido pendente

- Foram abertas e comparadas as três imagens actualmente associadas às perguntas. Todas representam a mesma situação de um agente regulador a orientar veículos numa intersecção, com diferenças de enquadramento/qualidade, sem evidência suficiente para atribuir a cada imagem um gesto ou uma instrução distinta.
- As três perguntas continuam a avaliar a prevalência das ordens do agente sobre os sinais luminosos. Uma simples paráfrase ou troca da cor do semáforo não criaria uma competência diferente.
- O grupo fica pendente para a revisão final dos sinais/imagens. Não foram alterados os enunciados, alternativas, respostas ou imagens.

### Grupo 6 — E19Q2 / E19Q20 / E20Q16: CORRIGIDO

- **Canónica — E19Q2:** mantém a identificação do significado do sinal A19 (congestionamento de tráfego), com chave B.
- **E20Q16:** reformulada para avaliar a reacção segura ao aproximar-se de um troço assinalado com A19: reduzir a velocidade e preparar-se para abrandar ou parar. Nova chave C. Fundamentação: artigo 29.º, n.º 1, que manda regular a velocidade considerando, entre outros factores, a intensidade do trânsito.
- **E19Q20:** reformulada para avaliar a distância de segurança em fila congestionada: manter espaço suficiente para evitar colisão se o veículo da frente parar ou reduzir subitamente. Nova chave A. Fundamentação: artigo 20.º, n.º 1.
- As imagens e os caminhos de imagem existentes foram preservados. Os mapas dos Exames 19 e 20 registam as chaves originais do APK e as novas chaves ESTRADA.
- A comparação visual do ficheiro de origem de E19Q20 revelou uma terceira pergunta sobre o mesmo sinal A19, não incluída no par inicial do auditor. Esta descoberta acrescenta duas comparações manuais ao conjunto dos 70 candidatos automatizados: o conjunto expandido passa a 72 relações de pares, com 38 relações de duplicação agrupadas em 28 grupos e 34 distinções/falsos positivos. A contagem de 70 refere-se exclusivamente à lista automatizada original.

**Estado após esta actualização:** cinco grupos corrigidos; 23 grupos por corrigir ou justificar, incluindo o grupo 5 pendente de decisão visual e o par E14Q24/E20Q17 ainda por diferenciar. E20Q17 já não tem a contradição textual, mas continua duplicado em competência com E14Q24. Nenhuma imagem ou sinal foi alterado.


## Validação técnica e pedagógica do lote — 09-12-2026

- Validar exames — SUCCESS: run [48299394570](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48299394570), commit 351eadae233700885e46976e4cbc8dcb34e96701. Foram verificados 51 ficheiros e 1.275 perguntas; zero perguntas com enunciado e quatro alternativas exactamente iguais. Sintaxe, validador oficial, auditoria de estilo, fluxo dos exames, assinaturas, cache, distribuição, documentos e verificação de imagens passaram.
- Auditoria de duplicações: 64 candidatos semânticos na lista actual; 57 nos Exames 1–30 e 7 envolvendo os Exames 31–51. Os 57 candidatos de DADOS-086 correspondem a decisões já registadas; não surgiu par sem classificação. O grupo E3Q24/E22Q16/E30Q16 continua sinalizado e pendente. O grupo A19 E19Q2/E19Q20/E20Q16 deixou de surgir como candidato após a reformulação.
- Imagens: 142 imagens de sinais e 756 referências verificadas; nenhuma imagem de sinal cortada ou em falta.
- Firebase/emuladores — SUCCESS: run [48299394610](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48299394610). Passaram os testes de configuração, ePay sem chamadas externas, sincronização, autenticação por telefone, registo/verificação/recuperação de email no Authentication Emulator e regras Firestore. Os registos PERMISSION_DENIED correspondem aos testes negativos esperados de bloqueio de escritas não autorizadas.
- Vercel: deployment Production dpl_Bp1Sck4vQrnmK7y2AHR3SQDhiXMu ficou READY para o mesmo commit.
- Aviso de dependências temporárias: a instalação usada apenas no workflow dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas). Nenhum ficheiro de dependências do projecto foi alterado.
- Conclusão delimitada: a etapa 4 está validada para este lote. A DADOS-086 permanece EM CURSO, com 23 grupos por corrigir ou justificar.


## Actualização operacional — grupo 7 (09-12-2026)

### Grupo 7 — E13Q4 / E29Q22: CORRIGIDO

- A comparação das extracções APK confirmou o mesmo enunciado («O que indica o sinal?»), a mesma resposta correcta — cancela motorizada à direita — e o mesmo sinal A69 nas duas imagens.
- **Canónica — E13Q4:** mantém a identificação do significado do sinal A69, com chave A e imagem original APK preservada. A correspondência visual com o sinal oficial foi confirmada; a qualidade/resolução da imagem fica para o fecho de sinais.
- **E29Q22:** reformulada para avaliar a conduta perante o sinal: aproximar-se com prudência, reduzir a velocidade e preparar-se para parar se a cancela estiver fechada ou em movimento. Nova chave C.
- A imagem oficial A69 já usada em E29Q22 foi preservada; não houve substituição, redistribuição ou edição de sinais. Os mapas dos Exames 13 e 29 foram actualizados.
- **Estado:** seis grupos corrigidos; 22 grupos por corrigir ou justificar. A validação CI deste novo lote ainda tem de ser executada antes de declarar a etapa 4 novamente validada.


## Validação técnica e pedagógica após o grupo 7 — 09-12-2026

- **Validar exames — SUCCESS:** run [48300073034](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48300073034), commit b338721c6f9c59163a371b142003fdc483a8f193. Foram verificados 51 ficheiros/1.275 perguntas; zero perguntas com enunciado e quatro alternativas exactamente iguais. Sintaxe, redistribuição, fluxo, assinaturas, validador, estilo, auditoria de duplicações, barra inferior, PDFs e verificação de imagens passaram.
- **Auditoria actual:** 63 candidatos semânticos, 56 nos Exames 1–30 e 7 envolvendo os Exames 31–51. Os 56 pares do âmbito DADOS-086 estão abrangidos pelas decisões manuais existentes; não surgiu par sem classificação. Os grupos 6 (A19) e 7 (A69) deixaram de surgir como candidatos; o grupo E3Q24/E22Q16/E30Q16 permanece sinalizado.
- **Imagens:** 142 imagens de sinais e 756 referências verificadas, sem cortes ou ausências.
- **Firebase/emuladores — SUCCESS:** run [48300072952](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48300072952). Passaram configuração Firebase, ePay sem chamadas externas, sincronização, validação de email, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED correspondem aos testes negativos esperados.
- **Vercel Production:** deployment dpl_CYUQyaP93Sg3DgXiAp3NPsy5YjSd READY para o commit b338721c6f9c59163a371b142003fdc483a8f193.
- **Aviso de dependências temporárias:** a instalação usada apenas no workflow dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas). Nenhum ficheiro de dependências do projecto foi alterado.
- **Conclusão delimitada:** a etapa 4 está validada para o lote do grupo 7. A DADOS-086 permanece EM CURSO, com 22 grupos por corrigir ou justificar.


## Actualização operacional — grupo 8 (09-12-2026)

### Grupo 8 — E18Q3 / E19Q17: CORRIGIDO

- As duas perguntas tinham o mesmo enunciado de identificação e a mesma resposta sobre o sinal E37; as imagens APK mostram o mesmo sinal de 10 t sobre o conjunto de rodas/eixos e o mesmo cenário de ponte. As imagens e o sinal oficial foram preservados.
- **Canónica — E18Q3:** mantém a identificação do sinal E37: proibição a veículos cujo peso por eixo múltiplo seja superior a 10 t, com chave B.
- **E19Q17:** reformulada para testar a aplicação da restrição, distinguindo o peso bruto total do veículo do peso transmitido pelo conjunto de eixos múltiplos. No cenário apresentado, o peso bruto total é 18 t, mas o conjunto de eixos múltiplos transmite 9 t; a restrição do E37 não se aplica apenas por o peso bruto total exceder 10 t. Nova chave B.
- Fundamentação: artigo 57.º do Código da Estrada (pesos e dimensões sujeitos aos limites regulamentares) e definição de «eixos múltiplos» no Anexo I, alínea g), do Decreto 44/2017. O regulamento define eixos múltiplos como conjunto de eixos próximos cuja resultante dos pesos é descarregada no centro do grupo de rodas.
- Mapas dos Exames 18 e 19 actualizados; imagens preservadas, sem redistribuição.
- **Estado:** sete grupos corrigidos; 21 grupos por corrigir ou justificar. A validação CI deste novo lote ainda está pendente.


## Validação técnica e pedagógica após o grupo 8 — 09-12-2026

- **Validar exames — SUCCESS:** run [48300620374](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48300620374), commit 70e2e56a97c64a14bc3e391d0245b1f19937e280. Foram verificados 51 ficheiros/1.275 perguntas; zero perguntas com enunciado e quatro alternativas exactamente iguais. Sintaxe, redistribuição, fluxo, assinaturas, validador, estilo, auditoria de duplicações, barra inferior, PDFs e verificação de imagens passaram.
- **Auditoria actual:** 62 candidatos semânticos, 55 nos Exames 1–30 e 7 envolvendo os Exames 31–51. Os 55 pares do âmbito DADOS-086 estão abrangidos pelas decisões manuais existentes; não surgiu par sem classificação. Os grupos 6 (A19), 7 (A69) e 8 (E37) deixaram de surgir como candidatos; o grupo E3Q24/E22Q16/E30Q16 permanece sinalizado.
- **Imagens:** 142 imagens de sinais e 756 referências verificadas, sem cortes ou ausências.
- **Firebase/emuladores — SUCCESS:** run [48300620501](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48300620501). Passaram configuração Firebase, ePay sem chamadas externas, sincronização, validação de email, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED correspondem aos testes negativos esperados.
- **Vercel Production:** deployment dpl_28uuqjJYzdrEZin5SdzmvgqiRbLi READY para o commit 70e2e56a97c64a14bc3e391d0245b1f19937e280.
- **Aviso de dependências temporárias:** a instalação usada apenas no workflow dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas). Nenhum ficheiro de dependências do projecto foi alterado.
- **Conclusão delimitada:** a etapa 4 está validada para o lote do grupo 8. A DADOS-086 permanece EM CURSO, com 21 grupos por corrigir ou justificar.


## Actualização operacional — grupo 9 (09-12-2026)

### Grupo 9 — E14Q16 / E26Q22: CORRIGIDO

- As extracções APK confirmam o mesmo enunciado de identificação, a mesma resposta correcta — baia indicadora de direcção à direita — e imagens da mesma situação rodoviária, com o mesmo sinal complementar junto ao obstáculo.
- **Canónica — E14Q16:** mantém a identificação da baia indicadora de direcção à direita. A imagem original foi preservada; a correspondência exacta do código oficial e a qualidade visual continuam para o fecho dos sinais.
- **E26Q22:** reformulada para avaliar a aplicação da indicação: perante o obstáculo assinalado, o condutor deve passar pelo lado direito, seguindo a orientação da baia. Nova chave B.
- A imagem APK de E26Q22 foi preservada. Mapas dos Exames 14 e 26 actualizados; não houve edição ou redistribuição de sinais.
- **Estado:** oito grupos corrigidos; 20 grupos por corrigir ou justificar. A validação CI deste novo lote ainda está pendente.


## Validação técnica e pedagógica após o grupo 9 — 09-12-2026

- **Validar exames — SUCCESS:** run [48301112992](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48301112992), commit 2a077e2fd5268cbe62c891bc2b13fe44f7d7e474. Foram verificados 51 ficheiros/1.275 perguntas; zero perguntas com enunciado e quatro alternativas exactamente iguais. Sintaxe, redistribuição, fluxo, assinaturas, validador, estilo, auditoria de duplicações, barra inferior, PDFs e verificação de imagens passaram.
- **Auditoria actual:** 61 candidatos semânticos, 54 nos Exames 1–30 e 7 envolvendo os Exames 31–51. Os 54 pares do âmbito DADOS-086 estão abrangidos pelas decisões manuais existentes; não surgiu par sem classificação. Os grupos 6 (A19), 7 (A69), 8 (E37) e 9 (baia direccional) deixaram de surgir como candidatos; o grupo E3Q24/E22Q16/E30Q16 permanece sinalizado.
- **Imagens:** 142 imagens de sinais e 756 referências verificadas, sem cortes ou ausências.
- **Firebase/emuladores — SUCCESS:** run [48301112902](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48301112902). Passaram configuração Firebase, ePay sem chamadas externas, sincronização, validação de email, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED correspondem aos testes negativos esperados.
- **Vercel Production:** deployment dpl_6KQ55PYaDdkfbsDLA713fgsZ88Rv READY para o commit 2a077e2fd5268cbe62c891bc2b13fe44f7d7e474.
- **Aviso de dependências temporárias:** a instalação usada apenas no workflow dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas). Nenhum ficheiro de dependências do projecto foi alterado.
- **Conclusão delimitada:** a etapa 4 está validada para o lote do grupo 9. A DADOS-086 permanece EM CURSO, com 20 grupos por corrigir ou justificar.


## Actualização operacional — grupos 10 e 11 (09-12-2026)

### Grupo 10 — E16Q2 / E19Q11: mantido pendente

- A comparação das extracções APK e das imagens confirma o mesmo enunciado, a mesma resposta — avançar o tráfego que vem da esquerda — e a mesma fotografia do agente a regular o trânsito.
- O gesto é essencial para determinar a ordem. Uma paráfrase ou uma pergunta sobre a mesma orientação não criaria uma competência diferente; não foi encontrada uma segunda instrução visual independente que permita separar as perguntas com segurança.
- O grupo fica pendente para revisão específica dos gestos na fase final de sinais/imagens. Não foram alterados os enunciados, alternativas, respostas ou imagens.

### Grupo 11 — E15Q10 / E17Q15 / E20Q2: CORRIGIDO

- **Canónica — E15Q10:** mantém a regra sobre o local/lado pelo qual se deve efectuar a carga e descarga: pela retaguarda ou pelo lado da margem da faixa junto da qual o veículo está parado/estacionado (art. 56.º, n.º 1).
- **E17Q15:** reformulada para avaliar o posicionamento do veículo durante a operação: no sentido do fluxo, paralelo ao bordo da faixa e junto ao lancil, salvo excepção devidamente sinalizada (art. 56.º, n.º 4). Nova chave B.
- **E20Q2:** reformulada para avaliar a condição de segurança anterior à operação: o veículo tem de estar completamente parado antes de iniciar carga ou descarga (art. 54.º, n.º 1). Nova chave B.
- As três imagens originais foram preservadas. Mapas dos Exames 15, 17 e 20 actualizados; não houve edição ou redistribuição de imagens.
- **Estado:** nove grupos corrigidos; 19 grupos por corrigir ou justificar. A validação CI deste novo lote ainda está pendente.


## Validação técnica e pedagógica após o grupo 11 — 09-12-2026

- **Validar exames — SUCCESS:** run [48302155034](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48302155034), commit 71d16baa4fbdde1019d5f5d85c466e36a353e1cf. Foram verificados 51 ficheiros/1.275 perguntas; zero perguntas com enunciado e quatro alternativas exactamente iguais. Sintaxe, redistribuição, fluxo, assinaturas, validador, estilo, auditoria de duplicações, barra inferior, PDFs e verificação de imagens passaram.
- **Auditoria actual:** 58 candidatos semânticos, 51 nos Exames 1–30 e 7 envolvendo os Exames 31–51. Os 51 candidatos do âmbito DADOS-086 estão abrangidos pelas decisões manuais existentes; não surgiu par sem classificação. O grupo 10 (E16Q2/E19Q11) continua sinalizado; o grupo 11 (E15Q10/E17Q15/E20Q2) deixou de surgir como candidato.
- **Imagens:** 142 imagens de sinais e 756 referências verificadas, sem cortes ou ausências.
- **Firebase/emuladores — SUCCESS:** run [48302154976](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48302154976). Passaram configuração Firebase, ePay sem chamadas externas, sincronização, validação de email, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED correspondem aos testes negativos esperados.
- **Vercel Production:** deployment dpl_6SjNtJLevamPHmn4i6w6eWGDHWH4 READY para o commit 71d16baa4fbdde1019d5f5d85c466e36a353e1cf.
- **Aviso de dependências temporárias:** a instalação usada apenas no workflow dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas). Nenhum ficheiro de dependências do projecto foi alterado.
- **Conclusão delimitada:** a etapa 4 está validada para o lote do grupo 11. A DADOS-086 permanece EM CURSO, com nove grupos corrigidos e 19 grupos por corrigir ou justificar.


## Validação técnica e pedagógica após o grupo 12 — 09-12-2026

- **Validar exames — SUCCESS:** run [48302793610](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48302793610), commit ba717a6d1ab0687998d72a1d198bd4f2ed755a23. Foram verificados 51 ficheiros/1.275 perguntas; zero perguntas com enunciado e quatro alternativas exactamente iguais. Sintaxe, redistribuição, fluxo, assinaturas, validador, estilo, auditoria de duplicações, barra inferior, PDFs e verificação de imagens passaram.
- **Auditoria actual:** 57 candidatos semânticos, 50 nos Exames 1–30 e 7 envolvendo os Exames 31–51. Os 50 pares do âmbito DADOS-086 estão abrangidos pelas decisões manuais existentes; não surgiu par sem classificação. O grupo 10 (E16Q2/E19Q11) continua sinalizado; o grupo 12 (E11Q11/E23Q17) deixou de surgir como candidato.
- **Imagens:** 142 imagens de sinais e 756 referências verificadas, sem cortes ou ausências.
- **Firebase/emuladores — SUCCESS:** run [48302793775](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48302793775). Passaram configuração Firebase, ePay sem chamadas externas, sincronização, validação de email, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED correspondem aos testes negativos esperados.
- **Vercel Production:** deployment dpl_87U4h4T8D5jgw1ko7hgUhFrf8WA3 READY para o commit ba717a6d1ab0687998d72a1d198bd4f2ed755a23.
- **Aviso de dependências temporárias:** a instalação usada apenas no workflow dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas). Nenhum ficheiro de dependências do projecto foi alterado.
- **Conclusão delimitada:** a etapa 4 está validada para o lote do grupo 12. A DADOS-086 permanece EM CURSO, com dez grupos corrigidos e 18 grupos por corrigir ou justificar.


## Validação técnica e pedagógica após o grupo 13 — 09-12-2026

- **Validar exames — SUCCESS:** run [48303303292](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48303303292), commit c2910b5f2b40c29ba4e93fee5cd3bd34c59ae931. Foram verificados 51 ficheiros/1.275 perguntas; zero perguntas com enunciado e quatro alternativas exactamente iguais. Sintaxe, redistribuição, fluxo, assinaturas, validador, estilo, auditoria de duplicações, barra inferior, PDFs e verificação de imagens passaram.
- **Auditoria actual:** 56 candidatos semânticos, 49 nos Exames 1–30 e 7 envolvendo os Exames 31–51. Os 49 pares do âmbito DADOS-086 estão abrangidos pelas decisões manuais existentes; não surgiu par sem classificação. O grupo 10 (E16Q2/E19Q11) continua sinalizado; o grupo 13 (E17Q10/E21Q8) deixou de surgir como candidato.
- **Imagens:** 142 imagens de sinais e 756 referências verificadas, sem cortes ou ausências.
- **Firebase/emuladores — SUCCESS:** run [48303303334](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48303303334). Passaram configuração Firebase, ePay sem chamadas externas, sincronização, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED correspondem aos testes negativos esperados.
- **Vercel Production:** deployment dpl_GVN5S5G7fUr6nspML99EeE3hdXem READY para o commit c2910b5f2b40c29ba4e93fee5cd3bd34c59ae931.
- **Aviso de dependências temporárias:** a instalação usada apenas no workflow dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas). Nenhum ficheiro de dependências do projecto foi alterado.
- **Conclusão delimitada:** a etapa 4 está validada para o lote do grupo 13. A DADOS-086 permanece EM CURSO, com onze grupos corrigidos e 17 grupos por corrigir ou justificar.


## Validação técnica e pedagógica após o grupo 14 — 09-12-2026

- **Validar exames — SUCCESS:** run [48303783360](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48303783360), commit 2ded1f447375346ed1a9f731e5a9a6993c83289d. Foram verificados 51 ficheiros/1.275 perguntas; zero perguntas com enunciado e quatro alternativas exactamente iguais. Sintaxe, redistribuição, fluxo, assinaturas, validador, estilo, auditoria de duplicações, barra inferior, PDFs e verificação de imagens passaram.
- **Auditoria actual:** 55 candidatos semânticos, 48 nos Exames 1–30 e 7 envolvendo os Exames 31–51. Os 48 pares do âmbito DADOS-086 estão abrangidos pelas decisões manuais existentes; não surgiu par sem classificação. O grupo 10 (E16Q2/E19Q11) continua sinalizado; o grupo 14 (E3Q20/E19Q8) deixou de surgir como candidato.
- **Imagens:** 142 imagens de sinais e 756 referências verificadas, sem cortes ou ausências.
- **Firebase/emuladores — SUCCESS:** run [48303783201](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48303783201). Passaram configuração Firebase, ePay sem chamadas externas, sincronização, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED correspondem aos testes negativos esperados.
- **Vercel Production:** deployment dpl_E9M4PUuqrBxtG7zoJw9GTGyyvGn1 READY para o commit 2ded1f447375346ed1a9f731e5a9a6993c83289d.
- **Aviso de dependências temporárias:** a instalação usada apenas no workflow dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas). Nenhum ficheiro de dependências do projecto foi alterado.
- **Conclusão delimitada:** a etapa 4 está validada para o lote do grupo 14. A DADOS-086 permanece EM CURSO, com doze grupos corrigidos e 16 grupos por corrigir ou justificar.


## Validação técnica e pedagógica após o grupo 15 — 09-12-2026

- **Validar exames — SUCCESS:** run [48304219668](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48304219668), commit f595ce27fd98191cd4cbe3f39f270fdbc4500e44. Foram verificados 51 ficheiros/1.275 perguntas; zero perguntas com enunciado e quatro alternativas exactamente iguais. Sintaxe, redistribuição, fluxo, assinaturas, validador, estilo, auditoria de duplicações, barra inferior, PDFs e verificação de imagens passaram.
- **Auditoria actual:** 54 candidatos semânticos, 47 nos Exames 1–30 e 7 envolvendo os Exames 31–51. Os 47 pares do âmbito DADOS-086 estão abrangidos pelas decisões manuais existentes; não surgiu par sem classificação. O grupo 10 (E16Q2/E19Q11) continua sinalizado; o grupo 15 (E18Q16/E23Q1) deixou de surgir como candidato.
- **Imagens:** 142 imagens de sinais e 756 referências verificadas, sem cortes ou ausências.
- **Firebase/emuladores — SUCCESS:** run [48304219545](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48304219545). Passaram configuração Firebase, ePay sem chamadas externas, sincronização, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED correspondem aos testes negativos esperados.
- **Vercel Production:** deployment dpl_qCXEqjTtwXTVSLkh8UsRVhQpPmsg READY para o commit f595ce27fd98191cd4cbe3f39f270fdbc4500e44.
- **Aviso de dependências temporárias:** a instalação usada apenas no workflow dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas). Nenhum ficheiro de dependências do projecto foi alterado.
- **Conclusão delimitada:** a etapa 4 está validada para o lote do grupo 15. A DADOS-086 permanece EM CURSO, com treze grupos corrigidos e 15 grupos por corrigir ou justificar.


## Grupo 10 — E16Q2 / E19Q11: DUPLICAÇÃO CONFIRMADA, MANTIDA PENDENTE

- A comparação visual confirma que os dois ficheiros mostram a mesma fotografia/cena, com o mesmo agente e gesto. As dimensões são praticamente idênticas e a extracção APK confirma o mesmo enunciado-base e a mesma instrução correcta: avançar o trânsito que vem da esquerda.
- E16Q2 tem chave C; E19Q11 tem chave B, mas ambas apontam para o mesmo conteúdo correcto.
- A regra de sinais dos agentes descreve o avanço do trânsito da esquerda pelo braço esquerdo levantado, com movimento do antebraço da esquerda para a direita e palma voltada para a direita (art. 9.º, alínea f), conforme transcrição disponível em CodEst).
- **Decisão:** não alterar pergunta, resposta, explicação ou imagem neste lote. Não existe ainda uma segunda competência pedagógica suficientemente distinta, demonstrável apenas com esta mesma fotografia, que justifique reformular uma das perguntas sem inventar conteúdo. Fica registado como duplicação confirmada não resolvida, a aguardar decisão editorial (retirar uma ocorrência ou substituir por questão distinta com suporte visual/legal adequado).
- Mapas dos Exames 16 e 19 actualizados; imagens preservadas.
- Estado actualizado após reconciliação do histórico da main: treze grupos corrigidos; 15 grupos por corrigir ou justificar. Os grupos 10, 16 e 17 permanecem pendentes.


## Grupo 16 — E22Q15 / E27Q17: DUPLICAÇÃO CONFIRMADA, MANTIDA PENDENTE

- As extracções APK confirmam o mesmo enunciado («Que deve fazer o condutor perante a marca rodoviária de cor branca?»), as mesmas três alternativas preenchidas e a mesma resposta C. A quarta alternativa estava vazia no APK em ambos os exames e foi completada na plataforma.
- A comparação visual confirma a mesma situação rodoviária, com a mesma linha branca dupla. As imagens diferem apenas em recorte/escala e não sustentam uma competência distinta.
- **Decisão:** não reformular por paráfrase nem alterar as imagens. O grupo fica pendente de decisão editorial: retirar uma ocorrência ou substituí-la por uma pergunta legalmente distinta, com imagem adequada.
- Mapas dos Exames 22 e 27 actualizados. Treze grupos corrigidos; 15 permanecem por corrigir ou justificar.


## Grupo 17 — E6Q17 / E21Q23 / E27Q22: CORRIGIDO

- **E6Q17:** reformulada para avaliar a protecção e sinalização do local do acidente como primeira preocupação antes do auxílio directo, prevenindo um segundo acidente.
- **E21Q23 e E27Q22:** mantêm-se focadas na conduta perante feridos graves quando o condutor não sabe prestar auxílio, incluindo evitar movimentá-los e chamar assistência.
- A distinção é pedagógica e operacional: proteger o cenário e alertar o trânsito é diferente de decidir como agir perante as vítimas. A imagem original de E6Q17 foi preservada; não foram alteradas as imagens de E21/E27.
- Mapa E6 actualizado. A revisão não acrescenta distâncias legais nem atribui ao Código uma sequência que não foi verificada.


## Grupo 18 — E19Q9 / E26Q16: DUPLICAÇÃO CONFIRMADA, MANTIDA PENDENTE

- As extracções APK confirmam o mesmo enunciado e a mesma resposta correcta: manter-se na fila de trânsito em que o condutor já se encontra, apesar de a fila da esquerda circular mais rapidamente. A comparação visual confirma a mesma situação rodoviária e a mesma composição; as diferenças são de recorte/escala.
- **Decisão:** não reformular por paráfrase nem alterar as imagens. O grupo fica pendente de decisão editorial: retirar uma ocorrência ou substituí-la por pergunta com competência distinta e imagem adequada.
- Mapas E19 e E26 actualizados. Treze grupos corrigidos; 15 permanecem por corrigir ou justificar.


## Grupo 19 — E3Q16 / E30Q4: DUPLICAÇÃO CONFIRMADA, MANTIDA PENDENTE

- As extracções APK confirmam que ambas avaliam a utilização das luzes de cruzamento durante a noite, incluindo o cruzamento com outros veículos e a circulação a menos de 100 m do veículo da frente. A imagem de E3Q16 e E30Q4 é a mesma estrada nocturna, com diferenças apenas de recorte/escala.
- E3Q16 está mais desenvolvida, mas não representa uma competência distinta. A imagem não sustenta uma segunda situação concreta sem inventar contexto.
- **Decisão:** não reformular por paráfrase nem alterar as imagens. O grupo fica pendente de decisão editorial. O artigo 61.º, n.º 1, alínea b), do Código da Estrada é a referência legal da regra; a diferenciação deve avaliar uma condição distinta comprovável e não apenas dividir a mesma regra em frases.
- Mapa do Exame 30 actualizado. Treze grupos corrigidos; 15 permanecem por corrigir ou justificar.


## Grupo 20 — E18Q18 / E24Q6: DUPLICAÇÃO CONFIRMADA, MANTIDA PENDENTE

- As extracções APK confirmam a mesma situação: perante obstáculo imprevisto que obriga a reduzir subitamente a velocidade, ligar as luzes de perigo. As imagens mostram a mesma via, o mesmo sinal de perigo e o mesmo tráfego, com diferenças apenas de recorte/escala.
- Ambas avaliam a mesma regra do artigo 63.º, n.º 2, do Código da Estrada. Não existe base visual suficiente para criar uma segunda competência sem inventar contexto.
- **Decisão:** não reformular por paráfrase nem alterar as imagens. O grupo fica pendente de decisão editorial. Mapas E18 e E24 actualizados. Treze grupos corrigidos; 15 permanecem por corrigir ou justificar.


## Grupo 21 — E3Q11 / E22Q7: CORRIGIDO

- **Canónica — E22Q7:** mantém a regra-base de que a categoria B permite conduzir automóvel ligeiro com reboque de peso bruto até 750 kg.
- **E3Q11:** reformulada para avaliar o caso de reboque com peso bruto superior a 750 kg. A categoria B só permite esse conjunto quando o peso bruto do reboque não é superior à tara do automóvel e a soma dos pesos brutos do automóvel e do reboque não excede 3 500 kg. Nova chave A.
- Fundamentação: artigo 127.º, n.º 1, do Código da Estrada, confirmado no PDF oficial do INATRO. Imagens preservadas.
- Catorze grupos corrigidos; 14 permanecem por corrigir ou justificar. A validação CI deste lote está pendente.


## Grupo 22 — E15Q15 / E30Q24: DUPLICAÇÃO CONFIRMADA, MANTIDA PENDENTE

- As extracções APK confirmam a mesma pergunta sobre transportar um bebé nos braços durante a circulação e a mesma resposta correcta: não, deve ser usado um dispositivo de retenção adequado ao tamanho/peso.
- As imagens mostram a mesma cena de viaturas na via, com diferenças apenas de recorte/escala; não mostram o bebé nem um sistema de retenção. Assim, não sustentam uma segunda competência distinta sobre instalação ou utilização de cadeirinhas.
- **Decisão:** não reformular por paráfrase nem alterar as imagens. O grupo fica pendente de decisão editorial. Mapa do Exame 30 actualizado. Catorze grupos corrigidos; 14 permanecem por corrigir ou justificar.


## Grupo 23 — E14Q1 / E27Q13: CORRIGIDO

- **Canónica — E14Q1:** mantém a identificação do sinal A59, «Berma baixa à direita». A correspondência foi confirmada no Regulamento de Sinais de Trânsito, aprovado pelo Decreto n.º 51/2009; o quadro dos sinais de perigo identifica expressamente A59 como «Berma baixa à direita».
- **E27Q13:** reformulada para avaliar a aplicação prática do aviso: manter uma trajectória segura dentro da faixa de rodagem e ajustar a velocidade às condições do troço. A resposta é uma orientação pedagógica de condução defensiva, não uma prescrição autónoma expressa no texto do sinal.
- Imagem original de E27Q13 preservada. Mapas E14 e E27 actualizados; não foram alterados outros sinais.
- Fonte de confirmação: [Regulamento de Sinais de Trânsito — Decreto n.º 51/2009](https://www.lexlink.eu/FileGet.aspx?FileId=2979846), quadro IV, sinal A59. Consulta de apoio: [CodEst — Sinais de Trânsito de Moçambique](https://codest.co.mz/st.php).


## Grupo 24 — E16Q10 / E27Q15: DUPLICAÇÃO CONFIRMADA, MANTIDA PENDENTE

- As extracções APK confirmam a mesma situação de prioridade de passagem entre os veículos vermelho e amarelo e a mesma resposta correcta: o veículo amarelo. As imagens mostram o mesmo cruzamento e a mesma posição relativa dos veículos; diferem apenas em recorte/escala.
- **Decisão:** não reformular por paráfrase nem alterar as imagens. O grupo fica pendente de decisão editorial: retirar uma ocorrência ou substituí-la por questão com uma situação de prioridade diferente e imagem correspondente.
- Mapas E16 e E27 actualizados. Catorze grupos corrigidos; 14 permanecem por corrigir ou justificar.


## Grupo 25 — E14Q24 / E20Q17: DUPLICAÇÃO CONFIRMADA, AINDA NÃO DIFERENCIADA

- As extracções APK apresentam a mesma pergunta sobre a maior probabilidade de acidentes rodoviários entre jovens, a mesma resposta substantiva (avaliação incorrecta dos riscos) e a mesma fotografia de um jovem ao volante.
- A contradição original de E20Q17 já foi corrigida: a alternativa C passou de «Não» para «Sim, normalmente fazem uma avaliação incorrecta dos riscos», mantendo a chave C. Isso corrigiu a inconsistência, mas não tornou a pergunta diferente de E14Q24.
- **Decisão:** manter o par pendente até haver uma competência distinta sustentada por outra situação/imagem ou decisão editorial para retirar uma ocorrência. Não reformular apenas por paráfrase.
- Mapas E14 e E20 actualizados. Catorze grupos corrigidos; 14 permanecem por corrigir ou justificar.


## Grupo 26 — E1Q21 / E14Q12: CORRIGIDO

- **Canónica — E1Q21:** mantém a identificação do significado do sinal E47: trânsito proibido a peões, animais e veículos não automóveis.
- **E14Q12:** reformulada para avaliar a aplicação da proibição a um automóvel ligeiro. A resposta correcta é que a proibição não se aplica ao automóvel, pois este não pertence às categorias indicadas pelo sinal. Nova chave B.
- Imagem de E14Q12 preservada; mapas E1 e E14 actualizados. A correspondência exacta do código oficial continua para o fecho de sinais.
- Quinze grupos corrigidos; 13 permanecem por corrigir ou justificar. A validação CI deste lote está pendente.


## Grupo 27 — E1Q4 / E9Q25: CORRIGIDO

- **Canónica — E1Q4:** mantém a identificação do sinal G11, área reservada a automóveis ligeiros.
- **E9Q25:** reformulada para avaliar a aplicação da reserva a um veículo pesado de mercadorias. A resposta correcta é que não pode estacionar nessa área, por não pertencer à categoria indicada pelo sinal. Nova chave B.
- Imagem original de E9Q25 preservada. Mapas E1 e E9 actualizados.
- Dezasseis grupos corrigidos; 12 permanecem por corrigir ou justificar. A validação CI deste lote está pendente.


## Grupo 28 — E20Q24 / E28Q25: CORRIGIDO

- **Canónica — E20Q24:** mantém a regra completa do artigo 49.º, n.º 3, do Código da Estrada, com a formulação das alternativas limpa de repetições acidentais.
- **E28Q25:** reformulada para avaliar especificamente a condição subsidiária: quando não é possível parar/estacionar fora da faixa de rodagem, o veículo deve ficar o mais próximo possível da margem esquerda, paralelamente a esta e no sentido da marcha. Nova chave B.
- Imagens preservadas; mapas E20 e E28 actualizados.
- Dezassete grupos corrigidos; 11 permanecem por corrigir ou justificar. A validação CI deste lote está pendente.


## Validação técnica e pedagógica após o grupo 28 — 09-12-2026

- **Validar exames — SUCCESS:** [run 48307265090](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48307265090), commit 1bf97e5cffcaa1cf75f491b0a5bd23dc17831379.
- **Validar integração Firebase — SUCCESS:** [run 48307265137](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48307265137).
- **GitHub Pages build/deployment — SUCCESS:** [run 48307262816](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48307262816).
- Foram verificados 51 exames e 1.275 perguntas; zero perguntas com enunciado e quatro alternativas exactamente iguais. O auditor emitiu 50 candidatos semânticos: 43 nos Exames 1–30, todos abrangidos pelas decisões manuais, e 7 envolvendo os Exames 31–51, fora da reserva DADOS-086.
- Foram verificadas 142 imagens de sinais e 756 referências, sem cortes ou imagens em falta. Passaram sintaxe, cache por UID, distribuição, assinaturas, fluxo completo, auditoria pedagógica, barra inferior e PDFs.
- **Estado:** etapa 4 validada para o lote até ao grupo 28. DADOS-086 continua EM CURSO: 17 grupos corrigidos; 11 por corrigir ou justificar.


## DADOS-086 — correcção do grupo 23 e validação pendente (2026-12-10)

- E14Q1 permanece como identificação canónica do sinal A59 — berma baixa à direita.
- E27Q13 passou a avaliar a aplicação prática do aviso, mantendo a imagem original. A formulação distingue a orientação de condução defensiva de uma prescrição legal expressa no regulamento.
- O grupo 23 fica CORRIGIDO. Estado actualizado: 18 grupos corrigidos; 10 por resolver/decidir (5, 10, 16, 17, 18, 19, 20, 22, 24 e 25).
- A validação automática deste commit ainda não foi executada/concluída.


## DADOS-086 — correcção do grupo 17 (2026-12-10)

- E6Q17 diferencia-se como pergunta sobre protecção/sinalização do local do acidente; E21Q23 e E27Q22 continuam a avaliar a conduta perante feridos graves.
- Imagem original de E6Q17 preservada. O grupo 17 passa a CORRIGIDO.
- Estado global após os grupos 23 e 17: 19 grupos corrigidos; 9 por resolver/decidir (5, 10, 16, 18, 19, 20, 22, 24 e 25).
- A validação automática do conteúdo alterado depende do CI do commit mais recente.


## Validação posterior — grupos 17 e 23 (11-12-2026)

- As alterações dos grupos 17 e 23 já presentes na main foram abrangidas pelo CI `Validar exames` run [48728849226](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48728849226) SUCCESS. Passaram também o auditor de duplicações, auditoria pedagógica, fluxo completo, cache por UID, redistribuição global e verificação das imagens.
- Estado actual da reserva DADOS-086, reconciliado em 10/12: 19 grupos corrigidos; 9 grupos ainda aguardam resolução/decisão editorial (5, 10, 16, 18, 19, 20, 22, 24 e 25). Não alterar imagens nem inventar competências para os diferenciar.

- Confirmação adicional em 11/12: `Validar exames` run [48729765627](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48729765627) SUCCESS, com auditor de duplicações, auditoria pedagógica, validação dos 51 exames/1.275 perguntas, fluxo completo e imagens aprovados.


## DADOS-086 — correcção dos grupos 5, 10 e 16 (2026-12-11)

- **Grupo 5 — E3Q24/E22Q16/E30Q16:** E3Q24 mantém a hierarquia entre agente e sinais luminosos; E22Q16 avalia a aproximação prudente à intersecção regulada; E30Q16 avalia o cumprimento seguro de uma ordem de paragem. As três fotografias originais do agente na intersecção foram preservadas. As perguntas avaliam competências diferentes: hierarquia, aproximação segura e cumprimento da paragem.
- **Grupo 10 — E16Q2/E19Q11:** E16Q2 mantém a identificação do tráfego autorizado a avançar; E19Q11 avalia a conduta dos condutores que não receberam autorização, que devem aguardar a indicação dirigida ao seu sentido. A fotografia original foi preservada.
- **Grupo 16 — E22Q15/E27Q17:** E22Q15 mantém a avaliação do posicionamento do veículo do seu lado da linha; E27Q17 avalia a proibição de transpor a linha longitudinal contínua dupla para ultrapassar. A imagem original foi preservada.
- Os mapas dos Exames 3, 16, 19, 22, 27 e 30 foram actualizados. Não foram alteradas imagens. Os seis grupos restantes deste lote são 18, 19, 20, 22, 24 e 25. DADOS-086 continua EM CURSO até à sua resolução e validação integral.


## DADOS-086 — diferenciação dos grupos 5, 10 e 16 (11-12-2026)

- **Grupo 5 — E3Q24/E22Q16/E30Q16:** E3Q24 mantém a hierarquia entre agente e sinais luminosos; E22Q16 avalia a aproximação prudente à intersecção regulada; E30Q16 avalia o cumprimento seguro de uma ordem de paragem. As três fotografias originais foram preservadas. As perguntas avaliam competências distintas.
- **Grupo 10 — E16Q2/E19Q11:** E16Q2 mantém a identificação do tráfego autorizado a avançar; E19Q11 avalia a conduta dos condutores que não receberam autorização, que devem aguardar a indicação dirigida ao seu sentido. A fotografia original foi preservada.
- **Grupo 16 — E22Q15/E27Q17:** E22Q15 mantém a avaliação do posicionamento do veículo do seu lado da linha; E27Q17 avalia a proibição de transpor a linha longitudinal contínua dupla para ultrapassar. A imagem original foi preservada.
- Os mapas dos Exames 3, 16, 19, 22, 27 e 30 foram actualizados. Não foram alteradas imagens nem sinais.
-- **Estado:** 22 grupos resolvidos; permanecem seis grupos deste lote por resolver/decidir: 18, 19, 20, 22, 24 e 25. A tarefa continua EM CURSO até à resolução e validação integral.
- **Nota de execução (11-12-2026):** grupos 5, 10 e 16 diferenciados em `data/exames/exame22.js`, `exame30.js`, `exame19.js` e `exame27.js`; seis mapas de rastreabilidade revistos; quatro fotografias originais preservadas (sem alterações de ficheiros de imagem). As alterações de conteúdo e mapas foram relidas na `main`. Ainda falta executar/confirmar o CI sobre estes novos commits; não marcar como concluído antes dessa validação.


## DADOS-086 — revisão pedagógica das explicações nos grupos 5, 10, 16, 18, 19, 20, 22, 24 e 25 (11-12-2026)

Foram revistas explicações das perguntas canónicas e das perguntas que continuam duplicadas, sem alterar imagens, enunciados, alternativas ou chaves nos grupos ainda não diferenciados:

- **Grupo 5:** E3Q24, E22Q16 e E30Q16 mantêm explicações alinhadas com a hierarquia das ordens do agente, a aproximação prudente e a ordem de paragem.
- **Grupo 10:** E16Q2 passou a explicar a autorização de passagem ao tráfego da esquerda; E19Q11 explica que os restantes sentidos devem aguardar a indicação que lhes é dirigida.
- **Grupo 16:** E22Q15 explica o posicionamento do veículo do seu lado da linha; E27Q17 explica a proibição de transpor a linha contínua dupla.
- **Grupo 18:** E19Q9 e E26Q16 passaram a explicar por que a diferença de velocidade entre filas não justifica mudanças sucessivas de faixa.
- **Grupo 19:** E3Q16 já tinha explicação pedagógica coerente; E30Q4 passou a explicar a finalidade das luzes de cruzamento e as situações de utilização.
- **Grupo 20:** E18Q18 e E24Q6 passaram a explicar a função de aviso das luzes de perigo perante redução súbita da velocidade.
- **Grupo 22:** E30Q24 passou a explicar por que um bebé não pode ser transportado ao colo e precisa de sistema de retenção adequado. A fotografia não mostra bebé nem cadeira, pelo que não sustenta uma competência alternativa.
- **Grupo 24:** E16Q10 e E27Q15 passaram a explicar a prioridade do veículo amarelo que se apresenta pela direita, na ausência de sinalização que determine outra ordem. As imagens mostram a mesma configuração.
- **Grupo 25:** E14Q24 passou a explicar que a competência avaliada é a apreciação dos riscos, e não uma suposta deficiência geral de reflexos ou visão. E20Q17 já apresentava explicação coerente.

**Limite editorial:** a revisão das explicações não elimina as duplicações confirmadas dos grupos 18, 19, 20, 22, 24 e 25. As fotografias repetidas não sustentam uma segunda competência independente. Não foram criadas paráfrases para simular diferenciação nem alteradas as chaves desses grupos. Permanecem pendentes de decisão editorial fundamentada. A tarefa DADOS-086 continua EM CURSO.


## DADOS-086 — acertos finais de coerência enunciado/opções/explicação (11-12-2026)

- **E24Q6:** corrigido o lapso gramatical no enunciado («obriga a reduzir») e a opção B para explicitar a função de aviso das luzes de perigo. A chave B manteve-se. A opção C recebeu apenas correcção gramatical.
- **E20Q17 e E14Q24:** explicações revistas para ensinar a avaliação dos riscos sem mencionar a letra da resposta nem atribuir genericamente aos jovens falta de reflexos ou visão.
- Estas alterações não diferenciam as duplicações dos grupos 20 e 25; apenas corrigem a clareza e a qualidade pedagógica. Os grupos 18, 19, 20, 22, 24 e 25 permanecem pendentes.


### DADOS-086 — limpeza de erros de transcrição nas opções (11-12-2026)

A conferência das alternativas com as extracções em `original/extraido/` identificou erros de escrita que foram corrigidos sem alterar as chaves:

- E19Q9: «Sinalizar e mudar de trânsito» passou a «Sinalizar e mudar de fila de trânsito».
- E24Q6: «avistar os outros utentes» passou a «avisar os outros utentes»; foi também corrigida a concordância de «avisar os outros utentes» na alternativa sobre luzes de presença. A opção correcta continua a ser B (índice 1).
- E27Q15: corrigidos «neste situação» e «chagar» para «nesta situação» e «chegar». A opção correcta continua a ser A (índice 0).
- E30Q4: corrigido «á» para «à». A opção correcta continua a ser C (índice 2).
- E30Q24: removido espaço indevido antes do ponto final. A opção correcta continua a ser A (índice 0).

As alterações foram feitas nos ficheiros da `main`; não modificaram as imagens nem transformaram os grupos duplicados em grupos resolvidos.


### Verificação visual complementar — grupos 22, 24 e 25 (11-12-2026)

Foi feita comparação directa dos seis ficheiros de imagem actualmente associados aos pares, além da leitura das perguntas e alternativas:

- **Grupo 22 — E15Q15/E30Q24:** as duas imagens apresentam a mesma fotografia de uma rua com viaturas estacionadas e em circulação, com diferenças apenas de recorte/escala. Não mostram bebé, colo, cadeira ou sistema de retenção. As perguntas continuam a avaliar a mesma regra sobre não transportar bebés ao colo; a fotografia não fornece base visual para uma segunda competência.
- **Grupo 24 — E16Q10/E27Q15:** as imagens mostram a mesma intersecção esquemática, com os mesmos veículos amarelo e vermelho nas mesmas posições relativas. Ambas as perguntas pedem a prioridade de passagem nessa configuração; a chave aponta para o veículo amarelo que se apresenta pela direita. Não há um segundo sinal ou elemento visual que permita avaliar outra regra.
- **Grupo 25 — E14Q24/E20Q17:** as imagens são a mesma fotografia de um jovem ao volante. Os enunciados e as alternativas avaliam a maior probabilidade de acidentes associada à avaliação incorrecta dos riscos, não uma competência diferente demonstrável pela fotografia.

**Decisão mantida:** os três grupos continuam duplicações confirmadas. Não foram alterados enunciados, alternativas, chaves ou imagens. Uma diferenciação só será válida com uma pergunta substituta sustentada por conteúdo original e contexto/imagem compatíveis, ou com uma decisão editorial explícita de retirar uma ocorrência e repor a contagem de 25 perguntas. A comparação visual não autoriza inventar uma situação nem atribuir à imagem elementos que não contém.


### DADOS-086 — diferenciação efectiva dos seis grupos finais (11-12-2026)

Foram substituídas seis ocorrências duplicadas por competências distintas, com enunciado situacional, quatro alternativas, chave coerente e explicação pedagógica. As imagens foram retiradas nos casos em que não ilustravam a nova situação, em vez de as manter como apoio enganador:

| Grupo | Ocorrência diferenciada | Nova competência | Fundamentação no Código da Estrada |
|---|---|---|---|
| 18 | E26Q16 | Escolha da fila mais conveniente dentro das localidades | Art. 18.º, n.º 2 |
| 19 | E30Q4 | Utilização das luzes de estrada quando não se verificam condições para médios | Arts. 60.º, n.º 1, al. a), e 61.º, n.º 1, al. c) |
| 20 | E24Q6 | Luzes de perigo em imobilização forçada por acidente/avaria que represente perigo | Art. 63.º, n.º 3, al. a) |
| 22 | E30Q24 | Proibição de exceder a lotação e transportar passageiros fora dos assentos/de modo inseguro | Art. 55.º, n.ºs 3 e 4 |
| 24 | E27Q15 | Não entrar numa intersecção se o trânsito obrigar a ficar parado e bloquear a passagem | Art. 38.º, n.º 5 |
| 25 | E20Q17 | Proibição de utilizar aparelho radiotelefónico durante a marcha, salvo sistemas permitidos | Art. 89.º, n.ºs 1 e 2 |

As perguntas canónicas E19Q9, E3Q16, E18Q18, E15Q15, E16Q10 e E14Q24 foram preservadas. As perguntas substitutas mantêm 25 perguntas em cada exame e não reutilizam a imagem original quando ela não corresponde à nova situação. Os mapas dos Exames 20, 24, 26, 27 e 30 foram actualizados.

**Estado de validação:** alterações de conteúdo e mapas gravadas directamente na main. A conclusão formal de DADOS-086 fica condicionada à validação automatizada integral dos 51 exames e à confirmação dos workflows aplicáveis; não declarar concluída antes desse resultado.


### Ajuste editorial — imagens ilustrativas restauradas (11-12-2026)

A pedido do proprietário, foram restauradas as seis imagens originais removidas durante a diferenciação: E26Q16, E30Q4, E24Q6, E30Q24, E27Q15 e E20Q17. **Total removido anteriormente: 6 imagens; total restaurado agora: 6; remoções mantidas: 0.** Os seis ficheiros de imagem foram confirmados nas respectivas pastas do repositório. As imagens são ilustrações: a resposta deve resultar da leitura e interpretação do enunciado e das quatro alternativas, não da imagem. É permitido reutilizar a mesma imagem em duas ou três perguntas desde que estejam em exames diferentes; não repetir a mesma imagem dentro do mesmo exame. As seis diferenciações de conteúdo, alternativas, chaves e explicações mantêm-se inalteradas.


## Fecho da DADOS-086 — 11-12-2026

A classificação manual dos candidatos de semelhança dos Exames 1–30 fica concluída. As diferenciações dos seis grupos finais foram implementadas nos ficheiros de exame e nos mapas, com enunciados, quatro alternativas, chaves e explicações pedagógicas correspondentes. A validação integral de conteúdo passou no Validar exames run [48779967374](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48779967374) SUCCESS.

A pedido do proprietário, foram restauradas as seis imagens originais removidas durante a diferenciação: E26Q16, E30Q4, E24Q6, E30Q24, E27Q15 e E20Q17. **Seis removidas temporariamente, seis restauradas, zero remoções mantidas.** As imagens são ilustrações; a resposta resulta da leitura do enunciado e das alternativas. Uma imagem pode ser reutilizada em duas ou três perguntas de exames diferentes, mas não repetida dentro do mesmo exame. A reutilização da imagem não constitui duplicação por si só.

O par E17Q16/E25Q19, que depende da validação final do gesto de operador de obras, mantém-se transferido para DADOS-079, adiada para o final da Fase 2 por decisão do proprietário. Esta pendência de integração de sinais não reabre a classificação manual DADOS-086.


## Revisão manual de candidatos semânticos do CI — 11-12-2026

A leitura directa dos enunciados, alternativas, explicações e bases legais confirmou que vários pares com pontuação automática elevada não são duplicações. Foram registadas as seguintes distinções:

- **E11Q18 / E13Q24 / E20Q12:** limites de velocidade para ciclomotores/quadriciclos (40/45 km/h), motociclos dentro das localidades (50 km/h) e motociclos simples fora das localidades (90 km/h). Categorias e condições distintas.
- **E15Q24 / E18Q8:** ligeiros de passageiros dentro das localidades (60 km/h) versus ligeiros com reboque fora das localidades (100 km/h).
- **E17Q17 / E20Q4 / E20Q20 / E9Q8 / E9Q14:** tabela de velocidades para ligeiros sem reboque, pesados de passageiros, ligeiros de mercadorias com reboque, motociclos com carro lateral e ciclomotores/quadriciclos. O formato repetido não significa competência duplicada; as categorias e limites legais diferem.
- **E12Q13 / E48Q8:** visibilidade mínima do triângulo a 100 m versus distância mínima de colocação de 30 m à frente e atrás do veículo; são requisitos complementares, não repetidos.
- **E16Q2 / E27Q7 / E29Q16:** as imagens mostram gestos diferentes do agente e as perguntas referem fluxos distintos. As respostas foram confrontadas com as imagens originais: não são duplicações.
- **E17Q22 / E38Q17:** E17Q22 apresenta uma pessoa em cadeira de rodas e avalia a cedência perante esse utente vulnerável; E38Q17 trata da obrigação de parar perante qualquer peão que já iniciou a travessia numa passagem não regulada. São contextos pedagógicos distintos, embora relacionados pela regra geral de prioridade aos peões.

As explicações de velocidade em E9Q8/Q14, E17Q17, E18Q8 e E20Q4/Q12/Q20 foram melhoradas para explicitar categoria, valor e base legal (art. 33.º, n.º 1). O resultado automatizado continua a ser uma lista de candidatos para revisão humana, não uma decisão automática de duplicação.


## Revisão adicional de sinais manuais — 11-12-2026

- O CI encontrou E26Q11/E28Q9 com enunciado e opções idênticos. A comparação visual mostrou gestos distintos: E26Q11 (braço direito vertical) ordena parar o trânsito da frente; E28Q9 (braço esquerdo horizontal) ordena parar o trânsito da retaguarda. Os enunciados foram especificados para identificar cada gesto e E26Q11 teve a chave corrigida conforme art. 9.º, al. a), do Regulamento de Sinais de Trânsito.
- E27Q7 (paragem frente e retaguarda), E29Q16 (paragem frente) e E23Q16 (avançar trânsito da direita) tiveram as explicações alinhadas com as alíneas correspondentes do art. 9.º.
- A reutilização da fotografia do gesto de paragem à frente em E26Q11 e E29Q16 ocorre em exames diferentes e com alternativas/enquadramento distintos; não é duplicação por si só.


## Revisão de candidatos semânticos adicionais do CI — 11-12-2026

Foram resolvidos ou classificados os seguintes candidatos:

- **E9Q21/E11Q13:** E9 pergunta qual manobra o sinal proíbe (inversão de marcha); E11 passou a perguntar a categoria do sinal (proibição).
- **E29Q2/E30Q5:** sinais diferentes — E51 (paragem e estacionamento proibidos) versus sinal de estacionamento proibido. Os enunciados passaram a identificar cada sinal.
- **E22Q2/E28Q8:** G62 versus G63; os enunciados passaram a identificar os códigos dos sinais.
- **E22Q15/E26Q20:** duas linhas contínuas versus linha contínua junto de descontínua; perguntas e respostas passaram a descrever cada marca de forma específica.
- **E21Q23/E27Q22:** a primeira pergunta mantém a conduta quando não se sabe prestar auxílio; a segunda passou a avaliar quando é justificável mover uma vítima grave (apenas perante perigo imediato).
- **E24Q25/E27Q16:** a primeira mantém a distância mínima de 5 m de passagens para peões/velocípedes; a segunda passou a avaliar o posicionamento paralelo e no sentido do fluxo ao parar/estacionar (art. 56.º, n.º 4).
- **E10Q18/E39Q14:** E10 mantém a cedência na entrada da rotunda; E39 passou a avaliar o uso do indicador direito para sair da rotunda (art. 23.º, n.º 1).
- **E5Q5/E31Q16:** E5 mantém a precaução antes de travagem brusca; E31 passou a avaliar controlo de velocidade em descida longa com travão motor.

Os enunciados foram tornados específicos quando o mesmo molde genérico aparecia associado a sinais ou situações diferentes. As alterações mantêm 25 perguntas por exame e quatro alternativas.


**Distinções adicionais confirmadas por imagem — 11-12-2026:** E24Q22 (J80, hospital), E26Q14 (J28, reserva de caça) e E27Q12 (J17, reserva florestal) mostram sinais turísticos diferentes; os enunciados passaram a identificar os respectivos símbolos/códigos. E21Q21 pergunta quando ligar o indicador antes da ultrapassagem; E29Q15 pergunta quando o desligar depois de regressar à via. Os dois enunciados foram especificados para não parecerem cópias do mesmo passo.


**Exame 42 — sinais manuais (11-12-2026):** Q2/Q3/Q4/Q6 deixaram de repetir sinais dos agentes reguladores já presentes em exames anteriores. Foram substituídas por quatro sinais manuais do próprio condutor quando os indicadores estão avariados: virar para o lado do volante, virar para o lado oposto, reduzir velocidade e parar (Código da Estrada, art. 46.º, n.º 3, als. a), c), d) e e)).
