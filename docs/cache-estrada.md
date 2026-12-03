# Cache individual e partilhada do ESTRADA

## Cache individual

O estado de uma tentativa (exame, pergunta actual, respostas e prazo absoluto), o histórico e as preferências continuam no armazenamento local do navegador. Esta camada não depende de credenciais nem de serviços externos.

- A tentativa fica isolada por exame e no mesmo perfil do navegador.
- O prazo absoluto evita reiniciar os 60 minutos após actualizar ou reabrir a página.
- O histórico e as preferências não sincronizam automaticamente entre dispositivos.
- O armazenamento local não deve conter segredos, tokens, palavras-passe ou dados de pagamento.
- A limpeza dos dados do site, modo privado ou políticas do dispositivo podem apagar estes dados.

## Cache de recursos estáticos

O Service Worker usa a Cache API com uma versão identificada. A cache existe apenas no perfil do navegador e na mesma origem; não é uma base de dados comum entre pessoas ou dispositivos.

- Recursos estáticos da própria origem (scripts, estilos, imagens e fontes) podem ser reutilizados.
- A navegação usa a rede primeiro e a página guardada como contingência offline.
- A actualização do Service Worker elimina versões antigas.
- O número de entradas é limitado a 800.
- O Vercel envia cabeçalhos que impedem manter HTML e Service Worker desactualizados e permite cache CDN partilhada: `/data/exames/*` usa `s-maxage=2592000` (30 dias), enquanto `/public/*` usa `s-maxage=31536000` (365 dias), com cache do navegador limitada a 24 horas nos recursos públicos. A cache CDN só se aplica a ficheiros públicos estáticos; APIs, autenticação, Firestore, pagamentos e dados privados ficam excluídos.

## Exclusões de segurança

Não são guardados pedidos de API, autenticação, Firebase/Firestore, pagamentos, callbacks, webhooks, pedidos com Authorization, URLs com parâmetros, recursos de outras origens ou respostas com Set-Cookie/Cache-Control: no-store.

## Activação e teste

O Service Worker só é registado em HTTPS ou localhost. A primeira visita necessita de ligação para descarregar os recursos. Executar:

```sh
node scripts/testar-cache.js
```

A cache offline não substitui sincronização nem cópia de segurança. Não requer credenciais, Firebase Storage, plano pago ou serviço externo.


## Reconciliação CACHE-001 (PR #1)

A PR #1 foi comparada com a cache GER-023 já integrada. A implementação actual do Service Worker, com exclusões de pedidos privados, limite de 800 entradas e fallback offline, foi mantida por ser mais completa. Foram aproveitadas apenas as políticas CDN úteis: cache partilhada de 30 dias para `/data/exames/*` e de 365 dias para `/public/*`, com validação automatizada em `scripts/testar-cache.js`. Não foram reintroduzidos `netlify.toml`, `cache-bootstrap.js` nem o build Netlify, porque o alojamento activo é Vercel.
