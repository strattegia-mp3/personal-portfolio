# Perfil profissional e LinkedIn

O portfólio usa duas fontes complementares:

- `src/resources/linkedin-profile.generated.json`: snapshot obtido pela API oficial do LinkedIn. Ele contém apenas os campos que o aplicativo recebeu permissão para consultar, como nome, foto, localidade e, quando disponível, headline.
- `src/resources/profile-database.ts`: base editorial do portfólio. Mantenha aqui conteúdos ricos e bilíngues — contexto profissional, experiências, formação, habilidades, projetos e textos autorais.

## Configurar a sincronização

1. Crie um aplicativo no LinkedIn Developer Portal e habilite **Sign in with LinkedIn using OpenID Connect**.
2. Autorize um token de membro com o escopo `profile` para o próprio perfil.
3. Adicione o token como o segredo `LINKEDIN_ACCESS_TOKEN` no repositório GitHub.
4. Execute o workflow **Sync LinkedIn profile** manualmente uma primeira vez. Depois disso, ele é executado às segundas-feiras.

Também é possível sincronizar localmente sem expor o token:

```powershell
$env:LINKEDIN_ACCESS_TOKEN = "seu-token"
npm run sync:linkedin
```

O LinkedIn não libera, para aplicativos comuns, uma API pública ampla para experiências, educação e habilidades. Por isso, esses dados não são apagados nem inferidos pelo sincronizador: eles pertencem à base editorial do portfólio, onde você controla as versões em português e inglês.
