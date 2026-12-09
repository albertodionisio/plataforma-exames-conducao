# Guia — gerar o APK ESTRADA-JB (GER-039)

Para o proprietário. Não precisa de instalar nada no computador: usa-se o serviço gratuito PWABuilder, com o endereço oficial do site.

1. No computador ou no telemóvel, abrir **pwabuilder.com**.
2. Colar o endereço `https://plataforma-exames-conducao.vercel.app` e carregar em **Start**. O manifesto já está preparado; os avisos que aparecerem sobre funções opcionais podem ser ignorados.
3. Carregar em **Package for stores** → **Android** → **Generate package**.
4. Preencher assim:
   - **Package ID:** `mz.estradajb.app`
   - **App name:** `ESTRADA-JB`
   - **Version:** `1.0.0` (número de versão `1`)
   - **Signing key:** escolher **New** (o serviço cria a chave).
   - Deixar o resto como está.
5. Descarregar o ficheiro `.zip`. Lá dentro vêm o APK (`.apk`), o pacote para loja (`.aab`), a chave de assinatura (`signing.keystore`) e um ficheiro de texto com os dados da chave.
6. **Guardar a chave e a palavra-passe num sítio seguro e privado** (por exemplo, o teu email ou o telemóvel). **Nunca as enviar para o GitHub nem para o chat.** Sem a chave não é possível actualizar a app mais tarde.
7. No ficheiro de texto procurar a linha **SHA-256 fingerprint** (32 pares de letras e números separados por «:»). **Esta linha é pública e é a única coisa que tens de me enviar.**
8. Com ela, eu publico no site o ficheiro que liga a app ao site (`/.well-known/assetlinks.json`). Sem este passo a app abre com uma barra do navegador por cima.
9. Instalar o `.apk` no telemóvel (o Android pede para permitir «instalar de origem desconhecida» desta vez) e testar: abrir a app, entrar com Google, abrir um exame, e um pagamento.

Se alguma tela for diferente do descrito, envia-me uma captura de ecrã.
