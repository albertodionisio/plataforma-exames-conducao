# Firebase Authentication — domínios autorizados

**Projecto Firebase:** `plataforma-exames-conducao`  
**Registado em:** 2026-12-02  
**Fonte:** captura de ecrã da consola Firebase fornecida pelo utilizador. A captura original está arquivada em `docs/firebase/references/firebase-authorized-domains-2026-12-02.jpg.base64` (conteúdo JPEG em Base64; descodificar para recuperar a imagem).

## Domínios visíveis na captura

### Domínios predefinidos do Firebase
- `localhost`
- `plataforma-exames-conducao.firebaseapp.com`
- `plataforma-exames-conducao.web.app`

### Domínios personalizados Vercel
- `plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app` — legível na captura e correspondente ao Preview usado nesta fase.
- Há um segundo domínio personalizado Vercel na captura, mas a resolução não permite transcrevê-lo com segurança. **Não o copiar nem o adicionar com base numa leitura presumida**; confirmar na consola Firebase.

## Procedimento obrigatório após cada actualização/Preview

1. Abrir a URL exacta do Preview que será testado.
2. Copiar apenas o hostname (sem `https://`, caminho ou barra final).
3. Na Firebase Console, abrir **Authentication → Settings/Configurações → Authorized domains/Domínios autorizados**.
4. Confirmar se o hostname exacto já consta da lista. Se não constar, adicioná-lo.
5. **Não remover** os domínios predefinidos do Firebase nem os domínios de produção já válidos.
6. Manter os domínios estáveis de produção e adicionar o hostname de Preview necessário. Os hostnames gerados para Preview podem mudar; não assumir que um domínio de um deployment anterior autoriza automaticamente o seguinte.
7. Depois de guardar, voltar ao Preview e testar o fluxo de login Google e email.

## Regra de manutenção

Antes de entregar qualquer novo link de Preview da ESTRADA-JB, verificar o hostname desse link contra esta lista e actualizar este registo quando houver uma alteração confirmada. Não afirmar que o login está corrigido sem testar o domínio exacto.

> Este documento é uma referência operacional. A autorização efectiva é sempre a lista apresentada actualmente na consola Firebase.
