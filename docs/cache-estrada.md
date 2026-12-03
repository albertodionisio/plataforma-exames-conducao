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
- O Vercel envia cabeçalhos que impedem manter HTML e Service Worker desactualizados e permitem cache de recursos estáticos.

## Exclusões de segurança

Não são guardados pedidos de API, autenticação, Firebase/Firestore, pagamentos, callbacks, webhooks, pedidos com Authorization, URLs com parâmetros, recursos de outras origens ou respostas com Set-Cookie/Cache-Control: no-store.

## Activação e teste

O Service Worker só é registado em HTTPS ou localhost. A primeira visita necessita de ligação para descarregar os recursos. Executar:

```sh
node scripts/testar-cache.js
```

A cache offline não substitui sincronização nem cópia de segurança. Não requer credenciais, Firebase Storage, plano pago ou serviço externo.
