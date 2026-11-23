# 4. Variáveis de ambiente

As variáveis ficam **fora do código**:
- no computador, no arquivo `.env.local` (o Git ignora; nunca vai para o zip);
- na Vercel, em *Project → Settings → Environment Variables*.

**Nenhuma variável do projeto tem o prefixo `NEXT_PUBLIC_`.** Esse prefixo manda o valor para o
navegador de qualquer visitante. Se alguém sugerir `NEXT_PUBLIC_SUPABASE_...`, a resposta é não.

## Tabela completa (hoje)

| Variável | Para quê | Computador (modo rápido) | Computador (banco local) | Vercel (testes) | É segredo? |
|---|---|---|---|---|---|
| `SUPABASE_URL` | endereço do banco | vazio | `http://127.0.0.1:54321` | Project URL do Supabase de testes | não, mas não divulgar |
| `SUPABASE_SERVICE_ROLE_KEY` | chave do servidor para gravar no banco | vazio | `SERVICE_ROLE_KEY` de `npm run db:chaves` | chave secreta do Supabase de testes | **sim** |
| `LEADS_STORE` | `memoria` força a lista na memória | opcional | **não usar** | **nunca** (o servidor recusa) | não |
| `AMBIENTE_DE_TESTES` | `sim` mostra a faixa de testes e pede para não indexar | opcional | opcional | **`sim`** | não |

Variáveis que a própria Vercel cria (não configure à mão): `VERCEL_ENV` (`production`, `preview`
ou `development`) e `NODE_ENV`. O servidor usa `VERCEL_ENV=production` para exigir o Supabase.

Variáveis só dos testes automáticos (no terminal, nunca na Vercel): `PW_CHROME_CHANNEL=chrome`
(usa o Chrome instalado) e `PORT_E2E` (porta dos testes de tela, padrão 3100).

## Como conseguir cada valor

### Banco local
```bash
npm run db:iniciar
npm run db:chaves        # copie API_URL e SERVICE_ROLE_KEY
```

### Supabase de testes (nuvem)
1. Entre em supabase.com → seu projeto **vivilandia-testes** (criado no [guia 06](./06-DEPLOY-DE-TESTES-VERCEL.md)).
2. **`SUPABASE_URL`**: botão **Connect** no topo do projeto, ou *Project Settings → Data API*,
   campo *Project URL* (formato `https://<ref>.supabase.co`).
3. **`SUPABASE_SERVICE_ROLE_KEY`**: *Project Settings → API Keys*.
   - Use a **secret key** (`sb_secret_...`), ou, na aba de chaves antigas (*Legacy*), a `service_role`.
   - **Nunca** use a *publishable/anon key* aqui: ela é a chave do navegador e não grava (a tabela não aceita).
   - Os nomes das telas do Supabase mudam com o tempo; se não achar, procure por "API Keys" no painel.

## Futuras (ainda não usadas pelo código)

Entram conforme os itens da v1 forem feitos; cada entrega diz quando e como configurar:
`SESSION_SECRET` (mínimo 32 caracteres), `BACKOFFICE_ADMIN_TOKEN`, chave do provedor de e-mail,
chave da IA (Gemini) e chaves do provedor de pagamento. Todas são segredo e só no servidor.

Para gerar um segredo forte (quando precisar do `SESSION_SECRET`):
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

## Regras de segurança

- Segredo nunca em: zip, print, mensagem, e-mail, log, issue do GitHub ou conversa com IA.
- Na Vercel, marque as chaves como **Sensitive** ao criar.
- Vazou uma chave? Siga `docs/operacao/INCIDENTES.md` (fase 1: gerar nova, trocar na Vercel, novo deploy, revogar a antiga).
- Em produção (futuro): nunca `LEADS_STORE`, nunca `CONTA_LIMITE_POR_VISITANTE`, nunca `CNPJ_LOOKUP=simulado`.
