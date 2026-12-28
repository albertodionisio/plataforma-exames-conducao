# REGRAS — decisões do dono e regras do repositório

## Regra permanente de alojamento e operações — decisão do proprietário (28/12/2026)

**Neste projecto ESTRADA-JB, Render é a plataforma oficial e obrigatória para alojamento, execução, configuração, publicação, deployments, logs, métricas, variáveis de ambiente, serviços e operações de infraestrutura.** Sempre que uma tarefa técnica exigir uma plataforma de alojamento/servidor, usar Render. Não escolher Vercel, Netlify, Railway, Heroku, OCI ou outro fornecedor como alternativa para este projecto.

- Frontend: Render Static Site `estrada-jb` — `https://estrada-jb.onrender.com` — serviço `srv-dcj9geugekts7396us5g`.
- Backend/API: Render Web Service `estrada-jb-api` — `https://estrada-jb-api.onrender.com` — serviço `srv-dcj9k26gekts7397af4g`.
- Ambos estão ligados ao repositório `albertodionisio/plataforma-exames-conducao`, branch `main`, com auto-deploy por commit.
- O backend Render é um serviço existente criado/gerido directamente no Render. Não criar um segundo serviço nem alterar o Blueprint para o adoptar sem auditoria e autorização explícita.
- Configurar variáveis privadas, segredos, comandos, health checks, deploys, logs e estado dos serviços no Render. Nunca copiar segredos para GitHub, código cliente, logs ou chat.
- O GitHub `main` continua a ser a fonte de verdade do código; Render é a plataforma de runtime e publicação. GitHub Actions continua a ser usado para CI/testes.
- Vercel não é plataforma de alojamento, build, preview, API ou fallback deste projecto. Referências Vercel antigas são históricas e não autorizam novos deployments nem alterações. Não usar ferramentas Vercel para este projecto.
- Se uma integração ou documentação ainda indicar Vercel como ambiente principal, backup, destino de API, cache, domínio de produção ou local para configurar segredos, corrigir essa referência para Render e confirmar o impacto técnico antes de editar configurações.
- Excepções: apenas serviços externos que o proprietário escolheu para funções próprias, como GitHub Actions, Firebase, ePay e AdCash; isto não altera a regra de que o alojamento e a infraestrutura da aplicação são Render.

Esta regra aplica-se a todas as sessões, instruções, documentação, código, workflows e decisões técnicas do repositório.

Não reabrir estas decisões sem o dono pedir.

## Produto
- **Designação oficial:** usar «exame/exames» em toda a interface, catálogo, planos, documentação e comunicação da plataforma. Não reduzir a apresentação do produto a uma simples ferramenta de treino.
- **Nomes oficiais da interface:** seguir integralmente `docs/GUIA-NOMENCLATURA.md` para menus, páginas, acções, resultados, ajuda e documentação. Não criar funcionalidades apenas por constarem da tabela; identificadores técnicos e referências históricas são preservados quando necessário.
- Nome provisório: **ESTRADA**. Muda-se só em `config.js`.
- Exames de condução em Moçambique: 25 perguntas, cronómetro de 60 minutos, sem indicação de certo/errado nem explicação durante a realização; 0,8 valores por resposta certa e limiar de aprovação de 18 valores. Depois da submissão, apresentar resultado final e permitir revisão comentada de todas as perguntas.
- Catálogo de 51 exames; 3 grátis. Os planos Básicos desbloqueiam os Exames 1–25 e os planos Completos (semanais ou mensais) desbloqueiam os Exames 1–51.
- Planos e preços: ficam em `config.js` (Free, Semanal Básico, Semanal Completo, Mensal Básico, Mensal Completo). Alterar preços ou planos só com aprovação do dono.
- As perguntas são reescritas; o site não usa o conteúdo do APK original (esse fica em `original/`, só para consulta).
- **Documento técnico único:** `docs/ESTRADA_Especificacao_Tecnica.md` (especificação técnica com o modelo de assinaturas e monetização dentro). Não existe um segundo documento; qualquer alteração faz-se nele.

## Contas, autenticação e assinaturas
- **Regra HISTÓRICA SUPERADA (27/11/2026):** as instruções seguintes sobre Firebase Authentication e Previews Vercel aplicavam-se à antiga publicação Vercel e NÃO devem ser executadas. Desde 28/12/2026, Render é a única plataforma de alojamento/publicação; testar Google login no domínio `https://estrada-jb.onrender.com`. Preservar domínios Firebase existentes até auditoria/autorização, mas não criar previews Vercel.
- **Regra histórica para Firebase Authentication e Previews Vercel (não operacional):** não usar os URLs únicos de cada deployment Preview para testar o login Google. Esses URLs mudam a cada actualização e provocam o erro «Este domínio ainda não está autorizado no Firebase Authentication». Para todos os Previews da branch `feat/firebase-full-migration`, usar o alias estável da branch: `plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app` (URL completa: `https://plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app`). Esse domínio deve permanecer em Firebase Authentication → Settings → Authorized domains. Antes de entregar um link de Preview para validação de autenticação, confirmar que o link é o alias estável da branch e que o domínio consta na allowlist; nunca enviar o URL único do deployment para esse teste. Preservar os domínios já autorizados (incluindo `localhost`, `plataforma-exames-conducao.firebaseapp.com` e `plataforma-exames-conducao.web.app`); não remover nem substituir entradas existentes. Se o alias estável mudar, parar e pedir autorização/actualização única da allowlist antes de continuar os testes Google. Não alterar domínios nem configurações Firebase de produção sem autorização explícita.
- O registo por email não exige confirmação obrigatória: depois de indicar nome, email e palavra-passe, a conta é criada e a sessão inicia imediatamente. O sistema não deve bloquear o acesso por `email_verified`. A recuperação da palavra-passe continua a depender do acesso à caixa de correio indicada.
- O registo e login por número de telefone não exigem SMS/OTP. O utilizador pode usar um número de familiar ou de outra pessoa; o sistema não deve afirmar que o número pertence ao titular da conta. Aplicar validação de formato, limites anti-abuso e protecção das credenciais.
- Para pagamentos, a conta beneficiária é sempre a conta ESTRADA-JB autenticada que iniciou o checkout. O utilizador pode pagar com M-Pesa ou outro meio pertencente a familiar/terceiro; não exigir correspondência entre o número/titular do meio de pagamento e o contacto da conta.
- O backend deve fixar o UID da conta e o plano na transacção antes de encaminhar para a ePay. Só a confirmação válida do pagamento activa a assinatura em `subscriptions/{uid}` dessa mesma conta. O número do pagador nunca determina a conta beneficiária. Referências únicas, validação de valor/moeda/estado/assinatura do callback e idempotência são obrigatórias.

## Avaliação e revisão dos exames
- **Confirmação do dono (2026-12-04):** o catálogo de exames já se encontra embaralhado conforme pretendido. A dúvida levantada sobre os exames 31 a 51 dizia respeito às imagens das situações apresentadas nas perguntas: antes essas imagens não estavam ilustradas; actualmente já estão apresentadas e o dono confirmou que o resultado está conforme pretendido. Não alterar a ordem nem a distribuição dos exames por causa dessa dúvida.
- O candidato deve concluir o exame completo antes de ver a classificação. Durante a realização, não revelar se cada alternativa está certa ou errada e não apresentar explicações.
- A ordem das 25 perguntas é embaralhada independentemente em cada nova tentativa; a ordem, as respostas e o progresso ficam guardados para que a retoma, o reload e a revisão preservem exactamente a sequência apresentada.
- Submeter quando o candidato terminar as 25 perguntas ou quando o cronómetro chegar a zero. Guardar as respostas seleccionadas e contabilizar também as perguntas em branco.
- No resultado, apresentar nota obtida em valores, número de certas, erradas e em branco, e estado final. Aprovado: nota igual ou superior a 18/20; reprovado: nota inferior a 18/20.
- A indicação visual do resultado deve ser um semáforo gráfico real, com luz verde acesa para APROVADO e luz vermelha acesa para REPROVADO. Mostrar sempre a nota junto do estado; exemplos: 18,4 valores — APROVADO; 17,6 valores — REPROVADO.
- Disponibilizar a acção «Rever exame». A revisão deve preservar a pergunta e a ordem efectivamente apresentadas, a imagem correspondente e a alternativa escolhida pelo candidato; mostrar a resposta correcta e uma explicação pedagógica/contextual clara. Assinalar explicitamente perguntas não respondidas. Mostrar explicação mesmo quando o candidato acertou, para consolidar a aprendizagem.
- Não apresentar feedback de correcção durante o exame. O modo de estudo mantém-se, mas a aprendizagem comentada ocorre depois da submissão, na revisão.

## Finalidade dos exames e forma das perguntas
- **Decisão do dono (2026-11-13):** todos os exames servem para treinar o candidato para o exame e também para o fazer aprender. A parte de aprendizagem concretiza-se sobretudo na revisão depois da submissão.
- As perguntas avaliam a **situação que a matéria trata** (por exemplo, o que fazer perante excesso de velocidade, quem cede passagem numa rotunda), e nunca o número ou o nome de um artigo. Não se pergunta «que artigo fala de…».
- As explicações descrevem o **contexto e o motivo da regra** na situação em causa, para o candidato perceber e conseguir aplicar na estrada. Não citam artigos nem números de artigos; esses ficam só no mapa de rastreabilidade de cada exame (`docs/referencias-exames/`).
- Estas regras aplicam-se a todos os exames, tanto aos modelados a partir do APK como aos de conteúdo original.
- **Como escrever:** ver `docs/GUIA-PERGUNTAS.md` (estrutura da pergunta, alternativas, explicação, exemplos) e verificar com `node scripts/auditar-estilo.js N`.

## Interface e identidade visual
- **Não utilizar emojis na interface do ESTRADA.** Substituir emojis usados como elementos visuais por ícones próprios e consistentes, adequados à função e ao local onde aparecem (por exemplo: navegação, acções, categorias, estados e funcionalidades).
- Os ícones devem pertencer a um conjunto visual coerente, manter estilo, espessura e proporções consistentes e ser legíveis em ecrãs pequenos. Usar ícones básicos e reconhecíveis, adequados à função e ao local exacto onde aparecem, com tamanho equilibrado (nem demasiado pequenos nem demasiado grandes). Preferir SVG ou ficheiros de ícones próprios; não usar emojis como substitutos de ícones.
- Não alterar a interface ou ficheiros partilhados reservados por outra tarefa. A remoção/substituição dos emojis deve ser planeada numa tarefa própria, com auditoria dos locais onde aparecem e validação visual em telemóvel.

## Repositório
- **Este repositório é a fonte principal do projecto.** O que for decidido ou concluído regista-se aqui (`PENDENTE.md`, `HISTORICO.md`, `REGRAS.md`).
- **Nunca guardar** aqui: chaves, tokens, passwords nem ficheiros `.env`. O APK original está em `original/` (decisão do dono, 2026-11-09), só como referência de trabalho. Também não escrever segredos em issues, commits ou mensagens de commit.
- Tokens do GitHub: o dono cria um só para este repositório (Contents: Read and write, validade curta). Nenhuma sessão o escreve em ficheiros.
- O banco de perguntas privado só entra quando o repositório for privado (`dados-privados/` está no `.gitignore`).

## Trabalho com várias sessões
- Regras em `INSTRUCOES.md`. Resumo: ler antes, reservar antes de trabalhar, apagar do `PENDENTE.md` e registar no `HISTORICO.md` ao concluir, nunca duplicar.

## Estratégia de execução e lançamento do projecto

A prioridade definida pelo dono é **terminar o ESTRADA e lançá-lo**, avançando de forma contínua até existir uma versão completa, integrada e pronta para utilização. O objectivo não é manter o projecto indefinidamente em ciclos de planeamento ou aperfeiçoamento de módulos isolados.

### Ordem de execução obrigatória

1. **Concluir os 50 exames:** desenvolver e integrar os exames 1 a 50, com perguntas, alternativas, respostas, explicações e imagens correspondentes, respeitando as regras de conteúdo e validação.
2. **Completar o produto:** implementar e integrar as funcionalidades previstas para a aplicação, incluindo experiência de exame, resultados e revisão, contas, assinaturas, pagamentos e os restantes componentes da especificação.
3. **Preparar para funcionamento real:** cada componente deve ficar funcional e testável. Quando a activação depender de credenciais, contratos, aprovação comercial ou serviços externos, deixar a integração tecnicamente preparada, documentada e com os requisitos de activação explícitos. Nunca apresentar uma integração apenas preparada como se estivesse activa.
4. **Auditoria global e estabilização:** depois de concluído o âmbito funcional do produto e os 50 exames, iniciar uma fase coordenada de auditoria integral, testes de ponta a ponta, verificação de segurança, compatibilidade móvel/Android, desempenho, acessibilidade e correcção dos problemas encontrados.
5. **Lançamento:** preparar a versão Android de produção, validar o processo de instalação e actualização, completar os requisitos operacionais e publicar/disponibilizar a aplicação.

### Como avançar sem perder qualidade

- Não interromper continuamente o desenvolvimento para aperfeiçoamentos cosméticos ou auditorias globais prematuras. Registar melhorias não críticas para a fase de auditoria e continuar para a próxima entrega.
- Não adiar verificações essenciais que evitem erros factuais, perda de dados, falhas de segurança, incompatibilidades ou regressões graves. Cada tarefa deve passar os testes mínimos relevantes antes de ser integrada.
- Preservar as funcionalidades já concluídas: alterações novas não podem quebrar o que já funciona. Fazer verificações de regressão proporcionais ao risco, sem transformar cada entrega numa auditoria total.
- Distinguir claramente: implementado, integrado, testado, dependente de configuração externa e efectivamente activo.
- Não declarar o projecto pronto para lançamento enquanto existirem funcionalidades obrigatórias por implementar, exames por concluir ou bloqueios críticos por resolver.
- Todas as sessões devem seguir esta prioridade, consultar o estado real no GitHub e escolher a próxima tarefa disponível sem duplicar trabalho.

**Critério final:** o projecto só é considerado concluído quando os 50 exames e o âmbito funcional acordado estiverem integrados, testados, preparados para operação real, e a auditoria global tiver resolvido ou formalmente identificado todos os bloqueios ao lançamento.
