# 6. Deploy de testes na Vercel grátis

Resultado: um endereço `https://<nome>.vercel.app` que **só abre para quem tem login na Vercel com
acesso ao projeto**, com a faixa "Ambiente de testes" e gravando num Firebase só de testes.

> **Por que protegido?** O plano grátis da Vercel (Hobby) é só para uso pessoal e não comercial.
> Enquanto o site é um teste fechado, sem divulgação e sem dados reais, ele cabe na política de
> recursos gratuitos. Antes de abrir ao público ou de coletar inscrições reais, é preciso o plano
> Pro (veja o [guia 08](./08-CUIDADOS-E-PROXIMA-FASE.md)).

## Parte 1 · Código no GitHub (Rafael)

1. No GitHub, crie um repositório **privado** (ex.: `vivilandia-eco`), **sem** README nem .gitignore
   (o projeto já tem).
2. Na pasta do projeto (descompactada do zip):
   ```bash
   git init
   git add .
   git status            # confira: NÃO pode aparecer .env.local nem nenhum .env com valores
   git commit -m "Projeto Vivilândia: base do novo ecossistema"
   git branch -M main
   git remote add origin https://github.com/<conta>/vivilandia-eco.git
   git push -u origin main
   ```
   Se o zip já veio com a pasta `.git` (histórico), pule `git init` e o primeiro commit.

## Parte 2 · Banco de testes no Firebase (Rafael)

1. Em console.firebase.google.com → **Criar um projeto** (com a conta Google da Vivilândia):
   - Nome: `vivilandia-testes` (o nome deixa claro que não é o oficial).
   - **Google Analytics: desligado** (o site não usa rastreamento).
   - Plano: deixe o **Spark** (grátis). A produção será outro projeto, no Blaze ([guia 08](./08-CUIDADOS-E-PROXIMA-FASE.md)).
2. **Crie o banco:** menu *Criação* (Build) → **Firestore Database** → **Criar banco de dados**:
   - Edição: **Standard**.
   - ID do banco: deixe `(default)`.
   - Local: **`southamerica-east1` (São Paulo)**. Atenção: o local não pode ser trocado depois.
   - Regras iniciais: **modo de produção** (tudo fechado).
3. **Publique as regras do projeto:** em *Firestore Database → Regras*, apague o que estiver lá, cole o
   conteúdo do arquivo `firestore.rules` do projeto e clique em **Publicar**.
   Pelo terminal, o mesmo: `npx --yes firebase-tools@14 login` e
   `npx --yes firebase-tools@14 deploy --only firestore --project vivilandia-testes`.
4. Gere a conta de serviço e copie as três variáveis como explicado no
   [guia 09](./09-CHAVE-DO-FIREBASE.md) (ou o resumo do [guia 04](./04-VARIAVEIS-DE-AMBIENTE.md#firebase-na-nuvem-conta-de-serviço)). Apague o `.json` depois.

> Plano Spark: cota grátis diária (leituras, gravações e 1 GiB guardado) e **sem backup agendado**.
> Para testes tudo bem; se a cota do dia acabar, as gravações voltam no dia seguinte.

## Parte 3 · Projeto na Vercel (Rafael)

1. Em vercel.com → **Add New… → Project → Import Git Repository** → escolha o repositório.
2. Configurações de build: deixe o padrão (Framework **Next.js**, raiz `./`, `npm run build`).
3. Antes de clicar em Deploy, abra **Environment Variables** e cadastre, marcando **Production** e **Preview**:

   | Nome | Valor | Sensitive? |
   |---|---|---|
   | `FIREBASE_PROJECT_ID` | `project_id` do JSON do `vivilandia-testes` | não |
   | `FIREBASE_CLIENT_EMAIL` | `client_email` do JSON | não |
   | `FIREBASE_PRIVATE_KEY` | `private_key` do JSON, inteira, com os `\n` | **sim** |
   | `AMBIENTE_DE_TESTES` | `sim` | não |

   **Não** cadastre `LEADS_STORE` nem `FIRESTORE_EMULATOR_HOST` (o servidor recusa na produção da Vercel e a inscrição falha).
4. Clique em **Deploy** e espere terminar.
5. **Proteja o site (obrigatório nesta fase):** *Project → Settings → Deployment Protection →
   Vercel Authentication* → escolha **All Deployments** (protege também o endereço principal) → Save.
   - Desde 09/09/2026 a Vercel oferece essa proteção em todos os planos, inclusive no grátis.
     Se a sua tela só oferecer "Standard Protection", o endereço principal ficaria aberto:
     **não divulgue o endereço** e fale com o Rafael antes de chamar convidados.
6. **Dê acesso à Vivi:** ela precisa de uma conta Vercel; na proteção, o acesso é pedido pela
   própria tela de login e aprovado pelo dono do projeto. No plano grátis há limite de pessoas
   externas com acesso: confira na tela de Deployment Protection.

## Parte 4 · Conferir o deploy (Rafael)

- [ ] Numa janela anônima, o endereço `.vercel.app` pede login da Vercel (não abre direto).
- [ ] Logado, a página abre com a faixa amarela **"Ambiente de testes da Vivilândia"** no topo.
- [ ] Uma inscrição com e-mail de teste (`teste@exemplo.invalid`) leva para "Acesso garantido".
- [ ] O documento aparece na coleção `lista_espera` do Firestore de testes (console do Firebase → Firestore Database → Dados).
- [ ] A mesma inscrição de novo não duplica.
- [ ] No celular (ou no modo celular do navegador, 360 px), não há rolagem lateral.

Se a inscrição levar à página "Não deu certo": veja o [guia 07](./07-PROBLEMAS-COMUNS.md#inscrição-falha-na-vercel).

## Atualizar o deploy

Todo `git push` na `main` gera um deploy novo. Branches geram endereços de *Preview*, também protegidos.
Trocou uma variável na Vercel? Faça **Redeploy** (a variável nova só vale num deploy novo).
Mudaram as regras (`firestore.rules`) ou os índices (`firestore.indexes.json`)? Publique no `vivilandia-testes` **antes** do push que depende deles.
