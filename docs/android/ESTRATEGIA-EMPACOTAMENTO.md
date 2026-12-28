# Fase 5.1 — Estratégia de empacotamento Android (GER-038)

**Estado: APROVADA em 2026-12-09 («Então podes fazer»). Implementação na GER-039.**

**Decisões registadas (opções recomendadas aprovadas):**
1. Opção A — TWA.
2. Distribuição inicial: ficheiro APK directo. Google Play fica para depois e só com autorização expressa (custo).
3. Nome do pacote: `mz.estradajb.app` (**não é permanente enquanto não houver publicação em loja; confirmar antes de uma eventual Play Store**).
4. Orientação: segue o ecrã do telemóvel (`orientation: any`). O selector Auto/Vertical/Horizontal fica por verificar na 5.2.

## Ponto de partida (registo histórico de 2026-12-09)
- Na data da auditoria inicial, o produto era publicado em Vercel. Esta descrição é histórica e foi substituída pela decisão de 28/12/2026: Render é o único alojamento oficial. O manifesto, `service-worker.js` e cache própria (GER-023) permanecem no projecto.
- Login Google com o botão oficial Google Identity Services; checkout ePay por redirecionamento para `checkout.epay.co.mz`; dados por conta no Firebase.
- O manifesto ainda não tem `id`, `scope`, `orientation`, `lang`, ícone maskable nem atalhos. Existe apenas ícone 192 e 512.
- Não há nenhum trabalho de empacotamento Android no GitHub: sem tarefa, branch, PR, ficheiros ou commits. As menções a «APK» nos `PENDENTE.md` referem-se à app original usada como fonte das perguntas dos exames 1–30.

## Opções
| | A. TWA (app que abre o site em Chrome, sem barra) | B. Capacitor (WebView + plugins nativos) | C. Só PWA instalável |
|---|---|---|---|
| Reutiliza o site sem duplicar lógica | Sim, 100% | Sim, mas com cópia dos ficheiros na app | Sim |
| Actualizações | Imediatas (o site é o que está em produção) | Exigem nova versão da app (ou configuração extra) | Imediatas |
| Login Google | Igual ao Chrome (já validado) | A Google bloqueia login OAuth em WebView: exige plugin nativo + SHA-1 no Firebase | Igual ao Chrome |
| Pagamento ePay | Igual ao Chrome | Deve abrir no navegador externo; retorno à app a configurar | Igual ao Chrome |
| Orientação Auto/Vertical/Horizontal | Só por manifesto; selector dentro da app a verificar (o bloqueio por JavaScript no Chrome só funciona em ecrã inteiro) | Suportada por plugin | Idem TWA |
| Esforço e manutenção | Baixo | Médio/alto (Android SDK, dependências, actualizações) | Mínimo |
| Distribuição | APK directo ou Play Store | APK directo ou Play Store | Instalar pelo Chrome |

## Recomendação: A (TWA)
É a que mantém o que já foi validado (login, pagamentos, cache, sincronização) sem reescrever nada, é a mais barata de manter e permite publicar correcções sem nova versão da app. Capacitor só se passar a ser necessária uma função nativa que a TWA não dê (por exemplo, orientação forçada obrigatória).

## O que preparar no site (sem custo e sem risco; só depois de aprovado)
1. Completar `manifest.webmanifest`: `id`, `scope`, `lang`, `orientation` (a decidir), ícone maskable, atalhos (Exames, Sinais).
2. Ficheiro `/.well-known/assetlinks.json` com a impressão digital da chave de assinatura (só existe depois de a chave ser criada).
3. Verificar que o service worker e o cache não interferem com `/.well-known/` nem com `/api/`.

## Limites desta sessão
O ambiente de trabalho não tem acesso à rede nem ao Android SDK: **não é possível gerar, assinar ou instalar um APK aqui**. O empacotamento é feito no computador do proprietário ou com o serviço PWABuilder, e a instalação e os testes (5.3) têm de ser em telemóvel real.

## Decisões que cabem ao proprietário
1. Aprovar a opção A (TWA)?
2. Distribuição: apenas ficheiro APK enviado directamente (grátis, mas o Android avisa de «origem desconhecida» e não há actualização automática) ou também Google Play (exige conta de programador paga; confirmar o valor actual no site da Google antes de decidir)?
3. Nome do pacote Android (por exemplo `mz.estradajb.app`): **é permanente** depois de publicado.
4. Orientação: seguir o ecrã do telemóvel, ou fixar vertical?

## Critério de saída da 5.1
Decisões 1–4 aprovadas e registadas aqui. Só então se inicia a 5.2.


## Estado operacional actualizado — 28/12/2026

- Alojamento oficial e origem a empacotar: `https://estrada-jb.onrender.com`.
- Identificador aprovado para o APK directo: `mz.estradajb.app`.
- O pacote assinado analisado em 14/12/2026 usava outro Package ID e URL Vercel; não pode fornecer a associação digital do pacote aprovado.
- A associação `assetlinks.json` fica sem declarações até receber a SHA-256 do certificado que assina o APK definitivo `mz.estradajb.app`. Não inventar nem reutilizar impressões digitais de outro pacote.
- O ambiente de trabalho não assina nem instala APK. A compilação/assinatura e o envio da impressão digital pública continuam a depender do proprietário.
