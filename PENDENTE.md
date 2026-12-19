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
- Estado: EM VALIDAÇÃO — 19/12/2026. A arquitectura e a política progressiva por plano estão implementadas. A primeira zona oficial Display 300×250 (ID `12576058`) foi integrada apenas na posição `inicio-inferior`; falta confirmar o deployment Vercel e a renderização real no navegador antes de associar mais zonas ou posições.
- Parcial: implementadas 13 posições tipadas e a escala 13/9/6/3/0. O adaptador `public/adcash.js` carrega a biblioteca oficial uma vez e chama `aclib.runBanner` para a zona `12576058` apenas em `inicio-inferior`; a zona 728×90 `12576042` não foi integrada. A renderização e a ocupação visual ainda não foram confirmadas.
- Estrutura implementada: 13 posições tipadas — Display 300×250 (nove posições gerais, catálogo, planos, resultado e revisão), Display 300×100 (cabeçalhos dos dois leitores) e Display 250×250 (configuração e resultado do Quiz de Sinais). Cada espaço usa a dimensão exacta do formato, adapta a largura ao ecrã sem deformar a proporção e fica oculto/sem altura enquanto não existir criativo.
- Política: Free = 13 posições; Semanal Básico = 9; Semanal Completo = 6; Mensal Básico = 3; Mensal Completo = 0. O Mensal Completo não recebe sequer contentores publicitários no DOM, para que o conteúdo ocupe o espaço normalmente. O estado da subscrição é validado antes de autorizar posições; durante a validação ou falha de leitura, os espaços ficam ocultos.
- A biblioteca AdCash e o script da zona `12576058` estão agora integrados. Não integrar a zona `12576042` (728×90), não reutilizar a zona 300×250 noutras posições e não adicionar Pop-Under. Aguardam-se a confirmação visual desta primeira zona e novos códigos para as próximas integrações.
- Próximo passo: confirmar no deployment Vercel que o anúncio 300×250 aparece correctamente na posição inicial, sem overflow nem espaço vazio quando não houver criativo. Só depois avançar para outra zona.