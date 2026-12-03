# Relatório de auditoria de duplicações — ESTRADA-JB

**Data:** 03-12-2026  
**Âmbito:** 51 exames × 25 perguntas = 1.275 perguntas.  
**Evidência CI:** GitHub Actions `Validar exames`, run `47097536373`, SUCCESS.

## Resultado automatizado

- A comparação de perguntas completas (enunciado e quatro alternativas) não encontrou grupos de texto bruto integralmente iguais.
- O comparador de semelhança encontrou **182 pares/candidatos** para revisão humana. Muitos pertencem aos Exames 1–30, provenientes do APK de referência; vários têm similaridade normalizada de 1,000 e diferem apenas em pontuação, acentuação ou pequenas alterações de redacção.
- Depois das correcções de conteúdo nos Exames 31–51, o auditor encontrou **zero candidatos lexicais envolvendo os Exames 31–51**.
- Estes resultados não provam ausência de duplicações semânticas. Perguntas com redacção diferente podem avaliar exactamente a mesma competência; os 132 candidatos mais recentes não devem ser tratados automaticamente como duplicações confirmadas.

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

- E9Q4, E12Q2, E27Q4 e E23Q19 — evitabilidade dos acidentes de viação.
- E10Q11, E23Q6 e E24Q13 — seguro obrigatório de responsabilidade civil.
- E12Q10 e E23Q23 — criança com menos de três anos no banco dianteiro.
- E12Q12 e E25Q21 — definição de inconsciência.
- E13Q14 e E22Q5 — fadiga e sono na condução.
- E13Q23 e E23Q20 — criança de seis anos no banco dianteiro.
- E14Q11 e E24Q9 — problemas de sono do condutor.
- E14Q19 e E29Q1 — veículos abrangidos pela categoria B.
- E17Q16 e E25Q19 — sinalização feita pelo operador de obras.
- E17Q17 e E23Q5 — limites de velocidade.
- E19Q3 e E24Q16 — definição de tara.
- E20Q19 e E23Q3 — definição de estacionamento.
- E22Q7 e E24Q14 — condução de automóvel ligeiro com reboque pela categoria B.
- E22Q23 e E27Q9 — eficácia do airbag sem cinto de segurança.
- E23Q7 e E25Q8 — verificação do nível do líquido dos travões.
- E26Q11 e E28Q9 — sinais do agente regulador de trânsito.
- E29Q2 e E30Q5 — identificação de sinal de trânsito.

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

1. Rever manualmente os 124 candidatos dos Exames 1–30 ainda sinalizados pelo CI, começando pelos pares com similaridade normalizada de 1,000; classificar separadamente os três pares cruzados com os Exames 31–51.
2. Decidir quais são duplicações reais e quais são apenas perguntas sobre a mesma matéria com competências distintas.
3. Quando houver duplicação real, manter uma pergunta de referência e reformular a outra, preservando a origem APK e actualizando o mapa de rastreabilidade.
4. Não alterar integração de sinais/imagens nesta etapa; DADOS-079, DADOS-080 e DADOS-082 continuam adiadas para o final da Fase 2.

**Estado actualizado (CI run 47102707698):** restam 124 candidatos semânticos nos Exames 1–30; foram identificados 3 pares cruzados envolvendo os Exames 31–51. Não há perguntas integralmente iguais. A reconciliação manual continua em curso.


## Classificação manual — primeira passagem nos candidatos APK (03-12-2026)

Foram inspeccionados os 17 pares/grupos de maior confiança apresentados pelo relatório. A semelhança lexical foi confirmada comparando enunciado, alternativas, chave, explicação e, quando aplicável, imagem.

### Duplicações confirmadas

- **Prevenção de acidentes:** E9Q4, E12Q2, E27Q4 e E23Q19 — mesmo enunciado e mesma competência.
- **Seguro obrigatório de responsabilidade civil:** E10Q11, E23Q6 e E24Q13 — mesma obrigação e mesma resposta.
- **Transporte de criança com menos de 3 anos no banco dianteiro:** E12Q10 e E23Q23 — mesma regra.
- **Definição de inconsciência:** E12Q12 e E25Q21 — mesma definição.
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

**Estado:** primeira passagem concluída apenas para os 17 grupos de maior confiança. Quatro dos 14 grupos de duplicação confirmados já foram reformulados; os outros 10 aguardam correcção. Os 182 candidatos do relatório de CI não estão todos classificados; a restante revisão continua em DADOS-086, preservando a origem APK e sem alterar imagens/sinais nesta etapa.


## Revisão complementar — 03-12-2026 (CI 47106982545)

- **E13Q3 / E39Q19 — distinção executada:** E13Q3 avalia a sinalização antecipada ao entrar numa estrada a partir de acesso particular (art. 23.º, n.º 1); E39Q19 mantém a cedência de passagem ao sair de parque/caminho particular (art. 39.º, n.º 1, al. a). Não são a mesma competência.
- **E13Q14 / E22Q5 — distinção executada:** E13Q14 avalia o planeamento preventivo de pausas; E22Q5 mantém a resposta quando a fadiga já se manifesta.
- **E13Q23 / E23Q20 — distinção mantida:** E13Q23 trata da excepção de transporte no banco dianteiro; E23Q20 avalia o uso de sistema de retenção homologado e adequado. A Q23 do Exame 13 foi juridicamente esclarecida: o art. 11.º, n.º 3, do Diploma Ministerial n.º 74/2013 fixa a regra geral do banco traseiro; o art. 87.º, n.º 5, al. b), do Código da Estrada prevê a excepção limitada quando o automóvel não dispõe de banco traseiro ou de cintos nesse banco.
- **E14Q11 / E24Q9 — distinção executada:** E14Q11 avalia o efeito dos problemas de sono na atenção e vigilância; E24Q9 avalia a aptidão para conduzir.
- **E14Q19 / E29Q1 — distinção executada:** E14Q19 avalia os limites de reboque com carta B (art. 127.º, n.º 1); E29Q1 mantém a identificação dos automóveis ligeiros abrangidos pela categoria B.
- **E14Q9 — correcção de segurança:** a recomendação antiga de elevar a perna foi substituída por pressão directa sobre a ferida e pedido de ajuda, conforme orientações actuais de primeiros socorros para hemorragia externa intensa.
- **E5Q23 / E32Q20 — distinção executada:** E5Q23 avalia a verificação de aproximação de veículo ferroviário quando não há barreiras/sinalização; E32Q20 avalia a obrigação de parar quando as barreiras estão atravessadas ou em movimento (art. 67.º, n.º 2).
- **E12Q13 / E48Q8 — falso positivo confirmado:** a primeira pergunta avalia a visibilidade do triângulo a 100 m; a segunda avalia a distância mínima de colocação dos dois sinais (30 m, à frente e atrás). As regras são complementares, mas distintas (art. 91.º, n.os 2 e 3).
- **E25Q20 — reformulada:** agora avalia a cedência de passagem a peões que já iniciaram a travessia da via de destino quando o condutor vira à direita (art. 39.º, n.º 1, al. f). O CI deixou de a assinalar como candidata de duplicação com as perguntas sobre posição ou segurança geral da viragem.
- **CI Validar exames run 47106982545 — SUCCESS:** 116 candidatos semânticos permanecem para classificação manual nos Exames 1–30; não são 116 duplicações confirmadas. O relatório detecta apenas um par cruzado E12Q13/E48Q8, classificado acima como falso positivo. Não há perguntas integralmente iguais.
- Nenhuma imagem ou sinal foi alterado nesta revisão. A integração/redistribuição de sinais permanece adiada para o final da Fase 2.
