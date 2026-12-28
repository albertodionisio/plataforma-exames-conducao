# Verificação dos pacotes Google Play (PWABuilder) — 2026-12-14

Tarefa GER-048. O dono enviou dois ficheiros zip gerados no PWABuilder, «ESTRADA-JB - Google Play package». Este relatório regista o que foi **lido e verificado** dentro deles, para qualquer sessão poder consultar sem abrir os pacotes.

**O que NÃO está no repositório, de propósito:** o `signing.keystore`, o `signing-key-info.txt` (tem as palavras-passe do keystore e da chave), os APK e os AAB. O repositório é público e o `.gitignore` já bloqueia `*.keystore`, `*.aab` e os APK do Android. Quem precisar dos pacotes deve pedi-los ao dono, fora do repositório.

## 1. Os dois pacotes

| | Pacote A: «Google Play package» (assinado) | Pacote B: «Google Play package (1)» (sem assinatura) |
|---|---|---|
| Conteúdo | APK, AAB, `assetlinks.json`, keystore e informação da chave | APK e AAB sem assinatura, `Readme.html` |
| **Identificador do pacote** | `app.vercel.plataforma_exames_conducao.twa` | `mz.estradajb.app` |
| Nome da aplicação | ESTRADA-JB | ESTRADA-JB |
| Versão | 1.0.0.0 (código 1) | 1.0.0.0 (código 1) |
| minSdk / targetSdk | 24 / 36 | 24 / 36 |
| URL aberto pela aplicação | `https://plataforma-exames-conducao.vercel.app/` | `https://plataforma-exames-conducao.vercel.app/` |
| Manifesto web | `https://plataforma-exames-conducao.vercel.app/manifest.webmanifest` | o mesmo |
| Permissões | `POST_NOTIFICATIONS` (notificações) e a permissão interna do receptor | só a permissão interna do receptor (sem notificações) |
| Assinatura do APK | v2 e v3 presentes | sem assinatura |
| SHA-256 do APK | `8c3cfa61dc5300d4…` (primeiros 16 caracteres) | `539c9cad967d6a05…` |
| SHA-256 do AAB | `ce9a3a908f2b1fb3…` | `da29166019bfcd7f…` |
| Tamanho do APK / AAB | 3 029 598 / 3 111 136 bytes | 2 963 103 / 3 046 542 bytes |

Impressão digital SHA-256 do certificado que assina o Pacote A (pública, igual à do `assetlinks.json` que vem no zip):

`52:76:E4:A3:85:16:BD:BA:BE:77:BF:BA:1E:BF:D8:B5:6D:0E:58:92:72:4E:B8:EC:F0:45:04:3F:A8:DB:D5:E0`

## 2. Pontos que a verificação levantou

1. **Os dois pacotes têm identificadores diferentes.** O plano do projeto (`docs/android/ESTRATEGIA-EMPACOTAMENTO.md` e `GUIA-GERAR-APK.md`) regista `mz.estradajb.app` como nome proposto. O pacote assinado usa o identificador por defeito do PWABuilder, `app.vercel.plataforma_exames_conducao.twa`. O identificador **é permanente depois de publicado na loja**. O pacote assinado não corresponde ao plano.
2. **O `assetlinks.json` que vem no Pacote A só vale para o identificador `app.vercel.plataforma_exames_conducao.twa`** e para a chave do keystore. Se a app for publicada com `mz.estradajb.app`, o ficheiro tem de declarar esse identificador.
3. **O site ainda não publica o `assetlinks.json`.** O `vercel.json` redireciona `/.well-known/assetlinks.json` para `/public/well-known/assetlinks.json`, mas esse ficheiro **não existe no repositório** (só existe o gerador, `scripts/gerar-assetlinks.js`). Sem ele a app abre com a barra de endereço visível. Esta verificação foi feita no repositório; não consegui abrir o site de produção a partir do meu ambiente, por isso não confirmei o que ele serve de facto.
4. **Se a publicação usar o Play App Signing**, a impressão digital certa para o `assetlinks.json` é a da chave de assinatura da Google, que se vê na Play Console (Integridade da app). Não é a do keystore do PWABuilder. Convém declarar as duas impressões digitais, a da chave de envio e a da chave da Google, se ambas forem usadas.
5. **O Pacote A pede a permissão de notificações** (`POST_NOTIFICATIONS`), que o Pacote B não pede. Decidir se a app deve ter notificações antes de publicar.
6. **O Readme do Pacote A** só reencaminha para a documentação do PWABuilder sobre publicação. O Readme do Pacote B reencaminha para as instruções de pacotes sem assinatura.

## 3. O que o dono tem de decidir ou fazer

1. Confirmar o identificador definitivo do pacote (recomendado: o do plano, `mz.estradajb.app`).
2. Voltar a gerar o pacote **assinado** no PWABuilder com esse identificador, ou aceitar `app.vercel.plataforma_exames_conducao.twa` sabendo que não se pode mudar depois da publicação.
3. Guardar o keystore e as palavras-passe fora do repositório e fora de qualquer conversa partilhada, com cópia de segurança. Perder a chave de envio obriga a pedir a sua reposição à Google.
4. Depois de a Play Console mostrar as impressões digitais, dá-las a uma sessão para gerar e publicar o `assetlinks.json` com `scripts/gerar-assetlinks.js`.

## 4. Limites desta verificação

- Leitura feita com `androguard` sobre os APK; os AAB só tiveram tamanho e SHA-256 registados, não foram abertos.
- O conteúdo do `signing-key-info.txt` foi lido só para ver os rótulos. Os valores não foram copiados para lado nenhum.
- Não se testou a instalação nem a abertura da aplicação num telemóvel.


## Actualização operacional — 28/12/2026

A auditoria de continuidade confirmou que o APK assinado do Pacote A usa `app.vercel.plataforma_exames_conducao.twa` e abre o antigo domínio Vercel. O pacote sem assinatura usa `mz.estradajb.app`, mas não fornece certificado de assinatura utilizável. Por isso, a SHA-256 registada acima **não deve ser aplicada** ao Package ID aprovado.

A plataforma está agora alojada no Render. Para GER-039, gerar novo pacote assinado a partir de `https://estrada-jb.onrender.com`, com Package ID `mz.estradajb.app`, e fornecer apenas a SHA-256 do certificado que assina esse APK. Se houver futura publicação na Google Play com Play App Signing, confirmar também a impressão digital do certificado de assinatura da Google.
