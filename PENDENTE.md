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

## PUB-002 — integração publicitária AdCash
- Estado: EM CURSO — ChatGPT-1 — 19/12/2026 14:00 +02:00 — ficheiros: `app.js`, `config.js`, `public/quiz-sinais.js`, `public/assinaturas/planos.js`, `styles.css`, `index.html`, `public/ad-policy.js`, testes e documentação — último sinal: 19/12/2026 14:00 +02:00. Âmbito alargado por autorização do proprietário: concluir a arquitectura de espaços e a política progressiva por plano, sem integrar scripts nem IDs AdCash.
- Parcial concluído: os espaços estão tipados por formato e tamanho proporcional — Display 300×250 para posições gerais e planos; Display 250×250 para o Quiz de Sinais; Display 300×100 para cabeçalhos dos leitores. Os contentores não reservam altura enquanto estiverem vazios; quando activados, respeitam a proporção do formato e não criam margens/alturas genéricas excessivas.
- Próximo passo: o proprietário vai apagar as zonas antigas no painel AdCash e criar as novas individualmente. Integrar cada zona apenas depois de receber o respectivo código oficial completo (biblioteca e tag da zona), confirmar o formato/tamanho indicado pelo painel e associá-la exclusivamente aos espaços compatíveis. Não reutilizar IDs antigos nem reactivar Pop-Under sem nova instrução.
- A integração só será considerada concluída depois de cada zona nova estar ligada ao formato correcto, os testes passarem e a entrega visual ser confirmada.