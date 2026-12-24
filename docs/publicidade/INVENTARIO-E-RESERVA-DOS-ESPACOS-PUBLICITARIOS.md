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

O ficheiro `PENDENTE.md` regista uma estrutura anterior de **15 posições tipadas**. Regista também formatos 728×90, 300×250, 300×100, 250×250 e 350×220, e uma política histórica de elegibilidade por plano. A listagem nominal completa das 15 posições ainda tem de ser reconciliada com o código e o histórico antes de se declarar o inventário fechado. Não inventar rotas, identificadores ou localizações em falta.

| ID provisório | Página/localização conhecida | Dimensão | Formato | Estado |
|---|---|---:|---|---|
| ADS-CAT-TOP | Catálogo de exames — espaço inicial/topo | 728×90 | Display banner | Reservado; integração pendente |
| ADS-CAT-BOTTOM | Catálogo de exames — espaço inferior | 250×250 | Display | Reservado; integração pendente |
| ADS-QUIZ-TOP | Quiz de sinais — espaço superior | 728×90 | Display banner | Reservado; integração pendente |
| ADS-QUIZ-BOTTOM | Quiz de sinais — espaço inferior | 250×250 | Display | Reservado; integração pendente |

Os IDs acima são identificadores documentais provisórios para tornar as posições inequívocas. Devem ser alinhados com os IDs técnicos existentes, se estes forem recuperados no código/histórico; não criar duplicados.

### Inventário histórico ainda por localizar

As restantes posições que completam as 15 registadas em `PENDENTE.md` devem ser recuperadas uma a uma, incluindo rota, ponto exacto da página, dimensão e plano elegível. Os formatos 300×250, 300×100 e 350×220 constam do histórico, mas não se atribuem a uma página sem evidência.

## 3. Elegibilidade por plano — referência histórica

O `PENDENTE.md` regista a seguinte política para as 15 posições:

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

**Estado actual deste documento:** criado como registo central e com as quatro posições explicitamente confirmadas pelas instruções recentes. A reconciliação das restantes posições históricas e dos IDs técnicos continua pendente; não se afirma que os 15 pontos já foram todos recuperados.
