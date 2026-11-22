# Vivilândia

Ecossistema **Plantar, Colher e Cozinhar** da Prof.ª Dra. Vivi Pretz: educação ambiental e culinária infantil
para famílias, escolas e crianças de 3 a 6 anos.

As regras do projeto (produto, LGPD, segurança e testes) estão em [`CLAUDE.md`](./CLAUDE.md).
As entregas e como aplicar cada uma estão em [`docs/entregas/LEIA-ME-ENTREGAS.md`](./docs/entregas/LEIA-ME-ENTREGAS.md).

## Rodar no computador

```bash
npm install
npm run dev            # http://localhost:3000 (lista de espera em memória)
```

## Conferências

```bash
npm test               # regras e rotas (Vitest)
npm run test:e2e       # telas no computador e no celular 360 px (Playwright)
npx tsc --noEmit
npm run lint
npm run build
```
