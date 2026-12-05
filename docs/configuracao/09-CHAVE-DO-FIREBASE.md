# 9. Como obter a chave do Firebase no Google Cloud

**Quem faz:** Rafael (conta Google dona do projeto). **Tempo:** uns 15 minutos.
**O que sai daqui:** as três variáveis que o servidor usa para ler e gravar no Firestore:
`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` e `FIREBASE_PRIVATE_KEY`.

> A "chave do Firebase" que o servidor precisa é a **chave de uma conta de serviço** do Google Cloud.
> Ela **não** é a `apiKey` da "configuração web" que o Firebase mostra (aquela é para o navegador, e o
> navegador da Vivilândia nunca acessa o banco). Também não é a chave do Gemini.

Todo projeto Firebase é também um projeto do Google Cloud, com o mesmo ID. Por isso os passos abaixo
usam o console do Google Cloud (console.cloud.google.com), onde dá para criar uma conta só com a permissão
necessária, em vez da conta padrão do SDK Admin, que tem permissões demais.

---

## Antes de começar

1. **Use um projeto da Vivilândia**, nunca o projeto que o Google AI Studio criou sozinho (`gen-lang-client-...`).
   - Testes: `vivilandia-testes` (plano Spark, grátis).
   - Produção, mais adiante: `vivilandia-producao` (plano Blaze, com alerta de orçamento).
   Se ainda não existe, crie em console.firebase.google.com → **Criar um projeto** (Google Analytics desligado).
2. **Crie o banco**, se ainda não criou: no console do Firebase, *Criação → Firestore Database → Criar banco de dados*:
   edição **Standard**, ID `(default)`, local **`southamerica-east1` (São Paulo)** (não muda depois), **modo de produção**.
3. **Publique as regras do projeto:** em *Firestore Database → Regras*, cole o conteúdo de `firestore.rules` (tudo fechado)
   e clique em **Publicar**.

## Parte 1 · Criar a conta de serviço (só com a permissão do banco)

1. Abra **console.cloud.google.com** com a mesma conta Google e, no seletor de projeto no topo, escolha o projeto
   (ex.: `vivilandia-testes`). Confira o **ID do projeto** que aparece no seletor: é o `FIREBASE_PROJECT_ID`.
2. Menu ☰ → **IAM e administrador** → **Contas de serviço** → **+ Criar conta de serviço**.
3. Preencha:
   - **Nome:** `servidor-vivilandia`
   - **ID:** deixe o sugerido (`servidor-vivilandia`)
   - **Descrição:** `Servidor do site (Vercel) lendo e gravando no Firestore`
   - Clique em **Criar e continuar**.
4. Em **Conceder acesso a este projeto**, no campo *Papel*, procure e escolha **Usuário do Cloud Datastore**
   (`roles/datastore.user`). Esse papel lê e grava documentos do Firestore e nada mais: não apaga o banco, não muda regras,
   não mexe em outros serviços. Clique em **Continuar**.
5. Deixe *Conceder aos usuários acesso a esta conta de serviço* em branco e clique em **Concluído**.
6. Na lista aparece a conta com o e-mail `servidor-vivilandia@<id-do-projeto>.iam.gserviceaccount.com`.
   Esse e-mail é o `FIREBASE_CLIENT_EMAIL`.

## Parte 2 · Gerar a chave

1. Clique no e-mail da conta `servidor-vivilandia` → aba **Chaves** → **Adicionar chave** → **Criar nova chave**.
2. Escolha **JSON** e clique em **Criar**. O navegador baixa um arquivo `.json`. **Ele é a senha do banco.**
3. Abra o arquivo num editor de texto (Bloco de Notas, TextEdit ou VS Code) e copie:

| Campo do JSON | Variável | Exemplo do formato (fictício) |
|---|---|---|
| `"project_id"` | `FIREBASE_PROJECT_ID` | `vivilandia-testes` |
| `"client_email"` | `FIREBASE_CLIENT_EMAIL` | `servidor-vivilandia@vivilandia-testes.iam.gserviceaccount.com` |
| `"private_key"` | `FIREBASE_PRIVATE_KEY` | `-----BEGIN PRIVATE KEY-----\nMIIEv...\n-----END PRIVATE KEY-----\n` |

   Na `private_key`, copie **tudo** entre as aspas, de `-----BEGIN PRIVATE KEY-----` até `-----END PRIVATE KEY-----\n`,
   com os `\n` do jeito que estão.

### Se aparecer "A criação de chaves de conta de serviço está desativada"
Organizações novas do Google Cloud bloqueiam chaves por padrão (política `iam.disableServiceAccountKeyCreation`).
Se o projeto está numa organização (ex.: a do domínio da empresa):
1. Quem é administrador da organização abre *IAM e administrador → Políticas da organização*, procura
   **Desativar a criação de chaves de conta de serviço** e cria uma **exceção só para este projeto** (substituir a política
   do pai → *Não aplicar*).
2. Volte à Parte 2. Depois de gerar a chave, a exceção pode continuar só neste projeto.
Projeto numa conta Google pessoal (sem organização) não tem esse bloqueio.

## Parte 3 · Colocar as variáveis no lugar certo

**Na Vercel** (*Project → Settings → Environment Variables*):
1. Crie `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` e `FIREBASE_PRIVATE_KEY` (cole a chave **sem** as aspas de fora).
2. Na `FIREBASE_PRIVATE_KEY`, marque **Sensitive**.
3. Ambientes: o projeto de testes vai em *Production* e *Preview* do site de testes; o de produção, só no site oficial.
4. Apague `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`, se ainda existirem, e faça **Redeploy**.

**No computador** (arquivo `.env.local`, só se quiser usar o banco da nuvem em vez do emulador):
```bash
FIREBASE_PROJECT_ID=vivilandia-testes
FIREBASE_CLIENT_EMAIL=servidor-vivilandia@vivilandia-testes.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEv...\n-----END PRIVATE KEY-----\n"
```
(aqui **com** aspas duplas). Para o dia a dia, prefira o emulador ([guia 03](./03-BANCO-LOCAL.md)), que não precisa de chave.

Nunca use o prefixo `NEXT_PUBLIC_` nessas variáveis.

## Parte 4 · Apagar o arquivo e conferir

1. **Apague o arquivo `.json`** e esvazie a lixeira. A chave já está na Vercel; se precisar de novo, gere outra.
   Nunca coloque o arquivo na pasta do projeto, num zip, no WhatsApp, no e-mail ou numa conversa com IA.
2. Abra o site de testes, faça uma inscrição de teste na lista de espera e confira no console do Firebase
   (*Firestore Database → Dados*) que apareceu um documento na coleção `lista_espera`.
3. Deu erro? Veja os logs da Vercel e o [guia 07](./07-PROBLEMAS-COMUNS.md#inscrição-falha-na-vercel)
   (`PERMISSION_DENIED` costuma ser papel errado ou projeto errado).

## Cuidados permanentes

- **Uma chave por ambiente.** A de testes nunca vai para a produção.
- **Troque a chave uma vez por ano** (ou quando alguém com acesso sair da equipe): crie a nova (Parte 2), troque na Vercel,
  faça Redeploy e só então exclua a antiga na aba **Chaves**.
- **Vazou?** Siga `docs/operacao/INCIDENTES.md`: exclua a chave na aba **Chaves** da conta de serviço na hora,
  gere outra, troque na Vercel e faça Redeploy.
- Para ver quais chaves existem: *IAM e administrador → Contas de serviço → a conta → Chaves*. Só deve haver uma ativa.

---

## E a chave do Gemini?

Guarde a chave que você já tem num lugar seguro (gerenciador de senhas). **Ela ainda não entra no projeto:** a IA só chega
com o item do backlog que a usar, e essa entrega vai dizer o nome da variável e onde configurar. As regras já valem:
- só no servidor, nunca com `NEXT_PUBLIC_`, nunca no navegador nem no app;
- a criança nunca conversa com a IA, tudo passa por revisão humana e nenhum nome ou dado pessoal vai para o modelo;
- se a chave foi criada no Google AI Studio, ela fica num projeto do AI Studio; para produção, prefira criar uma chave
  num projeto da Vivilândia e restringi-la à API do Gemini (*APIs e serviços → Credenciais → a chave → Restrições de API*).
