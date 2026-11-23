# 1. Pré-requisitos

## Programas no computador

| Programa | Versão | Para quê | Como conferir |
|---|---|---|---|
| **Node.js** | 22 LTS (22.18 ou mais novo) | rodar o projeto | `node -v` |
| **npm** | vem com o Node | instalar as dependências | `npm -v` |
| **Git** | qualquer recente | versionar e enviar ao GitHub | `git --version` |
| **Docker Desktop** (ou Docker Engine no Linux) | recente | só para o banco local (guia 03) | `docker info` |
| **Google Chrome** | recente | testes de tela (Playwright) | — |
| Editor de código (ex.: VS Code) | — | editar | — |

Notas:
- **Node 22.18+** é necessário para `npm run incidente:prazos` (o Node roda TypeScript simples direto).
  O resto do projeto roda em qualquer Node 22 ou 24.
- O **Supabase CLI** não precisa ser instalado à parte: os comandos `npm run db:*` usam `npx supabase`,
  que baixa o CLI na primeira vez. Se preferir instalar: Homebrew (`brew install supabase/tap/supabase`)
  no macOS ou Scoop no Windows (veja a documentação do Supabase CLI).
- **Windows:** use o PowerShell ou o terminal do VS Code. Onde os comandos mudam, o guia mostra as duas formas.
  O Docker Desktop no Windows precisa do WSL 2 ligado.

## Contas (todas com plano grátis nesta fase)

| Conta | Para quê | Observação |
|---|---|---|
| **GitHub** | guardar o código e ligar à Vercel | repositório **privado** |
| **Vercel** (Hobby) | publicar a versão de testes | só para testes, com proteção por login (guia 06) |
| **Supabase** (Free) | banco da versão de testes | projeto separado, só com dados de teste |

Crie as contas com um e-mail da Vivilândia (não pessoal) e ligue a verificação em duas etapas
em todas elas. Guarde as senhas num gerenciador de senhas, nunca em arquivo do projeto.
