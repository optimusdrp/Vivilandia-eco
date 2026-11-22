-- Lista de espera do pré-lançamento (item MK30 / entrega L01).
-- Idempotente: pode rodar mais de uma vez sem erro nem duplicar nada.
--
-- Coleta mínima: nome de quem responde, e-mail, perfil e origem do link.
-- NENHUM dado de criança.
-- RLS ligado e SEM políticas: o navegador (anon/authenticated) não lê nem grava.
-- Só o servidor, com a service role, acessa esta tabela.

create extension if not exists pgcrypto;

create table if not exists public.lista_espera (
  id                    uuid primary key default gen_random_uuid(),
  nome                  text not null check (char_length(nome) between 2 and 80),
  email                 text not null check (char_length(email) <= 254),
  perfil                text not null check (perfil in ('familia', 'escola', 'professor')),
  origem                text check (origem is null or origem ~ '^[a-z0-9_-]{1,40}$'),
  consentimento_em      timestamptz not null,
  consentimento_versao  text not null,
  criado_em             timestamptz not null default now()
);

-- O mesmo e-mail (sem diferença de maiúsculas) só entra uma vez.
create unique index if not exists lista_espera_email_unico on public.lista_espera (lower(email));

alter table public.lista_espera enable row level security;

-- Garante que os papéis do navegador não tenham nenhum acesso direto.
revoke all on table public.lista_espera from anon, authenticated;
