# Vivilândia

Ecossistema **Plantar, Colher e Cozinhar** da Prof.ª Dra. Vivi Pretz: educação ambiental e culinária infantil
para famílias, escolas e crianças de 3 a 6 anos.

As regras do projeto (produto, LGPD, segurança e testes) estão em [`CLAUDE.md`](./CLAUDE.md).
As entregas e como aplicar cada uma estão em [`docs/entregas/LEIA-ME-ENTREGAS.md`](./docs/entregas/LEIA-ME-ENTREGAS.md).

## Configurar e rodar

**Comece por [`docs/configuracao/00-LEIA-ME.md`](./docs/configuracao/00-LEIA-ME.md)**: pré-requisitos, rodar no
computador (com ou sem banco local), variáveis de ambiente, testes, deploy de testes na Vercel e problemas comuns.

Modo rápido:

```bash
npm install
cp .env.example .env.local   # deixe em branco para usar a memória
npm run dev                  # http://localhost:3000
```

Banco local (Supabase CLI + Docker): `npx --yes supabase init` (uma vez), `npm run db:iniciar` e
`npm run db:chaves`; detalhes em [`docs/configuracao/03-BANCO-LOCAL.md`](./docs/configuracao/03-BANCO-LOCAL.md).

## Conferências

```bash
npm test               # regras e rotas (Vitest)
npm run test:e2e       # telas no computador e no celular 360 px (Playwright)
npx tsc --noEmit
npm run lint
npm run build
```
