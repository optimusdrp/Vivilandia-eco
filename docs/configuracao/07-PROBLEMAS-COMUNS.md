# 7. Problemas comuns

## `npm install` falha
- Confira `node -v` (precisa ser 22 ou mais novo).
- Apague `node_modules` e rode `npm install` de novo. Não apague o `package-lock.json`.

## A porta 3000 está ocupada
`npm run dev -- -p 3001` e abra http://localhost:3001.

## Inscrição some depois de reiniciar
Você está no modo memória (sem `SUPABASE_URL`/`SUPABASE_SERVICE_ROLE_KEY`, ou com `LEADS_STORE=memoria`).
Para gravar de verdade, siga o [guia 03](./03-BANCO-LOCAL.md).

## `npm run db:iniciar` dá erro de Docker
- O Docker Desktop precisa estar aberto e rodando (`docker info`).
- Windows: ligue o WSL 2 nas configurações do Docker Desktop.
- "Cannot find project ref" ou "config.toml not found": rode `npx --yes supabase init` na raiz (guia 03, passo 2).
- Portas 54321–54324 ocupadas: outro projeto Supabase local está rodando; pare-o com `npx supabase stop` na pasta dele.

## Chave do banco local recusada
Sintoma: a inscrição vai para "Não deu certo" e o terminal mostra `lista_espera: falha ao gravar`.
1. Rode `npm run db:chaves` e use o valor de `SERVICE_ROLE_KEY` (começa com `eyJ`), sem aspas.
2. Se só existir `SECRET_KEY` (`sb_secret_...`) e ela for recusada no banco local, atualize o CLI
   (`npx --yes supabase@latest status -o env`) e tente de novo. Esse problema já foi relatado com
   algumas versões do CLI. Persistindo, avise o Rafael.
3. Reinicie o `npm run dev` depois de mudar o `.env.local`.

## Erro "permission denied for table lista_espera"
Faltou a migração de permissões (`20261122_lista_espera_grants.sql`).
- Local: `npm run db:resetar`.
- Supabase de testes: rode o arquivo no *SQL Editor*.

## Inscrição falha na Vercel
Abra *Vercel → Project → Logs* (os logs não mostram dados pessoais, de propósito) e veja a mensagem:
- `Supabase não configurado em produção.` → faltam `SUPABASE_URL` ou `SUPABASE_SERVICE_ROLE_KEY` em **Production**; cadastre e faça **Redeploy**.
- `LEADS_STORE não pode ser configurado em produção.` → apague `LEADS_STORE` na Vercel e faça Redeploy.
- `falha ao gravar (código 42501)` → permissão: aplique a migração de grants no Supabase de testes.
- `falha ao gravar (código 42P01)` → a tabela não existe: aplique as migrações (guia 06, parte 2).
- Projeto Supabase **pausado** → *Resume project* no painel.

## A faixa "Ambiente de testes" não aparece na Vercel
Confira `AMBIENTE_DE_TESTES=sim` em Production e faça **Redeploy** (a faixa é montada no build).

## Testes de tela não abrem o navegador
`npx playwright install chromium`, ou use o Chrome instalado: `PW_CHROME_CHANNEL=chrome npm run test:e2e`.

## Teste `recursos-gratuitos` falhou depois de instalar um pacote
O pacote novo tem licença proibida, não conferida ou com condição. Siga
`docs/decisoes/RECURSOS-GRATUITOS.md` antes de manter o pacote.
