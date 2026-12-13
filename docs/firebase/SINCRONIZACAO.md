# Sincronização multi-dispositivo (GER-037)

Permite retomar o exame em curso e ver histórico/último resultado noutro dispositivo, com a mesma conta.

- **Endpoint:** `GET/POST /api/sync/state` (`api/sync/state.js`, lógica em `lib/sync.js`). Exige `Authorization: Bearer <idToken Firebase>`; só lê e escreve dados do UID do token.
- **Armazenamento:** colecção `exam_attempts` (Firestore, só Admin SDK; as regras continuam a negar escrita ao cliente). Documentos: `{uid}__p{n}` (exame em curso n) e `{uid}__hist` (histórico, último resultado, instante de fecho por exame).
- **Conflitos:** ganha o registo mais recente (`updatedAt` do cliente, limitado a relógio do servidor + 5 min). Um exame terminado noutro dispositivo bloqueia envios mais antigos desse exame (resposta 409). Resultados são idempotentes pelo `id`.
- **Transacções Firestore:** todas as leituras (`get`) são concluídas antes da primeira escrita (`set`/`delete`), incluindo ao registar um resultado e apagar o progresso.
- **Validação:** apenas exames 1–51; cada estado e resultado tem exactamente 25 perguntas. As origens das perguntas, quando presentes, têm de identificar exames 1–51 e perguntas 1–25, sem repetições no mesmo exame; a versão da distribuição é limitada ao intervalo suportado. O resultado sincronizado também é validado quanto à coerência entre respostas, certas, erradas e em branco; a nota tem de corresponder a 0,8 valores por resposta certa, na escala 0–20, e o estado de aprovação tem de corresponder ao limiar de 18 valores.
- **Retenção:** 20 resultados no histórico; um exame em curso por número de exame (1–51); o exame em curso é apagado quando o resultado chega. Não há apagamento automático por tempo.
- **Falhas:** se a rede ou o servidor falharem, o exame continua a funcionar e guardado no dispositivo; o cliente volta a tentar no envio seguinte e ao voltar ao separador. Mensagens de erro nunca incluem dados de outras contas.
- **Cliente:** `app.js` (secção «Sincronização multi-dispositivo»). Envia 1,5 s depois de cada resposta, envia o resultado ao terminar e lê o estado ao iniciar sessão e ao voltar ao separador.
- **Testes:** `scripts/testar-sync.js` (validação do modelo, isolamento por UID, conflitos, idempotência e limites) e `scripts/testar-sync-api.js` (autenticação pelo token, rejeição de UID injectado no corpo, método, tamanho e JSON). O fake Firestore de `scripts/testar-sync.js` também impõe a ordem de leituras antes de escritas; asserts GER-037 em `scripts/testar-fluxo.js` (cliente).
