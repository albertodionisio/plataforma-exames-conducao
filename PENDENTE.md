# PENDENTE — geral e interface

Leia `INSTRUCOES.md` antes de reservar uma tarefa. Formato e protocolo estão lá.

## Geral (GER-)

**Decisão do proprietário (13/12/2026): GER-035, GER-023, GER-037, FE-002, GER-012 e GER-043 aceites como válidas/concluídas. A confirmação prática dessas funcionalidades será feita pelo proprietário depois da compilação do APK; não são bloqueios activos nem devem voltar a ser listadas como pendentes.**

## GER-044 — Rodapé e assinatura do splash em baixo (pedido do proprietário, 18/12/2026)
- Estado: IMPLEMENTADO NA MAIN — validação visual final no dispositivo após publicação.
- Rodapé global: layout flexível de página; o conteúdo ocupa o espaço disponível e o rodapé desce para a zona inferior, mantendo espaço para a barra de navegação fixa e a área segura do dispositivo. Leitores de documentos continuam sem rodapé.
- Splash: ícone preservado no centro do ecrã, com o mesmo tamanho; assinatura completa posicionada na zona inferior, respeitando a área segura. Animações, cores e duração mantidas.
- Detalhes e imagens: `docs/anexos/2026-12-18_rodape-e-splash-devem-ficar-em-baixo.md` e `docs/anexos/2026-12-18_splash-assinatura-deve-ir-para-baixo.png`.
- Ficheiros alterados: `styles.css`, `splash.css`.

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

## PUB-001 — espaços publicitários AdSense (web)
- Estrutura integrada na main: página inicial, catálogo de exames, configuração e resultado do Quiz de Sinais, resultado e revisão dos exames, e cabeçalhos dos leitores do Código da Estrada e Sinais de Trânsito.
- Os espaços ficam ocultos até serem associados a identificadores reais de blocos AdSense; não apresentam publicidade fictícia nem interrompem perguntas, respostas ou leitura dos documentos.
- O carregamento do AdSense foi condicionado à versão web em navegador; a aplicação instalada/TWA não carrega o script, ficando reservada à integração própria do AdMob.
- Primeiro bloco criado no AdSense e associado à posição inferior da página inicial: `ESTRADA-JB-Web-Inicio` (`data-ad-slot=3424025947`). O script global da conta já existe no `head`; não foi duplicado.
- Restantes posições continuam ocultas até serem criados blocos próprios para elas. A revisão do site e a exibição real continuam dependentes do Google.
