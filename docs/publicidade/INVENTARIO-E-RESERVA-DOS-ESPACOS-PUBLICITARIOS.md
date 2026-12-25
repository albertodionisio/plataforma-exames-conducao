# Inventário e reserva dos espaços publicitários — ESTRADA-JB

> Documento de referência permanente. Este inventário é independente dos scripts, etiquetas, criativos e fornecedores de publicidade. Desactivar ou remover uma integração publicitária **não autoriza apagar as posições reservadas**.

## 1. Objectivo e regra principal

Este documento regista onde cada espaço publicitário pertence à interface, qual a sua dimensão, formato, elegibilidade por plano, fornecedor/zona quando confirmados e estado da integração.

A implementação deve separar sempre:

1. **Reserva do espaço:** posição estrutural identificada e preservada no produto.
2. **Contentor visual:** elemento apresentado nessa posição, conforme a política do plano e o estado da página.
3. **Entrega do anúncio:** script, etiqueta, API, zona e criativo do fornecedor.

Remover/desactivar anúncios significa suspender a entrega; não significa remover a reserva, o identificador, a localização ou a documentação da posição. Nenhuma posição pode ser eliminada ou deslocada sem decisão explícita e registo neste documento.

## 2. Inventário conhecido e pontos a reconciliar

O ficheiro `PENDENTE.md` regista uma estrutura anterior de **15 posições tipadas**. Regista também formatos 728×90, 300×250, 300×100, 250×250 e 350×220, e uma política histórica de elegibilidade por plano. A lista nominal de 15 posições foi recuperada de versões históricas e decisões posteriores. A correspondência de todas as posições com o código actualmente publicado continua a ser reconciliada; não inventar zonas nem declarar criativos activos sem prova.

| ID histórico | Página/localização | Dimensão | Formato | Estado actual |
|---|---|---:|---|---|
| `catalogo-superior` | Catálogo de exames — topo | 728×90 | Display | Reservado; integração a validar |
| `quiz-sinais-superior` | Quiz de Sinais — ecrã inicial | 728×90 | Display | Histórico recuperado; posição a validar |
| `catalogo-entre-exames` | Catálogo de exames — entre exames | 300×250 | Display | Histórico recuperado; posição a validar |
| `catalogo-inferior` | Catálogo de exames — inferior | 250×250 | Display | Reservado; integração a validar |
| `planos-superior` | Página de Planos — topo | 728×90 | Display | Histórico recuperado; posição a validar |
| `planos-entre-semanal-mensal` | Página de Planos — entre Semanal Completo e Mensal Básico | 728×90 | Display | Histórico recuperado; posição a validar |
| `planos-inferior` | Página de Planos — inferior | 350×220 | Display | Histórico recuperado; posição a validar |
| `resultado-exame-inferior` | Resultado do exame — inferior | 300×250 | Display | Histórico recuperado; posição a validar |
| `revisao-exame-superior` | Revisão do exame — superior | 300×250 | Display | Histórico recuperado; posição a validar |
| `revisao-entre-perguntas` | Revisão do exame — entre perguntas | 300×250 | Display | Histórico recuperado; posição a validar |
| `revisao-exame-inferior` | Revisão do exame — inferior | 300×250 | Display | Histórico recuperado; posição a validar |
| `codigo-estrada-cabecalho` | Código da Estrada — cabeçalho | 728×90 | Display | Dimensão actualizada em histórico; integração a validar |
| `sinais-transito-cabecalho` | Sinais de Trânsito — cabeçalho | 728×90 | Display | Dimensão actualizada em histórico; integração a validar |
| `quiz-configuracao-inferior` | Quiz de Sinais — configuração | 250×250 | Display | Reservado; integração a validar |
| `quiz-resultado-inferior` | Quiz de Sinais — resultado | 250×250 | Display | Histórico recuperado; posição a validar |

A tabela recupera os 15 registos que constavam do histórico da interface e das decisões posteriores. As quatro posições de catálogo/quiz reafirmadas mais recentemente têm prioridade de implementação. As restantes mantêm-se como reservas históricas: a localização e dimensão precisam de ser comparadas com a interface actual antes de ligar um criativo. Os nomes são chaves documentais; não provam que exista um script ou zona activo.

## 3. Elegibilidade por plano — referência histórica

O `PENDENTE.md` regista a seguinte política histórica para as 15 posições; confirmar cada elegibilidade no código actual antes de activar:

| Plano | Limite histórico de posições |
|---|---:|
| Free | 15 |
| Semanal Básico | 9 |
| Semanal Completo | 6 |
| Mensal Básico | 3 |
| Mensal Completo | 0 |

Esta tabela é uma referência histórica a validar contra as regras de subscrição actualmente implementadas. Não usar apenas a ordem da tabela para escolher posições: cada linha do inventário final deve declarar explicitamente os planos elegíveis. O Mensal Completo não deve receber contentores publicitários no DOM, conforme a regra anteriormente documentada.

## 4. Fornecedor e zonas confirmadas

| Fornecedor | Site/conta | Zona/formato | Estado documental |
|---|---|---|---|
| AdCash | Site `estrada-jb.onrender.com`, site ID `1680922` | Display 728×90 — zona `12583186` | Zona criada; integração/publicação a validar |
| AdCash | Site ID `1680922` | In-Page Push — zona `12583230` | Zona criada; foi indicada para quizzes; não confundir com um contentor Display 250×250 |

A existência de uma zona não prova que o anúncio esteja activo, que esteja ligado à posição correcta ou que esteja a servir impressões. Só marcar como activo após verificação técnica e de produção.

## 5. Estados normalizados

- **RESERVADO:** posição e localização documentadas; pode estar sem qualquer script ou criativo.
- **INTEGRAÇÃO PENDENTE:** fornecedor/zona ou ligação técnica ainda não configurados ou não verificados.
- **ACTIVO:** integração confirmada na posição correcta e validada no ambiente publicado.
- **SUSPENSO:** entrega de anúncios temporariamente desactivada; a reserva permanece.
- **A VALIDAR:** informação histórica incompleta ou conflito entre documentação e implementação.

A remoção de scripts não altera automaticamente o estado da reserva para removido. Não existe estado de apagado por simples desactivação do fornecedor.

## 6. Regras de implementação e recuperação

- Manter os identificadores estáveis das posições e os seus pontos de inserção.
- Não usar um único contentor genérico para substituir posições diferentes.
- Respeitar exactamente a dimensão e a proporção de cada formato; não deformar criativos.
- Não apresentar anúncios a planos não elegíveis.
- Distinguir indisponibilidade do fornecedor, ausência de criativo, posição suspensa e plano sem publicidade.
- Se a integração estiver desligada, preservar a reserva no código/documentação. A apresentação de um marcador vazio ou a ocultação visual depende da política de UX e do plano; não confundir ocultação visual com eliminação da posição.
- Antes de reintegrar, verificar cada posição contra este inventário, a zona do fornecedor e a página real.
- Actualizar este documento sempre que uma posição seja criada, movida, redimensionada, suspensa ou activada.

## 7. Critérios para fechar o inventário

O inventário só pode ser declarado completo quando as 15 posições históricas estiverem individualizadas e verificadas, cada uma com:

- ID técnico estável;
- rota/página e localização exacta;
- dimensão e formato;
- planos elegíveis;
- fornecedor e zona, se confirmados;
- estado actual;
- evidência de teste/publicação, quando activa.

**Estado actual deste documento:** as 15 posições históricas estão agora individualizadas no registo e na página Definições. A reconciliação dos IDs técnicos, da posição exacta, da elegibilidade por plano e da ligação a scripts/zonas continua pendente. Nenhum anúncio é marcado como activo.
