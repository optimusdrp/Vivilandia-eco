# L01: novo ecossistema, landing page e lista de espera

## O que o código mostrava

- O repositório `optimusdrp/Vivilandia` (com as entregas até 13/11) não está acessível nesta sessão. O único repositório
  acessível, o `optimusdrp/Vivilandia-eco`, parou em 05/11: ainda se chama "ai-studio-applet" e não tem testes nem servidor.
- O site publicado (`vivilandia.vercel.app`) mostra um modelo genérico em inglês ("The Best Kindergarten School…",
  "Jhon Doe", preço de $99), sem relação com a Vivilândia.
- Decisão do Rafael (22/11): começar o ecossistema num **repositório novo, do zero**, pela landing page completa com
  lista de espera e uma identidade visual proposta.

## A solução

1. **Base do repositório**: Next.js 15 (App Router), React 19, TypeScript strict, Tailwind v4, Vitest e Playwright, com
   código na raiz (sem `src/`). O `CLAUDE.md` guarda as regras do projeto para quem chegar depois, pessoa ou IA.
2. **Identidade visual (proposta)**: paleta terra, folha, broto, milho e creme; títulos em Fraunces e texto em Nunito,
   servidas pelo próprio site (sem Google Fonts nem cookies de terceiros); ilustrações próprias em SVG (horta, cenoura,
   panela e os três pilares). O Instagram bloqueia leitura automática, então a proposta parte dos pilares e não do feed.
3. **Landing** (`app/(public)/page.tsx`): apresentação, pilares Plantar, Colher e Cozinhar, seções para famílias e escolas
   ("estamos preparando", sem prometer o que ainda não existe), Quem é a Vivi (monograma no lugar de foto), compromissos
   de cuidado, lista de espera, dúvidas frequentes e rodapé. Também foram criadas a política de privacidade e as páginas
   "obrigado" e "erro" da lista.
4. **Lista de espera**: `POST /api/lista-de-espera`.
   - Coleta mínima: nome, e-mail, perfil (família, escola ou professor(a)) e origem do link. Nenhum dado de criança;
     campos extras são descartados.
   - Funciona **sem JavaScript**: formulário comum com redirecionamento 303. A origem do link é lida do endereço da
     página.
   - Proteções: só aceita envio do próprio site (Origin), limite de 5 envios a cada 10 minutos por visitante (IP
     guardado como hash), campo-isca contra robôs, mesma resposta para e-mail repetido (não revela quem está na lista)
     e nada de dados pessoais nos logs.
   - `resolveListaEspera(env)`: Supabase quando configurado; memória só em desenvolvimento e testes. **Na produção da
     Vercel, `LEADS_STORE` é recusado e o Supabase é obrigatório**. Sem banco, o servidor responde "indisponível" em vez
     de fingir que gravou.
5. **Segurança da página**: cabeçalhos CSP (nada de fora do site, `frame-ancestors 'none'`, `form-action 'self'`),
   `nosniff`, `Referrer-Policy` e `Permissions-Policy`. Nenhum cookie e nenhum link para áreas internas.
6. **Animações**: só o balanço dos brotos, o vapor da panela e o sol, todos parados com `prefers-reduced-motion`.
   Nenhum conteúdo começa invisível.

### Alternativas descartadas

- **Página separada `/em-breve`** : a landing inteira já é de pré-lançamento, então o formulário
  ficou nela (`/#lista-de-espera`), o que dá um passo a menos para os pais.
- **Biblioteca motion na landing**: animações em CSS puro bastam, pesam zero de JavaScript e param sozinhas com
  movimento reduzido.
- **next/font/google**: baixaria as fontes do Google no build. Os pacotes `@fontsource` deixam tudo no próprio site.

## Risco que sobra

- **Identidade visual é proposta**: falta a aprovação da Vivi e a comparação com o Instagram, que não consegui ler.
- **Contato de privacidade provisório**: a política aponta para mensagem direta no Instagram. Antes de divulgar, é
  preciso um e-mail próprio do encarregado de dados e uma revisão jurídica do texto.
- **Limite por visitante na memória**: cada instância da Vercel conta separado. Segura abusos simples, não ataques
  distribuídos. O IP vem do `x-forwarded-for`, que a Vercel preenche; em outra hospedagem, ele pode ser falsificado.
- **Sem e-mail de confirmação**: o endereço não é verificado (confirmação por e-mail no item AU02).
- **Ninguém da equipe vê a lista pelo site ainda**: só pelo painel do Supabase, até existir o backoffice.
- **LCP**: medido em ~0,6 s com "4G lento" simulado (1,6 Mbps, 150 ms, CPU 4x mais lenta), com o servidor na mesma
  máquina. Em produção, some a distância até a Vercel. Ainda não medi no endereço publicado.

## Arquivos

Projeto inteiro (repositório novo). Os principais:

- `CLAUDE.md`, `README.md`, `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `postcss.config.mjs`,
  `vitest.config.ts`, `playwright.config.ts`, `.env.example`, `.gitignore`
- `app/layout.tsx`, `app/globals.css`, `app/not-found.tsx`
- `app/(public)/layout.tsx`, `page.tsx`, `privacidade/page.tsx`, `lista-de-espera/obrigado/page.tsx`,
  `lista-de-espera/erro/page.tsx`
- `app/api/lista-de-espera/route.ts`
- `components/public/Cabecalho.tsx`, `Rodape.tsx`, `Ilustracoes.tsx`, `FormularioListaEspera.tsx`
- `lib/site.ts`, `lib/lista-espera.ts`, `lib/server/lista-espera.ts`, `lib/server/limite.ts`
- `supabase/migrations/20261122_lista_espera.sql`
- `tests/unit/*.test.ts`, `tests/e2e/landing.spec.ts`, `public/icone.svg`

## Testes

- **Vitest (24)**: validação, limpeza da origem, escolha do armazenamento (produção recusa `LEADS_STORE` e exige
  Supabase), sucesso, e-mail repetido, campos inválidos, campo-isca, outro site (403), limite (429), corpo grande,
  campos extras descartados, envio sem JavaScript (303 com origem) e log sem dados pessoais.
- **Playwright (8 x 2 projetos = 16)**, no computador e no celular 360 px: título, sem rolagem lateral, sem link
  interno, inscrição com JavaScript, erros do formulário, nenhum cookie, privacidade, página e formulário **sem
  JavaScript** e nenhuma animação com movimento reduzido.
- **Mutação**: desfazer cada proteção fez o teste correspondente falhar (origem, `LEADS_STORE` em produção, produção
  sem Supabase, limite, campo-isca e log com dados).
- **Migração** aplicada duas vezes num PostgreSQL 16 local: e-mail repetido (em maiúsculas) e perfil inválido foram
  barrados, e o papel `anon` recebeu "permission denied".
- `npx tsc --noEmit`, `npm run lint` e `npm run build` passaram.

## Passo a passo de aplicação

1. **Crie o repositório vazio** no GitHub (sugestão: `optimusdrp/vivilandia-ecossistema`), sem README.
2. Descompacte `vivilandia-L01.zip` numa pasta e rode:
   ```bash
   npm install
   npm test
   npx playwright install chromium && npm run test:e2e
   git init && git add . && git commit -m "L01: base do ecossistema, landing e lista de espera"
   git branch -M main
   git remote add origin git@github.com:optimusdrp/<repositorio>.git
   git push -u origin main
   ```
3. **Supabase**: crie um projeto (ou use o existente) e rode `supabase/migrations/20261122_lista_espera.sql` no SQL
   Editor (ou `supabase db push`).
4. **Vercel**: crie um projeto novo apontando para o repositório. Em Settings → Environment Variables (Production e
   Preview):
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY` (**sem** `NEXT_PUBLIC_`)
   - **Não** configure `LEADS_STORE` em produção (o servidor recusa).
5. Faça o deploy, abra o site, inscreva um e-mail de teste e confira a linha na tabela `lista_espera` do Supabase.
   Depois, apague a linha.
6. Para divulgar com origem: use links como `https://<site>/?origem=stories-semana1`.

## Para depois

Itens no backlog do novo ecossistema (https://claude.ai/artifact/FqzoFq9cVXNrYbup1ZznRj):


- **L01.1**: aprovar a identidade com a Vivi (logo, paleta e prints do Instagram) e ajustar `app/globals.css` e as
  ilustrações.
- **L01.2**: e-mail do encarregado de dados e revisão jurídica da política de privacidade.
- **L01.3**: limite por visitante compartilhado entre instâncias (no Supabase).
- **L02**: publicar no domínio definitivo e medir o LCP no endereço real.
- **L01.4**: ver, exportar e apagar inscrições da lista no backoffice (depende do backoffice no novo repositório).
- **L01.5**: foto autorizada da Vivi e minibiografia escrita por ela.
- **AU02 / MK06**: e-mail de confirmação e mensagem de lançamento para a lista.
