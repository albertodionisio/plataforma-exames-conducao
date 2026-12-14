# PENDENTE — geral e interface

Leia `INSTRUCOES.md` antes de reservar uma tarefa. Formato e protocolo estão lá.

## Geral (GER-)

**Decisão do proprietário (13/12/2026): GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043 aceites como válidas/concluídas. A confirmação prática dessas funcionalidades será feita pelo proprietário depois da compilação do APK; não são bloqueios activos nem devem voltar a ser listadas como pendentes.**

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





## GER-048 — Verificação do pacote Google Play enviado pelo dono (sem segredos)
- Estado: EM CURSO — Claude-GER048 — 2026-12-14 09:45 UTC+02 — ficheiros: docs/android/verificacao-pacote-google-play-2026-12-14.md (novo) — último sinal: 2026-12-14 09:45 UTC+02
- Pedido do dono (2026-12-14): publicar no repositório, para outra sessão verificar, o conteúdo dos dois pacotes «ESTRADA-JB - Google Play package». Os pacotes incluem a chave de assinatura (`signing.keystore`) e as palavras-passe, que **não** podem ir para um repositório público; o `.gitignore` também bloqueia `*.keystore`, `*.aab` e `.apk` do Android. Publica-se só um relatório com dados verificáveis e sem segredos.
- Onde mexer: só o ficheiro novo acima e o histórico.
- Pronto quando: o relatório está no repositório, sem chaves, palavras-passe nem binários, e confirmado no GitHub.
