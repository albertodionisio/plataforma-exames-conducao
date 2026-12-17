# PENDENTE — geral e interface

Leia `INSTRUCOES.md` antes de reservar uma tarefa. Formato e protocolo estão lá.

## Geral (GER-)

**Decisão do proprietário (13/12/2026): GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043 aceites como válidas/concluídas. A confirmação prática dessas funcionalidades será feita pelo proprietário depois da compilação do APK; não são bloqueios activos nem devem voltar a ser listadas como pendentes.**

## GER-048 — Corrigir falso positivo no validador do plano-mestre
- Estado: EM CURSO — ChatGPT — 17-12-2026 07:30 +0200 — ficheiros: scripts/validar-acompanhamento.js, scripts/testar-acompanhamento.js, PENDENTE.md, HISTORICO.md — último sinal: 17-12-2026 07:30 +0200
- Problema confirmado: o validador classifica qualquer etapa cujo texto de estado comece por CONCLUÍDA como tarefa concluída indevidamente mantida no plano, mesmo quando a etapa está explicitamente concluída por aceitação do proprietário e a própria secção indica validações práticas posteriores. A Etapa 3.2 provoca actualmente este falso positivo.
- Pronto quando: a regra distingue uma etapa realmente encerrada de uma etapa aceite/implementada cuja validação prática está explicitamente adiada; os testes cobrem ambos os casos; os workflows de acompanhamento e Firebase passam no commit final.
- Cuidados: não remover etapas do plano nem alterar o estado de GER-037; não reabrir validações práticas já aceites pelo proprietário; trabalhar apenas na main.
- Parcial: identificada a expressão demasiado ampla no validador e reproduzido o falso positivo com a Etapa 3.2. O run 49981485392 falhou por este motivo; o teste de integração Firebase run 49981485344 está em repetição após falha isolada do Emulator Suite.

## GER-039 — Fase 5.2: pacote Android (TWA) ESTRADA-JB
- Estado: AGUARDA O PROPRIETÁRIO — única acção actualmente necessária: compilar/gerar o APK no PWABuilder e enviar a impressão digital SHA-256 do certificado de assinatura. Depois disso, a equipa executa o gerador de `assetlinks.json`, publica a associação e prepara a validação final.
- Guia: `docs/android/GUIA-GERAR-APK.md`. Decisões aprovadas: TWA, APK directo, pacote `mz.estradajb.app` e orientação do ecrã.
- Preparação já presente na `main`: manifesto, ícones, `scripts/gerar-assetlinks.js`, configuração de `/.well-known/` e guia. Este ambiente não consegue compilar o APK (sem Android SDK/rede de build).
- **Pendente do proprietário:** gerar o APK e fornecer a SHA-256. Não guardar keystore nem palavras-passe no repositório.
- Cuidados: nunca guardar a chave de assinatura (keystore) nem palavras-passe no repositório; sem Google Play nem custos sem autorização.

## Validações práticas — depois da compilação do APK
- Os testes manuais e a confirmação prática de GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043 ficam agrupados para execução pelo proprietário directamente na versão APK instalada.
- Incluem: alternância de contas/cache, sincronização entre dispositivos, acesso e desempenho, apresentação visual e os dois testes ePay Sandbox (fluxo completo e retry/idempotência).
- Estas verificações não são tarefas para executar agora nem bloqueiam a compilação. Não efectuar pagamentos Live nem alterar preços/credenciais.
