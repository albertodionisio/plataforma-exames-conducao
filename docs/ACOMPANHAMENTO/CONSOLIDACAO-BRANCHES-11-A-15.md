# Consolidação das branches 11 a 15

Data: 4 de Dezembro de 2026

Esta consolidação aproveita selectivamente o conteúdo das cinco branches analisadas, sem importar históricos divergentes nem ficheiros temporários para a raiz do projecto.

## Resultado por branch

| Posição | Branch | Tratamento |
|---:|---|---|
| 15 | `work/DADOS-067-exame40-situacoes` | Conteúdo útil integrado na `main`: reformulação das 25 perguntas do Exame 40 e actualização do respectivo mapa de rastreabilidade. |
| 14 | `teste-acesso-claude-2` | Sem ficheiros exclusivos a integrar; branch sem alterações de conteúdo em relação à base comparada. |
| 13 | `teste-acesso-claude` | O ficheiro temporário `TESTE_ACESSO.txt` apenas confirma um teste de escrita e indica que pode ser removido; não foi copiado para a aplicação. |
| 12 | `test/integracao-chatgpt` | O documento temporário confirma criação de ficheiro/commit e declara não alterar código funcional; evidência resumida neste registo. |
| 11 | `test/chatgpt-write-access-2026-11-13` | O documento temporário confirma permissões de escrita do conector; evidência resumida neste registo. |

## Ficheiros integrados

- `data/exames/exame40.js`
- `docs/referencias-exames/exame40-mapeamento.md`

A integração preservou as 25 perguntas, as quatro alternativas, os índices de resposta correcta e as explicações. O mapa mantém a rastreabilidade normativa e documenta as imagens e correspondências do Exame 40.

## Limites desta integração

- Não foi importado o histórico antigo das branches, que diverge substancialmente da `main`.
- Não foram copiados ficheiros de teste de permissões para a aplicação.
- `data/exames/PENDENTE.md` não foi alterado nesta operação.
- A integração do conteúdo não equivale à validação visual em navegador; essa validação continua a exigir confirmação própria.
