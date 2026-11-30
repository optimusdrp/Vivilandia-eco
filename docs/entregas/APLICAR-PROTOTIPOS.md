# Protótipos de layout do ecossistema (30/11/2026)

## O que é
Telas **só de visual**, com dados fictícios, para apresentar e aprovar o layout de cada aplicação antes de construir
de verdade. Ficam em `/prototipo` (índice com as 9 aplicações, 29 telas):

| Aplicação | Telas |
|---|---|
| Autenticação | `/prototipo/entrar`, `/entrar/criar-conta`, `/entrar/quem-usa` (com portão dos pais), `/entrar/verificacao` (duas etapas) |
| App dos pais | `/prototipo/pais`, `/pais/atividades`, `/pais/criancas` (tempo de tela e privacidade), `/pais/assinatura` |
| Vivilândia das crianças | `/prototipo/crianca`, `/crianca/atividade`, `/crianca/pausa` |
| App da escola | `/prototipo/escola`, `/escola/turmas`, `/escola/equipe`, `/escola/licenca` |
| App do professor | `/prototipo/professor`, `/professor/plano` (BNCC), `/professor/projetor` |
| Backoffice | `/prototipo/backoffice`, `/backoffice/catalogo`, `/backoffice/editor` (prévia e agendamento), `/backoffice/registro` |
| Loja | `/prototipo/loja`, `/loja/produto`, `/loja/carrinho` (Pix ou cartão) |
| Rádio da Vivi | `/prototipo/crianca/radio` |
| Biblioteca e livros-jogo | `/prototipo/crianca/biblioteca`, `/crianca/biblioteca/leitor` |

## Regras aplicadas no layout
- Mesma identidade da landing (cores, Fraunces e Nunito); responsivo de 360 px ao computador, sem rolagem lateral.
- Espaço da criança: ícones e alvos grandes, botão de ouvir, sem anúncio, sem compra, sem link para fora ou para a loja,
  hora de pausar, rádio que não toca sem parar, livro-jogo com escolhas por imagem.
- Dados fictícios: crianças só com apelido inventado e faixa etária; nenhum CNPJ; preços de exemplo vindos de
  `lib/prototipo/dados.ts` (nunca escritos nas telas).
- **Fechados no site público:** `lib/prototipo/acesso.ts` responde 404 em produção, exceto no site de testes
  (`AMBIENTE_DE_TESTES=sim`, protegido por login). Conferido num build de produção: `/prototipo/*` = 404, `/` = 200.

## Arquivos
- novos: `app/(prototipo)/prototipo/**` (29 páginas + layout), `components/prototipo/*` (ShellApp, ShellCrianca,
  ShellLoja, MolduraAcesso, ui, menus, AvisoBackoffice), `lib/prototipo/acesso.ts`, `lib/prototipo/dados.ts`,
  `tests/unit/prototipos.test.ts`, `tests/e2e/prototipos.spec.ts`, este guia.

## Testes
- `npm test`: 69 (inclui a trava de produção). `npm run test:e2e`: 36 (as 29 telas abrem e cabem na largura,
  no computador e no celular 360 px; espaço da criança sem link para a loja ou para fora). Typecheck, lint e build sem erro.

## Como ver
`npm run dev` e abra http://localhost:3000/prototipo. Nenhuma variável de ambiente ou migração nova.

## Vídeos
Um vídeo narrado por aplicação (voz sintética pt-BR, com legendas), gerado a partir destas telas:
`vivilandia-layout-01-autenticacao.mp4` a `vivilandia-layout-09-biblioteca-livros-jogo.mp4`.

## Para depois
- Aprovar ou ajustar cada layout com a Vivi; depois construir as telas de verdade nos itens do backlog
  (começando pelo sistema de design em `components/ui`, reaproveitando `components/prototipo/ui.tsx`).
- Trocar emojis por ilustrações próprias da Vivilândia (itens de componentes 2D).
