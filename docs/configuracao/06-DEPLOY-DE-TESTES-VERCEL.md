# 6. Deploy de testes na Vercel grátis

Resultado: um endereço `https://<nome>.vercel.app` que **só abre para quem tem login na Vercel com
acesso ao projeto**, com a faixa "Ambiente de testes" e gravando num Supabase só de testes.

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

## Parte 2 · Banco de testes no Supabase (Rafael)

1. Em supabase.com → **New project**:
   - Nome: `vivilandia-testes` (o nome deixa claro que não é o oficial).
   - Região: **South America (São Paulo)**.
   - Senha do banco: gere uma forte e guarde no gerenciador de senhas.
   - Plano: Free.
2. **Crie as tabelas** aplicando as migrações, **na ordem do nome dos arquivos**. Escolha um jeito:
   - **Pelo painel (mais simples):** *SQL Editor → New query*, cole o conteúdo de
     `supabase/migrations/20261122_lista_espera.sql`, clique **Run**; depois faça o mesmo com
     `supabase/migrations/20261122_lista_espera_grants.sql`. Repita para cada migração nova que chegar.
   - **Pelo terminal:**
     ```bash
     npx --yes supabase login
     npx --yes supabase link --project-ref <ref do projeto>     # o ref está na URL do painel
     npx --yes supabase db push                                  # aplica o que falta
     ```
3. Confira em *Table Editor* que `lista_espera` existe e mostra **RLS enabled**.
4. Copie `SUPABASE_URL` e a chave secreta como explicado no [guia 04](./04-VARIAVEIS-DE-AMBIENTE.md#supabase-de-testes-nuvem).

> Plano grátis do Supabase: o projeto **pausa depois de 1 semana com pouca atividade** e não tem backup
> automático. Para testes tudo bem: se pausar, clique em *Resume project* no painel.

## Parte 3 · Projeto na Vercel (Rafael)

1. Em vercel.com → **Add New… → Project → Import Git Repository** → escolha o repositório.
2. Configurações de build: deixe o padrão (Framework **Next.js**, raiz `./`, `npm run build`).
3. Antes de clicar em Deploy, abra **Environment Variables** e cadastre, marcando **Production** e **Preview**:

   | Nome | Valor | Sensitive? |
   |---|---|---|
   | `SUPABASE_URL` | Project URL do `vivilandia-testes` | não |
   | `SUPABASE_SERVICE_ROLE_KEY` | chave secreta do `vivilandia-testes` | **sim** |
   | `AMBIENTE_DE_TESTES` | `sim` | não |

   **Não** cadastre `LEADS_STORE` (o servidor recusa na produção da Vercel e a inscrição falha).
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
- [ ] A linha aparece em `lista_espera` no Supabase de testes.
- [ ] A mesma inscrição de novo não duplica.
- [ ] No celular (ou no modo celular do navegador, 360 px), não há rolagem lateral.

Se a inscrição levar à página "Não deu certo": veja o [guia 07](./07-PROBLEMAS-COMUNS.md#inscrição-falha-na-vercel).

## Atualizar o deploy

Todo `git push` na `main` gera um deploy novo. Branches geram endereços de *Preview*, também protegidos.
Trocou uma variável na Vercel? Faça **Redeploy** (a variável nova só vale num deploy novo).
Chegou migração nova? Aplique no `vivilandia-testes` **antes** do push que depende dela.
