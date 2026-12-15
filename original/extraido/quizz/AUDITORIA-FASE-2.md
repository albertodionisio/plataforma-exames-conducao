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

## Estado
- **Concluído:** inventário estrutural dos 417 registos, contagem de alternativas, correspondência do texto da resposta com a alternativa indicada, presença de imagem/categoria, deteção de alternativas repetidas e grupos de alternativas iguais.
- **Pendente antes de fechar a Fase 2:** validação semântica individual das 417 imagens/respostas contra as pranchas do PDF; substituição fundamentada da imagem em falta; correção das perguntas 57, 314, 367 e 417; revisão pedagógica/ortográfica dos enunciados e alternativas; aprovação de cada alteração.
- **Integridade:** `quizz.json` original não foi alterado.

## Fontes do projeto
- `original/extraido/quizz/quizz.json`
- `original/extraido/quizz/mapeamento.csv`
- `original/extraido/quizz/RELATORIO.md`
- `sinais (5).pdf` (biblioteca de ficheiros)
- `CODIGO-DA-ESTRADA-REPUBLICAÇÃO.pdf` (biblioteca de ficheiros)
