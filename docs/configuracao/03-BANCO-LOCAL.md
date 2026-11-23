# 3. Banco de dados local (Supabase CLI + Docker)

O Supabase CLI sobe no seu computador o mesmo conjunto que roda na nuvem: banco Postgres,
API de dados e o painel (Studio). Ele aplica sozinho as migrações de `supabase/migrations/`.
Sem custo e sem internet depois da primeira vez.

## Primeira vez

1. **Abra o Docker Desktop** e espere ele dizer que está rodando (`docker info` responde sem erro).
2. **Prepare a configuração do banco local** (uma vez só, na raiz do projeto):
   ```bash
   npx --yes supabase init
   ```
   - Ele cria `supabase/config.toml` e mantém as migrações que já existem.
   - Se perguntar sobre configurações do VS Code/Deno, responda **N** (não usamos Edge Functions).
   - Se disser que já existe `config.toml`, pule este passo.
   - O `config.toml` **vai para o Git** (não tem segredo). Não mude as portas sem necessidade.
3. **Suba o banco:**
   ```bash
   npm run db:iniciar
   ```
   A primeira vez demora (baixa as imagens do Docker). No fim aparecem os endereços:
   - API: `http://127.0.0.1:54321`
   - Studio (painel): `http://127.0.0.1:54323`
   - Banco direto: `postgresql://postgres:postgres@127.0.0.1:54322/postgres`
4. **Pegue a chave do servidor:**
   ```bash
   npm run db:chaves
   ```
   Procure a linha `SERVICE_ROLE_KEY="eyJ..."`. Essa chave só vale no seu computador,
   mas trate-a como segredo assim mesmo (não cole em mensagem nem em print).
5. **Configure o `.env.local`:**
   ```bash
   SUPABASE_URL=http://127.0.0.1:54321
   SUPABASE_SERVICE_ROLE_KEY=<valor de SERVICE_ROLE_KEY, sem aspas>
   ```
   Confira que **não** há `LEADS_STORE=memoria` ativo (se houver, ele força a memória).
6. **Rode o projeto:** `npm run dev` e envie uma inscrição de teste em http://localhost:3000.
7. **Confira no Studio** (http://127.0.0.1:54323) → *Table Editor* → `lista_espera`: a linha de teste aparece.

## No dia a dia

| Comando | O que faz |
|---|---|
| `npm run db:iniciar` | sobe o banco local (os dados de antes continuam lá) |
| `npm run db:parar` | desliga o banco local (os dados ficam guardados no Docker) |
| `npm run db:status` | mostra endereços e se está rodando |
| `npm run db:chaves` | mostra URL e chaves no formato de variável de ambiente |
| `npm run db:resetar` | **apaga os dados locais** e aplica todas as migrações de novo |

Use `db:resetar` sempre que uma migração nova chegar num zip (ou quando quiser começar do zero).

## Regras

- O banco local é só para **dados de teste inventados**. Nada de lista real de inscritos,
  nada de dado de criança, nem "só para testar".
- Migração nova sempre em `supabase/migrations/AAAAMMDD_descricao.sql`, **idempotente**
  (pode rodar duas vezes sem erro). Tabela nova precisa de `GRANT` explícito para `service_role`
  e nenhum acesso para `anon`/`authenticated` (o teste `tests/unit/migracoes.test.ts` confere).

## Se a chave não funcionar

Versões recentes do CLI mostram também `SECRET_KEY="sb_secret_..."`. Prefira a `SERVICE_ROLE_KEY`
(o formato `eyJ...`). Se a sua versão só mostrar a `SECRET_KEY` e a gravação der "Invalid API key",
veja o [guia 07](./07-PROBLEMAS-COMUNS.md#chave-do-banco-local-recusada).
