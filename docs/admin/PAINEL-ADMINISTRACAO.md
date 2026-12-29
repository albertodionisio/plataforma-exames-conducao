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
- Não codificar UID, email, tokens, palavras-passe ou segredos no frontend/repositório. O servidor valida a identidade proprietária através de `ADMIN_OWNER_UID`; o valor permanece privado nas variáveis de ambiente.
- Aplicar princípio de privilégio mínimo, registo de auditoria para acções administrativas e protecção dos dados pessoais. Mostrar apenas os dados pessoais necessários à gestão.
- Nenhuma acção destrutiva (apagar contas, alterar pagamentos/assinaturas manualmente ou reembolsar) será incluída sem especificação e autorização próprias.

## 3. Áreas do painel

1. **Visão geral:** estado dos serviços e indicadores principais.
2. **Utilizadores:** total de contas, novos registos, actividade e evolução por período; pesquisa e estado da conta, com acesso mínimo aos dados pessoais.
3. **Exames:** tentativas, resultados, aprovações/reprovações e evolução da actividade.
4. **Assinaturas:** plano, estado, início/fim, validade, renovações e expiração.
5. **Pagamentos:** transacções confirmadas, pendentes, falhadas e respectivos identificadores, datas e valores; impedir duplicação por referência/ID único.
6. **Receitas:** receita bruta, taxas reais do fornecedor e valor líquido apenas quando reconciliados; receitas publicitárias permanecem separadas.
7. **Publicidade:** estado/posições e receitas publicitárias apenas quando houver integração e dados comprovados; não misturar com receitas de assinaturas.
8. **Relatórios:** consulta por período, comparação, tabelas e possibilidade de exportação segura, a especificar na etapa própria.

## 4. Regra financeira

Para pagamentos de assinaturas efectivamente confirmados, activados e deduplicados:

- **Receita bruta:** soma dos montantes dos pagamentos confirmados no período.
- **Taxa ePay:** apenas a taxa real devolvida/registada pela ePay para cada transacção.
- **Valor líquido:** apenas o valor líquido real devolvido/registado pela ePay.
- **Receita líquida total:** só pode ser apresentada quando todos os pagamentos incluídos no total têm os campos reais necessários. Caso contrário, mostrar «não disponível / por reconciliar».
- Pagamentos pendentes, falhados, cancelados, reembolsados ou duplicados não entram na receita confirmada. Reembolsos e reversões devem ser identificados separadamente e ligados à transacção original.

**Não aplicar uma comissão fixa de 8%, nem calcular automaticamente 92% como líquido.** A taxa aproximada observada num teste foi esclarecida pelo proprietário como custo do fornecedor ePay, não como comissão da plataforma. Não substituir dados ausentes por estimativas.

A receita comercial de assinaturas e o registo do recebimento ePay são duas perspectivas da mesma operação. Nunca somar o valor do dashboard de assinaturas ao valor correspondente no dashboard ePay como se fossem receitas distintas.

## 4.1 Os três dashboards de receitas — execução sequencial

A fase actual contempla exactamente três dashboards, a concluir e validar um de cada vez, nesta ordem:

1. **Assinaturas ESTRADA-JB:** vendas pagas e activadas, renovações, receita bruta por plano/período, taxas ePay e líquido real quando completo. A distinção entre compra inicial e renovação só pode ser apresentada quando existir classificação fiável no registo; transacções históricas sem esse campo ficam como «sem classificação».
2. **ePay · Recebimentos:** pagamentos e estados do fornecedor, saldo/snapshots, taxas, líquido, referências e reconciliação entre registos locais e externos. Reutilizar a integração administrativa existente.
3. **AdCash · Publicidade:** receitas e métricas disponibilizadas pela Publisher Reporting API, por período e zona, com impressões/cliques e outras dimensões apenas quando a API as fornecer.

O dashboard de assinaturas é a primeira entrega. Só depois dos seus testes se inicia o dashboard ePay; o AdCash só começa depois de concluído e testado o ePay. A navegação pode ligar os três, mas cada fonte mantém os seus próprios dados e significado contabilístico. PawaPay, comissões de afiliados e outras áreas financeiras não fazem parte destes três dashboards desta fase e não devem atrasar nem ser confundidas com as receitas.

## 4.2 Contrato oficial ePay utilizado pelo dashboard

Documentação oficial: [Documentação da API ePay](https://painel.epay.co.mz/docs/api) e [Programadores ePay](https://epay.co.mz/programadores).

- Base URL: `https://checkout.epay.co.mz/api/v1`; autenticação `Authorization: Bearer` com chave privada no servidor.
- `GET /payments`: lista pagamentos criados por API, paginados com `limit` (máximo 100) e `starting_after`; os estados documentados são `pending`, `paid`, `failed` e `cancelled`.
- `fee` e `net_amount` são valores reais por pagamento e ficam disponíveis após pagamento; não estimar nem aplicar taxa fixa.
- `GET /balance` é apenas de leitura e devolve saldo `available`, `maturing` e `in_transit` (ou os respectivos campos em cêntimos), além de `currency` e `livemode`. A API não efectua levantamentos.
- O endpoint de listagem da API cobre pagamentos criados pela API; vendas por links, montra ou balcão podem não aparecer nessa listagem. O saldo da conta e a listagem de pagamentos têm, por isso, âmbitos diferentes.
- A sincronização existente `/api/admin/epay-sync` é reutilizada. O dashboard não cria outro endpoint Serverless nem executa operações de liquidação/levantamento.
- O dashboard mostra os registos locais da ESTRADA-JB com referência externa, ID ePay, método, estado, montante, taxa, líquido e data; permite filtrar, paginar, exportar a página CSV e iniciar a sincronização autenticada.
- O saldo só é considerado actualizado quando existe timestamp de sincronização. O ambiente (produção/teste) é apresentado para evitar confundir dados Sandbox com dinheiro real.

## 4.3 Contrato oficial AdCash — Publisher Reporting API v2 (pesquisa documental)

Documentação oficial: [AdCash Publisher Reporting API v2](https://support.adcash.com/en/articles/424-publisher-reporting-api-v-2).

- Base URL: `https://adcash.myadcash.com/api/v2`.
- A conta deve activar/criar o Reporting API token em Statistics → API Tokens. O token de longa duração é enviado no corpo de `POST /auth/token`; a resposta fornece `data.access_token` para usar como Bearer.
- O access token tem validade de 15 minutos; o limite documentado é 60 pedidos por minuto por token. A integração reutiliza/cacheia o token até perto da expiração, actualiza-o após HTTP 401 e aplica uma tentativa limitada com backoff após HTTP 429.
- `GET /publishers/reports` aceita `start_date`, `end_date`, `group_by`, `sort_by`, filtros por `zone`, `country`, `site` e `device_type`, e paginação `limit` + `offset` (ambos devem ser enviados quando um deles é usado).
- Dimensões documentadas: `zone`, `site`, `country`, `date`, `month`, `week`, `device_type`, `sub1`, `sub2`; máximo de duas dimensões por consulta. O intervalo inicial não pode ultrapassar 120 dias.
- Métricas documentadas: `earnings`, `clicks`, `impressions` e `unique_users`; a própria documentação avisa que impressões e visitantes únicos podem não estar disponíveis em algumas configurações de conta.
- `GET /publishers/balance` devolve saldo e moeda da conta. A resposta de exemplo da documentação usa EUR; a interface deve respeitar a moeda efectivamente devolvida, sem converter para MZN por estimativa.
- O relatório deve preservar os campos e a moeda da API, identificar período/dimensões, mostrar a última sincronização e não apresentar como zero uma métrica ausente. Receitas reportadas e saldo disponível são conceitos diferentes.
- O segredo deve ficar numa variável privada do backend (Render como único ambiente de backend e runtime do projecto; não usar Vercel como cópia de segurança), nunca no browser, HTML, logs ou Git. A integração só poderá apresentar dados reais depois de o proprietário criar o token e o configurar no ambiente de produção.
- O cliente server-side e o dashboard AdCash estão implementados e os testes automatizados terminaram SUCCESS no workflow Firebase. O código já está publicado no Render; a leitura real depende da criação do Reporting API token e da configuração privada `ADCASH_REPORTING_API_TOKEN` no backend Render. A variável não apareceu na listagem directa consultada, mas essa listagem não inclui grupos de ambiente ligados; confirmar no painel antes de concluir que está ausente.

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

**Regra de apresentação quando não existem novos registos:** se o intervalo seleccionado não tiver novos registos de utilizadores, não apresentar o indicador/lista/gráfico de novos registos vazio nem um valor artificial «0»; omitir esse bloco de informação. Não ocultar os restantes indicadores do painel que tenham dados. Se não houver dados para um módulo inteiro, manter o estado vazio discreto sem inventar conteúdo.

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

## 11. Lista consolidada de tarefas pendentes para concluir GER-048

Esta lista transforma as etapas anteriores em entregáveis verificáveis. Nenhum item abaixo deve ser considerado concluído apenas por estar documentado.

### A. Fechar a auditoria (Etapa 0)
- [ ] Inventariar campos reais e formatos de data em users, subscriptions, payment_transactions e exam_attempts.
- [ ] Confirmar cobertura histórica e timestamps utilizáveis.
- [ ] Mapear estados/transições de pagamento e assinatura, eventos repetidos, cancelamentos, reembolsos e estornos.
- [ ] Confirmar dados de liquidação/taxas ePay e separar valor calculado de valor liquidado.
- [ ] Identificar fonte de actividade real; sem fonte, mostrar registos e tentativas, sem inventar utilizadores activos.
- [ ] Confirmar fonte de receita publicitária; sem dados, indicar indisponibilidade.
- [ ] Entregar mapa de colecções, campos, estados, endpoints, lacunas e cálculos.

### B. Configurar e testar autorização do proprietário (Etapa 1)
- [ ] Confirmar de forma segura a conta Firebase do proprietário; não publicar UID/email/segredos.
- [ ] Escolher custom claim ou allowlist/configuração protegida no servidor.
- [ ] Definir procedimento seguro para atribuir/remover privilégio, sem password hardcoded.
- [ ] Proteger todos os endpoints administrativos no servidor, verificando token e privilégio.
- [ ] Negar sessão ausente, token inválido, utilizador comum e conta sem privilégio.
- [ ] Criar testes positivos/negativos, incluindo chamadas directas aos endpoints.
- [ ] Registar eventos administrativos sem tokens ou dados sensíveis.

### C. Construir backend de leitura e métricas (Etapa 2)
- [ ] Definir endpoints read-only para resumo, utilizadores, exames, assinaturas, pagamentos, receitas e relatórios.
- [ ] Implementar paginação, limites e validação dos filtros.
- [ ] Implementar filtros de 24h, 7, 15, 30 dias e intervalo personalizado, com fuso horário definido.
- [ ] Implementar comparação com período anterior equivalente e tratamento de períodos sem dados.
- [ ] Deduplicar por identificador/referência e incluir apenas pagamentos confirmados segundo fonte validada.
- [ ] Calcular bruto, comissão de 8% e líquido calculado de 92%, com regra de arredondamento em MZN.
- [ ] Tratar reembolsos/estornos e activação de assinatura se suportados; documentar lacunas.
- [ ] Testar estados, duplicados, datas-limite, moedas, arredondamento e cálculos.

### D. Implementar entrada e visão geral (Etapa 3)
- [ ] Integrar «ADM; JJB» discreto, semi-transparente e clicável no início de sessão normal.
- [ ] Criar ecrã próprio de autenticação administrativa e regresso ao início de sessão normal.
- [ ] Preservar a sessão normal do aluno; plano pago nunca concede privilégio.
- [ ] Abrir o painel apenas após autorização confirmada pelo servidor.
- [ ] Criar visão geral com indicadores reais e estados de carregamento/erro/vazio.
- [ ] Criar filtros e gráficos separados de utilizadores e receitas.
- [ ] Garantir responsividade em telemóvel e computador.

### E. Implementar módulos operacionais (Etapa 4)
- [ ] Consulta paginada/pesquisável de utilizadores, minimizando dados pessoais.
- [ ] Consulta de tentativas/resultados, distinguindo tentativas de utilizadores únicos.
- [ ] Consulta de assinaturas com plano, estado e datas, distinguindo pagamento de activação.
- [ ] Consulta de pagamentos com estado, referência, valor, moeda, datas e identificadores necessários.
- [ ] Manter tudo read-only; sem apagar contas, editar pagamentos/assinaturas ou reembolsar.

### F. Relatórios, publicidade e reconciliação (Etapa 5)
- [ ] Criar relatórios por período com indicadores e comparação.
- [ ] Definir/testar exportação segura, sem dados pessoais desnecessários.
- [ ] Mostrar receitas publicitárias separadamente apenas se houver fonte real.
- [ ] Reconciliar amostras e totais com Firestore/ePay e assinalar divergências.

### G. Segurança, testes e publicação (Etapa 6)
- [ ] Executar testes/workflows e guardar referências dos resultados.
- [ ] Testar acesso permitido/negado, incluindo chamadas directas aos endpoints.
- [ ] Rever regras Firestore, segredos, logs, paginação, privacidade e exposição de dados.
- [ ] Validar «ADM; JJB» e módulos em telemóvel e computador.
- [ ] Confirmar deployment de produção com conta proprietária e conta normal sem privilégios.
- [ ] Obter validação final do proprietário sobre indicadores, cálculos, filtros e apresentação.
- [ ] Só transferir itens para HISTORICO.md após evidência verificável.

### Bloqueios/decisões que dependem do proprietário
1. Confirmar a conta Firebase proprietária por método seguro; não enviar palavra-passe, token ou chave privada.
2. Confirmar a taxa operacional fixa de 8% até existir reconciliação ePay por transacção.
3. Definir «utilizador activo» se não existir fonte de actividade suficiente.
4. Decidir se exportação CSV entra no primeiro lançamento ou fica para uma fase posterior.


## 12. Fecho da auditoria — Etapa 0 (20/12/2026)

A auditoria do código da `main` identificou o seguinte contrato de dados. Os campos abaixo são os observados no código de criação/actualização e nos testes; não significam que todos os documentos históricos tenham todos os campos.

### 12.1 Colecções e campos observados

| Colecção | Chave/documento | Campos observados | Datas e limitações |
|---|---|---|---|
| `users` | UID Firebase | `uid`, `email`, `displayName`, `phone`, `photoURL`, `createdAt`, `updatedAt` | Perfil criado/actualizado no frontend; campos variam por método de autenticação. Timestamps Firestore esperados pelas regras, mas cobertura histórica ainda não foi medida. |
| `subscriptions` | UID Firebase | `uid`, `planCode`, `planName`, `exams`, `status`, `provider`, `providerEnvironment`, `lastPaymentTransactionId`, `startsAt`, `endsAt`, `graceUntil`, `updatedAt` | Datas Firestore Timestamp; documento substituído/renovado pelo fluxo de pagamento. Não há histórico completo de cada versão da subscrição nesta colecção. |
| `payment_transactions` | ID determinístico por UID + chave de idempotência | `uid`, `accountUid`, `planCode`, `planName`, `exams`, `amount`, `currency`, `durationDays`, `graceDays`, `status`, `provider`, `providerEnvironment`, `externalReference`, `idempotencyKey`, `createdAt`, `updatedAt`, `providerPaymentId`, `paymentUrl`, `paymentType`, `paidAt`, `subscriptionActivated` | Datas de servidor Firestore; `paidAt` é escrito quando o evento pago é aplicado. Valores guardados como texto decimal, moeda MZN. |
| `exam_attempts` | `{uid}__hist` e `{uid}__p{n}` | Histórico: `uid`, `kind`, `items`, `last`, `finished`; progresso: `uid`, `kind`, `n`, `state`, `updatedAt`. Itens incluem `id`, `n`, `certas`, `total`, `nota`, `at`, `hash`. | `at`/marcadores do histórico são milissegundos numéricos; progresso usa `updatedAt` numérico limitado pelo servidor. Histórico guarda no máximo 20 resultados por UID; não representa necessariamente todo o histórico de vida. |

### 12.2 Estados e transições observados

- Pagamento: `creating`, `pending`, `paid`, `failed`, `cancelled`. A repetição idempotente pode voltar a tentar um registo `failed` ou um `creating` expirado.
- `paid` e `subscriptionActivated` são dimensões distintas: pode existir pagamento confirmado cuja activação da subscrição ainda precise de ser concluída.
- Eventos ePay são autenticados por HMAC/assinatura temporal; referência externa, ID, valor e moeda são comparados com a transacção guardada. Eventos repetidos são tratados de forma idempotente.
- Subscrição: o código escreve `active` quando aplica um pagamento confirmado. A validade é calculada com `startsAt`, `endsAt` e `graceUntil`; não foi encontrado um histórico autónomo de estados anteriores.
- Não foram encontrados campos nem fluxo implementado de reembolso/estorno no contrato inspeccionado. Não deduzir reembolsos a partir de estados que não existem.

### 12.3 Endpoints e fronteiras de confiança

- `api/payments/create.js`: cria transacção e fixa o UID autenticado; o UID recebido no corpo não determina o beneficiário.
- `api/payments/callback.js` e `api/payments/webhook.js`: validam assinaturas e aplicam eventos do fornecedor.
- `api/payments/status.js`: permite ao titular consultar apenas a sua transacção.
- `api/sync/state.js`: autentica Firebase e passa exclusivamente `user.uid` à camada de sincronização.
- `lib/epay.js`: contém validação Firebase ID token, validação ePay, aplicação idempotente de pagamentos e acesso Admin SDK.
- `firestore.rules`: leitura de perfil, subscrição, tentativas e pagamentos limitada ao próprio UID; escrita de subscrições, tentativas e pagamentos negada ao cliente.

### 12.4 Lacunas confirmadas

1. Não foi feita contagem/inspecção integral dos documentos Firestore em produção; a auditoria do repositório não prova cobertura nem qualidade dos dados reais.
2. A documentação oficial ePay confirma os campos `fee` e `net_amount` por pagamento, consulta individual `GET /v1/payments/{id}`, listagem paginada `GET /v1/payments` e saldo `GET /v1/balance`. A integração do painel ainda precisa de sincronizar o histórico e consultar o saldo. Não estimar a taxa.
3. `exam_attempts` limita o histórico a 20 itens por utilizador; não serve como arquivo completo de tentativas.
4. Não existe fonte de actividade de navegação/sessão que permita definir utilizadores activos. Registos, tentativas e utilizadores activos devem continuar separados.
5. Não foi encontrada fonte de receita publicitária confirmada. Não incluir receita de anúncios no total.
6. Datas de perfil e pagamentos têm campos próprios; a consistência e cobertura dos documentos antigos requerem verificação no Firestore real antes de qualquer reconciliação definitiva.

**Resultado:** Etapa 0 concluída no âmbito de auditoria do código e documentação do modelo conhecido, com as lacunas acima explicitadas. A verificação directa de cobertura histórica e liquidação permanece uma dependência de dados de produção, não uma suposição.



## 13. Execução das Etapas 1 e 2 — primeira entrega técnica (20/12/2026)

### Etapa 1 — mecanismo server-side preparado, activação bloqueada

- Criado `lib/admin.js`: reutiliza a validação do Firebase ID token com revogação e compara o UID autenticado com `ADMIN_OWNER_UID`, variável exclusivamente do ambiente servidor.
- A autorização falha fechada: se `ADMIN_OWNER_UID` não estiver configurada, responde com erro 503; se a sessão for inválida, a autenticação é recusada; se o UID não corresponder, responde 403.
- Nenhum UID, email, token ou segredo foi colocado no código.
- Criados testes de ausência de configuração, sessão inválida, proprietário autorizado e utilizador comum.
- O CI Firebase foi actualizado para executar estes testes e verificar a sintaxe dos novos módulos/endpoints.

**Estado:** implementação-base e testes escritos; não activar nem declarar Etapa 1 concluída até o proprietário configurar `ADMIN_OWNER_UID` no ambiente de produção e o CI confirmar os testes. O valor deve ser configurado directamente no painel de variáveis do projecto, nunca enviado no chat nem guardado no GitHub.

### Etapa 2 — primeira camada read-only implementada

- Criado `api/admin/overview.js`, protegido pela autorização da Etapa 1. Disponibiliza resumo por período: 24h, 7, 15, 30 dias ou intervalo personalizado.
- Criado `lib/admin-metrics.js` para validar períodos, converter MZN em cêntimos, deduplicar pagamentos e calcular bruto, taxas e líquido apenas a partir de valores reais ePay guardados, com comparação com período anterior.
- O resumo inclui registos de utilizadores (o bloco de novos registos só existe quando há pelo menos um), tentativas disponíveis no histórico, subscrições activas actuais, pagamentos confirmados/pendentes/falhados e valores financeiros ePay disponíveis.
- Criado `api/admin/list.js` para consulta paginada read-only dos módulos utilizadores, exames, assinaturas e pagamentos, com limite máximo de 100 por página e projecção de campos reduzida. Criados índices Firestore compostos para consultas de pagamentos por estado/data e histórico de exames por UID.
- Não são expostos links de checkout, chaves de idempotência, tokens ou respostas completas dos exames nas listagens.
- A resposta identifica expressamente que liquidação ePay, reembolsos/estornos e receitas publicitárias não estão disponíveis nas fontes auditadas.
- O histórico de exames é limitado a 20 itens por utilizador; os números de tentativas são apresentados com essa limitação.

**Estado:** primeira camada de endpoints e cálculos implementada no código. O workflow «Validar integração Firebase» run 3321 passou no commit `a653baffece26d9b8b366dc76a066d8f2fc9090e`; a activação continua dependente de `ADMIN_OWNER_UID` no ambiente de produção, e a validação contra dados reais/reconciliação ePay permanece pendente. A interface inicial e a entrada «ADM; JJB» estão documentadas na secção 14; gráficos e filtro personalizado na interface ainda não estão concluídos. A Etapa 2 não deve ser marcada como integralmente concluída antes da validação dos endpoints e dos dados.



## 14. Interface inicial e autenticação Google existente — 20/12/2026

- A entrada discreta «ADM; JJB» aparece no ecrã de início de sessão normal.
- O clique abre o fluxo administrativo, mas **não cria credenciais próprias**: reutiliza exactamente a autenticação Firebase e o botão Google «Continuar com Google» que já existe no login normal.
- Depois do login, a aplicação obtém o Firebase ID token da sessão e consulta o endpoint administrativo. A autorização final continua exclusivamente no servidor através de `ADMIN_OWNER_UID`; conta autenticada sem UID autorizado recebe recusa.
- A interface inicial apresenta visão geral, indicadores operacionais e valores financeiros ePay reais quando disponíveis; sem estimativa de taxa fixa ou líquido, e módulos de utilizadores, exames, assinaturas e pagamentos em modo de leitura.
- A sessão normal não é terminada para abrir o painel; existe ligação para regressar à plataforma.
- **Limitações de publicação:** não foi possível configurar `ADMIN_OWNER_UID` sem o UID confirmado da conta proprietária e sem acesso às variáveis do ambiente de produção. Até essa configuração, o endpoint falha fechado com 503. O código não contém UID, email, password ou token hardcoded. CI, deployment e validação visual real ainda têm de ser confirmados.


## 15. Auditoria complementar da API ePay e correcção financeira — 20/12/2026

- A documentação oficial consultada confirma que o objecto pagamento contém `fee` (taxa ePay) e `net_amount` (valor líquido da loja), ambos nulos até ao pagamento. Também confirma `GET /v1/payments/{id}`, `GET /v1/payments` com cursor e filtros, e `GET /v1/balance` com saldo disponível, em maturação e em trânsito.
- O código anterior calculava taxa fixa de 8% e líquido de 92% em `lib/admin-metrics.js`; esse cálculo foi removido. Agora apenas valores efectivamente recebidos da ePay podem compor os totais de taxa/líquido.
- `lib/epay.js` guarda os campos reais recebidos nos callbacks/consultas como `providerFee` e `providerNetAmount`, identificando origem e data quando ambos estão presentes. `api/admin/overview.js` e `api/admin/list.js` apresentam os campos e a cobertura da reconciliação.
- Teste `scripts/testar-admin-metrics.js` actualizado para garantir que transacções sem taxa/líquido não produzem estimativas.
- **Não concluído:** endpoint administrativo para saldo e sincronização histórica paginada, interface com gráficos/relatórios/filtros completos e validação em produção. O deployment observado para o último commit desta sequência estava QUEUED.


## 16. Separação do acesso normal e administrativo — 20/12/2026

- A entrada «ADM; JJB» abre a rota dedicada `#/admin-login`, distinta de `#/entrar`.
- A página ADM apresenta campo para email/Gmail ou número de telefone, campo de palavra-passe e o botão Google normal «Continuar com Google». Não permite criar contas a partir do acesso administrativo e permite regressar ao login normal.
- A autenticação usa os métodos Firebase já existentes. Depois da autenticação, o painel só é servido se o UID validado pelo backend corresponder a `ADMIN_OWNER_UID`. A entrada pela página normal nunca define por si só o modo administrativo; o proprietário que entra normalmente permanece utilizador normal.
- A navegação do painel inclui Visão geral, Utilizadores, Assinaturas, Pagamentos e Relatórios. Não existe uma secção «Exames». O módulo Exames e as métricas de tentativas foram retirados da interface.
- A separação da rota não substitui a autorização server-side; o backend continua a ser a fronteira de segurança.
- Implementação em `app.js`, commit `b90400f`. Faltam testes manuais dos dois percursos, dos métodos de autenticação e da recusa de conta não proprietária.


## 17. Gráficos de crescimento e evolução — implementação no código (20/12/2026)
- A visão geral passa a solicitar `/api/admin/analytics`, endpoint read-only protegido por `authenticatedOwner`.
- Os gráficos de linhas mostram crescimento de utilizadores, assinaturas iniciadas, pagamentos confirmados e receita bruta paga, com comparação percentual face ao período anterior equivalente. Períodos suportados pela interface: 24h, 7, 15 e 30 dias.
- Os pontos usam timestamps e valores dos documentos reais. Gráficos sem actividade positiva não são apresentados; não são gerados dados artificiais.
- A interface financeira foi corrigida para não chamar taxa ePay de comissão da plataforma nem calcular 8%/92%; apresenta taxa e líquido reais quando disponíveis e «Por reconciliar» quando ausentes.
- Limitação: o documento `subscriptions` é actual por utilizador; `startsAt` não fornece histórico completo de renovações. A série de assinaturas não deve ser interpretada como histórico de todas as adesões/renovações.
- A linha de receita mostra bruto pago. Taxa ePay e valor líquido continuam dependentes da presença dos valores reais por transacção.
- **Estado de validação:** ainda é necessário executar CI, confirmar se as consultas requerem índices compostos adicionais e verificar o deployment e a apresentação em produção.

## 18. Módulos operacionais — pesquisa, filtros, detalhe e paginação (20/12/2026)

- `api/admin/list.js` mantém a autorização do proprietário e agora aceita pesquisa textual limitada, filtros por estado, plano e datas, consulta de um registo por ID e paginação com cursor.
- A pesquisa percorre no máximo 5.000 documentos por pedido para evitar leituras ilimitadas; se atingir o limite, a resposta sinaliza que o utilizador deve refinar os critérios. A pesquisa é uma correspondência textual nos campos projectados, não um motor de pesquisa indexado.
- A interface de Utilizadores, Assinaturas e Pagamentos tem filtros, tabela com colunas próprias, detalhes expansíveis e navegação anterior/seguinte.
- A consulta de detalhes devolve apenas os campos da projecção administrativa, não o documento Firestore completo. O painel permanece read-only.
- **Validação por fazer:** CI, sintaxe, consultas reais, índices Firestore e experiência móvel. A implementação não significa que a etapa do painel esteja concluída.


## 19. Relatórios operacionais — primeira implementação (20/12/2026)

- A navegação inclui «Relatórios», que consulta o endpoint protegido de visão geral e apresenta utilizadores registados, novos registos quando existentes, subscrições activas e estados de pagamentos para o período seleccionado.
- O relatório não calcula taxa nem líquido ePay; essa etapa continua separada e depende de reconciliação financeira.
- O relatório usa os períodos já disponíveis no selector geral (24h, 7, 15 e 30 dias). O intervalo personalizado e a exportação CSV estão implementados na interface; a exportação contém apenas indicadores operacionais e não inclui dados pessoais.
- A secção Publicidade permanece adiada para a etapa final, conforme ordem definida pelo proprietário.


## 20. Revisão da primeira fase — estado consolidado (20/12/2026)

- A variável `ADMIN_OWNER_UID` foi configurada pelo proprietário no ambiente de produção. O valor permanece apenas no gestor de variáveis e não deve ser copiado para código, documentação ou chat.
- O endpoint `api/admin/list.js` oferece pesquisa textual limitada, filtros por estado/plano/datas, detalhe por ID e paginação por cursor nos módulos Utilizadores, Assinaturas e Pagamentos.
- A interface limpa os filtros ao mudar de módulo, para impedir que filtros de pagamentos contaminem a consulta de utilizadores.
- A projecção de pagamentos preserva valores zero válidos, incluindo fee ou net iguais a zero.
- Foi actualizado o teste de autorização para reflectir os rótulos financeiros actuais e a ausência do módulo Exames. Foi criado `scripts/testar-admin-list.js` para testar paginação, pesquisa, detalhe, limite e recusa de acesso; o workflow Firebase foi actualizado para executar este teste.
- **Ainda não validado:** consultas em Firestore de produção, login real do proprietário, recusa de uma conta normal e leitura de dados reais AdCash. O código administrativo é publicado e executado no backend Render `estrada-jb-api`; Vercel não é usado neste projecto.
- O painel só será considerado concluído após CI verde, verificação de dados reais e validação visual em telemóvel/computador. A fase financeira e a fase de gráficos continuam separadas; publicidade permanece na última etapa.


## 21. Intervalo personalizado e exportação de relatórios (20/12/2026)

- O selector geral do painel inclui 24h, 7, 15, 30 dias e intervalo personalizado.
- O intervalo personalizado envia datas UTC para os endpoints protegidos de resumo e analytics; o fim do período é limitado ao momento actual para não pedir dados futuros.
- A secção Relatórios exporta CSV com indicadores operacionais. A geração protege contra fórmulas de folhas de cálculo iniciadas por `=`, `+`, `-`, `@`, tabulação ou retorno de carro. O ficheiro não inclui nomes, emails, telefones nem UIDs.
- A exportação e o filtro foram acrescentados ao teste estático da interface. A validação funcional em browser e o CI continuam necessários.


## 4.4 Decisão de apresentação financeira do proprietário (25/12/2026)
- A área **AdCash · Publicidade** mantém integralmente o conceito e os relatórios existentes: ganhos, saldo, impressões, CPM quando disponível, cliques, zonas e dimensões suportadas pela API. Não aplicar a simplificação financeira a este módulo.
- A **Visão geral** e os módulos **ePay · Recebimentos / Receitas** devem priorizar apenas informação financeira: bruto, taxas reais, líquido real, número de pagamentos confirmados, receita por plano, pagamentos por ano e movimentação do saldo ePay.
- Períodos suportados nos relatórios financeiros: 24 horas, 7, 15 e 30 dias, ano actual, ano anterior, todo o histórico e intervalo personalizado.
- A agregação anual utiliza `paidAt` e pagamentos confirmados/activados, com deduplicação por referência/ID. Taxa e líquido por plano/ano só são totais quando todos os pagamentos desse grupo têm os campos reais; não preencher lacunas com estimativas.
- «Actualizar dados» inicia a sincronização administrativa paginada ePay (`POST /api/admin/epay-sync`), percorre os cursores, actualiza o snapshot de saldo e volta a consultar o resumo. O estado visual deve distinguir a sincronização em curso, conclusão e erro.
- O painel geral não deve voltar a incluir contagens de utilizadores, exames ou actividade operacional como indicadores principais de receita. Os gráficos gerais ficam limitados a pagamentos e receita.
- Esta decisão substitui, para a visão geral ePay/Receitas, a lista genérica de indicadores operacionais descrita na secção 5 anterior. Não altera os módulos de gestão de utilizadores, assinaturas e pagamentos, nem o dashboard AdCash.

## 10. GER-054 — Formas de pagamento: PayTED e ePay

A área administrativa tem uma nova secção «Formas de pagamento», com cartões separados para PayTED e ePay, links para os portais oficiais e estados de configuração consultados no backend.

- PayTED: teste de conectividade de leitura, sem criar cobrança ou transferência. A chave privada, App ID e webhook secret são configurados apenas nas variáveis privadas do backend Render.
- ePay: mantém-se como fornecedor existente para checkout, recebimentos e reconciliação. A nova página não altera nem substitui o fluxo ePay.
- O estado de chave configurada não equivale a aprovação comercial nem a integração activa de checkout.
- Os levantamentos B2C PayTED continuam bloqueados até aprovação expressa do fornecedor e confirmação do contrato/API; não são executados pagamentos reais nesta etapa.
- Especificação operacional, variáveis e limites: [PAYTED-INTEGRACAO.md](PAYTED-INTEGRACAO.md).

## 11. GER-054 — Fornecedores C2B/B2C PayTED e ePay

A página «Formas de pagamento» separa os dois papéis da PayTED:
- C2B: receber pagamentos dos alunos para assinaturas, por checkout PayTED.
- B2C: transferir o valor líquido de pedidos de levantamento aprovados para M-Pesa/e-Mola.

O checkout PayTED é opcional e só é escolhido por `SUBSCRIPTION_PAYMENT_PROVIDER=payted`; por omissão, as assinaturas continuam na ePay. O webhook PayTED é `https://estrada-jb-api.onrender.com/api/payments/payted-webhook`. O painel valida localmente a presença de credenciais e App ID, mas não afirma teste de rede sem endpoint de health documentado.

No painel de afiliados, o botão «Enviar PayTED» só aparece quando a chave privada está configurada e as flags B2C estão activadas/aprovadas. O pedido tem de estar previamente aprovado. Tentativas com resultado incerto ficam bloqueadas para evitar duplicações; o proprietário confirma a transferência no portal PayTED e regista a referência antes de fechar o pedido.

A ePay permanece o fornecedor por omissão. Não alterar os seus fluxos, preços, planos ou reconciliação. Ver [PAYTED-INTEGRACAO.md](PAYTED-INTEGRACAO.md) para endpoints, variáveis, termos, taxas e limites.
