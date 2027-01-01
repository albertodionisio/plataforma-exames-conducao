## 2026-12-29 — GER-054 — PayTED C2B/B2C e gestão de fornecedores — IMPLEMENTAÇÃO TÉCNICA CONCLUÍDA

- Pesquisa da documentação oficial PayTED confirmou a separação C2B (checkout/recebimentos de assinaturas) e B2C (transferências para M-Pesa/e-Mola), incluindo os endpoints documentados, webhook HMAC, exigência de aprovação B2C, limites publicados e modelo de taxas.
- Criada a página administrativa «Formas de pagamento», com cartões e links oficiais PayTED/ePay, estados C2B/B2C, ambiente e configuração; a ePay permanece activa por omissão.
- Integrado checkout PayTED opcional para assinaturas com idempotência, webhook assinado, consulta por ID e reconciliação no motor de pagamentos existente. A selecção depende de `SUBSCRIPTION_PAYMENT_PROVIDER=payted` e `PAYTED_C2B_ENABLED=true`.
- Integrado adaptador B2C para transferências individuais e painel administrativo «Enviar PayTED» após aprovação do pedido. Adicionado modo automático opcional após pedido do afiliado, controlado por `PAYTED_AUTO_PAYOUT_ENABLED`, desligado por omissão e dependente das flags B2C e aprovação escrita do fornecedor.
- Tentativas de transferência com timeout/resposta ambígua ficam bloqueadas para evitar pagamentos duplicados; a confirmação final é reconciliada no portal PayTED, porque a documentação pública consultada não descreve endpoint B2C de consulta de estado nem contrato batch API.
- Preservados os níveis de comissão, o desconto interno de 21%, o mínimo de 225 MT, o ledger e os fluxos ePay existentes.
- A validação local do painel não faz chamadas financeiras nem afirma conectividade de rede sem endpoint de health documentado.
- CI Firebase run [52474215505](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52474215505) SUCCESS, incluindo os testes PayTED/afiliados e Firebase Emulator. CI router Render run [52474037718](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52474037718) SUCCESS.
- Frontend e backend Render confirmados LIVE no commit `c26b21be90f32cc242670761daa29509cb5370bf`.
- Nenhuma credencial foi copiada para o código ou configurada no Render; auditoria confirmou ausência de variáveis PAYTED. A Secret Key Sandbox visível na captura deve ser regenerada; o App ID numérico, webhook secret, elegibilidade individual, taxas exactas e aprovação B2C dependem de acções/confirmações do proprietário e PayTED.
- Não foram executados pagamentos, transferências reais, testes Live ou alterações à configuração ePay.
- Documentação: `docs/admin/PAYTED-INTEGRACAO.md` e `docs/afiliados/IMPLEMENTACAO.md`.

## 2026-12-28 — DEF-008 — Definições, Ajuda, Planos e documentação legal — IMPLEMENTAÇÃO TÉCNICA CONCLUÍDA

- Definições: carregados Firebase App/Auth/Firestore; o utilizador autenticado consulta apenas `subscriptions/{uid}` e vê plano, exames, validade, período de tolerância e estados sem subscrição/erro. Não se assume acesso pago perante dados inválidos.
- Preferências: tema claro/escuro persistido e notificações locais com suporte, autorização, activação/desactivação e teste; sem prometer push.
- Aprendizagem: histórico local validado; estados vazios/erros explícitos; perguntas guardadas e controlos ainda não implementados permanecem identificados como indisponíveis, sem botões falsos.
- Ajuda/feedback: FAQ e atalhos com destinos verificados; formulário exige sessão Firebase, consentimento com ligação à Política de Privacidade, validação, limite anti-abuso e bloqueio de submissões duplicadas; estado de envio/erro/sucesso explícito.
- Planos: preservado resumo dinâmico dos cinco pacotes e checkout ePay com idempotência e validação de URL. Termos e Política de Privacidade ampliados e mantidos como projectos, não aprovados juridicamente.
- Alojamento/auth: removida a configuração OAuth exclusiva de Vercel e o redireccionamento de previews; Firebase usa domínio padrão e proxy Render. O domínio `estrada-jb.onrender.com` deve ser confirmado em Firebase Authentication pelo proprietário.
- Inventário publicitário mantido apenas como registo textual de 15 posições históricas/reservadas. Não foram criados placeholders de anúncios nem alterada a integração AdCash, pois o bloco 3 permanece adiado.
- CI «Validar definições» run [52327250210](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52327250210) SUCCESS; «Validar integração Firebase» run [52327250197](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52327250197) SUCCESS, incluindo Authentication/Firestore nos emuladores; «Validar acompanhamento» run [52327250086](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52327250086) SUCCESS.
- Frontend e backend Render foram confirmados LIVE na `main`; a implementação funcional está no commit `40170e89e18f902e4c2689fbd4b3ec2046ecfb56`, seguida por actualizações documentais.
- Pendências exclusivamente externas: confirmar domínio Render em Firebase Auth; confirmar factos/revisão jurídica dos documentos; validação visual global do proprietário. A publicidade continua adiada e não é bloqueio desta etapa.

## 2026-12-28 — ARQ-001 — Arquitectura e Central Financeira — IMPLEMENTAÇÃO E VALIDAÇÃO AUTOMÁTICA CONCLUÍDAS

- Consolidado o backend Node no Render através do dispatcher `server.js`; os 17 módulos API estão ligados por 22 combinações método/rota, sem duplicação ou módulo ausente detectado na auditoria.
- CI «Validar router Render» run [52315191544](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52315191544) SUCCESS: rotas, corpo bruto, CORS, limite JSON e `/healthz`; validação HTTP das rotas protegidas sem token confirmou respostas 401.
- CI financeiro/ePay run [52315184475](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52315184475) SUCCESS: autorização administrativa, cálculos/ledger, dashboards, sincronização ePay, idempotência, estados terminais/reversões e emuladores.
- Frontend e backend Render foram confirmados LIVE no commit `9a04518de89910f3215c9a5f6bc7fae688235e79`.
- Os mocks dos testes foram alinhados com os endpoints Render; não foram alterados segredos/credenciais nem efectuadas compras, reembolsos ou transferências reais.
- Limite residual: o proprietário ainda pode efectuar validação visual autenticada da Central Financeira e, se autorizar, uma transacção ePay real controlada para verificar callback/reconciliação. Esta validação não mantém ARQ-001 como frente de desenvolvimento activa.
- PawaPay não foi activada; a arquitectura de payouts permanece desacoplada para futura credencial/fornecedor.

## 2026-12-25 — INF-001 — Integração do router e publicação no Render — CONCLUÍDA

- O backend Node do Render passou a encaminhar as APIs já existentes no repositório: autenticação, pagamentos, sincronização, afiliados e administração. Os 17 módulos JavaScript em `api/` foram conferidos contra o mapa de rotas de `server.js`; as nove combinações de método/rota dos seis módulos de afiliados estão incluídas.
- Mantidos os métodos e a protecção por Firebase; o router continua a preservar o corpo bruto de callbacks/webhooks e a validar CORS. Não foram alterados os módulos reservados de pagamentos/afiliados nem as credenciais Live nesta tarefa.
- Smoke test HTTP automatizado acrescentado ao workflow `Validar router Render`: `/healthz` responde 200 com o identificador esperado; 16 combinações protegidas de pagamentos, sincronização, afiliados e administração rejeitam pedidos sem sessão com 401; CORS aceita `https://estrada-jb.onrender.com` e `https://plataforma-exames-conducao.vercel.app`, e rejeita uma origem não autorizada com 403.
- Workflow `Validar router Render` run [51735314338](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/51735314338) SUCCESS e workflow `Validar acompanhamento` run [51735314340](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/51735314340) SUCCESS no commit `67283f5`. O workflow Firebase run [51735136535](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/51735136535) terminou SUCCESS no commit `28c2483`, incluindo os testes financeiros, ePay, afiliados e Firebase Emulator.
- Render confirmou os dois serviços LIVE no commit `67283f5eb0caa70ab632360323c498b3c287314e`: backend `dep-dcn0a5h42hec73bk6270` e frontend `dep-dcn0a5h42hec73bk6210`. Ambos continuam ligados ao repositório GitHub, branch `main`, com auto-deploy por commit.
- Limites desta conclusão: os pedidos às APIs protegidas foram feitos sem token, para provar encaminhamento e recusa de acesso anónimo; não substituem testes funcionais com a conta do proprietário/afiliado. Não foram efectuados pagamentos Live, reembolsos ou levantamentos, nem foram testados avisos reais assinados da ePay. Esses testes permanecem nas tarefas BE-003/FE-016 e dependem das credenciais e validação do proprietário.
- Infraestrutura: o serviço backend foi criado manualmente no Render e tem auto-deploy activo; o `render.yaml` continua a declarar o frontend estático. Não foi criado um segundo serviço nem alterada a configuração do Blueprint, para evitar duplicação. A gestão declarativa do backend pode ser tratada separadamente.
- As variáveis `EPAY_SECRET_KEY`, `EPAY_WEBHOOK_SECRET`, `PHONE_AUTH_PEPPER` e `ADCASH_REPORTING_API_TOKEN` não aparecem na lista de variáveis directas consultada para o backend Render. Essa listagem não inclui grupos de ambiente ligados; confirmar no painel antes de as considerar em falta. A migração de código/rotas não significa que pagamentos, autenticação por telefone ou relatórios AdCash estejam operacionalmente activos.
- Commits desta etapa: `9f3294f`, `7860067`, `59798f0`, `805a7ac`, `28c2483`, `67283f5`.

## 2026-12-24 — FIN-002 — Dashboard ePay · Recebimentos — CONCLUÍDA NO CÓDIGO E TESTES

- Acrescentado o separador «ePay · Recebimentos» ao GER-048, com saldo disponível/em maturação/em trânsito, bruto/taxa/líquido reais quando completos, estados, referências, ID ePay, método, pesquisa, filtros por período/estado, paginação, exportação CSV e sincronização.
- Reutilizadas as APIs existentes `/api/admin/overview`, `/api/admin/list` e `/api/admin/epay-sync`; não foi criada função Serverless adicional.
- A documentação oficial ePay foi consultada e registada: `GET /payments` paginado; `fee`/`net_amount` reais após pagamento; `GET /balance` apenas de leitura, com saldo disponível/em maturação/em trânsito. A listagem API cobre pagamentos criados por API, não necessariamente vendas por links/montra/balcão.
- Teste estático dedicado do dashboard ePay passou; sincronização ePay, consulta de saldo, listagem/paginação, agregação de assinaturas, autorização administrativa, integração ePay sem chamadas externas e testes Firebase/Firestore nos emuladores passaram.
- Workflow Firebase run `51569380197` terminou SUCCESS no commit `2be7227628f3427d933fa4900150732e4e94c927`: https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/51569380197
- **Não publicado:** o deployment Production continua sujeito ao limite Vercel Hobby de 12 Serverless Functions. A sincronização real da conta ePay não foi executada nesta validação automatizada; não foram efectuadas operações financeiras.
- Commits: `937b3a6` (dashboard), `7cda489` (teste), `4c32a8f` (workflow), `c204650` e `8fd23e2` (documentação), `2be7227` (estado).

## 2026-12-24 — FIN-005 — Dashboard de receitas de assinaturas ESTRADA-JB — CONCLUÍDA NO CÓDIGO E TESTES

- Adicionado o separador «Receitas» ao GER-048, com receita bruta confirmada/activada, taxa ePay e líquido apenas quando todos os valores reais estão disponíveis, comparação com o período anterior, filtros, detalhe por plano e classificação de compra, e exportação CSV.
- Criado `lib/admin-subscription-finance.js` com deduplicação por referência/ID e exclusão de pagamentos não pagos, moeda diferente ou sem activação da assinatura.
- Os registos antigos sem classificação fiável de compra inicial/renovação permanecem «sem classificação»; não se inferiu o tipo. A classificação transaccional fica dependente da tarefa BE-003, que mantém `lib/epay.js` reservado.
- Testes de agregação/deduplicação e integração visual adicionados ao workflow Firebase. O workflow Firebase e o workflow de acompanhamento no commit mais recente `1295f5d53b5bb874c7e05237d1746c7837870260a` terminaram SUCCESS; execução de validação da agregação no commit `2be023d1e1ec991df1c7dee4f4d6ec82c1cc22e` terminou SUCCESS.
- O dashboard está concluído no código e validado automaticamente; **não está publicado**. O deployment Production `dpl_Dh9UEp3kfV9dkeRPr2R7ZLJ7yETo` falhou porque o plano Vercel Hobby rejeitou mais de 12 Serverless Functions. A consolidação do backend é uma dependência global para publicar.
- Commits de implementação: `a47e5ea`, `dd52219`, `a872336`, `d1bdd33`, `f78c6be`, `65b4d46`, `cd5de89`, `1af3ca9`, `2be023d`, `c03bb53`, `1295f5d`.
- CI: https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/51567880937

## 2026-12-20 — PUB-003 — Correcção de dimensões 728×90 — IMPLEMENTAÇÃO NO CÓDIGO

- Actualizado `public/ad-policy.js` para usar Display 728×90 nas posições `catalogo-superior`, `codigo-estrada-cabecalho` e `sinais-transito-cabecalho`.
- Actualizados os três quadros correspondentes em `public/definicoes/index.html`.
- Mantidas as restantes posições e a elegibilidade por plano, incluindo zero posições no Mensal Completo.

## 2026-12-20 — PUB-003 — Novo quadro 728×90 entre pacotes semanais e mensais — IMPLEMENTAÇÃO NO CÓDIGO

- Acrescentada a posição `planos-entre-semanal-mensal` em `public/ad-policy.js`, formato Display 728×90.
- Na página Planos, o quadro surge imediatamente depois do cartão Semanal Completo e antes do Mensal Básico.
- Actualizado o inventário de Definições para 15 posições; ajustados os testes e a cache para `v17-20261220-planos-weekly-ad`.
- **Validação pendente:** executar os testes, confirmar CI/deployment e verificar a posição no dispositivo.


- Separada a apresentação dos quadros nas páginas de destino da secção de inventário em Definições.
- `styles.css` apresenta os marcadores com moldura clara, etiqueta superior e dimensão ao centro; os contentores continuam a reservar a proporção de cada formato e o marcador é ocultado quando existe criativo real.

## 2026-12-19 — QUIZ — Feedback sonoro e controlo de som — CONCLUÍDA

- No ecrã inicial do Quiz de Sinais, junto ao título, foi adicionado um controlo compacto de altifalante, sem texto obrigatório nem janela de confirmação. O estado ligado/desligado é indicado pelo próprio ícone e por `aria-pressed`.
- O som fica ligado por defeito; a escolha é guardada localmente e mantém-se durante a sessão e nas sessões seguintes no mesmo dispositivo. Um toque alterna entre som ligado e silenciado.
- Resposta correcta: dois tons suaves ascendentes. Resposta incorrecta: dois tons suaves descendentes. O esgotamento do temporizador também emite o som de erro. O feedback visual é mantido e o quiz não avança automaticamente.
- O som é sintetizado com Web Audio, sem ficheiros externos; em dispositivos sem suporte, o quiz continua a funcionar visualmente.
- Corrigida a comparação da alternativa seleccionada com o índice correcto já baralhado, para que o destaque do feedback corresponda à resposta efectivamente contabilizada.
- Teste dedicado `scripts/testar-quiz-sinais.js` ampliado para verificar persistência, controlo acessível, distinção dos sons e estilo dos dois estados. A validação CI fica sujeita ao resultado do workflow do commit.

## 2026-12-18 — FE — Faixa de instalação da app com a identidade visual da plataforma — CONCLUÍDA

- Pedido do proprietário: a faixa «Prepara-te para o exame… Instalar a app» estava demasiado grande e sem a identidade da plataforma.
- `public/install-prompt.css`: cartão compacto (ícone 44 px, textos menores, botão de 42 px) com fundo marfim, filete dourado, título azul-marinho, botão azul-marinho e tipo de letra serifado, como o resto da plataforma; fica acima da barra inferior e o fundo escurecido é muito leve. Textos e comportamento (HTML/JS) inalterados.
- `scripts/testar-cache.js` alinhado com a versão de cache actual (`v6-20261218-ads`), que estava desactualizado.
- Falta a confirmação visual do proprietário no telemóvel.

## 2026-12-18 — GER-044 — Rodapé e assinatura do splash em baixo — IMPLEMENTADA; VERIFICAÇÃO VISUAL FINAL PENDENTE

- Pedido do proprietário: o rodapé «ESTRADA-JB · Plataforma de preparação…» deve ficar na zona inferior em todas as páginas, e a assinatura completa «from BORJA · Technology & Innovation · ESTRADA-JB | © Todos Direitos Reservados» do ecrã de abertura deve ficar em baixo, sem alterar o ícone (tamanho e posição).
- Implementação na `main`: `styles.css` usa estrutura flexível de página para empurrar o rodapé para o fundo quando há pouco conteúdo, reserva espaço para a navegação inferior e a área segura do dispositivo; os leitores de documentos mantêm o comportamento próprio, sem rodapé. `splash.css` mantém o ícone centrado e reposiciona a assinatura para a zona inferior, respeitando a área segura.
- Animação, cores e duração do splash não foram intencionalmente alteradas. A verificação visual em diferentes páginas/ecrãs e a confirmação do proprietário ainda são necessárias; não registar como confirmadas antes desse teste.
- Alterações registadas nos commits `a88c837` (rodapé), `150f315` (assinatura) e `e6f1000` (documentação da tarefa), na sequência da implementação.
- Pedido, critérios e imagens: `docs/anexos/2026-12-18_rodape-e-splash-devem-ficar-em-baixo.md` e `docs/anexos/2026-12-18_splash-assinatura-deve-ir-para-baixo.png`.

## 2026-12-17 — FE/QUIZ — Identificação do Quiz de Sinais na navegação e validação de abertura — CONCLUÍDA

- A barra inferior da aplicação instalada deixou de apresentar «Pendente» e passou a apresentar «Quiz de Sinais», mantendo o mesmo destino `#/quiz-sinais`, o mesmo ícone e a navegação existente.
- A alteração foi publicada na mesma aplicação Vercel ligada à `main`; deployment Production READY no commit `7c279a4a676e5fb916541bbf551c5480464e5034`: https://plataforma-exames-conducao-8q221c6q7-jjb18.vercel.app.
- A duração do splash foi alinhada com a decisão registada: 2.840 ms antes do fade de 350 ms (cerca de 3,19 s no total); o CSS mantém a preferência de movimento reduzido.
- Corrigidos os testes que ainda exigiam o rótulo antigo e que procuravam uma implementação de temporizador já substituída. A auditoria passou a verificar o comportamento real de HTML/CSS.
- Validações confirmadas: `Validar Quiz de Sinais` run 49992099550 SUCCESS; `Validar exames` run 49992099583 SUCCESS; `Validar cache ESTRADA` run 49992099625 SUCCESS; `Validar acompanhamento` run 49992321647 SUCCESS; `Validar catálogo imediato` run 49992321597 SUCCESS. A execução Firebase run 49992321539 estava em curso na última consulta.
- O utilizador confirmou que usa a aplicação já instalada e que as alterações web publicadas são reflectidas nela; não foi criado outro APK nem uma segunda aplicação.

## 2026-12-09 — GER-036 — Teste real ePay Live e reposição do preço — TESTE REAL CONCLUÍDO; PREÇO NORMAL PUBLICADO, VALIDAÇÃO FINAL PENDENTE

- O proprietário confirmou a compra real de 1 MT via M-Pesa; a ePay registou uma venda de 1,00 MZN com estado Pago e receita líquida de 0,92 MZN (retenção observada de 0,08 MZN, equivalente a 8% nesta transacção).
- O proprietário confirmou que a subscrição Semanal Básica foi activada e que os Exames 1–25 ficaram acessíveis. O fluxo real de checkout, pagamento e activação foi validado.
- Reposição na `main`: Semanal Básico regressa a 50 MT na interface (`config.js`) e no backend (`lib/epay.js`); `scripts/testar-epay.js` foi alinhado para exigir 50 MT. Mantidos 7 dias, 0 dias de carência e 25 exames. Nenhum outro plano foi alterado.
- Deployment Production `dpl_HiU92hUZ7JNC5yGHhZ76kgakH3yM`, commit `99718bdb6053ecd308cde46aa74b21558ff81735`, confirmado READY.
- O primeiro CI do commit intermédio `fab9cb1` falhou porque o teste ainda esperava 1 MT; o script foi alinhado para 50 MT no commit `ebe755a`. O workflow `Validar integração Firebase` no commit `99718bdb` terminou com **SUCCESS** (run `48254566881`).
- **Confirmação visual concluída (09/12/2026):** o proprietário confirmou que o domínio oficial apresenta o Semanal Básico a 50 MT após a actualização. Não foi feita uma cobrança real de 50 MT.
- As credenciais ePay Live/segredo webhook permanecem configurados em Production e não foram alterados nem expostos.
## 2026-12-10 — Exame 2: marca de água removida da imagem da carta de condução (`exame2_12`)

- A única imagem do Exame 2 com marca de água era uma fotografia do verso da carta, que não existe no PDF dos sinais. Foram apagadas só as marcas dos cantos (o resto da imagem é igual). Restam 19 imagens com marca de água noutros exames (3, 8, 9, 10, 12, 13, 14, 16, 22, 23, 25, 30), a tratar a pedido do proprietário.

## 2026-12-10 — GER-040 — Imagens de sinais dos exames 1–30 em alta qualidade — CONCLUÍDA

- A pedido do proprietário, 11 imagens com marca de água e pouca nitidez foram substituídas por recortes do PDF oficial dos sinais a 600 dpi (fundo branco, sem marca de água), nos mesmos caminhos: `exame10_22` (peões), `exame11_12` (fim de faixa), `exame15_2` e `exame21_6` (inversão de marcha, noite), `exame16_3` (via interrompida), `exame20_23` (N2/N4), `exame21_12` e `exame23_14` (AVR), `exame21_17` (TOUR R), `exame22_9` (P perigosas), `exame24_1` (P 10 t). Perguntas, respostas e caminhos não mudaram.
- Ficaram como estavam, por não existirem no PDF dos sinais: a fotografia da estrada (`exame15_25`, `exame10_17`), o ecrã «INATRO» (pergunta sem imagem) e o sinal das luzes (`exame13_25`), que depois, com a confirmação do proprietário (2026-12-10), também passou à versão do PDF (placa amarela).
- `exame20_23`: no PDF as letras N2/N4 são brancas; na imagem antiga eram laranja (aprovado pelo proprietário).

## 2026-12-09 — GER-039 — Novo ícone da plataforma (estrada) — PUBLICADO

- O proprietário enviou o ícone real (estrada em perspectiva, azul-marinho e verde). Gerados `icons/icon-192.png` e `icon-512.png` (cantos arredondados transparentes) e `icon-maskable-192/512.png` (sem cantos, para o Android). Usados no site, no ecrã de abertura e no manifesto da app Android.
- Versão da cache do Service Worker subida para `v3-20261209` para os utilizadores actuais receberem o ícone novo.

## 2026-12-09 — GER-038 — Fase 5.1 Estratégia de empacotamento Android — CONCLUÍDA

- Verificado no GitHub que não existia trabalho Android. Proposta e decisões em `docs/android/ESTRATEGIA-EMPACOTAMENTO.md`, aprovadas pelo proprietário: TWA, APK directo, pacote `mz.estradajb.app`, orientação segue o ecrã. Seguimento na GER-039.

## 2026-12-09 — GER-037 — Sincronização multi-dispositivo (Fase 3.2) — IMPLEMENTADA; VALIDAÇÃO REAL PENDENTE

- Servidor: `lib/sync.js` e `api/sync/state.js` (GET/POST, só o UID do token). Guarda o exame em curso por exame e o histórico/último resultado; ganha o registo mais recente; resultados idempotentes; histórico de 20; exame terminado noutro dispositivo bloqueia envios antigos.
- Cliente: `app.js` envia o exame 1,5 s após cada resposta, envia o resultado ao terminar e lê o estado ao iniciar sessão e ao voltar ao separador; a rede nunca bloqueia o exame.
- Testes: `scripts/testar-sync.js` (isolamento por UID, conflitos, idempotência, validação, limite de relógio) ligado ao CI; asserts GER-037 em `scripts/testar-fluxo.js`. Regras Firestore, preços, subscrições e conteúdo dos exames não foram alterados.
- Documentação: `docs/firebase/SINCRONIZACAO.md`.

## Guarda automática contra imagens de sinais cortadas — CONCLUÍDA (2026-12-07)

- Novo `scripts/testar-imagens-sinais.py`, ligado ao CI (`validar-exames.yml`): percorre as 756 referências de imagem dos 51 exames e falha se um ficheiro faltar ou se um sinal (`public/sinais/`) tiver pixéis escuros colados a uma borda (sinal cortado). Excepção: D62 (recorte próprio em CSS). Primeira execução apanhou mais uma imagem cortada, `M7-M8-paragem-obrigatoria-e-avance.png`, refeita do PDF. Resultado actual: 142 imagens de sinais verificadas, nenhuma cortada ou em falta.

## Imagens de sinais cortadas nos exames — CORRIGIDAS (2026-12-06/07)

- Problema visto pelo dono (Exame 2 · pergunta 20): a imagem do sinal D64 aparecia cortada em baixo. Auditoria de `public/sinais/*-600dpi.png`: 34 sinais usados nos exames estavam cortados, com legenda a mais ou (D12, D68) com o sinal errado. Todos foram voltados a extrair do PDF oficial (`public/documentos/sinais-de-transito-otimizado.pdf`) a 600 DPI, com o contorno completo, sem legenda e com margem branca. Ferramenta: `scripts/reextrair-sinais-cortados.py` (correspondência da imagem na página, componente ligado, render a 600 DPI). D12 (túnel), D79 (passagem de nível sem guarda) e E27 (voltar à direita) foram acertados à mão. D62 não foi tocado (usa recorte próprio em CSS).
- Nomes de ficheiros e referências nos exames inalterados. Testes e validador passam. A rever pelo dono no telemóvel: Exame 2 pergunta 20, e as perguntas com A1, A8, D1, D12, D68, E1–E50, G1, G26, G27, G86.

## 2026-12-06 — Teste público temporário ePay Live a 1 MT
- Por autorização expressa do proprietário, o Semanal Básico ficou temporariamente com preço público de 1 MT para testar uma cobrança real e a activação automática.
- O backend mantém os benefícios normais do plano: 7 dias, 0 dias de carência e Exames 1–25. Os restantes planos não foram alterados.
- `config.js` e `lib/epay.js` foram sincronizados; `scripts/testar-epay.js` verifica o valor cobrado e a apresentação pública.
- O preço normal continua a ser 50 MT. Após confirmação do pagamento real pelo proprietário, é obrigatória a reposição de 50 MT em interface e backend e nova publicação Production.
- Enquanto o teste estiver activo, todos os utilizadores podem comprar o plano por 1 MT. Não está comprovada uma cobrança real nem a activação até a transacção ser observada no painel ePay.

## Plano mestre — Fase 3 actualizada (2026-12-06)

- Etapa 3.1: login Google confirmado no Chrome Android; regras Firestore reais confirmadas idênticas às da `main`. Etapa 3.3: pagamento Sandbox comprovado visualmente pelo dono; falta só a prova de repetição (retry). Etapa 3.4: regras Firestore já publicadas; ePay Live continua bloqueada por credenciais/autorização. Etapa 3.2 (sincronizar exames entre dispositivos) escolhida como próxima de programação.

## Login Google no Chrome do telemóvel — CONFIRMADO pelo dono (2026-12-06)

- O botão oficial Google (GIS) funciona no Chrome Android do dono: entrou com a conta Google. Origem `https://plataforma-exames-conducao.vercel.app` já estava autorizada no cliente OAuth Web (Google Cloud). Correcções de acabamento: com sessão iniciada, `#/entrar` (ex.: botão Voltar) encaminha para `#/exames`; estados técnicos de sucesso (`sessao_firebase_confirmada`, etc.) deixam de aparecer no ecrã de login.

## Login Google — botão oficial Google Identity Services — IMPLEMENTADA, A CONFIRMAR NO CHROME (2026-12-06)

- Motivo: no Chrome Android do dono o popup fechava o Chrome e o redireccionamento perdia o resultado (storage particionado). Novo botão oficial "Continuar com Google" (GIS) que abre dentro da página e entrega um token ao Firebase (`signInWithCredential`). `config.js`: `googleWebClientId` (ID público do cliente Web do Firebase, não é segredo); `index.html`: script `accounts.google.com/gsi/client`; `app.js`: `prepararBotaoGoogleGsi()` e `aoReceberCredencialGoogle()`. O botão antigo (popup, com redirect se o popup for bloqueado) fica como reserva e só é escondido quando o novo é desenhado. Testes automáticos passam; falta confirmação real no Chrome do dono.
- Pode ser preciso, no Google Cloud (Credenciais → ID de cliente OAuth Web), acrescentar `https://plataforma-exames-conducao.vercel.app` em "Origens JavaScript autorizadas".

## Login Google no telemóvel — voltou ao popup (como nos Preview) — CONCLUÍDA (2026-12-06)

- Pedido do dono: usar a mesma lógica de login dos Preview. No telemóvel (Android/Chrome) o redireccionamento introduzido em 2026-12-05 falhava: o site voltava do Google sem resultado (diagnóstico "aplicacao_reaberta_sem_confirmacao_do_retorno") e o dono era devolvido ao login. `entrarComGoogle()` em `app.js` volta a usar `signInWithPopup` em todos os dispositivos; o redireccionamento só é usado se o popup for bloqueado (`auth/popup-blocked`). Diagnóstico técnico mantido. `scripts/testar-fluxo.js` actualizado (Android passa a esperar popup). Validadores: testar-fluxo OK; 51 exames, 0 problemas.
- A confirmar pelo dono no Chrome do telemóvel, fora de qualquer aplicação (não abrir pelo chat/WhatsApp) e, se possível, sem VPN.

## FE-015 / GER-034 — Validação dos planos, tentativas e fluxo completo — CONCLUÍDA (2026-12-05)

- Validação automatizada dos planos e do fluxo: Free (Exames 1–3), Básicos (1–25) e Completos (1–51), incluindo compatibilidade com subscrições legadas de 50 exames, limites, estado da subscrição e isolamento por UID.
- O proprietário confirmou visualmente o Mensal Completo activo com acesso aos 51 exames, catálogo desbloqueado, realização e revisão do exame, semáforo vermelho na reprovação e apresentação do resultado.
- Corrigida a recuperação após actualizar a página: durante a consulta da subscrição é apresentado o estado «A verificar o plano e a recuperar o exame...», sem mostrar transitoriamente a página de bloqueio; o proprietário confirmou que o exame regressa correctamente.
- CI: Validar exames run [47487828487](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47487828487) SUCCESS; Validar integração Firebase run [47487828490](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47487828490) SUCCESS.
- Código: alinhamento dos planos completos a 51 exames no commit  f28a506e572d8362ca4b4207144ee354ecda349f; correcção do estado de carregamento/recuperação no commit 963e1ddd67aa70f25f2850e3176e2f651e585ab9.
- Limite registado: o semáforo vermelho foi confirmado visualmente; não foi exigido novo exame apenas para observar o verde. A lógica de aprovação e reprovação está coberta pelos testes automatizados.
- Documentos actualizados: PENDENTE.md, docs/ACOMPANHAMENTO/PLANO-MESTRE.md, docs/ESTADO-ATUAL.md, HISTORICO.md e docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md.

## Correcção de vírgula na pergunta do airbag (Exame 22, pergunta 23) — CONCLUÍDA (2026-12-06)

- "Não e pode causar lesões graves." passou a "Não, e pode causar lesões graves." na alínea A e na explicação de `data/exames/exame22.js`. Visível ao dono como "Exame 51 · Pergunta 15" por causa da mistura/ordem dos exames. Só texto; respostas e imagens inalteradas. Validador: 51 ficheiros, 0 problemas.

## Sinais de Trânsito — confirmado pelo dono no telemóvel (2026-12-04)

- O dono confirmou que abriu os Sinais de Trânsito no telemóvel, no link verdadeiro, sem nenhum erro. A correcção (páginas em imagens WebP em `public/documentos/sinais/`) fica concluída; nenhuma tarefa pendente associada.

## Validação visual do dono: pagamento sandbox e ordem dos exames — CONFIRMADA (2026-12-04)

- O dono confirmou que o catálogo de exames já está embaralhado da forma pretendida. A dúvida anterior dizia respeito às imagens ilustrativas das situações nos exames 31 a 51: antes não estavam apresentadas como pretendido; agora estão e o dono confirmou o resultado. Não alterar a ordem nem a distribuição dos exames por causa dessa dúvida. Esta confirmação não define regras adicionais sobre a origem do conteúdo ou a numeração individual. A confirmação dos Sinais de Trânsito no telemóvel está registada na entrada própria acima.

## Regras de segurança do Firestore verificadas no Firebase real — CONCLUÍDA (2026-12-04)

- O dono colou o texto que está no editor de Regras do projecto `plataforma-exames-conducao` (Firebase Console) e é idêntico ao `firestore.rules` da `main` (86 linhas). As regras já estavam publicadas; não foi preciso publicar de novo. Falta apenas o dono confirmar a data da última publicação no topo do ecrã das regras. Nenhum segredo envolvido.

## Versões superadas guardadas — CONCLUÍDA (2026-12-04)

- `docs/lixeira-integrado/superadas/`: cópia dos ficheiros de `feat/firebase-firestore-foundation`, `feat/cache-dupla-estrada` e `docs/reconciliacao-estado-2026-12-03`, para consulta na auditoria final. Não é código activo.

## Documento de contexto para a próxima sessão — CONCLUÍDA (2026-12-04)

- `docs/CONTEXTO-PARA-PROXIMA-SESSAO-2026-12-04.md`: o problema das branches/PRs, a intenção do dono (actualizar a `main` a partir delas, sem criar novas), o que já foi feito, o que não repetir e a confirmação do dono sobre a apresentação dos exames.

## Lixeira de integrados criada — CONCLUÍDA (2026-12-04)

- `docs/lixeira-integrado/` regista 15 branches e as 10 PRs que já estão na `main` ou foram superadas, com cópia do conteúdo em `patches/`. Estado: aguarda auditoria final; nenhuma branch foi apagada.

## Exame 31 — ilustrações contextuais nas perguntas 7, 10, 21, 22 e 24 — CONCLUÍDA (2026-12-04)

- Cinco ilustrações SVG (`public/cenas/exame31-pergunta-*.svg`) ligadas por `imagem` em `data/exames/exame31.js`; mapa em `docs/referencias-exames/exame31-mapeamento.md`. Rotunda desenhada com circulação à esquerda (sentido horário) e viragem à esquerda correcta. Enunciados, alternativas, respostas e explicações não foram alterados; a pergunta 14 manteve o sinal oficial já existente.
- Integrado directamente na `main` (conteúdo da antiga branch `feat/exame31-imagens-preview`, PR #9, sem merge entre branches). A branch e a PR #9 ficam para fechar com autorização do dono.

## Decisão do dono: integrar tudo na `main` e deixar de usar branches — CONCLUÍDA (2026-12-04)

- Documento `docs/DECISAO-INTEGRACAO-SO-MAIN-2026-12-04.md`: porquê, estado medido (1 PR integrada na `main`; 6 branches já totalmente na `main`; 5 com trabalho por rever; 4 de teste) e plano de integração em passos. A regra curta continua em `INSTRUCOES.md`.

## Revisões adicionais — Exames 21, 24, 29 e 30 — VALIDADAS POR CI (2026-12-03)

- E21Q13 passou a avaliar a colocação correcta do cinto de três pontos, distinta das consequências do uso incorrecto em E13Q12.
- E24Q11 passou a avaliar o posicionamento para virar à direita (art. 45.º, n.º 1), distinto da cedência a veículos em sentido contrário em E11Q6.
- E29Q17 passou a avaliar quando é seguro movimentar uma vítima ferida, distinto da protecção do local do acidente em E18Q7.
- E30Q7 passou a avaliar a postura do tronco apoiado no encosto, distinta do ajuste dos braços e pernas em E22Q10.
- Imagens e ordem original das alternativas preservadas. CI `Validar exames` run `47111948567` SUCCESS; 80 candidatos semânticos permanecem, zero perguntas integralmente iguais e um falso positivo cruzado E12Q13/E48Q8.

## FE-015 — Preview actualizado para validação manual — READY (2026-12-03)

- Vercel deployment `dpl_Fcj56huWwG9XkqZ3wYFUSjd7iTy7` está READY, commit de deployment `d89547d280b2b83cfb247fbd600e1e0c1c2e9161`.
- Alias estável da branch `plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app` confirmado na lista de aliases do deployment; corresponde ao domínio autorizado já registado em `docs/firebase/README.md`.
- O HTML da aplicação respondeu HTTP 200 e inclui os 51 scripts de exames, `distribuicao-global.js`, `planos.js` e Firebase Auth/Firestore. Isto confirma entrega do HTML e referências, não execução interactiva no browser.
- A validação automatizada FE-015 passou no CI `47111948567`. A validação visual/interactiva manual continua pendente do proprietário no alias estável. Não houve alteração de domínios Firebase nem publicação em produção.

## Revisões adicionais — Exames 16, 20, 21, 24, 26 e 30 — VALIDADAS POR CI (2026-12-03)

- E16Q5: uso do colete reflector antes de sair para colocar o triângulo, distinto do equipamento que o veículo deve transportar em E11Q5.
- E20Q18: limite de 100 km/h fora das localidades para automóveis ligeiros de passageiros com reboque (art. 33.º, n.º 1), distinto de E15Q24.
- E21Q2: redução de velocidade e aumento da distância de segurança em faixa molhada, distinto de E17Q3.
- E24Q25: correcção jurídica para «a menos de 5 metros das passagens», conforme art. 50.º, n.º 1, al. d). E26Q18: proibição nos passeios e locais destinados a peões (art. 50.º, n.º 1, al. f).
- E26Q3: idade mínima de 18 anos para categoria B (art. 130.º, n.º 2, al. b), distinta da sanção por conduzir sem habilitação em E20Q10.
- E30Q9: automóvel ligeiro da categoria B — peso bruto até 3 500 kg e lotação até nove lugares, incluindo o condutor (arts. 109.º e 127.º), distinto das regras de reboque em E22Q7.
- Imagens e ordem original das alternativas preservadas. CI `Validar exames` run `47111948567` SUCCESS; 84 candidatos semânticos permanecem, zero perguntas integralmente iguais e um falso positivo cruzado E12Q13/E48Q8.

## Revisões adicionais de duplicações — Exames 16, 17, 20, 22, 23, 29 e 30 — VALIDADAS POR CI (2026-12-03)

- E16Q6: atenção a peões, ciclistas e veículos a entrar/sair em contexto urbano, distinta da intensidade de trânsito em E11Q21.
- E17Q22: cedência a peão em cadeira de rodas que iniciou a travessia, alinhada com a imagem original e distinta da posição para virar à esquerda em E9Q15.
- E20Q5: finalidade dos sinais sonoros (art. 27.º, n.º 1), distinta da manutenção em E9Q22. E20Q22: reacção segura ao vento lateral, distinta do efeito do vento em E9Q11.
- E22Q14: cedência perante obstáculo (art. 41.º, n.º 3), distinta do cruzamento sem segurança em E18Q23. E22Q17: posição correcta do encosto de cabeça, distinta da necessidade de ajuste em E20Q8.
- E23Q9: condução geral em nevoeiro, distinta da utilização de máximos em E21Q19.
- E29Q20: cedência a veículo prioritário (art. 66.º, n.º 1); E29Q23: imobilização segura ao abandonar o veículo (art. 49.º, n.º 5); E29Q25: momento/segurança de entrada e saída (arts. 54.º e 55.º).
- E30Q8: distância de travagem, distinta do campo visual/fadiga em E9Q16. E30Q17: locais onde a marcha-atrás é proibida (art. 48.º, n.º 4), distinta da forma de executar a manobra em E19Q8.
- Ordem original das alternativas e chaves do APK preservadas; imagens preservadas. CI `Validar exames` run `47111948567` SUCCESS; 93 candidatos semânticos permanecem, zero perguntas integralmente iguais e um falso positivo cruzado E12Q13/E48Q8.

## DADOS-025 / DADOS-028 — Diferenciação de duplicações nos Exames 24 e 27 — EM CURSO (2026-12-03)

- E24Q14 passou a testar os limites da categoria B quando o reboque excede 750 kg (art. 127.º, n.º 1), enquanto E22Q7 mantém a regra até 750 kg.
- E24Q16 passou a testar peso bruto (tara + carga transportável), enquanto E19Q3 mantém tara (peso do veículo em vazio).
- E27Q9 passou a testar a função suplementar do airbag; E22Q23 mantém o risco de usar airbag sem cinto.
- E24 e E27 mantiveram a ordem original das alternativas e as chaves do APK; mapas actualizados e imagens preservadas.
- CI `Validar exames` run `47111948567` SUCCESS: 106 candidatos semânticos E1–E30, zero perguntas integralmente iguais e um falso positivo cruzado E12Q13/E48Q8.

## DADOS-024 — Revisão de duplicações no Exame 23 — EM CURSO (2026-12-03)

- E23Q5 foi reformulada para avaliar limites de motociclos simples (50 km/h dentro e 90 km/h fora das localidades), diferenciando-se dos limites de automóveis ligeiros em E17Q17 (art. 33.º, n.º 1).
- E23Q7 foi reformulada para avaliar a resposta a nível de líquido de travões abaixo da marca MIN, diferenciando-se da manutenção e substituição periódica do fluido em E25Q8.
- Imagens preservadas; mapa actualizado; distribuição das respostas correctas A=6/B=8/C=4/D=7.
- CI `Validar exames` run `47111948567` SUCCESS; auditoria de duplicações reduziu a lista a 111 candidatos semânticos em E1–E30, zero perguntas integralmente iguais e um falso positivo cruzado E12Q13/E48Q8.

## DADOS-013 — Complemento pedagógico do Exame 12 — EM CURSO (2026-12-03)

- Q25 especificada: a grávida deve usar a faixa inferior sob o abdómen, ajustada às ancas, e a diagonal entre os seios e sobre o ombro. A resposta anterior «com o cinto bem colocado» era vaga.
- Base legal geral: Código da Estrada, art. 87.º, n.º 1. Orientação de segurança: HealthLink BC e AAFP. Chave B mantida; distribuição A=6/B=6/C=6/D=7; imagem preservada.
- Código: `data/exames/exame12.js`; mapa: `docs/referencias-exames/exame12-mapeamento.md`. CI após esta alteração ainda em execução.

## FE-015 — Validação automatizada dos planos, tentativas e fluxo completo — VALIDADA POR CI (2026-12-03)

- CI `Validar exames` run `47111948567` SUCCESS.
- Testes confirmaram Free 1–3, Básicos 1–25, Completos 1–51, compatibilidade legada `exams: 50`, embaralhamento independente por tentativa, persistência de ordem/respostas/progresso/prazo, retoma, revisão pós-submissão e nova ordem na tentativa seguinte.
- Também passaram validador oficial, auditoria de estilo, identificação de duplicações, testes da barra inferior/PDFs e build Netlify.
- A confirmação visual/interactiva pelo proprietário continua pendente: o último Preview READY disponível é o commit antigo `c92670c`, não o código validado. Não declarar FE-015 integralmente encerrada até existir Preview actualizado e confirmação manual.
- Não houve merge, publicação de produção, alteração de preços, activação ePay Live ou publicação de regras Firebase reais.

## Revisão pedagógica/jurídica e duplicações — Exames 14, 25 e 32 — EM CURSO (2026-12-03)

- **Exame 14 (DADOS-015):** Q9 corrigida para pressão directa sobre hemorragia externa intensa e pedido de ajuda; Q11 reformulada para avaliar efeito do sono na atenção; Q19 reformulada para avaliar limites de reboque da categoria B. Duplicações E14Q11/E24Q9 e E14Q19/E29Q1 diferenciadas. Distribuição A=6/B=6/C=6/D=7; quatro respostas correctas são a alternativa única mais longa. Mapa actualizado; Q5 e sinais visuais continuam pendentes.
- **Exame 25 (DADOS-026):** E25Q20 reformulada para avaliar cedência de passagem a peões que já iniciaram a travessia da via de destino quando o condutor vira à direita (art. 39.º, n.º 1, al. f)), distinguindo-a das perguntas sobre posição e segurança geral da manobra. Distribuição A=6/B=6/C=6/D=7; imagem preservada.
- **Exame 32:** E32Q20 reformulada para avaliar a obrigação de parar quando as barreiras da passagem de nível estão atravessadas ou em movimento (art. 67.º, n.º 2), diferenciando-a da passagem sem barreiras em E5Q23.
- **Exame 13 (DADOS-014):** Q3 passou a avaliar a sinalização antecipada da manobra (art. 23.º, n.º 1), distinguindo-a da cedência de passagem em E39Q19. Q14 mantém a distinção entre planeamento de pausas e resposta imediata à fadiga em E22Q5.
- Mapas actualizados em `docs/referencias-exames/exame14-mapeamento.md`, `exame25-mapeamento.md`, `exame32-mapeamento.md` e `exame13-mapeamento.md`. Nenhuma imagem ou sinal foi alterado.
- CI `Validar exames` run `47111948567` SUCCESS após as últimas reformulações de E13Q3 e E25Q20. Sintaxe, validador oficial, auditoria de estilo, auditoria de duplicações, fluxo de planos/tentativas, PDFs e build Netlify passaram.
- Tarefas DADOS-014, DADOS-015, DADOS-026 e DADOS-086 permanecem abertas; a integração/redistribuição de sinais fica para o final da Fase 2.

## DADOS-014 — Revisão pedagógica e jurídica parcial do Exame 13 — EM CURSO (2026-12-03)

- Reformuladas perguntas para situações mais claras e explicações mais úteis; corrigidas alternativas repetidas/malformadas e a gralha da Q17.
- Distribuição das respostas correctas A=7/B=6/C=6/D=6; auditoria local: nenhuma resposta correcta é a única alternativa mais longa.
- Q14 foi diferenciada de E22Q5: planeamento de pausas regulares vs resposta imediata à fadiga.
- Referências legais registadas no mapa E13. Q23 foi esclarecida: o art. 11.º, n.º 3, do Diploma Ministerial n.º 74/2013 estabelece a regra geral do banco traseiro; o art. 87.º, n.º 5, al. b), do Código da Estrada prevê a excepção limitada quando o automóvel não dispõe de banco traseiro ou de cintos nesse banco.
- Sinais/marcas não foram alterados; a validação visual fica para o final da Fase 2.
- Código: `data/exames/exame13.js`; mapa: `docs/referencias-exames/exame13-mapeamento.md`; relatório: `docs/referencias-exames/RELATORIO-DUPLICACOES.md`.
- Commits de trabalho: `c92670c`, `9405853`, `5f5a5cf`, `ba86d09`, `03b6400`, `eb967e9`. CI `Validar exames` run `47111948567` SUCCESS após as alterações da Q23. A tarefa permanece aberta apenas para a revisão restante e a validação visual dos sinais adiada.

## DADOS-073 — Revisão pedagógica e jurídica do Exame 46 — CONCLUÍDA (2026-12-03)

- As 25 perguntas e explicações foram contextualizadas como situações de classificação e utilização de veículos; artigos mantidos no mapa, não no texto do candidato.
- Corrigida a Q3: um veículo com peso bruto de 3 700 kg é automóvel pesado, mesmo com lotação reduzida.
- Respostas A=6/B=6/C=6/D=7; auditor de estilo sem artigos, citações, respostas correctas como única alternativa mais longa ou enunciados curtos. Mapa actualizado.
- CI `Validar exames` run `47097536373` SUCCESS.

## DADOS-077 — Revisão pedagógica e jurídica do Exame 50 — CONCLUÍDA (2026-12-03)

- As 25 perguntas e explicações foram reformuladas como situações de contravenções, sanções e procedimentos; artigos mantidos no mapa, não no texto do candidato.
- Respostas A=7/B=6/C=6/D=6; auditor de estilo sem artigos, citações, respostas correctas como única alternativa mais longa ou enunciados curtos. Mapa e conteúdo preservados sem imagens.
- CI `Validar exames` run `47097536373` SUCCESS.

## DADOS-078 — Revisão pedagógica e jurídica do Exame 51 — CONCLUÍDA (2026-12-03)

- As 25 perguntas e explicações foram reformuladas como situações de condução; artigos mantidos no mapa, não no texto do candidato.
- Corrigidos temas desalinhados e completada a rastreabilidade das Q8, Q9, Q13 e Q15; sem alteração de imagens.
- Respostas A=7/B=6/C=6/D=6; auditor de estilo sem artigos, citações, respostas correctas como única alternativa mais longa ou enunciados curtos. Corrigido falso positivo do auditor que contava «artigos» como citação jurídica.
- CI `Validar exames` run `47097536373` SUCCESS.

## DADOS-071 — Revisão pedagógica e jurídica do Exame 44 — CONCLUÍDA (2026-12-03)

- As 25 perguntas e explicações foram reformuladas como situações de condução, sem artigos nem citações do Código no texto apresentado ao candidato; as referências permanecem no mapa.
- Corrigida a chave da Q15: a resposta correcta é a opção que exige assinalar a entrada de gado e utilizar caminhos ou serventias destinados a esse fim.
- Respostas correctas A=6/B=7/C=6/D=6; auditor de estilo sem artigos, citações, respostas correctas como única alternativa mais longa ou enunciados curtos. Imagens preservadas.
- CI `Validar exames` run `47096194546` SUCCESS; auditoria de duplicações: zero perguntas completas exactamente iguais e zero candidatos lexicais entre Exames 31–51.

## DADOS-075 — Revisão pedagógica, jurídica e de duplicações do Exame 48 — CONCLUÍDA (2026-12-03)

- As 25 perguntas e explicações foram reescritas como situações de condução, sem artigos no texto apresentado ao candidato; a fundamentação permanece no mapa de rastreabilidade.
- Corrigida a sobreposição de Q2 com E10Q3 e de Q9 com E16Q1: Q2 avalia a excepção de reparação simples necessária à marcha; Q9 avalia a orientação vertical do triângulo, enquanto Q8 trata da distância de colocação.
- Corrigidas as referências de Q2/Q3 para os arts. 90.º, n.ºs 3 e 4; mapa completo actualizado. Campos de imagem preservados.
- Respostas correctas A=7/B=6/C=6/D=6; auditor de estilo sem artigos, citações, respostas correctas como única alternativa mais longa ou enunciados curtos.
- CI `Validar exames` run `47096002648` SUCCESS; auditoria de duplicações: zero perguntas completas exactamente iguais e zero candidatos lexicais entre Exames 31–51.

## DADOS-076 — Revisão pedagógica, jurídica e de duplicações do Exame 49 — CONCLUÍDA (2026-12-03)

- As 25 perguntas e explicações foram reformuladas como situações de condução, sem artigos no texto apresentado ao candidato; a fundamentação permanece no mapa.
- Q2 passou a avaliar a decisão segura de não conduzir depois de consumir álcool, evitando repetir o limiar legal do Exame 8. Q14 passou a testar a proibição de marcha-atrás/inversão em auto-estrada, evitando repetir a saída pela via de desaceleração.
- Respostas correctas A=7/B=6/C=6/D=6; auditor de estilo sem artigos, citações, respostas correctas como única alternativa mais longa ou enunciados curtos. Campos de imagem preservados.
- CI `Validar exames` run `47096002648` SUCCESS; auditoria de duplicações: zero perguntas completas exactamente iguais e zero candidatos lexicais entre Exames 31–51.

## DADOS-062 — Equilíbrio da extensão das alternativas do Exame 1 — CONCLUÍDA (2026-12-03)

- Foram reformuladas 17 alternativas apenas na linguagem, preservando enunciados, respostas correctas, índices, sentido jurídico, explicações, imagens e ordem das perguntas.
- Auditoria de estilo no CI `Validar exames` run `47093649822` SUCCESS: nenhuma resposta correcta é a única alternativa mais longa no Exame 1; as posições e o conteúdo foram preservados.
- A tarefa foi retirada de `data/exames/PENDENTE.md`. O mapa do Exame 1 e as associações de imagens que ainda carecem de reconciliação pertencem à revisão global de conteúdo/sinais, não a esta tarefa de extensão das alternativas.

## DADOS-067 — Reformulação pedagógica do Exame 40 — CONCLUÍDA (2026-12-03)

- As 25 perguntas foram reescritas como situações de condução e as explicações passaram a ensinar o comportamento sem citar artigos ou diplomas. As referências legais e a competência avaliada por pergunta permanecem no mapa de rastreabilidade.
- Distribuição das respostas correctas: A=7, B=6, C=6, D=6. Nenhuma resposta correcta é a única alternativa mais longa; os 25 enunciados têm situação contextual e não contêm citações legais.
- Foram preservadas as 20 associações de imagem oficiais que já existiam antes da reformulação; as cinco perguntas sem imagem mantiveram `imagem: null`. Não foi feita nova integração nem redistribuição de sinais, respeitando a decisão do proprietário de deixar essa tarefa para o final da Fase 2.
- GitHub Actions `Validar exames` run `47093649822` SUCCESS no commit `b04b4d811163dd09f71d20b66dfc5506a94ccfb6`: redistribuição global, assinaturas, fluxo completo, validador oficial, auditoria de estilo, auditoria de duplicações, documentos e build passaram.
- A comparação semântica com os restantes exames continua integrada na auditoria global; a conclusão desta tarefa não declara concluída a revisão de duplicações dos 51 exames.

## GER-031 — Leitores internos dos documentos — CONCLUÍDA (2026-12-03)

- Confirmação do proprietário: os leitores internos dos **Sinais de Trânsito** e do **Código da Estrada** já tinham sido validados anteriormente.
- A pendência antiga sobre o leitor dos Sinais foi retirada de `PENDENTE.md`; não se repetem testes já confirmados pelo proprietário.
- Esta conclusão refere-se apenas aos leitores dos documentos. A integração/redistribuição de sinais nas perguntas dos exames continua adiada para o final da Fase 2.

# HISTÓRICO — o que já foi feito

- FE-012 — CONCLUÍDA — auditoria ChatGPT (2026-11-27): confirmada a navegação pública do catálogo e a exigência de autenticação ao seleccionar um exame. `app.js` guarda o número do exame em `localStorage`, encaminha o visitante para `#/entrar` e, após autenticação Firebase e carregamento da subscrição, retoma exactamente `#/exame/{n}`. Cancelamento limpa a selecção pendente. `scripts/testar-fluxo.js` cobre catálogo público, redireccionamento, preservação do Exame 42, cancelamento, Google, registo/login por email, retoma e logout. CI `Validar exames` run 45949323808 — SUCCESS. O proprietário confirmou manualmente no Preview o percurso completo. Sem merge ou deploy de produção.

- FE-013 — CONCLUÍDA — auditoria ChatGPT (2026-11-27): confirmada na branch `feat/firebase-full-migration` a persistência local isolada por exame de `n`, pergunta actual (`i`), respostas (`resp`) e prazo absoluto (`fim`). O reload recupera a tentativa sem reiniciar os 60 minutos; o cronómetro desconta o tempo decorrido e a tentativa é submetida automaticamente se expirar durante a ausência. Dados inválidos são tratados sem bloquear a aplicação. `scripts/testar-fluxo.js` cobre recuperação após 30 minutos, pergunta/resposta preservadas, 29:59 restantes, expiração offline e estado corrompido; CI `Validar exames` run 45949323808 — SUCCESS. O proprietário confirmou manualmente no Preview que actualizar durante o exame regressa ao mesmo exame e mantém a contagem a partir do prazo original. Limite: recuperação apenas no mesmo navegador/dispositivo; não sincroniza tentativas entre dispositivos nem substitui validação de prazo no servidor. Sem merge ou deploy de produção.

- GER-027 — CONCLUÍDA — ChatGPT-ESTRADA-ACCESS1 / auditoria ChatGPT (2026-11-27): o proprietário confirmou a validação manual e a revisão independente da branch `feat/firebase-full-migration` confirmou a lógica de acesso no catálogo e na rota directa. Exames 1–3 gratuitos; Básico 1–25; Completo 1–50; Exame 51 bloqueado; validação de UID, estado, início/fim e carência. `scripts/testar-fluxo.js` cobre ausência de assinatura, limites dos planos, carência, expiração, UID divergente, rota directa e Exame 51; o teste identifica GER-027 como PASSOU. Limite documentado: ficheiros estáticos JS/imagens permanecem acessíveis por URL directo. Sem alteração funcional, merge, deploy de produção ou publicação de regras Firebase.

- DOC-ESTADO-001 — CONCLUÍDA — ChatGPT-ESTRADA-DOC1 (2026-11-27): criada a fonte consolidada `docs/ESTADO-ATUAL.md` e actualizados README, documentação Firebase, ePay, plano de migração e nota de estado em PENDENTE. Registadas as validações manuais do proprietário no Preview (Google login, plano Free, assinatura semanal Sandbox, confirmação/activação, desbloqueio e Exame 27), os workflows CI actuais e a falha conhecida da asserção da imagem do Exame 27. Preservadas as reservas existentes e os registos históricos; sem alterações a código funcional, `main`, regras Firebase ou produção. Commits documentais: `749d798`, `4272f51`, `a883350`, `0ebe462`, `81a5695`, `07b630c`.

- DADOS-001 — CONCLUÍDA — ChatGPT-ESTRADA-SIGNALS1 (2026-11-21): revisão cruzada do Exame 2 com os Exames 3 e 4; eliminada a sobreposição da antiga pergunta 1 sobre excepções de veículos prioritários, substituindo-a por uma situação sobre facilitar a passagem numa via congestionada (Código da Estrada, art. 39.º, n.º 2). Mapa actualizado; preservadas as restantes perguntas e imagens. Exame 2 já integrado em `index.html`; CI `Validar exames` run 44934353829 e `Validar definições` run 44934353814 — SUCCESS; Preview Vercel READY no commit `73589e2`. A pergunta 25 e o Exame 3, pergunta 22, mantêm tema geral próximo (doença/medicação), mas competências distintas: reconhecimento do risco vs. decisão preventiva.
- GER-028 — CONCLUÍDA — ChatGPT-ESTRADA-PAYFIX1 (2026-11-20): corrigida a activação idempotente ePay. Um pagamento já marcado `paid` deixa de ser confundido com uma subscrição activada; a rotina cria/actualiza `subscriptions/{uid}` quando `subscriptionActivated` ainda não é verdadeiro, e só considera duplicado quando a activação já está confirmada. `/api/payments/status` tenta recuperar activações pendentes mesmo com estado `paid`; a interface só anuncia «já foi activado» após confirmação e mantém consulta automática sem incentivar novo pagamento. Testes de regressão cobrem pagamento `paid` sem subscrição, activação única, callback repetido sem prolongamento duplicado, recuperação no endpoint e mensagem de activação pendente. CI aprovados: [Validar exames](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/44784492897), [Validar definições](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/44784492833) e [Validar integração Firebase](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/44784481598). Preview Vercel READY no commit `f060b7283bf071a77f991e0509118cdd0d4bcb73`, alias estável da branch. Não houve merge, deploy de produção nem nova cobrança.
- BE-002 / Etapa 2 (verificação independente) — CONCLUÍDA — Claude-DADOS005 (2026-11-17): confirmado que a Etapa 2 já estava concluída por outra sessão. `main` é ancestral da branch (0 atrás, 97 à frente); PR #6 integrada e PR #3 aberta em rascunho, sem merge; dados e mapas dos exames idênticos aos da `main`; Exames 1–51 presentes e ligados; validador 0 problemas; auditor sem avisos nos Exames 34–37; checks do topo da branch todos verdes. Nada foi alterado além deste registo; Etapa 3 não iniciada por esta sessão.
- GER-021 — CONCLUÍDA — ChatGPT-ESTRADA-3 (2026-11-17): corrigido `scripts/testar-fluxo.js` para simular `Element.closest()`, a relação de descendência e `app.contains()`; acrescentado cenário de clique num descendente do botão de autenticação. A falha inicial da expressão regular do mock foi corrigida antes da validação final. GitHub Actions `Validar exames`, run [43992938585](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/43992938585), passou integralmente: teste de assinaturas, fluxo FE-002, fluxo BE-002, validador oficial e build Netlify. Commits de implementação: `90bc2e3c5b4a58210cc3eb7e52e7e9095ebbb30a` e `2298f05804b36439c2c3fc1c3bdbbb4f989815ab`; reserva e coordenação: `5e01b79aae6adfde415696db87fcf47174044593`. Não foram alterados `app.js`, `index.html`, `config.js`, perguntas, regras Firebase, nem serviços externos; sem merge ou deploy de produção.
- DADOS-064 — CONCLUÍDA — Claude-DADOS005 (2026-11-16): Exame 37 reescrito em situações ao estilo do APK, sem artigos nem «Segundo o Código»; certa a única mais longa em 4 de 25; posições A7/B6/C6/D6; mapa actualizado com artigos e distâncias conferidos.
- DADOS-063 — CONCLUÍDA — Claude-DADOS005 (2026-11-16): Exame 36 reescrito em situações, sem artigos nem «Segundo o Código»; certa nunca a única mais longa; posições A7/B6/C6/D6; mapa actualizado. Auditor sem avisos.
- GER-020 — CONCLUÍDA — Claude-DADOS005 (2026-11-16): a tarefa única DADOS-063 foi dividida em DADOS-063 a DADOS-078, uma por exame (36 a 51), todas LIVRES e com a regra do dono («nunca Segundo o Código», só situações) no `docs/GUIA-PERGUNTAS.md`.
- GER-019 — CONCLUÍDA — Claude-DADOS005 (2026-11-16): criado `docs/GUIA-PERGUNTAS.md` (como escrever perguntas, alternativas e explicações) e `scripts/auditar-estilo.js` (relatório por exame); ligados em `REGRAS.md`, `INSTRUCOES.md` e `PENDENTE.md`; aberta a tarefa DADOS-063 para reformular os Exames 36–51, que ainda citam artigos e têm a certa mais longa.
- DADOS-035/DADOS-036 — CONCLUÍDA (reformulação) — Claude-DADOS005 (2026-11-16): Exames 34 e 35 reescritos em situações do dia-a-dia, sem artigos nas perguntas nem nas explicações (referências só nos mapas); Exames 32 e 33 sem «Segundo o Código» nos enunciados. Falta ainda o teste no navegador pelo dono e a comparação com os Exames 2–30.
- DADOS-007 — CONCLUÍDA — Claude-DADOS005 (2026-11-15): Exame 6 criado a partir de `original/extraido/exame6.json` (25 perguntas, imagens em `public/exames/exame6/`, 2 sinais do PDF), mapa em `docs/referencias-exames/exame6-mapeamento.md`, ligado no `index.html`.
- DADOS-008 — CONCLUÍDA — Claude-DADOS005 (2026-11-15): Exame 7 criado a partir de `original/extraido/exame7.json` (25 perguntas, imagens em `public/exames/exame7/`, sinal A47 do PDF), mapa em `docs/referencias-exames/exame7-mapeamento.md`, ligado no `index.html`. Pontos a confirmar com o dono: pergunta 12 (INATRO) e artigo da pergunta 5.
- GER-018 — CONCLUÍDA — Claude-DADOS005 (2026-11-15): sinais dos Exames 1 a 24 em melhor qualidade. 77 imagens com fundo branco procuradas no `original/referencia/sinais.pdf` por correspondência de imagem; 34 correspondências confirmadas à vista (24 perguntas trocadas em `data/exames/`; os restantes casos são do Exame 1, 3 e 5, que não usam as imagens por número) e guardadas em `public/sinais/` (600 ppp, código no nome quando lido do PDF). As 43 restantes ficam com a imagem do APK por não haver correspondência fiável (marcações, quadros de direcção, etc.).
- GER-017 — CONCLUÍDA (excepto Exames 6, 7, 15 e imagens do Exame 1/5 por decisão pendente) — Claude-DADOS005 (2026-11-15): 350 imagens do APK associadas aos Exames 9–14 e 17–24 (`public/exames/exameN/`, campo `imagem`, alinhamento pergunta↔APK confirmado por semelhança de enunciado) e Exames 9–14 e 16–24 ligados em `index.html`; validador 0 problemas e todas as imagens carregam no navegador. Falta: sinais em melhor qualidade a partir do PDF; Exames 6, 7 e 15 ainda não existem no repositório.
- GER-016 — CONCLUÍDA — Claude-DADOS005 (2026-11-15): 11 sinais dos Exames 25–30 (25: p4, p16; 26: p14; 27: p12, p25; 28: p11, p22; 29: p4, p22, p24; 30: p2) substituídos por versões vectoriais extraídas de `original/referencia/sinais.pdf` (600 ppp, em `public/sinais/`, código no nome); E25 e J12 (também usados no Exame 5) regenerados com maior resolução. Exame 30 p1 mantém a imagem do APK (desenho não existe no PDF). Validador 0 problemas; imagens dos Exames 25–30 carregam todas.
- GER-015 — CONCLUÍDA — Claude-DADOS005 (2026-11-15): Exame 25 passa a ter as 25 imagens do APK (`public/exames/exame25/`) e fica ligado em `index.html`; verificado no navegador que as imagens dos Exames 25 a 30 carregam todas (25 em cada), sem erros de ficheiros.
- GER-014 — CONCLUÍDA — Claude-DADOS005 (2026-11-14): PDFs `sinais.pdf` e `codigodeestrada.pdf` copiados do APK para `original/referencia/`; as 22 tarefas LIVRES dos Exames 6–30 passam a indicar a fonte já extraída (`original/extraido/`), as imagens, os PDFs e o Exame 4 como modelo; tarefa pendente duplicada DADOS-059 (equilibrar Exame 1) renumerada para DADOS-062.
- DADOS-005 — CONCLUÍDA — Claude-DADOS005 (2026-11-14): Exame 4 adaptado do APK (25 perguntas, `data/exames/exame4.js`), 25 imagens em `public/exames/exame4/`, mapa em `docs/referencias-exames/exame4-mapeamento.md` e exame ligado em `index.html`. Chaves do APK corrigidas nas perguntas 5, 6 e 7; pergunta 25 a confirmar no regulamento; 7 alternativas vazias preenchidas; sem artigos nem coimas nos textos; posições A7/B6/C6/D6; validador 0 problemas e teste no navegador sem erros.
- DEF-005 — CONCLUÍDA TECNICAMENTE — ChatGPT-ESTRADA-DEF1 (2026-11-14): histórico de até 20 tentativas e indicadores de progresso passam a ser lidos de `localStorage.hist`, com estados vazios e erros tratados; o último resultado da sessão pode ser reaberto enquanto `sessionStorage.ultima` existir. Perguntas guardadas ficam explicitamente identificadas como indisponíveis porque ainda não existe função de selecção/armazenamento; não foram inventados registos nem alterado `app.js` reservado pela FE-002. Teste dedicado, sintaxe e build aprovados no GitHub Actions run 43590377502. Validação visual final integrada na DEF-008.
- DEF-006 — CONCLUÍDA TECNICAMENTE — ChatGPT-ESTRADA-DEF1 (2026-11-14): a secção Subscrição e pagamentos passa a ler `config.js` e a apresentar o modo de testes real (incluindo o intervalo de exames aberto), sem o confundir com uma subscrição individual. Explica que conta, validade individual, histórico de pagamentos, renovação e cobrança não estão disponíveis; mantém a ligação funcional para consultar os planos existentes. Não foram alterados preços, planos, bloqueios nem o regime de testes; não foi simulada qualquer cobrança. Teste dedicado, sintaxe e build aprovados no GitHub Actions run 43590546930.
- DEF-007 — CONCLUÍDA TECNICAMENTE — ChatGPT-ESTRADA-DEF1 (2026-11-14): criada página pública de ajuda com perguntas frequentes e secções para suporte, reporte, apresentação da aplicação, termos, privacidade e fontes. Os atalhos de Definições abrem as secções correspondentes. Como não existe canal oficial de atendimento nem formulário de reporte, isso é indicado explicitamente; termos e política de privacidade ficam assinalados como não publicados até revisão jurídica. Nenhum contacto foi inventado e nenhuma declaração legal foi apresentada como aprovada. Teste dedicado, sintaxe e build aprovados no GitHub Actions run 43590746721.
- DEF-001 — CONCLUÍDA — ChatGPT-ESTRADA-DEF1 (2026-11-14): página principal de Definições integrada no menu e publicada em Vercel; o dono confirmou que a página abre visualmente no telemóvel. As seis categorias e atalhos internos estão presentes; o único link funcional externo é «Ver planos disponíveis». Os restantes itens são apresentados como texto/estado futuro, não como controlos operacionais. Workflow dedicado corrigido para incluir alterações a `index.html`; execução GitHub Actions `43588153474` concluída com sucesso: sintaxe JS, teste estrutural/navegação, build e verificação dos três ficheiros publicados. Documentação `docs/definicoes/DEF-001.md` actualizada. A conclusão desta tarefa limita-se à estrutura e navegação da página; funcionalidades das opções ficam para DEF-002 a DEF-007.
- DEF-003 — CONCLUÍDA TECNICAMENTE — ChatGPT-ESTRADA-DEF1 (2026-11-14): adicionados controlos para activar/desactivar avisos locais e enviar uma notificação de teste, com pedido de permissão apenas após clique explícito; estados de HTTPS, navegador não suportado e permissões por conceder/concedida/recusada são tratados. Não há push, notificações em segundo plano nem alertas automáticos de subscrição, pois não existe backend/serviço de push nesta versão. Teste e build serão confirmados pelo GitHub Actions; validação visual pelo dono fica para DEF-008.
- DEF-004 — CONCLUÍDA TECNICAMENTE — ChatGPT-ESTRADA-DEF1 (2026-11-14): a área Conta e segurança passou a informar claramente que não existe registo, início de sessão nem autenticação; por isso, perfil, palavra-passe, dispositivos e terminar sessão não são apresentados como funções activas. Documentada a persistência local real: resumo das últimas 20 tentativas em localStorage, sem conta nem sincronização, e resultado da sessão em sessionStorage. Sem recolha/edição de dados pessoais fictícia. Teste e build validados no GitHub Actions; validação visual integrada fica para DEF-008.
- DEF-002 — CONCLUÍDA TECNICAMENTE — ChatGPT-ESTRADA-DEF1 (2026-11-14): implementado selector acessível de tema claro/escuro na página Definições; preferência `estrada.tema` persistida em localStorage e aplicada globalmente à aplicação principal e à página Definições; meta theme-color actualizada; cartões, estados e cores adaptados ao tema escuro. Som e idiomas adicionais continuam explicitamente indisponíveis, sem controlos fictícios. Teste dedicado e build aprovados no GitHub Actions run 43589398555: https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/43589398555. Commits: `761f50f` e `10e86cf`. A validação visual final em telemóvel fica incluída na verificação global DEF-008. Um workflow paralelo de validação dos exames (run 43589331010) falhou numa asserção sobre `modoTesteAcessoPago` em `config.js`, ficheiro não alterado nesta tarefa; não é falha do teste DEF-002.
- DADOS-081 — CONCLUÍDA — Claude-SINAIS-32-33 (2026-11-22): sinais do PDF nas perguntas que precisam deles dos Exames 32 e 33, a pedido do dono. Análise das 50 perguntas: recebem imagem o Exame 32 (P9 paragem obrigatória M2; P14, P17 e P21 semáforo; P19 cancela D67) e o Exame 33 (P4 paragem obrigatória M2; P9 e P10 semáforo); as restantes não precisam de sinal. Reutilizados os ficheiros já extraídos do PDF a 600 ppp na DADOS-079 (`M2-paragem-obrigatoria-pdf.png`, `temp-semaforo-tres-luzes.png`, `D67-cancela-pdf.png`), sem criar cópias; as páginas 52, 20 e 24 do PDF foram conferidas visualmente. Só o campo `imagem` foi alterado (enunciados, alternativas, respostas e explicações intactos) e os mapas dos Exames 32 e 33 foram actualizados. Perguntas opcionais não tocadas, a decidir pelo dono: Exame 32 P4, P5, P8, P16, P18, P22 e P25; Exame 33 P11, P18, P24 e P25. Também a decidir: se a P9 do Exame 32 e a P4 do Exame 33 passam a dizer «o sinal da imagem», como na DADOS-079. Testado: `scripts/validar-exames.js` (51 ficheiros, 0 problemas), auditor de estilo (sem alterações nas linhas dos Exames 32 e 33) e teste de fluxo dos Exames 32 e 33 no simulador de DOM (passa com as alterações e falha sem elas). Nota: `scripts/testar-fluxo.js` falha no `main` limpo na secção FE-012 («O exame só deve começar depois do login», Exame 42), com e sem esta tarefa. A reserva DADOS-034 (Exame 33) continua EM CURSO no PENDENTE apesar de o exame estar publicado (`277ea65`); falta o dono fechá-la.
- DADOS-079 — CONCLUÍDA — Claude-SINAIS-47 (2026-11-22): imagens de sinais extraídas de `original/referencia/sinais.pdf` (600 ppp, sem legenda) nas perguntas que precisam delas dos Exames 45–51. Exame 47: Q17, 18, 19, 20, 23, 24, 25 (sinais temporários A64–A76). Exame 51: Q2, 15, 16 (semáforo), Q14 (cedência M1), Q19 (cancela D67), Q24 (paragem obrigatória M2). Exame 49: Q10 e Q11 (auto-estrada G74). Exames 45, 46, 48 e 50 não precisam de sinal (48: o triângulo de pré-sinalização é equipamento do veículo e não consta do PDF). Nomes `temp-*` para os sinais temporários, porque os códigos A64–A76 repetem códigos de outros quadros. A rever em DADOS-074: Exame 47 Q25 (opção certa fala em «mudança brusca de direcção» para o A75, que o PDF chama «Atrelado de balizamento»). Mapas dos Exames 47, 49 e 51 actualizados.

## Antes do protocolo de sessões (sem ID)
- Primeira versão do site: início, catálogo de 50 exames (3 grátis), página de planos, exame com cronómetro e base PWA.
- Exame 1 completo com 25 perguntas reescritas (as de demonstração foram removidas).
- Sinal A17 redesenhado em SVG (`public/sinais/`).
- `.gitignore` e README com regras do repositório.


## Com ID
- DADOS-063 — CONCLUÍDA — Claude-DADOS063 (2026-11-16): complemento ao Exame 7 (DADOS-008, concluída por outra sessão), feito sem alterar alternativas, respostas correctas, temas nem ordem. Pergunta 10 corrigida: o enunciado, a explicação e a descrição diziam «braços abertos», mas a fotografia mostra um braço levantado na vertical e o outro estendido na horizontal (a resposta correcta mantém-se). Imagens das perguntas 2, 18 e 20 passam a sinais do PDF a 600 ppp, sem a marca de água do APK (novos `sem-codigo-area-reservada-veiculos-emergencia.png` e `sem-codigo-parque-estacionamento-limitado-60-min.png`; a 20 reutiliza o ficheiro existente). Mapa `docs/referencias-exames/exame7-mapeamento.md`: corrigidos os artigos das perguntas 5 (art. 56.º, n.º 1, e não 52.º) e 24 (art. 20.º, n.º 1, e não 36.º) e registados os artigos confirmados das perguntas 1, 10, 11, 12, 13, 15 e 21. Testado: `scripts/validar-exames.js` (51 ficheiros, 0 problemas) e teste do fluxo completo do Exame 7 no simulador de DOM (passa com a versão nova e falha com a anterior). Por confirmar com o dono: função exacta do INATRO e a frase «as multas podem ser pagas em mais de um local» na pergunta 12; art. 9.º do Regulamento de Sinais a conferir no texto oficial. Nota: `scripts/testar-fluxo.js` já falhava no `main` antes desta tarefa («Google deve permanecer desactivado», efeito da FE-012), sem relação com este trabalho. Aviso de ID duplicado: o número DADOS-063 foi reutilizado horas depois (lote DADOS-063 a DADOS-078, Exames 36 a 51; entrada do Exame 36 por Claude-DADOS005). Esta linha refere-se apenas ao complemento do Exame 7: reserva `0a6308a` e conclusão `9398313`. Cabe ao dono decidir se renumera alguma das duas.
- GER-010 — CONCLUÍDA — Claude-GER010 (2026-11-12): criado `docs/conteudos/perguntas-frequentes.md` (documento editorial interno, ainda não ligado ao site): 31 perguntas em 7 secções (exames, estrutura, tempo, avaliação, revisão, preparação, utilização). Cada resposta indica a origem (APK, REGRAS, ESPEC, CÓDIGO ou EDITORIAL) e o estado (Em vigor, Decidido por implementar, Planeado, Editorial); 11 factos do APK (A1–A11) vêm de análise estática do código e dos ecrãs, sem executar a app e sem copiar texto ou imagens. As respostas sobre feedback durante o exame, semáforo e «Rever exame» ficam marcadas «por implementar (FE-002)» porque o site actual ainda mostra certo/errado após cada resposta. Dúvidas registadas para o dono (D1–D7), entre elas: o APK aprova com 18 acertos e o ESTRADA com 18 valores (23 certas); existência de um «modo estudo» à parte; navegação entre perguntas; rótulos Aprovado/Reprovado; categoria de carta; retomar tentativa; canal de suporte. Validação documental: estrutura, duplicados, referências, números e factos contra `config.js`, `app.js`, `planos.js` e `index.html` (todos OK). Não se alterou interface, código, dados de exames nem ficheiros de outras tarefas.
- GER-007 — CONCLUÍDA — Claude-GER007 (2026-11-10): validador `scripts/validar-exames.js` (sem dependências; `node scripts/validar-exames.js`). Verifica cada `data/exames/exameN.js`: 25 perguntas, 4 alternativas, índice de `correta` válido, explicação presente, números de pergunta repetidos, imagens existentes dentro do repositório, e que o ficheiro define `window.EXAMES[N]` com N igual ao nome. Código de saída 1 se houver falhas. Não altera ficheiros de exame; testado com o exame 1 (sem problemas) e com ficheiros deliberadamente errados.
- GER-009 — CONCLUÍDA — ChatGPT-1 (2026-11-10): protocolo de coordenação entre sessões actualizado em `INSTRUCOES.md`; GitHub definido como fonte de verdade com consulta directa, confirmação pós-escrita e reserva concorrente de tarefas para impedir duplicação.
- GER-002 — CONCLUÍDA — Claude-1: estados LIVRE / EM CURSO / CONCLUÍDA explícitos no `INSTRUCOES.md`, com campo `último sinal` e regra para sessões que param por limite (a tarefa fica protegida; reassumir só com autorização do dono).
- GER-003 — CONCLUÍDA — Claude-1: regra "enviar por blocos" (a sessão não vê o seu limite) e secção "Conferir o texto com o histórico (git log)" no `INSTRUCOES.md`; removida a regra de "fechar antes do limite", que não se pode cumprir.
- DADOS-003 — CONCLUÍDA — Claude-2 (2026-11-09): sinais recortados do `sinais.pdf` (G11, E1, N5, D16, H4, E47, N34) em `public/sinais/` e ligados às perguntas 4, 10, 14, 16, 17, 21 e 25 do exame 1 (a pergunta 1 já usava o A17).
- GER-001 — CONCLUÍDA — Claude-1: os dois documentos (Especificação Técnica v3.0 e Modelo de Assinaturas e Monetização) juntos num só em `docs/ESTRADA_Especificacao_Tecnica.md` (v3.1), com o modelo dentro das secções 10 e 11, sem repetições; preços e planos iguais aos de `config.js`; `REGRAS.md` aponta para ele. Fica por decidir pelo dono: quais dos 50 exames entram nos planos Básico (25).
- DADOS-004 — CONCLUÍDA — Claude-2 (2026-11-09): imagens de cena do exame 1 (perguntas 2, 3, 7 e 15) em `public/cenas/`, geradas pelo dono e ligadas em `data/exames/exame1.js`. Pergunta 7: enunciado ajustado para «faixas pintadas» porque a lomba da imagem tem faixas amarelas e brancas.
- GER-004 — CONCLUÍDA — Claude-2 (2026-11-09): APK original guardado em `original/` (62 MB) como referência de trabalho para todas as sessões, por decisão do dono, com o repositório ainda público. `.gitignore`, `README.md` e `REGRAS.md` ajustados (APKs gerados em `android/` continuam fora do repositório).
- GER-008 — CONCLUÍDA — Claude-GER008 (2026-11-11): proposta técnica do backend na OCI em `docs/architecture/DECISAO_BACKEND_OCI.md`. Recomenda uma VM Ampere A1 Always Free (limite actual 2 OCPU/12 GB) com PostgreSQL próprio e cópias cifradas no Object Storage; compara com Autonomous Database, MySQL HeatWave e PostgreSQL gerido (pago); lista riscos (instâncias ociosas, capacidade, ponto único de falha), custos, etapas e decisões do dono. Pontos por confirmar listados no documento. Nada foi criado na Oracle; a escolha final depende do dono.
- GER-005 — CONCLUÍDA — Claude-GER005 (2026-11-11): auditoria comparativa do Exame 1 em `docs/auditorias/exame-1.md`. Das 25 perguntas, 22 a manter, 2 a melhorar (5 e 15) e 1 a corrigir (25: a imagem mostra 400 m e o texto fala em 300 m); nenhuma a substituir. O objectivo e a resposta de cada pergunta coincidem com o original; as regras verificadas conferem com o Código da Estrada. Nada foi alterado em `exame1.js`; as correcções aguardam aprovação do dono.
- FE-003 — CONCLUÍDA — ChatGPT-FE003 (2026-11-12): auditoria integral dos ficheiros textuais rastreados no repositório, documentada em `docs/auditorias/icone-interface.md`. Não foram encontrados emojis usados na interface; os únicos caracteres gráficos são ✓/✗ em `app.js` e ✓ em `public/assinaturas/planos.js`, classificados como símbolos Unicode, não emojis. `icons/` contém apenas os dois PNG de instalação PWA referenciados pelo manifesto. Não foram necessárias substituições de emojis; nenhum ficheiro reservado foi alterado.
- GER-006 — CONCLUÍDA — Claude-GER006 (2026-11-12): catálogo de referência dos sinais do ESTRADA em `docs/referencia-sinais.md`. Os 8 sinais do Exame 1 (A17, D16, E1, E47, G11, H4, N34 e o ficheiro N5) foram conferidos, por leitura visual, com `assets/sinais.pdf` (código, designação como no PDF, página, imagem e pergunta). 6 confirmados (3 com nota) e 2 divergentes: o sinal do ficheiro N5 tem código N21 na pág. 55 e N’5 na pág. 57 do PDF, e o N5 da pág. 53 é outro sinal («Travessia de peões»); N34 mostra 400 m na imagem e 300 m no texto da pergunta 25. Nada foi alterado em imagens, perguntas ou código; as decisões ficam com o dono.
- FE-004 — CONCLUÍDA — ChatGPT-ASSINATURAS (2026-11-12): área de assinaturas integrada na aplicação (`#/planos`), com encaminhamento dos exames bloqueados para os planos. Componente redesenhada em `public/assinaturas/planos.js` e `planos.css`: cinco planos lidos de `config.js`, cartões seleccionáveis, botão por plano, benefícios, validade e aviso explícito de pagamentos inactivos. Demonstração em `docs/referencias/assinatura/preview.html`; teste automatizado sem dependências em `scripts/testar-assinaturas.js`. Validação local: sintaxe JavaScript e interacções (5 cartões, preços/benefícios, selecção, CTA e avisos) aprovadas; renderização visual de referência em 1365×1000 e 390×844 inspeccionada. O Chromium headless não arrancou neste ambiente, pelo que não se declara teste num navegador real nem num telemóvel físico. Nenhum preço ou benefício comercial foi alterado.
- DADOS-052 — CONCLUÍDA — Claude-DADOS052 (2026-11-12): correcções do Exame 1 aprovadas pelo dono após a auditoria GER-005. Pergunta 25: sinal da portagem redesenhado com 300 m e bordas completas (coincide com o texto). Pergunta 15: seta vermelha de movimento na imagem. Pergunta 5: explicação com a regra da inclinação (Art. 41 n.º 4). Pergunta 7: descrição da imagem corrigida (faixas amarelas e brancas). `node scripts/validar-exames.js` sem problemas. Grafia (1990 ou anterior) por decidir pelo dono; gesto da pergunta 15 por confirmar no regulamento de sinalização.
- DADOS-053 — CONCLUÍDA — Claude-DADOS053 (2026-11-12): alinhamento do Exame 1 com o catálogo de sinais (GER-006), autorizado pelo dono. Pergunta 14: ficheiro do sinal renomeado de N5 para N21 (código do `sinais.pdf`, pág. 55; imagem não editada) e `exame1.js` actualizado. Pergunta 4: descrição da imagem corrigida (painel isolado). Catálogo `docs/referencia-sinais.md` actualizado (D1, D2 e D3 corrigidos; D4 e D5 por decidir pelo dono). `node scripts/validar-exames.js` sem problemas.
- GER-011 — CONCLUÍDA — ChatGPT-ESTRADA (2026-11-12): estratégia global definida pelo dono e registada em `REGRAS.md` e `INSTRUCOES.md`: prioridade em concluir os 50 exames e o âmbito funcional completo, deixando integrações externas tecnicamente preparadas quando não puderem ser activadas; depois executar auditoria global, testes, correcções, estabilização e lançamento Android. Melhorias não críticas ficam para a fase de auditoria, sem dispensar testes mínimos por entrega nem correcções imediatas de falhas graves.\n
- DADOS-032 — CONCLUÍDA — Claude-DADOS032 (2026-11-12): Exame 31 (conteúdo original, foco: regras gerais de circulação e posição na via) em `data/exames/exame31.js`, com mapa de rastreabilidade em `docs/referencias-exames/exame31-mapeamento.md`. 25 perguntas só de texto, 4 alternativas, explicação por pergunta; cada pergunta cita artigo e número do Código da Estrada (texto do PDF do APK, `assets/codigodeestrada.pdf`) e a página do PDF. Respostas certas equilibradas (A=7, B=6, C=6, D=6). `node scripts/validar-exames.js` sem problemas; aberto em Chromium headless numa cópia de teste com o script acrescentado, sem erros. POR FAZER / POR DECIDIR PELO DONO: (1) o exame ainda não está registado em `index.html` (ficheiro partilhado, não alterado por esta tarefa); (2) validação jurídica: respostas conferidas só com o texto do PDF, falta revisão por profissional e confirmar o n.º do diploma e que o texto de 2011 continua em vigor (revisão do Código apenas proposta em 16-06-2026, segundo a Lusa); (3) pergunta 10: interpretação de «dar a direita à parte central» (rotunda com a parte central do lado direito, coerente com a circulação pela esquerda); (4) comparação de originalidade feita só com o Exame 1, porque os Exames 2 a 7 ainda estão em curso.
- DADOS-033 — CONCLUÍDA — Claude-DADOS033 (2026-11-13): Exame 32 (conteúdo original, foco: prioridade de passagem e cedência de passagem) em `data/exames/exame32.js`, com mapa de rastreabilidade em `docs/referencias-exames/exame32-mapeamento.md`. 25 perguntas só de texto, 4 alternativas, explicação por pergunta; cada pergunta cita artigo e número do Código da Estrada (texto do PDF do APK) e a página do PDF (arts. 14.º, 15.º, 38.º, 39.º, 40.º, 65.º a 67.º, 69.º e 106.º). Respostas certas equilibradas (A=7, B=6, C=6, D=6). `node scripts/validar-exames.js` sem problemas; testado em Chromium headless numa cópia de teste com o script acrescentado: abre, 25 perguntas, 20/20 ao acertar todas, sem erros. Integração concluída posteriormente na tarefa FE-005: `index.html` carrega `data/exames/exame32.js` antes de `app.js`, permitindo que o catálogo reconheça o exame. A validação jurídica profissional não foi incluída no âmbito desta integração, conforme orientação do dono.
- FE-005 — CONCLUÍDA — ChatGPT-FE005 (2026-11-13): integrado o Exame 32 na aplicação através de uma única tag `<script src="data/exames/exame32.js"></script>` em `index.html`, imediatamente após o Exame 1 e antes dos scripts de interface/`app.js`. Confirmado no GitHub: referência única, ficheiro existente e ordem de carregamento correcta; o catálogo usa `window.EXAMES[n]` para reconhecer exames disponíveis. Não foram alterados `app.js`, estilos nem perguntas. Validação estática do HTML e dos caminhos concluída; não foi executado teste interactivo em navegador/dispositivo nesta sessão.
- FE-006 — CONCLUÍDA — Claude-FE006 (2026-11-13): Exame 31 integrado na aplicação com uma única tag `<script src="data/exames/exame31.js"></script>` em `index.html`, entre `exame1.js` e `exame32.js`; autorizado pelo dono. Não foram alterados `app.js`, estilos, `config.js` nem perguntas. `node scripts/validar-exames.js` sem problemas (3 ficheiros). Testado em Chromium headless numa cópia com `gratuitos` aumentado só para o teste: o catálogo reconhece o 31 e o 32, o Exame 31 abre na pergunta 1 de 25 e não há erros na consola. No site real o 31 continua bloqueado por plano, porque só os 3 primeiros são gratuitos (decisão do dono em `REGRAS.md`).
- DADOS-035 — PARCIAL — ChatGPT-DADOS035 (2026-11-13): Exame 34 revisto contra os artigos 41.º–44.º do PDF oficial do INATRO (pp. 15–16); 25 perguntas, distribuição A=6/B=7/C=6/D=6 e sem duplicações prováveis nos exames acessíveis (1, 31, 32 e 35–37). Validação estrutural equivalente aos critérios do script passou. O validador oficial node scripts/validar-exames.js passou no GitHub Actions (7 ficheiros verificados, 0 problemas); teste no navegador e comparação com exames ainda não publicados pendentes. Todas as imagens são null.
- DADOS-036 — PARCIAL — ChatGPT-DADOS036 (2026-11-13): Exame 35 revisto contra os artigos 23.º, 42.º, 45.º e 46.º do PDF oficial do INATRO (pp. 7, 15 e 17). Perguntas 5, 13 e 22 corrigidas para testar os n.os 2, 3 e 4 do artigo 45.º. 25 perguntas, distribuição A=7/B=6/C=6/D=6 e sem duplicações prováveis nos exames acessíveis. Validação estrutural equivalente passou; validador oficial executado no GitHub Actions: 7 ficheiros verificados, 0 problemas. Teste no navegador e comparação com exames ainda não publicados pendentes. Todas as imagens são null.
- DADOS-037 — PARCIAL — ChatGPT-DADOS037 (2026-11-13): Exame 36 revisto contra os artigos 20.º, 29.º, 30.º, 32.º, 33.º e 34.º do PDF oficial do INATRO (pp. 6, 10–12); 25 perguntas, distribuição A=7/B=6/C=6/D=6 e sem duplicações prováveis nos exames acessíveis. Validação estrutural equivalente passou; validador oficial executado no GitHub Actions: 7 ficheiros verificados, 0 problemas. Teste no navegador e comparação com exames ainda não publicados pendentes. Todas as imagens são null.
- DADOS-038 — PARCIAL — ChatGPT-DADOS038 (2026-11-13): Exame 37 revisto contra os artigos 49.º–51.º do PDF oficial do INATRO (pp. 18–19); 25 perguntas, distribuição A=7/B=6/C=6/D=6 e sem duplicações prováveis nos exames acessíveis. Validação estrutural equivalente passou; validador oficial executado no GitHub Actions: 7 ficheiros verificados, 0 problemas. Teste no navegador e comparação com exames ainda não publicados pendentes. Todas as imagens são null.
- DADOS-044 — CONCLUÍDA — ChatGPT-1 (2026-11-13): criado o Exame 43 com 25 perguntas originais sobre iluminação e visibilidade, quatro alternativas e explicações; mapa de rastreabilidade em `docs/referencias-exames/exame43-mapeamento.md`, com base no Código da Estrada publicado pelo INATRO (arts. 28.º, 59.º–63.º e 96.º). Respostas correctas A=7/B=6/C=6/D=6. Validador oficial GitHub Actions aprovado (7 ficheiros, 0 problemas); teste de carregamento do ficheiro aprovado. Comparação de originalidade limitada aos exames publicados e acessíveis (1, 31, 32 e 34–37); a comparação integral será repetida quando os restantes exames estiverem no repositório. A validação visual da interface fica para a tarefa de integração, pois esta entrega criou apenas dados e documentação.
- DADOS-045 — CONCLUÍDA — ChatGPT-1 (2026-11-13): criado o Exame 44 com 25 perguntas originais sobre segurança em situações de avaria, pré-sinalização de perigo, circulação de animais e peões, além de altura da carga; mapa em `docs/referencias-exames/exame44-mapeamento.md`, com base no Código da Estrada publicado pelo INATRO (arts. 56.º, 90.º, 91.º, 100.º, 102.º, 103.º e 105.º). Respostas correctas A=6/B=7/C=6/D=6. Validador oficial GitHub Actions aprovado (7 ficheiros, 0 problemas); teste de carregamento do ficheiro e validação estrutural aprovados. Comparação de originalidade limitada aos exames publicados e acessíveis (1, 31, 32 e 34–37); a comparação integral será repetida quando os restantes exames estiverem no repositório. A validação visual da interface fica para a tarefa de integração, pois esta entrega criou apenas dados e documentação.

- DADOS-039 — PARCIAL — ChatGPT-ESTRADA-2 (2026-11-13): Exame 38 e mapa publicados no commit `bf8f8b29db2b1e103a2476debea6a83ccedfbac5`; 25 perguntas sobre passagem de peões e utilizadores vulneráveis, com base nos arts. 22.º, 32.º e 102.º–107.º. Distribuição A=6/B=8/C=7/D=4. GitHub Actions aprovado no run 43449364995 (sintaxe JS, teste de assinaturas e validador oficial); teste no navegador pelo dono pendente. A tarefa permanece EM CURSO até ambas as verificações estarem confirmadas.

- DADOS-040 — CONCLUÍDA — ChatGPT-ESTRADA-4 (2026-11-13): revisto o Exame 39 e o mapa de rastreabilidade. Confirmado o Regulamento de Sinais de Trânsito no Boletim da República, I Série, n.º 38, 4.º Suplemento, de 29-09-2009 (Decreto n.º 51/2009). Corrigidas as referências dos arts. 23.º e 37.º, n.º 1; D3 identificado como «Estrada com prioridade»; actualizadas as bases legais de prioridade no Código (arts. 14.º, 15.º, 38.º e 39.º). Substituídas as antigas perguntas 21, 22 e 24 para reduzir sobreposições com os Exames 38 e 31, mantendo 25 perguntas e distribuição A=6/B=7/C=6/D=6. GitHub Actions run 43467123529 aprovado (sintaxe, teste de assinaturas e validador oficial). A comparação com os Exames 2–30 fica para quando forem incorporados a partir do aplicativo original; teste visual no navegador fica para validação do dono.
- DADOS-041 — CONCLUÍDA — ChatGPT-ESTRADA-4 (2026-11-13): revisto o Exame 40 e o mapa de rastreabilidade com base no Regulamento de Sinais de Trânsito do Decreto n.º 51/2009, publicado no Boletim da República, I Série, n.º 38, 4.º Suplemento. Corrigida a fonte normativa para exemplar oficial; confirmadas as descrições dos sinais E e F; substituídas as perguntas 24 e 25, que repetiam a hierarquia de sinais já coberta no Exame 39, por E54/E55 (estacionamento condicionado) e F14 (via obrigatória para veículos que transportam substâncias perigosas). Mantidas 25 perguntas e distribuição A=6/B=7/C=7/D=5. GitHub Actions run 43467474257 aprovado (sintaxe, teste de assinaturas e validador oficial). Teste visual no navegador fica para validação do dono; comparação com Exames 2–30 será feita quando forem incorporados a partir do aplicativo original.
- DADOS-042 — CONCLUÍDA — ChatGPT-ESTRADA-4 (2026-11-13): revisto o Exame 41 e o mapa de rastreabilidade com base no Regulamento de Sinais de Trânsito do Decreto n.º 51/2009, publicado no Boletim da República, I Série, n.º 38, 4.º Suplemento. Confirmadas as marcas O1–O8, P1–P13 e R1–R6. Substituídas as perguntas 23 e 24, que repetiam a hierarquia de sinalização do Exame 39, e a pergunta 25, que repetia a excepção de cor, por R3 (trânsito proibido a motociclos), R4 (aproximação de passagem de nível) e R6 (obstáculos/construções perigosas). Mantidas 25 perguntas e distribuição A=7/B=7/C=6/D=5. GitHub Actions run 43467822724 aprovado (sintaxe, teste de assinaturas e validador oficial). Teste visual no navegador fica para validação do dono; comparação com os Exames 2–30 será feita quando forem incorporados a partir do aplicativo original.
- DADOS-043 — CONCLUÍDA — ChatGPT-ESTRADA-4 (2026-11-13): revisto o Exame 42 e o mapa de rastreabilidade com base no Regulamento de Sinais de Trânsito do Decreto n.º 51/2009, publicado no Boletim da República. Confirmados os gestos dos agentes (art. 9.º), sinais luminosos (arts. 17.º–20.º) e hierarquia (art. 8.º). Substituída a pergunta 24, que repetia a prevalência das ordens dos agentes já testada na pergunta 1 e no Exame 39, por uma questão sobre a prevalência da sinalização temporária sobre semáforos permanentes. Mantidas 25 perguntas e distribuição A=7/B=7/C=6/D=5. GitHub Actions run 43468215687 aprovado (sintaxe, teste de assinaturas e validador oficial). Teste visual no navegador fica para validação do dono; comparação com Exames 2–30 será feita quando forem incorporados a partir do aplicativo original. Adenda 11-12-2026: a auditoria semântica integral posterior identificou repetição de sinais manuais de agentes com exames anteriores; Q2/Q3/Q4/Q6 foram substituídas por sinais manuais do condutor quando os indicadores estão avariados (art. 46.º, n.º 3, als. a), c), d) e e)), mantendo 25 perguntas e as chaves nas mesmas posições. A validação CI destas alterações está pendente.
- DADOS-046 — PARCIAL — ChatGPT-ESTRADA-2 (2026-11-13): criado e publicado o Exame 45 com 25 perguntas originais sobre habilitação, documentos do veículo, matrícula, inspecção, seguro e condições de segurança, com mapa de rastreabilidade. Respostas correctas: A=7, B=7, C=6, D=5. Base principal: Código da Estrada disponibilizado pelo INATRO, arts. 16.º, 117.º–120.º, 122.º, 125.º–127.º, 132.º–135.º, 157.º e 159.º–161.º. Validação estrutural interna aprovada; validador oficial/CI por confirmar. Teste no navegador adiado para verificação conjunta após o Exame 51.
- DADOS-047 — PARCIAL — ChatGPT-ESTRADA-2 (2026-11-13): criado e publicado o Exame 46 com 25 perguntas originais sobre transporte de passageiros e carga, com mapa de rastreabilidade. Respostas correctas: A=7, B=6, C=5, D=7. Base: Código da Estrada disponibilizado pelo INATRO, arts. 53.º–58.º e 64.º. Validação estrutural interna aprovada; validador oficial/CI por confirmar. Teste no navegador adiado para verificação conjunta após o Exame 51.
- DADOS-048 — PARCIAL — ChatGPT-ESTRADA-2 (2026-11-13): criado e publicado o Exame 47 com 25 perguntas originais sobre sinalização de manobras, mudança de direcção, inversão do sentido de marcha e marcha atrás, com mapa de rastreabilidade. Respostas correctas: A=7, B=6, C=6, D=6. Base: Código da Estrada, arts. 23.º e 45.º–48.º. Validação estrutural interna aprovada; validador oficial/CI por confirmar. Teste no navegador adiado para verificação conjunta após o Exame 51.
- DADOS-049 — PARCIAL — ChatGPT-ESTRADA-2 (2026-11-13): criado e publicado o Exame 48 com 25 perguntas originais sobre imobilização por avaria, sinalização de perigo, identificação após acidente, assistência a vítimas e procedimentos com autoridades, com mapa de rastreabilidade. Respostas correctas: A=7, B=7, C=5, D=6. Base: Código da Estrada disponibilizado pelo INATRO, arts. 85.º, 90.º–92.º, 147.º e 151.º–155.º. Validação estrutural interna aprovada; validador oficial/CI por confirmar. Teste no navegador adiado para verificação conjunta após o Exame 51.
- DADOS-050 — PARCIAL — ChatGPT-ESTRADA-2 (2026-11-13): criado e publicado o Exame 49 com 25 perguntas originais sobre velocidade adequada, distâncias de segurança, visibilidade, luzes, dispositivos de segurança e prevenção de riscos, com mapa de rastreabilidade. Respostas correctas: A=7, B=6, C=6, D=6. Base: Código da Estrada disponibilizado pelo INATRO, arts. 20.º, 22.º, 28.º–32.º, 60.º, 61.º, 63.º, 87.º e 89.º. Validação estrutural interna aprovada; validador oficial/CI por confirmar. Teste no navegador adiado para verificação conjunta após o Exame 51.
- DADOS-051 — PARCIAL — ChatGPT-ESTRADA-2 (2026-11-13): criado e publicado o Exame 50 com 25 perguntas originais integradoras sobre prioridades, semáforos, sinalização, manobras, carga, passageiros, avarias, acidentes, segurança e habilitação, com mapa de rastreabilidade. Respostas correctas: A=6, B=7, C=6, D=6. Base: Código da Estrada disponibilizado pelo INATRO e Regulamento de Sinais de Trânsito para referências específicas mapeadas. Validação estrutural interna aprovada; validador oficial/CI por confirmar. Teste no navegador adiado para verificação conjunta após o Exame 51.
- DADOS-055 — PARCIAL — ChatGPT-ESTRADA-2 (2026-11-13): criado e publicado o Exame 51 com 25 perguntas originais integradoras sobre veículos de urgência, acidentes, avarias, sinalização, passageiros, carga, habilitação e segurança, com mapa de rastreabilidade. Respostas correctas: A=7, B=6, C=6, D=6. Base: Código da Estrada disponibilizado pelo INATRO e Regulamento de Sinais de Trânsito para referências específicas já mapeadas. Validação estrutural interna aprovada; validador oficial/CI por confirmar. Teste no navegador reservado à verificação conjunta após o Exame 51.


- FE-007 — CONCLUÍDA — ChatGPT-ESTRADA-4 (2026-11-13): integração dos Exames 33–51 no `index.html`, preservando os scripts 31 e 32; 21 scripts únicos e em ordem, todos antes de `app.js`. Confirmados os 21 ficheiros de dados e os 21 mapas; todos os exames 31–51 têm 25 perguntas, quatro alternativas, índice de resposta válido e explicação. `config.js` actualizado para `totalExames: 51`, para o catálogo reconhecer o Exame 51. GitHub Actions run 43465023942 aprovado (sintaxe JS, teste de assinaturas e validador oficial). Teste visual/interactivo no navegador não foi executado nesta sessão e fica para validação do dono; os limites de acesso dos planos 25/50 não foram alterados.

- DADOS-056 — CONCLUÍDA — ChatGPT-ESTRADA-4 (2026-11-13): harmonizado o Exame 43 com o catálogo 31–51. A antiga pergunta 18 repetia exactamente a pergunta 23 do Exame 50 sobre uso indevido de luzes de nevoeiro em noite limpa; foi substituída pela regra do artigo 97.º, n.º 2, do Código da Estrada: em caso de avaria das luzes, os velocípedes devem ser conduzidos à mão. Mantidas 25 perguntas e distribuição A=7/B=6/C=6/D=6. GitHub Actions run 43468501699 aprovado (sintaxe JavaScript, teste de assinaturas e validador oficial).

- DADOS-057 — CONCLUÍDA — ChatGPT-ESTRADA-4 (2026-11-14): harmonizado o Exame 44 com o catálogo 31–51. Substituídas as perguntas 1–12 (avarias/pré-sinalização, duplicadas no Exame 48) e 18–24 (circulação de peões, duplicadas no Exame 38) por regras de transporte de passageiros, carga, dimensões e autorização especial (Código da Estrada, arts. 54.º–58.º). Mantidas as perguntas 13–17 sobre animais e a pergunta 25 sobre altura máxima de carga. A pergunta 24 foi actualizada para identificar o INATRO, IP, como entidade actualmente indicada para pedidos de autorização especial, distinguindo a referência histórica ao INAV no art. 58.º. Mantidas 25 perguntas e distribuição A=6/B=7/C=6/D=6. GitHub Actions run 43469197859 aprovado (sintaxe, teste de assinaturas e validador oficial). Teste visual no navegador fica para validação do dono; comparação com Exames 2–30 será feita quando forem incorporados a partir do aplicativo original.

- DADOS-058 — PARCIAL — ChatGPT-ESTRADA-4 (2026-11-14): auditoria e harmonização dos Exames 45–51 iniciada. No Exame 50, substituídas as perguntas 13, 16, 17, 18, 19, 20 e 24, que repetiam competências de passagens de nível, velocidade, cartas de condução, seguro, peões e fadiga já cobertas nos Exames 36, 38, 42, 43, 45 e 49. Novas perguntas sobre barreiras em passagem de nível, velocidade de pesados, reconhecimento/troca de cartas estrangeiras, cintos de segurança, prioridade à direita e álcool zero para condutores profissionais. Mantidas 25 perguntas e distribuição A=6/B=7/C=6/D=6. GitHub Actions run 43469766034 aprovado. A tarefa fica LIVRE para continuar a auditoria e harmonização dos Exames 45–49 e 51.
- FE-002 — PARCIAL — ChatGPT-ESTRADA-6 (2026-11-13): removida a mudança para `#/realizar` que provocava `hashchange` e devolvia o candidato ao início; o exame mantém-se no ecrã e o cronómetro inicia. Teste de fluxo refeito para simular `hashchange` assíncrono e verificar todos os Exames 31–51, cronómetro, foco, ausência de feedback, submissão automática na 25.ª resposta, confirmação de perguntas em branco na submissão manual, notas 20,0/18,4/17,6, semáforo e revisão das 25 perguntas e texto alternativo das imagens testado na pergunta e na revisão. Resultado e respostas guardados em `sessionStorage` e restaurados em `#/resultado` e `#/rever`; texto alternativo das imagens usa `q.imagem.descricao`; terminologia ajustada para «Exame». GitHub Actions run 43502622708 aprovado (sintaxe, assinaturas, fluxo, validador oficial e build Netlify). `modoTesteAcessoPago` foi definido como `false` em `config.js` antes da publicação; o teste automatizado activa temporariamente o acesso 31–51 apenas no seu contexto isolado e confirma que o catálogo encaminha os exames pagos para os planos quando a opção está false. A publicação Netlify não deverá abrir os Exames 31–51; alinhar a meta da FE-005, que anteriormente previa acesso público temporário. Os Exames 2 e 3 não existem ainda, pelo que os três gratuitos não estão completos; recomendação: aguardar esses exames. Validação visual em telemóvel e exame completo no URL Netlify ficam pendentes; tarefa não concluída. Lacunas do ponto 8 registadas sem as resolver: apenas 22/51 exames, imagens só no Exame 1, pagamentos inactivos, ausência de service worker, FE-001 por validar, grafia e gesto da pergunta 15 por decidir.
- FE-008 — PARCIAL — ChatGPT-ESTRADA-8 (2026-11-13): ícones SVG inline adicionados à marca/Início, navegação Exames e Planos; menu hambúrguer funcional em ecrãs pequenos, com aria-expanded/aria-label e fecho ao navegar. Alterados `index.html`, `styles.css` e `app.js`; sem emojis ou controlos sem destino. GitHub Actions run 43498563745 aprovado (sintaxe JS, teste de assinaturas, fluxo completo dos exames, validador oficial e build Netlify). A auditoria FE-003 já concluída era apenas pesquisa de emojis e não incluía esta implementação. Falta validação visual/interactiva em navegador pelo dono.
- DADOS-054 — CONCLUÍDA — Claude-DADOS054 (2026-11-14): extractor `tools/extrair_apk.py` que interpreta o bytecode de `BaseDadosExame.<init>` do APK e recupera os exames originais 1 a 10 (250 perguntas, 4 alternativas, resposta certa, imagem pelo mesmo índice) em `original/extraido/exameN.json`, com 250 imagens, `mapeamento.json/csv`, `nao-recuperado.json`, `RELATORIO.md` e `ESTADO.json`; documentação em `docs/extracao/LEIAME.md`; 8 testes em `tests/test_exames_originais.py` a passar, incluindo reprodutibilidade, também numa cópia limpa do remoto. O APK não tem explicações nem tema (ficam `null`). Respostas certas por validar com o Código da Estrada. Corrige uma leitura preliminar que repetia valores em 8 perguntas (E1:4, E2:13, E4:5 e 7, E8:3 e 18, E9:5, 9 e 25) por não reconhecer `const-string/jumbo`. Commits: a0b37b1, f8217db, fb31d07, 958482e, 8c9d429. Os exames 11 a 30 ficam para o bloco seguinte.
- DADOS-059 — CONCLUÍDA — Claude-DADOS059 (2026-11-13): extraídos do APK os exames originais 11 a 20 (250 perguntas, 4 alternativas, resposta indicada pelo APK e imagem pelo mesmo índice) para `original/extraido/exame11.json` a `exame20.json`, com 250 imagens novas em `original/extraido/imagens/exame11` a `exame20`. Reutilizado o extractor de DADOS-054 (`tools/extrair_apk.py`), com o âmbito alargado a 1–20 (extractor, testes e `docs/extracao/LEIAME.md`); `mapeamento.json/csv`, `RELATORIO.md`, `ESTADO.json` e `nao-recuperado.json` regenerados. Os exames 1 a 10 ficaram sem alterações (nenhum ficheiro deles mudou no `git status`). Os 8 testes de `tests/test_exames_originais.py` passam; nas 250 perguntas há imagem associada e a resposta certa nunca é uma alternativa vazia; sem imagens por encontrar. Avisos automáticos do relatório (não corrigidos, são do APK): muitas perguntas têm a 4.ª alternativa vazia (5 a 14 por exame) e há enunciados repetidos dentro do mesmo exame (sobretudo perguntas de sinais, onde a imagem faz a diferença). O APK não tem explicações nem tema (ficam `null`). POR FAZER: as respostas certas ainda não foram validadas com o Código da Estrada; a adaptação para o ESTRADA (`exameN.js` e mapas) continua nas tarefas DADOS-012 a DADOS-021 (Exames 11 a 20), que não foram tocadas; os exames 21 a 30 ficam para o bloco seguinte.
- DADOS-060 — CONCLUÍDA — Claude-DADOS060 (2026-11-13), a pedido do dono: Exame 33 (`data/exames/exame33.js`) ajustado só no texto das alternativas e das explicações. (1) As 25 explicações deixaram de citar o artigo (por exemplo «Art. 38.º, n.º 3, al. a)») e passaram a explicar a situação e o motivo da regra; os artigos continuam só no mapa `docs/referencias-exames/exame33-mapeamento.md`. (2) Alternativas reformuladas para a resposta certa deixar de ser a mais longa: de 22 em 25 para 6 em 25 (a mais curta em 6). Não foram alterados enunciados, temas, dificuldades, números, ordem, imagens, índice da resposta correcta (posições 7/6/6/6), nem o sentido jurídico; os valores (5 m, 20 m, 50 m) foram reconferidos com o texto do Código. `node scripts/validar-exames.js` sem problemas; o exame abre na pergunta 1 de 25, sem erros, numa cópia de teste com acesso aberto. Regra do dono registada: as perguntas avaliam a situação que o artigo trata, nunca o número do artigo, e as explicações descrevem o contexto, sem citar o artigo. Fica por rever pelo dono se esta regra deve ir para `REGRAS.md`.
- GER-013 — CONCLUÍDA — Claude-GER013 (2026-11-13): nova secção «Finalidade dos exames e forma das perguntas» em `REGRAS.md`, a pedido do dono: os exames servem para treinar e também para aprender; as perguntas avaliam a situação e nunca o número do artigo; as explicações descrevem o contexto da situação, sem citar artigos (ficam só no mapa de cada exame). Só foi alterado `REGRAS.md`. Por verificar: se os exames 34 a 51 e os exames do APK já cumprem estas regras (o Exame 33 foi corrigido em DADOS-060).
- FE-009 — CONCLUÍDA — Claude-FE009 (2026-11-13): Exame 2 integrado na aplicação com uma única tag `<script src="data/exames/exame2.js"></script>` em `index.html`, depois de `exame1.js`; autorizado expressamente pelo dono apesar da reserva de FE-008. Não foram alterados ícones, menu, estilos, `app.js`, perguntas nem imagens. `node scripts/validar-exames.js` sem problemas (23 ficheiros). Testado em Chromium headless: o catálogo mostra o Exame 2 como «Grátis»; o Exame 2 abre e as 25 imagens de `public/exames/exame2/` carregam, sem erros na consola.
- DADOS-006 — PARCIAL — Claude-DADOS006 (2026-11-14): Exame 5 em `data/exames/exame5.js`, com mapa de rastreabilidade em `docs/referencias-exames/exame5-mapeamento.md`. 25 perguntas na ordem do Exame 5 do APK (dados lidos do bytecode, `classes.dex`), adaptação leve, 4 alternativas (14 perguntas do APK tinham só 3: acrescentada a 4.ª), resposta certa mantida em todas, explicação por pergunta com o artigo do Código da Estrada quando existe (arts. 17, 24, 29, 38, 44, 60, 61, 67, 87, 127 e 147). Respostas certas distribuídas 6/6/7/6. Imagens: 8 sinais extraídos do `sinais.pdf` (A54, D79, E12, E25, E52, G62, J12, M3, em `public/sinais/`) e 3 fotografias do APK necessárias para responder (perguntas 8, 20 e 21, em `public/cenas/`); as outras 14 fotografias do APK, ilustrativas, não foram usadas. Validação automática sem problemas e nenhuma pergunta repetida nos outros exames do repositório. **Falta registar o exame em `index.html`/`app.js` (reservados à DADOS-001) e testá-lo no navegador**; a tarefa volta a LIVRE só para esse passo. Perguntas 1, 6, 7, 15 e 17 não têm base no Código (vêm do original); validade legal não confirmada. A pergunta 25 mantém a imagem E25 do original, que é ilustrativa: decisão do dono. 17 perguntas do Exame 5 voltam a aparecer noutros exames do APK (sobretudo no exame 28).
- DADOS-061 — CONCLUÍDA — Claude-DADOS061 (2026-11-14): extraídos do APK os exames originais 21 a 30 (250 perguntas, 4 posições de alternativa, resposta indicada pelo APK, 250 imagens ligadas pelo mesmo índice), com o extractor `tools/extrair_apk.py`. Âmbito do extractor, dos testes e da documentação alargado a 1–30: ficam recuperados os 30 exames do APK (750 perguntas e 750 imagens) em `original/extraido/`, em que se baseiam os exames 1 a 30 da plataforma (os 31 a 50 são originais). Os JSON dos exames 1 a 20 não mudaram ao voltar a extrair. 8 testes a passar, também numa cópia limpa do remoto. O APK não tem explicações nem tema; respostas por validar. Commits: 114a02e, 4ea94c4, 8865027.
- DADOS-016 — CONCLUÍDA — Claude-DADOS016 (2026-11-15): Exame 15 (25 perguntas do APK extraídas e adaptadas, 25 imagens, explicações novas) em `data/exames/exame15.js`, mapa em `docs/referencias-exames/exame15-mapeamento.md`, imagens em `public/exames/exame15/`, ligado em `index.html`. Reserva retomada com autorização expressa do dono (Borja), dada nesta conversa; tinha sido transferida para Claude-DADOS005, que deve saltar o Exame 15. Validador sem problemas; simulação no navegador sem erros (nota 16 certas = 12,8/20; revisão com imagem, resposta e explicação). Por validar: painel adicional «noite» da pergunta 2, código da seta luminosa (pergunta 5) e regra legal da pergunta 6; ver o mapa.
- DADOS-018 (complemento de imagens do Exame 17) — CONCLUÍDO — Claude-DADOS018-sinais (2026-11-15): complementa GER-017/GER-018 sem substituir nada. Acrescentados 4 sinais extraídos do PDF oficial a 600 ppp, com código e designação lidos na legenda: G13 (pergunta 2), F50 (pergunta 24) e dois painéis amarelos sem código impresso (perguntas 12 e 23), que o método de GER-018 não encontrava (painéis e sinais dentro de fotografias). Descrições de todas as 25 imagens do Exame 17 passaram de «Imagem original da pergunta N» para texto descritivo; coluna «Estado da imagem» do mapa actualizada (estava «Pendente») e tabela dos 6 sinais do PDF acrescentada. Só mudaram os campos `imagem` de `data/exames/exame17.js`, 4 ficheiros novos em `public/sinais/`, o mapa e o PENDENTE/HISTORICO. Verificado: validador 0 problemas (51 ficheiros); as 25 imagens do Exame 17 carregam no navegador (cópia de teste). Não verificado: o fluxo completo do exame no navegador (a aplicação exige início de sessão). POR FAZER: o mesmo método para as 43 perguntas de sinais dos Exames 9 a 25 que GER-018 deixou com a imagem do APK.


## 2026-11-19 — BE-002 / Integração ePay (ChatGPT-ESTRADA-EPAY2)
- Assumida a continuação da BE-002 com autorização expressa do dono para concluir tarefas pendentes; preservada a migração Firebase já existente na branch.
- Criado backend ePay em Vercel: checkout por plano com preço definido no servidor, Firebase ID token obrigatório, referência UUID, idempotência local e cabeçalho Idempotency-Key na ePay, callback individual HMAC-SHA256, webhook geral opcional com segredo whsec, consulta de estado à ePay e activação idempotente em Firestore.
- Subscrições escritas apenas pelo backend em subscriptions/{uid}; acesso do utilizador limitado à própria assinatura; planos de 7/30 dias, com 5 dias de carência nos planos mensais; app.js passou a verificar validade e limite de 25/50 exames quando o modo de testes for desligado.
- Os botões dos planos pagos deixaram de usar o checkout fixo e passaram a pedir um checkout individual pela API. O link fixo não foi apagado do painel ePay. A documentação oficial informa que links de produtos criados no painel cobram em produção mesmo quando a chave API de teste está configurada; por isso não deve ser usado para testes nem partilhado enquanto não for deliberadamente activado para vendas.
- As variáveis EPAY_SECRET_KEY e EPAY_WEBHOOK_SECRET foram movidas para Preview da branch feat/firebase-full-migration; os valores não foram lidos, copiados para o Git ou alterados, e Production ficou intocado.
- Testes actualizados: scripts/testar-epay.js, scripts/testar-assinaturas.js, scripts/testar-fluxo.js e workflow validar-firebase.yml. No commit 491ad9a, Validar exames, Validar definições e Validar integração Firebase passaram (push run 44521620972); o Preview Vercel dpl_AYixpV2uhZV7Q4vXXwDD47Y1VENe ficou READY no alias estável da branch.
- Não houve merge, deploy de produção, cobrança real, publicação de regras Firestore nem alteração do modo temporário de acesso. A integração permanece em validação até um pagamento sandbox real confirmar o formato da resposta e do callback.


- BE-002 — continuação ChatGPT-ESTRADA-EPAY2 (2026-11-19): revisão de segurança do fluxo ePay. A referência UUID da transacção passou a ser gerada exclusivamente no backend (não no browser); o frontend envia apenas o código do plano. O backend exige agora o identificador do pagamento nos avisos, rejeita callbacks e respostas de estado que não correspondam à transacção e valida eventos do webhook geral sem bloquear eventos de vendas alheias à integração ESTRADA. Testes locais/CI: workflows «Validar exames» e «Validar definições» passaram no commit 3281cdd; «Validar integração Firebase» estava ainda a executar o Emulator Suite na última consulta. Preview Vercel do commit 3281cdd ficou READY: https://plataforma-exames-conducao-kza7n5z94-jjb18.vercel.app. Variáveis EPAY_SECRET_KEY, EPAY_WEBHOOK_SECRET e FIREBASE_SERVICE_ACCOUNT_JSON estão registadas no ambiente Preview da branch; os valores permanecem secretos e não foram expostos. Ainda não foi possível verificar o prefixo da chave nem executar um pagamento sandbox autenticado. Próximo passo indispensável: confirmar que EPAY_SECRET_KEY no Preview começa por sk_test_ e realizar um pagamento sandbox no Preview para validar o callback real e a activação da subscrição. Sem merge, deploy de produção, cobrança real ou publicação de regras.


- BE-002 — correcção adicional de autenticação (ChatGPT-ESTRADA-EPAY2, 2026-11-19): o registo por email deixou de enviar o hostname temporário da Vercel como `continueUrl` para o Firebase; verificação e recuperação usam agora o handler padrão Firebase, reduzindo a dependência de autorizar cada Preview efémero. O formulário mantém um único campo «Email ou número de telefone», sem atalho separado para telefone. Testes estáticos reforçados em `scripts/testar-firebase.js`. Commits: `5c6eb67` (código), `629f31d` (testes), `dc3d846` (registo de pendências). A confirmação final depende do teste no Preview real; se `auth/unauthorized-domain` persistir, o domínio exacto da aplicação ainda terá de ser autorizado no Firebase Console. Sem merge, deploy de produção ou publicação de regras.


- GER-024 / BE-002 — correcção de autenticação por telefone moçambicano — ChatGPT-ESTRADA-AUTH1 (2026-11-19): corrigido bug de regex no frontend que impedia reconhecer números; validação consistente cliente/servidor para exactamente 9 algarismos, prefixos Vodacom 84/85 e Movitel 86/87/88, com normalização E.164 +258; rejeitados números fora dos prefixos, comprimentos incorrectos e números estrangeiros. Testes cobrem os cinco prefixos, formatos nacional/+258/00258, entradas inválidas, hash scrypt e comparação segura. Código integrado na branch `feat/firebase-full-migration`; teste funcional no Preview ainda pendente. Não foram criadas contas reais, expostos segredos, nem feito deploy de produção.


- BE-002 — perfil de utilizador e nome no cadastro (ChatGPT-ESTRADA-AUTH1, 2026-11-19): por decisão do dono, o formulário «Criar conta» recolhe primeiro nome obrigatório e sobrenome/apelido opcional, além do identificador email/telefone e palavra-passe com confirmação. «Iniciar sessão» permanece apenas com email/telefone e palavra-passe. O nome é associado ao Firebase Authentication e sincronizado com `users/{uid}` no Firestore; o cabeçalho apresenta o nome do perfil em vez de email/número autenticado. No registo por telefone, os campos são guardados no documento de autenticação do telefone e devolvidos em login, para preservar o nome em sessões futuras. Alterações limitadas ao fluxo de autenticação/perfil, sem modificar exames, assinaturas, preços ou pagamentos. Validação automatizada pendente.


- BE-002 — descrições próprias do checkout ESTRADA-JB (ChatGPT-ESTRADA-EPAY2, 2026-11-19): cada plano passou a ter a sua descrição enviada pelo backend à ePay: «ESTRADA-JB — Subscrição Semanal Básica», «ESTRADA-JB — Subscrição Semanal Completa», «ESTRADA-JB — Subscrição Mensal Básica» e «ESTRADA-JB — Subscrição Mensal Completa». A mudança limita-se ao texto do checkout; preços, duração, carência e benefícios dos planos não foram alterados. Testes específicos adicionados; CI e confirmação no Preview ainda pendentes. Sem pagamento, merge ou deploy de produção.

- BE-001 / BE-002 — consolidação da fundação Firebase (ChatGPT-FB-ETAPA1, 2026-11-19): fundação da PR #2 consolidada na branch principal de migração `feat/firebase-full-migration` para evitar integrar duas PRs com os mesmos ficheiros. `firestore.rules` e `scripts/testar-regras-firestore.js` actualizados com validação segura de custom claims telefónicas, isolamento de consultas de pagamentos por UID e testes de permissões positivos/negativos; `.gitignore` reforçado para `.firebaserc`, cache/logs Firebase e ficheiros comuns de service account/Admin SDK; documentação actualizada; BE-001 marcada como concluída/consolidada em `PENDENTE.md`. CI da branch de migração está a validar a consolidação nos runs `44602402122`, `44602416733` e workflows associados; ainda sem resultado final na última consulta. PR #2 mantida em rascunho e assinalada como não integrável separadamente; PR #3 continua a entrega consolidada. Sem merge, deploy de produção ou publicação das regras no Firebase real.

- BE-002 — decisão de conta e assinatura simplificada (ChatGPT-ESTRADA-EPAY2, 2026-11-19): por autorização expressa do dono, o registo por email passa a criar a conta e iniciar sessão sem confirmação obrigatória; login e regras Firestore deixam de exigir `email_verified`, mantendo cada perfil isolado pelo UID e campos permitidos. O registo/login por telefone mantém palavra-passe e custom token, sem SMS/OTP e sem alegar verificação de titularidade. O checkout fixa `uid` e `accountUid` da conta autenticada antes de chamar a ePay; o pagador pode usar M-Pesa de familiar/terceiro. A activação usa sempre a conta que iniciou a compra, nunca o número/titular do meio de pagamento; divergência de UID é rejeitada e transacções antigas com apenas `uid` continuam compatíveis. Actualizados `app.js`, `firestore.rules`, `lib/epay.js`, endpoints de criação/consulta, testes e documentação. Acrescentados `lib/email-validation.js` e `api/auth/email-check.js`, com pré-validação de formato, DNS MX/A/AAAA e lista de domínios temporários; a verificação não prova titularidade e não substitui confirmação. Commits publicados na branch `feat/firebase-full-migration`; CI final e teste sandbox ainda pendentes. Sem deploy de produção, publicação das regras Firebase ou cobrança real.



## 2026-11-20 — Continuação BE-002 / actualização documental
- Confirmados os três workflows do commit `171067915212193db3ca64709236fe3efea005f3`: `Validar exames` (44608120969), `Validar definições` (44608121080) e `Validar integração Firebase` (44608121032), todos concluídos com sucesso; o último inclui os testes Auth e Firestore Emulator.
- Actualizado `README.md` para reflectir as decisões actuais: registo por email com acesso imediato sem confirmação obrigatória, telefone sem SMS/OTP e ePay com backend preparado mas ainda dependente de validação sandbox. Commit documental: `76035d9513f919bd9936d01047c4f6e9f1e01796`.
- Preview Vercel READY encontrado em `f3820bf`, anterior ao HEAD da branch; não representa a versão actual. Não foi criado novo deployment por causa do rate limit Vercel previamente observado.
- A variável EPAY_SECRET_KEY está listada no ambiente Preview, mas o conector não revelou o valor nem o prefixo. Não foi iniciado pagamento para evitar risco de cobrança real. Próximo bloqueio externo: confirmar que a chave é `sk_test_` e então executar o pagamento sandbox e validar callback e activação. Sem merge, produção ou publicação de regras Firestore.


- Actualização 2026-11-20 — validação CI e chave ePay: no commit `3645d395d942140988828e644bc34d0f73777f44`, os workflows `Validar exames` (44703809913), `Validar definições` (44703809898) e `Validar integração Firebase` (44703809909) concluíram com sucesso. O job Firebase confirmou todos os passos, incluindo testes de API ePay sem chamadas externas, validação de email, configuração Firebase, autenticação por telefone, Auth Emulator e Firestore Emulator. O dono confirmou que a variável `EPAY_SECRET_KEY` no Preview começa por `sk_test_`, pelo que a próxima etapa é testar o checkout sandbox autenticado e confirmar callback e activação automática. Não foi iniciada cobrança, nem feito merge, deploy de produção ou publicação das regras.

- GER-030 — Pulsação do indicador do plano activo — CONCLUÍDA (2026-11-20, ChatGPT-ESTRADA-UI1): a bolinha do selo «PLANO ACTIVO» recebeu uma animação CSS de três pulsações suaves por ciclo, com escala e halo discretos. A animação é aplicada exclusivamente ao selo de plano dentro da validade, identificada pelo aria-label já existente; «EM CARÊNCIA» permanece estático. A regra só é activada em `prefers-reduced-motion:no-preference`, pelo que utilizadores que preferem movimento reduzido não recebem animação. Implementação verificada directamente no GitHub em `public/assinaturas/planos.css` (commit `d01fa0a`). Sem alterações à lógica, planos, preços, pagamentos, autenticação ou restantes componentes; sem merge nem deploy de produção.



## 2026-11-21 — DADOS-079: auditoria de sinais dos Exames 1–30 (parcial)
- O PDF oficial `original/referencia/sinais.pdf` foi renderizado integralmente (69 páginas) por GitHub Actions. O workflow `Auditar PDF de sinais` publica folhas de contacto, layout vectorial e recortes PNG a 600 DPI, sem redesenho nem interpolação. A publicação foi serializada com `concurrency` para evitar conflitos de ficheiros binários.
- Foram confirmadas 25 substituições de imagens em 10 exames: Exames 6, 18, 19, 20, 21, 22, 23, 24, 25 e 30. Os mapas de referência correspondentes foram actualizados. Os novos recortes incluem A1, A8, A18, A19, A37, A46, A51, D79, E12, E19, E37, E50, E51, G26 e G62, todos extraídos directamente do PDF a 600 DPI. O sinal E5 do Exame 30 foi exportado em JPEG de qualidade 96 no caminho legado para manter compatibilidade com o teste E2E.
- A validação `Validar exames` e `Validar definições` passou no commit `9f345920`. O workflow de auditoria terminou com sucesso no run 44939772077; artefacto `auditoria-pdf-sinais` ID 14720074389.
- Divergência registada no Exame 19, Q23: o sinal corresponde visualmente a E50, mas o mapa da extracção indica a opção B («Estacionamento proibido») e o JS actual marca A («Paragem e estacionamento proibidos»). A chave não foi alterada. Mantida também a imagem do Exame 6, Q20, até identificar o painel quadrado azul exacto.
- Fotografias e painéis foram preservados quando o contexto é essencial (por exemplo, painéis adicionais de 60 m/8 km e placas direccionais compostas). Não foram alterados enunciados, alternativas, respostas ou explicações.
- DADOS-079 permanece EM CURSO: ainda falta concluir a auditoria dos exames cujos ficheiros estão reservados por tarefas activas (Exames 1, 3, 8–16) e verificar os restantes casos sem correspondência exacta. Sem merge, deploy ou produção.


- DADOS-079 — continuação directa por ChatGPT-ESTRADA-SIGNALS1 (2026-11-21): após autorização expressa do dono, assumida a execução da auditoria e substituição, sem a deixar apenas reservada. No Exame 5, Q3 (D79), Q9 (E12) e Q12 (G62) passaram para recortes vectoriais oficiais a 600 DPI; os ficheiros antigos foram comparados visualmente e representam os mesmos sinais. Commits: `9163729` (JS) e `bf3d53e` (mapa). Corrigido `scripts/auditar-sinais-pdf.py`: a lista antiga `CROPS` documenta coordenadas em pixels da pré-visualização de 160 DPI, pelo que a extracção passa a usar `render_crop` em vez de interpretar esses valores como pontos PDF; novos recortes recebem sufixo `-600dpi.png`. Workflow `Auditar PDF de sinais` alterado para gerar a lista de recortes confirmados e preservar as imagens geradas ao reconciliar commits concorrentes. Run 44948568082 estava em execução na última consulta. CI `Validar exames` no commit `f2ce87a` falhou no teste E2E do Exame 27, primeira pergunta (`scripts/testar-fluxo.js:220`), antes do validador de exames; não foi alterado conteúdo do Exame 27. DADOS-079 permanece EM CURSO; sem merge, deploy ou produção.

- DADOS-079 — correcção do workflow (2026-11-21): a extracção de 49 recortes terminou com sucesso, mas a primeira publicação falhou por erro de escape no `find -exec`. Corrigido o passo para um ciclo `for` POSIX e alterado o `git add` para incluir todos os ficheiros `*-600dpi.png`. Nova execução do workflow no run 44948692198; estado em curso na última consulta. Nenhuma imagem foi publicada pela tentativa falhada.


- DADOS-079 — substituição de sinais do Exame 2 (2026-11-22, ChatGPT-ESTRADA-SIGNALS1): após publicação bem-sucedida dos recortes oficiais a 600 DPI (workflow run 44948692198; commit de extracção `e91dc8c`), seis imagens de sinais do Exame 2 foram substituídas por recortes exactos do PDF: F13 Q2 (p.31), E3 Q8 (p.26), sinal combinado 120 km/h diurno Q9 (p.18), D27 Q20 (p.22), D62 Q22 (p.24) e E50 Q23 (p.29). Não houve alterações a enunciados, alternativas, respostas ou explicações. Actualizados `data/exames/exame2.js` (commit `8ee468b`) e `docs/referencias-exames/exame2-mapeamento.md` (commit `15ed132`). G13 Q13 e placa direccional Q17 mantidos por não haver recorte exacto confirmado/por dependerem do contexto completo. Auditoria DADOS-079 continua EM CURSO.

- DADOS-079 (2026-11-22): extracção vectorial directa do PDF oficial a 600 DPI, com verificação visual e integração nos Exames 1, 2, 5, 7 e 17. Foram usados recortes exactos para G11/E1/E47; F13/E3/G13/D27/D62/E50 e sinal combinado 120 km/h diurno; painel de emergência e parque 60 min; G13, painel N4, A50, alta tonelagem, F50 e A9. O painel com losango 12 do Exame 7 foi preservado por não corresponder ao painel vectorial sem número do PDF. Imagens com legendas ou objectos adjacentes foram recortadas novamente. Confirmada a existência de todos os novos caminhos referenciados nos JS. A auditoria 1–30 permanece em curso.

- DADOS-079 (2026-11-22): adicionados ao extractor os recortes oficiais A47 (PDF p. 5) e G63 (PDF p. 37). Workflow de extracção run `44983205289` em curso; as referências dos Exames 7 e 6 só serão actualizadas após publicação e verificação visual dos ficheiros. Até lá, mantêm-se os recursos anteriores.

- DADOS-079 (2026-11-22): workflow 44983205289 SUCCESS; publicados e conferidos visualmente os recortes A47 (PDF p. 5) e G63 (PDF p. 37). Exame 7 Q22 e Exame 6 Q25 actualizados com os novos recortes 600 DPI; mapas de rastreabilidade actualizados. O utilizador autorizou expressamente concluir substituições de sinais mesmo em exames com reservas de outras sessões, mantendo o âmbito estrito nos sinais dos Exames 1–30.

- DADOS-079 (2026-11-22): substituições adicionais por recortes PDF 600 DPI: Exame 3 Q3 E50, Q6 D63, Q12 D68; Exame 6 Q25 G63; Exame 7 Q22 A47; Exame 15 Q23 E36; Exame 19 Q4 A47; Exame 21 Q14 G11; Exame 26 Q19 G63; Exame 27 Q25 G63; Exame 28 Q8 G63. Mapas de rastreabilidade actualizados nos exames onde existem. Não alterados enunciados, opções, respostas ou explicações. Sinais compostos, placas de destino e imagens de contexto foram preservados quando o recorte isolado não seria equivalente. CI: `Validar definições` passou; `Validar exames` falhou no teste E2E preexistente da primeira pergunta do Exame 27 (`scripts/testar-fluxo.js:220`), antes do validador oficial.

- DADOS-079 (2026-11-22): Exame 8 Q3 G13 e Exame 16 Q23 F13 passaram a usar recortes oficiais a 600 DPI. Corrigida a revisão visual: D68 (Exame 3 Q12) e E36 (Exame 15 Q23) não ficaram aplicados, porque os recortes disponíveis incluem legendas e/ou cortam o sinal; referências revertidas para as imagens originais até nova extracção exacta. Não aceitar recortes incompletos apenas por terem 600 DPI.

- DADOS-079 (2026-11-22): Exame 8 Q3 G13, Exame 16 Q23 F13 e Exame 30 Q1 E5 actualizados com recortes do PDF oficial. Registadas como pendências as correspondências que exigem recorte novo ou dependem de painel/placa contextual (D68 Q12 no Exame 3 e E36 Q23 no Exame 15 ficaram preservados porque os recortes disponíveis cortam o sinal; Exame 9 Q6, Exame 15 Q11/Q12 e restantes painéis/placas compostos listados em `data/exames/PENDENTE.md`).

- DADOS-079 — continuação (2026-11-22, ChatGPT-ESTRADA-SIGNALS1): corrigidas as coordenadas dos recortes do PDF oficial e publicados seis sinais completos a 600 DPI, verificados visualmente: D12 (p. 21), D64 e D68 (p. 24), E36 (p. 28), G27 (p. 36) e G86 (p. 39). Aplicados no Exame 3 Q12 (D68) e Q25 (G27), Exame 9 Q6 (D64) e Exame 15 Q11 (D12), Q12 (G86) e Q23 (E36). Mapas dos Exames 9 e 15 actualizados. Nenhum enunciado, alternativa, resposta ou explicação foi alterado. A auditoria dos restantes sinais dos Exames 1–30 continua EM CURSO; sem merge, deploy ou produção.


- DADOS-079 — continuação e verificação (2026-11-22): corrigidas as coordenadas dos recortes D12, D64, D68, E36, G27 e G86 no extractor; workflow `Auditar PDF de sinais` run `44985471327` terminou SUCCESS, incluindo extracção, publicação dos recortes e upload do artefacto de auditoria. Actualizados Exame 3 Q12 (D68) e Q25 (G27), Exame 9 Q6 (D64), Exame 15 Q11 (D12), Q12 (G86) e Q23 (E36), todos com PNG a 600 DPI do PDF oficial. Criado `docs/referencias-exames/exame3-mapeamento.md`; mapas dos Exames 9 e 15 já registam as respectivas imagens. Enunciados, alternativas, respostas e explicações mantidos. A lista antiga de pendências foi complementada em `data/exames/PENDENTE.md`: esses seis itens estão resolvidos; continuam preservados apenas elementos compostos/contextuais sem correspondência exacta. A conclusão global de DADOS-079 ainda depende da revisão integral dos restantes sinais dos Exames 1–30 e da validação de todas as referências e imagens, não apenas deste lote.



- GER-029 — conclusão (2026-11-27): o dono confirmou manualmente no Web que os PDFs do Código da Estrada e dos Sinais de Trânsito abrem correctamente dentro da aplicação e que o controlo de download no canto superior direito descarrega o próprio ficheiro PDF. Implementação e validação Web concluídas; comportamento específico no APK Android não foi confirmado nesta validação. Estado actualizado para CONCLUÍDA em `PENDENTE.md`. Sem alterações funcionais, merge para `main` ou deploy de produção.


- BE-002 — conclusão técnica (2026-11-27): migração Firebase estabilizada na branch `feat/firebase-full-migration`. Corrigido `scripts/testar-fluxo.js` para validar o caminho real da imagem da primeira pergunta dos Exames 26–30, existência do ficheiro e renderização; a CI de exames passou no run 45949323808. Implementada idempotência estável no checkout ePay: o browser persiste uma chave UUID por tentativa/plano, o backend deriva uma referência UUIDv8 por UID + chave, reutiliza a mesma referência na ePay e permite retry após falha ou estado `creating` expirado há mais de 2 minutos. Testes cobrem falha, retry, mesma referência, repetição sem nova chamada ao fornecedor, conflito de plano e nova tentativa; CI Firebase run 45949604987 SUCCESS, incluindo Auth/Firestore Emulator. Regras Firestore revistas e aprovadas no emulador, mas não publicadas no projecto real. Confirmado que os secrets Firebase Admin, telefone e ePay estão limitados ao Preview da branch; valores não foram lidos nem expostos. Preview Vercel READY no deployment `dpl_AH9K5qUVJf5bCQpSm4gLLQZwmVzy`, commit `b3e72828`. Documentos actualizados: README, `docs/ESTADO-ATUAL.md`, plano de migração, documentação Firebase/ePay e PENDENTE. BE-002 marcada CONCLUÍDA em `PENDENTE.md`. PR #3 continua aberta em draft, sem merge. A branch está 663 commits à frente e 2 atrás da `main`; os dois commits pendentes pertencem à DADOS-083 (Exames 31/34) e ficam preservados para sincronização controlada. Não houve alteração da `main`, publicação de regras, deploy de produção, cobrança real ou alteração do projecto Supabase. Antes de produção ainda é necessário confirmar IAM mínimo da service account, publicar regras com autorização, configurar ePay live após aprovação e concluir auditorias de lançamento.

- GER-012 — CONCLUÍDA (2026-11-27, ChatGPT-6): criada a nomenclatura oficial da plataforma em `docs/GUIA-NOMENCLATURA.md`; alinhados os nomes visíveis «Código da Estrada», «Sinais de Trânsito», «Resultado do exame», «Revisão do exame» e «Ajuda e suporte»; a regra «exame/exames» foi ligada ao README e às regras do projecto. Acrescentados testes automáticos para os rótulos principais. Preservados nomes técnicos, rotas internas e referências históricas; não foram criadas funções ainda indisponíveis. Sem alterações à `main`, merge ou deploy de produção.

- FE-002 — CONCLUÍDA — ChatGPT-6 (2026-11-27): regularização documental após confirmação expressa do proprietário de que a validação visual no Preview foi concluída. A implementação existente apresenta submissão manual/automática, nota de 0,8 por resposta, limiar de 18/20, contagens de certas/erradas/em branco, semáforo gráfico e revisão pedagógica das perguntas. Os testes de fluxo reforçados cobrem 25/0/0, 23/2/0 (18,4) e 22/3/0 (17,6), incluindo a distinção entre resposta seleccionada e correcta. CI `Validar exames`, run `45949323808`, SUCCESS. Removida a reserva antiga e transferida a tarefa de `PENDENTE.md` para este histórico. Sem alteração funcional nesta regularização, sem merge ou deploy de produção.

- FE-008 — CONCLUÍDA — ChatGPT-6 (2026-11-27): regularização após confirmação do proprietário de que a navegação visual foi validada. A implementação contém ícones SVG para os destinos funcionais, o item placeholder sem acção e o menu hambúrguer responsivo com estado ARIA e fecho após selecção. O CI histórico `Validar exames`, run `43498563745`, terminou SUCCESS; a confirmação visual do proprietário completa a validação pendente. Removida a reserva antiga de ChatGPT-ESTRADA-8 e transferida a tarefa para o histórico. Sem alterações funcionais nesta regularização, sem merge ou deploy de produção.

- FE-011 — CONCLUÍDA — auditoria ChatGPT (2026-11-27): integração dos Exames 26–30 confirmada na branch. `index.html` carrega os cinco ficheiros antes de `app.js`; cada ficheiro contém 25 perguntas e referências de imagem; os mapas de rastreabilidade dos Exames 26–30 estão presentes. O teste de fluxo e a validação de exames passaram no CI `Validar exames`, run `45949323808`, SUCCESS, incluindo a correcção da asserção do caminho de imagem para os Exames 26–30. A tarefa foi retirada de `PENDENTE.md` e registada aqui; não se declara revisão jurídica independente nem se alteram perguntas nesta regularização. Sem merge ou deploy de produção.


- FE-010 — implementação inicial (2026-11-27, ChatGPT-7): por pedido expresso do proprietário, iniciada a integração da demonstração aprovada «From BORJA» na abertura real da plataforma. Criado `splash.css`, isolando os estilos e preservando a composição, cores, tipografia e movimentos da página `preview-from-borja.html`; actualizado `index.html` para apresentar o ecrã sobre a aplicação e removê-lo após a animação, respeitando `prefers-reduced-motion`. A aplicação continua a inicializar por baixo do splash. Não foi alterado `app.js`, o fluxo de autenticação, navegação, exames, planos ou preços. Commits iniciais: `21307d9` (CSS), `f15f1e4` (HTML) e `f8d0148` (reserva/documentação). Estado ainda EM CURSO, à espera de CI, Preview READY e validação visual do proprietário; sem merge ou deploy de produção.


- FE-014 — implementação inicial (2026-11-27, ChatGPT): uniformizadas as acções dos cinco cartões de subscrição. O plano pago válido da conta mantém o círculo seleccionado, recebe o selo «PLANO ACTIVO» e apresenta o botão desactivado «Plano activo»; durante a carência, indica «Plano em carência». Os restantes planos pagos passam a apresentar «Mudar para [plano]», e o Free apresenta «Aceder aos exames gratuitos» sem cancelar nem desmarcar a subscrição paga. Antes de iniciar uma mudança, é apresentada confirmação com plano actual, plano de destino, preço, duração e informação de que a alteração só ocorre após pagamento aprovado, preservando e acrescentando o período restante conforme o comportamento actual do backend. Acrescentados testes ao componente para o estado activo, carência, confirmação/cancelamento e preservação da selecção ao aceder ao Free. Commits: `97545a5`, `2f03de6`, `a248410`, `019691e`, `77a32ad`. Preview Vercel READY no commit `019691e`; deploy-preview Netlify SUCCESS. CI de testes automatizados e validação visual pelo proprietário ainda por confirmar. Sem alterações a preços, benefícios, duração, backend, `main` ou produção.

- FE-014 — validação visual pelo proprietário (2026-11-27): o utilizador confirmou com capturas de ecrã que a conta com Semanal Básico activo apresenta correctamente o círculo seleccionado, o selo «PLANO ACTIVO» e o botão «Plano activo»; os outros planos pagos apresentam «Mudar para [plano]» e o Free «Aceder aos exames gratuitos». A implementação cobre também os planos mensais e a confirmação antes de mudar de plano. Mantém-se pendente apenas a confirmação do CI automatizado. Sem alterações a preços, duração, backend, `main` ou produção.

- FE-010 — CONCLUÍDA (2026-11-27, ChatGPT-7): regularização final após confirmação visual expressa do proprietário e verificação do CI. A animação «From BORJA» está integrada na primeira abertura da aplicação; mantém a composição, tipografia, cores e movimentos aprovados, remove o overlay no fim, inicializa a aplicação por baixo, limita a apresentação à primeira abertura da sessão do separador e respeita `prefers-reduced-motion`. O proprietário confirmou que a animação integrada está correcta e pediu para a manter sem alterações. CI: `Validar exames` run `45995490018` SUCCESS; `Validar definições` run `45995281493` SUCCESS; `Validar integração Firebase` run `45995490243` SUCCESS, incluindo os testes Firebase Emulator. Preview Vercel READY no commit `9e6c09a237fb953b49f9b6ea8afa26c608b6893c`; commit documental posterior `0a98c683c3b584e374e6b051aa9202f5f84b9da5` também com Vercel SUCCESS; Netlify deploy-preview SUCCESS. Removida a tarefa de `PENDENTE.md` e preservada a demonstração isolada `preview-from-borja.html`; botão «Repetir animação» permanece apenas na demonstração. Sem alterações a autenticação, navegação, exames, planos ou preços; sem merge para `main` ou deploy de produção.


## FE-014 — Coerência dos cartões e acções de subscrição — CONCLUÍDA (2026-11-27)
- Nos cinco cartões, o estado visual acompanha a subscrição real: o plano pago activo apresenta selecção, selo «PLANO ACTIVO» e botão desactivado «Plano activo»; os outros planos pagos apresentam «Mudar para …»; o Free mantém «Aceder aos exames gratuitos» sem cancelar nem desmarcar a assinatura paga; o estado de carência tem indicação própria.
- A mudança para outro plano pago pede confirmação com plano actual, destino, preço, duração e preservação do período restante. Cancelar mantém a assinatura e não inicia checkout; a alteração só ocorre após pagamento aprovado.
- O proprietário confirmou visualmente o comportamento dos cartões em 2026-11-27.
- Corrigida a asserção automatizada que verificava preço/duração errados na mudança para Semanal Básico (50 MT, 7 dias) e a ordem de inicialização da lista de cartões alternativos em `scripts/testar-assinaturas.js`.
- CI `Validar exames`, run [46061776718](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/46061776718), SUCCESS: sintaxe, componente de assinaturas, fluxo completo dos exames, validador oficial, barra inferior/PDFs e build Netlify.
- Alterações sem mudança de preços, benefícios, duração dos planos, backend de pagamentos, `main` ou produção.

## DADOS-058 — Auditoria de duplicações nos Exames 40–51 — CONCLUÍDA (2026-11-29)
- Âmbito: comparação cruzada dos Exames 40–51 entre si e com os Exames 31–39. Não foram encontrados enunciados exactamente iguais entre os Exames 40–50; as semelhanças textuais próximas foram revistas como regras distintas, incluindo a regra especial de circulação de veículos pesados em auto-estrada (E49Q21) face à posição geral de circulação em vias com várias faixas (E31Q4).
- Exame 51: substituídas as perguntas 1, 2, 7, 12, 14, 16, 18, 19, 21, 24 e 25 para remover repetições detectadas com os Exames 32, 33, 38, 42, 43, 44, 48 e 49. A segunda revisão ajustou novamente Q7, Q14, Q16 e Q24. O exame mantém 25 perguntas, quatro alternativas, uma resposta correcta por pergunta e distribuição A=7/B=6/C=6/D=6. O mapa pergunta-a-pergunta foi actualizado; as perguntas substituídas têm base legal indicada no mapa e foram confrontadas com a republicação do Código da Estrada do INATRO.
- Verificação final: a comparação textual não encontrou duplicações fortes entre o Exame 51 e os Exames 31–50. CI Validar exames run 46250486204 — SUCCESS; CI Validar integração Firebase run 46250486231 — SUCCESS. Preview Vercel READY no deployment dpl_BzXBz91PnyZwT5byjbGnQELJKSmS. Implementação na branch feat/firebase-full-migration; sem alterações a main, produção ou pagamentos Live.
- Fora do âmbito desta tarefa, a auditoria 31–39 entre si identificou pares duplicados/fortemente semelhantes: E32Q17/E33Q9, E33Q4/E39Q18, E33Q13/E39Q20, E35Q13/E35Q23 e E38Q8/E38Q9. Não foram alterados aqui; devem ser tratados separadamente e coordenados com DADOS-034 (Exame 33) e as tarefas LIVRE DADOS-065/066 (Exames 38/39).
- A Etapa 5 global permanece PARCIAL: a revisão semântica de exames 1–8 e 15–16 e a resolução das duplicações 31–39 continuam pendentes.

## DADOS-065 — Reformular o Exame 38 (situações, sem artigos) — CONCLUÍDA (2026-11-29)
- As 25 perguntas passaram a apresentar situações do quotidiano; as explicações ensinam a conduta sem citar artigos ou diplomas. A base normativa permanece no mapa de rastreabilidade, incluindo a autorização exigida para cortejos na via pública.
- Mantidos os temas e a ordem das 25 perguntas; clarificada a excepção de segurança quanto ao lado da faixa. Distribuição das respostas: A=6, B=6, C=7, D=6, sem padrão cíclico.
- Auditoria scripts/auditar-estilo.js 38: artigos=0, «Segundo o Código»/expressões equivalentes=0, resposta correcta como única mais longa=3 (limite 6). Validador estrutural e workflow Validar exames run 46261527081 SUCCESS no commit 530a1e16.
- Fontes oficiais do Código da Estrada (INATRO), arts. 5.º, 22.º, 32.º e 102.º–107.º, registadas no mapa. Sem alterações a imagens, regras de pontuação, tempo, pagamentos ou main.


## DADOS-084 — Redistribuição global e auditável das 1.275 perguntas pelos 51 exames — EM VALIDAÇÃO (2026-12-01)
- Criado `data/exames/distribuicao-global.js`: distribuição global determinística, com seed fixa, mantendo os 51 ficheiros de origem intactos e cada pergunta como objecto indivisível. Cada novo exame contém 25 perguntas; a distribuição tem 14–15 perguntas com imagem e mistura aleatoriamente as posições.
- O mapa `EXAMES_DISTRIBUIDOS_ORIGENS` identifica para cada pergunta a origem exacta (exame e posição); `EXAMES_POR_ORIGEM` permite reconstruir o conteúdo original. O teste específico confirma 1.275 origens únicas, 759 perguntas com imagem, 516 sem imagem, ausência de perdas/duplicações, igualdade integral dos objectos e reprodutibilidade.
- `app.js` passou a guardar a origem em novas tentativas (estado v3) e a reconstruir estados antigos v1/v2 e revisões antigas a partir dos bancos originais. A ordem de cada tentativa continua fixa após reload.
- GitHub Actions `Validar exames` run 46687425066 SUCCESS: teste de distribuição, migração de tentativas antigas v2 e revisão de resultados antigos, retoma de novas tentativas v3, validador dos 51 exames (0 problemas), documentos/PDFs e build de publicação passaram. Preview Vercel READY no commit 05414fb: https://plataforma-exames-conducao-dpza6r5rj-jjb18.vercel.app.
- Próximo passo: verificação visual/funcional pelo proprietário no Preview. A tarefa permanece EM VALIDAÇÃO até essa confirmação. Sem alterações a `main` ou produção.


## DADOS-082 — Auditoria e integração de imagens oficiais nos enunciados com códigos de sinais — EM CURSO (2026-12-01)
- Retomada a pedido do dono após captura do Preview: a pergunta original do Exame 40 P8, redistribuída para Exame 3 P4, mostra «sinal E12» com número 60 mas não tem imagem.
- A auditoria dos 51 ficheiros-fonte confirmou outros grupos de perguntas sem imagem: Exame 39 P7 (D75–D79) e P15 (M2); Exame 40 P5–P13 e P15–P25 (sinais E/F); Exame 41 P3–P10 e P12–P24 (marcas O/P/R); Exame 42 P24 (A64); Exame 47 P21–P22 (A70–A72). O inventário será validado antes da integração final.
- O PDF-fonte está em `original/referencia/sinais.pdf`; existem 158 imagens em `public/sinais/`, mas a imagem E12 disponível mostra 80 e não serve para a pergunta que apresenta 60. A imagem deve corresponder exactamente ao sinal e ao número referidos.
- Regra de preservação: alterar apenas `imagem` e documentação de rastreabilidade; manter intocados enunciados, alternativas, resposta correcta, explicação, tema e dificuldade. Não criar desenhos genéricos quando o PDF fornece o sinal oficial.
- Próximos passos: completar inventário e correspondência código/página, extrair apenas imagens em falta, integrar sem duplicar ficheiros existentes, executar validador/CI e confirmar visualmente no Preview. Sem alterações à `main` ou produção.


## DADOS-082 — Integração transversal de sinais oficiais e correcção de inconsistências — IMPLEMENTAÇÃO EM VALIDAÇÃO (2026-12-01)
- Auditados os 51 exames; as lacunas de imagem por código foram localizadas nos Exames 39, 40, 41, 42 e 47. Os outros exames não apresentaram referências explícitas a códigos sem imagem associada.
- Extraídos do PDF oficial `original/referencia/sinais.pdf` os recortes em falta, a 600 DPI e sem legendas. Reutilizados os assets oficiais já existentes. Os mapas de rastreabilidade dos cinco exames foram actualizados.
- Corrigidos os conflitos: E12 passou de 60 para 80 km/h (PDF p.26); E23 passou de 3,5 m para 4,42 m e o veículo do cenário de 3,8 m para 4,50 m (PDF p.27); a pergunta de verificação obrigatória passou de R10 para R11 (PDF p.65); A75/A76 foram corrigidos para atrelado de balizamento/seta luminosa (PDF p.7).
- Criado snapshot `data/exames/perguntas-legado-dados082.js` e actualizado `app.js` para preservar perguntas antigas em tentativas/resultados anteriores às correcções. Novas tentativas usam dados corrigidos e estado v4.
- Distribuição global actualizada para versão 2: 806 perguntas com imagem, 469 sem imagem; cada exame recebe 15 ou 16 imagens. Teste funcional run 46699695729 SUCCESS antes do último complemento O6/O7 e do novo teste que verifica todos os códigos e caminhos de imagem; aguarda-se a CI final.
- Sem alterações à `main` ou produção. Próximo passo: confirmar CI final, Preview e validação visual pelo proprietário.


## DADOS-082 — Recorte O6/O7 e verificação de caminhos de imagem — EM VALIDAÇÃO (2026-12-01)
- O workflow `Auditar PDF de sinais` run 46699987722 terminou SUCCESS e publicou `public/sinais/O6-O7-linhas-descontinuas-abrandamento-aceleracao-600dpi.png`, recorte conjunto das duas marcas do PDF oficial (página 59). A pergunta 8 do Exame 41 usa agora o comparativo O6/O7.
- O inventário `public/sinais/` contém 99 ficheiros PNG a 600 DPI; os recortes DADOS-082 foram extraídos do PDF-fonte, sem legendas, e verificados visualmente.
- `scripts/testar-distribuicao-global.js` foi reforçado para exigir imagem em todas as perguntas com código explícito de sinal/marca e confirmar que todos os caminhos de imagem existem. A CI final foi accionada pela actualização de `data/exames/PENDENTE.md`.

- **GER-032 — Plano mestre e histórico contínuo das oito fases — CONCLUÍDA (2026-12-03, ChatGPT-6).** Criada a pasta `docs/ACOMPANHAMENTO/` com roteiro vivo das oito fases, histórico permanente e instruções de continuidade entre sessões. O plano distingue implementação, validação do proprietário, bloqueios e autorização; define como retirar etapas concluídas sem apagar a memória do projecto. Publicado na branch `feat/firebase-full-migration`; ver commit desta actualização e leitura remota dos três ficheiros.


## FE-001 — Responsividade Web — CONCLUÍDA (2026-12-03)

- Âmbito concluído: adaptação automática da versão Web a dimensões e orientação do ecrã; ecrãs estreitos, menu/cabeçalho, catálogo, cartões de planos, imagens flexíveis, tabelas com scroll interno, alvos de toque, foco visível, PDFs e disposição do exame com imagem em orientação horizontal.
- Confirmação do proprietário: em 03/12/2026 confirmou que as restantes verificações visuais e funcionais da responsividade já estão comprovadas e não precisam de ser repetidas. O teste do Exame 42 será feito separadamente por ser uma questão do fluxo de acesso/planos, fora do âmbito FE-001.
- Verificação estática de `styles.css`: estrutura CSS equilibrada; viewport; foco visível; alvos de toque mínimos de 44 px; breakpoints 600/360 px; imagens flexíveis; tabelas com scroll interno; orientação horizontal; `prefers-reduced-motion` — todos aprovados.
- Preview Vercel READY antes do encerramento: deployment `dpl_D6Vp1tRQyuWcW4xT6aQwvexLYkWH`, commit `a018a65bfe2e2f441bd18268250e9cc3b4701b8f`; alias estável da branch preservado. Não houve alteração à `main`, merge ou publicação de produção.
- A falha E2E do Exame 42 no run `46276241018` foi executada sobre `origin/main` e não é evidência de defeito responsivo. O diagnóstico do acesso ao Exame 42 fica separado na FE-015, sem alterar ficheiros reservados.
- Documentação da auditoria actualizada; FE-001 removida de `PENDENTE.md`; conclusão registada neste histórico e no plano mestre.


## 2026-12-03 — DADOS-068 — Exame 41 — CONCLUÍDA

- Reformuladas as 25 perguntas e explicações em situações práticas, sem referências a artigos ou fórmulas como «Segundo o Código».
- Preservadas as 23 imagens existentes; as perguntas 1 e 2 continuam sem imagem. Nenhuma integração ou redistribuição de sinais foi feita.
- Distribuição das respostas correctas: A=6, B=6, C=7, D=6. Auditor de estilo: 0 referências a artigos, 0 enunciados curtos, 4 respostas correctas com maior comprimento único (limite 6).
- Mapa de rastreabilidade actualizado: distribuição, imagens, comparação entre exames e correcção da marca R11 na pergunta 21.
- Evidência: commit `421e7a88fdc4`; GitHub Actions [Validar exames run 47094300241](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47094300241) SUCCESS.


## 2026-12-03 — DADOS-076 — Exame 49 — CONCLUÍDA

- Reformuladas as 25 perguntas e explicações em situações práticas, sem referências a artigos nem fórmulas como «Segundo o Código».
- Distribuição das respostas correctas A=7/B=6/C=6/D=6; auditor de estilo: 0 referências a artigos, 0 enunciados «Segundo o Código», 0 respostas correctas como única alternativa mais longa e 0 enunciados curtos.
- Q2 mantém-se distinta de E8Q6: avalia a decisão segura de não conduzir após consumir álcool, enquanto E8Q6 avalia o limite legal. Q14 passou a testar a proibição de marcha atrás/inversão na auto-estrada, sem repetir a saída pela via de desaceleração do Exame 32.
- Campos de imagem preservados; mapa de rastreabilidade actualizado.
- Evidência: commit `7f854fba9281`; GitHub Actions [Validar exames run 47095737179](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47095737179) SUCCESS.


## 2026-12-03 — DADOS-075 — Exame 48 — CONCLUÍDA

- Reformuladas as 25 perguntas e explicações em situações práticas, sem referências a artigos nem fórmulas como «Segundo o Código».
- Distribuição das respostas correctas A=7/B=6/C=6/D=6; auditor de estilo: 0 referências a artigos, 0 enunciados «Segundo o Código», 0 respostas correctas como única alternativa mais longa e 0 enunciados curtos.
- Q2 passou a testar a imobilização segura do veículo quando as luzes avariam numa auto-estrada; Q9 passou a testar a posição vertical do triângulo, distinta da distância de colocação e da visibilidade; Q25 foi reformulada sem referência ao Código no enunciado.
- Campos de imagem preservados; mapa de rastreabilidade actualizado.
- Evidência: commit `be730f0650a6`; GitHub Actions [Validar exames run 47096002648](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47096002648) SUCCESS.


## 2026-12-03 — DADOS-072 — Exame 45 — CONCLUÍDA

- Reformuladas as 25 perguntas e explicações como situações do dia-a-dia, sem referências a artigos nem fórmulas como «Segundo o Código».
- Distribuição das respostas correctas A=6/B=6/C=7/D=6; auditor de estilo: 0 referências a artigos, 0 enunciados «Segundo o Código», 2 respostas correctas como única alternativa mais longa (limite 6) e 0 enunciados curtos.
- Preservados os temas e a ordem das 25 perguntas; nenhuma imagem foi alterada. O mapa de rastreabilidade foi actualizado com a competência e a base legal de cada pergunta.
- Evidência: commit `74cc123918d1`; GitHub Actions [Validar exames run 47096661380](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47096661380) SUCCESS.


## 2026-12-03 — DADOS-066 — Exame 39 — CONCLUÍDA

- As 25 perguntas e explicações mantêm formato de situações práticas, sem artigos no texto apresentado ao candidato; fundamentação jurídica fica no mapa.
- Corrigidas as sobreposições e repetições: Q18 avalia a cedência de passagem dos velocípedes aos veículos a motor, com a excepção legal de saída de propriedade particular (art. 40.º, n.º 2); Q20 avalia a prioridade aos veículos sobre carris (art. 40.º, n.º 3); Q14 mantém a entrada na rotunda.
- Mapa de rastreabilidade actualizado para Q18 e Q20; preservadas as 12 associações de imagem e não alterados campos imagem. A integração de sinais continua adiada para o final da Fase 2.
- Auditor de estilo: 0 artigos, 0 «Segundo o Código», 6 respostas correctas como única alternativa mais longa (limite 6), 0 enunciados curtos; distribuição A=5/B=7/C=7/D=6.
- Evidência: GitHub Actions [Validar exames run 47096661380](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47096661380) SUCCESS; auditoria transversal sem candidatos restantes entre os Exames 31–51.


## 2026-12-03 — DADOS-085 — Auditoria transversal de duplicações nos Exames 31–51 — CONCLUÍDA

- A comparação semântica manual e as correcções eliminaram as sobreposições confirmadas nos exames novos; o Exame 33 reservado e os Exames 1–30 do APK não foram alterados.
- Foram revistas as questões E31Q16; E32Q5/Q7/Q15/Q17/Q22; E35Q5; E38Q16; E39Q18/Q20; E48Q2/Q9; E49Q14. E49Q2 foi mantida por avaliar uma competência diferente do limite legal de álcool.
- Mapas E31, E32, E35, E38, E39, E48 e E49 actualizados; imagens e sinais não foram integrados nem redistribuídos.
- CI [Validar exames run 47096661380](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47096661380) SUCCESS: zero candidatos lexicais restantes entre os Exames 31–51. Os 182 candidatos concentrados nos Exames 1–30 não são duplicações confirmadas e foram separados para classificação manual em DADOS-086.


## 2026-12-03 — DADOS-069 — Exame 42 — CONCLUÍDA

- Reformuladas as 25 perguntas em situações práticas e reescritas as 25 explicações sem referências a artigos no texto apresentado ao candidato; a fundamentação legal ficou no mapa.
- Corrigidos os enunciados e o mapa de rastreabilidade das perguntas 1, 12 e 24 para reflectir os temas efectivamente presentes: fiscalização dos sinais (art. 6.º), altura dos semáforos (art. 20.º, n.º 8) e raquetas/bandeirolas A64 (art. 13.º, n.º 4, al. a)).
- Alternativas ajustadas para evitar que a correcta seja a única mais longa; distribuição mantida A=7/B=7/C=6/D=5. Auditor de estilo: 0 artigos, 0 enunciados «Segundo o Código», 0 respostas correctas como única mais longa, 5 enunciados curtos.
- Imagem A64 da pergunta 24 preservada; não foram alteradas imagens ou sinais.
- Evidência: GitHub Actions [Validar exames run 47098712926](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47098712926) SUCCESS; validador dos 51 exames sem problemas.


## 2026-12-03 — DADOS-074 — Exame 47 — CONCLUÍDA

- As 25 perguntas foram contextualizadas e as 25 explicações reescritas em linguagem pedagógica, sem artigos nem fórmulas como «Segundo o Código» ou «nos termos do Regulamento».
- Corrigida a explicação da Q25 para reflectir que o A75 é atrelado de balizamento usado na sinalização de posição, indicando mudança brusca de direcção, e que o A76 é seta luminosa; a pergunta passou a avaliar a identificação dos dois dispositivos.
- Corrigida a Q14 para uma situação prática e removida a referência normativa do enunciado. O mapa foi actualizado: Q17–Q25 usam as imagens A64–A76 já integradas; Q1–Q16 não têm imagem.
- Distribuição A=7/B=6/C=6/D=6; auditor de estilo: 0 artigos, 0 enunciados «Segundo o Código», 0 respostas correctas como única mais longa e 4 enunciados curtos. Fontes legais dos arts. 10.º–15.º do Decreto n.º 51/2009 mantidas no mapa.
- Imagens e sinais preservados; não foi executada integração/redistribuição de sinais nesta etapa.
- Evidência: GitHub Actions [Validar exames run 47098853660](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47098853660) SUCCESS; validador dos 51 exames sem problemas.


## 2026-12-03 — DADOS-070 — Exame 43 — CONCLUÍDA

- As 25 perguntas e explicações foram reformuladas como situações do quotidiano, sem artigos nem fórmulas como «Segundo o Código»; as bases legais ficam no mapa.
- Mapa actualizado: Q17 inclui a restrição de uso das luzes de nevoeiro e Q18 corresponde à regra do art. 97.º, n.º 2.
- Distribuição A=7/B=6/C=6/D=6; auditor de estilo no CI: 0 artigos, 0 enunciados «Segundo o Código», 0 respostas correctas como única mais longa e 0 enunciados curtos.
- Evidência: GitHub Actions [Validar exames run 47098853660](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47098853660) SUCCESS; validador dos 51 exames sem problemas. O Preview READY conhecido no branch já contém o Exame 43 revisto; não foi feito teste visual novo nesta execução.


## 2026-12-03 — Reconciliação documental — Mapa do Exame 1 criado

- Criado docs/referencias-exames/exame1-mapeamento.md, com rastreabilidade das 25 perguntas entre o extracto APK e o código ESTRADA, chaves e imagens actuais.
- Confirmadas referências legais no Código da Estrada para Q5, Q8, Q9, Q12, Q13, Q18–Q20 e Q22–Q24; referências aos sinais A17, G11, E1, N21, D16, H4, E47 e N34 ficam registadas no Regulamento de Sinais de Trânsito.
- Q7 mantém correspondência exacta da marca de lomba por confirmar no PDF oficial. As 13 perguntas sem imagem no código ficam assinaladas para reconciliação; as 12 associações existentes foram preservadas.
- Inventário actualizado: 51 ficheiros de exame e 51 mapas. Nenhuma imagem ou sinal foi alterado; a integração/redistribuição de sinais continua adiada para o final da Fase 2.
- Evidência: CI Validar exames run 47099273424 SUCCESS no commit b0e68c3.
- GER-033 — CONCLUÍDA — Claude-GER033 (2026-12-04 12:51 UTC+02): limpeza de branches por ordem expressa do dono. Apagadas 14 branches remotas (`docs/reconciliacao-estado-2026-12-03`, `feat/cache-individual-partilhado`, `feat/exame30-fotografia-pergunta03`, `feat/exame31-imagens-preview`, `feat/firebase-firestore-foundation`, `feat/firebase-full-migration`, `fix/auth-telefone-mocambique`, `fix/epay-return-domain-active-plan`, `fix/google-oauth-preview-domain`, `test/chatgpt-write-access-2026-11-13`, `test/integracao-chatgpt`, `teste-acesso-claude`, `teste-acesso-claude-2`, `work/DADOS-067-exame40-situacoes`); mantida `feat/cache-dupla-estrada` a pedido do dono; PR #9 fechada (a branch foi apagada, o conteúdo já estava na main); activada a definição «apagar branch depois de integrar». Branches no GitHub: `main` e `feat/cache-dupla-estrada`. PRs abertas: 0. Contagem de PRs: 1 integrada na main (#3). Nota: o texto da BE-002 em PENDENTE.md ainda refere `feat/firebase-full-migration` como branch de trabalho; a branch já não existe e a migração está integrada na main (PR #3). Patches e cópias em `docs/lixeira-integrado/`.
- DADOS-087 — CONCLUÍDA — Claude-MAPAS-32-39 (2026-12-04): corrigidas as frases desactualizadas sobre imagens nos mapas dos Exames 32 e 39, que diziam que todas as perguntas usavam `imagem: null`. Mapa 32: 5 perguntas com sinal (P9, P14, P17, P19, P21). Mapa 39: 12 perguntas com sinal (P5, P6, P8, P9, P10, P11, P12, P13, P15, P18, P21, P22). Só texto de documentação; nenhum dado de exame, enunciado ou imagem mudou. Nota: a reserva original, feita a 29/11 com o número DADOS-085, desapareceu do ficheiro de tarefas e o número foi reutilizado a 03/12 pela auditoria de duplicações; esta tarefa foi refeita como DADOS-087. Fica por actualizar a frase equivalente no mapa do Exame 33 («`imagem: null` é intencional em todas», mas tem 3 imagens), que não foi tocado por constar numa reserva antiga (DADOS-034) a aguardar decisão do dono.
 
## 2026-12-04 — GER-023 — Isolamento da cache individual por UID Firebase

- A auditoria confirmou que a `main` já tinha cache de recursos estáticos por Service Worker/Cache API e políticas de cache CDN partilhada no Vercel, além de persistência local das tentativas e histórico.
- Corrigido o âmbito da cache individual: tentativas em curso, histórico e último resultado usam agora chaves com o UID Firebase, impedindo que contas diferentes no mesmo perfil do navegador leiam os dados umas das outras.
- Adicionada migração única das antigas chaves sem UID para a primeira conta autenticada após a actualização. Os dados legados são removidos das chaves globais depois da cópia; as contas actualmente existentes são de teste, sem utilizadores reais.
- Reforçado `scripts/testar-cache.js` para verificar isolamento, migração, Service Worker, exclusões e cache CDN. O workflow `Validar exames` passou a executar explicitamente este teste.
- Actualizados `docs/cache-estrada.md`, `README.md` e `PENDENTE.md`. Sem alterações a exames, pagamentos, Firebase Rules, segredos ou deployment.
- Estado: implementação na `main`; aguarda CI do novo commit e validação funcional no navegador real com duas contas no mesmo dispositivo.


## 2026-12-04 — Reconciliação das pendências antigas da main

- **BE-001 — CONCLUÍDA / CONSOLIDADA NA BE-002:** fundação Firebase/Firestore, regras, índices, documentação e testes de Emulator estão integrados na main. As regras continuam sem publicação no projecto Firebase real, conforme decisão de segurança do proprietário.
- **BE-002 — CONCLUÍDA NO ÂMBITO TÉCNICO E SANDBOX:** autenticação Firebase, perfil mínimo, backend Vercel ePay, associação de subscrição ao UID, callback assinado e idempotência estão integrados. O proprietário já confirmou checkout e activação de plano em Sandbox; o CI Firebase mais recente, run [47408657091](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47408657091), terminou SUCCESS. ePay Live e publicação das regras Firestore permanecem fora desta conclusão e dependem de autorização própria.
- **FE-008 — CONCLUÍDA:** navegação com ícones SVG e menu funcional estão na main; o proprietário confirmou a apresentação dos ícones inferiores em 04/12/2026. O CI de fluxo/exames do commit `17d1680` passou no run [47337849437](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47337849437).
- **FE-001, FE-010, FE-011, FE-012 e FE-013:** removidas de PENDENTE.md porque já tinham registos de conclusão e validação no histórico. Não foram reabertas nem alteradas.
- **GER-025 — SUPERADA:** deixou de ser necessária a estabilização de logins em Preview porque o proprietário decidiu não utilizar Preview/branches; a validação Google passa a ser feita no domínio de produção autorizado.


## 2026-12-04 — Reconciliação DADOS-037 e DADOS-038

- **DADOS-037 (Exame 36) e DADOS-038 (Exame 37) — SUPERADAS POR CONCLUSÃO POSTERIOR:** os conteúdos, mapas e integrações estão presentes na `main`; as revisões correspondentes foram concluídas em DADOS-063 e DADOS-064, com registos no histórico. O validador global dos 51 exames passou no run `47337849437`. As duas entradas antigas foram retiradas de `data/exames/PENDENTE.md` para não manter tarefas LIVRES duplicadas.
- **DADOS-084:** actualizada a referência de branch para `main`; a confirmação do proprietário sobre a ordem aleatória do catálogo não substitui a validação específica da redistribuição global das 1.275 perguntas, que permanece em validação.


## DADOS-086 — Reconciliação documental dos Exames 19–30 — EM CURSO (2026-12-09)

- Verificados na `main` os ficheiros `data/exames/exame19.js` a `exame30.js`, os 12 mapas correspondentes e a inclusão dos 12 scripts em `index.html`.
- Em `data/exames/PENDENTE.md`, sete notas antigas de publicação que ainda descreviam imagens pendentes/não integração foram marcadas como notas históricas superadas pela reconciliação factual de 03-12; o histórico foi preservado.
- Actualizado `docs/ACOMPANHAMENTO/RECONCILIACAO-TAREFAS-ANTIGAS.md` com o resultado da verificação estrutural e com as alterações posteriores cujo CI ainda precisa de confirmação.
- Permanecem pendentes as lacunas específicas de conteúdo, respostas, duplicações, revisão jurídica e validação visual. A existência dos ficheiros e scripts não encerra as tarefas.
- Nenhuma pergunta, resposta, imagem, sinal, mapa individual ou lógica da plataforma foi alterado.
- Commits desta passagem: `8dbb153` (notas históricas em `data/exames/PENDENTE.md`) e `35e62a1` (relatório de reconciliação).


## DADOS-086 — Reconciliação manual do CI actual da main (2026-12-09)

- Consultado o workflow Validar exames run `48280447606`, branch `main`, HEAD `941048c62451d0414ebdcd5967a211589bc90aa1`: SUCCESS; 51 exames/1.275 perguntas lidos, zero perguntas integralmente iguais e 71 candidatos semânticos na lista principal.
- Reconciliados os 70 candidatos pertencentes exclusivamente aos Exames 1–30: 32 pares de duplicação agrupados em 24 grupos, 34 distinções/falsos positivos e quatro casos pendentes de evidência.
- Os 24 grupos de duplicação, as distinções e as quatro pendências foram fundamentados no relatório `docs/referencias-exames/RELATORIO-DUPLICACOES.md`. As perguntas ainda não foram reformuladas nesta passagem; será necessário consultar a origem APK e actualizar os mapas antes de qualquer alteração de conteúdo.
- E14Q24/E20Q17 ficou assinalado por inconsistência da resposta de E20Q17; E20Q24/E28Q25 aguarda verificação jurídica; E1Q21/E14Q12 e E1Q4/E9Q25 aguardam confirmação das imagens.
- Um candidato adicional da lista principal, E33Q4/E39Q18, e seis pares da lista secundária cruzam/exclusivamente envolvem Exames 31–51 e ficam fora da reserva DADOS-086.
- Nenhuma pergunta, resposta, imagem ou sinal foi alterado. A integração/redistribuição de sinais continua adiada para o final da Fase 2.
- Commits desta passagem: `3ee8ecb` (relatório) e `f4ad859` (estado DADOS-086/CI actual).


## DADOS-086 — Fecho da classificação manual dos candidatos (2026-12-09)

- Consultadas as extracções APK originais e os mapas dos exames envolvidos; as imagens foram comparadas nos casos de sinalização, marcações e gestos do agente.
- Classificação final dos 70 candidatos dentro do âmbito Exames 1–30: **36 pares de duplicação agrupados em 28 grupos** e **34 distinções/falsos positivos**. Não restam candidatos sem classificação.
- Quatro casos anteriormente em aberto foram resolvidos: E14Q24/E20Q17 é duplicação herdada do APK com alternativa/chave contraditória em E20Q17; E20Q24/E28Q25 testa o mesmo n.º 3 do artigo 49.º, sendo E20Q24 a formulação mais completa; E1Q21/E14Q12 e E1Q4/E9Q25 foram confirmados por comparação das imagens/sinais.
- A duplicação E20Q24/E28Q25 foi conferida com o artigo 49.º, n.º 3, no Código da Estrada publicado pelo INATRO.
- Os 28 grupos estão classificados, mas ainda não foram reformulados nesta passagem. A próxima etapa é escolher a pergunta canónica de cada grupo e substituir as secundárias por conteúdo original e juridicamente válido, actualizando os mapas e preservando a rastreabilidade APK.
- Não foram alteradas perguntas, respostas, imagens ou sinais. A reserva DADOS-086 mantém-se em curso até a fase de correcção documental/conteúdo ficar concluída.
- Commits: `066ba7a` (relatório de duplicações) e `cee3014` (PENDENTE).


## DADOS-086 — Correcção do primeiro grupo de duplicação (2026-12-09)

- Consultadas as extracções originais `original/extraido/exame9.json`, `exame14.json` e `exame19.json`, os três ficheiros de exame, os mapas e o Código da Estrada oficial do INATRO.
- Corrigido o grupo E9Q24/E14Q4/E19Q13: E14Q4 permanece canónica para a substituição obrigatória dentro das localidades durante a noite (art. 27.º, n.º 2); E9Q24 passou a testar a substituição fora das localidades com insuficiência de visibilidade (art. 27.º, n.º 1); E19Q13 passou a testar condições meteorológicas/ambientais de luminosidade insuficiente (art. 26.º, n.º 1).
- Mantidas as posições das respostas correctas (A/B/C) e as três imagens originais. Actualizados os mapas dos Exames 9, 14 e 19 e o relatório DADOS-086.
- Não foram alterados sinais, ficheiros de imagem, integração da plataforma, regras de acesso ou lógica de exames. Restam 27 grupos de duplicação confirmada e a correcção específica de E20Q17.


## DADOS-086 — Correcção do segundo grupo de duplicação (2026-12-09)

- Comparadas as imagens originais E21Q4 e E27Q10: representam o mesmo cenário de aproximação a um cruzamento regulado por semáforos, com veículos em circulação; os ficheiros de imagem foram mantidos.
- E21Q4 ficou como pergunta canónica sobre ultrapassagem no cruzamento. A chave foi corrigida de C para A («Não»), conforme artigo 22.º, n.º 4, do Código da Estrada.
- E27Q10 foi reformulada para avaliar a conduta prudente perante luz verde, com resposta B, conforme artigos 14.º, n.º 2, alínea b), e 22.º, n.º 3.
- Actualizados os mapas dos Exames 21 e 27 e o relatório de duplicações. Restam 26 grupos de duplicação confirmada e a correcção específica de E20Q17.
- Fonte oficial: Código da Estrada publicado pelo INATRO: https://www.inatro.gov.mz/wp-content/uploads/2020/06/CODIGO-DA-ESTRADA-REPUBLICA%C3%87%C3%83O.pdf.


## DADOS-086 — Correcção do terceiro grupo de duplicação (2026-12-09)

- Comparadas as fotografias APK E17Q11 e E26Q24: ambas mostram uma avenida urbana congestionada e um agente regulador do trânsito; os ficheiros originais foram preservados.
- E17Q11 permanece canónica sobre moderação da velocidade dentro das localidades, especialmente em vias marginadas por edificações (chave B).
- E26Q24 foi reformulada para avaliar o uso excepcional dos sinais sonoros dentro das localidades, em zonas reguladas por agentes, com resposta A, conforme artigo 24.º, n.º 4, do Código da Estrada.
- Actualizados os mapas dos Exames 17 e 26 e o relatório de duplicações. Restam 25 grupos de duplicação confirmada e a correcção específica de E20Q17.
- Fonte oficial: Código da Estrada publicado pelo INATRO: https://www.inatro.gov.mz/wp-content/uploads/2020/06/CODIGO-DA-ESTRADA-REPUBLICA%C3%87%C3%83O.pdf.


## DADOS-086 — Correcção do quarto grupo de duplicação (2026-12-09)

- Comparadas as imagens originais E17Q9 e E27Q5: ambas mostram os faróis de um automóvel em ambiente nocturno; os ficheiros originais foram preservados.
- E17Q9 permanece como pergunta canónica sobre estacionamento nocturno e utilização das luzes de cruzamento (chave B).
- E27Q5 foi reformulada para distinguir paragem/detenção temporária de estacionamento: nas condições previstas no artigo 61.º, n.º 1, alínea b), podem ser usadas luzes de cruzamento sem causar incómodo aos outros condutores. Nova resposta A.
- Actualizados os mapas dos Exames 17 e 27 e o relatório de duplicações. Restam 24 grupos de duplicação confirmada e a correcção específica de E20Q17.
- Fonte oficial: Código da Estrada publicado pelo INATRO: https://www.inatro.gov.mz/wp-content/uploads/2020/06/CODIGO-DA-ESTRADA-REPUBLICA%C3%87%C3%83O.pdf.


## DADOS-086 — correcção da chave textual e validação — 2026-12-09

- E20Q17: corrigida a alternativa C, de «Não, normalmente fazem uma avaliação incorrecta dos riscos» para «Sim, normalmente fazem uma avaliação incorrecta dos riscos». A chave C foi preservada. A contradição lógica foi eliminada, mas o par E14Q24/E20Q17 continua classificado como duplicação por diferenciar.
- Grupo E3Q24/E22Q16/E30Q16: mantido pendente. As três perguntas avaliam a mesma regra do artigo 14.º, n.º 3; uma mera troca da cor do semáforo ou paráfrase não constitui diferenciação pedagógica válida. Não foram alteradas perguntas nem imagens sem confronto visual das fontes APK.
- Fonte legal: Código da Estrada publicado pelo INATRO, artigo 14.º, n.º 3: https://www.inatro.gov.mz/wp-content/uploads/2020/06/CODIGO-DA-ESTRADA-REPUBLICA%C3%87%C3%83O.pdf.
- A validação CI anterior ao presente commit, cfcc3393fe8938019fe7df72b04d57c2039350f6, passou nos workflows «Validar exames» (run 48289275971) e «Validar integração Firebase» (run 48289275593). A nova correcção requer nova execução dos dois workflows antes de ser considerada validada.

- Complemento E20Q17: a explicação foi também reescrita para ficar coerente com a alternativa C afirmativa; a chave permanece C. Commit de conteúdo: dc5a8b577cf8cffe3d3305df043e2056fb6f297a.


## DADOS-086 — decisão visual do grupo 5 e correcção do grupo 6 (2026-12-09)

- Comparadas directamente as imagens de E3Q24, E22Q16 e E30Q16. As três mostram o mesmo agente a orientar veículos na mesma intersecção; não foi possível sustentar competências distintas apenas pela imagem. O grupo 5 fica pendente para a revisão final de sinais/imagens, sem alteração de conteúdo ou imagem.
- O grupo 6 foi ampliado após comparação com a origem APK: E19Q2, E19Q20 e E20Q16 usam o mesmo sinal A19 e testavam a identificação de congestionamento. E19Q2 permanece canónica.
- E20Q16 passou a avaliar a reacção segura perante o sinal A19, com nova chave C (art. 29.º, n.º 1). E19Q20 passou a avaliar a distância de segurança numa fila congestionada, com nova chave A (art. 20.º, n.º 1). As imagens existentes foram preservadas; mapas E19 e E20 actualizados.
- A extensão manual acrescentou duas relações de pares fora dos 70 candidatos automatizados. O conjunto expandido tem 38 relações de duplicação em 28 grupos e 34 distinções/falsos positivos; cinco grupos estão corrigidos e 23 permanecem por corrigir ou justificar.
- Fonte oficial: Código da Estrada publicado pelo INATRO, artigos 20.º e 29.º: https://www.inatro.gov.mz/wp-content/uploads/2020/06/CODIGO-DA-ESTRADA-REPUBLICA%C3%87%C3%83O.pdf.


## DADOS-086 — validação técnica e pedagógica do lote (2026-12-09)

- Validar exames run 48299394570: SUCCESS no commit 351eadae233700885e46976e4cbc8dcb34e96701. Foram verificados 51 exames/1.275 perguntas, zero perguntas integralmente iguais, auditoria de estilo, auditoria de duplicações, cache, distribuição, assinaturas, fluxo completo, barra inferior, PDFs e imagens.
- Auditoria actual: 64 candidatos semânticos, 57 nos Exames 1–30 (já cobertos pelas decisões manuais) e 7 envolvendo os Exames 31–51, fora do âmbito DADOS-086. O grupo 5 permanece sinalizado; o grupo 6 deixou de surgir como candidato.
- Verificação de imagens: 142 imagens de sinais e 756 referências, sem cortes ou ausências.
- Validar integração Firebase run 48299394610: SUCCESS. Passaram configuração Firebase, ePay sem chamadas externas, sincronização, validação de email, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED foram esperadas nos testes negativos.
- Vercel Production: deployment dpl_Bp1Sck4vQrnmK7y2AHR3SQDhiXMu READY para o commit 351eadae233700885e46976e4cbc8dcb34e96701.
- A instalação temporária das ferramentas dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas); não foram alterados package.json, package-lock.json ou dependências do projecto.
- Etapa 4 validada para este lote. DADOS-086 continua EM CURSO: 23 grupos ainda por corrigir ou justificar.


## DADOS-086 — correcção do sétimo grupo (2026-12-09)

- Comparadas as perguntas e imagens APK E13Q4 e E29Q22. Ambas identificavam o mesmo sinal A69, cancela motorizada à direita, com a mesma resposta correcta.
- E13Q4 permanece canónica para identificar o significado do sinal, com chave A. A correspondência visual com o A69 oficial foi confirmada; a qualidade/resolução da imagem original fica para o fecho de sinais.
- E29Q22 foi reformulada para avaliar a conduta ao aproximar-se da cancela: reduzir a velocidade e preparar-se para parar se necessário. Nova chave C.
- Imagens preservadas, sem edição ou redistribuição. Mapas dos Exames 13 e 29 actualizados. Seis grupos corrigidos; 22 permanecem por corrigir ou justificar.


## DADOS-086 — validação após o sétimo grupo (2026-12-09)

- Validar exames run 48300073034: SUCCESS no commit b338721c6f9c59163a371b142003fdc483a8f193. Foram verificados 51 exames/1.275 perguntas, zero perguntas integralmente iguais, auditoria de estilo, auditoria de duplicações, cache, distribuição, assinaturas, fluxo, barra inferior, PDFs e imagens.
- Auditoria actual: 63 candidatos semânticos, 56 nos Exames 1–30 (já cobertos pelas decisões manuais) e 7 envolvendo os Exames 31–51, fora do âmbito DADOS-086. Os grupos A19 e A69 deixaram de surgir como candidatos; o grupo E3Q24/E22Q16/E30Q16 continua sinalizado.
- Verificação de imagens: 142 imagens de sinais e 756 referências, sem cortes ou ausências.
- Validar integração Firebase run 48300072952: SUCCESS. Passaram configuração Firebase, ePay sem chamadas externas, sincronização, validação de email, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED foram esperadas nos testes negativos.
- Vercel Production: deployment dpl_CYUQyaP93Sg3DgXiAp3NPsy5YjSd READY para o commit b338721c6f9c59163a371b142003fdc483a8f193.
- A instalação temporária das ferramentas dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas); não foram alterados package.json, package-lock.json ou dependências do projecto.
- Etapa 4 validada para o lote do grupo 7. DADOS-086 continua EM CURSO: seis grupos corrigidos, 22 ainda por corrigir ou justificar.


## DADOS-086 — correcção do oitavo grupo (2026-12-09)

- Comparadas as perguntas e imagens APK E18Q3 e E19Q17. Ambas perguntavam o significado do sinal E37 e mostravam o mesmo sinal de 10 t sobre o conjunto de rodas/eixos, no mesmo cenário de ponte.
- E18Q3 permanece canónica para identificar o sinal E37: proibição a veículos cujo peso por eixo múltiplo seja superior a 10 t, com chave B.
- E19Q17 foi reformulada para avaliar a aplicação do limite. O cenário distingue peso bruto total de peso transmitido pelo conjunto de eixos múltiplos: veículo com 18 t de peso bruto total e 9 t no conjunto de eixos. Nova chave B.
- Fundamentação: artigo 57.º do Código da Estrada e definição de «eixos múltiplos» no Anexo I, alínea g), do Decreto 44/2017. Mapas dos Exames 18 e 19 actualizados. Imagens preservadas.
- Sete grupos corrigidos; 21 permanecem por corrigir ou justificar.


## DADOS-086 — validação após o oitavo grupo (2026-12-09)

- Validar exames run 48300620374: SUCCESS no commit 70e2e56a97c64a14bc3e391d0245b1f19937e280. Foram verificados 51 exames/1.275 perguntas, zero perguntas integralmente iguais, auditoria de estilo, auditoria de duplicações, cache, distribuição, assinaturas, fluxo, barra inferior, PDFs e imagens.
- Auditoria actual: 62 candidatos semânticos, 55 nos Exames 1–30 (já cobertos pelas decisões manuais) e 7 envolvendo os Exames 31–51, fora do âmbito DADOS-086. Os grupos A19, A69 e E37 deixaram de surgir como candidatos; o grupo E3Q24/E22Q16/E30Q16 continua sinalizado.
- Verificação de imagens: 142 imagens de sinais e 756 referências, sem cortes ou ausências.
- Validar integração Firebase run 48300620501: SUCCESS. Passaram configuração Firebase, ePay sem chamadas externas, sincronização, validação de email, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED foram esperadas nos testes negativos.
- Vercel Production: deployment dpl_28uuqjJYzdrEZin5SdzmvgqiRbLi READY para o commit 70e2e56a97c64a14bc3e391d0245b1f19937e280.
- A instalação temporária das ferramentas dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas); não foram alterados package.json, package-lock.json ou dependências do projecto.
- Etapa 4 validada para o lote do grupo 8. DADOS-086 continua EM CURSO: sete grupos corrigidos, 21 ainda por corrigir ou justificar.


## DADOS-086 — correcção do nono grupo (2026-12-09)

- Comparadas as extracções e imagens APK E14Q16 e E26Q22. Ambas perguntavam o significado da baia indicadora de direcção à direita e mostravam a mesma situação junto ao obstáculo.
- E14Q16 permanece canónica para identificar o sinal. A imagem original foi preservada; a correspondência exacta do código oficial e a qualidade visual ficam para o fecho de sinais.
- E26Q22 foi reformulada para avaliar a aplicação da indicação: passar pelo lado direito do obstáculo, seguindo a orientação da baia. Nova chave B.
- Imagem APK preservada e mapas dos Exames 14 e 26 actualizados. Oito grupos corrigidos; 20 permanecem por corrigir ou justificar.


## DADOS-086 — validação após o nono grupo (2026-12-09)

- Validar exames run 48301112992: SUCCESS no commit 2a077e2fd5268cbe62c891bc2b13fe44f7d7e474. Foram verificados 51 exames/1.275 perguntas, zero perguntas integralmente iguais, auditoria de estilo, auditoria de duplicações, cache, distribuição, assinaturas, fluxo, barra inferior, PDFs e imagens.
- Auditoria actual: 61 candidatos semânticos, 54 nos Exames 1–30 (já cobertos pelas decisões manuais) e 7 envolvendo os Exames 31–51, fora do âmbito DADOS-086. Os grupos A19, A69, E37 e a baia direccional deixaram de surgir como candidatos; o grupo E3Q24/E22Q16/E30Q16 continua sinalizado.
- Verificação de imagens: 142 imagens de sinais e 756 referências, sem cortes ou ausências.
- Validar integração Firebase run 48301112902: SUCCESS. Passaram configuração Firebase, ePay sem chamadas externas, sincronização, validação de email, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED foram esperadas nos testes negativos.
- Vercel Production: deployment dpl_6KQ55PYaDdkfbsDLA713fgsZ88Rv READY para o commit 2a077e2fd5268cbe62c891bc2b13fe44f7d7e474.
- A instalação temporária das ferramentas dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas); não foram alterados package.json, package-lock.json ou dependências do projecto.
- Etapa 4 validada para o lote do grupo 9. DADOS-086 continua EM CURSO: oito grupos corrigidos, 20 ainda por corrigir ou justificar.


## DADOS-086 — decisão do grupo 10 e correcção do grupo 11 (2026-12-09)

- **Grupo 10 — E16Q2/E19Q11:** comparadas as extracções APK e as imagens. As duas perguntas têm a mesma fotografia, o mesmo gesto e a mesma ordem de avançar o tráfego que vem da esquerda. Sem uma segunda instrução visual independente, o grupo fica pendente; nenhuma pergunta ou imagem foi alterada.
- **Grupo 11 — E15Q10/E17Q15/E20Q2:** E15Q10 permanece canónica para a regra do lado/retaguarda da carga e descarga (art. 56.º, n.º 1). E17Q15 foi reformulada para o posicionamento do veículo no sentido do fluxo, paralelo ao bordo e junto ao lancil (art. 56.º, n.º 4), nova chave B. E20Q2 foi reformulada para exigir veículo completamente parado antes da operação (art. 54.º, n.º 1), nova chave B.
- Imagens originais preservadas; mapas E15, E17 e E20 actualizados. Nove grupos corrigidos; 19 permanecem por corrigir ou justificar.
- Fonte oficial: Código da Estrada publicado pelo INATRO, artigos 54.º e 56.º: https://www.inatro.gov.mz/wp-content/uploads/2020/06/CODIGO-DA-ESTRADA-REPUBLICA%C3%87%C3%83O.pdf.


## DADOS-086 — validação após o décimo primeiro grupo (2026-12-09)

- Validar exames run 48302155034: SUCCESS no commit 71d16baa4fbdde1019d5f5d85c466e36a353e1cf. Foram verificados 51 exames/1.275 perguntas, zero perguntas integralmente iguais, auditoria de estilo, auditoria de duplicações, cache, distribuição, assinaturas, fluxo, barra inferior, PDFs e imagens.
- Auditoria actual: 58 candidatos semânticos, 51 nos Exames 1–30 (já cobertos pelas decisões manuais) e 7 envolvendo os Exames 31–51, fora do âmbito DADOS-086. O grupo 10 permanece sinalizado; o grupo 11 deixou de surgir como candidato.
- Verificação de imagens: 142 imagens de sinais e 756 referências, sem cortes ou ausências.
- Validar integração Firebase run 48302154976: SUCCESS. Passaram configuração Firebase, ePay sem chamadas externas, sincronização, validação de email, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED foram esperadas nos testes negativos.
- Vercel Production: deployment dpl_6SjNtJLevamPHmn4i6w6eWGDHWH4 READY para o commit 71d16baa4fbdde1019d5f5d85c466e36a353e1cf.
- A instalação temporária das ferramentas dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas); não foram alterados package.json, package-lock.json ou dependências do projecto.
- Etapa 4 validada para o lote do grupo 11. DADOS-086 continua EM CURSO: nove grupos corrigidos, 19 ainda por corrigir ou justificar.


## DADOS-086 — validação após o décimo segundo grupo (2026-12-09)

- Validar exames run 48302793610: SUCCESS no commit ba717a6d1ab0687998d72a1d198bd4f2ed755a23. Foram verificados 51 exames/1.275 perguntas, zero perguntas integralmente iguais, auditoria de estilo, auditoria de duplicações, cache, distribuição, assinaturas, fluxo, barra inferior, PDFs e imagens.
- Auditoria actual: 57 candidatos semânticos, 50 nos Exames 1–30 (já cobertos pelas decisões manuais) e 7 envolvendo os Exames 31–51, fora do âmbito DADOS-086. O grupo 10 permanece sinalizado; o grupo 12 deixou de surgir como candidato.
- Verificação de imagens: 142 imagens de sinais e 756 referências, sem cortes ou ausências.
- Validar integração Firebase run 48302793775: SUCCESS. Passaram configuração Firebase, ePay sem chamadas externas, sincronização, validação de email, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED foram esperadas nos testes negativos.
- Vercel Production: deployment dpl_87U4h4T8D5jgw1ko7hgUhFrf8WA3 READY para o commit ba717a6d1ab0687998d72a1d198bd4f2ed755a23.
- A instalação temporária das ferramentas dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas); não foram alterados package.json, package-lock.json ou dependências do projecto.
- Etapa 4 validada para o lote do grupo 12. DADOS-086 continua EM CURSO: dez grupos corrigidos, 18 ainda por corrigir ou justificar.


## DADOS-086 — validação após o décimo terceiro grupo (2026-12-09)

- Validar exames run 48303303292: SUCCESS no commit c2910b5f2b40c29ba4e93fee5cd3bd34c59ae931. Foram verificados 51 exames/1.275 perguntas, zero perguntas integralmente iguais, auditoria de estilo, auditoria de duplicações, cache, distribuição, assinaturas, fluxo, barra inferior, PDFs e imagens.
- Auditoria actual: 56 candidatos semânticos, 49 nos Exames 1–30 (já cobertos pelas decisões manuais) e 7 envolvendo os Exames 31–51, fora do âmbito DADOS-086. O grupo 10 permanece sinalizado; o grupo 13 deixou de surgir como candidato.
- Verificação de imagens: 142 imagens de sinais e 756 referências, sem cortes ou ausências.
- Validar integração Firebase run 48303303334: SUCCESS. Passaram configuração Firebase, ePay sem chamadas externas, sincronização, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED foram esperadas nos testes negativos.
- Vercel Production: deployment dpl_GVN5S5G7fUr6nspML99EeE3hdXem READY para o commit c2910b5f2b40c29ba4e93fee5cd3bd34c59ae931.
- A instalação temporária das ferramentas dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas); não foram alterados package.json, package-lock.json ou dependências do projecto.
- Etapa 4 validada para o lote do grupo 13. DADOS-086 continua EM CURSO: onze grupos corrigidos, 17 ainda por corrigir ou justificar.


## DADOS-086 — validação após o décimo quarto grupo (2026-12-09)

- Validar exames run 48303783360: SUCCESS no commit 2ded1f447375346ed1a9f731e5a9a6993c83289d. Foram verificados 51 exames/1.275 perguntas, zero perguntas integralmente iguais, auditoria de estilo, auditoria de duplicações, cache, distribuição, assinaturas, fluxo, barra inferior, PDFs e imagens.
- Auditoria actual: 55 candidatos semânticos, 48 nos Exames 1–30 (já cobertos pelas decisões manuais) e 7 envolvendo os Exames 31–51, fora do âmbito DADOS-086. O grupo 10 permanece sinalizado; o grupo 14 deixou de surgir como candidato.
- Verificação de imagens: 142 imagens de sinais e 756 referências, sem cortes ou ausências.
- Validar integração Firebase run 48303783201: SUCCESS. Passaram configuração Firebase, ePay sem chamadas externas, sincronização, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED foram esperadas nos testes negativos.
- Vercel Production: deployment dpl_E9M4PUuqrBxtG7zoJw9GTGyyvGn1 READY para o commit 2ded1f447375346ed1a9f731e5a9a6993c83289d.
- A instalação temporária das ferramentas dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas); não foram alterados package.json, package-lock.json ou dependências do projecto.
- Etapa 4 validada para o lote do grupo 14. DADOS-086 continua EM CURSO: doze grupos corrigidos, 16 ainda por corrigir ou justificar.


## DADOS-086 — validação após o décimo quinto grupo (2026-12-09)

- Validar exames run 48304219668: SUCCESS no commit f595ce27fd98191cd4cbe3f39f270fdbc4500e44. Foram verificados 51 exames/1.275 perguntas, zero perguntas integralmente iguais, auditoria de estilo, auditoria de duplicações, cache, distribuição, assinaturas, fluxo, barra inferior, PDFs e imagens.
- Auditoria actual: 54 candidatos semânticos, 47 nos Exames 1–30 (já cobertos pelas decisões manuais) e 7 envolvendo os Exames 31–51, fora do âmbito DADOS-086. O grupo 10 permanece sinalizado; o grupo 15 deixou de surgir como candidato.
- Verificação de imagens: 142 imagens de sinais e 756 referências, sem cortes ou ausências.
- Validar integração Firebase run 48304219545: SUCCESS. Passaram configuração Firebase, ePay sem chamadas externas, sincronização, autenticação por telefone, Authentication Emulator e regras Firestore. As respostas PERMISSION_DENIED foram esperadas nos testes negativos.
- Vercel Production: deployment dpl_qCXEqjTtwXTVSLkh8UsRVhQpPmsg READY para o commit f595ce27fd98191cd4cbe3f39f270fdbc4500e44.
- A instalação temporária das ferramentas dos emuladores reportou 24 vulnerabilidades (18 moderadas, 6 altas); não foram alterados package.json, package-lock.json ou dependências do projecto.
- Etapa 4 validada para o lote do grupo 15. DADOS-086 continua EM CURSO: treze grupos corrigidos, 15 ainda por corrigir ou justificar.


## DADOS-086 — classificação do grupo 10 (2026-12-09)

- E16Q2 e E19Q11 foram comparadas com as extracções APK e imagens actuais. Confirmada a mesma fotografia/cena, o mesmo enunciado-base e a mesma resposta correcta: avançar o trânsito que vem da esquerda.
- E16Q2 é a candidata canónica provisória; E19Q11 permanece duplicada. Não foi inventada uma competência alternativa com base na mesma imagem. A resolução editorial (retirar uma ocorrência ou substituí-la por questão distinta com suporte visual/legal adequado) permanece pendente.
- Mapas E16 e E19 actualizados. Não houve alteração de perguntas, respostas ou imagens.


## DADOS-086 — classificação do grupo 16 (2026-12-09)

- E22Q15/E27Q17: extracções APK confirmam enunciado, três alternativas preenchidas e chave C idênticos; a comparação visual confirma a mesma situação de linha branca dupla. As diferenças de recorte/escala não criam uma competência distinta.
- Grupo 16 mantido pendente. Não foram alteradas perguntas, respostas ou imagens; mapas E22 e E27 actualizados. É necessária decisão editorial para retirar uma ocorrência ou substituí-la por pergunta legalmente distinta e imagem adequada.
- O estado global mantém-se: treze grupos corrigidos, 15 por corrigir ou justificar.


## DADOS-086 — classificação do grupo 17 (2026-12-09)

- E6Q17/E21Q23/E27Q22: extracções APK e imagens confirmam a mesma situação de acidente com veículos pesados, o mesmo enunciado-base e a mesma resposta essencial. A adição de sinalizar o local em E6Q17 não basta para criar uma competência independente.
- Grupo 17 mantido pendente, sem alterações de conteúdo ou imagem. Mapas E6, E21 e E27 actualizados. Treze grupos corrigidos; 15 por corrigir ou justificar.


## DADOS-086 — classificação do grupo 18 (2026-12-09)

- E19Q9/E26Q16: extracções APK confirmam o mesmo enunciado e resposta correcta; imagens mostram a mesma situação de trânsito, com diferenças apenas de recorte/escala.
- Grupo 18 mantido pendente. Não foram alteradas perguntas, respostas ou imagens. Mapas E19 e E26 actualizados. Treze grupos corrigidos; 15 por corrigir ou justificar.


## DADOS-086 — classificação do grupo 19 (2026-12-09)

- E3Q16/E30Q4: mesma competência legal sobre utilização das luzes de cruzamento durante a noite, mesma fotografia de estrada nocturna e resposta equivalente. E3Q16 está mais desenvolvida, mas não é uma competência diferente.
- Grupo 19 mantido pendente, sem alteração de perguntas, respostas ou imagens. Mapa do Exame 30 actualizado. Treze grupos corrigidos; 15 por corrigir ou justificar.


## DADOS-086 — classificação do grupo 20 (2026-12-09)

- E18Q18/E24Q6: mesma regra (luzes de perigo perante redução súbita da velocidade provocada por obstáculo imprevisto), mesma situação visual e resposta equivalente. Referência: art. 63.º, n.º 2, do Código da Estrada.
- Grupo 20 mantido pendente, sem alterações de conteúdo ou imagem. Mapas E18 e E24 actualizados. Treze grupos corrigidos; 15 por corrigir ou justificar.


## DADOS-086 — correcção do grupo 21 (2026-12-09)

- E22Q7 permanece canónica para a regra da categoria B com reboque até 750 kg.
- E3Q11 foi reformulada para testar o cenário acima de 750 kg, com os dois limites cumulativos do artigo 127.º, n.º 1: peso bruto do reboque não superior à tara do automóvel e peso bruto total do conjunto até 3 500 kg. Nova chave A.
- Imagens preservadas. Catorze grupos corrigidos; 14 permanecem por corrigir ou justificar.


## DADOS-086 — classificação do grupo 22 (2026-12-09)

- E15Q15/E30Q24: mesma pergunta e resposta sobre transporte de bebé nos braços, e mesma cena visual de viaturas na via. A imagem não mostra bebé ou dispositivo de retenção e não permite uma segunda competência distinta.
- Grupo 22 mantido pendente, sem alteração de perguntas, respostas ou imagens. Mapa E30 actualizado. Catorze grupos corrigidos; 14 por corrigir ou justificar.


## DADOS-086 — classificação do grupo 23 (2026-12-09)

- E14Q1/E27Q13: mesma pergunta de identificação, mesma chave C e mesma cena/sinal nas imagens APK. A correspondência exacta do código oficial continua para o fecho de sinais.
- Grupo 23 mantido pendente, sem alteração de perguntas, respostas ou imagens. Mapas E14 e E27 actualizados. Catorze grupos corrigidos; 14 por corrigir ou justificar.


## DADOS-086 — classificação do grupo 24 (2026-12-09)

- E16Q10/E27Q15: mesma situação de prioridade entre veículos vermelho e amarelo, mesma chave correcta e mesma imagem/cena do cruzamento.
- Grupo 24 mantido pendente, sem alterações de conteúdo ou imagem. Mapas E16 e E27 actualizados. Catorze grupos corrigidos; 14 por corrigir ou justificar.


## DADOS-086 — estado do grupo 25 (2026-12-09)

- E14Q24/E20Q17 continuam duplicadas: mesma pergunta, mesma resposta substantiva e mesma fotografia. A contradição da opção C de E20Q17 foi corrigida anteriormente, mas a duplicação permanece.
- Não foram alteradas imagens nem criadas paráfrases. Grupo 25 continua pendente de decisão editorial. Mapas E14 e E20 actualizados. Catorze grupos corrigidos; 14 por corrigir ou justificar.


## DADOS-086 — correcção do grupo 26 (2026-12-09)

- E1Q21 mantém-se canónica para identificar o sinal E47. E14Q12 foi reformulada para testar a aplicação da proibição a um automóvel ligeiro: a restrição do sinal não abrange automóveis. Nova chave B.
- Imagem preservada; mapas E1 e E14 actualizados. Quinze grupos corrigidos; 13 permanecem por corrigir ou justificar.


## DADOS-086 — correcção do grupo 27 (2026-12-09)

- E1Q4 mantém-se canónica para identificar o sinal G11, área reservada a automóveis ligeiros.
- E9Q25 foi reformulada para testar a aplicação da reserva a um veículo pesado de mercadorias: não pode estacionar na área reservada a automóveis ligeiros. Nova chave B.
- Imagem preservada; mapas E1 e E9 actualizados. Dezasseis grupos corrigidos; 12 por corrigir ou justificar.


## DADOS-086 — correcção do grupo 28 (2026-12-09)

- E20Q24 mantém a regra completa do art. 49.º, n.º 3, com alternativas revistas para retirar repetições acidentais.
- E28Q25 foi reformulada para testar a condição subsidiária quando não é possível parar/estacionar fora da faixa: ficar junto à margem esquerda, paralelamente e no sentido da marcha. Nova chave B.
- Imagens preservadas; mapas E20 e E28 actualizados. Dezassete grupos corrigidos; 11 permanecem por corrigir ou justificar.


## DADOS-086 — validação após o grupo 28 (2026-12-09)

- Validar exames run 48307265090: SUCCESS no commit 1bf97e5cffcaa1cf75f491b0a5bd23dc17831379. 51 exames/1.275 perguntas verificados; zero perguntas com enunciado e quatro alternativas exactamente iguais.
- Validar integração Firebase run 48307265137: SUCCESS. Passaram instalação temporária dos emuladores, autenticação por telefone, Authentication Emulator e testes de regras Firestore.
- GitHub Pages build/deployment run 48307262816: SUCCESS.
- Auditoria semântica: 50 candidatos, 43 nos Exames 1–30 (abrangidos pelas decisões manuais) e 7 envolvendo Exames 31–51, fora da reserva. 142 imagens de sinais e 756 referências verificadas, sem cortes ou ausências.
- Etapa 4 validada para o lote até ao grupo 28. DADOS-086 permanece EM CURSO: 17 grupos corrigidos; 11 por corrigir ou justificar.


## DADOS-086 — correcção do grupo 23 (2026-12-10)

- A identificação canónica E14Q1 foi confirmada como sinal A59 — berma baixa à direita, no Regulamento de Sinais de Trânsito aprovado pelo Decreto n.º 51/2009.
- E27Q13 foi reformulada para avaliar a aplicação prática do aviso: manter trajectória segura dentro da faixa de rodagem e ajustar a velocidade às condições do troço. A explicação distingue a orientação de condução defensiva de uma prescrição legal expressa no sinal.
- Imagem original de E27Q13 preservada. Mapas E14 e E27, relatório de duplicações e reserva DADOS-086 actualizados.
- Dezoito grupos corrigidos; 10 permanecem por resolver/decidir: 5, 10, 16, 17, 18, 19, 20, 22, 24 e 25.
- A validação automática do novo conteúdo fica pendente do CI deste commit.


## DADOS-086 — correcção do grupo 17 (2026-12-10)

- E6Q17 foi reformulada para avaliar a protecção e sinalização do local do acidente antes do auxílio directo, com o objectivo de evitar um segundo acidente.
- E21Q23 e E27Q22 permanecem focadas na conduta perante feridos graves quando não se sabe prestar auxílio.
- Imagem original de E6Q17 preservada. Mapa E6, relatório de duplicações e reserva DADOS-086 actualizados.
- Estado da auditoria: 19 grupos corrigidos; 9 por resolver/decidir (5, 10, 16, 18, 19, 20, 22, 24 e 25).
- A validação automática aguarda o CI do lote.


## 2026-12-11 — DADOS-084 — Redistribuição global das 1.275 perguntas — CONCLUÍDA

- Implementação presente na `main`: `data/exames/distribuicao-global.js` é carregado por `index.html`; os 51 ficheiros originais mantêm-se como fontes canónicas.
- Testes automatizados `scripts/testar-distribuicao-global.js` ligados ao workflow `Validar exames`: 51 exames × 25 perguntas, 1.275 origens únicas, 25 perguntas por exame, quotas de imagens equilibradas, determinismo, objectos originais intactos e compatibilidade com tentativas antigas.
- CI de referência: run [47092488058](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47092488058) SUCCESS.
- Confirmação do proprietário: a versão apresentada na plataforma mostra a ordem global embaralhada, como pretendido; a ordem das perguntas dentro dos exames também está embaralhada. A confirmação visual complementa os testes de integridade e origem única.
- O antigo apontamento de Preview/sem merge estava desactualizado: o script está efectivamente integrado e carregado na `main`. DADOS-084 retirada das pendências.


## 2026-12-11 — GER-041 — Validação e índice automático do acompanhamento — CONCLUÍDA

- Criado `scripts/validar-acompanhamento.js` com testes positivos/negativos: verifica os documentos centrais, IDs duplicados nas pendências, estados ausentes, tarefas CONCLUÍDAS/SUPERADAS ainda pendentes, referências do plano sem registo e cobertura das oito fases entre plano activo e histórico. Detecta também subtarefas concluídas deixadas no plano activo.
- Criado `scripts/gerar-indice-acompanhamento.js`; o workflow `.github/workflows/validar-acompanhamento.yml` executa em cada push à `main`, valida os documentos e gera/publica automaticamente `docs/ACOMPANHAMENTO/INDICE-TAREFAS.md` quando o índice muda.
- O índice foi efectivamente gerado e confirmado no commit automático `168b39c0d02b7db8c495f2339e8f6933727fdf20`; apresenta as oito fases, tarefas abertas, estado e origem. A atribuição de fase é conservadora para não inventar relações.
- Testes positivos/negativos e validação documental: GitHub Actions run [48729416388](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48729416388) SUCCESS.
- Salvaguarda: o sistema não fecha tarefas nem transfere reservas automaticamente; o índice reflecte as fontes oficiais e a validação bloqueia incoerências. A conclusão de uma tarefa continua a exigir evidência e actualização explícita dos documentos de origem.


## DADOS-086 — correcção dos grupos 5, 10 e 16 (2026-12-11)

- **Grupo 5 — E3Q24/E22Q16/E30Q16:** E3Q24 mantém a hierarquia entre agente e sinais luminosos; E22Q16 avalia a aproximação prudente à intersecção regulada; E30Q16 avalia o cumprimento seguro de uma ordem de paragem. As três fotografias originais do agente na intersecção foram preservadas. As perguntas avaliam competências diferentes: hierarquia, aproximação segura e cumprimento da paragem.
- **Grupo 10 — E16Q2/E19Q11:** E16Q2 mantém a identificação do tráfego autorizado a avançar; E19Q11 avalia a conduta dos condutores que não receberam autorização, que devem aguardar a indicação dirigida ao seu sentido. A fotografia original foi preservada.
- **Grupo 16 — E22Q15/E27Q17:** E22Q15 mantém a avaliação do posicionamento do veículo do seu lado da linha; E27Q17 avalia a proibição de transpor a linha longitudinal contínua dupla para ultrapassar. A imagem original foi preservada.
- Os mapas dos Exames 3, 16, 19, 22, 27 e 30 foram actualizados. Não foram alteradas imagens. Os seis grupos restantes deste lote são 18, 19, 20, 22, 24 e 25. DADOS-086 continua EM CURSO até à sua resolução e validação integral.


## 2026-12-11 — DADOS-086 — Classificação manual de duplicações nos Exames 1–30 — CONCLUÍDA

- Foram reconciliados manualmente os candidatos semânticos dos Exames 1–30: 28 grupos de duplicação confirmada e 34 distinções/falsos positivos foram classificados; decisões e evidências permanecem no relatório de duplicações.
- Foram diferenciados os grupos 5, 10, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27 e 28 nos respectivos lotes; as perguntas substitutas receberam enunciado, quatro alternativas, chave correcta e explicação pedagógica coerentes. As perguntas canónicas foram preservadas.
- Nos seis grupos finais, foram alteradas E26Q16, E30Q4, E24Q6, E30Q24, E27Q15 e E20Q17, com fundamentação nos artigos 18.º, 60.º/61.º, 63.º, 55.º, 38.º e 89.º do Código da Estrada. Os mapas dos Exames 20, 24, 26, 27 e 30 foram actualizados.
- **Imagens:** seis imagens tinham sido removidas durante a diferenciação e as mesmas seis foram restauradas a pedido do proprietário. Contagem final: 6 removidas temporariamente, 6 restauradas, 0 remoções mantidas. A política editorial permite reutilizar uma imagem em duas ou três perguntas de exames diferentes, sem repetir a mesma imagem dentro de um exame; a imagem é ilustração e a resposta depende do enunciado e das alternativas.
- O par E17Q16/E25Q19, relativo ao gesto de operador de obras, permanece expressamente adiado para a etapa final DADOS-079 de sinais/imagens, conforme decisão anterior do proprietário. Não foi alterado nem usado para bloquear a conclusão da classificação manual dos restantes grupos.
- CI: Validar exames run [48779967374](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48779967374) SUCCESS; Validar integração Firebase run [48779967369](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48779967369) SUCCESS; Validar acompanhamento run [48779976044](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48779976044) SUCCESS; Pages build/deployment run [48779973486](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48779973486) SUCCESS.
- Reserva DADOS-086 retirada de data/exames/PENDENTE.md. A etapa de classificação manual fica CONCLUÍDA; a validação/integração final de sinais continua na tarefa DADOS-079.


## 2026-12-12 — GER-042 — Reconciliação documental das tarefas antigas (Fase 2, Tarefa 2.2) — CONCLUÍDA

- Reconciliados os estados das tarefas antigas dos Exames 1–30 com a `main`, os mapas, scripts carregados, evidências de CI e histórico. DADOS-010/011/012 e DADOS-022/023/024 foram reclassificadas para EM VALIDAÇÃO; DADOS-009/019/020/025/026/031 passaram a indicar explicitamente os bloqueios remanescentes. As demais tarefas DADOS abertas mantêm os estados e bloqueios específicos já registados.
- Notas antigas que afirmavam imagens não copiadas, exames não integrados ou bloqueio por imagens ausentes do Exame 16 foram marcadas como históricas/superadas nos itens reconciliados. A presença estrutural das imagens nunca foi confundida com confirmação visual.
- DADOS-034 e DADOS-039 permanecem EM VALIDAÇÃO; DADOS-079/080/082 continuam adiadas por decisão do proprietário. Nenhuma pergunta, resposta, explicação, imagem, sinal ou código funcional foi alterado nesta tarefa.
- `Validar acompanhamento` run [48950474794](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48950474794) SUCCESS; `Validar exames` run [48950126845](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48950126845) SUCCESS; `Validar integração Firebase` run [48950261603](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48950261603) SUCCESS. O índice automático foi publicado no commit `dae1c8f4`; a validação do acompanhamento confirma coerência entre plano, pendências e históricos.
- GER-042 retirada de `PENDENTE.md` e da Tarefa 2.2 do Plano Mestre; conclusão registada em `docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md`. As tarefas subjacentes em validação não foram encerradas.

## 2026-12-13 — Decisão do proprietário: aceitação das validações técnicas e visuais

- **GER-035 — CONCLUÍDA POR ACEITAÇÃO DO PROPRIETÁRIO:** rapidez, flexibilidade e consistência transversal aceites como válidas. A confirmação prática da leitura Firestore/acesso final e do comportamento/desempenho em dispositivo será feita pelo proprietário depois da compilação do APK; não permanece como bloqueio activo.
- **GER-023 — CONCLUÍDA POR ACEITAÇÃO DO PROPRIETÁRIO:** cache individual por UID e cache partilhada aceites como válidas. A alternância prática entre contas/dispositivos será verificada depois da compilação do APK; não permanece como bloqueio activo.
- **GER-037 — CONCLUÍDA POR ACEITAÇÃO DO PROPRIETÁRIO:** sincronização multi-dispositivo, isolamento por UID e integridade/idempotência dos resultados aceites como válidos. O teste prático entre dispositivos será feito depois da compilação do APK; não permanece como bloqueio activo.
- **FE-002 — CONCLUÍDA POR ACEITAÇÃO DO PROPRIETÁRIO:** resultado, revisão, disposição dos botões e semáforo aceites como válidos. A confirmação visual complementar será feita depois da compilação do APK; não permanece como bloqueio activo.
- **GER-012 — CONCLUÍDA POR ACEITAÇÃO DO PROPRIETÁRIO:** nomenclatura oficial ESTRADA-JB aceite como válida; eventual confirmação visual final será feita depois da compilação do APK.
- **GER-043 — CONCLUÍDA POR ACEITAÇÃO EXPRESSA DO PROPRIETÁRIO:** limpeza das marcas de água aceite como válida. Este registo reflecte a decisão do proprietário e não acrescenta uma alegação de auditoria independente dos ficheiros individuais.
- Estas aceitações substituem os estados anteriores EM VALIDAÇÃO/EM CURSO e as notas antigas que mantinham estas tarefas como bloqueios. A validação posterior no APK é uma verificação do proprietário, não uma pendência de implementação.
- **GER-047:** não foi encontrado um registo com este identificador nos documentos actuais da `main`; não foi criada uma descrição nem associada a outro identificador por suposição.
- GER-048 — CONCLUÍDA — Claude-GER048 (2026-12-14): relatório `docs/android/verificacao-pacote-google-play-2026-12-14.md` sobre os dois pacotes «ESTRADA-JB - Google Play package» enviados pelo dono. Os pacotes trazem a chave de assinatura (`signing.keystore`) e as palavras-passe, por isso **não foram publicados** (repositório público; `.gitignore` já bloqueia keystores, AAB e APK do Android); só se publicaram dados verificáveis sem segredos. Principais achados: o pacote assinado usa o identificador `app.vercel.plataforma_exames_conducao.twa` e o sem assinatura usa `mz.estradajb.app` (o do plano); o `assetlinks.json` não existe no repositório, embora o `vercel.json` o sirva; com Play App Signing a impressão digital certa é a da Google. Decisões pendentes do dono: identificador definitivo, novo pacote assinado e guarda da chave fora do repositório.

- QUIZ-SINAIS-ETAPA-2 — CONCLUÍDA — ChatGPT (2026-12-17): integrada a funcionalidade Quiz de Sinais no item «Pendente» da navegação inferior da plataforma ESTRADA-JB (rota `#/quiz-sinais`), sem criar aplicação/APK separado. A interface carrega o banco corrigido com 417 perguntas/9 categorias e as imagens originais; implementados selector de categoria, temporizador desligado/30 s por pergunta, perguntas e quatro alternativas, feedback, avanço, pontuação, resultado, repetição e retorno. Motor/estilos/banco adicionados ao shell offline do Service Worker (cache v5-20261217). Testes dedicados e validação geral/cache aprovados; deployment Vercel Production READY no commit `d35c604d1b36dcc34dbcad87147cbb563b5947a7`.
- Nota de publicação QUIZ-SINAIS: a integração principal está Production READY no deployment `dpl_ADHzPTffe5GvAcZSRDSXX9NYEQuU` (commit `d35c604d1b36dcc34dbcad87147cbb563b5947a7`). A melhoria de fallback offline do banco foi adicionada posteriormente à `main` no commit `42a246c474a740c0c8464915bef7804501888b3f` e validada pelo run `49981299305`; a tentativa de redeploy foi recusada pela API Vercel (HTTP 402, limite gratuito de 100 deployments/dia; retry após 24 h).

- **GER-049 — CONCLUÍDA (17/12/2026):** corrigido falso positivo do validador de acompanhamento que confundia etapas concluídas por aceitação do proprietário com etapas integralmente encerradas, mesmo quando a validação prática estava explicitamente adiada. O teste `scripts/testar-acompanhamento.js` passou a cobrir este cenário e continua a rejeitar tarefas realmente concluídas mantidas no plano activo. O workflow `Validar acompanhamento` run [49984895003](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49984895003) terminou SUCCESS no commit `89f85c1`. A falha subsequente do workflow Firebase foi diagnosticada: a versão actual do Firebase CLI Emulator Suite exige JDK 25 ou superior, enquanto o workflow instalava JDK 21. Actualizado `.github/workflows/validar-firebase.yml` para Java 25; `Validar integração Firebase` run [49985263383](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/49985263383) terminou SUCCESS, incluindo Authentication e Firestore Emulator. Commits de implementação: `a6ec0918`, `89f85c1e` e `30f1b3e8`.
- **FE-010 — melhoria da apresentação de abertura (17/12/2026):** reorganizado o splash web para fundo preto, ícone compacto centrado e assinatura BORJA/Technology & Innovation imediatamente abaixo, em vez de manter a assinatura presa à margem inferior. Manifesto e cor do tema alinhados com preto; auditoria estática reforçada para verificar fundo, dimensão e posicionamento. Nota técnica: o primeiro ecrã nativo do Android/TWA, que pode mostrar o ícone grande antes de carregar a página, é controlado pelo pacote APK e pelo sistema Android; a alteração web não consegue removê-lo. Para eliminar também esse ecrã nativo será necessário ajustar e gerar uma nova versão do APK.


## 2026-12-18 — PUB-001 — Remoção da integração Google AdSense — CONCLUÍDA

- Por decisão do proprietário, removidos do `index.html` o carregador Google AdSense, de `app.js` os blocos/rotinas `adsbygoogle` e os respectivos pontos de activação, e de `styles.css` os estilos exclusivos desses blocos.
- Removido `public/ads.txt`, que continha o identificador do publisher AdSense. As capturas e notas históricas da configuração anterior foram preservadas como arquivo documental, sem integração activa.


## 2026-12-19 — FE — Remover filete castanho-dourado do aviso de instalação — CONCLUÍDA

- A pedido do proprietário, removido apenas o filete castanho-dourado de 3 px no topo do cartão «Prepara-te para o exame». Mantidos o fundo marfim, o contorno claro, cantos arredondados, ícone, textos, botão azul-marinho, dimensões e comportamento.
- Ficheiro: `public/install-prompt.css`. A alteração é aplicada à versão web e à aplicação instalada que acompanha automaticamente a versão web.



- Com base nas duas capturas do proprietário (commit `a11692b`), implementadas duas posições na página Planos: 728×90 px antes do primeiro cartão e 350×220 px depois da nota dos preços, antes do rodapé.
- Removido o antigo slot entre cartões; inventário Definições e testes estruturais actualizados para 14 posições.
- Adicionada proporção responsiva 350×220 e versão de cache `v16-20261220-planos-ad-placements`.
- Mantida a política de elegibilidade existente: posições de Planos herdam a elegibilidade da antiga posição da página (Free); Mensal Completo continua sem anúncios. Sem activação de criativos ou IDs de zona reais.
- **Pendente:** execução de testes/workflows, conclusão do deployment e confirmação visual no telemóvel/computador.


## 2026-12-20 — GER-048 — Etapa 0: Auditoria de dados e arquitectura — CONCLUÍDA

- Documentado o mapa observado das colecções `users`, `subscriptions`, `payment_transactions` e `exam_attempts`, incluindo campos, identificadores e formatos de data.
- Registados os estados de pagamento e subscrição, validação HMAC, idempotência e fronteiras dos endpoints existentes.
- Referência: `docs/admin/PAINEL-ADMINISTRACAO.md`, secção 12.
- A conclusão refere-se à auditoria do código e documentação do modelo conhecido; não declara verificada a cobertura dos documentos Firestore reais nem a liquidação financeira.



## 2026-12-20 — GER-048 — Entrada ADM; JJB e interface inicial — IMPLEMENTADAS NO CÓDIGO

- A entrada discreta «ADM; JJB» foi ligada ao ecrã normal de login e reutiliza o mesmo botão «Continuar com Google»/Firebase Authentication, sem criar uma palavra-passe administrativa paralela.
- Após autenticação, o painel pede os dados aos endpoints administrativos protegidos e apresenta métricas financeiras e módulos read-only.
- A autorização continua a depender de `ADMIN_OWNER_UID` configurada no ambiente de produção; sem ela, o servidor recusa o acesso. Não foi inserido qualquer identificador ou segredo no frontend.
- Testes estáticos do fluxo administrativo foram acrescentados ao teste de autorização.
- **Não declarar publicado nem pronto para acesso real:** falta configurar a variável, confirmar CI e deployment e validar no dispositivo e com dados reais.


## 2026-12-20 — GER-048 — Auditoria e correcção da origem financeira — IMPLEMENTAÇÃO PARCIAL

- Consultada a documentação oficial ePay: a API disponibiliza `fee` e `net_amount` por pagamento, `GET /v1/payments/{id}`, listagem paginada `GET /v1/payments` e saldo `GET /v1/balance`.
- Corrigido `lib/admin-metrics.js`: removeu-se o cálculo automático de 8%/92%. As métricas passam a somar apenas taxas e líquidos reais já guardados por transacção e indicam quantos registos têm dados completos.
- Corrigido `lib/epay.js`: callbacks/consultas ePay guardam `fee` e `net_amount` como `providerFee` e `providerNetAmount`, com origem e data de sincronização.
- Corrigidos `api/admin/overview.js` e `api/admin/list.js` para apresentar os valores e o estado de reconciliação, sem estimativas.
- Testes de métricas actualizados para garantir que dados ausentes não geram valores estimados.
- Commits: `85de8f8`, `9a0cde2`, `331591a`, `73278fc`, `ae7e966`.
- **Pendente:** executar/confirmar testes CI, implementar consulta de saldo e sincronização paginada dos pagamentos ePay, actualizar interface completa e validar deployment. O deployment do commit `ae7e966` foi observado como QUEUED; não declarar publicado.


## 2026-12-20 — GER-048 — Separação do login administrativo e remoção do módulo Exames — IMPLEMENTADA NO CÓDIGO

- O botão «ADM; JJB» abre uma página própria de autenticação administrativa, com campo Gmail/email ou número de telefone, palavra-passe e botão «Continuar com Google».
- A página administrativa não oferece criação de conta e mantém ligação para voltar ao login normal.
- A rota normal `#/entrar` não activa o modo administrativo. O painel só é solicitado a partir da rota ADM; JJB e continua protegido pelo servidor com `ADMIN_OWNER_UID`.
- Removida a opção «Exames» da navegação e as métricas de tentativas do painel. Mantidas Visão geral, Utilizadores, Assinaturas e Pagamentos.
- Ficheiro: `app.js`. Commit: `b90400f`.
- Validação de interface e autenticação real ainda pendente; não declarar deployment concluído.


## 2026-12-20 — GER-048 — Gráficos de linhas de crescimento — IMPLEMENTADOS NO CÓDIGO
- Criado `api/admin/analytics.js`, protegido pela autorização administrativa server-side, para agregar séries reais de registos de utilizadores, inícios de subscrição, pagamentos confirmados e receita bruta.
- `app.js` apresenta gráficos de linhas com tendência e comparação percentual com o período anterior; os pontos são calculados a partir dos registos reais e a secção omite gráficos sem dados.
- A apresentação financeira deixou de usar os rótulos antigos de comissão calculada a 8% e líquido a 92%; taxa ePay e líquido só são mostrados quando os campos reais estão disponíveis.
- `styles.css` recebeu estilos responsivos para os gráficos.
- Limitações: subscrições usam `startsAt` do documento actual e não contam renovações históricas separadamente; taxas/líquidos antigos sem dados ePay permanecem por reconciliar.
- Commits: `8071b5e` (API), `456b072` (interface), `3cd2668` (estilos).
- Testes, índices Firestore e deployment ainda não confirmados.



## 2026-12-20 — GER-048 — Pesquisa, filtros e detalhe nos módulos — IMPLEMENTADOS NO CÓDIGO

- A API administrativa de listagem recebeu pesquisa textual limitada, filtros por estado/plano/datas, consulta individual por ID e paginação por cursor.
- A interface dos módulos Utilizadores, Assinaturas e Pagamentos recebeu filtros, colunas específicas, detalhes expansíveis e navegação de páginas.
- Adicionados estilos responsivos e verificação de sintaxe de `app.js` ao workflow Firebase.
- A pesquisa percorre até 5.000 documentos por pedido; ao atingir o limite, pede refinamento dos filtros. A consulta é read-only e usa a projecção administrativa, não o documento completo.
- **Não concluído:** validação CI e em produção, verificação dos índices Firestore, teste real dos filtros/paginação e conclusão das restantes secções do painel.


## 2026-12-20 — GER-048 — Relatórios operacionais — IMPLEMENTAÇÃO INICIAL

- Adicionada a opção «Relatórios» ao painel administrativo.
- A secção apresenta contagens operacionais consultadas no endpoint protegido de visão geral, respeitando o período seleccionado e omitindo novos registos quando não existem.


## 2026-12-20 — GER-048 — Consolidação da primeira fase (implementação e testes parciais)

- Reforçado o isolamento do login: o acesso ADM força o modo login (não registo) e o regresso a `#/entrar` desactiva o modo administrativo.
- Acrescentado período personalizado (24h, 7, 15, 30 dias ou datas escolhidas) e exportação CSV dos indicadores operacionais, sem dados pessoais e com protecção contra fórmulas.
- A API de listagem preserva valores financeiros iguais a zero e mantém a projecção reduzida/read-only.
- Actualizados os testes de autorização/interface e criado `scripts/testar-admin-list.js` para paginação, pesquisa, detalhe, limites e recusa de acesso.
- No workflow Firebase run 3376, os passos de sintaxe e os testes de autorização administrativa, métricas e listagem terminaram com sucesso. A instalação dos emuladores e os testes de integração Firebase ainda estavam em curso na última consulta; não marcar o workflow completo como aprovado.
- A validação «Consistência do plano e das tarefas» run 1170 terminou com sucesso.
- A Vercel não criou deployment para o commit verificado; o status de commit continua a indicar limite de builds. A publicação e validação visual em produção permanecem pendentes.


## 2026-12-20 — GER-048 — Ampliação dos testes por módulo e validação CI parcial

- O teste `scripts/testar-admin-list.js` cobre agora também detalhe de assinatura e pagamento, incluindo taxa ePay igual a zero e valor líquido, além de pesquisa, paginação, limite e recusa de acesso.
- No workflow Firebase run 3379, a sintaxe e os testes de autorização, métricas e listagem terminaram com sucesso. A instalação do Emulator Suite ainda estava em curso na última consulta; os testes de autenticação por telefone e emuladores ainda não tinham começado.
- A validação de acompanhamento run 1173 foi iniciada para o commit de teste; resultado final ainda não confirmado.
- A Vercel continua sem deployment associado ao commit verificado, com status de build rate limit. Não foi feita validação visual da nova versão em produção.


## 2026-12-25 — GER-048 — Refinamento visual dos dashboards ePay e AdCash — IMPLEMENTADO NO CÓDIGO

- Aplicada uma camada visual específica aos módulos ePay · Recebimentos e AdCash · Publicidade, inspirada nas metodologias Hallmark (direcção e hierarquia) e Unslop (remoção de padrões genéricos e acabamento).
- ePay usa uma identidade financeira azul-marinho; AdCash usa uma identidade verde discreta. Ambos recebem hierarquia tipográfica, cartões de métricas mais limpos, filtros, tabelas e controlos responsivos, estados de foco e respeito por redução de movimento.
- A alteração é exclusivamente de apresentação: não modifica API, cálculos, dados, credenciais, permissões, sincronização nem contratos financeiros. Não inventa indicadores ou valores.
- Ficheiros: `admin-finance-design.css` (novo) e `index.html` (carregamento do CSS). Commits: `5182816` e `a7d8247`.
- Ainda por confirmar: execução de CI, deployment Render LIVE e revisão visual/funcional autenticada dos dois módulos com dados reais. A implementação visual no código não significa que os dados dos fornecedores estejam resolvidos.


## 2026-12-25 — GER-048 / FIN-008 — foco financeiro e actualização dos dados
- Aplicada a decisão do proprietário de manter o dashboard AdCash exactamente como está e alterar apenas a visão geral do administrador e os módulos ePay/Receitas.
- A visão geral foi reduzida a receita bruta, taxas ePay reais, recebimento líquido, pagamentos confirmados, receita por plano e ano, e valores de saldo ePay disponível/em maturação/em trânsito quando existentes.
- Os módulos financeiros passaram a permitir «Este ano», «Ano anterior» e «Todo o histórico». A agregação anual usa `paidAt`, deduplica por referência/ID e não estima taxas ou líquido em falta.
- O botão «Actualizar dados» executa a sincronização paginada ePay, actualiza os registos correspondentes e o snapshot de saldo, e só apresenta sucesso depois de a operação terminar. A visão geral e o dashboard de receitas recebem o mesmo fluxo; ePay mantém o seu botão de sincronização com o rótulo alinhado.
- O dashboard geral deixou de mostrar indicadores operacionais de utilizadores/exames/assinaturas e os gráficos gerais passaram a privilegiar pagamentos e receita. A tabela ePay foi simplificada para dados de movimentação monetária.
- Ficheiros: `app.js`, `lib/admin-metrics.js`, `lib/admin-subscription-finance.js` e testes associados. O código do ramo AdCash foi preservado; a validação de regressão desse módulo continua obrigatória.
- Estado: alterações gravadas na `main` e publicadas no Render LIVE no commit `bfa7fd8` (deployment `dep-dcn2f1uu5ums73eveml0`). Workflow Firebase run `51754438739` SUCCESS, incluindo todos os testes financeiros/ePay/AdCash e emuladores; acompanhamento run `51754438683` SUCCESS. Falta testar a actualização com sessão proprietária e dados ePay reais. A lista de variáveis directas do backend não mostra `EPAY_SECRET_KEY`; grupos de ambiente não são incluídos nessa listagem, por isso a presença da chave ainda precisa de confirmação no Render.


## 2026-12-25 — FE-017 — refinamento do banner promocional e diamante
- Criado `public/upgrade-banner.css` e carregado pelo `index.html`.
- Banner promocional refinado com identidade azul-marinho/dourado, melhor hierarquia tipográfica, botão de acção destacado, fecho acessível, adaptação a ecrãs móveis e respeito por `prefers-reduced-motion`.
- O diamante passou do glifo simples para uma gema facetada em CSS, com brilho subtil. A recomendação contextual dos planos e o comportamento de fecho por plano foram preservados.
- Preços, duração, benefícios, permissões, checkout e regras de subscrição não foram alterados. Não foram feitas alterações ao dashboard AdCash.
- O teste `scripts/testar-fluxo.js` recebeu um DOM simulado mínimo e verificações do novo CSS. A primeira execução revelou ausência de `document.createElement` no mock; o mock foi corrigido e a repetição confirmou o passo «Testar fluxo completo dos exames» como SUCCESS.
- Estado na última verificação: deployment do commit de código `458ad57` em build; workflows gerais ainda em execução. A validação visual autenticada permanece pendente.


## 2026-12-28 — FE-018 — transição de navegação discreta e memória central — REGISTO CONSOLIDADO

- O proprietário pediu uma memória persistente no próprio GitHub que permita a qualquer sessão saber o que o projecto é, o que foi decidido, o que já foi feito, o que está em curso e o que falta, sem depender do histórico da conversa.
- Criado `docs/MEMORIA-PROJETO.md` como memória central de continuidade. Reúne objectivo, regras de trabalho, decisões de produto, exames/Quiz, autenticação, ePay, afiliados, administração, banners, AdCash, Render, trabalho recente FE-018, limites de validação e mapa dos documentos especializados.
- Actualizado `INSTRUCOES.md` para obrigar todas as sessões a ler e manter a memória central. A memória não substitui os registos detalhados: `PENDENTE.md` continua a indicar o que falta, `HISTORICO.md` o que foi feito, `REGRAS.md` as decisões de negócio e `docs/ESTADO-ATUAL.md` o estado técnico/operacional.
- A transição FE-018 mantém a rota de destino imediata, sem atraso, barra de progresso ou estado de espera, com fade discreto de 140 ms após renderização e respeito por `prefers-reduced-motion`. Implementação: `19cd218e35931cbfda4f07799717edf6b3051e8e`; teste: `cd4bd45dd61f17c6807b014e873c3f897539b6c1`.
- Publicação Render confirmada na verificação anterior: deployment `dep-dcp6mi02206s73bmlhsg`, commit `cb76ebfc77c19c9928f84a78cbb969f9cd1c5c62`, estado LIVE. Isto confirma publicação, não a validação visual final nem a entrega efectiva de anúncios AdCash.
- Este registo é uma consolidação documental. Não declara concluídas as tarefas que permanecem em `PENDENTE.md`, nem substitui a verificação actual de CI/Render.
- Commits desta consolidação: memória central `a0ea5519b6e509f8e50cdfe5c6b6afdd74c1e511`; instruções de continuidade `b1710e0a852a0077ac27e391043abac5e310b5fc`.


## 2026-12-28 — Memória contínua — fotografia geral, pendências e critérios de conclusão

- O proprietário determinou que a memória deve reflectir sempre o estado actual geral do projecto, o que falta para terminar e lançar, fases, dependências, testes e publicação — não apenas guardar decisões históricas.
- Actualizados `docs/MEMORIA-PROJETO.md` e `docs/ESTADO-ATUAL.md` com fotografia datada de 28/12/2026: índice automático com 38 tarefas pendentes; fases activas/concluídas; áreas por terminar; critérios finais de conclusão; Render frontend e backend LIVE no commit `8757db8`; `Validar acompanhamento` SUCCESS e `Validar integração Firebase` ainda IN_PROGRESS na consulta.
- Actualizado `INSTRUCOES.md` para obrigar todas as sessões a verificar o estado no início e no fim, com data/hora, pendências, evidências, CI e Render. Actualizado `PENDENTE.md` para alinhar FE-018 com os deployments Render verificados.
- A fotografia é explicitamente datada e não deve ser apresentada como estado em tempo real. A próxima sessão deve consultar novamente as fontes oficiais e actualizar o snapshot se necessário.
- Commits: memória `81e4174a0bab228cf6c77e6dbff85b32a56232fc`; estado actual `d1fb960b6c56c2e7e4982c65c54f87f1e17f85eb`; instruções `7a03f153987bed7dac53777194b03b27bc0bc1ae`; pendências `b6701e53d16a1ab2347411a3007b73decf8d2f69`.

## 2026-12-28 — Reorganização da sequência geral de encerramento — 5 frentes

- A lista geral foi reorganizada em cinco frentes executivas: (1) arquitectura/Central Financeira; (2) administração, ePay e afiliados; (3) publicidade e navegação; (4) Definições/Ajuda/Planos e documentação legal; (5) Android e validação final.
- Exames e Quiz de Sinais deixam de figurar como frente geral de pendências. O conteúdo dos 51 exames e as 417 perguntas do Quiz têm trabalho substancial concluído e validações automatizadas documentadas. Registos específicos podem conservar verificações residuais, mas ficam no acompanhamento especializado e não são tratados como bloqueio geral.
- A reorganização não marca como concluídas integrações externas, validações autenticadas, entrega de anúncios reais, revisão jurídica ou acções que dependem do proprietário.
- Documentos alinhados: `PENDENTE.md` e `docs/ESTADO-ATUAL.md`.


## 2026-12-28 — GER-039 / GER-049 — preparação Android alinhada com Render

- Auditoria encontrou o guia PWABuilder ainda a apontar para o domínio Vercel e um `assetlinks.json` com Package ID antigo (`app.vercel.plataforma_exames_conducao.twa`) e SHA-256 correspondente. O pacote aprovado no projecto é `mz.estradajb.app`; a impressão digital antiga não pode ser reutilizada.
- Actualizado `docs/android/GUIA-GERAR-APK.md` para usar `https://estrada-jb.onrender.com`, manter o Package ID aprovado e reforçar a protecção da keystore. O teste do APK não deve executar pagamentos reais.
- Neutralizado `public/well-known/assetlinks.json` para `[]` até receber a SHA-256 do certificado do APK definitivo. O Render já possui rewrite para publicar o caminho `/.well-known/assetlinks.json`.
- Actualizados os registos GER-039/GER-049 e a estratégia Android para distinguir os dados históricos Vercel da configuração operacional actual.
- Pendente do proprietário: gerar/assinar APK com Package ID `mz.estradajb.app`, fornecer apenas a SHA-256 pública e testar instalação no Android. A equipa poderá então gerar/publicar o assetlinks e validar o endpoint.

## 2026-12-28 — GER-052 — AdCash sem bloquear o arranque
- A etiqueta da biblioteca no `<head>` passou de `defer` para `async`; `adcash.js` aguarda a etiqueta pendente em vez de a remover e pedir outra vez.
- Testes `testar-adcash-placements` e `testar-transicao-navegacao` OK. `testar-fluxo` já falhava antes desta alteração (`app.setAttribute` em falta no DOM simulado).

## 2026-12-29 — GER-053 — AdCash removido das páginas públicas
- Retirados biblioteca, zonas, anúncios das Definições e página de teste. `public/ads/espacos.js` mantém cinco espaços vazios e as Definições um de 300×250.

## 2026-12-29 — FE-019 — separar anúncio intermédio da grelha do catálogo — CONCLUÍDA
- Confirmado que `app.js` fecha a grelha após o Exame 24, apresenta o espaço intermédio fora da grelha e abre uma nova grelha para os Exames 25–51; a regra de acesso aos exames não foi alterada.
- Mantida a classe responsiva `.catalogo-anuncio-intervalo` já existente em `styles.css`.
- O teste `scripts/testar-espacos-reservados.js` passou a verificar a posição depois do Exame 24, a separação da grelha e o alinhamento CSS; o passo «Testar espaços reservados» no workflow Firebase run [52471705277](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/52471705277) terminou SUCCESS.
- Frontend Render publicou o commit de teste `0eda7d27225e85d738cb6d874a8e6f386b6ebf8b` no deployment `dep-dcpltpqlj4ac73e0js6g`, estado LIVE.
- O workflow Firebase global ainda estava em execução na consulta; a conclusão do teste específico e a publicação Render foram confirmadas separadamente. Não foram efectuados testes financeiros nem alterações a fornecedores.

## 2027-01-01 — GER-056 — HilltopAds como segunda rede publicitária
- Por decisão explícita do proprietário, iniciada a integração da HilltopAds sem substituir a AdCash.
- Criada a posição dedicada `catalogo-hilltop-300x250` no final do Catálogo, com as mesmas regras de elegibilidade da posição inferior existente; o conteúdo AdCash permanece separado.
- A etiqueta MultiTag Banner 300×250 fornecida pelo proprietário foi isolada em `public/ads/hilltopads.js`, montada pela coordenação SPA e carregada uma vez por contentor.
- Commits: `e0e0111a8ac5d29cb487158cf4e087c12043e11a`, `48e4dfc9ebcd70dab43111e1aa95cf242824dc88`, `06e1e83782876589aa40241d3ec129ee123d5c7e`, `6d8f4700bafd858604d248117ab69dad9921e2b7`.
- Estado honesto: integração em código; deployment Render, criativo visível, impressões e receita ainda não confirmados.

