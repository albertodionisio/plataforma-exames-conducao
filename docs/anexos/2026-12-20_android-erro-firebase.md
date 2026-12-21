# ESTRADA-JB no telemóvel Android: erros de ligação ao Firebase (2026-12-20, 07:10 a 07:11)

Quatro fotografias tiradas pelo dono ao ecrã de um telemóvel Android com o ecrã partido (as fendas do vidro aparecem por cima do texto). Sem GPS nem outros metadados, e sem dados pessoais visíveis. A aplicação aparece sem barra de endereço, o que indica que está aberta como aplicação instalada e não no navegador. Barra de estado: 07:10 e 07:11, sinal 3G, bateria a 90%.

Ordem em que foram tiradas:

1. `2026-12-20_android-erro-firebase_01-exame1-erro-autenticacao.jpg` (07:10:34). Página **Exame 1**. Mensagem num aviso amarelo: «Não foi possível ligar ao serviço de autenticação. O exame não foi iniciado.» Botão **Voltar aos exames**.
2. `2026-12-20_android-erro-firebase_02-inicio.jpg` (07:10:50). Ecrã inicial: «Exames de condução em Moçambique», «Acede a 51 exames, cada um com 25 perguntas.», botões **Ver exames** e **Planos**.
3. `2026-12-20_android-erro-firebase_03-entrar-erro-firebase.jpg` (07:11:18). Página **Entrar**. Mensagem: «O serviço Firebase ainda não está disponível. Verifica a configuração e os domínios autorizados.» Botão **Voltar aos exames**. Não aparece nenhum botão nem campo para iniciar sessão.
4. `2026-12-20_android-erro-firebase_04-lista-de-exames.jpg` (07:11:28). Lista de exames: «Os 3 primeiros exames são gratuitos. Os Exames 4–25 exigem um plano Básico ou Completo; os Exames 26–51 exigem um plano Completo.» Exames 1, 2 e 3 com «Grátis»; Exames 4 e 5 com «Bloqueado — requer plano».

Em todas as fotografias a barra inferior tem 4 separadores: **Exames**, **Quiz de Sinais**, **Código da Estrada** e **Sinais de Trânsito**. A captura de 2026-12-14 (`2026-12-14_estrada-jb-inicio-ultimo-exame.md`) tinha **Pendente** no lugar de **Quiz de Sinais**.

O que o ecrã mostra e o que não se sabe:
- O próprio texto da aplicação aponta para a configuração e os domínios autorizados do Firebase. A causa não está confirmada pelas fotografias.
- Não se vê o endereço de onde a aplicação foi aberta, nem se é o pacote da Play Store, uma PWA instalada ou outro modo.
- Não se sabe se o problema vem da rede (sinal 3G) ou da configuração. As fotografias não mostram se a mesma conta funciona noutro dispositivo ou no navegador.


## Auditoria técnica do código (21/12/2026)
A versão examinada carregava os três SDKs compatíveis do Firebase directamente de `www.gstatic.com`. Esses scripts externos não faziam parte da cache same-origin do Service Worker, embora `app.js` bloqueasse o início de qualquer exame quando `window.firebase` não estivesse disponível. Isto é uma causa técnica plausível para o sintoma, sobretudo com ligação móvel fraca, mas as fotografias não permitem provar que o pedido ao CDN falhou. Foi criada a correcção GER-049 para servir os bundles oficiais Firebase 13.3.0 por proxy same-origin e incluí-los no shell da cache; a confirmação final depende dos testes CI, deployment e repetição no Android.
