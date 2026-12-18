# Pedido do proprietário: rodapé e assinatura "from BORJA" devem ficar em baixo (2026-12-18, 14:36)

Imagem: `2026-12-18_rodape-no-meio-do-ecra.png` (página inicial no telemóvel, utilizador com sessão iniciada).
A seta verde do proprietário aponta para o texto «ESTRADA-JB · Plataforma de preparação para exames teóricos de condução.», que aparece solto a meio do ecrã.

## O que o proprietário pede (por palavras dele, resumidas)
1. **Rodapé da plataforma** (`<footer class="rodape">` em `index.html`, estilo `.rodape` em `styles.css`): em **todas as páginas** deve aparecer **no fundo do ecrã**, nunca solto a meio. Se a página tiver pouco conteúdo, o rodapé desce até ao fundo (por cima da barra inferior de navegação, sem ficar tapado por ela).
2. **Assinatura do ecrã de abertura** («from / B O R J A / Technology & Innovation / ESTRADA-JB | © Todos Direitos Reservados», em `index.html` `#splash-abertura` e `splash.css`): hoje aparece **colada ao ícone**, no meio. Tem de voltar a aparecer **em baixo, como estava antigamente**.
3. **O ícone fica exactamente como está** (mesmo tamanho e posição). Só muda a posição da assinatura.

## Notas para quem executar
- Não alterar o ícone, as cores nem a duração do splash (2.840 ms + fade de 350 ms, decisão já registada).
- Verificar em ecrãs pequenos e grandes, com e sem sessão iniciada, e nas páginas de exames, planos, sinais e código da estrada (a regra de `body.documento-aberto .rodape{display:none}` e as regras `#app:has(> .img)` de `styles.css` não podem ser quebradas).
- Confirmar no endereço real depois de publicado.

## Segunda imagem: ecrã de abertura (14:37)
Imagem: `2026-12-18_splash-assinatura-deve-ir-para-baixo.png`.
Mostra o ecrã de abertura com o ícone ao centro e, colada a ele, a assinatura («from / B O R J A / Technology & Innovation / ESTRADA-JB | © Todos Direitos Reservados»). O proprietário rabiscou a **zona inferior do ecrã** a verde: é **aí** que a assinatura deve ficar, como antigamente. O ícone permanece no centro, sem mudar.
