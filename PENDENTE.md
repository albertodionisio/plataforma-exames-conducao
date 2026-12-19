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
- Estado: EM VALIDAÇÃO — 19/12/2026. A arquitectura e a política progressiva por plano estão implementadas. A zona Display 300×250 (ID `12576058`) está integrada em `inicio-inferior`; a segunda zona Display 728×90 (ID `12576042`) foi integrada em `catalogo-superior`. Falta confirmar o deployment Vercel e a renderização real de cada zona no navegador.
- Parcial: implementadas 13 posições tipadas e a escala 13/9/6/3/0. O adaptador `public/adcash.js` carrega a biblioteca oficial uma vez e chama `aclib.runBanner` para a zona `12576058` apenas em `inicio-inferior`; a zona 728×90 `12576042` foi integrada exclusivamente em `catalogo-superior`, através de `public/adcash-catalogo.js`. A renderização e a ocupação visual das duas zonas ainda não foram confirmadas.
- Estrutura implementada: 13 posições tipadas — Display 300×250 (oito posições gerais, planos, resultado e revisão) e Display 728×90 (uma posição no catálogo), Display 300×100 (cabeçalhos dos dois leitores) e Display 250×250 (configuração e resultado do Quiz de Sinais). Cada espaço usa a dimensão exacta do formato, adapta a largura ao ecrã sem deformar a proporção e fica oculto/sem altura enquanto não existir criativo.
- Política: Free = 13 posições; Semanal Básico = 9; Semanal Completo = 6; Mensal Básico = 3; Mensal Completo = 0. O Mensal Completo não recebe sequer contentores publicitários no DOM, para que o conteúdo ocupe o espaço normalmente. O estado da subscrição é validado antes de autorizar posições; durante a validação ou falha de leitura, os espaços ficam ocultos.
- A biblioteca AdCash e os adaptadores das zonas `12576058` (300×250, início) e `12576042` (728×90, catálogo) estão integrados. Não reutilizar estes IDs noutras posições e não adicionar Pop-Under. Aguardam-se as confirmações visuais individuais antes de receber/integrar a próxima zona.
- Próximo passo: confirmar no deployment Vercel os dois formatos nas respectivas posições: 300×250 no início e 728×90 no topo do catálogo, verificando responsividade, overflow e ausência de espaço vazio quando não houver criativo. Só depois avançar para outra zona.