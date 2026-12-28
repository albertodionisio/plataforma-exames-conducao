# Acompanhamento contínuo — ESTRADA-JB

Esta pasta é o ponto de continuidade entre conversas e sessões de trabalho.

## Ficheiros

- [`PLANO-MESTRE.md`](PLANO-MESTRE.md): as oito fases e apenas o trabalho que ainda falta executar ou validar.
- [`HISTORICO-DE-CONCLUSAO.md`](HISTORICO-DE-CONCLUSAO.md): registo permanente das etapas que saíram do plano, com evidências e limitações.
  
## Regra de sincronização

1. Consultar o GitHub; nunca confiar apenas no contexto do chat.
2. Ler `INSTRUCOES.md` e respeitar as reservas e os IDs dos ficheiros `PENDENTE.md`.
3. O plano mestre é o roteiro geral; `PENDENTE.md` e `data/exames/PENDENTE.md` são a fonte detalhada das tarefas e reservas.
4. Uma etapa só é retirada do plano depois de concluída **e validada**. Não basta estar implementada ou ter CI aprovado quando falta validação visual do proprietário.
5. No mesmo commit que fecha uma etapa, actualizar os documentos operacionais, remover a pendência aplicável e acrescentar o registo no histórico permanente.
6. Nunca apagar entradas do histórico. O plano diminui; o histórico cresce.
7. Se o dono abrir um chat novo, basta indicar o repositório e pedir para continuar pelo `PLANO-MESTRE.md`; a sessão deve consultar novamente a branch e o estado remoto antes de agir.

## Branch e limites — decisão de 04/12/2026

A única branch de trabalho é `main`. Não criar branches, PRs nem Preview; não fazer merges. As alterações aprovadas na `main` são publicadas automaticamente em produção Render. A branch antiga `feat/cache-dupla-estrada` fica preservada sem integração, por não conter código necessário. Não apagar branches sem autorização expressa. Activar ePay Live ou publicar regras Firebase reais continua a exigir autorização expressa.


## Verificação automática — GER-041

O workflow **Validar acompanhamento** executa em cada push à `main` e pode ser iniciado manualmente. Verifica a presença dos cinco documentos centrais, as oito fases, IDs duplicados nas listas activas, tarefas sem estado, tarefas concluídas ainda em pendências e referências do plano sem registo nas pendências/históricos.

A verificação é deliberadamente não destrutiva: **não altera documentos, não fecha tarefas, não transfere reservas e não infere conclusão a partir de alterações de código**. Se falhar, corrigir os documentos com evidência, respeitando o proprietário de cada reserva, e voltar a publicar.


## Índice automático das fases e tarefas

O ficheiro `INDICE-TAREFAS.md` é gerado pelo script `scripts/gerar-indice-acompanhamento.js` em cada push à `main`. Resume as oito fases, lista as tarefas abertas de `PENDENTE.md` e `data/exames/PENDENTE.md`, mostra o estado e a origem de cada ID e é actualizado automaticamente pelo workflow. Não editar o índice à mão. Os ficheiros de pendências e o Plano Mestre continuam a ser as fontes oficiais; o índice não fecha nem altera reservas.


**Decisão do proprietário (28/12/2026):** Render é a plataforma única de alojamento e publicação deste projecto. Frontend `estrada-jb` e backend `estrada-jb-api` estão ligados à `main`. Não usar Vercel.
