# Exame 2 — mapa de rastreabilidade (DADOS-001)

Conteúdo adaptado das 25 perguntas do Exame 2 extraído do APK de referência em `original/extraido/exame2.json`. As imagens originais foram preservadas e copiadas para `public/exames/exame2/`. Sessão responsável inicial: ChatGPT-ESTRADA-6, 13-11-2026. Reconciliação documental retomada por ChatGPT-1 em 11-12-2026.

## Fontes e enquadramento

- **Código da Estrada:** Decreto-Lei n.º 1/2011, de 23 de Março. Texto consultado na publicação do INATRO: <https://www.inatro.gov.mz/wp-content/uploads/2020/06/CODIGO-DA-ESTRADA-REPUBLICA%C3%87%C3%83O.pdf>.
- **Regulamento de Sinais de Trânsito:** Decreto n.º 51/2009, de 29 de Setembro, publicado no Boletim da República, I Série, 4.º Suplemento, n.º 38. Texto consultado em <https://www.lexlink.eu/FileGet.aspx?FileId=2979846> e transcrição navegável em <https://codest.co.mz/st.php>.
- **Consulta complementar do Código:** <https://codest.co.mz/ce.php>. Os artigos indicados abaixo devem ser confirmados contra a publicação oficial e eventuais alterações legislativas antes do lançamento comercial.
- **Limite desta revisão:** não se declara que cada recomendação de segurança não legislativa seja uma obrigação expressa do Código. Quando a pergunta é pedagógica ou de segurança geral, isso fica assinalado.

## Estado da validação

- As 25 perguntas do APK foram localizadas e associadas às 25 imagens correspondentes; a presença dos 25 ficheiros e das associações no código foi confirmada.
- Todas as perguntas têm quatro alternativas preenchidas, uma única resposta correcta e explicação para a revisão.
- O validador oficial e os workflows CI históricos passaram. A validação integral mais recente do conjunto dos 51 exames passou no `Validar exames` run 48784132075 SUCCESS; este resultado confirma estrutura, chaves válidas, estilo pedagógico, auditoria semântica e imagens de sinais, mas não substitui a confirmação visual específica da Q13.
- A verificação automática confirmou 25 perguntas, quatro opções não vazias, índices válidos, explicações completas e imagens existentes. Nenhuma explicação contém números de artigos; as referências legais permanecem apenas neste mapa.
- A posição das respostas correctas foi redistribuída: **A=7, B=6, C=6, D=6**.
- Auditoria de extensão: **nenhuma resposta correcta é a única alternativa mais longa**. Na pergunta 15, as quatro alternativas têm a mesma extensão.
- As alternativas vazias no APK foram preenchidas com distratores novos, sem alterar o objectivo da pergunta.
- As perguntas 18 e 19 foram diferenciadas: a 18 testa as excepções à utilização da via mais à esquerda; a 19 aplica a regra à situação ilustrada. A classificação manual DADOS-086 das duplicações nos Exames 1–30 foi concluída em 11-12-2026.
- **Correcções à chave/interpretação do APK:** pergunta 17 (a placa é um sinal de direcção, não um sinal de direcção para auto-estradas); pergunta 21 (o gesto mostrado indica redução de velocidade, não autorização de ultrapassagem). Na pergunta 8, a descrição foi ajustada para a categoria exacta do sinal E3: automóveis ligeiros, não apenas ligeiros de passageiros. A Q13 permanece pendente porque o ficheiro G13 está associado a uma alternativa/explicação que descreve G14; não declarar a correspondência resolvida até à etapa DADOS-079.
- Pergunta 10: o Código exige sistema de retenção homologado e banco traseiro, com excepções; a preferência pelo lugar central traseiro é uma recomendação de segurança quando a instalação é compatível, não uma obrigação expressa do Código.
- Perguntas 4 e 24–25 são conhecimentos gerais de segurança/manutenção, não transcrições de uma regra específica do Código.

## Mapa das 25 perguntas

| Nº | Tema / competência avaliada | Fonte principal | Resposta APK | Resposta ESTRADA | Imagem preservada / nota |
|---|---|---|---|---|---|
| 1 | Facilitar a passagem de veículo prioritário numa via congestionada | CE, art. 39.º, n.º 2 | — (reformulada para eliminar duplicação) | B | Veículo em missão prioritária; competência diferente das perguntas sobre excepções às regras e ordens dos agentes |
| 2 | Identificar os utentes obrigados a utilizar a pista indicada pelo sinal F13 | RST, art. 28.º, F13 | B | C | `public/sinais/F13-sinal-pdf-600dpi.png` — PDF oficial, p. 31; recorte isolado a 600 DPI. |
| 3 | Prioridade pela direita quando a intersecção não está sinalizada | CE, art. 38.º, n.º 3, al. a) | C | B | Semáforo/intersecção; alternativas duplicadas no APK foram normalizadas |
| 4 | Identificar o factor humano como factor ligado directamente ao comportamento dos utentes | Conhecimento geral de segurança rodoviária | A | D | Colisão entre veículos pesados; não é uma regra legal específica; enunciado sem afirmação estatística |
| 5 | Classificação da falta de sinalização antecipada de manobras | CE, art. 23.º, n.º 1; art. 146.º, al. b) | A | A | Gesto de braço |
| 6 | Uso de luzes de presença durante estacionamento nocturno em local mal iluminado | CE, art. 61.º, n.º 1, al. a) | A | D | Painel de instrumentos; associação visual original preservada |
| 7 | Dever de deixar passar peões que já iniciaram a travessia | CE, art. 106.º, n.os 2–3 | A | C | Passagem para peões |
| 8 | Interpretar o sinal E3 — trânsito proibido a automóveis ligeiros | RST, art. 26.º, sinal E3 | C | A | `public/sinais/E3-sinal-pdf-600dpi.png` — PDF oficial, p. 26; distinto do E5, que inclui motociclos com carro lateral. |
| 9 | Aplicação diurna de limite de velocidade indicado em sinal | RST, quadro de sinais combinados, painel N22 | B | D | `public/sinais/sem-codigo-limite-120-km-dia-600dpi.png` — PDF oficial, p. 18; sinal de 120 km/h com painel diurno. |
| 10 | Instalação segura de sistema de retenção infantil | CE, art. 87.º, n.os 4–5; recomendação complementar de segurança | C | B | Sistemas de retenção infantil; ver ressalva legal acima |
| 11 | Definição de automóvel ligeiro | CE, art. 109.º, n.º 1, al. a) | B | A | Automóveis ligeiros |
| 12 | Identificar a carta de condução como título habilitante | CE, art. 127.º | A | A | Documento de carta de condução |
| 13 | Distinguir parque de estacionamento para táxis (G14) de área reservada (G13) | RST, art. 30.º, G13–G14 | C | C | `public/sinais/G13-sinal-pdf-600dpi.png` — PDF oficial, p. 35; o pictograma táxi + R corresponde a G13; G14 apresenta P + táxi. A correspondência com a alternativa C continua pendente em DADOS-079. |
| 14 | Relação entre velocidade e distância de paragem | CE, arts. 29.º–30.º; princípio de condução defensiva | B | B | Veículo imobilizado junto à berma; imagem não mede a distância |
| 15 | Identificar veículos incapazes de atingir 40 km/h em patamar e a sua proibição de acesso à auto-estrada | CE, art. 72.º, n.º 1 (com o limite mínimo do art. 33.º, n.º 3) | C | A | Velocímetro |
| 16 | Sinalização luminosa de veículo rebocado | CE, art. 63.º, n.os 3, al. b), e 4 | B | D | Veículo a ser rebocado |
| 17 | Reconhecer sinal de direcção para destinos/localidades | RST, art. 31.º, n.os 2–3 | A | C | Placa verde de direcção em Nampula; chave do APK corrigida |
| 18 | Excepções à regra da via mais à esquerda fora das localidades | CE, art. 18.º, n.º 1 | B | B | Trânsito com várias filas |
| 19 | Aplicar a excepção de utilização temporária da via adjacente para ultrapassar | CE, art. 18.º, n.º 1 | C | B | Estrada com várias vias; cenário de ultrapassagem, distinto da regra geral |
| 20 | Reconhecer cruzamento com estrada sem prioridade (D27) | RST, art. 24.º, sinal D27 | B | D | `public/sinais/D27-sinal-pdf-600dpi.png` — PDF oficial, p. 22; recorte isolado a 600 DPI. |
| 21 | Utilizar o gesto manual para indicar redução de velocidade quando o indicador está avariado | RST, art. 46.º, n.º 3, al. a) | B | C | Braço estendido, palma para baixo, movimento vertical; cenário diferente do Exame 1 |
| 22 | Reconhecer o sinal de visibilidade reduzida (D62) | RST, art. 24.º, sinal D62 | B | C | `public/sinais/D62-sinal-pdf-600dpi.png` — PDF oficial, p. 24; recorte isolado a 600 DPI. |
| 23 | Distinguir proibição de estacionamento de proibição de paragem | RST, art. 26.º, sinal E50; CE, art. 49.º, n.os 1–2 | A | A | `public/sinais/E50-sinal-pdf-600dpi.png` — PDF oficial, p. 29; distinto do E51 (paragem e estacionamento proibidos). |
| 24 | Verificar regularmente a pressão dos pneus | Recomendação de manutenção e segurança rodoviária | C | D | Verificação da pressão de um pneu; sem artigo específico indicado |
| 25 | Reconhecer que doenças e medicamentos podem afectar a condução | CE, arts. 132.º e 135.º (aptidão); orientação geral de segurança | A | A | Medicamentos; o Código não enumera todos os efeitos de cada medicamento |

## Comparação com exames já publicados

Foram comparadas as competências e os enunciados com os Exames 1–51 após a conclusão da DADOS-086. A antiga pergunta 1 repetia a competência de veículos prioritários já avaliada no Exame 4, pergunta 3, e no Exame 32, pergunta 14. Para eliminar essa repetição, foi substituída por uma pergunta distinta sobre como os restantes condutores devem facilitar a passagem de um veículo prioritário numa via congestionada, com base no artigo 39.º, n.º 2, do Código da Estrada. A nova pergunta não testa a possibilidade de ignorar sinais nem a prevalência das ordens dos agentes.

A pergunta 25 (reconhecer que doenças e medicamentos podem afectar a condução) e o Exame 3, pergunta 22 (precauções antes de conduzir), partilham o tema geral, mas avaliam competências diferentes: reconhecimento do risco e decisão preventiva. As restantes proximidades identificadas foram diferenciadas pela situação ou competência específica: pergunta 2 (utentes obrigados a utilizar a pista F13) vs. Exame 40, pergunta 22 (finalidade do sinal); pergunta 3 (avaria do semáforo) vs. Exame 32, pergunta 3 (cruzamento sem sinalização); pergunta 10 (recomendação de segurança do lugar central) vs. Exame 49, perguntas 19–20 (obrigações legais de retenção e banco traseiro); pergunta 15 (aptidão do veículo para circular em auto-estrada) vs. Exame 36, pergunta 23 (limite mínimo de velocidade); perguntas 18–19 (regra geral e excepção para utilização de outra via) vs. Exame 31, pergunta 4 (regra geral da via mais à esquerda); pergunta 21 (gesto manual para redução de velocidade) vs. Exame 1, pergunta 15 (interpretação de um gesto já executado); pergunta 22 (sinal D62 de visibilidade reduzida) vs. Exame 1, pergunta 9 (distância mínima de visibilidade reduzida).
## Resposta correcta por posição

Posições (A=1.ª … D=4.ª): **A=7, B=6, C=6, D=6**.

## Divergências relevantes face ao APK

1. **Pergunta 13 — pendente:** o ficheiro actualmente associado é G13 (táxi + R), mas a alternativa e a explicação referem G14 (P + táxi). A correspondência exacta deve ser confirmada no PDF oficial durante DADOS-079; a imagem não foi alterada nesta reconciliação.
2. **Pergunta 17:** a placa verde indica direcção/acesso a destinos identificados; não indica direcção para auto-estrada. A resposta foi corrigida para «Direcção».
3. **Pergunta 21:** o gesto ilustrado corresponde ao sinal regulamentar de redução de velocidade (braço horizontal, palma voltada para o solo, movimento vertical). A resposta foi corrigida para «Que pretende reduzir a velocidade».
4. **Pergunta 8:** o sinal E3 proíbe o trânsito de automóveis ligeiros em geral. A formulação do APK, limitada a ligeiros de passageiros, era demasiado estreita.
5. **Pergunta 10:** a explicação separa a obrigação legal de usar o banco traseiro da recomendação de preferência pelo lugar central quando a instalação é compatível.

## Integração na aplicação

A integração do Exame 2 foi feita pela FE-009: o script está ligado em `index.html`, o catálogo apresenta o Exame 2 como «Grátis» e a verificação headless anterior confirmou o carregamento das 25 imagens. A nota antiga que dizia faltar a tag e que o exame não estava acessível fica superada. A validação integral mais recente dos 51 exames passou; a confirmação visual do ecrã e a revisão da correspondência do sinal G13 na Q13 permanecem pendentes.

## Ficheiros e imagens

- Dados: `data/exames/exame2.js`
- Imagens: `public/exames/exame2/exame2_1.jpg` a `exame2_25.jpg`
- Origem extraída: `original/extraido/exame2.json` e `original/extraido/imagens/exame2/`


## Auditoria de qualidade dos sinais (DADOS-079, 2026-11-21)

As perguntas 2 (F13, p. 31), 8 (E3, p. 26), 9 (sinal combinado de 120 km/h durante o dia, p. 18), 20 (D27, p. 22), 22 (D62, p. 24) e 23 (E50, p. 29) foram substituídas por recortes isolados do PDF oficial, renderizados directamente a 600 DPI. As imagens mantêm o desenho, as cores e as proporções do documento; não houve ampliação artificial nem redesenho. A pergunta 13 continua com a imagem G13 (táxi + R), enquanto o enunciado/opção e a explicação referem parque de estacionamento para táxis (G14, P + táxi). A correspondência entre sinal, alternativa e explicação permanece por resolver na etapa final DADOS-079; não alterar a imagem nem a alternativa antes dessa verificação. A pergunta 17 mantém a fotografia da situação rodoviária e o painel direccional específico, pois o contexto/destinos não têm correspondência integral num sinal isolado.


## Revisão pedagógica complementar — 03-12-2026

- Q4 foi reformulada para perguntar pelo factor ligado ao comportamento dos utentes, evitando afirmar que é estatisticamente «o principal» sem fonte de dados.
- Q11 passou a apresentar uma situação de classificação de veículo, removendo a fórmula «Segundo o Código da Estrada» do enunciado; a definição legal e a referência ao art. 109.º, n.º 1, al. a), permanecem no mapa.
- A alternativa correcta da Q1 foi encurtada sem perder a regra de facilitar a passagem do veículo prioritário; a explicação conserva a regra completa.
- A distribuição de respostas mantém-se A=7/B=6/C=6/D=6. A validação CI da revisão aguarda conclusão.


## Revisão visual pendente — actualizada em 11-12-2026

- A Q13 utiliza actualmente o ficheiro G13. A imagem representa uma área reservada a táxis (veículo com identificação de táxi e letra R), enquanto a alternativa correcta está redigida como «parque de estacionamento para táxis». A distinção entre área reservada/paragem e parque de estacionamento deve ser confrontada com o PDF oficial antes de alterar imagem ou alternativa.
- Não foi alterado o sinal nesta etapa, por decisão do proprietário de adiar a integração/redistribuição de sinais para o final da Fase 2.


## Reconciliação DADOS-001 — 11-12-2026

A reserva antiga foi assumida por ChatGPT-1 ao abrigo da autorização do proprietário para retomar tarefas sem actividade recente. A classificação de duplicações com os Exames 3 e 4 foi concluída em DADOS-086; não foi necessário alterar perguntas nesta passagem. A integração FE-009 e a presença das 25 imagens estão confirmadas por registos anteriores e CI. A única divergência visual/conceptual ainda identificada neste mapa é a Q13 (imagem G13 vs alternativa/explicação G14), que permanece intencionalmente reservada a DADOS-079. Não foi alterada qualquer imagem nesta reconciliação.
