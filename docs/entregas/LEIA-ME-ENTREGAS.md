# Entregas do novo ecossistema Vivilândia

Repositório novo, criado do zero em 22/11/2026. Cada entrega tem um guia `APLICAR-<item>.md`
e um zip **acumulado** (contém o projeto inteiro desde o início deste repositório).

Backlog do novo ecossistema: https://claude.ai/artifact/FqzoFq9cVXNrYbup1ZznRj

| Data | Item | O que entrou | Guia | Zip |
|---|---|---|---|---|
| 22/11/2026 | L01 | Base do repositório, identidade visual proposta, landing page e lista de espera no servidor | [APLICAR-L01.md](./APLICAR-L01.md) | `vivilandia-L01.zip` |
| 22/11/2026 | MK02 | Regras legais da divulgação (guia em checklist) e Story 1 do pré-lançamento como exemplo | [APLICAR-MK02.md](./APLICAR-MK02.md) | `vivilandia-MK02.zip` |
| 22/11/2026 | L46 (+ L07) | Landing definitiva: 5 experiências interativas, funcionalidades com selo de situação vindo dos dados e "Garanta seu acesso" | [APLICAR-L46.md](./APLICAR-L46.md) | `vivilandia-L46.zip` |
| 22/11/2026 | L01.6 (correção) | Permissão explícita do servidor na tabela `lista_espera` (migração `20261122_lista_espera_grants.sql`), exigida pelo Supabase em projetos novos; teste das migrações | este índice | `vivilandia-Q12.zip` |
| 23/11/2026 | Q12 | Plano de resposta a incidentes (checklist com papéis e prazos da ANPD), modelos de comunicação, simulado aplicado ao sistema de hoje, calculadora de prazos e teste que barra dado pessoal nos logs | [APLICAR-Q12.md](./APLICAR-Q12.md) | `vivilandia-Q12.zip` |
| 23/11/2026 | RG39 | Política para adotar recursos gratuitos (checklist com papéis), avaliação do que o projeto já usa (Vercel Hobby e Supabase Free reprovados para produção), regra de licenças em código e teste de todos os pacotes e da CSP | [APLICAR-RG39.md](./APLICAR-RG39.md) | `vivilandia-RG39.zip` |
| 23/11/2026 | Configuração | Zip completo do projeto com a pasta `docs/configuracao/` (pré-requisitos, rodar no computador, banco local com Supabase CLI, variáveis de ambiente, testes, deploy de testes na Vercel grátis protegido, problemas comuns, cuidados); faixa e "não indexar" com `AMBIENTE_DE_TESTES=sim`; scripts `npm run db:*`; log com o código técnico do banco em falhas | [docs/configuracao/00-LEIA-ME.md](../configuracao/00-LEIA-ME.md) | `vivilandia-completo-2026-11-23.zip` |
| 30/11/2026 | Protótipos | Layouts (só visual, dados fictícios) de autenticação, pais, crianças, escola, professor, backoffice, loja, rádio e biblioteca com livro-jogo em `/prototipo`, fechados no site público; 9 vídeos narrados | [APLICAR-PROTOTIPOS.md](./APLICAR-PROTOTIPOS.md) | `vivilandia-prototipos-2026-11-30.zip` |
| 05/12/2026 | Firebase | Banco de dados trocado do Supabase para o Firestore (Firebase): servidor com Admin SDK, regras que fecham o banco para o navegador, emulador local, testes de regras (arquivo e emulador) e guias de configuração atualizados | [APLICAR-FIREBASE.md](./APLICAR-FIREBASE.md) | `vivilandia-completo-2026-12-05-firebase.zip` |

## Configuração

Primeiro uso, banco local, variáveis de ambiente e deploy de testes: `docs/configuracao/00-LEIA-ME.md`.

## Decisões

Recursos de fora (grátis ou pagos): `docs/decisoes/RECURSOS-GRATUITOS.md` e as avaliações em `docs/decisoes/recursos/`.

## Operação

Incidente de segurança: `docs/operacao/INCIDENTES.md` (roteiro), `docs/operacao/INCIDENTES-MODELOS.md` (textos)
e `docs/operacao/simulados/` (exercícios). Registros reais ficam fora do repositório.

## Marketing

Toda peça segue `docs/marketing/REGRAS.md` e guarda o checklist preenchido em `docs/marketing/pecas/<peça>/PUBLICACAO.md`.

## Aplicações do ecossistema

| Aplicação | Situação |
|---|---|
| Landing page | definitiva (L01 + L46) |
| App dos pais | a fazer |
| App da escola | a fazer |
| Vivilândia das crianças | a fazer |
| Backoffice da equipe | a fazer |
| Loja de materiais (e-commerce) | a fazer |
| Aplicativo para celular | a fazer |
