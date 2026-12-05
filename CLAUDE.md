# Vivilândia — regras do projeto

Ecossistema **Plantar, Colher e Cozinhar** da Prof.ª Dra. Vivi Pretz (Instagram @profevivipretz).
Educação ambiental e culinária infantil para famílias (crianças de 3 a 6 anos), escolas e a equipe da Vivi.

Aplicações do ecossistema (grupos de rotas do App Router). Todas usam a mesma base comum (`lib/`, `components/`, servidor e login):

| Parte | Pasta | Situação |
|---|---|---|
| Landing page (vitrine pública) | `app/(public)` + `components/public` | **definitiva (L01 + L46)** |
| App dos pais | `app/(familia)` | a fazer |
| App da escola | `app/(escola)` | a fazer |
| Vivilândia das crianças | `app/(familia)/crianca` | a fazer |
| Backoffice da equipe | `app/(backoffice)` | a fazer |
| Loja de materiais (e-commerce) | `app/(loja)` (rotas `/loja`) | a fazer |
| Aplicativo para celular | a decidir (M01) | a fazer |

Backlog do novo ecossistema: https://claude.ai/artifact/FqzoFq9cVXNrYbup1ZznRj
(o backlog anterior pertence ao código antigo e não vale para este repositório).

## Idioma e estilo
- Tudo em português do Brasil. Textos de tela para pais e escolas, sem termos internos.
- Código com comentários explicando cada parte.

## Stack
- Next.js 15 (App Router), React 19, TypeScript strict, Tailwind v4. Alias `@/` = raiz.
- Código na raiz: `app/`, `components/`, `lib/`, `types/`. **Não existe `src/`.**
- Servidor: rotas em `app/api`, regras em `lib/server`. Cada recurso tem `resolveX(env)` que escolhe
  o store em memória (desenvolvimento e testes) ou o **Firestore** (Firebase), acessado só pelo servidor com o
  Admin SDK e a conta de serviço (`lib/server/firebase.ts`). O navegador nunca acessa o banco: `firestore.rules`
  nega tudo (testes em tests/unit/firestore-regras.test.ts e, no emulador, `npm run db:regras`); nada de
  configuração web do Firebase nem `NEXT_PUBLIC_FIREBASE_...`. Unicidade pelo id do documento + `create()`;
  nenhum dado pessoal no id ou caminho do documento. Índices em `firestore.indexes.json`.
  Decisão e motivos: `docs/decisoes/2026-12-05-FIREBASE.md`.
- Antes de criar algo, procure se já existe regra, componente ou helper equivalente.

## Regras do produto
- Responsivo de 360 px ao computador, sem rolagem lateral.
- LGPD art. 14: dados de criança só apelido e faixa etária, com consentimento do responsável;
  nada de criança em logs, IA, exemplos ou testes.
- Área da criança: pré-leitores, alvos grandes, áudio, sem anúncios, sem compra, sem link externo,
  sem mecânicas que viciam.
- IA (Gemini) só no servidor; a criança nunca conversa livremente com a IA; revisão humana.
- Landing: nada de "em breve"; o que ainda não existe aparece com o selo "Em preparação" vindo de `lib/plataforma.ts`.
- Landing: animação com versão parada (`prefers-reduced-motion`), nada invisível sem JavaScript,
  LCP < 2,5 s em 4G, nada de cookies de rastreio, nenhum link para o backoffice.
- Marketing fala com pais e escolas, nunca com a criança (Conanda 163/2014, CDC art. 37);
  sem rosto/nome/voz de criança real sem autorização; só prometer o que existe.
- Preços e números exibidos vêm dos dados, nunca escritos à mão.
- Loja: aplicação própria (`app/(loja)`), só para adultos. Landing, app dos pais e app da escola apenas levam até ela;
  nunca há loja, preço ou chamada de compra no espaço da criança nem em material que chega às crianças na escola.

## Segurança
- Segredos só no servidor, nunca com `NEXT_PUBLIC_`: `FIREBASE_PRIVATE_KEY`, `SESSION_SECRET`,
  `BACKOFFICE_ADMIN_TOKEN`, chaves de IA e pagamento.
- Nenhum segredo, e-mail, código ou senha em logs, zips ou exemplos. Nenhum CNPJ real (use `makeCnpj` nos testes).
- Produção nunca usa `LEADS_STORE`, `FIRESTORE_EMULATOR_HOST`, `CONTA_LIMITE_POR_VISITANTE`, `CNPJ_LOOKUP=simulado` nem o provedor
  de pagamento "simulador".
- Ambientes: computador (memória ou emulador do Firestore, projeto `demo-vivilandia`), testes na Vercel Hobby
  protegida por login com `AMBIENTE_DE_TESTES=sim` e Firebase Spark só de testes (`vivilandia-testes`);
  produção só em Vercel Pro e Firebase Blaze (São Paulo, backup agendado, alerta de orçamento).
  Guia: `docs/configuracao/`. Toda variável nova entra em `.env.example` e em `docs/configuracao/04-VARIAVEIS-DE-AMBIENTE.md`.
- Recurso de fora (biblioteca, serviço, imagem, som, fonte, dados, IA), grátis ou pago: seguir
  `docs/decisoes/RECURSOS-GRATUITOS.md` antes de adotar. Pacote com licença de condição precisa de motivo em
  `CONDICOES_ACEITAS` (lib/recursos/licencas.ts); a CSP só libera o próprio site (teste em tests/unit/recursos-gratuitos.test.ts).
  Produção nunca em Vercel Hobby nem Firebase Spark.
- CSP em `lib/seguranca/csp.ts`: nada de outros domínios; `frame-ancestors 'none'`, com uma única exceção para a prévia do
  Google AI Studio, só em desenvolvimento e com `PREVIA_AI_STUDIO=sim` (`npm run dev:aistudio`; teste em tests/unit/csp.test.ts).
- Incidente de segurança (vazamento, invasão, chave exposta): seguir `docs/operacao/INCIDENTES.md`
  (prazos com `npm run incidente:prazos -- AAAA-MM-DD`). Logs sem dado pessoal nem objeto de erro inteiro
  (teste em tests/unit/logs-sem-dados-pessoais.test.ts).

## Testes (todos precisam passar)
`npm test` (Vitest, `tests/unit`) · `npm run test:e2e` (Playwright, projetos "computador" e "celular" 360 px)
· `npx tsc --noEmit` · `npm run lint` · `npm run build`.
Teste de segurança importante é conferido com mutação (desfazer a proteção faz o teste falhar).

## Entregas
Cada item do backlog gera `docs/entregas/APLICAR-<item>.md`, atualiza `docs/entregas/LEIA-ME-ENTREGAS.md`
e um zip acumulado conferido, sem segredos.
