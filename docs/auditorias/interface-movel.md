# Auditoria de experiência móvel e acessibilidade — FE-001

## Objectivo e âmbito
Garantir que a única versão Web da ESTRADA-JB se adapta automaticamente às dimensões disponíveis e à orientação real do ecrã, sem criar uma aplicação móvel separada. A preferência manual entre Automático, Vertical e Horizontal não faz parte desta tarefa Web; fica reservada para uma futura versão APK.

O trabalho desta tarefa ficou limitado a `styles.css` e a este relatório. Não foram alterados `app.js`, `index.html`, `config.js`, fluxos de autenticação, regras dos exames, textos comerciais, preços ou benefícios dos planos.

## Adaptação responsiva existente e preservada
- Meta viewport `width=device-width, initial-scale=1`.
- Cabeçalho e navegação adaptáveis, incluindo menu móvel.
- Tipografia, espaçamentos, cartões e grelha de exames ajustados a ecrãs estreitos; grelha em coluna única até 360 px.
- Imagens limitadas à largura disponível e com proporção preservada.
- Estado da pergunta com quebra de linha.
- Tabelas limitadas à largura do contentor, com deslocamento horizontal próprio, sem alargar o viewport.
- Cartões de planos em duas colunas em ecrãs largos e uma coluna até 620 px.
- Botões de acção, alternativas, cartões e ligações principais com áreas mínimas de toque de 44 px; botões dos planos com 48 px.
- Foco de teclado visível com `:focus-visible`.
- Controlos de entrar, sair e alternar autenticação com altura mínima de 44 px.
- Barra inferior e leitor PDF preservam áreas de toque e área segura do dispositivo.

## Implementação desta continuação — orientação horizontal
Foi acrescentado um conjunto de regras CSS para dispositivos/ecrãs em orientação horizontal com altura disponível até 520 px:
- Cabeçalho mais compacto e controlos de conta alinhados sem ocupar uma linha inteira.
- Menu móvel aberto pode organizar as ligações horizontalmente e em várias linhas.
- Espaçamento vertical da área principal reduzido para aproveitar a altura disponível.
- Cartões de planos apresentados em duas colunas mesmo quando a largura está dentro do breakpoint móvel, evitando uma coluna excessivamente comprida em telemóveis na horizontal.
- Espaçamento interno, preços, benefícios e botões dos cartões ajustados para a altura reduzida.
- Barra inferior compactada, mantendo alvos de toque adequados e a área segura inferior.
- A mudança entre vertical e horizontal é automática através de media queries CSS; não requer JavaScript, recarregamento ou selector manual.

A versão Web não tenta bloquear nem rodar fisicamente o dispositivo. Responde à orientação comunicada pelo navegador e reorganiza a interface.

### Organização da página de exame em orientação horizontal
Foi implementada exclusivamente por CSS, sem alterar `app.js` ou o HTML gerado:
- Em orientação horizontal com altura até 520 px e largura a partir de 560 px, o contentor do exame com imagem passa a uma grelha de duas colunas.
- A imagem fica na coluna esquerda, com largura flexível, proporção preservada e limite de altura; não é cortada nem distorcida.
- A imagem ocupa a coluna esquerda com `object-fit: contain`, usando a altura disponível sem distorcer nem cortar o sinal.
- A área principal do exame usa a altura dinâmica do viewport, entre o cabeçalho e a barra inferior, e bloqueia o scroll vertical da página em horizontal.
- Enunciado, quatro alternativas, navegação e submissão ficam na coluna direita; as alternativas mantêm altura natural e texto integralmente legível, com scroll interno apenas na lista de alternativas quando o conteúdo ultrapassar a área disponível, sem sobreposição nem corte. Os controlos permanecem visíveis.
- A regra base `.img{position:static}` preserva explicitamente o comportamento normal da imagem fora do breakpoint horizontal.
- Em orientação vertical, a imagem mantém `position: static`: acompanha o fluxo normal da página, tal como antes desta alteração, sem ficar fixa.
- Estado do exame, progresso, navegação e acções finais mantêm a largura total abaixo/acima da grelha conforme a sequência do conteúdo.
- O selector CSS só activa quando existe imagem na pergunta; perguntas sem imagem mantêm o fluxo normal.
- Em orientação vertical, estas regras não se aplicam: a organização actual permanece intacta.
- A disposição muda automaticamente ao rodar o dispositivo, sem recarregar e sem alterar respostas ou cronómetro.

## Preferência manual futura — APK
O selector no cabeçalho com as opções Automático, Vertical e Horizontal fica fora do âmbito da FE-001 Web. É uma melhoria futura da versão APK e não foi implementado nesta tarefa.

## Verificações estáticas
- Viewport configurado para a largura real do dispositivo.
- Breakpoints existentes de 600 px e 360 px preservados.
- Regras de orientação horizontal presentes com `(orientation: landscape)` e limite de altura de 520 px.
- Regras de foco visível e áreas mínimas de toque preservadas.
- Tabelas com scroll próprio, sem impor largura mínima ao documento.
- Cartões de planos com duas colunas em orientação horizontal de pouca altura.
- CSS com chavetas equilibradas.
- Layout horizontal com altura dinâmica do viewport, imagem ampla na coluna esquerda e enunciado/alternativas/controlos ajustados na coluna direita, sem scroll vertical da página; comportamento vertical explicitamente reposto para `position: static`.
- Alterações restritas a `styles.css` e a este relatório.


### Verificação técnica adicional — 03/12/2026

Foi feita uma verificação estática da versão de `styles.css` presente na branch:

- Ficheiro: `styles.css`, blob `c33cd5dab787f1d6c92e697d726f8b7823aecbc4`, 837 linhas.
- Chavetas, parênteses, comentários e cadeias de texto equilibrados.
- Meta viewport confirmada em `index.html`.
- Confirmados os seletores de foco visível, alvos de toque mínimos de 44 px, breakpoints de 600 px e 360 px, imagens flexíveis com `object-fit: contain`, tabelas com scroll interno, regras de orientação horizontal e respeito por `prefers-reduced-motion`.
- Resultado da verificação estática: todos os controlos acima passaram.

O Preview Vercel da branch foi consultado em 03/12/2026 e está **READY**, deployment `dpl_D6Vp1tRQyuWcW4xT6aQwvexLYkWH`, commit `a018a65bfe2e2f441bd18268250e9cc3b4701b8f`. URL estável: https://plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app

**Confirmação final do proprietário — 03/12/2026:** o proprietário esclareceu que as restantes verificações visuais e funcionais da responsividade Web já estão comprovadas; não é necessário repetir a matriz de larguras/componentes. A única verificação que o proprietário pretende executar separadamente é o teste de acesso ao Exame 42, associado ao fluxo de planos/acesso e não à FE-001.

## Validação e limites
Os testes automatizados do repositório e a construção Preview serão usados para detectar regressões gerais. As regras CSS podem ser verificadas estaticamente, mas isso não substitui uma inspecção visual num navegador real em cada largura/orientação. A validação final pelo proprietário deve confirmar 320, 360, 390 e 600 px, vertical e horizontal, incluindo Início, catálogo, pergunta com imagem, alternativas, cabeçalho/menu, conta, planos, PDFs, zoom, foco e ausência de scroll horizontal da página.

A FE-001 só deve ser declarada concluída após o CI passar e a validação visual/interactiva no Preview ser confirmada, incluindo uma pergunta com imagem em orientação horizontal para verificar imagem à esquerda e enunciado/alternativas à direita, e a mesma pergunta em vertical para confirmar que a disposição original permanece intacta.


### Ajuste após captura do proprietário — controlos do exame horizontal
A validação visual mostrou que a imagem estava bem posicionada, mas a coluna direita não apresentava as quatro alternativas de forma suficientemente visível e o botão de submissão ocupava espaço útil na zona inferior. Foi acrescentado um refinamento CSS, mantendo a alteração limitada a styles.css e a este relatório:
- O botão «Terminar e submeter» passa visualmente para a barra superior, antes da área do utilizador e do botão «Sair», com espaço reservado entre os controlos.
- A coluna direita passa a distribuir as quatro alternativas em linhas flexíveis, com scroll interno apenas quando o texto de uma pergunta exceder a altura realmente disponível.
- «Anterior» e «Próxima» ficam numa faixa própria e a contagem de respostas mantém-se numa linha discreta inferior.
- A imagem continua ampla e fixa à esquerda; a página do exame não ganha scroll vertical em horizontal.
- O reposicionamento do botão é limitado ao breakpoint horizontal largo/baixo. Em orientação vertical, o botão volta ao fluxo original com position: static.
- Não foram alterados app.js, a duração do exame, o cronómetro, a submissão, as respostas ou qualquer regra de avaliação.

Este ajuste ainda depende de validação visual/interactiva no Preview em diferentes dimensões e com enunciados/opções curtos e longos. Não declarar a FE-001 concluída apenas com a verificação estática.


### Refinamento final após nova captura — barra superior e alternativas
- A ordem visual da zona direita do cabeçalho fica: nome do utilizador, «Sair» e, no extremo direito, «Terminar e submeter».
- A coluna das alternativas recebe mais altura útil, reduzindo o espaço inferior reservado em excesso e os intervalos entre linhas; os quatro cartões devem ficar visíveis sempre que a altura real do ecrã o permitir.
- Mantém-se o scroll interno da lista como salvaguarda para textos excepcionalmente longos ou ecrãs de baixa altura.
- Ajuste exclusivo para exame em orientação horizontal; a apresentação vertical e a lógica/tempo do exame não são alterados.
- A validação visual final continua pendente no Preview após o deployment.


### Barra inferior durante a realização do exame
- A navegação inferior (Exames, Pendente, Código da Estrada e Sinais de Trânsito) fica oculta enquanto a vista activa contém o indicador `.estado` do exame.
- O espaço libertado é devolvido à área principal; em horizontal, o conteúdo ganha altura útil para as alternativas. Em vertical, o fluxo original do exame mantém-se, sem a barra inferior a ocupar espaço.
- Nas páginas de catálogo, início, planos, definições e resultado, a barra inferior permanece visível.
- A alteração é apenas visual/CSS: não altera cronómetro, respostas, navegação entre perguntas, submissão nem avaliação.


## Reconciliação da confirmação do proprietário — 03/12/2026

O proprietário confirmou que verificou a versão Web num telemóvel em orientação vertical e horizontal e considerou a apresentação correcta. Esta confirmação é registada como evidência visual real desses dois modos no dispositivo utilizado.

**Limite da evidência:** não identifica as larguras exactas testadas nem confirma, individualmente, todos os elementos da matriz definida nesta auditoria (320, 360, 390 e 600 px; cabeçalho/menu, catálogo, pergunta com imagem, alternativas, conta, planos, PDFs, zoom, foco e ausência de scroll horizontal). Por isso, não substitui a validação detalhada no Preview nem autoriza declarar a FE-001 concluída. Não repetir os testes já confirmados sem necessidade; completar apenas os pontos cuja evidência ainda não existe.


### Encerramento FE-001 — confirmação final do proprietário (03/12/2026)
O proprietário confirmou que a responsividade Web está comprovada nas restantes dimensões e componentes, e que não pretende repetir esses testes. O único teste que fará à parte é o acesso ao Exame 42, cuja falha pertence ao fluxo de acesso/planos, não à adaptação responsiva. Com a implementação existente, as verificações estáticas aprovadas e o Preview READY, a FE-001 fica apta a encerramento formal.
