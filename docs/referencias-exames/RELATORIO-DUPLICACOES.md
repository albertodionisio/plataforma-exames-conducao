# Relatório de auditoria de duplicações — ESTRADA-JB

**Data:** 03-12-2026  
**Âmbito:** 51 exames × 25 perguntas = 1.275 perguntas.  
**Evidência CI:** GitHub Actions `Validar exames`, run `47096194546`, SUCCESS.

## Resultado automatizado

- A comparação de perguntas completas (enunciado e quatro alternativas) não encontrou grupos de texto bruto integralmente iguais.
- O comparador de semelhança encontrou **182 pares/candidatos** para revisão humana. Muitos pertencem aos Exames 1–30, provenientes do APK de referência; vários têm similaridade normalizada de 1,000 e diferem apenas em pontuação, acentuação ou pequenas alterações de redacção.
- Depois das correcções de conteúdo nos Exames 31–51, o auditor encontrou **zero candidatos lexicais envolvendo os Exames 31–51**.
- Estes resultados não provam ausência de duplicações semânticas. Perguntas com redacção diferente podem avaliar exactamente a mesma competência; os 182 candidatos não devem ser tratados automaticamente como 182 duplicações confirmadas.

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

## Trabalho ainda necessário

1. Rever manualmente os 182 candidatos, começando pelos pares com similaridade normalizada de 1,000.
2. Decidir quais são duplicações reais e quais são apenas perguntas sobre a mesma matéria com competências distintas.
3. Quando houver duplicação real, manter uma pergunta de referência e reformular a outra, preservando a origem APK e actualizando o mapa de rastreabilidade.
4. Não alterar integração de sinais/imagens nesta etapa; DADOS-079, DADOS-080 e DADOS-082 continuam adiadas para o final da Fase 2.

**Estado:** auditoria automatizada concluída; reconciliação semântica manual dos candidatos dos Exames 1–30 em curso.
