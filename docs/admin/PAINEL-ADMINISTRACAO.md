# GER-048 — Painel de Administração da ESTRADA-JB

**Estado:** especificação e execução faseada em curso.  
**Data de abertura:** 20/12/2026.  
**Fonte de verdade:** `PENDENTE.md`, `HISTORICO.md` e este documento.

## 1. Objectivo

Criar uma área administrativa própria, separada da experiência dos alunos, para o proprietário acompanhar o funcionamento da ESTRADA-JB, os utilizadores, os exames, as assinaturas, os pagamentos e as receitas. O painel deve apresentar informação proveniente do backend e das fontes de dados oficiais; não deve usar números fictícios nem estimativas apresentadas como valores reais.

## 2. Acesso e segurança

- A área administrativa é exclusiva à identidade do proprietário. Ter uma assinatura paga ou ser utilizador normal nunca concede privilégios administrativos.
- A autorização deve ser validada no servidor em todos os endpoints administrativos, usando identidade autenticada e uma lista/atributo administrativo configurado de forma segura.
- Não basta ocultar o botão, a rota ou os elementos da interface. Um pedido directo ao endpoint sem autorização deve ser recusado.
- Não codificar UID, email, tokens, palavras-passe ou segredos no frontend/repositório. O identificador exacto da conta proprietária ainda precisa de ser confirmado/configurado por mecanismo seguro antes de activar o acesso.
- Aplicar princípio de privilégio mínimo, registo de auditoria para acções administrativas e protecção dos dados pessoais. Mostrar apenas os dados pessoais necessários à gestão.
- Nenhuma acção destrutiva (apagar contas, alterar pagamentos/assinaturas manualmente ou reembolsar) será incluída sem especificação e autorização próprias.

## 3. Áreas do painel

1. **Visão geral:** estado dos serviços e indicadores principais.
2. **Utilizadores:** total de contas, novos registos, actividade e evolução por período; pesquisa e estado da conta, com acesso mínimo aos dados pessoais.
3. **Exames:** tentativas, resultados, aprovações/reprovações e evolução da actividade.
4. **Assinaturas:** plano, estado, início/fim, validade, renovações e expiração.
5. **Pagamentos:** transacções confirmadas, pendentes, falhadas e respectivos identificadores, datas e valores; impedir duplicação por referência/ID único.
6. **Receitas:** receita bruta, comissão de 8% e receita líquida, com totais e série temporal.
7. **Publicidade:** estado/posições e receitas publicitárias apenas quando houver integração e dados comprovados; não misturar com receitas de assinaturas.
8. **Relatórios:** consulta por período, comparação, tabelas e possibilidade de exportação segura, a especificar na etapa própria.

## 4. Regra financeira

Para pagamentos de assinaturas efectivamente confirmados e únicos:

- **Receita bruta:** soma dos valores dos pagamentos confirmados no período.
- **Comissão calculada (8%):** receita bruta × 0,08.
- **Receita líquida calculada (92%):** receita bruta × 0,92.

Exemplo ilustrativo: 10.000 MT de pagamentos confirmados → 800 MT de comissão calculada → 9.200 MT de receita líquida calculada.

Os três valores devem ser apresentados separadamente. Pagamentos pendentes, falhados, cancelados ou duplicados não entram na receita confirmada. O painel deve distinguir a comissão calculada pela taxa definida pelo proprietário do valor de liquidação efectivamente reportado pela ePay, se essa informação estiver disponível; taxas reais, reembolsos, estornos e diferenças de liquidação devem ser reconciliados antes de afirmar que o valor líquido calculado corresponde ao dinheiro efectivamente recebido. Não alterar preços, credenciais, checkout ou fluxo de pagamentos nesta tarefa sem autorização específica.

## 5. Filtros e indicadores temporais

Disponibilizar:
- últimas 24 horas;
- últimos 7 dias;
- últimos 15 dias;
- últimos 30 dias;
- intervalo personalizado com data inicial e final.

Para cada intervalo, apresentar pelo menos:
- novos utilizadores;
- total acumulado de utilizadores até ao fim do intervalo;
- pagamentos confirmados e número de transacções;
- receita bruta;
- comissão calculada de 8%;
- receita líquida calculada de 92%;
- comparação com o período imediatamente anterior equivalente (diferença absoluta e percentual, quando a base anterior não for zero).

O painel deve incluir gráficos separados para evolução de utilizadores e receitas, com escala temporal legível. Distinguir novos registos de utilizadores activos; não chamar «activos» aos simples registos. Definir no desenvolvimento a fonte e o significado exacto de actividade.

## 6. Etapas de execução

### Etapa 0 — Auditoria de dados e arquitectura
- Inspeccionar os endpoints backend, autenticação Firebase Admin, colecções Firestore e modelo de transacções ePay existentes.
- Confirmar campos, estados, datas, moedas, identificadores únicos e forma de validar callbacks.
- Mapear dados disponíveis para utilizadores, exames, assinaturas, pagamentos e publicidade.
- Identificar lacunas; não inventar dados nem criar agregados sem fonte.
- **Aceitação:** mapa de dados e endpoints documentado, com limitações e dependências.

### Etapa 1 — Autorização administrativa
- Definir mecanismo seguro de identificação do proprietário e validação server-side.
- Proteger todos os endpoints administrativos; recusar utilizadores comuns e chamadas sem sessão válida.
- Acrescentar testes positivos/negativos e auditoria básica.
- **Bloqueio:** não activar até o identificador administrativo do proprietário estar confirmado/configurado com segurança.
- **Aceitação:** os testes demonstram que apenas a identidade administrativa autorizada consegue consultar os endpoints.

### Etapa 2 — Backend de leitura e métricas
- Criar endpoints read-only com agregações seguras e paginação.
- Calcular totais a partir de transacções confirmadas e deduplicadas.
- Implementar intervalos temporais e comparação com período anterior; normalizar datas e moeda MZN.
- **Aceitação:** testes cobrem limites temporais, estados, duplicados, reembolsos/estornos se suportados e cálculo 8%/92%.

### Etapa 3 — Visão geral e gráficos
- Construir interface responsiva separada da área do aluno.
- Mostrar cartões de indicadores e gráficos de utilizadores/receitas.
- Integrar filtros de 24h, 7, 15 e 30 dias e intervalo personalizado.
- **Aceitação:** interface usa apenas respostas reais do backend, apresenta estados de carregamento/erro/vazio e não expõe dados quando não autorizado.

### Etapa 4 — Módulos operacionais
- Implementar listas e detalhes de utilizadores, exames, assinaturas e pagamentos, com pesquisa, filtros e paginação.
- Manter consultas read-only nesta etapa.
- **Aceitação:** cada campo apresentado tem origem documentada e as permissões são verificadas no servidor.

### Etapa 5 — Relatórios e publicidade
- Implementar relatórios por período e exportação, após revisão de privacidade.
- Mostrar receitas de publicidade separadamente e apenas quando houver fonte real/confirmada.
- **Aceitação:** reconciliação de totais com as fontes de origem e testes de acesso/privacidade.

### Etapa 6 — Validação final
- Executar testes automatizados, rever segurança e confirmar deployment.
- Validar visualmente em telemóvel e computador com dados de teste não confundidos com dados reais.
- Confirmar com o proprietário que os indicadores e definições correspondem ao esperado.
- **Aceitação:** CI e deployment confirmados; sem expor dados reais em screenshots, logs ou testes.

## 7. Fora do âmbito desta tarefa

- Alterar preços, planos, comissões cobradas pelo fornecedor, credenciais ePay ou regras de checkout.
- Activar novos pagamentos, reembolsos ou transferências.
- Conceder acesso administrativo a outros utilizadores.
- Expor dados pessoais desnecessários ou criar acções de gestão destrutivas.
- Declarar receitas reais antes de validar a origem e o estado dos pagamentos.

## 8. Estado inicial

A abertura desta especificação não significa que o painel esteja implementado. A primeira actividade é a auditoria do modelo actual e dos endpoints existentes. Cada etapa será registada no `PENDENTE.md`; só etapas concluídas e verificadas passam para `HISTORICO.md`.

## 9. Auditoria inicial da `main` — 20/12/2026 (Etapa 0, parcial)

Consulta efectuada directamente aos ficheiros da `main`:

- **Autenticação backend:** `lib/epay.js` implementa `authenticatedUser(req)`, que valida Firebase ID token com `verifyIdToken(token, true)`. Isto autentica uma conta, mas não define por si só quem é administrador; não foi encontrada nesta auditoria uma autorização administrativa dedicada.
- **Pagamentos:** `api/payments/create.js` cria documentos em `payment_transactions/{transactionId}`, fixa `uid` e `accountUid`, guarda valor, moeda MZN, plano, estado, fornecedor e ambiente. A referência é determinística por UID + chave de idempotência.
- **Confirmação:** `api/payments/callback.js` valida HMAC e delega em `applyProviderPayment`; `api/payments/webhook.js` valida assinatura temporal/HMAC; `api/payments/status.js` permite ao titular consultar a própria transacção. `lib/epay.js` verifica referência, valor, moeda e ID do pagamento e usa transacção Firestore para actualizar pagamento/assinatura, com tratamento de eventos repetidos.
- **Estados de pagamento observados no código:** `creating`, `pending`, `paid`, `failed`, `cancelled`; o estado `paid` não deve ser confundido com a confirmação de que a assinatura foi gravada, pois existe o campo `subscriptionActivated`.
- **Assinaturas:** documentos em `subscriptions/{uid}`; a activação é ligada ao UID fixado no checkout.
- **Utilizadores:** a colecção `users/{uid}` é criada/actualizada no frontend. A auditoria encontrou no código e nos testes os campos mínimos `uid`, `email`, `displayName`, `createdAt` e `updatedAt` (o conjunto exacto pode variar por método de autenticação). As regras actuais restringem a leitura ao próprio UID; o painel terá de usar backend privilegiado com autorização administrativa própria.
- **Exames:** ao contrário de uma nota antiga em `docs/ESTADO-ATUAL.md`, existe actualmente `api/sync/state.js` com `lib/sync.js`, que guarda progresso e histórico em `exam_attempts` por UID. O histórico mantém até 20 itens, e o resultado validado contém nota, certas, erradas, em branco, aprovado/reprovado, exame e respostas. A sincronização não é um registo de actividade de navegação; métricas de utilizadores activos exigirão uma definição/fonte separada.
- **Dados ainda por confirmar:** esquema completo e cobertura histórica de `users`, `subscriptions`, `payment_transactions` e `exam_attempts`; timestamps fiáveis e consistentes para agregações; tratamento de reembolsos/estornos e valores efectivamente liquidados pela ePay; origem e estado de receitas publicitárias. Não assumir que os dados necessários já estão completos.

### Conclusão da auditoria parcial

A plataforma já possui fontes de dados e autenticação backend que podem sustentar parte do painel, mas os endpoints existentes são orientados ao próprio utilizador e não fornecem acesso administrativo global. A próxima sub-etapa é terminar o inventário de campos/estados e desenhar o contrato read-only dos endpoints administrativos, incluindo a autorização exclusiva do proprietário. Não foi criado endpoint administrativo nem alterado código funcional nesta etapa.


## 10. Entrada no painel a partir do início de sessão normal

O acesso administrativo deve começar visualmente no ecrã normal de início de sessão da ESTRADA-JB, sem misturar o painel com as opções dos alunos:

1. No ecrã normal de início de sessão, apresentar a indicação exacta **«ADM; JJB»**, pequena e semi-transparente, num local discreto mas legível.
2. A indicação funciona como ponto de entrada clicável. Não deve abrir directamente o painel nem revelar dados administrativos.
3. Ao clicar, abrir um ecrã/área própria de autenticação administrativa, visualmente distinta da autenticação normal dos alunos e identificada como acesso do administrador.
4. O proprietário introduz as credenciais e inicia sessão. A aplicação valida a identidade autenticada e, obrigatoriamente, a autorização administrativa no backend.
5. Só depois de o servidor confirmar que a conta corresponde à identidade do proprietário autorizada é que a aplicação abre o painel. Credenciais incorrectas ou conta autenticada sem privilégio administrativo não podem obter dados nem endpoints do painel.
6. Disponibilizar mensagens de erro seguras, sem revelar se um email/UID específico tem privilégios, e permitir regressar ao início de sessão normal.
7. A indicação «ADM; JJB» é apenas um atalho visual; não é segredo nem mecanismo de segurança. A protecção efectiva continua a ser a autorização server-side descrita na secção 2.

**Autenticação:** reutilizar o mecanismo seguro de autenticação já existente (Firebase Authentication) sempre que adequado, seguido de verificação administrativa server-side (por exemplo, custom claim ou allowlist protegida no servidor). Não guardar credenciais administrativas em JavaScript, HTML, Firestore legível pelo cliente ou no repositório. Não criar uma palavra-passe paralela hardcoded. A forma exacta de configuração da conta proprietária será definida na Etapa 1.

**Critérios de aceitação da interface de entrada:**
- «ADM; JJB» aparece discretamente no ecrã de início de sessão normal e é clicável.
- O clique abre o formulário/fluxo de autenticação administrativa, não o painel.
- Sem sessão válida, com credenciais inválidas ou sem autorização de proprietário, não é possível consultar qualquer dado administrativo.
- Com sessão e autorização válidas, o painel abre correctamente.
- A navegação de regresso não termina nem altera indevidamente a sessão normal do aluno.
- O fluxo é responsivo e testado em telemóvel e computador.
