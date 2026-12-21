# Comprovativos

Capturas de ecrã enviadas pelo dono (Borja) como **comprovativo** do estado real do Firebase, para qualquer sessão (Claude, ChatGPT) as consultar. Não são tarefas nem decisões: o que for decidido regista-se em `REGRAS.md`, `PENDENTE.md` e `HISTORICO.md`.

- **Projecto Firebase:** `plataforma-exames-conducao`, plano Spark (sem custos), consola Authentication.
- **Data das capturas:** 2026-11-26, entre as 13:57 e as 14:00 (hora de Maputo).
- **Privacidade:** o repositório é público. Na captura 01 foram escondidas as colunas «Identificador» (e-mails e telefones) e «UID do usuário». Nas outras não há dados pessoais.
- O site é estático: estes ecrãs mostram a configuração do Firebase, não ficheiros do repositório.

| Ficheiro | O que mostra |
|---|---|
| `..._01-usuarios-ocultado.jpg` | Separador **Usuários**: 10 utilizadores (1 a 10 de 10), criados entre 16 e 20 de Novembro. A maioria entra com o fornecedor Google; alguns também com e-mail/senha; um só com e-mail/senha; uma linha sem fornecedor visível. Aviso do Firebase sobre o fim do suporte a Dynamic Links (autenticação por link de e-mail em apps móveis e Cordova no OAuth de apps da Web). |
| `..._02-metodo-de-login.jpg` | Separador **Método de login**: **E-mail/senha** ativado e **Google** ativado. A autenticação multifator por SMS aparece como recurso avançado que exige upgrade (Identity Platform). |
| `..._03-modelo-verificacao-de-email.jpg` | **Modelos**: e-mail «Verificação de endereço de e-mail». Remetente `noreply@plataforma-exames-conducao.firebaseapp.com`, nome do remetente «não fornecido», assunto «Verify your email for %APP_NAME%». |
| `..._04-modelo-redefinicao-de-senha.jpg` | **Modelos**: e-mail «Redefinição de senha». Assunto «Reset your password for %APP_NAME%». |
| `..._05-modelo-alteracao-de-email.jpg` | **Modelos**: e-mail «Alteração de endereço de e-mail». Assunto «Your sign-in email was changed for %APP_NAME%». |
| `..._06-modelo-notificacao-mfa.jpg` | **Modelos**: «Notificação de registro da autenticação multifator». Assunto «You've added 2 step verification to your %APP_NAME% account.» |
| `..._07-uso.jpg` | Separador **Uso**: utilizadores activos por dia (pico de 6), por mês (10, acumulado, período de facturação de 1 de Nov a 1 de Dez) e uso de SMS (nenhum dado). |

## Observações para quem for usar isto
- Nas capturas 03 a 06, o **idioma do modelo está em inglês**: os e-mails de verificação, redefinição de senha e alteração de e-mail saem em inglês. O modelo de verificação por SMS também existe na lista, sem estar aberto.
- O **nome do remetente não está definido** («não fornecido»); o endereço é o `noreply` do domínio `firebaseapp.com`.
- Estes pontos descrevem só o que as capturas mostram. Não foram confirmados no Firebase por nenhuma sessão.

## Rede de anúncios: website registado (2026-12-19)

Captura enviada pelo dono (Borja) como comprovativo de que o site foi registado numa rede de anúncios para monetização. **A captura não mostra o nome nem o logótipo da rede**; o separador chama-se «Websites».

| Ficheiro | O que mostra |
|---|---|
| `2026-12-19_rede-de-anuncios_website-adicionado.png` | Mensagem «Website - 1680376 is saved successfully!». Lista com 1 website: ID **1680376**, nome **ESTRADA-JB**, endereço `https://plataforma-exames-conducao.vercel.app`, categoria **Business & Finance**, criado em **19/12/2026**. Há ícones de editar e apagar, e um botão «Add Website». |

- O ID 1680376 é o identificador do site na rede de anúncios, não é uma palavra-passe nem uma chave. A captura não tem e-mails, chaves nem dados de pagamento.
- Esta captura só prova o registo do site. **Não prova** que o site foi aprovado nem que há anúncios a correr: a captura não mostra o estado de aprovação.
- A categoria escolhida («Business & Finance») é a que consta na captura; não há nenhuma indicação de que seja a mais adequada a um site de exames de condução.

## Google Cloud: cliente OAuth da aplicação web (2026-12-21)

Captura enviada pelo dono (Borja) como comprovativo da configuração do início de sessão com Google.

| Ficheiro | O que mostra |
|---|---|
| `2026-12-21_google-cloud_cliente-oauth-web-autorizacoes.png` | Consola do Google Cloud, página «ID do cliente para Aplicativo da Web», projecto `plataforma-exames-conducao`. Cliente chamado «Web client (auto created by Google Service)». **Origens JavaScript autorizadas:** `http://localhost`, `http://localhost:5000`, `https://plataforma-exames-conducao.firebaseapp.com` e `https://plataforma-exames-conducao.vercel.app`. **URIs de redirecionamento autorizados:** `https://plataforma-exames-conducao.firebaseapp.com/__/auth/handler` e `https://plataforma-exames-conducao.vercel.app/__/auth/handler`. A opção «Usar este cliente para um agente com tecnologia de IA» está desmarcada. |

- O repositório é público. Na parte visível da captura **não aparece o segredo do cliente** (client secret). O ID do cliente aparece no cabeçalho; é um identificador público das aplicações web e não é um segredo.
- A captura mostra a configuração, não prova que o início de sessão com Google funcione nesses domínios. O próprio ecrã avisa que as alterações podem levar de cinco minutos a algumas horas a entrar em vigor.

## Adcash: zona de anúncio 728x90 criada (2026-12-21)

Duas capturas enviadas pelo dono (Borja) como comprovativo de que foi criada uma zona de anúncios na **Adcash** (o rodapé do painel diz «© Adcash 2026»). Hora do painel: cerca das 11:52 (CET).

| Ficheiro | O que mostra |
|---|---|
| `2026-12-21_adcash_zona-728x90-lista-de-zonas.png` | Lista de zonas. Website com o ID **1680922** e o endereço `https://estrada-jb.onrender.com`. Uma zona, ID **12583186**, tipo «Standard script», formato **Display 728x90**, criada em 2026-12-21 às 11:42:03. |
| `2026-12-21_adcash_zona-728x90-codigo-da-etiqueta.png` | Instruções da zona 12583186. **Passo 1:** colocar a biblioteca `aclib.js` (servida por `acscdn.com`) no `<head>`, o mais acima possível. **Passo 2:** colocar `aclib.runBanner({ zoneId: '12583186' })` dentro de um `<div>`, no sítio onde o anúncio deve aparecer. Os anúncios de display aparecem dentro do elemento pai do script que chama `runBanner`. |

- O ID da zona e o código da etiqueta são públicos por natureza: ficam no HTML de qualquer site que mostre o anúncio. Não são chaves nem palavras-passe. As capturas não mostram e-mails nem dados de pagamento.
- O endereço registado aqui é `estrada-jb.onrender.com` (ID 1680922). A captura de 19/12 acima mostra outro registo, para `plataforma-exames-conducao.vercel.app` (ID 1680376). São **dois websites diferentes** na rede de anúncios. A captura de 19/12 não mostra o nome da rede; o painel parece o mesmo, mas isso é uma dedução.
- As capturas só provam que a zona existe. **Não provam** que o site foi aprovado, nem que a etiqueta já foi colocada no site, nem que há anúncios a correr.

