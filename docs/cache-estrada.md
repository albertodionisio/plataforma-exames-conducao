# Cache individual por utilizador e cache partilhada do ESTRADA-JB

## 1. Cache individual por conta Firebase

Os dados pessoais de utilização ficam no armazenamento local do navegador, separados pelo UID da conta Firebase autenticada. As chaves usam o prefixo `estrada.conta.<uid>`.

- Tentativas em curso: exame, ordem das perguntas, pergunta actual, respostas e prazo absoluto.
- Histórico de exames concluídos.
- Último resultado da sessão.
- Uma conta não lê as tentativas nem o histórico guardados sob o UID de outra conta no mesmo navegador.
- Os dados não são enviados para o Firestore nem sincronizados automaticamente entre dispositivos.
- A limpeza dos dados do site, modo privado, troca de dispositivo ou políticas do navegador podem apagar estes dados.
- O tema visual continua a ser uma preferência do dispositivo/navegador, não um dado de conta.
- Não guardar segredos, tokens, palavras-passe ou dados de pagamento nesta cache.

### Migração dos dados anteriores

Antes desta alteração, as tentativas e o histórico usavam chaves locais sem UID. Na primeira sessão autenticada após a actualização, os dados antigos são atribuídos uma única vez à primeira conta que os encontra, copiados para as novas chaves e removidos das chaves globais. A migração tem um marcador por UID e pode ser repetida se o armazenamento falhar antes de terminar.

Como as chaves antigas não identificavam o proprietário, a migração não consegue determinar retroactivamente a conta original. No estado actual do projecto, as contas existentes são contas de teste e não existem utilizadores reais registados.

## 2. Cache partilhada de recursos estáticos

O Service Worker usa a Cache API para reutilizar recursos públicos da própria origem no perfil do navegador. O gestor está em `public/cache-manager.js` e regista `/service-worker.js` apenas em HTTPS ou localhost.

- Recursos estáticos da própria origem (scripts, estilos, imagens e fontes) podem ser reutilizados.
- A navegação usa a rede primeiro e a página guardada como contingência offline.
- Imagens e fontes podem ser apresentadas a partir da cache enquanto são actualizadas em segundo plano.
- A cache tem versão identificada e remove versões antigas na activação.
- O número de entradas é limitado a 800.
- A primeira visita necessita de ligação para descarregar os recursos.

## 3. Cache CDN do Render Static Site

O Render Static Site serve os recursos estáticos através da sua infraestrutura CDN aos ficheiros públicos, permitindo que recursos estáticos sejam reutilizados pela infraestrutura entre visitantes:

- `/data/exames/*`: `s-maxage=2592000` (30 dias).
- `/public/*`: `s-maxage=31536000` (365 dias), com cache do navegador limitada a 24 horas.
- HTML e Service Worker exigem revalidação para evitar manter versões antigas.

A cache CDN só se aplica a ficheiros públicos estáticos. Não deve incluir APIs, autenticação, Firebase/Firestore, pagamentos ou dados privados.

## 4. Exclusões de segurança

O Service Worker não guarda pedidos de API, autenticação, Firebase/Firestore, pagamentos, callbacks, webhooks, pedidos com Authorization, URLs com parâmetros, recursos de outras origens ou respostas com Set-Cookie/Cache-Control: no-store.

## 5. Testes

Executar:

```sh
node scripts/testar-cache.js
```

O teste verifica o isolamento por UID, a migração das chaves antigas, o registo do Service Worker, as exclusões de segurança, a remoção de versões antigas e as políticas de cache dos recursos estáticos no Render. O workflow `Validar exames` executa este teste automaticamente.

A cache offline não substitui sincronização, cópia de segurança ou armazenamento permanente no servidor.
