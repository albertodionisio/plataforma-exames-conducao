# Adcash: instruções de código da zona 12583186 (2026-12-21, 12:52)
Imagem: `2026-12-21_adcash-zona-728x90-codigo.png` (captura do ecrã «Standard script» da zona; o repositório é público). Não mostra credenciais.
O que se vê, como está no ecrã:
- Zona «Display 728x90», ID `12583186`.
- Passo 1: incluir a biblioteca da Adcash no `<head>` da página, o mais acima possível: `<script id="aclib" type="text/javascript" src="//acscdn.com/script/aclib.js"></script>`. A própria página diz que, se a biblioteca já estiver incluída, se salta este passo.
- Passo 2: colocar o código da zona na página, por baixo da biblioteca: `aclib.runBanner({ zoneId: '12583186' });` dentro de um `<script>`. A Adcash diz que o anúncio é desenhado dentro do elemento pai do script e recomenda envolvê-lo num `<div>`.
Não se sabe a partir da imagem: onde o código vai ser colocado no site, nem como ficará escondido para os assinantes sem anúncios.
