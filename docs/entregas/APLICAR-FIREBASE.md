# APLICAR · troca do banco de dados para o Firebase (Firestore) · 05/12/2026

Decisão do Rafael: o banco da Vivilândia passa a ser o **Cloud Firestore**, com **login próprio** (o Firebase é só
o banco) e plano **Blaze com alerta de orçamento** na produção. Motivos e alternativas:
[`docs/decisoes/2026-12-05-FIREBASE.md`](../decisoes/2026-12-05-FIREBASE.md).

## O que o código mostrava

Só a lista de espera usava banco: `lib/server/lista-espera.ts` gravava numa tabela do Supabase com a chave
`service_role`, protegida por RLS sem políticas e GRANT explícito (migrações em `supabase/migrations`).

## A solução

- `lib/server/firebase.ts` (novo): lê a configuração (`configFirebase(env)`) e cria um Firestore por processo com o
  Admin SDK. Conta de serviço na nuvem; emulador no computador, só com projeto `demo-` (nunca toca a nuvem).
  Chave colada na Vercel com `\n` como texto volta a ter quebras de linha.
- `lib/server/lista-espera.ts`: `resolveListaEspera(env)` agora escolhe memória ou Firestore. Mesmas proteções de
  antes (produção exige banco, recusa `LEADS_STORE`) e uma nova: produção recusa `FIRESTORE_EMULATOR_HOST`.
  O documento tem como id o hash SHA-256 do e-mail e é gravado com `create()`: o mesmo e-mail não entra duas vezes
  e o e-mail não aparece no caminho do documento. Erro do banco vai para o log só com o nome do código
  (ex.: `PERMISSION_DENIED`), nunca a mensagem original. Cada gravação tem limite de 10 s: com o banco fora do ar,
  a pessoa vê "Não deu certo" logo, em vez de esperar mais de um minuto (`DEADLINE_EXCEEDED` no log).
  O SDK fica no gRPC: no modo REST, o "documento já existe" chega como outro código e o e-mail repetido viraria erro.
- `firestore.rules` (novo): nega leitura e escrita a todos. Só o servidor acessa (o Admin SDK não passa pelas regras).
- `firebase.json` e `firestore.indexes.json` (novos): emulador local (Firestore em 127.0.0.1:8080, painel em 4000).
- `scripts/banco-local.mjs` + `npm run db:iniciar` / `db:resetar` / `db:regras`.
- `lib/recursos/licencas.ts`: o pacote `limiter` (dependência do firebase-admin) não declara licença; a MIT foi lida
  no arquivo LICENSE e registrada em `LICENCAS_LIDAS_NO_ARQUIVO`.
- Removidos: `@supabase/supabase-js`, a pasta `supabase/` e o teste das migrações.

## Alternativas descartadas

Realtime Database (consultas fracas, sem região no Brasil), Firebase Authentication (o navegador passaria a falar com
o Firebase) e Spark em produção (sem backup agendado). Também descartado: acessar o Firestore pelo navegador com
regras por usuário; o padrão do projeto continua "só o servidor decide".

## Testes

- `tests/unit/lista-espera.test.ts`: resolução (produção exige Firebase, recusa `LEADS_STORE` e o emulador),
  `configFirebase` (emulador só com `demo-`, chave com `\n`), store com banco falso (grava uma vez, reconhece
  o e-mail repetido, e-mail fora do caminho, erro só com o código, limite de tempo). Também conferido à mão com o
  SDK de verdade apontado para um banco desligado: o erro sai como `DEADLINE_EXCEEDED`, sem dados.
- `tests/unit/firestore-regras.test.ts`: o arquivo de regras nega tudo e não tem nenhuma regra aberta.
- `tests/integracao/firestore.test.ts` (`npm run db:regras`, precisa de Java): no emulador, visitante e pessoa
  logada não leem nem gravam; o servidor grava e reconhece o e-mail repetido.
- Mutações conferidas: abrir as regras (`if request.auth != null` ou `allow read;`), tirar a trava do emulador
  em produção, tirar a regra do projeto `demo-`, tirar o tratamento do e-mail repetido e deixar o erro original
  passar, e tirar o limite de tempo: cada uma faz um teste falhar.
- 78 Vitest e 36 Playwright passando, mais `tsc`, `lint` e `build`.

## Risco que sobra

- **Os testes de integração no emulador não rodaram aqui**: o download do emulador foi bloqueado neste ambiente.
  Rode `npm run db:regras` no computador antes de publicar.
- A conta de serviço padrão do Firebase tem permissões amplas; na produção, usar uma só com `roles/datastore.user`.
- O alerta de orçamento do Google Cloud avisa, mas não corta o gasto.

## Passo a passo de aplicação

1. Descompacte o zip completo e rode `npm install` (entra o `firebase-admin`; sai o `@supabase/supabase-js`).
2. No computador: instale o Java 21 se não tiver, rode `npm run db:iniciar` e configure o `.env.local`
   ([guia 03](../configuracao/03-BANCO-LOCAL.md)). Rode `npm run db:regras` uma vez.
3. Nos testes da Vercel: crie o projeto Firebase `vivilandia-testes` (Firestore em São Paulo, regras publicadas),
   gere a conta de serviço e troque as variáveis: **apague** `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` e
   **cadastre** `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` e `FIREBASE_PRIVATE_KEY` (Sensitive); faça Redeploy
   ([guia 06](../configuracao/06-DEPLOY-DE-TESTES-VERCEL.md)).
4. O projeto Supabase de testes pode ser apagado depois de conferir que não tem nada que precise ser guardado
   (só dados inventados).

Variáveis novas: `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `FIRESTORE_EMULATOR_HOST`
(só local). Saem: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`. Sem migrações.
