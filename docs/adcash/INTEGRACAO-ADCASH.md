# Dossier de integração AdCash — ESTRADA-JB

> **Objectivo:** servir de ponto único de continuidade para qualquer sessão que vá configurar, integrar, diagnosticar ou validar anúncios AdCash na ESTRADA-JB. Ler este documento antes de alterar publicidade. A fonte de código é a branch `main`; não criar branches nem PRs.

**Estado geral actualizado em 28/12/2026:** cinco zonas Display e uma zona Video Slider estão identificadas no código. **A entrega de anúncios reais continua NÃO CONFIRMADA**: o proprietário reporta que os espaços continuam sem publicidade visível. Não confundir zona criada, código publicado, chamada executada, impressão registada e criativo visível — são estados diferentes.

## 1. Conta, website e publicação

| Campo | Valor conhecido | Observação |
|---|---|---|
| Provedor | AdCash | Provedor publicitário escolhido. Não integrar AdSense nem AdMob. |
| Website no painel AdCash | `https://estrada-jb.onrender.com` | Confirmar que continua associado à conta correcta. |
| Website ID mostrado no painel mais recente | `1682520` | Houve registo antigo com ID `1680922`; prevalece a confirmação visual mais recente, mas voltar a confirmar no painel antes de qualquer alteração. |
| Saldo visto no painel | `0.09 USD` | Valor observado, não garantia de campanha ou preenchimento. |
| Serviço de publicação | Render Static Site `estrada-jb` | URL pública acima. |
| Último deployment conhecido | commit `7029d6e03d1106161e2c32b99f69e153a055b0a8`, estado Live | Deployment confirmado em 27/12/2026. Confirmar novamente antes de novas alterações. |

**Não guardar neste dossier:** palavras-passe, tokens, cookies, chaves privadas, credenciais de conta ou valores secretos de ambiente. Os IDs de zona e as etiquetas públicas de integração não são credenciais.

## 2. Zonas Display oficiais e etiquetas fornecidas pelo proprietário

As etiquetas Display abaixo foram copiadas dos códigos Standard gerados pelo painel AdCash e enviados pelo proprietário. As zonas de Sinais e Código substituem as antigas zonas 728×90; o painel confirmou a eliminação da zona `12605662` e a lista actualizada mostra apenas as novas zonas `12607682` e `12607690` para essas posições. Todas usam a mesma biblioteca: as cinco zonas Display executam `aclib.runBanner`, enquanto a sexta zona, Video Slider, executa `aclib.runVideoSlider`. O painel instrui carregar a biblioteca no `<head>`, tão alto quanto possível; se já estiver carregada, não a duplicar. O criativo Display é injectado no elemento pai do script que chama `runBanner`.

| Posição funcional | Zone ID | Formato | Variável de ambiente no build |
|---|---:|---:|---|
| Sinais de Trânsito — cabeçalho | `12607682` | 468×60 | `VITE_ADCASH_ZONE_SINAIS_TRANSITO_468X60` |
| Código da Estrada — cabeçalho | `12607690` | 468×60 | `VITE_ADCASH_ZONE_CODIGO_ESTRADA_468X60` |
| Quiz de Sinais — abaixo da configuração | `12605690` | 336×280 | `VITE_ADCASH_ZONE_QUIZ_CONFIGURACAO_336X280` |
| Catálogo de Exames — posição inferior | `12605718` | 336×280 | `VITE_ADCASH_ZONE_CATALOGO_INFERIOR_336X280` |
| Catálogo de Exames — entre Exames 25 e 26 | `12606070` | 300×100 | `VITE_ADCASH_ZONE_CATALOGO_MEIO_300X100` |
| Planos — última posição abaixo de todos os cartões/conteúdos | `12606110` | Video Slider | `VITE_ADCASH_ZONE_PLANOS_VIDEO_SLIDER` |

### Etiquetas Standard exactas

O painel forneceu a estrutura seguinte para cada zona. Os IDs são os únicos elementos variáveis:

**Sinais de Trânsito — 12607682**
```html
<script id="aclib" type="text/javascript" src="//acscdn.com/script/aclib.js"></script>
<div>
  <script type="text/javascript">
    aclib.runBanner({
      zoneId: '12607682',
    });
  </script>
</div>
```

**Código da Estrada — 12607690**
```html
<script id="aclib" type="text/javascript" src="//acscdn.com/script/aclib.js"></script>
<div>
  <script type="text/javascript">
    aclib.runBanner({
      zoneId: '12607690',
    });
  </script>
</div>
```

**Quiz de Sinais — 12605690**
```html
<script id="aclib" type="text/javascript" src="//acscdn.com/script/aclib.js"></script>
<div>
  <script type="text/javascript">
    aclib.runBanner({
      zoneId: '12605690',
    });
  </script>
</div>
```

**Catálogo de Exames — 12605718**
```html
<script id="aclib" type="text/javascript" src="//acscdn.com/script/aclib.js"></script>
<div>
  <script type="text/javascript">
    aclib.runBanner({
      zoneId: '12605718',
    });
  </script>
</div>
```



**Planos — Video Slider 12606110**
```html
<script type="text/javascript">
  aclib.runVideoSlider({ zoneId: '12606110' });
</script>
```

**Catálogo de Exames — 12606070**
```html
<script id="aclib" type="text/javascript" src="//acscdn.com/script/aclib.js"></script>
<div>
  <script type="text/javascript">
    aclib.runBanner({
      zoneId: '12606070',
    });
  </script>
</div>
```

**Importante para a implementação SPA:** não copiar várias vezes a etiqueta da biblioteca. A aplicação carrega `aclib.js` uma vez e executa a chamada oficial no script filho do contentor correspondente: `aclib.runBanner({ zoneId })` para Display e `aclib.runVideoSlider({ zoneId })` apenas na última posição da página Planos. Não usar `renderIn`, que não consta das etiquetas oficiais enviadas.

## 3. Mapa das posições publicitárias da plataforma

O inventário persistente completo está em [INVENTARIO-E-RESERVA-DOS-ESPACOS-PUBLICITARIOS.md](../publicidade/INVENTARIO-E-RESERVA-DOS-ESPACOS-PUBLICITARIOS.md). Resumo do mapa actual em `public/ads/adcash.js`:

| ID interno do contentor | Página / localização | Tamanho | Zona associada actualmente |
|---|---|---:|---|
| `catalogo-superior` | Catálogo, depois da introdução | 728×90 | `catalogTop` |
| `quiz-sinais-superior` | Quiz de Sinais, antes do cabeçalho | 728×90 | `quizSigns` |
| `catalogo-entre-exames` | Catálogo, entre Exames 25 e 26 | 300×100 | `catalogMiddle300x100` — zona 12606070 |
| `catalogo-inferior` | Catálogo, posição inferior depois da grelha | 336×280 | `catalogBottom336` — zona 12605718 |
| `planos-superior` | Planos, acima dos cartões | 728×90 | Sem zona |
| `planos-entre-semanal-mensal` | Planos, entre Semanal Completo e Mensal Básico | 728×90 | Sem zona |
| `planos-inferior` | Planos, última posição depois de todos os cartões/conteúdos | Video Slider (dimensão gerida pela AdCash) | `plansVideoSlider` — zona 12606110 |
| `resultado-exame-inferior` | Resultado do exame, depois das acções | 300×250 | Sem zona |
| `revisao-exame-superior` | Revisão, antes das perguntas | 300×250 | Sem zona |
| `revisao-entre-perguntas` | Revisão, depois da pergunta 12 | 300×250 | Sem zona |
| `revisao-exame-inferior` | Revisão, depois das perguntas | 300×250 | Sem zona |
| `codigo-estrada-cabecalho` | Código da Estrada, abaixo da barra de documento | 468×60 | `roadCodeHeader` — zona 12607690 |
| `sinais-transito-cabecalho` | Sinais de Trânsito, abaixo da barra de documento | 468×60 | `trafficSignsHeader` — zona 12607682 |
| `quiz-configuracao-inferior` | Quiz de Sinais, abaixo da configuração | 336×280 | `quizConfig336` — zona 12605690 |
| `quiz-resultado-inferior` | Quiz de Sinais, depois do resultado | 250×250 | `quizBottom250` — sem zona confirmada |

**Não confundir formatos:** as cinco zonas Display activas/configuradas têm dimensões 728×90, 336×280 e 300×100. A posição central do Catálogo foi actualizada para 300×100 por indicação do proprietário e mantém-se entre Exames 25 e 26. As outras reservas de 250×250, 300×250 e 350×220 permanecem inalteradas.

## 4. Ficheiros e fluxo de configuração

| Caminho | Responsabilidade |
|---|---|
| `public/ads/adcash.js` | Mapa das 15 posições, dimensões, elegibilidade por plano, carregamento único da biblioteca e execução dos formatos Display e Video Slider. |
| `public/ads/adcash.css` | Estilo e comportamento dos contentores publicitários. |
| `scripts/build-api-config.js` | Lê variáveis `VITE_*` e gera `public/api-config.js` com `window.ESTRADA_ADS_CONFIG`. |
| `public/api-config.js` | Ficheiro gerado no build; não editar manualmente como fonte de configuração. |
| `index.html` | Carrega CSS AdCash, `public/api-config.js` e `public/ads/adcash.js`. |
| `app.js` | Insere/monta posições do Catálogo e outros fluxos da aplicação. |
| `public/quiz-sinais.js` | Insere/monta posições no Quiz de Sinais. |
| `scripts/testar-adcash-placements.js` | Testes automatizados do mapa, planos, dimensões, etiquetas Display e slot Video Slider. |
| `docs/publicidade/INVENTARIO-E-RESERVA-DOS-ESPACOS-PUBLICITARIOS.md` | Inventário persistente de todas as posições. |

### Variáveis de ambiente necessárias

- `VITE_ADS_ENABLED=true` — activa a criação de contentores.
- `VITE_ADCASH_ZONE_SINAIS_TRANSITO_468X60=12607682`
- `VITE_ADCASH_ZONE_CODIGO_ESTRADA_468X60=12607690`
- `VITE_ADCASH_ZONE_QUIZ_CONFIGURACAO_336X280=12605690`
- `VITE_ADCASH_ZONE_CATALOGO_INFERIOR_336X280=12605718`
- `VITE_ADCASH_ZONE_CATALOGO_MEIO_300X100=12606070`
- `VITE_ADCASH_ZONE_PLANOS_VIDEO_SLIDER=12606110`

Também existem variáveis antigas/reservadas, como `VITE_ADCASH_ZONE_CATALOGO_728X90`, `VITE_ADCASH_ZONE_CATALOGO`, `VITE_ADCASH_ZONE_QUIZ_SINAIS`, `VITE_ADCASH_ZONE_QUIZ_INFERIOR_250X250` e `VITE_ADCASH_ZONE_QUIZ_IN_PAGE_PUSH`. Não lhes atribuir IDs por suposição. Confirmar a correspondência no painel e no inventário antes de as activar.

**Bloqueio actual:** o código de `scripts/build-api-config.js` mostra que as quatro zonas só ficam disponíveis no browser se as variáveis correspondentes estiverem definidas no ambiente de build e `VITE_ADS_ENABLED` estiver activo. A listagem de nomes de variáveis no Render não revela os valores. Até à data deste dossier, os valores efectivos do ambiente Render não foram confirmados nesta sessão. Verificar no Render, sem copiar segredos para o GitHub.

## 5. Regras de apresentação por plano

A matriz está implementada em `public/ads/adcash.js` e é coberta pelo teste:

| Plano | Posições elegíveis |
|---|---:|
| Free | 15 |
| Semanal Básico | 9 |
| Semanal Completo | 6 |
| Mensal Básico | 3 |
| Mensal Completo | 0 |

A lista exacta de posições por plano deve ser consultada na propriedade `plans` de cada entrada em `public/ads/adcash.js`; não inferir a elegibilidade pela ordem da tabela. A posição `planos-inferior` usa o Video Slider apenas no plano Free. Mensal Completo não deve receber contentores publicitários. A publicidade é exclusivamente AdCash.

## 6. Outros formatos AdCash

### In-Page Push

- Variável reservada: `VITE_ADCASH_ZONE_QUIZ_IN_PAGE_PUSH`.
- Destino pretendido: Quiz de Sinais.
- Não activar ainda: falta registar neste dossier a etiqueta oficial exacta gerada pelo painel para essa zona e validar o método de integração. Não adivinhar nomes de métodos.
- In-Page Push é um formato diferente de Display e não substitui um banner 250×250.

### Interstitial — teste histórico, não usar no fluxo normal

- Zona de teste: `12605082`, website AdCash `1682520`.
- O proprietário confirmou que um anúncio Interstitial real apareceu durante o teste.
- A chamada de teste foi removida do fluxo normal. O commit `47e0dc0f26b851b8ae6e5763b23bc67ecfe48d77` removeu o Interstitial temporário.
- Não reintroduzir sem pedido e autorização específica do proprietário.

## 7. Diagnóstico obrigatório — os anúncios ainda não aparecem

O proprietário informou em 27/12/2026 que os espaços continuam sem anúncios visíveis, apesar do deployment. Por isso, a integração **não está validada como funcional**.

Executar esta sequência sem saltar etapas:

1. **Confirmar configuração no Render:** serviço `estrada-jb`, ambiente de produção, `VITE_ADS_ENABLED` activo e os quatro valores de zona iguais aos IDs da tabela. Não revelar valores sensíveis (os IDs são públicos, mas não publicar quaisquer tokens).
2. **Confirmar build:** consultar logs do build. `scripts/build-api-config.js` deve indicar publicidade activa e as quatro chaves correspondentes configuradas. O log indica nomes, não valores.
3. **Confirmar ficheiro gerado em produção:** abrir `https://estrada-jb.onrender.com/public/api-config.js` e verificar `enabled: true` e os quatro IDs em `zones`. Este ficheiro contém apenas IDs de zona, não deve conter segredos.
4. **Confirmar carregamento:** nas ferramentas de desenvolvimento do browser, verificar pedido a `https://www.acscdn.com/script/aclib.js`, resposta bem-sucedida, ausência de bloqueio por CSP/adblock/rede e existência de `window.aclib.runBanner`.
5. **Confirmar posições:** entrar com utilizador/plano elegível, visitar cada página e verificar se os contentores `[data-adcash-slot]` são criados, têm o ID correcto e executam a chamada correspondente. Verificar consola e erros de JavaScript.
6. **Confirmar resposta do fornecedor:** inspeccionar pedidos de rede posteriores à chamada `runBanner`, resposta do AdCash, iframe/criativo injectado e eventuais mensagens de zona sem campanha/sem preenchimento. Não concluir que é falta de campanha sem evidência.
7. **Confirmar métricas:** verificar no painel AdCash se as zonas recebem impressões. Uma chamada sem criativo visível e uma impressão contabilizada não são necessariamente a mesma coisa.
8. **Testar sem interferências:** repetir numa janela limpa, sem bloqueador de anúncios, sem cache antiga e com consentimento/configurações do browser que permitam scripts de terceiros. Não pedir ao proprietário para desactivar protecções globais sem explicar o teste temporário.
9. **Só corrigir a causa comprovada:** não trocar IDs, criar zonas, mudar formatos, inserir scripts duplicados ou redesenhar posições por tentativa e erro.

### Critério de conclusão

Uma zona só pode ser marcada **ACTIVA E VALIDADA** depois de:
- configuração de produção confirmada;
- biblioteca e chamada da zona sem erro;
- criativo real visível na posição correcta num plano elegível;
- impressão correspondente observada no painel AdCash, quando o painel disponibilizar essa métrica.

Se o AdCash não preencher a zona, registar separadamente: integração técnica chamada com sucesso, resposta do fornecedor e motivo de não preenchimento, se conhecido. Não classificar como anúncio activo só porque o deployment está Live.

## 8. Testes e commits conhecidos

- `fc4ae95c540a3fde3860952635b5f6b1f397dcb1` — execução das etiquetas Standard Display dentro do contentor correspondente; remoção do parâmetro `renderIn`.
- `fbec06d3f6cce51651a55ed1e26af885c55a892e` — teste automatizado das chamadas oficiais.
- `7029d6e03d1106161e2c32b99f69e153a055b0a8` — documentação do comportamento de integração; deployment Render Live conhecido.
- `47e0dc0f26b851b8ae6e5763b23bc67ecfe48d77` — remoção do Interstitial de teste do fluxo normal.

Executar `node scripts/testar-adcash-placements.js` e os restantes testes/build definidos no projecto antes de publicar alterações. Consultar os workflows actuais; não assumir que os resultados antigos substituem a validação do commit novo.

## 9. Instrução para a próxima sessão

Começar por ler:
1. `INSTRUCOES.md`;
2. `docs/ESTADO-ATUAL.md`;
3. `PENDENTE.md`;
4. este dossier;
5. `docs/publicidade/INVENTARIO-E-RESERVA-DOS-ESPACOS-PUBLICITARIOS.md`;
6. os ficheiros técnicos listados na secção 4.

Depois consultar o estado actual da `main`, os commits e os deployments. A tarefa imediata não é criar novas posições: é diagnosticar por que razão as quatro zonas Display ainda não mostram anúncios reais. Confirmar primeiro as variáveis de ambiente de produção e o ficheiro `public/api-config.js` gerado. Preservar a regra do proprietário: trabalhar directamente na `main`, sem branches nem PRs.

**Estado a transportar para outra sessão:** quatro etiquetas oficiais e IDs documentados; integração Display presente no código; deployment Render anteriormente Live; entrega visual real ainda por confirmar e reportada como ausente pelo proprietário.


## Regra de alojamento do projecto

O frontend e o backend ESTRADA-JB são publicados exclusivamente no Render. O frontend está no Static Site `estrada-jb` e o backend no Web Service `estrada-jb-api`. Configurar variáveis `VITE_*` no ambiente de build do Static Site Render e o token privado `ADCASH_REPORTING_API_TOKEN` apenas no ambiente do backend Render. Não usar Vercel como backup, ambiente de build ou destino de API.
