# Exame 1 — mapa de rastreabilidade

**Estado:** mapa inicial de rastreabilidade criado em 03-12-2026 durante a reconciliação de tarefas. Não constitui certificação jurídica nem validação visual das imagens.

## Fonte de origem
- APK: Codigo_e_Sinais_de_Transito_1_1.apk
- Dados extraídos: original/extraido/exame1.json
- SHA-256 do APK registado no extracto: 95d90835006bb68cdc6ed6093ef9a0a843d0632ed81810aa7722ab46dabc1da2
- O extracto contém 25 perguntas, na ordem original do Exame 1.

## Estado factual no código
- Ficheiro ESTRADA: data/exames/exame1.js (25 perguntas).
- A aplicação carrega o exame pelo catálogo.
- O ficheiro actual tem associações de imagem em 12 das 25 perguntas; as restantes 13 têm imagem nula. O extracto original `original/extraido/exame1.json` contém imagem em 25/25 perguntas, sem imagens assinaladas como em branco. Portanto, as 13 perguntas sem `imagem.src` no código correspondem a imagens de origem ainda não associadas; classificar cada uma no fecho de sinais/imagens, sem integrar agora.
- A integração/redistribuição de sinais e imagens permanece adiada para o final da Fase 2. Este mapa não altera imagens.

## Mapa das 25 perguntas

| Nº | Enunciado original APK | Enunciado ESTRADA | Chave APK | Chave ESTRADA | Imagem original APK | Imagem actual ESTRADA | Base legal |
|---:|---|---|:---:|:---:|---|---|---|
| 1 | O sinal indica: | Observe o sinal. O que deve o condutor esperar mais à frente? | B | D | imagens/exame1/exame1_1.jpg | public/sinais/A17-controlo-policial-por-pirilampos.svg | RST — sinal A17 (controlo policial por pirilampos); correspondência visual reservada ao fecho de sinais. |
| 2 | Os automóveis classificam-se em:  | Os automóveis classificam-se em: | A | A | imagens/exame1/exame1_2.jpg | public/cenas/pergunta-02-rua-ligeiros-e-camiao.jpg | Código da Estrada, art. 109.º, n.º 1. |
| 3 | É aconselhável viajar à noite para evitar a fadiga? | Para evitar a fadiga numa viagem, é aconselhável viajar de noite? | A | A | imagens/exame1/exame1_3.jpg | public/cenas/pergunta-03-estrada-de-noite.jpg | Segurança rodoviária geral; Código da Estrada, arts. 16.º, n.º 2, e 29.º. Não existe proibição específica de viajar à noite. |
| 4 | O que indica o sinal de informação? | O que indica o sinal da imagem? | A | C | `public/sinais/G11-sinal-pdf-600dpi.png` | CONFIRMADO | E1Q4 permanece canónica para identificar o G11 (área reservada a automóveis ligeiros). E9Q25 avalia a aplicação da reserva a um veículo pesado de mercadorias. |
| 5 | Que veículo deve retroceder para dar passagem ao outro, numa passagem estreita sem sinalização onde não seja possível efectuar o cruzamento? | Numa passagem estreita sem sinalização, onde dois veículos não conseguem cruzar-se, qual deles deve recuar para dar passagem ao outro? | C | D | imagens/exame1/exame1_5.jpg | Sem imagem no código | Código da Estrada, art. 41.º, n.º 4. |
| 6 | Deve utilizar-se as luzes de perigo... | Quando se devem usar as luzes de perigo (os quatro piscas)? | C | C | imagens/exame1/exame1_6.jpg | Sem imagem no código | Código da Estrada, art. 60.º, n.º 1, al. e), e art. 62.º. |
| 7 | O que indica a marca rodoviária branca? | Observe as faixas pintadas na estrada. O que indicam? | C | C | imagens/exame1/exame1_7.jpg | public/cenas/pergunta-07-lomba-com-faixas.jpg | Regulamento de Sinais de Trânsito — marcas rodoviárias de lombas; correspondência exacta a confirmar no PDF oficial. |
| 8 | Atirar do veículo ou abandonar na via objectos ou substâncias, constitui contravenção: | Atirar objetos ou substâncias do veículo, ou abandoná-los na via, constitui que tipo de contravenção? | C | A | imagens/exame1/exame1_8.jpg | Sem imagem no código | Código da Estrada, art. 146.º, al. a) — contravenção média. |
| 9 | Entende-se por visibilidade reduzida ou insuficiente, quando o condutor não possa avistar a faixa de rodagem em toda a sua largura numa extensão de:? | Há visibilidade reduzida quando o condutor não consegue avistar a faixa de rodagem, em toda a sua largura, numa extensão de pelo menos: | A | B | imagens/exame1/exame1_9.jpg | Sem imagem no código | Código da Estrada, art. 28.º — visibilidade reduzida: 50 metros. |
| 10 | O que indica o sinal? | O que indica o sinal da imagem? | B | C | imagens/exame1/exame1_10.jpg | public/sinais/E1-sinal-pdf-600dpi.png | Regulamento de Sinais de Trânsito — sinal E1 (trânsito proibido). |
| 11 | Uma das consequências de aumentar a velocidade, é que... | Uma das consequências de aumentar a velocidade é que: | B | B | imagens/exame1/exame1_11.jpg | Sem imagem no código | Código da Estrada, arts. 29.º–30.º; a relação com a gravidade das lesões é princípio de segurança, não uma obrigação autónoma. |
| 12 | O trânsito de veículos ou de animais é feito... | Em Moçambique, o trânsito de veículos e de animais faz-se: | C | C | imagens/exame1/exame1_12.jpg | Sem imagem no código | Código da Estrada, art. 17.º, n.º 1. |
| 13 | Numa auto-estrada, pode-se inverter o sentido de marcha? | Numa autoestrada, pode inverter-se o sentido de marcha? | B | A | imagens/exame1/exame1_13.jpg | Sem imagem no código | Código da Estrada, art. 72.º, n.º 2, al. c). |
| 14 | O que indica o sinal | O que indica o sinal da imagem? | A | D | imagens/exame1/exame1_14.jpg | public/sinais/N21-paragem-proibida-substancias-perigosas.png | Regulamento de Sinais de Trânsito — sinal N21 (paragem proibida a veículos que transportam substâncias perigosas). |
| 15 | Que comunica o condutor aos outros utentes da via? | O condutor da imagem estende o braço pela janela e move-o para cima e para baixo, com a palma da mão virada para baixo. O que comunica aos outros utentes? | C | D | imagens/exame1/exame1_15.jpg | public/cenas/pergunta-15-braco-do-condutor.jpg | Código da Estrada, art. 23.º, n.º 1; Regulamento de Sinais de Trânsito, art. 46.º, n.º 3, al. a). |
| 16 | O que indica o sinal? | O que indica o sinal de perigo da imagem? | B | A | imagens/exame1/exame1_16.jpg | public/sinais/D16-ponte-movel.png | Regulamento de Sinais de Trânsito — sinal D16 (ponte móvel). |
| 17 | O que indica o sinal? | O que indica o sinal da imagem? | A | A | imagens/exame1/exame1_17.jpg | public/sinais/H4-pre-advertencia-direccao-de-saida.png | Regulamento de Sinais de Trânsito — sinal H4 (pré-advertência de direcção de saída). |
| 18 | Considera-se morte por acidente de viação: | Considera-se morte por acidente de viação: | A | D | imagens/exame1/exame1_18.jpg | Sem imagem no código | Código da Estrada, art. 151.º, n.º 2 — morte até 30 dias após o registo do sinistro. |
| 19 | Os peões, para atravessar a faixa de rodagem... | Os peões, para atravessar a faixa de rodagem: | D | C | imagens/exame1/exame1_19.jpg | Sem imagem no código | Código da Estrada, art. 104.º, n.os 1 e 3, e art. 106.º, n.os 2–3. |
| 20 | Nos veículos de mercadorias, a carga deve ser dispostas de modo a que: | Nos veículos de mercadorias, a carga deve ser disposta de modo a: | C | B | imagens/exame1/exame1_20.jpg | Sem imagem no código | Código da Estrada, art. 56.º, n.º 3, al. a). |
| 21 | O que indica o sinal? | O que indica o sinal da imagem? | B | C | `public/sinais/E47-sinal-pdf-600dpi.png` | CONFIRMADO | E1Q21 permanece canónica para identificar o significado do sinal E47. E14Q12 passa a avaliar a aplicação da proibição a um automóvel ligeiro. |
| 22 | É proibido ultrapassar: | É proibido ultrapassar: | D | A | imagens/exame1/exame1_22.jpg | Sem imagem no código | Código da Estrada, art. 44.º, n.º 1, al. e). |
| 23 | Os automóveis pesados de passageiros, fora das localidades, não devem exceder a velocidade instantânea de:? | Fora das localidades, os automóveis pesados de passageiros não devem exceder a velocidade de: | C | A | imagens/exame1/exame1_23.jpg | Sem imagem no código | Código da Estrada, art. 33.º, n.º 1 — tabela de limites de velocidade. |
| 24 | Todos os condutores de veículos ou animais são obrigados a... | Todos os condutores de veículos ou de animais são obrigados a: | C | A | imagens/exame1/exame1_24.jpg | Sem imagem no código | Código da Estrada, art. 11.º, n.º 1. |
| 25 | O que indica o sinal? | O que indica o sinal da imagem? | C | B | imagens/exame1/exame1_25.jpg | public/sinais/N34-via-com-portagem.png | Regulamento de Sinais de Trânsito — sinal N34 (via com portagem). |

## Pendências da revisão
1. Confirmar a fundamentação legal das respostas já mapeadas e fechar apenas as referências ainda incertas, em especial a marca rodoviária da Q7.
2. Rever a coerência entre enunciado, alternativa correcta e explicação.
3. Classificar as 13 perguntas sem imagem no código e confirmar a correspondência das 12 imagens existentes com o recurso original.
4. Comparar as competências com os restantes 50 exames e registar duplicações reais, repetições semânticas e falsos positivos.
5. Concluir a revisão pedagógica e semântica das perguntas e comparar duplicações com os restantes exames em DADOS-086.

**Nota:** as colunas de chave e imagem são uma comparação estrutural com o extracto e o código actuais. A validação pedagógica, jurídica, semântica e visual continua em curso na revisão global dos 51 exames.


## Revisão jurídica inicial (03-12-2026)

- As respostas foram confrontadas com a publicação do Código da Estrada no INATRO (Decreto-Lei n.º 1/2011) e com o Regulamento de Sinais de Trânsito (Decreto n.º 51/2009), nas referências indicadas na tabela.
- Confirmadas expressamente no Código: Q5 (art. 41.º, n.º 4), Q8 (art. 146.º, al. a), Q9 (art. 28.º), Q12 (art. 17.º, n.º 1), Q13 (art. 72.º, n.º 2, al. c), Q18 (art. 151.º, n.º 2), Q19 (arts. 104.º e 106.º), Q20 (art. 56.º, n.º 3, al. a), Q22 (art. 44.º, n.º 1, al. e), Q23 (art. 33.º, n.º 1) e Q24 (art. 11.º, n.º 1).
- Q3 e Q11 são explicações de segurança rodoviária geral, não proibições legais específicas. Q7 exige confirmar a correspondência exacta da marca rodoviária no PDF oficial.
- A comparação por texto das 25 respostas correctas do APK com as actuais não encontrou divergência semântica; as letras diferentes resultam da reordenação das alternativas. Q14 mantém a mesma resposta textual do APK (sinal N21). As referências dos sinais foram identificadas no Regulamento, mas a correspondência visual exacta fica sujeita à validação no final da Fase 2.
- A revisão de linguagem, situações práticas e duplicações continua em curso. Este mapa não autoriza qualquer alteração às imagens ou sinais nesta etapa.

- Verificação adicional da chave (03-12-2026): os 25 textos correctos do APK foram comparados com os 25 textos correctos actuais; as diferenças são de redacção equivalente ou de posição da alternativa, não foram encontrados erros de chave nesta comparação.
