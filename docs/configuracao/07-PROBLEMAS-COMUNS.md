# 7. Problemas comuns

## `npm install` falha
- Confira `node -v` (precisa ser 22 ou mais novo).
- Apague `node_modules` e rode `npm install` de novo. Não apague o `package-lock.json`.

## A porta 3000 está ocupada
`npm run dev -- -p 3001` e abra http://localhost:3001.

## Inscrição some depois de reiniciar
Você está no modo memória (sem `FIREBASE_PROJECT_ID` e o resto da configuração, ou com `LEADS_STORE=memoria`).
Para gravar de verdade, siga o [guia 03](./03-BANCO-LOCAL.md).

## `npm run db:iniciar` dá erro
- "java: command not found" ou versão antiga: instale o Java 21 (Temurin) e abra um terminal novo (`java -version`).
- "Port 8080 is not open" ou porta ocupada: outro programa usa a 8080 (ou a 4000 do painel). Feche-o, ou mude a
  porta em `firebase.json` e no `FIRESTORE_EMULATOR_HOST` do `.env.local`.
- "Could not find import directory": rode `npm run db:resetar` e ligue de novo.
- Empresa com proxy: o download do emulador vem de `storage.googleapis.com`; se for bloqueado, peça liberação.

## O site ignora o banco local
- Confira no `.env.local`: `FIREBASE_PROJECT_ID=demo-vivilandia` **e** `FIRESTORE_EMULATOR_HOST=127.0.0.1:8080`.
  Com o emulador, o projeto **precisa** começar com `demo-` (senão o servidor ignora o emulador, por segurança).
- Reinicie o `npm run dev` depois de mudar o `.env.local`.

## Inscrição falha na Vercel
Abra *Vercel → Project → Logs* (os logs não mostram dados pessoais, de propósito) e veja a mensagem:
- `Firebase não configurado em produção.` → falta uma das três variáveis do Firebase em **Production**, ou a
  `FIREBASE_PRIVATE_KEY` foi colada errada (precisa começar com `-----BEGIN PRIVATE KEY-----`). Corrija e faça **Redeploy**.
- `LEADS_STORE não pode ser configurado em produção.` → apague `LEADS_STORE` na Vercel e faça Redeploy.
- `FIRESTORE_EMULATOR_HOST não pode ser configurado em produção.` → apague essa variável na Vercel e faça Redeploy.
- `falha ao gravar (código NOT_FOUND)` → o banco Firestore não foi criado no projeto (guia 06, parte 2, passo 2).
- `falha ao gravar (código PERMISSION_DENIED)` → a conta de serviço não tem permissão no projeto: gere a chave de novo
  em *Contas de serviço* do **mesmo** projeto (o `FIREBASE_PROJECT_ID` precisa ser o desse projeto).
- `falha ao gravar (código UNAUTHENTICATED)` → chave revogada ou errada: gere outra e troque na Vercel.
- `falha ao gravar (código RESOURCE_EXHAUSTED)` → a cota grátis do dia acabou (plano Spark): volta amanhã.

## A faixa "Ambiente de testes" não aparece na Vercel
Confira `AMBIENTE_DE_TESTES=sim` em Production e faça **Redeploy** (a faixa é montada no build).

## Testes de tela não abrem o navegador
`npx playwright install chromium`, ou use o Chrome instalado: `PW_CHROME_CHANNEL=chrome npm run test:e2e`.

## Teste `recursos-gratuitos` falhou depois de instalar um pacote
O pacote novo tem licença proibida, não conferida ou com condição. Siga
`docs/decisoes/RECURSOS-GRATUITOS.md` antes de manter o pacote.

## Prévia do Google AI Studio mostra "A conexão foi recusada"
O site tem uma proteção que impede outros sites de mostrá-lo dentro de um quadro (`frame-ancestors 'none'`, contra
golpes de clique escondido). A prévia do AI Studio é justamente um quadro dentro do site dele, então o navegador bloqueia.
- No AI Studio, rode o app com `npm run dev:aistudio` (em vez de `npm run dev`). Esse comando libera só o AI Studio,
  só em desenvolvimento. Regra e testes em `lib/seguranca/csp.ts` e `tests/unit/csp.test.ts`.
- Num build ou deploy de produção a liberação é ignorada: o site publicado continua sem poder ser embrulhado.
- O que o AI Studio muda no código não volta sozinho para o GitHub. Nunca aceite mudanças em `firestore.rules`,
  `lib/server/`, `app/api/`, `lib/seguranca/` ou nas variáveis.
