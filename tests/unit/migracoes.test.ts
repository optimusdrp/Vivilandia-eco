/**
 * Regras das migrações do Supabase (supabase/migrations).
 *
 * Desde 30/05/2026 (projetos novos) e 30/10/2026 (todos), o Supabase não libera
 * automaticamente tabelas novas do schema public para a API de dados, nem para o
 * service_role. Toda tabela criada precisa de GRANT explícito ao service_role
 * (o servidor) e nenhum GRANT aos papéis do navegador (anon, authenticated).
 */
import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const pasta = join(process.cwd(), "supabase/migrations");
const arquivos = readdirSync(pasta).filter((f) => f.endsWith(".sql")).sort();
const tudo = arquivos.map((f) => readFileSync(join(pasta, f), "utf8")).join("\n").toLowerCase();
const tabelas = [...tudo.matchAll(/create table if not exists public\.([a-z_]+)/g)].map((m) => m[1]!);

describe("migrações do Supabase", () => {
  it("nomes no padrão AAAAMMDD_*.sql", () => {
    for (const f of arquivos) expect(f).toMatch(/^\d{8}_[a-z0-9_]+\.sql$/);
  });

  it("toda tabela tem RLS ligado e GRANT explícito ao service_role", () => {
    expect(tabelas.length).toBeGreaterThan(0);
    for (const t of tabelas) {
      expect(tudo, `RLS em ${t}`).toContain(`alter table public.${t} enable row level security`);
      expect(tudo, `GRANT ao service_role em ${t}`).toMatch(new RegExp(`grant [a-z, ]+ on table public\\.${t} to service_role`));
    }
  });

  it("nenhum GRANT para os papéis do navegador (anon, authenticated)", () => {
    expect(tudo).not.toMatch(/grant [^;]* to [^;]*\b(anon|authenticated)\b/);
  });
});
