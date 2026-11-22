-- Correção L01.6: permissões explícitas da tabela lista_espera.
--
-- Por quê: o Supabase deixou de liberar automaticamente as tabelas novas do schema "public"
-- para a API de dados (PostgREST/supabase-js). Isso vale para projetos criados a partir de
-- 30/05/2026 e para todos os projetos a partir de 30/10/2026, inclusive para o papel
-- service_role. Sem este GRANT, o servidor não consegue gravar o cadastro de acesso.
--
-- Regra mantida: só o servidor (service_role) grava; o navegador (anon, authenticated)
-- continua sem nenhum acesso. Menor privilégio: só INSERT por enquanto
-- (a tela da equipe, item L01.4, acrescentará SELECT e DELETE quando existir).
-- Idempotente: pode rodar mais de uma vez.

grant insert on table public.lista_espera to service_role;
revoke all on table public.lista_espera from anon, authenticated;
