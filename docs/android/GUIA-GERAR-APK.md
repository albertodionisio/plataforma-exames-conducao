# Guia — gerar o APK ESTRADA-JB (GER-039)

**Destino oficial:** `https://estrada-jb.onrender.com` (Render). Não usar endereços Vercel antigos.

A estratégia aprovada é TWA, distribuição inicial por APK directo, identificador `mz.estradajb.app` e orientação conforme o ecrã. O APK assinado tem de ser gerado a partir do endereço Render e com o identificador aprovado.

1. Abrir [PWABuilder](https://www.pwabuilder.com/).
2. Introduzir `https://estrada-jb.onrender.com` e iniciar a análise do site.
3. Abrir a opção de empacotamento Android e gerar o pacote assinado.
4. Confirmar os dados:
   - **Package ID:** `mz.estradajb.app`
   - **App name:** `ESTRADA-JB`
   - **Versão:** manter a versão/código coerentes com qualquer APK anterior do mesmo Package ID; não reduzir o código de versão.
   - **Signing key:** criar uma chave nova apenas se ainda não existir uma chave definitiva para este Package ID. Se já existir, reutilizar a mesma chave guardada pelo proprietário.
   - **Orientação:** seguir o ecrã (`any`), conforme o manifesto.
5. Descarregar o pacote. Guardar o APK e fazer uma cópia de segurança da keystore e das palavras-passe num gestor de palavras-passe ou suporte privado cifrado. **Nunca enviar keystore, passwords ou ficheiros de informação da chave para GitHub, chat ou email.** Perder a chave pode impedir actualizações da aplicação.
6. No relatório do certificado de assinatura, localizar **SHA-256 fingerprint**. Enviar apenas essa impressão digital pública, com os 32 pares hexadecimais separados por dois-pontos.
7. A equipa valida o Package ID e a impressão digital, gera `public/well-known/assetlinks.json` e confirma a publicação em `https://estrada-jb.onrender.com/.well-known/assetlinks.json`.
8. Instalar o APK no Android e verificar abertura sem barra do navegador, carregamento do Firebase, início de sessão e início do Exame 1. A verificação de checkout deve parar antes de qualquer pagamento real; não efectuar transacções Live como parte deste teste.

**Importante sobre pacotes antigos:** os pacotes gerados anteriormente usavam o domínio Vercel e um deles tinha o Package ID `app.vercel.plataforma_exames_conducao.twa`. Não usar esse APK nem a respectiva SHA-256 para a associação do pacote aprovado `mz.estradajb.app`. Se já existir um APK instalado com o mesmo Package ID, a actualização tem de ser assinada com a mesma chave original.

Se os ecrãs do PWABuilder forem diferentes, enviar uma captura sem mostrar palavras-passe, códigos de recuperação ou dados da keystore.
