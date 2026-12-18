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
- Estado: AGUARDA CONFIGURAÇÃO DA CONTA E VALIDAÇÃO DAS RESTRIÇÕES DE CONTEÚDO.
- A integração Google AdSense foi retirada do código. Não carregar scripts, publisher IDs ou blocos AdSense.
- Estrutura dos espaços preparada na `main`, todos ocultos até serem associados aos códigos oficiais das zonas AdCash: início inferior; catálogo superior, entre Exames 27/28 e inferior; planos entre Semanal Completo e Mensal Básico; resultado do exame inferior; revisão superior, antes da Pergunta 1, entre Perguntas 17/18 e inferior; Quiz de Sinais (configuração e resultado); cabeçalho dos leitores Código da Estrada e Sinais de Trânsito.
- Próxima etapa: receber os códigos oficiais das zonas AdCash e confirmar com o suporte/configuração da rede a exclusão de campanhas e criativos adultos antes de activar qualquer anúncio. Não modificar o conteúdo dos tags Adcash nem tentar filtrar criativos por código, porque isso pode contrariar as regras da rede.
- A publicidade será carregada pela versão web da plataforma, também apresentada na aplicação instalada/TWA; não é necessária integração AdMob para este modelo web. Confirmar previamente que os formatos e termos AdCash permitem inventário dentro da aplicação.
- Preferência de implementação: formatos Display/Native não intrusivos; não usar pop-under, redireccionamentos, interstitials ou formatos que interrompam exames e leitura.