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