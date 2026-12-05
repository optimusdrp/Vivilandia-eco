# 4. Variáveis de ambiente

As variáveis ficam **fora do código**:
- no computador, no arquivo `.env.local` (o Git ignora; nunca vai para o zip);
- na Vercel, em *Project → Settings → Environment Variables*.

**Nenhuma variável do projeto tem o prefixo `NEXT_PUBLIC_`.** Esse prefixo manda o valor para o
navegador de qualquer visitante. O Firebase costuma sugerir uma "configuração web" com `apiKey` e
`NEXT_PUBLIC_FIREBASE_...`: **não usamos**. O navegador não fala com o Firebase; só o servidor.

## Quais são obrigatórias

| Onde | Obrigatórias |
|---|---|
| Computador, modo rápido | nenhuma (a lista de espera fica na memória) |
| Computador com banco local | `FIREBASE_PROJECT_ID=demo-vivilandia` e `FIRESTORE_EMULATOR_HOST=127.0.0.1:8080` |
| Vercel (testes) | `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` e `AMBIENTE_DE_TESTES=sim` |
| Vercel (produção, no futuro) | as três do Firebase, do projeto de produção; **sem** `AMBIENTE_DE_TESTES` |

Na produção da Vercel, sem as três do Firebase o servidor recusa as inscrições (em vez de perdê-las).

## Tabela completa (hoje)

| Variável | Para quê | Banco local | Vercel | É segredo? |
|---|---|---|---|---|
| `FIREBASE_PROJECT_ID` | qual projeto Firebase | `demo-vivilandia` | `project_id` do JSON da conta de serviço | não, mas não divulgar |
| `FIREBASE_CLIENT_EMAIL` | quem é o servidor | vazio | `client_email` do JSON | não, mas não divulgar |
| `FIREBASE_PRIVATE_KEY` | chave do servidor para ler e gravar | vazio | `private_key` do JSON | **sim** |
| `FIRESTORE_EMULATOR_HOST` | endereço do banco local | `127.0.0.1:8080` | **nunca** (o servidor recusa em produção) | não |
| `LEADS_STORE` | `memoria` força a lista na memória | não usar | **nunca** (o servidor recusa) | não |
| `AMBIENTE_DE_TESTES` | `sim` mostra a faixa de testes e pede para não indexar | opcional | **`sim`** nos testes | não |
| `PREVIA_AI_STUDIO` | `sim` deixa a prévia do Google AI Studio mostrar o site num quadro; só vale em desenvolvimento (`npm run dev:aistudio` já liga) | opcional | **nunca** (ignorada em produção) | não |

Variáveis que a própria Vercel cria (não configure à mão): `VERCEL_ENV` (`production`, `preview`
ou `development`) e `NODE_ENV`. O servidor usa `VERCEL_ENV=production` para exigir o Firebase.

Variáveis só dos testes automáticos (no terminal, nunca na Vercel): `PW_CHROME_CHANNEL=chrome`
(usa o Chrome instalado) e `PORT_E2E` (porta dos testes de tela, padrão 3100).

## Como conseguir cada valor

### Banco local
Nada a buscar: use `demo-vivilandia` e `127.0.0.1:8080` ([guia 03](./03-BANCO-LOCAL.md)).

### Firebase na nuvem (conta de serviço)
> Passo a passo completo, com a conta só com a permissão do banco: [guia 09](./09-CHAVE-DO-FIREBASE.md).
> O resumo abaixo usa a conta padrão do Firebase, que serve para testes.

1. Em console.firebase.google.com, abra o projeto (`vivilandia-testes` nos testes; o de produção depois).
2. Clique na engrenagem → **Configurações do projeto** → aba **Contas de serviço**.
3. Em *SDK Admin do Firebase*, clique em **Gerar nova chave privada** → **Gerar chave**. Baixa um arquivo `.json`.
4. Abra o arquivo num editor de texto e copie:
   - `"project_id"` → **`FIREBASE_PROJECT_ID`**
   - `"client_email"` → **`FIREBASE_CLIENT_EMAIL`** (termina em `.iam.gserviceaccount.com`)
   - `"private_key"` → **`FIREBASE_PRIVATE_KEY`**: o valor inteiro, de `-----BEGIN PRIVATE KEY-----` até
     `-----END PRIVATE KEY-----\n`, **com** os `\n` do jeito que estão no arquivo.
     - Na Vercel: cole sem as aspas de fora. O servidor transforma os `\n` em quebras de linha.
     - No `.env.local`: cole **entre aspas duplas**: `FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----\n"`.
5. **Apague o arquivo `.json`** depois de copiar (e esvazie a lixeira). Ele nunca entra na pasta do
   projeto: o `.gitignore` bloqueia `*-firebase-adminsdk-*.json` por segurança, mas não conte com isso.
6. Cada ambiente tem sua própria chave: a de testes nunca vai para a produção, e vice-versa.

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
- Na Vercel, marque `FIREBASE_PRIVATE_KEY` como **Sensitive** ao criar.
- Vazou a chave? Siga `docs/operacao/INCIDENTES.md` (fase 1: no Google Cloud, *IAM e administrador →
  Contas de serviço → a conta → Chaves*, exclua a chave vazada; gere outra, troque na Vercel e faça novo deploy).
- Em produção: nunca `LEADS_STORE`, nunca `FIRESTORE_EMULATOR_HOST`, nunca `CONTA_LIMITE_POR_VISITANTE`,
  nunca `CNPJ_LOOKUP=simulado`.
